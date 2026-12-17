// Node 22+, from the project root
const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const server=spawn(process.execPath,['server/server.js'],{env:{...process.env,
  LW_HOST:'127.0.0.1',LW_DISCOVERY:'0',PORT:'3198'}});
const connect=async()=>{
  const ws = new WebSocket('ws://127.0.0.1:3198');
  const events=[];
  ws.onmessage=ev=>events.push(JSON.parse(ev.data));
  const take=async type=>{
    for(let n=0;n<150;n++){
      const i=events.findIndex(e=>e.type===type);
      if(i>=0)return events.splice(i,1)[0];
      await new Promise(r=>setTimeout(r,15));
    }
    throw Error('Missing '+type);
  };
  const {clientId:id}=await take('welcome');
  return {id,take,events,send:(type,data)=>ws.send(JSON.stringify({type,...data}))};
};
(async()=>{
  await once(server.stdout,'data');
  const a=await connect(), b=await connect(), c=await connect();
  a.send('create_room',{mode:'teams'});
  const {room:{code}}=await a.take('room_joined');
  b.send('join_room',{code});
  await b.take('room_joined');
  c.send('join_room',{code});
  await c.take('room_joined');
  a.send('add_bot');
  a.send('start_match');
  const {room}=await b.take('match_started');
  assert.equal(room.players.length,3);
  a.send('report_hit',{targetId:c.id,damage:100});
  a.send('report_hit',{targetId:b.id,damage:'no'});
  a.send('tactical_event',{gadget:'grenade',damage:100});
  const blast=await a.take('player_damaged');
  assert.equal(blast.targetId,b.id);
  assert.equal(blast.remainingHp,105);
  b.send('tactical_event',{gadget:'cooldown'});
  assert.equal((await a.take('cooldown_pulse')).hp,140);
  a.send('report_hit',{targetId:b.id,damage:160});
  assert.equal((await a.take('player_damaged')).damage,140);
  assert.equal((await a.take('player_eliminated')).teamScores.blue,1);
  a.send('report_hit',{targetId:b.id,damage:160});
  await a.take('match_tick');
  assert.equal(a.events.some(e=>e.type==='player_eliminated'),false);
  console.log('Passed friendly fire, rejected bot requests, blast HP, healing, team scoring and duplicate elimination checks');
})().catch(e=>{console.error(e); process.exitCode=1;}).finally(()=>server.kill());
