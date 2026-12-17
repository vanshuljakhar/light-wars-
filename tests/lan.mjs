import {connectLan} from '../app/src/engine/LanClient.js';
import assert from 'node:assert/strict';
import {setTimeout as wait} from 'node:timers/promises';
const frames=[[],[]], messages=[[],[]];
let code;
const bridge=i=>({
  hostLan:()=>45555,
  getNearbySquads:()=>JSON.stringify([{protocol:'lw303',code,port:45555,senderIp:'192.168.0.10'}]),
  joinLan(ip,port){
    assert.equal(ip,'192.168.0.10');
    assert.equal(port,45555);
    frames.forEach(f=>f.push('+1'));
  },
  pollLan:()=>frames[i].shift(),
  sendLan(id,json){frames[1-i].push(id+':'+json);},
  stopLan(){frames[1-i].push('-1');},
});
async function take(i,type){
  for(let n=0;n<100;n++){
    const idx=messages[i].findIndex(m=>m.type===type);
    if(idx!==-1)return messages[i].splice(idx,1)[0];
    await wait(10);
  }
  throw Error('Missing '+type);
}
const host = await connectLan(bridge(0),null,m=>messages[0].push(m),()=>{}).ready;
let guest;
try {
  const send=(p,type,fields={})=>p.socket.send(JSON.stringify({type,...fields}));
  send(host,'create_room');
  code=(await take(0,'room_joined')).room.code;
  assert.match(code,/^[A-Z0-9]{4}$/);
  send(host,'start_match');
  assert.ok(!messages[0].some(m=>m.type==='match_started'));
  guest=await connectLan(bridge(1),code,m=>messages[1].push(m),()=>{}).ready;
  send(guest,'join_room',{code});
  assert.equal((await take(1,'room_joined')).room.players.length,2);
  send(host,'start_match');
  await take(1,'match_started');
  send(guest,'report_hit',{targetId:host.clientId,damage:25});
  assert.equal((await take(0,'player_damaged')).remainingHp,145);
  guest.socket.close();
  assert.equal((await take(0,'match_cancelled')).room.status,'lobby');
  console.log('Passed Android adapter simulation, discovery, code join, host, damage and leaving');
} finally { guest?.socket.close(); host.socket.close(); }
