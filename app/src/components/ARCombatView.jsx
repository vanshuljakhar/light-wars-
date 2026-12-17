import Knockouts from './Knockouts';
import {renderBudget} from '../engine/RenderBudget';
import {headingPublisher} from '../engine/Telemetry';
import {standingsFor,FLASH_MS,SHIELD_MS,RECHARGE_MS} from '../engine/RoomServer.mjs';
import { createEffects } from '../engine/IonEffects';
import { addChargePanel } from '../engine/ChargePanel';
import { createPlayerArms } from '../engine/PlayerArms';
import { nextShot, selectOpponent, disposeTree } from '../engine/combat';
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, RotateCw, Crosshair, Zap, Shield, Flame, Eye, Orbit, Sun } from 'lucide-react';
import {
  WEAPONS,
  TACTICAL_GADGETS,
  TRACER_COLORS,
  computeWeaponStats,
  getRankInfo,
} from '../data/gameData';
import { buildWeaponMesh } from '../engine/Weapon3DBuilder';
import {
  novaOrb,buildGrenadeMesh,
  buildRocketMesh,
} from '../engine/ProjectileModels';
import { NativeBridge } from '../engine/NativeBridge';
import { SoundEngine } from '../engine/SoundEngine';
import { mpClient } from '../engine/MultiplayerClient';
import TagRecap from './TagRecap';

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export default function ARCombatView({
  mode, room,
  localPlayerId,
  profile,
  recovering,
  onQuit,
}) {
  const mountRef = useRef(null);
  const videoRef = useRef(null);
  const [knocked,setKnocked]=useState([]);
  const rival=p=>p.id!==localPlayerId && (mode==='ffa'||p.team!==room.players.find(r=>r.id===localPlayerId)?.team);
  useEffect(()=>setKnocked(prev=>prev.filter(k=>room.players.some(p=>p.id===k.id))),[room.players]);
  const [noCamera,setNoCamera]=useState(false);
  const [attempt,retry]=useState(0);
  const reduced=!!profile.settings?.reduceFlash;
  useEffect(()=>{
    const menu=()=>{
      const eng=engRef.current;
      eng.firing=false;
      releaseShield();
      eng.paused=!eng.paused;
      if(eng.paused) SoundEngine.stop();
      setHud(h=>({...h,paused:eng.paused}));
    };
    window.addEventListener('lw-menu',menu);
    return ()=>window.removeEventListener('lw-menu',menu);
  },[]);

  const weaponId = profile.equippedWeapon || 'arx';
  const finishId = (profile.weaponFinishes && profile.weaponFinishes[weaponId]) || 'standard';
  const upgrades = (profile.weaponUpgrades && profile.weaponUpgrades[weaponId]) || {};
  const useBaseOnly = room && room.armoryRules === 'base';
  const stats = computeWeaponStats(weaponId, upgrades, useBaseOnly);
  const weaponCfg = WEAPONS[weaponId] || WEAPONS.arx;
  const gadgetId = profile.equippedGadget || 'grenade';
  const gadgetCfg = TACTICAL_GADGETS[gadgetId] || TACTICAL_GADGETS.grenade;
  const tracerHex = (TRACER_COLORS[profile.equippedTracer] || TRACER_COLORS.cyan).color;
  // Preserve health, headings and elimination state when another player leaves.
  useEffect(() => {
    const eng = engRef.current;
    if(!eng.localPlayers.length)eng.localPlayers=room.players.map(p=>({...p}));
    else eng.localPlayers=eng.localPlayers.filter(p=>{
      const current=room.players.find(q=>q.id===p.id);
      if(current)p.reconnecting=current.reconnecting;
      return !!current;
    });
    if(eng.paused)setHud(h=>({...h}));

  }, [room.players]);
  useEffect(()=>{
    if(!recovering)return;
    const eng=engRef.current;
    eng.firing=false;eng.guardPointer=null;
    dragRef.current.active=false;
    SoundEngine.stop();
    for(const pr of eng.projectiles)disposeTree(pr.mesh);
    eng.projectiles=[];
  },[recovering]);


  const [hud, setHud] = useState({
    hp: 170,
    maxHp: 170,
    ammo: stats.magSize,
    maxAmmo: stats.magSize,
    reserveMags: stats.reserveMags,
    reloading: false,
    ads: false,
    gadgetCount: gadgetCfg.count,
    overdriveMs: 0,
    timerSec: room.timeLeftSec ?? 180,
    wave: 1,
    score: 0,
    kills: 0,
    deaths: 0,
    earnedLbucks: 0,
    bossesDefeated: 0,
    teamScores: { blue: 0, red: 0 },
    bannerText: '',
 // { name, hp, maxHp }
    hitmarker: null, // { id, type: 'normal' | 'head' | 'kill', dmg }
    taggedBy: null, // { callsign, weaponId, finishId, tagCardId, rank, respawnSec }
    impact: null,
    firingCue: null,
    flashbangAlpha: 0,shield:0,readyIn:0,
    paused: false,
    visionPeople: [],
    visionCrosshair: null,
    visionLuma: 128,


  });

  // Mutable engine ref for 60fps loop without React re-render overhead
  const engRef = useRef({
    hp: 170,
    maxHp: 170,
    ammo: stats.magSize,
    reserveMags: stats.reserveMags,
    reloading: false,
    reloadEnd: 0,
    ads: false,
    firing: false,
    nextShotAt: 0,
    lastCue: -Infinity,
    lastImpact: -Infinity,
    gadgetCount: gadgetCfg.count,
    lastGadgetTime: -Infinity,shieldUntil:0,readyAt:0,guardPointer:null,flashUntil:0,
    overdriveUntil: 0,
    alive: true,
    respawnAt: 0,
    paused: false,
    finished: false,
    wave: 1,
    waveClearing: false,
    score: 0,
    kills: 0,
    deaths: 0,
    earnedLbucks: 0,
    bossesDefeated: 0,
    timerSec: room.timeLeftSec ?? 180,
    teamScores: { blue: 0, red: 0 },
    // Orientation / camera look state
    baseYaw: null,
    touchYawOffset: 0,
    touchPitchOffset: 0,
    currentYaw: 0,
    currentPitch: 0,
    currentCompass: 0,
    // Weapon animation
    recoilPitch: 0,
    recoilZ: 0,
    adsLerp: 0,

    // World entities

    projectiles: [], // Enemy bolts, player RPG90 rockets, grenades, flashbangs
    // Vision snapshot
    latestVision: { people: [], crosshairTarget: null, luma: 128 },
    // Live opponents and last received headings
    localPlayers: [],
    bannerTimeout: null,
    hitTimeout: null,
    fireFn: null,
    reloadFn: null,
    gadgetFn: null,
    recenterFn: null,
  });

  const canAttack=eng=>eng.guardPointer===null && performance.now()>=Math.max(eng.shieldUntil,eng.flashUntil);
  const releaseShield=e=>{
    const eng=engRef.current;
    if(eng.guardPointer===null || (e&&eng.guardPointer!==e.pointerId))return;
    eng.guardPointer=null;
    if(eng.shieldUntil>performance.now()){
      eng.shieldUntil=0;
      eng.readyAt=performance.now()+RECHARGE_MS;
      setHud(h=>({...h,shield:0,readyIn:RECHARGE_MS/1000}));
      mpClient.send({type:'shield',active:false});
    }
  };
  const holdShield=e=>{
    const eng=engRef.current,now=performance.now();
    if(!eng.alive||!mpClient.connected||eng.paused||eng.guardPointer!==null||now<eng.readyAt)return;
    e.currentTarget.setPointerCapture(e.pointerId);
    eng.guardPointer=e.pointerId;
    eng.firing=false;eng.ads=false;
    for(const pr of eng.projectiles)disposeTree(pr.mesh);
    eng.projectiles=[];
    eng.shieldUntil=now+SHIELD_MS;
    eng.readyAt=eng.shieldUntil+RECHARGE_MS;
    setHud(h=>({...h,ads:false,shield:SHIELD_MS/1000}));
    mpClient.send({type:'shield',active:true});
  };

  // Helper to show top-center pill ("TARGET DOWN · RAVEN", "WAVE 6", etc.)
  const showBanner = (text, ms = 2600) => {
    setHud((h) => ({ ...h, bannerText: text }));
    clearTimeout(engRef.current.bannerTimeout);
    engRef.current.bannerTimeout = setTimeout(() => {
      setHud((h) => ({ ...h, bannerText: '' }));
    }, ms);
  };

  const triggerHitmarker = (type, dmg) => {
    const id = performance.now();
    setHud(h => ({ ...h, hitmarker: { id, type, dmg: dmg || h.hitmarker?.dmg || 0 } }));
    clearTimeout(engRef.current.hitTimeout);
    engRef.current.hitTimeout = setTimeout(() => {
      setHud((h) => ({ ...h, hitmarker: null }));
    }, 390);
  };

  // Start Native Camera2 (or browser getUserMedia fallback)
  useEffect(() => {
    setNoCamera(false);
    NativeBridge.setCameraActive(true);
    const check=NativeBridge.isNative()?setInterval(()=>setNoCamera(!NativeBridge.hasCameraPermission()),1500):null;
    if(!NativeBridge.isNative()&&!navigator.mediaDevices?.getUserMedia)setNoCamera(true);
    let cancelled = false;
    let stream = null;
    if (!NativeBridge.isNative() && navigator.mediaDevices?.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ video: { facingMode: 'environment' }, audio: false })
        .then((s) => {
          if (cancelled) return s.getTracks().forEach(t => t.stop());
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = s;
            videoRef.current.play().catch(() => {});
          }
        })
        .catch(() => {if(!cancelled)setNoCamera(true)});
    }

    return () => {
      clearInterval(check);
      cancelled = true;
      NativeBridge.setCameraActive(false);
      if (stream) stream.getTracks().forEach(t => t.stop());
    };
  }, [attempt]);

  useEffect(() => {
    // Configure native VisionTracker with multiplayer opponents' shirt HSV signatures
    if (room?.players) {
      const myPlayer = room.players.find((p) => p.id === localPlayerId);
      const opps = room.players
        .filter((p) => p.id !== localPlayerId && (mode === 'ffa' || p.team !== myPlayer?.team))
        .map((p) => ({
          id: p.id,
          callsign: p.callsign,
          team: p.team,
          h: p.shirtColor?.h ?? -1,
          s: p.shirtColor?.s ?? 0.5,
          v: p.shirtColor?.v ?? 0.5,
          calibrated: !!p.shirtColor?.calibrated,
        }));
      NativeBridge.setVisionOpponents(opps);
    } else {
      NativeBridge.setVisionOpponents([]);
    }

    return () => {
      NativeBridge.setVisionOpponents([]);
    };
  }, [mode, room, localPlayerId]);

  const receiveDamage = (hp, amount, name) => {
    const eng = engRef.current;
    const now = performance.now();
    eng.hp = hp;
    if (now - eng.lastImpact > 180 && hp > 0) {
      NativeBridge.vibrate('incoming');
      SoundEngine.incoming();
      eng.lastImpact = now;
    }
    setHud(h => {
      const prev = h.impact;
      const sum = prev?.name === name && now - prev.at < 450 ? prev.amount : 0;
      return { ...h, hp, firingCue: null, impact: { name, amount: sum + amount, at: now } };
    });
  };

  // Subscribe to online multiplayer server events
  useEffect(() => {
    const unsub = mpClient.subscribeMatch((msg) => {
      const eng = engRef.current;
      if(msg.type==='shield_state'||msg.type==='room_resumed'){
        const now=performance.now();
        eng.shieldUntil=msg.shieldMs?now+msg.shieldMs:0;
        eng.readyAt=now+(msg.readyMs||0);
        if(!msg.shieldMs)eng.guardPointer=null;
        setHud(h=>({...h,shield:Math.ceil((msg.shieldMs||0)/1000),readyIn:Math.ceil((msg.readyMs||0)/1000)}));
      }
      if(msg.type==='cast_result'){
        if(msg.message)showBanner(msg.message,1100);
        if(Number.isInteger(msg.charges)){
          eng.gadgetCount=msg.charges;
          setHud(h=>({...h,gadgetCount:msg.charges}));
        }
      }else if(msg.type==='shield_block'){
        showBanner(msg.defending?'BLOCKED':'OPPONENT SHIELDED',650);
      }else if(msg.type==='room_resumed'){
        eng.flashUntil=performance.now()+(msg.flashMs||0);
        eng.flashDuration=FLASH_MS;
        const me=msg.room.players.find(p=>p.id===localPlayerId);
        if(!me)return;
        const now=performance.now();
        const newLife=me.life!==eng.localPlayers.find(p=>p.id===localPlayerId)?.life;
        eng.localPlayers=msg.room.players.map(p=>({...p}));
        setKnocked(msg.room.players.filter(p=>!p.alive&&rival(p)).map(p=>({id:p.id,callsign:p.callsign,until:now+p.respawnMs})));
        Object.assign(eng,{alive:me.alive,hp:me.hp,kills:me.kills,deaths:me.deaths,earnedLbucks:40*me.kills,
          timerSec:msg.room.timeLeftSec,teamScores:msg.room.teamScores,firing:false,
          respawnAt:me.alive?0:now+msg.respawnMs,overdriveUntil:now+msg.boostMs,
          gadgetCount:Math.min(newLife?gadgetCfg.count:eng.gadgetCount,msg.charges)});
        if(newLife||!me.alive){
          eng.ammo=stats.magSize;eng.reloading=false;eng.ads=false;
          eng.lastGadgetTime=-Infinity;eng.nextShotAt=0;
        }
        setHud(h=>({...h,hp:me.hp,kills:me.kills,deaths:me.deaths,teamScores:eng.teamScores,timerSec:eng.timerSec,
          ammo:eng.ammo,reloading:eng.reloading,ads:eng.ads,gadgetCount:eng.gadgetCount,impact:null,firingCue:null,
          taggedBy:me.alive?null:{...msg.killer,respawnSec:Math.ceil(msg.respawnMs/1000)}}));
        showBanner('CONNECTION RESTORED',1400);
      }else if(msg.type==='headings'){
        const now=performance.now();
        for(const [id,compass] of msg.samples){
          const player=eng.localPlayers.find(p=>p.id===id);
          if(player && id!==localPlayerId)Object.assign(player,{compass,seenAt:now});
        }
      }else if (msg.type === 'match_tick') {
        eng.timerSec = msg.timeLeftSec;
        eng.teamScores = msg.teamScores || eng.teamScores;
        setHud((h) => ({ ...h, timerSec: msg.timeLeftSec, teamScores: eng.teamScores }));
      } else if (msg.type === 'player_telemetry') {
        const player = eng.localPlayers.find(p => p.id === msg.playerId);
        if (player) Object.assign(player, { compass: msg.compass, seenAt: performance.now() });
      } else if (msg.type === 'player_firing' && eng.alive) {
        const me = eng.localPlayers.find(p => p.id === localPlayerId);
        if (mode === 'ffa' || msg.team !== me?.team) {
          if(!eng.paused) SoundEngine.remote();
          const at = performance.now();
          setHud(h => h.impact ? h : { ...h, firingCue: { name: msg.callsign, at } });
        }
      } else if (msg.type === 'cooldown_pulse' && msg.playerId === localPlayerId) {
        const gained=msg.hp-eng.hp;
        eng.hp = msg.hp;
        if(gained>0)showBanner('COOLDOWN OVERDRIVE · +'+gained+' HP',2000);
        setHud(h => ({ ...h, hp: msg.hp }));
      } else if (msg.type === 'player_damaged') {
        if (msg.targetId === localPlayerId) {
          receiveDamage(msg.remainingHp, msg.damage, msg.attackerCallsign);
        } else if (msg.attackerId === localPlayerId) {
          if (msg.remainingHp > 0) SoundEngine.hit(msg.zone === 'HEAD');
          NativeBridge.vibrate('hit');
          triggerHitmarker(msg.zone === 'HEAD' ? 'head' : 'normal', msg.damage);
        }
      } else if (msg.type === 'player_eliminated') {
        if(rival(msg.victim)){
          const row={id:msg.victim.id,callsign:msg.victim.callsign,until:performance.now()+(msg.respawnMs||4000)};
          setKnocked(prev=>[...prev.filter(p=>p.id!==row.id),row]);
        }
        const victim = eng.localPlayers.find(p => p.id === msg.victim.id);
        if(victim){victim.alive=false;victim.deaths=msg.deaths??(victim.deaths+1);victim.seenAt=null}
        eng.teamScores=msg.teamScores||eng.teamScores;
        setHud(h=>({...h,teamScores:eng.teamScores}));
        const leader=eng.localPlayers.find(p=>p.id===msg.killer.id);
        if(leader)leader.kills=msg.kills;
        if (msg.victim.id !== localPlayerId) showBanner(`${msg.killer.callsign}  ·  TAGGED  ·  ${msg.victim.callsign}`, 1800);
        if (msg.killer.id === localPlayerId) {
          eng.kills=msg.kills;
          eng.earnedLbucks=40*eng.kills;
          SoundEngine.kill();
          NativeBridge.vibrate('kill');
          triggerHitmarker('kill', 0);
          setHud((h) => ({ ...h, kills: eng.kills, earnedLbucks: eng.earnedLbucks, teamScores: msg.teamScores || h.teamScores }));
        }
        if (msg.victim.id === localPlayerId) {
          eng.alive = false;
          eng.reloading = false;
          eng.hp = 0;
          eng.deaths=msg.deaths??(eng.deaths+1);
          eng.ads=false;eng.overdriveUntil=0;eng.flashUntil=0;eng.guardPointer=null;eng.shieldUntil=eng.readyAt=0;
          for(const pr of eng.projectiles)disposeTree(pr.mesh);
          eng.projectiles=[];
          eng.firing = false;
          eng.respawnAt = performance.now() + (msg.respawnMs || 4000);
          SoundEngine.tagged();
          NativeBridge.vibrate('tagged');
          setHud((h) => ({
            ...h,
            hp:0,ads:false,reloading:false,flashbangAlpha:0,overdriveMs:0,shield:0,readyIn:0,
            deaths: eng.deaths,
            taggedBy: {
              ...msg.killer,
              weaponId: msg.killer.weaponId,
              finishId: msg.killer.finishId,
              tagCardId: msg.killer.tagCardId,
              rank: msg.killer.rank,
              respawnSec: Math.ceil((msg.respawnMs || 4000) / 1000),
            },
          }));
        }
      } else if (msg.type === 'player_respawn') {
        setKnocked(prev=>prev.filter(p=>p.id!==msg.playerId));
        const player = eng.localPlayers.find(p => p.id === msg.playerId);
        if(player)Object.assign(player,{alive:true,life:msg.life??(player.life||1)+1,seenAt:null});
        if (msg.playerId === localPlayerId) {
          eng.alive = true;
          SoundEngine.play('revive',.42);
          eng.hp = msg.hp || 170;
          eng.ammo = stats.magSize;
          eng.gadgetCount = gadgetCfg.count;
          eng.reloading = false;
          eng.respawnAt = 0;
          eng.nextShotAt=0;eng.lastGadgetTime=-Infinity;eng.firing=false;eng.lastCue=-Infinity;
          setHud((h) => ({ ...h, hp: eng.hp, ammo: eng.ammo, gadgetCount: eng.gadgetCount, taggedBy: null, impact: null, reloading: false }));
        }
      } else if (msg.type === 'flashbang_hit' && eng.alive && msg.targetId===localPlayerId) {
        const myP = room?.players?.find((p) => p.id === localPlayerId);
        if (mode === 'ffa' || msg.fromTeam !== myP?.team) {
          SoundEngine.flashbang();
          NativeBridge.vibrate('flashbang');
          eng.firing=false;
          eng.flashDuration=msg.durationMs||FLASH_MS;
          eng.flashUntil=performance.now()+eng.flashDuration;
          setHud((h) => ({ ...h, flashbangAlpha: 1 }));
        }
      } else if (msg.type === 'blast_zone') {
        const myP = room?.players?.find((p) => p.id === localPlayerId);
        if (mode === 'ffa' || msg.fromTeam !== myP?.team) {
          SoundEngine.explosion();
          NativeBridge.vibrate('explosion');
          if (!msg.serverDamage && eng.alive) {
            const dmg = Math.min(eng.hp, Math.round((msg.damage || 75) * 0.65));
            receiveDamage(Math.max(1, eng.hp - dmg), dmg, msg.fromCallsign);
          }
        }
      }
    });
    return unsub;
  }, [localPlayerId, mode]);

  // Core Three.js 60FPS AR Combat Scene & Loop
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const eng = engRef.current;

    const timers = new Set();
    const later = (fn, ms) => {
      const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
    };
    const width = el.clientWidth || window.innerWidth;
    const height = el.clientHeight || window.innerHeight;
    const isHighGfx = profile.settings?.graphics !== 'battery';

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: isHighGfx, powerPreference: 'high-performance' });
    const maximum=isHighGfx?Math.min(window.devicePixelRatio||1,2):1;
    const budget=renderBudget(maximum);
    renderer.setPixelRatio(maximum);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(64, width / height, 0.05, 80);
    camera.rotation.order = 'YXZ';
    scene.add(camera);

    const sky = new THREE.HemisphereLight(0xe2f5ff,0x725344,1.52);
    scene.add(sky);
    const sun = new THREE.DirectionalLight(0xffeed4, 2.24);
    sun.position.set(3, 6, 4);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x58dfff, 2.5);
    rim.position.set(-4, 1.7, -4);
    scene.add(rim);
    const effects=createEffects(scene,isHighGfx,tracerHex);

    // First-person weapon + tactical gloved hands mounted to camera
    const weaponRig = new THREE.Group();
    const gunMesh = buildWeaponMesh(weaponId, finishId, useBaseOnly ? {} : upgrades);
    weaponRig.add(gunMesh);
    const panel = addChargePanel(gunMesh,stats.magSize);

    const muzzleOrigin = gunMesh.userData.muzzlePoint.clone();
    const flashLight = new THREE.PointLight(tracerHex,0,1.05,1.65);
    flashLight.position.copy(muzzleOrigin);
    flashLight.position.y+=.046;
    weaponRig.add(flashLight);

    const hipPos = new THREE.Vector3(.196, -.165, weaponId === 'onyx' ? -.64 : -.63);
    const animateArms = createPlayerArms(camera, weaponRig, weaponId);
    const adsPos = new THREE.Vector3(0, gunMesh.userData.adsOffset.y, -.66);
    weaponRig.position.copy(hipPos);
    camera.add(weaponRig);

    // ---- Spawn Helpers ----
    const spawnExplosion = (pos, radius = 3.2, isFlash = false) => {
      if(isFlash)SoundEngine.flashbang();
      else SoundEngine.explosion();
      NativeBridge.vibrate(isFlash ? 'flashbang' : 'explosion');

      if(!reduced)effects.blast(pos,radius,isFlash);
    };

    const applyBlastDamage = (maxDmg,gadget) => {
      if (mpClient.connected) {
        mpClient.send({
          type: 'tactical_event',
          gadget,
          damage: maxDmg,
          bearing: eng.currentCompass,
        });
      }
    };

    // ---- Weapon Actions (Fire, Reload, Tactical Gadget) ----
    const doReload = () => {
      if (!mpClient.connected || eng.reloading || !eng.alive || eng.paused) return;
      if (eng.ammo >= stats.magSize) return;
      eng.reloading = true;
      eng.reloadEnd = performance.now() + stats.reloadMs;
      SoundEngine.reload(stats.reloadMs / 1000);
      NativeBridge.vibrate('reload');
      setHud((h) => ({ ...h, reloading: true }));
    };

    const doFire = (held = false) => {
      const now = performance.now();
      if (!canAttack(eng) || !mpClient.connected || !eng.alive || eng.paused || eng.reloading || eng.finished) return;
      const overdriveMult = now < eng.overdriveUntil ? 1.35 : 1.0;
      const shotCooldownMs = (60000 / stats.fireRate) / overdriveMult;
      const deadline = nextShot(now, eng.nextShotAt, shotCooldownMs, held);
      if (deadline === null) return;

      if (eng.ammo <= 0) {
        SoundEngine.emptyClick();
        doReload();
        return;
      }

      eng.nextShotAt = deadline;
      camera.updateMatrixWorld();
      if (now - eng.lastCue >= 320) {
        mpClient.send({ type: 'firing' });
        eng.lastCue = now;
      }
      eng.ammo -= 1;
      eng.recoilPitch = Math.min(0.18, eng.recoilPitch + stats.recoil * 0.055);
      eng.recoilZ = Math.min(0.16, eng.recoilZ + stats.recoil * 0.065);
      flashLight.intensity = reduced ? 0 : isHighGfx ? .68 : .19;

      SoundEngine.fireWeapon(weaponId);
      NativeBridge.vibrate(`fire_${weaponId}`);

      const muzzleWorld = muzzleOrigin.clone();
      weaponRig.localToWorld(muzzleWorld);
      const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();

      // RPG90 launches a real 3D rocket projectile with blast zone!
      if (weaponId === 'rpg90') {
        const rocket = buildRocketMesh();
        rocket.position.copy(muzzleWorld);
        rocket.quaternion.copy(camera.quaternion);
        scene.add(rocket);
        eng.projectiles.push({
          kind: 'player_rocket',
          mesh: rocket,
          vel: forward.clone().multiplyScalar(14.5),
          age: 0,
          maxAge: 2.2,
          damage: stats.damage,
          blastRadius: stats.blastRadius || 3.8,
        });
      } else {
        if(!reduced) effects.shot(muzzleWorld,forward,eng.ads);
        if (mpClient.connected) {
          const visHit = eng.latestVision?.crosshairTarget;
          const opponent = selectOpponent(eng.localPlayers, localPlayerId, mode, visHit?.id,
            eng.hasHeading ? eng.currentCompass : null, now, eng.ads ? 26 : 18);
          if (opponent) {
            const tracked = opponent.id === visHit?.id;
            mpClient.send({
              type: 'report_hit', targetId: opponent.id, targetLife:opponent.life,
              damage: Math.round(stats.damage * (tracked ? visHit.multiplier || 1 : 0.85)),
              zone: tracked ? visHit.zone : 'TORSO',
              method: tracked ? 'vision_pose_shirt' : 'compass_fallback',
            });
          }
        }
      }

      setHud((h) => ({ ...h, ammo: eng.ammo }));
      if (eng.ammo === 0) {
        later(() => {if(!eng.ammo)doReload()}, 220);
      }
    };

    const doGadget = () => {
      const now = performance.now();
      if (!canAttack(eng) || !mpClient.connected || !eng.alive || eng.paused || eng.gadgetCount <= 0) return;
      if (now - eng.lastGadgetTime < gadgetCfg.cooldownMs) return;
      if(gadgetCfg.delayMs){
        if(!room.barrierRules)return showBanner('UPDATE THE HOST TO USE THIS GADGET',1600);
        const target=selectOpponent(eng.localPlayers,localPlayerId,mode,eng.latestVision?.crosshairTarget?.id,
          eng.hasHeading?eng.currentCompass:null,now,eng.ads?26:18);
        if(!target)return showBanner('NO TARGET',950);
        if(!mpClient.send({type:'tactical_event',gadget:gadgetId,targetId:target.id,targetLife:target.life}))return;
      }
      eng.lastGadgetTime = now;
      eng.gadgetCount -= 1;
      setHud((h) => ({ ...h, gadgetCount: eng.gadgetCount }));

      if (gadgetId === 'cooldown') {
        SoundEngine.cooldownPulse();
        NativeBridge.vibrate('reload');
        eng.ammo = stats.magSize;
        eng.reloading = false;
        eng.overdriveUntil = now + 5000;
        showBanner('COOLDOWN OVERDRIVE', 2000);
        setHud((h) => ({ ...h, ammo: eng.ammo, reloading: false, overdriveMs: 5000 }));
        mpClient.send({ type: 'tactical_event', gadget: 'cooldown' });
        return;
      }

      // Throw 3D Frag Grenade or Flash Bang into your real room!
      SoundEngine.uiClick();
      NativeBridge.vibrate('ui_tap');
      const gMesh = gadgetId==='nova'?novaOrb():buildGrenadeMesh(gadgetId);
      const startPos = new THREE.Vector3(-0.18, -0.1, -0.45);
      camera.localToWorld(startPos);
      gMesh.position.copy(startPos);
      scene.add(gMesh);

      const dir = new THREE.Vector3(0, 0.28, -1).applyQuaternion(camera.quaternion).normalize();
      eng.projectiles.push({
        kind: gadgetId === 'flashbang' ? 'player_flashbang' : 'player_grenade',
        mesh: gMesh,
        vel: dir.multiplyScalar(7.6),
        age: 0,
        fuse: gadgetCfg.delayMs?gadgetCfg.delayMs/1000:1.35,
        due:now+(gadgetCfg.delayMs||1350),directed:!!gadgetCfg.delayMs,
        damage: gadgetCfg.damage,
        blastRadius: gadgetCfg.blastRadius,
      });
    };

    eng.fireFn = doFire;
    eng.reloadFn = doReload;
    eng.gadgetFn = doGadget;
    eng.recenterFn = () => {
      eng.baseYaw = null;
      eng.touchYawOffset = 0;
      eng.touchPitchOffset = 0;
    };



    // ---- Main 60FPS Game Loop ----
    let rafId = 0;
    const lastStart=performance.now();
    let lastTime=lastStart;
    let hudSyncAccum = 0;
    const publishHeading=headingPublisher(event=>mpClient.send(event));

    let alive=true, warm=false, renderedAt=-Infinity;
    // Compile in parallel where supported. Process network events during warmup.
    if(renderer.compileAsync){
      renderer.compileAsync(scene,camera).catch(()=>{}).finally(()=>{if(alive)warm=true});
    }else warm=true;
    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.max(0,Math.min(0.05,(now-lastTime)/1000));
      lastTime = now;

      if (eng.finished) {
        return;
      }

      // 1. Read 60Hz Native IMU Sensors
      const sensor = NativeBridge.getSensorData();
      const sens = profile.settings?.sensitivity || 1.0;
      eng.hasHeading = sensor?.active && Number.isFinite(sensor.compass);
      if(eng.alive && eng.hasHeading && mpClient.connected)publishHeading(now,sensor.compass);
      if (sensor && sensor.active) {
        const rawYawRad = -(sensor.yaw * Math.PI) / 180;
        if (eng.baseYaw === null) eng.baseYaw = rawYawRad;
        const deltaYaw = (rawYawRad - eng.baseYaw) * sens;
        eng.currentYaw = deltaYaw + eng.touchYawOffset;
        eng.currentPitch = Math.max(-1.15, Math.min(1.15, ((sensor.pitch * Math.PI) / 180) * sens + eng.touchPitchOffset));
        eng.currentCompass = sensor.compass || 0;
      } else {
        eng.currentYaw = eng.touchYawOffset;
        eng.currentPitch = Math.max(-1.15, Math.min(1.15, eng.touchPitchOffset));
      }

      camera.rotation.y = eng.currentYaw;
      camera.rotation.x = eng.currentPitch + eng.recoilPitch;
      camera.rotation.z = 0;

      // 2. Smooth weapon recoil, ADS zoom, reload animation & auto-fire
      eng.recoilPitch += (0 - eng.recoilPitch) * Math.min(1, dt * 14);
      eng.recoilZ += (0 - eng.recoilZ) * Math.min(1, dt * 14);
      eng.adsLerp += ((eng.ads && !eng.reloading ? 1 : 0) - eng.adsLerp) * Math.min(1, dt * 13);
      const phase = eng.reloading ? THREE.MathUtils.clamp(1 - (eng.reloadEnd - now) / stats.reloadMs, 0, 1) : 0;

      const targetFov = eng.ads && !eng.reloading ? 64 / (stats.adsZoom || 1.3) : 64;
      if (Math.abs(camera.fov - targetFov) > 0.08) {
        camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 12);
        camera.updateProjectionMatrix();
      }

      const bobX = Math.sin(now * 0.0024) * 0.004 * (1 - eng.adsLerp * 0.7);
      const bobY = Math.cos(now * 0.0048) * 0.003 * (1 - eng.adsLerp * 0.7);
      weaponRig.position.lerpVectors(hipPos, adsPos, eng.adsLerp);
      weaponRig.position.x += bobX;
      weaponRig.position.y += bobY;
      weaponRig.position.z += eng.recoilZ;
      weaponRig.rotation.x = eng.recoilPitch * 1.6;
      animateArms(eng.adsLerp, Math.min(1, eng.recoilZ * 22), phase);

      flashLight.intensity *= Math.exp(-dt*26);
      const brightness=eng.latestVision?.luma;
      if (Number.isFinite(brightness) && brightness>0) {
        const target=.88+Math.min(.61,brightness/388);
        renderer.toneMappingExposure+=(target-renderer.toneMappingExposure)*Math.min(dt*1.7,1);
      }

      if (eng.reloading && now >= eng.reloadEnd) {
        eng.reloading = false;
        eng.ammo = stats.magSize;
        setHud((h) => ({ ...h, reloading: false, ammo: eng.ammo }));
      }

      if (!eng.paused && eng.firing && weaponCfg.fireMode === 'auto') {
        doFire(true);
      }

      // 4. Update Projectiles (Enemy bolts, RPG90 Rockets, Grenades, Flash Bangs)
      for (let i = eng.projectiles.length - 1; i >= 0; i--) {
        const pr = eng.projectiles[i];
        pr.age += dt;
        if (pr.kind === 'player_grenade' || pr.kind === 'player_flashbang') {
          pr.vel.y -= 13.5 * dt; // real gravity arc
          pr.mesh.position.addScaledVector(pr.vel, dt);
          pr.mesh.rotation.x += dt * 7;
          pr.mesh.rotation.z += dt * 5;
          if (pr.mesh.position.y < -1.15) {
            pr.mesh.position.y = -1.15;
            pr.vel.y = Math.abs(pr.vel.y) * 0.42;
            pr.vel.x *= 0.72;
            pr.vel.z *= 0.72;
          }
          if (now >= pr.due) {
            const isFlash = pr.kind === 'player_flashbang';
            spawnExplosion(pr.mesh.position.clone(), pr.blastRadius, isFlash);
            if(!pr.directed)applyBlastDamage(pr.damage,'grenade');
            disposeTree(pr.mesh);
            eng.projectiles.splice(i, 1);
          }
        } else if (pr.kind === 'player_rocket') {
          pr.mesh.position.addScaledVector(pr.vel, dt);
          let hit = pr.age >= pr.maxAge || pr.mesh.position.length() > 16;
          if (hit) {
            spawnExplosion(pr.mesh.position.clone(), pr.blastRadius, false);
            applyBlastDamage(pr.damage,'rpg_blast');
            disposeTree(pr.mesh);
            eng.projectiles.splice(i, 1);
          }
        }
      }

      effects.update(dt);

      // 6. Sync Vision + HUD effects (~12Hz to keep React ultra-fast)
      hudSyncAccum += dt;
      if (hudSyncAccum >= 0.085) {
        hudSyncAccum = 0;
        const debug=profile.settings?.visionDebug;
        if(NativeBridge.isNative())eng.latestVision=NativeBridge.getLatestVision();
        const vis=eng.latestVision;
        // Most frames only update the 3D canvas. Do not commit a React render for static HUD values.
        setHud(h=>{
          const impact=h.impact && now-h.impact.at<950?h.impact:null;
          const firingCue=h.firingCue && now-h.firingCue.at<550?h.firingCue:null;
          const flashbangAlpha=eng.flashUntil>now?Math.min(1,(eng.flashUntil-now)/(eng.flashDuration*.72)):0;
          const shield=Math.max(0,Math.ceil((eng.shieldUntil-now)/1000));
          const readyIn=Math.max(0,Math.ceil((eng.readyAt-now)/1000));
          const overdriveMs=eng.overdriveUntil>now?5000:0;
          const respawnSec=h.taggedBy?Math.max(1,Math.ceil((eng.respawnAt-now)/1000)):null;
          const taggedBy=h.taggedBy && h.taggedBy.respawnSec!==respawnSec?{...h.taggedBy,respawnSec}:h.taggedBy;
          if(!debug && shield===h.shield && readyIn===h.readyIn && h.impact===impact && h.firingCue===firingCue && h.flashbangAlpha===flashbangAlpha &&
             h.overdriveMs===overdriveMs && h.taggedBy===taggedBy)return h;
          return {...h,shield,readyIn,impact,firingCue,flashbangAlpha,overdriveMs,taggedBy,
            ...(debug?{visionPeople:vis?.people||[],visionCrosshair:vis?.crosshairTarget,visionLuma:vis?.luma??128}:{})};
        });
      }

      const active=eng.alive && !eng.paused && mpClient.connected;
      const scale=budget.sample(now,active && warm);
      if(scale)renderer.setPixelRatio(scale);
      // Keep the network, HUD and timers live under a menu or tag card.
      if(!warm && now-lastStart<4000)return;
      if(!active && now-renderedAt<100)return;
      renderedAt=now;
      panel.update(eng.ammo,eng.reloading);
      renderer.render(scene,camera);
    };

    rafId = requestAnimationFrame(tick);

    const onResize = () => {
      if (!el) return;
      const nw = el.clientWidth || window.innerWidth;
      const nh = el.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const release=()=>{releaseShield();eng.firing=false;dragRef.current.active=false;SoundEngine.stop()};
    const onVisibility=()=>{if(document.hidden)release()};
    document.addEventListener('visibilitychange',onVisibility);
    window.addEventListener('blur', release);
    window.addEventListener('resize', onResize);

    return () => {
      alive=false;
      document.removeEventListener('visibilitychange',onVisibility);
      window.removeEventListener('blur', release);
      cancelAnimationFrame(rafId);

      window.removeEventListener('resize', onResize);
      timers.forEach(clearTimeout);
      clearTimeout(eng.bannerTimeout);
      clearTimeout(eng.hitTimeout);
      SoundEngine.stop();
      panel.dispose();
      disposeTree(scene);

      eng.projectiles = [];
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [mode, weaponId, finishId]);

  // Touch-drag aiming on center viewport (great when playing seated or testing!)
  const dragRef = useRef({ active: false, x: 0, y: 0 });
  const handleLookDown = (e) => {
    if(dragRef.current.active)return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current={active:true,id:e.pointerId,x:e.clientX,y:e.clientY};
  };
  const handleLookMove = (e) => {
    if (!dragRef.current.active || dragRef.current.id!==e.pointerId) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
    engRef.current.touchYawOffset -= dx * 0.0055;
    engRef.current.touchPitchOffset = Math.max(-1.05, Math.min(1.05, engRef.current.touchPitchOffset - dy * 0.0045));
  };
  const handleLookUp = e => {
    if(dragRef.current.id===e.pointerId)dragRef.current.active=false;
  };

  return (
    <div className="lw-screen-transparent">
      {/* Browser fallback live camera video (Native Android uses hardware TextureView underneath) */}
      {!NativeBridge.isNative() && (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
            background: 'radial-gradient(circle at 50% 40%, #243854, #0d1626)',
          }}
        />
      )}

      {recovering&&<div className="networkRecovery" role="status">
        <div><b>RECONNECTING…</b><span>Holding your place in the match</span>
        <button className="outline" onClick={onQuit}>LEAVE MATCH</button></div>
      </div>}
      {noCamera&&<button className="camProblem" onClick={()=>retry(x=>x+1)}>
        {window.isSecureContext||NativeBridge.isNative()?'Camera unavailable · Tap to retry':'Camera needs HTTPS · Use the Android app or a secure link'}
      </button>}
      {/* Three.js Transparent 3D AR Layer */}
      <div
        ref={mountRef}
        onPointerDown={handleLookDown}
        onPointerMove={handleLookMove}
        onPointerUp={handleLookUp}
        onPointerCancel={handleLookUp}
        onLostPointerCapture={handleLookUp}
        style={{ position: 'absolute', inset: 0, zIndex: 2 }}
      />

      {/* Real-Life Multiplayer Vision Pose + Clothing-Color Lock-On Overlay */}
      {profile.settings?.visionDebug && hud.visionPeople.length > 0 && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none' }}>
          {hud.visionPeople.map((p, idx) => (
            <div key={p.id + idx}>
              {/* Subtle Tactical Target Lock Box */}
              <div
                style={{
                  position: 'absolute',
                  left: `${p.x * 100}%`,
                  top: `${p.y * 100}%`,
                  width: `${p.w * 100}%`,
                  height: `${p.h * 100}%`,
                  border: `1.5px solid ${hud.visionCrosshair?.id === p.id ? '#EF4444' : 'rgba(255,193,74,0.65)'}`,
                  borderRadius: 4,
                  boxShadow: hud.visionCrosshair?.id === p.id ? '0 0 14px rgba(239,68,68,0.55)' : 'none',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: -18,
                    left: 0,
                    background: 'rgba(15,29,52,0.82)',
                    padding: '1px 6px',
                    borderRadius: 3,
                    fontSize: 10,
                    fontWeight: 800,
                    color: hud.visionCrosshair?.id === p.id ? '#FCA5A5' : '#67E8F9',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p.callsign} · {p.distMeters}m
                </div>
              </div>

              {/* Optional Vision Debug Skeleton Points (Shoulders, Elbows, Hips, Knees) */}
              {profile.settings?.visionDebug && p.keypoints && Object.entries(p.keypoints).map(([kName, pt]) => (
                <div
                  key={kName}
                  style={{
                    position: 'absolute',
                    left: `${pt[0] * 100}%`,
                    top: `${pt[1] * 100}%`,
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background: '#ffbf47',
                    transform: 'translate(-50%, -50%)',
                    boxShadow: '0 0 6px #ffbf47',
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Center Reticle & Hitmarker */}
      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 5, pointerEvents: 'none' }}>
        {!hud.ads ? (
          <div style={{ position: 'relative', width: 28, height: 28 }}>
            <div style={{ position: 'absolute', left: 13, top: 0, width: 2, height: 7, background: hud.visionCrosshair ? '#EF4444' : 'rgba(255,255,255,0.85)' }} />
            <div style={{ position: 'absolute', left: 13, bottom: 0, width: 2, height: 7, background: hud.visionCrosshair ? '#EF4444' : 'rgba(255,255,255,0.85)' }} />
            <div style={{ position: 'absolute', top: 13, left: 0, width: 7, height: 2, background: hud.visionCrosshair ? '#EF4444' : 'rgba(255,255,255,0.85)' }} />
            <div style={{ position: 'absolute', top: 13, right: 0, width: 7, height: 2, background: hud.visionCrosshair ? '#EF4444' : 'rgba(255,255,255,0.85)' }} />
            <div style={{ position: 'absolute', left: 12, top: 12, width: 4, height: 4, borderRadius: '50%', background: hud.visionCrosshair ? '#EF4444' : '#ffbf47' }} />
          </div>
        ) : (
          <div style={{ width: 42, height: 42, borderRadius: '50%', border: '1.5px solid rgba(255,193,74,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 12px rgba(255,193,74,0.4)' }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: hud.visionCrosshair ? '#EF4444' : '#ffbf47' }} />
          </div>
        )}

        {/* Dynamic Hitmarker X */}
        {hud.hitmarker && (
          <div
            key={hud.hitmarker.id}
            className="lw-hitmarker-anim"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 34,
              height: 34,
            }}
          >
            <svg viewBox="0 0 34 34" width="34" height="34">
              <g stroke={hud.hitmarker.type === 'kill' ? '#EF4444' : hud.hitmarker.type === 'head' ? '#FACC15' : '#FFFFFF'} strokeWidth="2.8" strokeLinecap="round">
                <line x1="4" y1="4" x2="12" y2="12" />
                <line x1="30" y1="4" x2="22" y2="12" />
                <line x1="4" y1="30" x2="12" y2="22" />
                <line x1="30" y1="30" x2="22" y2="22" />
              </g>
            </svg>
          </div>
        )}

        {hud.hitmarker?.dmg > 0 && (
          <strong key={hud.hitmarker.id} className="lw-damage-number">{hud.hitmarker.dmg}</strong>
        )}
        {!hud.taggedBy && (hud.reloading || hud.ammo <= hud.maxAmmo * .2) && (
          <span className="lw-ammo-warning">{hud.reloading ? 'RELOADING' : hud.ammo ? 'LOW AMMO' : 'EMPTY'}</span>
        )}
      </div>

      {!hud.taggedBy && hud.hp > 0 && hud.hp <= hud.maxHp * .3 && <div className="lw-low-health" />}
      {hud.impact && <div className="lw-impact-rim" />}
      {!hud.taggedBy && (hud.impact || hud.firingCue) && (
        <div className={hud.impact ? 'lw-alert lw-alert-hit' : 'lw-alert'}>
          {hud.impact ? <><b>−{hud.impact.amount} HP</b> {hud.impact.name}</>
            : <><b>FIRING</b> {hud.firingCue.name}</>}
        </div>
      )}
      {hud.overdriveMs > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 6,
            pointerEvents: 'none',
            boxShadow: 'inset 0 0 55px rgba(34, 211, 238, 0.48)',
          }}
        />
      )}
      {hud.shield>0&&<div className="shieldField"><span>SHIELDED　{hud.shield}s</span></div>}
      {hud.flashbangAlpha>0&&<>
        <div className={'flashWash'+(reduced?' dim':'')} style={{opacity:hud.flashbangAlpha}}/>
        <span className="flashLabel">FLASHED</span>
      </>}
      {!hud.taggedBy&&<Knockouts rows={knocked}/>}
      <div className="matchHud">
        <header>
          <button className="roundCtrl pause" aria-label="Pause" onClick={()=>window.dispatchEvent(new Event('lw-menu'))}><Pause size={17}/></button>
          <div className="readout life">
            <b>{Math.ceil(hud.hp)} <small>HP</small></b>
            <i><span style={{background:hud.hp <= hud.maxHp*.3?'#ff584f':'#b2f5d6',width:(100*hud.hp/hud.maxHp)+'%'}}/></i>
          </div>
          <div className="matchClock">
            {mode==='teams' && <strong style={{color:'#8bcfff'}}>{hud.teamScores.blue}</strong>}
            <span>{formatClock(hud.timerSec)}</span>
            {mode==='teams' && <strong style={{color:'#ff9187'}}>{hud.teamScores.red}</strong>}
            {mode!=='teams' && <small>{hud.kills} TAGS</small>}
          </div>
          <div className="readout ammo">
            <b style={{color:hud.ammo<=hud.maxAmmo*.2?'#ffbb64':'inherit'}}>{hud.ammo} <small>/ {hud.maxAmmo}</small></b>
            <i>{hud.reloading ? <span className="reloadProgress" style={{animationDuration:stats.reloadMs+'ms'}}/> :
              <span style={{width:(100*hud.ammo/hud.maxAmmo)+'%'}}/>}</i>
          </div>
        </header>
        {hud.bannerText && <div className="matchToast">{hud.bannerText}</div>}
        <div className="controls leftSide">
          {room.barrierRules&&<button className="roundCtrl barrier" aria-label="Hold shield" aria-pressed={hud.shield>0}
            data-cooling={!hud.shield&&hud.readyIn>0} onPointerDown={holdShield} onPointerUp={releaseShield}
            onPointerCancel={releaseShield} onLostPointerCapture={releaseShield}>
            <Shield/>{hud.shield?'GUARD':hud.readyIn?hud.readyIn+'s':'HOLD'}
          </button>}
          <button className={'roundCtrl gadgetAction '+gadgetId} aria-label={gadgetCfg.name} disabled={!hud.gadgetCount||hud.shield>0||hud.flashbangAlpha>0} onClick={()=>engRef.current.gadgetFn?.()}>
            {gadgetId==='grenade'?<Flame/>:gadgetId==='flashbang'?<Sun/>:gadgetId==='nova'?<Orbit/>:<Zap/>}
            {gadgetId==='flashbang'?'FLASH':gadgetId==='nova'?'NOVA':''}
            <small>{hud.gadgetCount}</small>
          </button>
          <button className="roundCtrl mainCtrl" aria-pressed={hud.ads} onClick={()=>{
            engRef.current.ads=!engRef.current.ads;
            SoundEngine.uiClick();
            setHud(h=>({...h,ads:engRef.current.ads}));
          }}><Crosshair/>AIM</button>
        </div>
        <div className="controls rightSide">
          <button className="roundCtrl" aria-label="Reload" onClick={()=>engRef.current.reloadFn?.()}>
            <RotateCw style={{animation:hud.reloading?'rotateReload .75s linear infinite':'none'}}/>
          </button>
          <button className="roundCtrl mainCtrl fire" disabled={hud.shield>0||hud.flashbangAlpha>0} onPointerDown={e=>{
            if(!canAttack(engRef.current)||!engRef.current.alive)return;
            e.stopPropagation();
            e.currentTarget.setPointerCapture(e.pointerId);
            engRef.current.firing=true;
            engRef.current.fireFn?.();
          }} onPointerUp={()=>{engRef.current.firing=false}}
            onLostPointerCapture={()=>{engRef.current.firing=false}}
            onPointerCancel={()=>{engRef.current.firing=false}}>FIRE</button>
        </div>

        {/* Vision Debug Status Pill (when enabled in Settings) */}
        {profile.settings?.visionDebug && (
          <div
            style={{
              position: 'absolute',
              bottom: 10,
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(10,18,30,0.8)',
              padding: '4px 12px',
              borderRadius: 6,
              fontSize: 11,
              color: '#67E8F9',
              display: 'flex',
              gap: 10,
            }}
          >
            <span><Eye size={12} style={{ verticalAlign: -2 }} /> PEOPLE: {hud.visionPeople.length}</span>
            <span>LUMA: {hud.visionLuma}</span>
            <span>LOCK: {hud.visionCrosshair ? `${hud.visionCrosshair.callsign} (${hud.visionCrosshair.zone})` : 'NONE'}</span>
          </div>
        )}
      </div>

      {hud.taggedBy && <TagRecap killer={hud.taggedBy} clock={formatClock(hud.timerSec)}
        tags={hud.kills} outs={hud.deaths} until={engRef.current.respawnAt}/>}

      {hud.paused && <div className="liveMenu">
        <div className="board lw-scroll">
          <div className="micro"><span>#</span><span>PLAYER</span><span>TAGS</span><span>OUTS</span></div>
          {standingsFor(engRef.current.localPlayers).map(p=>
            <div key={p.id} className={p.id===localPlayerId?'mine':''}><span>{p.place}</span>
              <b style={{color:mode==='teams'?(p.team==='blue'?'#93dafa':'#ff9382'):'inherit'}}>{p.callsign}</b>
              <span>{p.kills}</span><span>{p.deaths}</span></div>)}
        </div>
        <section>
          <strong className="pageTitle">{formatClock(hud.timerSec)}　LIVE</strong>
          <span>The match continues while this menu is open.</span>
          <button className="primary" onClick={()=>window.dispatchEvent(new Event('lw-menu'))}>RESUME MATCH</button>
          <button className="outline" onClick={()=>{engRef.current.recenterFn?.();window.dispatchEvent(new Event('lw-menu'))}}>RECENTER VIEW</button>
          <button className="outline" onClick={onQuit}>LEAVE MATCH</button>
        </section>
      </div>}
    </div>
  );
}
