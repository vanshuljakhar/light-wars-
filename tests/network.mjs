// Real WebSockets, no renderer. Exercise a complete room with the shipped client.
import {MultiplayerClient} from '../app/src/engine/MultiplayerClient.js';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {setTimeout as wait} from 'node:timers/promises';
const base='http://127.0.0.1:3214';
const dir=mkdtempSync(join(tmpdir(),'multiplayer-'));
const server=spawn(process.execPath,['server/server.js'],{env:{...process.env,PORT:'3214',LW_HOST:'127.0.0.1',LW_DATA_DIR:dir,LW_DISCOVERY:'0'}});
const clients=[];
function make(){
  const c=new MultiplayerClient();
  c.feed=[];
  c.subscribe(msg=>c.feed.push(msg));
  c.take=async (type,check=()=>true)=>{
    for(let i=0;i<400;i++){
      const idx=c.feed.findIndex(m=>m.type===type&&check(m));
      if(idx!==-1)return c.feed.splice(idx,1)[0];
      await wait(12);
    }
    throw new Error('Missing '+type+' for '+c.clientId+' after '+c.feed.slice(-6).map(e=>e.type));
  };
  clients.push(c);
  return c;
}
try{
  await once(server.stdout,'data',{signal:AbortSignal.timeout(6000)});
  const a=make(),b=make();
  const player={callsign:'NOVA',weaponId:'flux',gadgetId:'cooldown'};
  const create={type:'create_room',player};
  const abandoned=a.enter(create,base);
  a.disconnect();
  await assert.rejects(abandoned);
  await a.enter(create,base);
  const {room:{code}}=await a.take('room_joined');
  const joinRoom={type:'join_room',code,player};
  await assert.rejects(b.enter({...joinRoom,code:'0000'},base),/not found/);
  const group=[b,...Array.from({length:8},make)];
  await Promise.all(group.map(c=>c.enter(joinRoom,base)));
  const extra=make();
  await assert.rejects(extra.enter(joinRoom,base),/full/);
  await a.take('room_update',msg=>msg.room.players.length===10);
  a.send({type:'start_match'});
  await Promise.all([a,...group].map(c=>c.take('match_started')));
  const id=b.clientId;
  for(const c of [a,...group])c.send({type:'telemetry',compass:25});
  await a.take('headings');
  const tag={type:'report_hit',targetId:id,targetLife:1,damage:199};
  a.send(tag);
  assert.equal((await b.take('player_damaged')).remainingHp,152);
  const pending=[];
  b.subscribeMatch(e=>pending.push(e));
  assert.equal(pending.filter(e=>e.type==='player_damaged').length,1);
  b.ws.close();
  await b.take('_reconnecting');
  const resume=await b.take('room_resumed');
  assert.equal(b.clientId,id);
  assert.equal(resume.room.players.length,10);
  assert.equal(resume.room.players.find(p=>p.id===id).hp,152);
  assert(!resume.room.players.some(p=>'key' in p || 'profileId' in p));
  b.send({type:'tactical_event',gadget:'cooldown'});
  assert.equal((await b.take('cooldown_pulse')).hp,170);
  a.ws.close();
  await a.take('room_resumed');
  assert.equal(a.clientId,a.session.id);
  a.disconnect();
  await b.take('room_update',m=>m.room.players.length===9);
  const host=(await b.fetchRooms(base));
  assert.equal(host.length,0);
  for(const c of group.slice(1))c.disconnect();
  await b.take('match_cancelled',m=>m.room.players.length===1&&m.room.hostId===id);
  await extra.enter(joinRoom,base);
  b.send({type:'start_match'});
  const {room}=await extra.take('match_started');
  assert.equal(room.round,2);
  assert(room.players.every(p=>p.hp===170 && p.kills===0));
  b.disconnect();extra.disconnect();
  await wait(150);
  assert.equal((await (await fetch(base+'/api/health')).json()).activeRooms,0);
  console.log('Passed cancelled join, retry, 10 clients, ordered delivery during mount, guest and host reconnect, exact HP, migration, cancellation and cleanup');
}finally{
  clients.forEach(c=>c.disconnect());
  server.kill();rmSync(dir,{recursive:true,force:true});
}
