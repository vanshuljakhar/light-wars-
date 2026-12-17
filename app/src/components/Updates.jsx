import React,{useEffect,useState,useRef} from 'react';
import {Download,RefreshCw} from 'lucide-react';

function endpoint(text){
  const url=new URL(text.replace(/^ws/i,'http'));
  const lan=/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(url.hostname)&&/^[\d.]+$/.test(url.hostname);
  if(url.username||url.password||url.search||url.hash||url.pathname!=='/'||
    !(url.protocol==='https:'||(url.protocol==='http:'&&lan)))throw Error('Use HTTPS or a private Wi-Fi IP address.');
  return url.origin;
}
const device=()=>window.LightWarsUpdates;
export function useUpdates(settings,screen){
  const [release,setRelease]=useState(null),[status,setStatus]=useState(''),[hidden,dismiss]=useState(false);
  const [phase,setPhase]=useState('idle');
  const id=useRef(0),last=useRef(0);
  const auto=settings.autoUpdate!==false;
  const fallback=settings.serverUrl==='ws://127.0.0.1:8080'?'':settings.serverUrl;
  const url=settings.updateServer||fallback;
  const download=r=>{
    device().download(r.base,r.versionCode,r.size,r.sha256);
    setPhase('downloading');setStatus('Downloading and verifying…');
  };
  useEffect(()=>{
    if(phase!=='downloading')return;
    const timer=setInterval(()=>{
      const state=device().state();
      if(state==='downloading')return;
      setPhase(state);setStatus(state==='ready'?'Verified · Ready to install':'Could not verify the update. Check the source and signing key.');
    },600);
    return ()=>clearInterval(timer);
  },[phase]);
  async function check(value=url,manual=false){
    if(!device()||phase==='downloading')return;
    const serial=++id.current;
    setStatus('Checking…');setPhase('checking');setRelease(null);
    last.current=Date.now();
    const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),8500);
    try{
      if(!value)throw Error('Add an update server first.');
      const base=endpoint(value),pkg=device().packageId();
      const res=await fetch(base+'/api/update/'+pkg,{signal:abort.signal,cache:'no-store'});
      if(!res.ok)throw Error('No signed release published for this app.');
      const r=await res.json();
      if(serial!==id.current)return;
      if(pkg!==r.packageId||!Number.isSafeInteger(r.versionCode)||!Number.isSafeInteger(r.size)||
          r.size<=0||r.size>134217728||!/^[a-f0-9]{64}$/.test(r.sha256)||typeof r.version!=='string')throw Error('Invalid update details.');
      if(r.versionCode<=device().version()){
        setStatus('You’re up to date.');setPhase('idle');return;
      }
      const next={...r,base};
      setRelease(next);dismiss(false);
      setPhase('available');setStatus('Update available · '+r.version);
      if(!manual&&auto&&device().unmetered())download(next);
    }catch(e){
      if(serial===id.current){setStatus(e.message||'Unable to check for updates.');setPhase('idle')}
    }finally{clearTimeout(timer)}
  }
  useEffect(()=>{
    id.current++;last.current=0;setRelease(null);dismiss(false);setStatus('');
  },[url,auto]);
  useEffect(()=>{
    if(!device()||screen!=='home'||!auto||!url)return;
    const run=()=>{if(!document.hidden&&Date.now()-last.current>21600000)check()};
    run();
    const interval=setInterval(run,3600000);
    document.addEventListener('visibilitychange',run);
    return ()=>{clearInterval(interval);document.removeEventListener('visibilitychange',run)};
  },[url,auto,screen]);
  const act=()=>{
    if(phase==='ready'){
      setStatus('If prompted, allow installs, return and tap Install again.');
      device().install(release.sha256);
    }else if(release)download(release);
  };
  return {release,status,phase,auto,url,hidden,dismiss,check,act,label:phase==='ready'?'INSTALL':'DOWNLOAD'};
}
export function UpdateNotice({updates:u}){
  if(!u.release||u.hidden||u.phase==='downloading')return null;
  return <div className="updateShade"><section className="glass">
    <span className="micro">LIGHT WARS AR</span>
    <strong className="pageTitle">UPDATE {u.release.version}</strong>
    <p>{u.status}</p>
    <div className="horizontal"><button className="outline" onClick={()=>u.dismiss(true)}>LATER</button>
    <button className="primary" onClick={u.act}><Download size={16}/>{u.label}</button></div>
  </section></div>;
}
export function UpdateSettings({updates:u,settings,save}){
  const [text,set]=useState(settings.updateServer||''),[error,fail]=useState('');
  return <><div className="glass">
    <span className="micro">Automatic updates</span>
    <div className="setting"><span><RefreshCw/>Check on launch</span><button role="switch" aria-label="Automatic updates"
      aria-checked={u.auto} className={'lw-toggle '+(u.auto?'on':'')} onClick={()=>save({autoUpdate:!u.auto})}/></div>
    <p>Downloads new versions on unmetered networks. Android asks before installing.</p>
    <p>Use the game server or enter a separate update address for local play.</p>
  </div><div className="glass">
    <span className="micro">Update server</span>
    <input disabled={u.phase==='downloading'} placeholder="https://your-server" aria-label="Update server" value={text} onChange={e=>{set(e.target.value);fail('')}}/>
    <div className="horizontal"><button className="outline" disabled={['downloading','checking'].includes(u.phase)} onClick={()=>{
      try{
        const addr=text.trim()?endpoint(text.trim()):'';
        const value=addr||(settings.serverUrl==='ws://127.0.0.1:8080'?'':settings.serverUrl);
        save({updateServer:addr});fail('');
        setTimeout(()=>u.check(value,true),100);
      }catch(e){fail(e.message)}
    }}>SAVE &amp; CHECK</button>
    {u.release&&u.phase!=='downloading'&&<button className="primary" onClick={u.act}>{u.label}</button>}</div>
    <p role="status">{error||u.status||'Pulse · 3.5.0'}</p>
  </div></>;
}
