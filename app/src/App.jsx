import {UpdateNotice,useUpdates} from './components/Updates';
import {newPlayId} from './engine/SquadMemory';
import { settleMatch } from './engine/Progression';
import React, { useEffect, useState, useRef } from 'react';
import {
  INITIAL_PROFILE,
  WEAPONS,
  computeGunLevelAndMk,
  getRankInfo,
} from './data/gameData';
import { NativeBridge, initBrowserSensorsIfNeeded } from './engine/NativeBridge';
import { SoundEngine } from './engine/SoundEngine';
import { mpClient } from './engine/MultiplayerClient';

import HomeScreen from './screens/HomeScreen';
import SquadRoomScreen from './screens/SquadRoomScreen';
import JoinSquadScreen from './screens/JoinSquadScreen';
import GunsmithScreen from './screens/GunsmithScreen';
import LockerScreen from './screens/LockerScreen';
import SupplyDropsScreen from './screens/SupplyDropsScreen';
import PodiumScreen from './screens/PodiumScreen';
import LeaderboardScreen from './screens/LeaderboardScreen';
import SettingsScreen from './screens/SettingsScreen';
import ARCombatView from './components/ARCombatView';

const STORAGE_KEY = 'lightwars_ar_profile_v3';

function loadProfile() {
  const profile = readStoredProfile();
  // The WebView uses a separate static asset port. Browser guests use the serving host.
  if (!NativeBridge.isNative() && location.protocol.startsWith('http') &&
      profile.settings.serverUrl === 'ws://127.0.0.1:8080') {
    profile.settings = { ...profile.settings, serverUrl: location.origin };
  }
  if(!profile.playId)profile.playId=newPlayId();
  return profile;
}

function readStoredProfile() {
  try {
    const raw = window.LightWarsNative?.loadProfile?.() || localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...INITIAL_PROFILE,
        ...parsed,
        unlockedFinishes: [...new Set([...INITIAL_PROFILE.unlockedFinishes,...(parsed.unlockedFinishes || [])])],
        unlockedWeapons: [...new Set([...INITIAL_PROFILE.unlockedWeapons,...(parsed.unlockedWeapons || [])])],
        stats: { ...INITIAL_PROFILE.stats, ...(parsed.stats || {}) },
        settings: { ...INITIAL_PROFILE.settings, ...(parsed.settings || {}) },
        weaponFinishes: { ...INITIAL_PROFILE.weaponFinishes, ...(parsed.weaponFinishes || {}) },
        weaponUpgrades: { ...INITIAL_PROFILE.weaponUpgrades, ...(parsed.weaponUpgrades || {}) },
      };
    }
  } catch (e) {}
  return { ...INITIAL_PROFILE };
}

