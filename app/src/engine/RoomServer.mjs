import {validPlayId} from './SquadMemory.js';
// Shared by the phone-hosted LAN adapter and the Node WebSocket service.
import {WEAPONS, TAG_CARDS, FINISHES, TACTICAL_GADGETS, PART_SLOTS, computeWeaponStats} from '../data/gameData.js';

export const MAX_PLAYERS=10, MIN_PLAYERS=2;
export const SYNC_VERSION=2;
const GRACE_MS=10000;
const CODE_CHARS='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const SHIELD_MS=3000, RECHARGE_MS=6000, FLASH_MS=2400;
const activeEvents=new Set(['shield','telemetry','firing','report_hit','tactical_event']);
const number=(val,lo,hi,fallback)=>Number.isFinite(val)?Math.min(hi,Math.max(lo,val)):fallback;
const duration=val=>Math.round(number(val,60,600,180));
const inCatalog=(list,id)=>typeof id==='string' && Object.prototype.hasOwnProperty.call(list,id);
const validKey=key=>typeof key==='string' && /^[A-Za-z0-9_-]{24,64}$/.test(key);
const open=p=>p.ws?.readyState===1;

export function standingsFor(players) {
  const rows=Array.from(players,({id,callsign,team,weaponId,finishId,kills,deaths})=>
    ({id,callsign,team,weaponId,finishId,kills,deaths}));
  rows.sort((a,b)=>b.kills-a.kills || a.deaths-b.deaths);
  rows.forEach((p,i)=>{
    const last=rows[i-1];
    p.place=last && last.kills===p.kills && last.deaths===p.deaths ? last.place : i+1;
  });
  return rows;
}

function matchReady(room) {
  if(room.players.size<MIN_PLAYERS)return false;
  if(room.mode!=='teams')return true;
  return new Set([...room.players.values()].map(p=>p.team)).size===2;
}

