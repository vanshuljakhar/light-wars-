// Node 22+, from the project root
const assert = require('node:assert/strict');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const server=spawn(process.execPath,['server/server.js'],{env:{...process.env,
  LW_HOST:'127.0.0.1',LW_DISCOVERY:'0',PORT:'3199'}});
const connect=async()=>{
  const ws = new WebSocket('ws://127.0.0.1:3199');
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
  return {id,take,events,close:()=>ws.close(),send:(type,data)=>ws.send(JSON.stringify({type,...data}))};
};
(async()=>{
  await once(server.stdout,'data');
  for(const mode of ['ffa','teams']) {
    const clients=await Promise.all(Array.from({length:11},connect));
    const [host]=clients;
    host.send('create_room',{mode});
    const {room:{code,maxPlayers}}=await host.take('room_joined');
    assert.equal(maxPlayers,10);
    host.send('start_match');
    for(let n=1;n<10;n++){
      clients[n].send('join_room',{code,player:{callsign:'NOVA'}});
      const {room}=await clients[n].take('room_joined');
      assert.equal(room.status,'lobby');
      assert.equal(room.players.length,n+1);
    }
    assert.ok(!host.events.some(e=>e.type==='match_started'));
    const extra=clients[10];
    extra.send('join_room',{code});
    assert.match((await extra.take('error')).message,/full \(10\/10\)/);
    const list=await (await fetch('http://127.0.0.1:3199/api/rooms')).json();
    const entry=list.rooms.find(r=>r.code===code);
    assert.equal(entry.players,10);
    assert.equal(entry.maxPlayers,10);
    clients[9].send('leave_room');
    await clients[8].take('room_update');
    // Wait for the host to see the vacancy after the first nine join events.
    for(let n=0;n<10;n++)await host.take('room_update');
    extra.send('join_room',{code});
    assert.equal((await extra.take('room_joined')).room.players.length,10);
    host.send('start_match');
    for(const p of [...clients.slice(0,9),extra]){
      const {room}=await p.take('match_started');
      assert.equal(room.players.length,10);
      assert.equal(new Set(room.players.map(p=>p.callsign)).size,10);
      if(mode==='teams')assert.equal(room.players.filter(p=>p.team==='blue').length,5);
    }
    extra.send('report_hit',{targetId:host.id,damage:10});
    assert.equal((await host.take('player_damaged')).remainingHp,160);
    clients.forEach(c=>c.close());
    console.log(mode,'passed one-player start refusal, 10 seats, full error, rejoin, synchronized start and tenth player scoring');
  }
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.kill());
