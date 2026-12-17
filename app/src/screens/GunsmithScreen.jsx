import React, { useMemo, useState } from 'react';
import { ChevronLeft, Check, Lock, Rotate3D, Palette } from 'lucide-react';
import {
  WEAPONS,
  WEAPON_LIST,
  PART_SLOTS,
  FINISHES,
  RARITIES,
  computeWeaponStats,
  computeGunLevelAndMk,
} from '../data/gameData';
import GunPreview3D from '../components/GunPreview3D';
import { SoundEngine } from '../engine/SoundEngine';

export default function GunsmithScreen({
  profile,
  onEquipWeapon,
  onUnlockWeapon,
  onInstallUpgrade,
  onSelectFinish,
  onBack,
}) {
  const [selectedWeapon, setSelectedWeapon] = useState(profile.equippedWeapon || 'arx');
  const [activeSlot, setActiveSlot] = useState('whole'); // 'whole' | 'muzzle' | 'barrel' | ...
  const [preview,setPreview]=useState(null);
  const [showFinishes, setShowFinishes] = useState(false);

  const weapon = WEAPONS[selectedWeapon] || WEAPONS.arx;
  const unlockAll = !!profile.settings?.unlockAll;
  const isUnlocked = unlockAll || (profile.unlockedWeapons || []).includes(selectedWeapon);
  const isEquipped = profile.equippedWeapon === selectedWeapon;
  const upgrades = (profile.weaponUpgrades && profile.weaponUpgrades[selectedWeapon]) || {};
  const finishId = (profile.weaponFinishes && profile.weaponFinishes[selectedWeapon]) || 'standard';
  const stats = computeWeaponStats(selectedWeapon, upgrades, false);
  const { gunLevel, mk } = computeGunLevelAndMk(upgrades);
  const rarityCfg = RARITIES[weapon.rarity] || RARITIES.rare;

  // Next-tier stat calculation for selected part
  const partDef = activeSlot !== 'whole' ? weapon.parts[activeSlot] : null;
  const curTier = partDef ? Number(upgrades[activeSlot] || 0) : 0;
  const isMaxTier = partDef ? curTier >= partDef.maxTier : false;
  const nextCost = partDef && !isMaxTier ? partDef.costs[curTier] : 0;

  const nextUpgrades = useMemo(() => {
    if (!partDef || isMaxTier) return upgrades;
    return { ...upgrades, [activeSlot]: curTier + 1 };
  }, [upgrades, activeSlot, curTier, partDef, isMaxTier]);

  const nextStats = computeWeaponStats(selectedWeapon, nextUpgrades, false);

  const formatStatVal = (statKey, val) => {
    if (statKey === 'damage') return `${Math.round(val)} DMG`;
    if (statKey === 'fireRate') return `${Math.round(val)} RPM`;
    if (statKey === 'magSize') return `${Math.round(val)} RDS`;
    if (statKey === 'reloadMs') return `${(val / 1000).toFixed(2)}S`;
    if (statKey === 'accuracy') return `${Math.round(val)} ACC`;
    if (statKey === 'adsZoom') return `${val.toFixed(2)}X`;
    if (statKey === 'blastRadius') return `${val.toFixed(1)}M`;
    return `${val}`;
  };

  const statMaxRef = {
    damage: 240,
    fireRate: 1200,
    magSize: 36,
    reloadMs: 2800,
    accuracy: 100,
    adsZoom: 2.0,
    blastRadius: 6.0,
  };

  const getBarPct = (statKey, val) => {
    if (statKey === 'reloadMs') {
      // Lower reload time = better fuller bar
      return Math.max(15, Math.min(100, ((3000 - val) / 2400) * 100));
    }
    return Math.max(12, Math.min(100, (val / (statMaxRef[statKey] || 100)) * 100));
  };

  const statLabel = {
    damage: 'Damage',
    fireRate: 'Fire Rate',
    magSize: 'Capacity',
    reloadMs: 'Reload Speed',
    accuracy: 'Precision',
    adsZoom: 'Optic Zoom',
    blastRadius: 'Blast Radius',
  };

  const balance = profile.lbucks || 0;
  const price = !isUnlocked ? weapon.unlockCost : unlockAll ? 0 : nextCost;
  const unavailable = balance < price || (isUnlocked && (partDef ? isMaxTier : isEquipped));
  const action = !isUnlocked ? 'UNLOCK' : partDef ? isMaxTier ? 'MAX TIER' : 'INSTALL' : isEquipped ? 'EQUIPPED' : 'EQUIP';
  const apply = () => {
    if (unavailable) return;
    SoundEngine.upgradeInstall();
    if (!isUnlocked) onUnlockWeapon(selectedWeapon, price);
    else if (partDef) onInstallUpgrade(selectedWeapon, activeSlot, price);
    else onEquipWeapon(selectedWeapon);
  };

  return (
    <div className="lw-screen workshop">
      <header className="pagehead">
        <button aria-label="Back" className="iconBtn" onClick={onBack}><ChevronLeft/></button>
        <strong className="pageTitle">GUNSMITH</strong>
        <div className="funds"><i className="lw-lbucks-coin">L</i>{balance.toLocaleString()}</div>
        <button className="outline" aria-pressed={showFinishes} onClick={() => { setPreview(null);setActiveSlot('whole'); setShowFinishes(!showFinishes); }}>
          <Palette size={16}/> FINISHES
        </button>
      </header>
      <nav className="rack">
        {WEAPON_LIST.map(id => <button key={id} aria-pressed={selectedWeapon===id} onClick={() => {
          SoundEngine.uiClick(); setPreview(null);setSelectedWeapon(id); setActiveSlot('whole');
        }}>
          {id===profile.equippedWeapon ? <Check size={13}/> : !unlockAll && !profile.unlockedWeapons?.includes(id) && <Lock size={11}/>}
          <span>{WEAPONS[id].name.split(' ')[0]}</span>
        </button>)}
      </nav>
      <section className="bench">
        <div className="model">
          <GunPreview3D weaponId={selectedWeapon} finishId={showFinishes&&preview || finishId} upgrades={upgrades} reduceMotion={profile.settings?.reducedMotion} focusSlot={activeSlot} lowPower={profile.settings?.graphics==='battery'}/>
          <small className="horizontal">{showFinishes&&preview?<><Lock size={14}/> PREVIEW · {FINISHES[preview].name.toUpperCase()}</>:<><Rotate3D size={14}/> DRAG TO ROTATE</>}</small>
        </div>
        <aside className="sheet">
          <div className="micro" style={{color:rarityCfg.color}}>{weapon.rarity}　/　MK {mk}　/　LV {gunLevel}</div>
          <strong className="pageTitle">{weapon.name}</strong>
          {showFinishes ? (
            <div className="paints">
              {Object.values(FINISHES).map(f => {
                const owned = unlockAll || f.id==='standard' || profile.unlockedFinishes?.includes(f.id);
                return <button key={f.id} aria-pressed={(preview||finishId)===f.id} onClick={() => {
                  SoundEngine.uiClick(); setPreview(owned?null:f.id); if(owned)onSelectFinish(selectedWeapon,f.id);
                }}>
                  <i style={{background:'linear-gradient(120deg,'+f.primary+' 55%,'+f.secondary+' 55%)'}}/>
                  {f.name}{!owned && <Lock size={10}/>}
                </button>
              })}
            </div>
          ) : <>
            <div className="metrics">
              {Object.keys(statLabel).filter(k=>stats[k]>0).map(k => <div key={k}>
                <span>{statLabel[k]}</span>
                <div><i style={{width:getBarPct(k,nextStats[k])+'%'}}/><b style={{width:getBarPct(k,stats[k])+'%'}}/></div>
                <b style={{color:nextStats[k]!==stats[k]?'#85ffd1':'inherit'}}>{formatStatVal(k,nextStats[k])}</b>
              </div>)}
            </div>
            {partDef && <small>{partDef.names[Math.min(curTier, partDef.maxTier-1)]}</small>}
            <button className="lw-btn-primary purchase" disabled={unavailable} onClick={apply}>
              {balance<price?'NEED '+(price-balance)+' MORE':action} {price>0 && balance>=price && <><i className="lw-lbucks-coin">L</i>{price}</>}
            </button>
          </>}
        </aside>
      </section>
      <nav className="rack components">
        {['whole',...PART_SLOTS].map(slot => {
          const part=weapon.parts[slot];
          return <button key={slot} aria-pressed={activeSlot===slot&&!showFinishes} onClick={() => {
            setShowFinishes(false); setActiveSlot(slot); SoundEngine.uiClick();
          }}>
            {part?.label || 'OVERVIEW'}
            <small>{part ? 'TIER '+ (upgrades[slot]||0)+' / '+part.maxTier : '360°'}</small>
          </button>
        })}
      </nav>
    </div>
  );
}
