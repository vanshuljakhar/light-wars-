import {createRoomServer} from './RoomServer.mjs';

function peer(send){
  const events={};
  return {
    readyState:1,send,
    on(type,fn){events[type]=fn},
    receive(data){if(this.readyState===1)events.message?.(data)},
    close(){this.readyState=3;events.close?.()}
  };
}

// The native host uses exactly the same rules and messages as the web service.
// Native batches keep the cost of crossing the WebView bridge bounded.
export function connectLan(native,code,receive,lost,cached=null){
  const host=!code, peers=new Map();
  let server,local,timer,timeout,remoteId,port,endpoint=cached;
  let stopped=false,connected=false,rejectReady;
  const close=(message='Cancelled',graceful=false)=>{
    if(stopped)return;
    stopped=true;
    clearInterval(timer);
    clearTimeout(timeout);
    server?.shutdown();
    if(graceful && !host && native.leaveLan)native.leaveLan();
    else native.stopLan();
    if(!connected)rejectReady(new Error(message));
  };
  const socket={
    get readyState(){return stopped?3:1},
    get endpoint(){return endpoint},
    get port(){return port},
    close(){close()},
    leave(){close('Left room',true)},
    send(data){
      if(stopped)return;
      if(host)local.receive(data);
      else native.sendLan(remoteId,data);
    }
  };
  const ready=new Promise((resolve,reject)=>{
    rejectReady=reject;
    function fail(reason){
      if(stopped)return;
      close(reason);
      if(connected)lost(reason);
    }
    function deliver(data){
      if(stopped)return;
      let msg;
      try{msg=JSON.parse(data)}catch{return}
      if(!connected && msg?.type==='welcome'){
        connected=true;
        clearTimeout(timeout);
        resolve({socket,clientId:msg.clientId});
      }
      if(connected)receive(msg);
    }
    function process(event){
      if(event==='!')return fail('Could not connect. Check Wi-Fi and try again.');
      if(event.startsWith('+')){
        const id=Number(event.slice(1));
        if(!host){remoteId=id;return}
        const link=peer(data=>native.sendLan(id,data));
        peers.set(id,link);
        server.accept(link);
      }else if(event.startsWith('-')){
        if(!host)return fail('The host disconnected.');
        const id=Number(event.slice(1));
        peers.get(id)?.close();
        peers.delete(id);
      }else{
        const colon=event.indexOf(':');
        const data=event.slice(colon+1);
        if(host)peers.get(Number(event.slice(0,colon)))?.receive(data);
        else deliver(data);
      }
    }
    function pump(){
      if(stopped)return;
      try{
        if(native.pollLanBatch){
          const raw=native.pollLanBatch();
          if(raw)for(const event of JSON.parse(raw)){
            if(stopped)break;
            process(event);
          }
        }else for(let i=0;i<64&&!stopped;i++){
          const event=native.pollLan();
          if(!event)break;
          process(event);
        }
      }catch{fail('Local connection interrupted.')}
    }
    timeout=setTimeout(()=>fail('No room found. Check the code and use the same Wi-Fi or hotspot.'),cached?3800:7500);
    try{
      if(host){
        port=native.hostLan();
        if(!port)return fail('Unable to host. Check Wi-Fi and try again.');
        local=peer(deliver);
        server=createRoomServer(undefined,local);
        server.accept(local);
        timer=setInterval(pump,16);
      }else{
        const find=()=>{
          if(stopped)return;
          try{
            const beacon=cached||JSON.parse(native.getNearbySquads()).find(r=>r.code===code&&
              r.protocol==='lw303'&&Number.isInteger(r.port)&&r.port>=1024&&r.port<=65535&&r.senderIp);
            if(!beacon)return;
            clearInterval(timer);
            endpoint={senderIp:beacon.senderIp,port:beacon.port};
            native.joinLan(endpoint.senderIp,endpoint.port);
            timer=setInterval(pump,16);
          }catch{fail('Wi-Fi discovery unavailable. Try a shared hotspot.')}
        };
        timer=setInterval(find,180);
        find();
      }
    }catch{fail('Unable to start local multiplayer.')}
  });
  return {ready,close};
}
