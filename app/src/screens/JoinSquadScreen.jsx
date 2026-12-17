import React,{useState} from 'react';
import {ChevronLeft,Radio,Wifi,Globe2} from 'lucide-react';
import {SoundEngine} from '../engine/SoundEngine';

export default function JoinSquadScreen({onJoinCode,onBack,local}){
  const [code,setCode]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  const read=value=>{
    const shared=value.match(/\bcode\s*[:#-]?\s*([A-Z0-9]{4})\b/i);
    setCode((shared?.[1]||value).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4));
    setError('');
  };
  async function join(e){
    e.preventDefault();
    if(busy||code.length!==4)return;
    e.currentTarget.querySelector('input').blur();
    SoundEngine.uiClick();setBusy(true);setError('');
    try{await onJoinCode(code)}
    catch(err){setBusy(false);setError(err.message)}
  }
  return <div className="lw-screen arena enterRoom">
    <button className="iconBtn" aria-label={busy?"Cancel connection":"Back"} onClick={onBack}><ChevronLeft/></button>
    <section>
      <span className="micro horizontal">{local?<Wifi size={18}/>:<Globe2 size={18}/>} {local?'LOCAL NETWORK':'ONLINE MULTIPLAYER'}</span>
      <h1>JOIN<br/>THE SQUAD</h1>
      <p>{local?'Connect to the host’s Wi-Fi or hotspot.':'Connect to the same game server as your host.'}</p>
    </section>
    <form className="glass" onSubmit={join}>
      <label className="micro horizontal" htmlFor="code"><Radio size={18}/> ROOM CODE</label>
      <input autoFocus id="code" placeholder="K7QX" aria-label="Room code" enterKeyHint="go" autoComplete="off" autoCapitalize="characters"
        value={code} disabled={busy} onChange={e=>read(e.target.value)} onPaste={e=>{e.preventDefault();read(e.clipboardData.getData('text'))}}/>
      <span role="alert">{error||(busy?'Looking for the host… Tap Back to cancel.':'Enter four characters or paste the invite.')}</span>
      <button className="primary startBtn" disabled={busy||code.length!==4}>{busy?'CONNECTING…':'JOIN ROOM'}</button>
    </form>
  </div>
}
