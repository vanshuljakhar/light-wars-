import assert from 'node:assert/strict';
import {setTimeout as wait} from 'node:timers/promises';
import {MultiplayerClient} from '../app/src/engine/MultiplayerClient.js';

const local='ws://127.0.0.1:8080',host=new MultiplayerClient(),guest=new MultiplayerClient();
const frames=[[],[]];
let generation=0,found=0,code;
function detach(){
  frames[0].push('-'+generation);
  frames[1].push('-1');
}
function bridge(i){
  return {
    hostLan:()=>41123,
    getNearbySquads:()=>{
      found++;
      return JSON.stringify(code?[{protocol:'lw303',code,senderIp:'192.168.55.19',port:41123}]:[]);
    },
    joinLan(ip,port){
      assert.equal(ip,'192.168.55.19');
      assert.equal(port,41123);
      generation++;
      frames[0].push('+'+generation);
      frames[1].push('+1');
    },
    pollLanBatch(){return frames[i].length?JSON.stringify(frames[i].splice(0,64)):null},
    sendLan(id,data){
      if(!i && id!==generation)return;
      frames[1-i].push((i?generation:1)+':'+data);
    },
    leaveLan(){frames[0].push(generation+':{"type":"leave_room"}');detach()},
    stopLan(){}
  };
}
function next(c,type){
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>{unsub();reject(Error(type))},3500);
    const unsub=c.subscribe(m=>{
      if(m.type===type){clearTimeout(timer);unsub();resolve(m)}
    });
  });
}
try{
  global.window={LightWarsNative:bridge(1)};
  const pending=guest.enter({type:'join_room',code:'TEST'},local);
  guest.disconnect();
  await assert.rejects(pending);
  global.window={LightWarsNative:bridge(0)};
  await host.enter({type:'create_room',mode:'teams',player:{weaponId:'flux'}},local);
  code=host.session.code;
  global.window={LightWarsNative:bridge(1)};
  await guest.enter({type:'join_room',code},local);
  const start=next(guest,'match_started');
  host.send({type:'start_match'});
  await start;
  const id=guest.clientId, searches=found;
  const hit=next(guest,'player_damaged');
  host.send({type:'report_hit',targetId:id,targetLife:1});
  await hit;
  const recovery=next(guest,'room_resumed');
  detach();
  const result=await recovery;
  assert.equal(result.room.players.find(p=>p.id===id).hp,152);
  assert.equal(result.clientId,id);
  assert.equal(found,searches);
  const cancel=next(host,'match_cancelled');
  guest.disconnect();
  assert.equal((await cancel).room.players.length,1);
  await wait(70);
  assert.equal(guest.session,null);
  console.log('Passed cancelled LAN search, batched transport, in-game recovery using cached host, and intentional exit');
}finally{
  host.disconnect();guest.disconnect();delete global.window;
}
