import {UpdateSettings} from '../components/Updates';
import React,{useState} from 'react';
import {Header,Tabs,ScenePicker} from '../components/Shell';
import {NativeBridge} from '../engine/NativeBridge';
import {SoundEngine} from '../engine/SoundEngine';
import {mpClient} from '../engine/MultiplayerClient';
import {Volume2,Vibrate,Sliders,Radio,Camera,ShieldCheck,Eye,Unlock,Wind,Sun} from 'lucide-react';
function Toggle({label,icon:Icon,value,onChange}){
  return <div className="setting">
    <span><Icon/>{label}</span>
    <button role="switch" aria-label={label} aria-checked={!!value} className={'lw-toggle '+(value?'on':'')} onClick={()=>onChange(!value)}/>
  </div>
}
export default function SettingsScreen({updates,profile,onUpdateSettings:save,onResetProgress,onBack}){
  const s=profile.settings;
  const [tab,setTab]=useState('play');
  const defaultUrl=NativeBridge.isNative()?'ws://127.0.0.1:8080':location.origin;
  const [url,setUrl]=useState(s.serverUrl===defaultUrl?'':s.serverUrl);
  const [note,status]=useState('');
  const change=patch=>{SoundEngine.uiClick();save(patch)};
  const toggle=(key,label,icon)=> <Toggle label={label} icon={icon} value={s[key]} onChange={v=>change({[key]:v})}/>;
  const storeUrl=()=>{
    const text=url.trim();
    try {
      if(text && !/^(https?:\/\/|wss?:\/\/)?[\w.-]+(:\d+)?\/?$/i.test(text))throw Error();
      const target=new URL(text?mpClient.normalizeWsUrl(text):defaultUrl);
      if(!target.hostname)throw Error();
      change({serverUrl:text?target.origin:defaultUrl});status(text?'Server saved.':'Default connection restored.');
    }catch{status('Enter a host name with an optional port or HTTPS address.')}
  };
  const vol=Math.round(100*(s.volume??.82));
  return <main className="lw-screen subpage">
    <Header title="SETTINGS" onBack={onBack}>
      <Tabs items={[[ 'play','Controls'],['visual','Display'],['system','System'],...(window.LightWarsUpdates?[[ 'updates','Updates']]:[])]} active={tab} onChange={setTab}/>
    </Header>
    <section className="settingsGrid lw-scroll">
      {tab==='play'&&<>
        <div className="glass">
          <Toggle label="Sound effects" icon={Volume2} value={s.sound!==false} onChange={v=>{
            SoundEngine.setEnabled(v);if(v)SoundEngine.unlock();change({sound:v});
          }}/>
          <div className="horizontal">
            <input type="range" aria-label="Effects volume" min="0" max="100" step="1" disabled={s.sound===false} value={vol} onChange={e=>save({volume:Number(e.target.value)/100})}/>
            {vol}% <button className="outline" disabled={s.sound===false || vol===0} onClick={()=>SoundEngine.fireWeapon(profile.equippedWeapon)}>TEST</button>
          </div>
          {toggle('haptics','Haptics',Vibrate)}
        </div>
        <div className="glass">
          <div className="setting"><span><Sliders/>Gyro sensitivity</span><b>{s.sensitivity.toFixed(2)}×</b></div>
          <input type="range" aria-label="Gyro sensitivity" min=".5" max="2" step=".05" value={s.sensitivity} onChange={e=>save({sensitivity:Number(e.target.value)})}/>
          <button className="outline" onClick={()=>change({sensitivity:1,volume:.82,sound:true,haptics:true})}>RESTORE CONTROLS</button>
          <p>Adjust how quickly your view turns when you move your phone.</p>
        </div>
      </>}
      {tab==='visual'&&<>
        <div className="glass">
          <span className="micro">Graphics quality</span>
          <div className="setting">{['high','battery'].map(k=><button key={k} className="outline" aria-pressed={s.graphics===k} onClick={()=>change({graphics:k})}>{k==='high'?'HIGH DETAIL':'BATTERY SAVER'}</button>)}</div>
          {toggle('reducedMotion','Reduce motion',Wind)}
          {toggle('reduceFlash','Reduce flashes',Sun)}
        </div>
        <div className="glass">
          <span className="micro">Menu scene</span>
          <ScenePicker value={s.scene} onChange={scene=>save({scene})}/>
          <p>Choose your backdrop. Matches use your camera.</p>
        </div>
      </>}
      {tab==='updates'&&<UpdateSettings updates={updates} settings={s} save={save}/>}
      {tab==='system'&&<>
        <div className="glass">
          <div className="setting"><span><Radio/>Multiplayer server</span></div>
          <p>{NativeBridge.isNative()?'Leave blank for Wi-Fi or hotspot play.':'Leave blank to use the current site.'}</p>
          <input value={url} aria-label="Server URL" placeholder="Optional server URL" onChange={e=>{setUrl(e.target.value);status('')}}/>
          <div className="horizontal"><button className="outline" onClick={()=>{setUrl('');change({serverUrl:defaultUrl});status('Default connection restored.')}}>DEFAULT</button><button className="primary" onClick={storeUrl}>SAVE</button></div>
          <p role="status">{note}</p>
        </div>
        <div className="glass">
          <Toggle label="Remember players" icon={ShieldCheck} value={s.rememberTeams!==false} onChange={v=>change({rememberTeams:v})}/>
          {toggle('visionDebug','Camera diagnostics',Eye)}
          {toggle('unlockAll','Unlock all · Sandbox',Unlock)}
          <p className="horizontal"><ShieldCheck size={18}/>Camera frames stay on your device.</p>
          <div className="horizontal">
            {NativeBridge.isNative()&&<button className="outline" onClick={()=>NativeBridge.requestPermissions()}><Camera size={15}/>CAMERA</button>}
            <button className="outline danger" onClick={()=>{if(window.confirm('Erase this profile, match history and all unlocks on this device?')){onResetProgress();setUrl('');status('Profile reset.')}}}>RESET SAVE</button>
          </div>
        </div>
      </>}
    </section>
  </main>
}
