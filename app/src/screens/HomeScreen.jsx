import React, {useState} from 'react';
import {Users,Radio,Wrench,Layers,Package,Trophy,Settings,ChevronRight,Wifi,Crosshair,Globe2,Sunrise,CloudLightning,Waves} from 'lucide-react';
import HangarWeather from '../components/HangarWeather';
import GunPreview3D from '../components/GunPreview3D';
import {scenes,Funds} from '../components/Shell';
import {WEAPONS,FINISHES,getRankInfo,computeGunLevelAndMk} from '../data/gameData';
import {MAX_PLAYERS,MIN_PLAYERS} from '../engine/RoomServer.mjs';
import {SoundEngine} from '../engine/SoundEngine';

export default function HomeScreen({profile,onNavigate,onCreateSquad,onPreferences,notice}) {
  const [mode,setMode]=useState(profile.settings.mode||'ffa');
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const id=profile.equippedWeapon;
  const w=WEAPONS[id], rank=getRankInfo(profile.rating);
  const upgrades=profile.weaponUpgrades[id] || {};
  const finish=profile.weaponFinishes[id]||'standard';
  const {mk}=computeGunLevelAndMk(upgrades);
  const {scene='dawn',graphics,reducedMotion}=profile.settings;
  const index=Math.max(0,scenes.findIndex(s=>s[0]===scene));
  const Icon=[Sunrise,CloudLightning,Waves][index];
  const local=window.LightWarsNative && profile.settings.serverUrl==='ws://127.0.0.1:8080';
  const go=screen=>()=>{SoundEngine.uiClick();onNavigate(screen)};
  const create=async()=>{
    SoundEngine.uiClick(); setBusy(true);
    try {await onCreateSquad(mode)}
    catch(e){setBusy(false);setError(e.message)}
  };
  return <main className="lw-screen arena home">
    {scene==='storm' && graphics!=='battery' && !reducedMotion && !matchMedia('(prefers-reduced-motion: reduce)').matches && <HangarWeather/>}
    <header className="command">
      <div className="brand"><i/>LIGHT WARS <em>AR</em></div>
      <button className="identity" disabled={busy} aria-label="Player profile" onClick={go('locker')}>
        <span className="levelBadge">{profile.level}</span>
        <span>{profile.callsign}<small>{rank.name} · {profile.xp%350} / 350 XP</small>
          <i className="xpTrack"><b style={{width:100*(profile.xp%350)/350+'%'}}/></i></span>
      </button>
      <Funds profile={profile}/>
      <button aria-label="Cycle menu scene" className="sceneCycle" onClick={()=>{
        SoundEngine.uiClick();onPreferences({scene:scenes[(index+1)%scenes.length][0]});
      }}><Icon size={17}/>{scenes[index][1]}<span>{scenes.map(([key])=><i key={key} className={key===scene?'lit':''}/>)}</span></button>
      <button className="iconBtn" disabled={busy} aria-label="Settings" onClick={go('settings')}><Settings size={20}/></button>
    </header>
    <section className="homeStage">
      <div className="matchPick">
        <div className="micro signal">{local?<Wifi size={15}/>:<Globe2 size={14}/>}{local?'LOCAL MULTIPLAYER':'ONLINE MULTIPLAYER'}</div>
        <div className="modeRow">
          {['ffa','teams'].map(m=><button key={m} disabled={busy} aria-pressed={mode===m}
            onClick={()=>{setMode(m);onPreferences({mode:m});SoundEngine.uiClick()}}>{m==='ffa'?<Crosshair/>:<Users/>}
            <span>{m==='ffa'?'FREE FOR ALL':'TEAMS'}</span><small>{MIN_PLAYERS}–{MAX_PLAYERS} PLAYERS</small></button>)}
        </div>
        <button className="lw-btn-primary startBtn" disabled={busy} onClick={create}>{busy?'CONNECTING…':'CREATE ROOM'}<ChevronRight/></button>
        <button className="joinBtn" disabled={busy} onClick={go('join')}><Radio size={18}/>JOIN WITH CODE</button>
        <small role="status">{error||notice||(local?'Play together on one Wi-Fi network or hotspot.':'Join friends with a four-character code.')}</small>
      </div>
      <div className="showcase">
        <GunPreview3D weaponId={id} finishId={finish} upgrades={upgrades} autoSpin reduceMotion={reducedMotion} lowPower={graphics==='battery'}/>
        <button className="equipped" disabled={busy} onClick={go('gunsmith')}>
          <small className="micro">{FINISHES[finish]?.name}　/　MK {mk}</small>
          <b>{w.name}<ChevronRight size={20}/></b>
        </button>
      </div>
    </section>
    <nav className="dock">{[['gunsmith',Wrench,'GUNSMITH'],['locker',Layers,'LOCKER'],['supply_drops',Package,'SUPPLY DROPS'],['leaderboard',Trophy,'LEADERBOARD']].map(([key,Glyph,label])=>
      <button key={key} onClick={go(key)} disabled={busy}><Glyph/>{label}
      {key==='supply_drops' && profile.supplyDrops.length>0 && <b>{profile.supplyDrops.length}</b>}</button>)}</nav>
  </main>;
}
