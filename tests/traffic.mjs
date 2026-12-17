// Run with an optional path to a prior room engine for paired measurements.
// Count outbound heading messages and UTF-8 payload bytes, excluding clock ticks,
// match events, transport framing, and client-to-server messages.
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {createRoomServer,SYNC_VERSION} from '../app/src/engine/RoomServer.mjs';
import {headingPublisher} from '../app/src/engine/Telemetry.js';
const base=process.argv[2]?(await import(resolve(process.argv[2]))).createRoomServer:null;
const saved={clock:Date.now,set:global.setInterval,clear:global.clearInterval};
function measure(engine,moving,legacy){
  let count=0,bytes=0,time=0,nextTimer=0,interval,fn,room;
  const sampleCounts=new Map();
  Date.now=()=>time;
  global.setInterval=(f,ms)=>{fn=f;nextTimer=ms;interval=ms;return 1};
  global.clearInterval=()=>{};
  const server=engine();
  const clients=[];
  try{
    for(let i=0;i<10;i++){
      const events={};
      let seq=0;
      server.accept({readyState:1,on:(key,f)=>events[key]=f,send:json=>{
        const msg=JSON.parse(json);
        if(msg.type==='room_joined')room=msg.room;
        if(msg.type==='headings'||msg.type==='player_telemetry'){
          count++;bytes+=Buffer.byteLength(json);
          for(const [id] of msg.samples||[[msg.playerId]]){
            if(id===room.players[i].id)continue;
            const pair=i+'-'+id;
            sampleCounts.set(pair,(sampleCounts.get(pair)||0)+1);
          }
        }
      }});
      const send=msg=>events.message(JSON.stringify({round:1,seq:++seq,life:1,...msg}));
      send({type:i?'join_room':'create_room',code:room?.code,sync:SYNC_VERSION});
      clients.push({send,publish:headingPublisher(send),phase:(i*73)%250});
    }
    clients[0].send({type:'start_match',round:0});
    for(time=0;time<=30050;time++){
      if(time<30000)clients.forEach(({send,publish,phase},i)=>{
        if((time-phase)%250!==0)return;
        const compass=i<moving?Math.round(time/30+i*11)%360:i*25;
        if(legacy)send({type:'telemetry',compass});else publish(time,compass);
      });
      if(time===nextTimer){nextTimer+=interval;fn()}
    }
    assert.equal(sampleCounts.size,90);
    assert(Math.min(...sampleCounts.values())>=40);
    return {messages:count,bytes};
  }finally{
    server.shutdown();
    Date.now=saved.clock;global.setInterval=saved.set;global.clearInterval=saved.clear;
  }
}
for(const moving of [0,5,10]){
  const prior=base?measure(base,moving,true):{messages:10800};
  const relay=measure(createRoomServer,moving,false);
  assert(relay.messages<prior.messages);
  console.log(JSON.stringify({seconds:30,moving,prior,relay}));
}
