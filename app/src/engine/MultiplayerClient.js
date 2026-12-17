import {connectLan} from './LanClient.js';
import {SYNC_VERSION} from './RoomServer.mjs';
const LOCAL='ws://127.0.0.1:8080';
const gameEvents=new Set(['shield_state','shield_block','cast_result','headings','player_telemetry','match_tick','player_firing','player_damaged',
  'player_eliminated','player_respawn','cooldown_pulse','flashbang_hit','blast_zone','room_resumed']);
function makeKey(){
  const bytes=globalThis.crypto?.getRandomValues(new Uint8Array(16));
  return bytes?Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join(''):'';
}
function webTransport(target,receive,lost,timeoutMs){
  let socket,timer,rejectReady,opened=false,closed=false;
  function close(){
    if(closed)return;
    closed=true;
    clearTimeout(timer);
    if(!opened)rejectReady(new Error('Connection cancelled'));
    socket?.close();
  }
  const ready=new Promise((resolve,reject)=>{
    rejectReady=reject;
    function fail(reason){
      if(closed)return;
      if(!opened)reject(new Error(reason));
      close();
      if(opened)lost(reason);
    }
    socket=new WebSocket(target);
    timer=setTimeout(()=>fail('Server connection timed out.'),timeoutMs);
    socket.onmessage=ev=>{
      if(closed)return;
      let msg;
      try{msg=JSON.parse(ev.data)}catch{return}
      if(msg?.type==='welcome'&&!opened){
        clearTimeout(timer);
        opened=true;
        resolve({socket,clientId:msg.clientId});
      }
      if(opened)receive(msg);
    };
    socket.onclose=()=>fail('Disconnected from server.');
    socket.onerror=()=>fail('Could not reach the game server.');
  });
  return {ready,close};
}
export class MultiplayerClient{
  constructor(){
    this.listeners=new Set();
    this.session=null;
    this.serverUrl=LOCAL;
    this.clientId=null;
    this.connected=false;
    this.ws=null;
    this.queue=[];
  }
  normalizeWsUrl(url){
    const text=String(url||LOCAL).trim();
    const scheme=/^(?:https?|wss?):\/\//i;
    const raw=scheme.test(text)?text:(/^(localhost|[a-z0-9.-]+\.local|[0-9.]+|\[::1\])(:|\/|$)/i.test(text)?'ws://':'wss://')+text;
    const parsed=new URL(raw);
    parsed.protocol=['https:','wss:'].includes(parsed.protocol)?'wss:':'ws:';
    return parsed.toString().replace(/\/+$/,'');
  }
  normalizeHttpUrl(url){return this.normalizeWsUrl(url).replace(/^ws/,'http')}
  subscribe(fn){this.listeners.add(fn);return ()=>this.listeners.delete(fn)}
  subscribeMatch(fn){
    this.matchListener=fn;
    const pending=this.queue;
    this.queue=[];
    for(const event of pending)fn(event);
    return ()=>{if(this.matchListener===fn)this.matchListener=null};
  }
  emit(event){
    if(gameEvents.has(event.type) && this.session?.playing){
      if(this.matchListener)this.matchListener(event);
      else if(this.queue.length<512)this.queue.push(event);
    }
    for(const fn of this.listeners)fn(event);
  }
  async enter(payload,url){
    this.disconnect();
    const native=globalThis.window?.LightWarsNative;
    const local=!!native?.hostLan && (!url||url===LOCAL);
    const session={native:local?native:null,host:local&&!payload.code,code:payload.code,
      target:this.normalizeWsUrl(url||(local?LOCAL:globalThis.location?.origin)||LOCAL),key:makeKey(),round:0,life:1,seq:0};
    this.session=session;
    this.serverUrl=session.target;
    try{
      await this.open(session,{...payload,sync:SYNC_VERSION,key:session.key});
    }catch(err){
      if(this.session===session)this.disconnect();
      throw err;
    }
  }
  async open(s,payload){
    const resuming=payload.type==='resume_room';
    const attempt={};
    s.attempt=attempt;
    const current=()=>this.session===s && s.attempt===attempt;
    const receive=event=>{
      if(!current()||!event?.type)return;
      s.lastSeen=performance.now();
      if(event.type==='pong'||event.type==='welcome')return;
      if(attempt.settle){
        if(event.type==='error')return attempt.settle(new Error(event.message));
        if(event.type!==(resuming?'room_resumed':'room_joined'))return;
        attempt.settle();
        s.code=event.room.code;
        s.id=this.clientId=event.clientId;
        s.recovering=false;
        if(!resuming)s.sync=event.sync===SYNC_VERSION;
        this.connected=true;
        this.watch(s,attempt);
      }
      if(event.type==='match_started'){
        s.playing=true;
        s.life=1;s.seq=0;
        this.queue=[];
      }
      if(event.type==='player_respawn' && event.playerId===s.id)s.life=event.life??s.life+1;
      if(event.room){
        s.round=event.room.round??0;
        if(event.type==='room_resumed'){
          s.life=event.room.players.find(p=>p.id===s.id)?.life||1;
          s.playing=event.room.status==='playing';
        }
      }
      if(event.type==='match_cancelled'||event.type==='match_ended'||(event.type==='room_resumed'&&!s.playing)){
        s.playing=false;
        this.queue=[];
        this.matchListener=null;
      }
      this.emit(event);
      if(event.type==='room_resumed' && event.result)this.emit(event.result);
    };
    const lost=message=>{
      if(!current())return;
      if(attempt.settle)return attempt.settle(new Error(message));
      if(s.recovering)return;
      this.lost(s,message);
    };
    attempt.link=s.native?connectLan(s.native,s.code,receive,lost,s.endpoint)
      :webTransport(s.target,receive,lost,resuming?2300:6500);
    const {socket}=await attempt.link.ready;
    if(!current())throw new Error('Cancelled');
    s.endpoint=socket.endpoint;
    this.ws=socket;
    s.lastSeen=performance.now();
    await new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>attempt.settle(new Error('The room did not respond.')),resuming?1800:4500);
      attempt.settle=err=>{
        clearTimeout(timer);attempt.settle=null;
        if(err)reject(err);else resolve();
      };
      try{
        if(socket.readyState!==1)throw new Error('Disconnected before joining.');
        socket.send(JSON.stringify(payload));
      }catch(err){attempt.settle?.(err)}
    });
  }
  watch(s,attempt){
    clearInterval(s.watch);
    if(s.host||!s.sync)return;
    s.watch=setInterval(()=>{
      if(s.attempt!==attempt || this.session!==s)return;
      if(performance.now()-s.lastSeen>8000 && attempt.probed===s.lastSeen){
        this.lost(s,'The host stopped responding.');
      }else{
        attempt.probed=s.lastSeen;
        this.send({type:'ping'});
      }
    },3000);
  }
  stopLink(s){
    const old=s.attempt;
    s.attempt=null;
    clearInterval(s.watch);
    old?.settle?.(new Error('Cancelled'));
    old?.link?.close();
    this.ws=null;
    this.connected=false;
  }
  async lost(s,message){
    if(this.session!==s||s.recovering)return;
    this.stopLink(s);
    if(!s.host && s.sync && s.key && s.playing){
      s.recovering=true;
      this.emit({type:'_reconnecting'});
      const deadline=performance.now()+9000;
      const expire=setTimeout(()=>{
        if(this.session===s&&s.recovering)this.fail('Could not restore the match. Rejoin from the lobby.');
      },9000);
      try{
        for(const delay of [150,450,1000,1500,2100]){
          await new Promise(resolve=>setTimeout(resolve,delay));
          if(this.session!==s)return;
          if(performance.now()>=deadline)break;
          try{
            await this.open(s,{type:'resume_room',key:s.key,code:s.code,clientId:s.id,round:s.round});
            return;
          }catch(err){
            if(this.session!==s)return;
            this.stopLink(s);
            message=err.message;
          }
        }
      }finally{clearTimeout(expire)}
    }
    if(this.session===s)this.fail(message);
  }
  fail(message){this.disconnect();this.emit({type:'_disconnected',message})}
  disconnect(){
    const s=this.session;
    if(!s)return;
    this.session=null;
    if(this.connected){
      try{
        if(this.ws.leave)this.ws.leave();
        else if(this.ws.readyState===1)this.ws.send(JSON.stringify({type:'leave_room'}));
      }catch{}
    }
    this.stopLink(s);
    this.queue=[];
    this.matchListener=null;
    this.clientId=null;
  }
  send(payload){
    const s=this.session;
    if(!this.connected||this.ws?.readyState!==1)return false;
    if(payload.type==='telemetry'&&this.ws.bufferedAmount>32768)return false;
    const msg=s.sync?{...payload,round:s.round,life:s.life,seq:++s.seq}:payload;
    try{this.ws.send(JSON.stringify(msg));return true}
    catch{this.lost(s,'Connection interrupted.');return false}
  }
  async fetchRooms(serverUrl) {
    try {
      const base = this.normalizeHttpUrl(serverUrl || this.serverUrl);
      const resp = await fetch(`${base}/api/rooms`, { signal: AbortSignal.timeout(2500) });
      if (!resp.ok) return [];
      const data = await resp.json();
      return data.rooms || [];
    } catch (e) {
      return [];
    }
  }

  async fetchLeaderboard(serverUrl) {
    try {
      const base = this.normalizeHttpUrl(serverUrl || this.serverUrl);
      const resp = await fetch(`${base}/api/leaderboard`, { signal: AbortSignal.timeout(2500) });
      if (!resp.ok) return null;
      const data = await resp.json();
      return data.leaderboard || null;
    } catch (e) {
      return null;
    }
  }

  async submitLeaderboard(serverUrl, entry) {
    try {
      const base = this.normalizeHttpUrl(serverUrl || this.serverUrl);
      await fetch(`${base}/api/leaderboard/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
        signal: AbortSignal.timeout(3000),
      });
    } catch (e) {}
  }
}

export const mpClient = new MultiplayerClient();
