import {familiarSides} from '../engine/SquadMemory';
import { MAX_PLAYERS, MIN_PLAYERS } from '../engine/RoomServer.mjs';
import { mpClient } from '../engine/MultiplayerClient';
import React, { useEffect, useState } from 'react';
import { ChevronLeft, Share2, Shirt, Plus, ArrowLeftRight } from 'lucide-react';
import { cardImage } from '../engine/cardImage';
import { NativeBridge } from '../engine/NativeBridge';
import { SoundEngine } from '../engine/SoundEngine';

import { WEAPONS } from '../data/gameData';
export default function SquadRoomScreen({
  room,notice,
  localPlayerId,
  profile,
  onDuration, onToggleArmoryRules,
  onSwitchTeam,
  onSaveShirtColor,
  onStartMatch,
  onLeave,
}) {
  const [calibrating, setCalibrating] = useState(false);
  const [cameraStatus,setCameraStatus]=useState("Starting camera…");
  const [calCountdown, setCalCountdown] = useState(2);
  const [liveSample, setLiveSample] = useState(profile.shirtColor || { h: 215, s: 0.65, v: 0.65, hex: '#3B82F6' });

  const isHost = room?.hostId === localPlayerId;
  const sides=isHost&&room.barrierRules?familiarSides(room,profile):null;
  const maxPlayers = room.maxPlayers || MAX_PLAYERS;
  const players = room?.players || [];
  const compact = players.length >= 5;
  const slots = Array.from({ length: compact ? maxPlayers : Math.min(5,maxPlayers) }, (_, i) => players[i] || null);

  const port = mpClient.ws?.port;
  const waiting=players.filter(p=>p.ready===false||p.reconnecting);
  const canStart = !waiting.length && room.status==="lobby" && players.length >= MIN_PLAYERS && (room.mode !== 'teams' || new Set(players.map(p => p.team)).size === 2);
  useEffect(() => {
    if (!port || !isHost || room.status !== 'lobby') return;
    NativeBridge.startNearbyBeacon({ type: 'LIGHTWARS_SQUAD', maxPlayers, protocol: 'lw303', code: room.code, port });
    return () => NativeBridge.stopNearbyBeacon();
  }, [port, isHost, room.code, room.status]);

  // 2-Second Live Camera Shirt Color Calibration loop
  useEffect(() => {
    if (!calibrating) return;
    NativeBridge.setCameraActive(true);
    let ticks = 0;
    const poll = setInterval(() => {
      const allowed = NativeBridge.hasCameraPermission();
      const sample = allowed && NativeBridge.sampleShirtColor();
      if (!sample?.hex) {
        ticks = 0;
        setCameraStatus(allowed ? "Waiting for camera…" : "Allow camera access to calibrate");
        return;
      }
      setCameraStatus("");
      setLiveSample(sample);
      ticks += 1;
      const secLeft = Math.max(0, 2 - Math.floor(ticks / 5));
      setCalCountdown(secLeft);
      if (ticks >= 10) {
        clearInterval(poll);
        NativeBridge.setCameraActive(false);
        setCalibrating(false);
        SoundEngine.upgradeInstall();
        NativeBridge.vibrate('kill');
        onSaveShirtColor({ ...sample, calibrated: true });
      }
    }, 200);

    return () => {
      clearInterval(poll);
      NativeBridge.setCameraActive(false);
    };
  }, [calibrating]);

  const [shareNote,setShareNote]=useState('');
  useEffect(()=>{
    if(!shareNote)return;
    const timer=setTimeout(()=>setShareNote(''),3000);
    return ()=>clearTimeout(timer);
  },[shareNote]);
  const share = async () => {
    SoundEngine.uiClick();
    if(NativeBridge.isNative())NativeBridge.shareSquadCode(room.code,port?'':mpClient.serverUrl);
    else try{
      await navigator.clipboard.writeText(room.code);
      setShareNote('Room code copied');
    }catch{setShareNote('Share this code with friends · '+room.code)}
  };
  if (calibrating) {
    return (
      <div className="lw-screen-transparent" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div
          style={{
            width: 170,
            height: 170,
            borderRadius: 12,
            border: '3px dashed #ffbd50',
            boxShadow: '0 0 0 9999px rgba(10, 18, 34, 0.58)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ width: 42, height: 42, borderRadius: '50%', background: liveSample.hex, border: '3px solid #fff' }} />
        </div>
        <div
          className="lw-chamfer-sm"
          style={{
            marginTop: 22,
            background: 'rgba(15, 20, 25, 0.92)',
            padding: '12px 24px',
            textAlign: 'center',
            border: '1px solid rgba(34,211,238,0.45)',
          }}
        >
          <div className="lw-display" style={{ fontSize: 18, fontWeight: 900, color: '#ffc45b' }}>
            {cameraStatus || `POINT AT YOUR SHIRT · ${calCountdown}S`}
          </div>
          <div style={{ fontSize: 11, color: '#CBD5E1', marginTop: 4 }}>
            {cameraStatus ? "Cancel to play without calibration" : `Sampling your shirt color · ${liveSample.hex}`}
          </div>
          <button
            className="lw-btn-dark"
            style={{ marginTop: 10, padding: '5px 14px', fontSize: 11 }}
            onClick={() => setCalibrating(false)}
          >
            CANCEL
          </button>
        </div>
      </div>
    );
  }

  const durations=[60,180,300,600];
  const seconds=room.durationSec||180;
  const upgrades = room.armoryRules === 'upgraded';
  return (
    <div className="lw-screen arena lobby">
      <header className="pagehead">
        <button aria-label="Leave room" className="iconBtn" onClick={onLeave}><ChevronLeft/></button>
        <strong className="pageTitle">SQUAD ROOM</strong>
        <span className="micro">{room.mode==='teams'?'TEAMS':'FREE FOR ALL'}　{players.length} / {maxPlayers}</span>
        {sides&&<button className="outline restoreSides" onClick={()=>mpClient.send({type:'restore_sides',sides})}>RESTORE SIDES</button>}
        <button className="horizontal roomCode" onClick={share}><span className="micro">CODE</span>{room.code}<Share2 size={18}/></button>
      </header>
      <section className={compact?'lineup compact':'lineup'}>
        {slots.map((p,i) => {
          if(!p) return <button key={i} className="invite" onClick={share}><Plus/><span>INVITE</span></button>;
          const mine = p.id===localPlayerId;
          const known=room.mode==='teams'&&profile.settings.rememberTeams!==false&&profile.squadMemory?.find(c=>c.id===p.playId);
          return <article key={i} className={mine?'mine':''}>
            <span className="micro">{p.reconnecting?'RECONNECTING':p.ready===false?'IN RESULTS':room.hostId===p.id?'HOST':known?known.ally?'PAST ALLY':'PAST RIVAL':'PLAYER '+(i+1)}{mine?' / YOU':''}</span>
            <strong>{p.callsign}</strong>
            <img src={cardImage(p.weaponId,p.finishId)} decoding="async" alt=""/>
            {(!compact || room.mode!=='teams') && <span>{WEAPONS[p.weaponId]?.name || 'ONYX-7'}</span>}
            {room.mode==='teams' && <button className="horizontal" disabled={!mine} style={{color:p.team==='blue'?'#89cdff':'#ff8981'}}
              aria-label={mine?'Switch team':p.team} onClick={()=>onSwitchTeam(p.team==='blue'?'red':'blue')}>
              {p.team.toUpperCase()} {mine && <ArrowLeftRight size={15}/>}
            </button>}
          </article>
        })}
      </section>
      <div className="roomAdvice" role="status">
        {shareNote?shareNote:waiting.length?('Waiting for '+waiting.length+(waiting.length===1?' player':' players')+' to return'):notice?notice:players.length===1?'Waiting for one more player. Tap the code to invite friends.':!canStart?'Teams need one player on each side. Tap your team to switch.':room.mode==='teams'?'Tap your team to switch sides.':players.length+' players ready'}
      </div>
      <footer className="horizontal">
        <button className="outline" disabled={!isHost} aria-label="Match duration" onClick={()=>{
          SoundEngine.uiClick();onDuration(durations[(durations.indexOf(seconds)+1)%durations.length]);
        }}>{Math.floor(seconds/60)} MIN{isHost?' ↻':''}</button>
        <button className="outline" disabled={!isHost} aria-pressed={upgrades} onClick={()=>onToggleArmoryRules(upgrades?'base':'upgraded')}>
          {upgrades?'UPGRADES ON':'BASE STATS'}
        </button>
        {NativeBridge.isNative() && <button className="outline" onClick={()=>{setCameraStatus("Starting camera…");setCalCountdown(2);setCalibrating(true)}}>
          <Shirt size={17} color={profile.shirtColor?.calibrated ? profile.shirtColor.hex : undefined}/> SHIRT COLOR
        </button>}
        <button className="primary startBtn" disabled={players.length>1 && (!isHost||!canStart)}
          onClick={players.length===1 ? share : onStartMatch}>
          {players.length===1?'SHARE YOUR CODE':!isHost?'WAITING FOR HOST':waiting.length?'WAITING FOR PLAYERS':canStart?'START MATCH':'SPLIT TEAMS'}
        </button>
      </footer>
    </div>
  );
}
