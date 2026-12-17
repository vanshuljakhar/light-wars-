import assert from 'node:assert/strict';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRoomServer} from '../app/src/engine/RoomServer.mjs';
import {settleMatch} from '../app/src/engine/Progression.js';

const rows=[];
const engine=createRoomServer(row=>rows.push(row));
function connect(){
  const handlers={},feed=[];
  engine.accept({readyState:1,on:(key,fn)=>handlers[key]=fn,send:json=>feed.push(JSON.parse(json))});
  return {
    id:feed[0].clientId,
    send:(type,fields)=>handlers.message(JSON.stringify({type,...fields})),
    last:type=>feed.findLast(msg=>msg.type===type)
  };
}
const original={now:Date.now,interval:global.setInterval,clear:global.clearInterval};
let clock=100000,tick;
try{
  Date.now=()=>clock;
  global.setInterval=fn=>{tick=fn;return 1};
  global.clearInterval=()=>{};
  const a=connect(), b=connect();
  a.send('create_room',{player:{profileId:'one',callsign:'NOVA'}});
  const {code}=a.last('room_joined').room;
  b.send('join_room',{code,player:{profileId:'two',callsign:'NOVA'}});
  const room=engine.rooms.get(code);
  assert.ok(b.last('room_joined').room.players.every(p=>!('profileId' in p)));
  b.send('update_room_settings',{durationSec:600});
  assert.equal(room.durationSec,180);
  a.send('update_room_settings',{durationSec:700});
  assert.equal(room.durationSec,600);
  a.send('update_room_settings',{durationSec:1});
  assert.equal(b.last('room_update').room.durationSec,60);
  a.send('start_match');
  a.send('update_room_settings',{durationSec:300});
  clock+=17000;tick();
  assert.equal(b.last('match_tick').timeLeftSec,43);
  for(const damage of [160,10]) a.send('report_hit',{targetId:b.id,damage});
  clock+=43000;tick();
  const result={...a.last('match_ended'),mode:'ffa'};
  assert.equal(result.standings[0].id,a.id);
  assert.equal(result.standings[0].kills,1);
  assert.deepEqual(rows.map(r=>r.id),['one','two']);
  const profile={xp:320,level:1,rating:1000,stats:{},history:Array(20).fill({}),supplyDrops:[]};
  const {next}=settleMatch(profile,result,a.id,clock);
  assert.deepEqual([next.stats.wins,next.stats.matches,next.level,next.history.length,next.history[0].date,next.rating],[1,1,2,20,clock,1051]);
  assert.equal(next.rating,rows[0].rating);
  assert.equal(profile.supplyDrops.length,0);
  a.send('return_to_lobby');a.send('start_match');
  clock+=61000;tick();
  const tied=a.last('match_ended');
  assert.deepEqual(tied.standings.map(s=>s.place),[1,1]);
  assert.equal(rows[2].wins,0);
  for(const mode of ['ffa','teams']){
    const {result}=settleMatch(profile,{...tied,mode},a.id,clock,()=>1);
    assert.ok(result.draw&&!result.won);
  }
}finally{
  engine.shutdown();
  Date.now=original.now;
  global.setInterval=original.interval;global.clearInterval=original.clear;
}
const dir=mkdtempSync(join(tmpdir(),'horizon-'));
const server=spawn(process.execPath,['server/server.js'],{env:{...process.env,PORT:'3199',LW_DATA_DIR:dir,LW_HOST:'127.0.0.1',LW_DISCOVERY:'0'}});
try{
  await once(server.stdout,'data',{signal:AbortSignal.timeout(5000)});
  const url='http://127.0.0.1:3199/api/leaderboard';
  for(const id of ['one','two','one']){
    const r=await fetch(url+'/submit',{method:'POST',body:JSON.stringify({callsign:'NOVA',id,rating:1010})});
    assert.ok(r.ok);
  }
  const {leaderboard}=await (await fetch(url)).json();
  assert.deepEqual(leaderboard.map(p=>p.id).sort(),['one','two']);
  console.log('Passed room settings, deadline, ties, rewards, history, stable leaderboard IDs and same-name profiles');
}finally{
  server.kill();rmSync(dir,{recursive:true,force:true});
}