export default function App() {
  const [profile, setProfile] = useState(loadProfile);
  const [screen, setScreen] = useState('home');
  const updates=useUpdates(profile.settings,screen);
  const [room, setRoom] = useState(null);
  const [localPlayerId, setLocalPlayerId] = useState(profile.id);
  const [isOnlineMp, setIsOnlineMp] = useState(false);
  const [lastResult, setLastResult] = useState(null);
  const [recovering,setRecovering]=useState(false);
  const settled=useRef(false);
  const seat=useRef(null);
  const [notice,setNotice]=useState('');
  const preferences=patch=>setProfile(p=>({...p,settings:{...p.settings,...patch}}));
  useEffect(()=>{
    const root=document.documentElement;
    root.dataset.scene=profile.settings.scene || 'dawn';
    root.dataset.motion=profile.settings.reducedMotion?'reduced':'full';
    root.dataset.power=profile.settings.graphics;
  },[profile.settings]);
  useEffect(()=>{
    if(!notice)return;
    const id=setTimeout(()=>setNotice(''),5000);
    return ()=>clearTimeout(id);
  },[notice]);

  // Persist profile automatically
  useEffect(() => {
    try {
      const saved = JSON.stringify(profile);
      window.LightWarsNative?.saveProfile?.(saved);
      localStorage.setItem(STORAGE_KEY, saved);
    } catch (e) {}
  }, [profile]);

  useEffect(() => SoundEngine.bind(), []);
  useEffect(() => SoundEngine.setVolume(profile.settings?.volume), [profile.settings?.volume]);

  // Apply sound/haptics settings & init browser fallback sensors
  useEffect(() => {
    initBrowserSensorsIfNeeded();
    SoundEngine.setEnabled(profile.settings?.sound !== false);
    NativeBridge.setHapticsEnabled(profile.settings?.haptics !== false);
  }, [profile.settings?.sound, profile.settings?.haptics]);

  // Browser navigation is an intentional departure, not a lost Wi-Fi link.
  useEffect(()=>{
    const leave=()=>{
      if(!mpClient.session)return;
      mpClient.disconnect();
      setRecovering(false);setIsOnlineMp(false);setRoom(null);setScreen('home');
    };
    window.addEventListener('pagehide',leave);
    return ()=>window.removeEventListener('pagehide',leave);
  },[]);

  // Wire Android hardware Back button cleanly
  useEffect(() => {
    window.__lwBackPressed = () => {
      if (screen === 'home' && mpClient.session) {mpClient.disconnect();return;}
      if (screen === 'combat' && recovering) {handleLeaveSquad();return;}
      if (screen === 'combat') {window.dispatchEvent(new Event('lw-menu'));return;}
      if (screen === 'squad_room' || screen === 'podium' || screen === 'join') {
        handleLeaveSquad();
        return;
      }
      if (screen !== 'home') {
        setScreen('home');
      }
    };
    return ()=>{delete window.__lwBackPressed};
  }, [screen, isOnlineMp,recovering]);

  // Keep round boundaries and rewards independent of WebGL mount timing.
  useEffect(()=>mpClient.subscribe(msg=>{
    switch(msg.type){
      case '_reconnecting':
        setRecovering(true);
        break;
      case '_disconnected':
        setNotice(msg.message||'Connection lost. Check the host and rejoin.');
        setRoom(null);setRecovering(false);setIsOnlineMp(false);
        setScreen(prev=>['combat','squad_room'].includes(prev)?'home':prev);
        break;
      case 'room_joined':
        seat.current=msg.clientId;
        setLocalPlayerId(msg.clientId);setRoom(msg.room);
        setIsOnlineMp(true);setScreen('squad_room');
        break;
      case 'room_resumed':
        setRecovering(false);setRoom(msg.room);
        if(!msg.result && msg.room.status==='lobby')setScreen('squad_room');
        break;
      case 'room_update':
        setRoom(msg.room);break;
      case 'match_cancelled':
        setRecovering(false);setRoom(msg.room);setScreen('squad_room');
        setNotice('Match stopped. Waiting for enough players.');
        break;
      case 'match_started':
        settled.current=false;
        setRoom(msg.room);setScreen('combat');setNotice('');
        break;
      case 'match_ended': {
        if(settled.current)return;
        const me=msg.standings.find(p=>p.id===seat.current);
        if(!me)return;
        settled.current=true;
        setRoom(msg.room);setRecovering(false);
        handleMatchFinish({...msg,mode:msg.room.mode,earnedLbucks:80+40*me.kills},seat.current);
        break;
      }
    }
  }),[profile]);

  const buildPlayerPayload = (p = profile) => {
    const wId = p.equippedWeapon || 'onyx';
    const up = (p.weaponUpgrades && p.weaponUpgrades[wId]) || {};
    const { gunLevel, mk } = computeGunLevelAndMk(up);
    return {
      profileId:p.id, playId:p.settings.rememberTeams===false?undefined:p.playId, upgrades:up, gadgetId:p.equippedGadget,
      callsign: p.callsign,
      weaponId: wId,
      finishId: (p.weaponFinishes && p.weaponFinishes[wId]) || 'standard',
      gunLevel,
      gunMk: mk,
      tagCardId: p.equippedTagCard || 'sunset_squadron',
      rank: getRankInfo(p.rating || 1000).name,
      shirtColor: p.shirtColor,
    };
  };

  const enterRoom = async (mode, code) => {
    setNotice('');
    // Some mobile browsers require the request during a user gesture.
    if(!NativeBridge.isNative() && typeof window.DeviceOrientationEvent?.requestPermission==='function'){
      try {window.DeviceOrientationEvent.requestPermission().catch(()=>{})}catch{}
    }
    const player=buildPlayerPayload();
    await mpClient.enter(code?{type:'join_room',code,player}:
      {type:'create_room',mode,armoryRules:'base',durationSec:180,player},profile.settings?.serverUrl);
  };
  const handleCreateSquad = mode => enterRoom(mode);
  const handleJoinCode = code => enterRoom(null, code);

  const handleLeaveSquad = () => {
    setRecovering(false);
    NativeBridge.stopNearbyBeacon();
    mpClient.disconnect();
    setIsOnlineMp(false);
    setRoom(null);
    setScreen('home');
  };

  const handleToggleArmoryRules = armoryRules => mpClient.send({ type: 'update_room_settings', armoryRules });
  const handleSwitchTeam = team => mpClient.send({ type: 'update_player', player: { team } });
  const handleSaveShirtColor = shirtColor => {
    setProfile(p => ({ ...p, shirtColor }));
    mpClient.send({ type: 'update_player', player: { shirtColor } });
  };
  const handleStartSquadMatch = () => mpClient.send({ type: 'start_match' });

  // Submit once per settled match, outside React state updaters.
  const handleMatchFinish = (res,id) => {
    const {next,result}=settleMatch(profile,res,id);
    setProfile(next);
    setLastResult(result);
    if (!NativeBridge.isNative() || profile.settings.serverUrl !== 'ws://127.0.0.1:8080') {
      mpClient.submitLeaderboard(next.settings.serverUrl,{
        id:next.id,callsign:next.callsign,rating:next.rating,
        kills:next.stats.kills,wins:next.stats.wins,weaponId:next.equippedWeapon,
      });
    }
    setScreen('podium');
  };

  // Gunsmith / Supply Drop / Locker handlers
  const handleUnlockWeapon = (wId, cost) => {
    setProfile((p) => {
      if ((p.lbucks || 0) < cost) return p;
      const list = Array.from(new Set([...(p.unlockedWeapons || []), wId]));
      return { ...p, lbucks: p.lbucks - cost, unlockedWeapons: list, equippedWeapon: wId };
    });
  };

  const handleInstallUpgrade = (wId, slot, cost) => {
    setProfile((p) => {
      if ((p.lbucks || 0) < cost) return p;
      const wUp = { ...((p.weaponUpgrades && p.weaponUpgrades[wId]) || {}) };
      const maxT = WEAPONS[wId].parts[slot].maxTier;
      const cur = Number(wUp[slot] || 0);
      if (cur >= maxT) return p;
      wUp[slot] = cur + 1;
      return {
        ...p,
        lbucks: p.lbucks - cost,
        weaponUpgrades: { ...p.weaponUpgrades, [wId]: wUp },
      };
    });
  };

  const handleConsumeDrop = (reward) => {
    setProfile((p) => {
      if(p.supplyDrops?.[0]!==reward.rarity)return p;
      const remaining = (p.supplyDrops || []).slice(1);
      const next = { ...p, supplyDrops: remaining };
      if (reward.type === 'finish') {
        next.unlockedFinishes = Array.from(new Set([...(p.unlockedFinishes || []), reward.id]));
      } else if (reward.type === 'tagCard') {
        next.unlockedTagCards = Array.from(new Set([...(p.unlockedTagCards || []), reward.id]));
      } else if (reward.type === 'tracer') {
        next.unlockedTracers = Array.from(new Set([...(p.unlockedTracers || []), reward.id]));
      } else if (reward.type === 'lbucks') {
        next.lbucks = (p.lbucks || 0) + (reward.amount || 150);
      }
      return next;
    });
  };

  // ---- Screen Router ----
  if (screen === 'combat' && room) {
    return <ARCombatView key={room.round} recovering={recovering} mode={room.mode} room={room} localPlayerId={localPlayerId}
      profile={profile} onQuit={handleLeaveSquad} />;
  }

  if (screen === 'squad_room' && room) {
    return (
      <SquadRoomScreen notice={notice}
        room={room}
        localPlayerId={localPlayerId}
        profile={profile}
        onToggleArmoryRules={handleToggleArmoryRules}
        onDuration={durationSec=>mpClient.send({type:'update_room_settings',durationSec})}
        onSwitchTeam={handleSwitchTeam}
        onSaveShirtColor={handleSaveShirtColor}
        onStartMatch={handleStartSquadMatch}
        onLeave={handleLeaveSquad}
      />
    );
  }

  if (screen === 'join') {
    return (
      <JoinSquadScreen
        local={NativeBridge.isNative() && profile.settings.serverUrl==='ws://127.0.0.1:8080'}
        onJoinCode={handleJoinCode}
        onBack={handleLeaveSquad}
      />
    );
  }

  if (screen === 'gunsmith') {
    return (
      <GunsmithScreen
        profile={profile}
        onEquipWeapon={(wId) => setProfile((p) => ({ ...p, equippedWeapon: wId }))}
        onUnlockWeapon={handleUnlockWeapon}
        onInstallUpgrade={handleInstallUpgrade}
        onSelectFinish={(wId, fId) =>
          setProfile((p) => ({ ...p, weaponFinishes: { ...p.weaponFinishes, [wId]: fId } }))
        }
        onBack={() => setScreen('home')}
      />
    );
  }

  if (screen === 'locker') {
    return (
      <LockerScreen
        profile={profile}
        onUpdateCallsign={(c) => setProfile((p) => ({ ...p, callsign: c }))}
        onSelectTagCard={(id) => setProfile((p) => ({ ...p, equippedTagCard: id }))}
        onSelectGadget={(id) => setProfile((p) => ({ ...p, equippedGadget: id }))}
        onSelectTracer={(id) => setProfile((p) => ({ ...p, equippedTracer: id }))}
        onBack={() => setScreen('home')}
      />
    );
  }

  if (screen === 'supply_drops') {
    return (
      <SupplyDropsScreen
        profile={profile}
        onConsumeDrop={handleConsumeDrop}
        onBack={() => setScreen('home')}
      />
    );
  }

  if (screen === 'podium') {
    return (
      <PodiumScreen
        result={lastResult}
        localPlayerId={localPlayerId}
        profile={profile}
        onContinue={handleLeaveSquad}
        onPlayAgain={() => {
          if (room) {
            if (isOnlineMp && mpClient.send({ type: 'return_to_lobby' })) setScreen('squad_room');
            else handleLeaveSquad();
          } else {
            setScreen('home');
          }
        }}
      />
    );
  }

  if (screen === 'leaderboard') {
    return (
      <LeaderboardScreen
        profile={profile}
        onClear={()=>setProfile(p=>({...p,squadMemory:[],playId:newPlayId()}))}
        serverUrl={profile.settings?.serverUrl}
        onBack={() => setScreen('home')}
      />
    );
  }

  if (screen === 'settings') {
    return (
      <SettingsScreen updates={updates}
        profile={profile}
        onUpdateSettings={(patch) =>
          setProfile((p) => ({ ...p, settings: { ...p.settings, ...patch } }))
        }
        onResetProgress={() => {
          localStorage.removeItem(STORAGE_KEY);
          setProfile({ ...INITIAL_PROFILE, playId:newPlayId(), id: 'player_' + Math.random().toString(36).slice(2, 9) });
        }}
        onBack={() => setScreen('home')}
      />
    );
  }

  return (
    <><UpdateNotice updates={updates}/><HomeScreen
      profile={profile}
      onNavigate={(s) => setScreen(s)}
      onCreateSquad={handleCreateSquad}
      onPreferences={preferences} notice={notice}
    /></>
  );
}
