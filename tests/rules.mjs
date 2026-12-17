import assert from 'node:assert/strict';
import {createRoomServer,SYNC_VERSION} from '../app/src/engine/RoomServer.mjs';
import {renderBudget} from '../app/src/engine/RenderBudget.js';

const real={now:Date.now,interval:global.setInterval,clear:global.clearInterval,timeout:global.setTimeout,unTimeout:global.clearTimeout};
let clock=12000,tick,expiry;
Date.now=()=>clock;
global.setInterval=fn=>{tick=fn;return 1};
global.clearInterval=()=>{};
global.setTimeout=(fn,ms)=>{assert.equal(ms,10000);expiry=fn;return 2};
global.clearTimeout=()=>{};
const results=[];
const server=createRoomServer(row=>results.push(row));
function connect(){
  const handlers={},feed=[];
  const socket={readyState:1,on:(key,fn)=>handlers[key]=fn,send:raw=>feed.push(JSON.parse(raw))};
  server.accept(socket);
  let seq=0;
  return {id:feed[0].clientId,feed,
    send:(type,args={})=>handlers.message(JSON.stringify({type,life:1,seq:++seq,round:1,...args})),
    close:()=>{socket.readyState=3;handlers.close()},
    last:type=>feed.findLast(e=>e.type===type),
    count:type=>feed.filter(e=>e.type===type).length};
}
try{
  const a=connect(),b=connect(),bad=connect();
  const common={player:{callsign:'SKY',weaponId:'flux',gadgetId:'cooldown'},sync:SYNC_VERSION};
  const key='a'.repeat(32);
  a.send('create_room',{...common,durationSec:60});
  const {room:{code}}=a.last('room_joined');
  b.send('join_room',{...common,key,code});
  const room=server.rooms.get(code);
  a.send('join_room',{code:'0000'});
  assert.equal(room.hostId,a.id);
  assert.equal(room.players.size,2);
  b.send('start_match',{round:0});
  assert.equal(room.status,'lobby');
  a.send('start_match',{round:0});
  const target={targetId:b.id,targetLife:1,damage:500};
  a.send('report_hit',{...target,seq:12});
  a.send('report_hit',{...target,seq:12});
  assert.equal(b.count('player_damaged'),1);
  assert.equal(b.last('player_damaged').remainingHp,152);
  for(let seq=13;seq<=21;seq++){clock+=100;a.send('report_hit',{...target,seq})}
  assert.equal(b.count('player_eliminated'),1);
  assert.equal(room.players.get(b.id).alive,false);
  b.send('tactical_event',{gadget:'cooldown'});
  assert.equal(b.count('cooldown_pulse'),0);
  b.close();
  bad.send('resume_room',{code,key:'z'.repeat(32),clientId:b.id});
  assert.ok(bad.last('error'));
  assert(!a.last('room_update').room.players.some(p=>p.key));
  const back=connect();
  back.send('resume_room',{code,key,clientId:b.id});
  assert.equal(back.last('room_resumed').respawnMs,4000);
  clock+=3999;tick();
  assert.equal(back.count('player_respawn'),0);
  clock++;tick();
  assert.equal(back.last('player_respawn').life,2);
  a.send('report_hit',{...target,seq:25});
  assert.equal(back.count('player_damaged'),0);
  back.send('tactical_event',{gadget:'cooldown',life:1});
  assert.equal(back.count('cooldown_pulse'),0);
  for(let i=0;i<3;i++){
    back.send('tactical_event',{gadget:'cooldown',life:2});
    clock+=4200;
  }
  assert.equal(back.count('cooldown_pulse'),2);
  clock=room.endAt+1;
  a.send('report_hit',{...target,targetLife:2,seq:26});
  tick();
  assert.equal(back.count('player_damaged'),0);
  assert.equal(a.count('match_ended'),1);
  assert.equal(results.length,2);
  a.send('return_to_lobby');
  a.send('start_match');
  assert.equal(room.status,'lobby');
  back.send('return_to_lobby');
  a.send('start_match');
  assert.equal(room.round,2);
  a.send('report_hit',{...target,seq:27});
  assert.equal(room.players.get(b.id).hp,170);
  back.close();
  clock+=10001;expiry();
  assert.equal(room.players.size,1);
  assert.equal(room.status,'lobby');
  assert.equal(a.count('match_cancelled'),1);
  console.log('Passed membership, host-only controls, duplicate and delayed events, life reset, ticket checks, cooldown, deadline, rematch readiness and grace expiry');
}finally{
  server.shutdown();
  Date.now=real.now;global.setInterval=real.interval;global.clearInterval=real.clear;
  global.setTimeout=real.timeout;global.clearTimeout=real.unTimeout;
}
const budget=renderBudget(2);
let now=0,scale=2;
for(let i=0;i<1000;i++)scale=budget.sample(now+=40,true)??scale;
assert(Math.abs(scale-.8)<1e-8);
for(let i=0;i<3500;i++)scale=budget.sample(now+=16,true)??scale;
assert(Math.abs(scale-2)<1e-8);
console.log('Passed adaptive resolution floor and recovery');