function roomName(room,name,id){
  const used=new Set([...room.players.values()].filter(p=>p.id!==id).map(p=>p.callsign));
  const base=(name.trim()||'NOVA').toUpperCase().slice(0,14);
  let candidate=base;
  for(let n=2;used.has(candidate);n++){
    const suffix=' '+n;
    candidate=base.slice(0,14-suffix.length)+suffix;
  }
  return candidate;
}
function assignTeam(room){
  if(room.mode!=='teams')return 'ffa';
  let balance=0;
  for(const p of room.players.values())balance+=p.team==='blue'?1:-1;
  return balance<=0?'blue':'red';
}
function updatePlayer(room,p,u){
  if(typeof u.callsign==='string'||!p.callsign)p.callsign=roomName(room,typeof u.callsign==='string'?u.callsign:'',p.id);
  if(room.mode==='teams' && ['blue','red'].includes(u.team))p.team=u.team;
  if(inCatalog(WEAPONS,u.weaponId))p.weaponId=u.weaponId;
  if(inCatalog(FINISHES,u.finishId))p.finishId=u.finishId;
  if(inCatalog(TAG_CARDS,u.tagCardId))p.tagCardId=u.tagCardId;
  if(inCatalog(TACTICAL_GADGETS,u.gadgetId))p.gadgetId=u.gadgetId;
  p.gunLevel=Math.floor(number(u.gunLevel,1,10,p.gunLevel));
  p.gunMk=Math.floor(number(u.gunMk,1,20,p.gunMk));
  if(typeof u.rank==='string')p.rank=u.rank.slice(0,12);
  if(u.upgrades && typeof u.upgrades==='object'){
    for(const k of PART_SLOTS)p.upgrades[k]=Math.floor(number(u.upgrades[k],0,10,0));
  }
  const c=u.shirtColor;
  if(c && [c.h,c.s,c.v].every(Number.isFinite)){
    p.shirtColor={h:number(c.h,0,360,0),s:number(c.s,0,1,0),v:number(c.v,0,1,0),
      hex:typeof c.hex==='string' && /^#[a-f0-9]{6}$/i.test(c.hex)?c.hex:'#3B82F6',calibrated:c.calibrated===true};
  }
}
function resetLife(p){
  Object.assign(p,{alive:true,hp:p.maxHp,respawnAt:0,killer:null,compass:null,
    shieldUntil:0,rechargeUntil:0,flashUntil:0,flashSafeUntil:0,pending:null,blockedAt:-Infinity,
    lastCue:-Infinity,lastGadget:-Infinity,boostUntil:0,nextTag:0,lastSeq:0,
    charges:TACTICAL_GADGETS[p.gadgetId].count});
}
function resetRound(room){
  room.timeLeftSec=room.durationSec;
  room.teamScores={blue:0,red:0};
  room.changed.clear();
  for(const p of room.players.values()){
    resetLife(p);
    p.kills=p.deaths=0;
    p.life=1;
  }
}
function snapshot(room) {
  return {
    barrierRules:true,code:room.code,mode:room.mode,maxPlayers:MAX_PLAYERS,hostId:room.hostId,
    armoryRules:room.armoryRules,status:room.status,durationSec:room.durationSec,
    timeLeftSec:room.timeLeftSec,teamScores:room.teamScores,round:room.round,
    players:Array.from(room.players.values(),p=>({
      id:p.id,playId:room.mode==='teams'?p.playId:null,callsign:p.callsign,team:p.team,weaponId:p.weaponId,finishId:p.finishId,
      gunLevel:p.gunLevel,gunMk:p.gunMk,tagCardId:p.tagCardId,rank:p.rank,shirtColor:p.shirtColor,
      hp:p.hp,maxHp:p.maxHp,alive:p.alive,respawnMs:p.alive?0:Math.max(0,p.respawnAt-Date.now()),kills:p.kills,deaths:p.deaths,life:p.life,
      compass:p.compass,ready:p.ready,reconnecting:!!p.offlineUntil
    }))
  };
}

function send(ws,json){
  if(ws?.readyState!==1)return;
  try{ws.send(json)}catch{ws.terminate?.()}
}
function broadcast(room,event,exclude=null){
  const json=JSON.stringify(event);
  for(const p of room.players.values())if(p.id!==exclude)send(p.ws,json);
}
function update(room,type='room_update',exclude=null){
  broadcast(room,{type,room:snapshot(room)},exclude);
}
function reply(ws,payload){send(ws,JSON.stringify(payload))}
function error(ws,message){reply(ws,{type:'error',message})}

// Keep just the most recent sample from each player for this network frame.
// Legacy guests receive the original single-player message format.
function flushHeadings(room){
  if(!room.changed.size)return;
  const samples=[];
  for(const id of room.changed){
    const p=room.players.get(id);
    if(p?.alive && open(p) && Number.isFinite(p.compass))samples.push([id,p.compass]);
  }
  room.changed.clear();
  if(!samples.length)return;
  const frame=JSON.stringify({type:'headings',samples});
  for(const p of room.players.values()){
    if(!open(p) || p.ws.bufferedAmount>32768)continue;
    if(p.sync && samples.length>1)send(p.ws,frame);
    else for(const [playerId,compass] of samples){
      if(playerId!==p.id)reply(p.ws,{type:'player_telemetry',playerId,compass});
    }
  }
}

function protection(p,now){
  return {shieldMs:Math.max(0,p.shieldUntil-now),readyMs:Math.max(0,p.rechargeUntil-now)};
}
function shieldState(p,now){
  reply(p.ws,{type:'shield_state',...protection(p,now)});
}
function blocked(a,t,now){
  if(t.shieldUntil<=now)return false;
  if(now-t.blockedAt>=260){
    t.blockedAt=now;
    reply(t.ws,{type:'shield_block',defending:true});
    reply(a.ws,{type:'shield_block',defending:false});
  }
  return true;
}
// Only the selected opponent can receive a flash or a Nova hit. Recheck the
// room and life after the animation so that a late event cannot cross lives.
function resolveCast(room,p,now){
  const cast=p.pending;
  p.pending=null;
  const t=room.players.get(cast.targetId);
  if(!p.alive || !open(p) || p.shieldUntil>now || !t?.alive || !open(t) ||
    t.life!==cast.targetLife || (room.mode==='teams' && t.team===p.team))return;
  if(blocked(p,t,now))return;
  if(cast.gadget==='flashbang'){
    if(t.flashSafeUntil>now){
      reply(p.ws,{type:'cast_result',message:'FLASH RESISTED'});
      return;
    }
    t.flashUntil=now+FLASH_MS;
    t.flashSafeUntil=t.flashUntil+1600;
    reply(t.ws,{type:'flashbang_hit',targetId:t.id,fromId:p.id,fromCallsign:p.callsign,
      fromTeam:p.team,durationMs:FLASH_MS});
    reply(p.ws,{type:'cast_result',message:'FLASH HIT · '+t.callsign});
  }else{
    reply(t.ws,{type:'blast_zone',serverDamage:true,gadget:'nova',fromId:p.id,fromTeam:p.team});
    applyDamage(room,p,t,TACTICAL_GADGETS.nova.damage,'TORSO','nova',now);
  }
}

function applyDamage(room,a,t,amount,zone,method,now){
  if(!a?.alive||!t?.alive||!open(t)||a.id===t.id)return;
  if(room.mode==='teams'&&a.team===t.team)return;
  if(a.shieldUntil>now || blocked(a,t,now))return;
  if(!Number.isFinite(amount)||amount<=0)return;
  const damage=Math.min(t.hp,200,Math.max(1,Math.round(amount)));
  t.hp-=damage;
  broadcast(room,{type:'player_damaged',attackerId:a.id,attackerCallsign:a.callsign,
    targetId:t.id,targetCallsign:t.callsign,damage,zone,remainingHp:t.hp,method});
  if(t.hp>0)return;
  t.alive=false;
  t.pending=null;t.flashUntil=0;
  t.deaths++;
  t.respawnAt=now+4000;
  room.changed.delete(t.id);
  a.kills++;
  if(room.mode==='teams')room.teamScores[a.team]++;
  const {id,callsign,weaponId,finishId,tagCardId,rank,team}=a;
  t.killer={id,callsign,weaponId,finishId,tagCardId,rank,team,method,damage};
  broadcast(room,{type:'player_eliminated',killer:t.killer,
    victim:{id:t.id,callsign:t.callsign,team:t.team},kills:a.kills,deaths:t.deaths,
    teamScores:room.teamScores,respawnMs:4000});
}

function action(room,p,msg,now){
  if(!p?.alive)return;
  if(p.sync){
    // Ignore events delayed beyond a rematch, respawn or already consumed action.
    if(msg.round!==room.round || msg.life!==p.life || !Number.isSafeInteger(msg.seq) || msg.seq<=p.lastSeq)return;
    p.lastSeq=msg.seq;
  }
  if(msg.type==='telemetry'){
    if(!Number.isFinite(msg.compass) || Math.abs(msg.compass)>360)return;
    p.compass=(Math.round(msg.compass*10)%3600+3600)%3600/10;
    room.changed.add(p.id);
    return;
  }
  if(msg.type==='shield'){
    if(!p.sync)return;
    if(msg.active===true && now>=p.rechargeUntil){
      p.shieldUntil=now+SHIELD_MS;
      p.rechargeUntil=p.shieldUntil+RECHARGE_MS;
      p.pending=null;
    }else if(msg.active===false && p.shieldUntil>now){
      p.shieldUntil=0;
      p.rechargeUntil=now+RECHARGE_MS;
    }
    return shieldState(p,now);
  }
  if(p.shieldUntil>now || p.flashUntil>now)return;
  if(msg.type==='firing'){
    if(now-p.lastCue<220)return;
    p.lastCue=now;
    broadcast(room,{type:'player_firing',playerId:p.id,callsign:p.callsign,team:p.team},p.id);
    return;
  }
  if(msg.type==='report_hit'){
    const target=room.players.get(msg.targetId);
    if(!target?.alive || target===p || (room.mode==='teams'&&target.team===p.team))return;
    const zone=['HEAD','LIMB'].includes(msg.zone)?msg.zone:'TORSO';
    const tracked=msg.method==='vision_pose_shirt';
    let damage=msg.damage;
    if(p.sync){
      if(msg.targetLife!==target.life || p.weaponId==='rpg90')return;
      const interval=60000/p.stats.fireRate/(now<p.boostUntil?1.35:1);
      // Allow one frame of scheduling jitter without allowing a backlog.
      if(now+Math.min(38,interval*.65)<p.nextTag)return;
      p.nextTag=Math.max(now,p.nextTag)+interval;
      const factor=tracked?({HEAD:1.5,TORSO:1,LIMB:.75})[zone]:.85;
      damage=Math.round(p.stats.damage*factor);
    }
    applyDamage(room,p,target,damage,zone,tracked?'vision_pose_shirt':'compass_fallback',now);
    return;
  }
  const gadget=msg.gadget;
  if(gadget!=='rpg_blast'&&!inCatalog(TACTICAL_GADGETS,gadget))return;
  if(msg.damage!=null && !Number.isFinite(msg.damage))return;
  const directed=gadget==='nova'||gadget==='flashbang';
  if(directed){
    const t=room.players.get(msg.targetId);
    if(!p.sync || !t?.alive || t.life!==msg.targetLife || !open(t) || p===t ||
       (room.mode==='teams'&&p.team===t.team)){
      return reply(p.ws,{type:'cast_result',message:'NO TARGET',charges:p.charges});
    }
  }
  let damage=msg.damage;
  if(p.sync){
    if(gadget==='rpg_blast'){
      if(p.weaponId!=='rpg90' || now<p.nextTag)return;
      p.nextTag=now+60000/p.stats.fireRate*.85;
      damage=p.stats.damage;
    }else{
      const config=TACTICAL_GADGETS[gadget];
      if(gadget!==p.gadgetId || p.charges===0 || now-p.lastGadget<config.cooldownMs-150)return;
      p.lastGadget=now;
      p.charges--;
      damage=config.damage;
    }
  }
  const from={fromId:p.id,fromCallsign:p.callsign,fromTeam:p.team};
  if(gadget==='cooldown'){
    p.hp=Math.min(p.maxHp,p.hp+35);
    p.boostUntil=now+5000;
    broadcast(room,{type:'cooldown_pulse',playerId:p.id,hp:p.hp});
  }else if(directed){
    p.pending={targetId:msg.targetId,targetLife:msg.targetLife,gadget,due:now+TACTICAL_GADGETS[gadget].delayMs};
    reply(p.ws,{type:'cast_result',charges:p.charges});
  }else{
    const blastCue=JSON.stringify({type:'blast_zone',serverDamage:true,...from,gadget,damage});
    for(const t of room.players.values()){
      if(t!==p && t.alive && t.shieldUntil<=now && (room.mode!=='teams'||t.team!==p.team))send(t.ws,blastCue);
    }
    const points=Math.round((damage??85)*.65);
    for(const t of room.players.values())applyDamage(room,p,t,points,'TORSO',gadget,now);
  }
}

export function createRoomServer(upsertLeaderboard=()=>{},singleHost=null){
  const rooms=new Map(),clients=new Map();
  let counter=0;
  function codeForRoom(){
    for(let n=0;n<100;n++){
      let code='';
      while(code.length<4)code+=CODE_CHARS[Math.floor(Math.random()*CODE_CHARS.length)];
      if(!rooms.has(code))return code;
    }
  }
  function start(room){
    room.status='playing';
    room.round++;
    room.result=null;
    resetRound(room);
    room.endAt=Date.now()+room.durationSec*1000;
    for(const p of room.players.values()){
      p.stats=computeWeaponStats(p.weaponId,p.upgrades,room.armoryRules==='base');
    }
    update(room,'match_started');
    clearInterval(room.timer);
    room.timer=setInterval(()=>step(room,Date.now()),50);
  }
  function finish(room){
    if(room.status!=='playing')return;
    clearInterval(room.timer);
    room.timer=null;
    room.status='finished';
    room.timeLeftSec=0;
    const standings=standingsFor(room.players.values());
    const {blue,red}=room.teamScores;
    const winnerTeam=room.mode==='teams'&&blue!==red?(blue>red?'blue':'red'):null;
    for(const p of room.players.values())p.ready=!p.sync;
    room.result={type:'match_ended',round:room.round,standings,teamScores:room.teamScores,winnerTeam,room:snapshot(room)};
    broadcast(room,room.result);
    for(const s of standings){
      const player=room.players.get(s.id);
      const won=room.mode==='teams'?s.team===winnerTeam:(s.place===1&&standings[1]?.place!==1);
      upsertLeaderboard({id:player.profileId||s.id,callsign:player.originalName||s.callsign,kills:s.kills,
        wins:Number(won),rating:1000+(won?45+s.kills*6:s.kills*4),weaponId:s.weaponId},true);
    }
  }
  function step(room,now){
    if(room.status!=='playing')return;
    if(now>=room.endAt)return finish(room);
    for(const p of room.players.values()){
      if(p.shieldUntil && p.shieldUntil<=now){
        p.shieldUntil=0;
        shieldState(p,now);
      }
      if(p.pending && now>=p.pending.due)resolveCast(room,p,now);
      if(!p.alive && now>=p.respawnAt){
        p.life++;
        resetLife(p);
        broadcast(room,{type:'player_respawn',playerId:p.id,hp:p.hp,life:p.life});
      }
    }
    const remaining=Math.ceil((room.endAt-now)/1000);
    if(room.timeLeftSec!==remaining){
      room.timeLeftSec=remaining;
      broadcast(room,{type:'match_tick',timeLeftSec:remaining,teamScores:room.teamScores});
    }
    flushHeadings(room);
  }
  function remove(room,p){
    clearTimeout(p.expire);
    room.players.delete(p.id);
    room.changed.delete(p.id);
    if(!room.players.size){
      clearInterval(room.timer);
      rooms.delete(room.code);
      return;
    }
    if(room.hostId===p.id)room.hostId=([...room.players.values()].find(open)||room.players.values().next().value).id;
    if(room.status==='playing'&&!matchReady(room)){
      clearInterval(room.timer);
      room.timer=null;
      room.status='lobby';
      resetRound(room);
      update(room,'match_cancelled');
    }else update(room);
  }
  function detach(ws,unexpected=false){
    const client=clients.get(ws);
    const room=rooms.get(client?.roomCode);
    const p=room?.players.get(client?.clientId);
    if(!client||!p||p.ws!==ws)return;
    client.roomCode=null;
    if(room.status==='playing'&&Date.now()>=room.endAt)finish(room);
    if(unexpected && p.key && ws!==singleHost && room.status==='playing'){
      p.pending=null;
      p.ws=null;
      p.offlineUntil=Date.now()+GRACE_MS;
      p.expire=setTimeout(()=>{if(p.offlineUntil)remove(room,p)},GRACE_MS);
      update(room);
    }else remove(room,p);
  }
  function resume(ws,c,msg){
    const room=rooms.get(msg.code);
    const p=room?.players.get(msg.clientId);
    if(c.roomCode || !p || !p.key || p.key!==msg.key || msg.round!==room.round ||
       (p.offlineUntil && Date.now()>=p.offlineUntil))return error(ws,'The room is no longer available.');
    const old=clients.get(p.ws);
    if(old)old.roomCode=null;
    clearTimeout(p.expire);
    p.offlineUntil=0;
    p.ws=ws;
    c.clientId=p.id;
    c.roomCode=room.code;
    reply(ws,{type:'room_resumed',clientId:p.id,room:snapshot(room),charges:p.charges,...protection(p,Date.now()),flashMs:Math.max(0,p.flashUntil-Date.now()),
      killer:p.killer,respawnMs:Math.max(0,p.respawnAt-Date.now()),boostMs:Math.max(0,p.boostUntil-Date.now()),
      result:room.result||undefined});
    update(room,'room_update',p.id);
  }
  function enter(ws,c,msg){
    if(c.roomCode)return error(ws,'Leave your current squad first.');
    const creating=msg.type==='create_room';
    if(creating && singleHost && (ws!==singleHost||rooms.size))return error(ws,'Only the phone host can create a room.');
    const code=creating?codeForRoom():typeof msg.code==='string'?msg.code.toUpperCase().trim():'';
    if(!code || !/^[A-Z0-9]{4}$/.test(code))return error(ws,'Use a four-character room code.');
    const seconds=duration(msg.durationSec);
    const room=creating?{
      code,mode:msg.mode==='teams'?'teams':'ffa',hostId:c.clientId,
      armoryRules:msg.armoryRules==='upgraded'?'upgraded':'base',status:'lobby',round:0,
      durationSec:seconds,timeLeftSec:seconds,teamScores:{blue:0,red:0},
      players:new Map(),timer:null,changed:new Set()
    }:rooms.get(code);
    if(!room)return error(ws,'Squad '+code+' not found.');
    if(room.status!=='lobby')return error(ws,'Match in progress. Wait for the lobby.');
    if(room.players.size>=MAX_PLAYERS)return error(ws,'Squad '+code+' is full (10/10).');
    const u=msg.player||{};
    const sync=msg.sync===SYNC_VERSION;
    const p={id:c.clientId,ws,sync,key:sync&&validKey(msg.key)?msg.key:null,
      playId:validPlayId(u.playId)?u.playId:null,profileId:typeof u.profileId==='string'?u.profileId.slice(0,64):null,
      weaponId:creating?'arx':'onyx',finishId:'standard',gadgetId:'grenade',upgrades:{},
      gunLevel:1,gunMk:1,tagCardId:'sunset_squadron',rank:'BRONZE',
      shirtColor:{h:210,s:.6,v:.6,hex:'#3B82F6',calibrated:false},maxHp:170,kills:0,deaths:0,life:1,ready:true};
    updatePlayer(room,p,u);
    p.originalName=typeof u.callsign==='string'?u.callsign.trim().slice(0,14):'';
    p.team=assignTeam(room);
    resetLife(p);
    c.roomCode=code;
    room.players.set(p.id,p);
    if(creating)rooms.set(code,room);
    reply(ws,{type:'room_joined',clientId:p.id,room:snapshot(room),sync:sync?SYNC_VERSION:0});
    if(!creating)update(room,'room_update',p.id);
  }
  function handle(ws,raw){
    let msg;
    const c=clients.get(ws);
    if(!c || raw.length>16384)return;
    try{msg=JSON.parse(raw.toString())}catch{return}
    if(!msg || typeof msg.type!=='string')return;
    const now=Date.now();
    if(msg.type==='ping')return reply(ws,{type:'pong'});
    if(msg.type==='resume_room')return resume(ws,c,msg);
    if(msg.type==='join_room'||msg.type==='create_room')return enter(ws,c,msg);
    if(msg.type==='leave_room')return detach(ws);
    const room=rooms.get(c.roomCode);
    const p=room?.players.get(c.clientId);
    if(!p || p.ws!==ws)return;
    if(room.status==='playing' && now>=room.endAt)finish(room);
    if(activeEvents.has(msg.type)){
      if(room.status==='playing')action(room,p,msg,now);
      return;
    }
    if(msg.type==='return_to_lobby'){
      if(room.status==='playing'||(p.sync && room.round!==msg.round))return;
      if(room.status==='finished'){
        room.status='lobby';
        resetRound(room);
      }else if(p.ready)return;
      p.ready=true;
      return update(room);
    }
    if(room.status!=='lobby'||!p.ready)return;
    if(msg.type==='update_player'){
      if(!msg.player||typeof msg.player!=='object')return;
      updatePlayer(room,p,msg.player);
      if(typeof msg.player.callsign==='string')p.originalName=msg.player.callsign.trim().slice(0,14);
      return update(room);
    }
    if(p.id!==room.hostId)return;
    if(msg.type==='restore_sides' && room.mode==='teams'){
      const sides=msg.sides;
      if(!Array.isArray(sides)||sides.length!==room.players.size-1||
         !sides.every(r=>r && room.players.has(r.id)&&r.id!==p.id&&['blue','red'].includes(r.team))||
         new Set(sides.map(r=>r.id)).size!==sides.length)return;
      const allies=1+sides.filter(r=>r.team===p.team).length;
      if(Math.abs(room.players.size-2*allies)>1)return;
      for(const r of sides)room.players.get(r.id).team=r.team;
      return update(room);
    }
    if(msg.type==='update_room_settings'){
      if(['base','upgraded'].includes(msg.armoryRules))room.armoryRules=msg.armoryRules;
      if(Number.isFinite(msg.durationSec))room.timeLeftSec=room.durationSec=duration(msg.durationSec);
      update(room);
    }else if(msg.type==='start_match'){
      if(p.sync && msg.round!==room.round)return;
      if(!matchReady(room)||[...room.players.values()].some(q=>!q.ready||!open(q)))return;
      start(room);
    }
  }
  function accept(ws){
    const clientId='p_'+(++counter).toString(36)+'_'+Math.random().toString(36).slice(2,8);
    clients.set(ws,{clientId,roomCode:null});
    ws.on('message',raw=>handle(ws,raw));
    ws.on('close',()=>{detach(ws,true);clients.delete(ws)});
    reply(ws,{type:'welcome',clientId,sync:SYNC_VERSION});
  }
  function shutdown(){
    for(const room of rooms.values()){
      clearInterval(room.timer);
      for(const p of room.players.values())clearTimeout(p.expire);
    }
    rooms.clear();
    clients.clear();
  }
  return {rooms,accept,shutdown};
}
