// Complete Light Wars AR Season 03x Game Catalog
// Weapons, 6-Slot Gunsmith Upgrades, 10 Finishes, 8 Tag Cards, 3 Tactical Gadgets,
// 5-Tier Supply Drops with transparent odds, and Ranks.

export const WEAPONS = {
  onyx: {
    id: 'onyx',
    name: 'ONYX-7',
    subtitle: 'Heavy Revolver',
    category: 'SIDEARM',
    rarity: 'common',
    unlockCost: 0,
    unlockLevel: 1,
    fireMode: 'semi', // single crisp shot
    baseStats: {
      damage: 58,
      fireRate: 220, // RPM
      magSize: 6,
      reserveMags: 4,
      reloadMs: 1450,
      accuracy: 86,
      recoil: 0.72,
      blastRadius: 0,
      pellets: 1,
      adsZoom: 1.28,
    },
    ammoVisual: 'shells_brass',
    parts: {
      muzzle: { label: 'MUZZLE', maxTier: 3, stat: 'accuracy', perTier: 4, unit: 'ACC', costs: [90, 160, 260], names: ['Ported Brake', 'Tri-Vented Comp', 'Onyx Suppressor'] },
      barrel: { label: 'BARREL', maxTier: 3, stat: 'damage', perTier: 6, unit: 'DMG', costs: [110, 190, 300], names: ['Rifled 6" Barrel', 'Reinforced Rail', 'Railgun Core'] },
      scope: { label: 'SCOPE', maxTier: 3, stat: 'adsZoom', perTier: 0.1, unit: 'ZOOM', costs: [80, 140, 230], names: ['Glow Iron Sight', 'Micro Reflex', 'Holo Optic'] },
      trigger: { label: 'TRIGGER', maxTier: 3, stat: 'fireRate', perTier: 22, unit: 'RPM', costs: [95, 165, 255], names: ['Hair Trigger', 'Match Sear', 'Binary Pulse'] },
      magWell: { label: 'MAG WELL', maxTier: 3, stat: 'magSize', perTier: 1, unit: 'RDS', costs: [100, 180, 280], names: ['Speedloader', '7-Round Drum', '8-Round Overcharge'] },
      grip: { label: 'GRIP', maxTier: 2, stat: 'reloadMs', perTier: -180, unit: 'MS', costs: [85, 175], names: ['Tactical Polymer', 'Carbon Ergo Grip'] },
    },
  },
  smg: {
    id: 'smg',
    name: 'VIPER SMG',
    subtitle: 'Tactical Folding SMG',
    category: 'SMG',
    rarity: 'rare',
    unlockCost: 450,
    unlockLevel: 2,
    fireMode: 'auto',
    baseStats: {
      damage: 28,
      fireRate: 810,
      magSize: 24,
      reserveMags: 4,
      reloadMs: 1650,
      accuracy: 74,
      recoil: 0.48,
      blastRadius: 0,
      pellets: 1,
      adsZoom: 1.24,
    },
    ammoVisual: 'bullets',
    parts: {
      muzzle: { label: 'MUZZLE', maxTier: 3, stat: 'accuracy', perTier: 5, unit: 'ACC', costs: [100, 180, 290], names: ['Flash Hider', 'Tactical Brake', 'Whisper Suppressor'] },
      barrel: { label: 'BARREL', maxTier: 3, stat: 'damage', perTier: 4, unit: 'DMG', costs: [120, 210, 330], names: ['Extended Shroud', 'Plasma Liners', 'Apex Heavy Barrel'] },
      scope: { label: 'SCOPE', maxTier: 3, stat: 'adsZoom', perTier: 0.08, unit: 'ZOOM', costs: [90, 160, 250], names: ['CQB Iron Sight', 'Red Dot Sight', 'Compact Holo'] },
      trigger: { label: 'TRIGGER', maxTier: 3, stat: 'fireRate', perTier: 55, unit: 'RPM', costs: [110, 195, 310], names: ['Lightened Bolt', 'Rapid Cycling', 'Overclocked Drive'] },
      magWell: { label: 'MAG WELL', maxTier: 3, stat: 'magSize', perTier: 4, unit: 'RDS', costs: [115, 200, 320], names: ['Extended Stick', 'Dual Clamp Mag', 'High-Cap Drum'] },
      grip: { label: 'GRIP', maxTier: 2, stat: 'reloadMs', perTier: -220, unit: 'MS', costs: [105, 210], names: ['Angled Foregrip', 'Tactical Vertical'] },
    },
  },
  shotgun: {
    id: 'shotgun',
    name: 'STRIKER SG',
    subtitle: 'Tactical Bullpup Shotgun',
    category: 'SHOTGUN',
    rarity: 'epic',
    unlockCost: 700,
    unlockLevel: 3,
    fireMode: 'pump',
    baseStats: {
      damage: 108,
      fireRate: 105,
      magSize: 6,
      reserveMags: 4,
      reloadMs: 2050,
      accuracy: 68,
      recoil: 1.05,
      blastRadius: 0,
      pellets: 6,
      adsZoom: 1.22,
    },
    ammoVisual: 'shells_red',
    parts: {
      muzzle: { label: 'MUZZLE', maxTier: 3, stat: 'accuracy', perTier: 6, unit: 'ACC', costs: [125, 220, 340], names: ['Duckbill Choke', 'Tight Bore Choke', 'Breacher Comp'] },
      barrel: { label: 'BARREL', maxTier: 3, stat: 'damage', perTier: 14, unit: 'DMG', costs: [140, 250, 390], names: ['Heavy Bore', 'Magnum Chamber', 'Flechette Core'] },
      scope: { label: 'SCOPE', maxTier: 3, stat: 'adsZoom', perTier: 0.09, unit: 'ZOOM', costs: [110, 185, 280], names: ['Ghost Ring', 'Wide Reflex', 'Striker Holo'] },
      trigger: { label: 'TRIGGER', maxTier: 3, stat: 'fireRate', perTier: 12, unit: 'RPM', costs: [130, 225, 350], names: ['Slam-Fire Sear', 'Auto-Assist Pump', 'Semi-Auto Conversion'] },
      magWell: { label: 'MAG WELL', maxTier: 3, stat: 'magSize', perTier: 1, unit: 'RDS', costs: [135, 235, 360], names: ['Extended Tube', 'Twin-Feed Tube', 'Rotary Shell Box'] },
      grip: { label: 'GRIP', maxTier: 2, stat: 'reloadMs', perTier: -260, unit: 'MS', costs: [120, 240], names: ['Ribbed Pump', 'Quick-Slide Forend'] },
    },
  },
  arx: {
    id: 'arx',
    name: 'ARX MK2',
    subtitle: 'Season Flagship Rifle',
    category: 'ASSAULT RIFLE',
    rarity: 'epic',
    unlockCost: 900,
    unlockLevel: 4,
    fireMode: 'auto',
    baseStats: {
      damage: 72,
      fireRate: 540,
      magSize: 10,
      reserveMags: 4,
      reloadMs: 1750,
      accuracy: 88,
      recoil: 0.56,
      blastRadius: 0,
      pellets: 1,
      adsZoom: 1.42,
    },
    ammoVisual: 'shells_red',
    parts: {
      muzzle: { label: 'MUZZLE', maxTier: 3, stat: 'accuracy', perTier: 4, unit: 'ACC', costs: [130, 230, 360], names: ['Tactical Flash', 'Triple-Baffle Brake', 'ARX Silencer'] },
      barrel: { label: 'BARREL', maxTier: 3, stat: 'damage', perTier: 6, unit: 'DMG', costs: [140, 260, 410], names: ['Vented Coil Barrel', 'Mark-2 Rail Barrel', 'Hyper-Velocity Core'] },
      scope: { label: 'SCOPE', maxTier: 3, stat: 'adsZoom', perTier: 0.14, unit: 'ZOOM', costs: [125, 215, 330], names: ['ARX Holo Sight', 'Dual-Zoom Optic', 'Tactical Thermal Holo'] },
      trigger: { label: 'TRIGGER', maxTier: 3, stat: 'fireRate', perTier: 48, unit: 'RPM', costs: [135, 240, 370], names: ['Match Trigger', 'Pulse-Assisted', 'Apex Full-Auto'] },
      magWell: { label: 'MAG WELL', maxTier: 3, stat: 'magSize', perTier: 6, unit: 'RDS', costs: [145, 255, 390], names: ['16-Rd Tactical', '22-Rd Extended', '30-Rd High-Cap'] },
      grip: { label: 'GRIP', maxTier: 2, stat: 'reloadMs', perTier: -240, unit: 'MS', costs: [130, 250], names: ['Skeleton Foregrip', 'Gyro-Stabilized Grip'] },
    },
  },
  rpg90: {
    id: 'rpg90',
    name: 'RPG90',
    subtitle: 'Blast-Zone Rocket Launcher',
    category: 'HEAVY',
    rarity: 'legendary',
    unlockCost: 1400,
    unlockLevel: 6,
    fireMode: 'rocket',
    baseStats: {
      damage: 165,
      fireRate: 52,
      magSize: 2,
      reserveMags: 4,
      reloadMs: 2500,
      accuracy: 80,
      recoil: 1.35,
      blastRadius: 3.8,
      pellets: 1,
      adsZoom: 1.35,
    },
    ammoVisual: 'rockets',
    parts: {
      muzzle: { label: 'MUZZLE', maxTier: 3, stat: 'blastRadius', perTier: 0.6, unit: 'M', costs: [180, 310, 480], names: ['Wide Exhaust Cone', 'Thermobaric Nozzle', 'Nova Blast Ring'] },
      barrel: { label: 'BARREL', maxTier: 3, stat: 'damage', perTier: 24, unit: 'DMG', costs: [200, 350, 540], names: ['HE Warhead Tube', 'Plasma-Tipped Tube', 'Titan Piercer Tube'] },
      scope: { label: 'SCOPE', maxTier: 3, stat: 'adsZoom', perTier: 0.15, unit: 'ZOOM', costs: [160, 280, 420], names: ['Rangefinder Iron', 'Smart Lock Sight', 'Ballistic Holo'] },
      trigger: { label: 'TRIGGER', maxTier: 3, stat: 'fireRate', perTier: 8, unit: 'RPM', costs: [170, 290, 450], names: ['Instant Igniter', 'Rapid Thruster', 'Twin-Stage Launch'] },
      magWell: { label: 'MAG WELL', maxTier: 3, stat: 'magSize', perTier: 1, unit: 'RDS', costs: [190, 340, 520], names: ['3-Tube Pod', '4-Tube Pod', '5-Tube Salvo Pod'] },
      grip: { label: 'GRIP', maxTier: 2, stat: 'reloadMs', perTier: -380, unit: 'MS', costs: [175, 340], names: ['Shoulder Brace', 'Auto-Loader Harness'] },
    },
  },
};

// Original energy taggers share the upgrade economy, with independent saved tiers.
WEAPONS.flux = {
  ...WEAPONS.smg, id: 'flux', name: 'FLUX 9', subtitle: 'Twin Arc', category: 'PULSE',
  unlockCost: 350, unlockLevel: 1,
  baseStats: { ...WEAPONS.smg.baseStats, damage: 21, fireRate: 960, magSize: 32,
    reloadMs: 1400, recoil: 0.32, accuracy: 79 },
};
WEAPONS.prism = {
  ...WEAPONS.onyx, id: 'prism', name: 'PRISM LX', subtitle: 'Resonance Array', category: 'BEAM',
  rarity: 'rare', unlockCost: 650, unlockLevel: 3,
  baseStats: { ...WEAPONS.onyx.baseStats, damage: 81, fireRate: 270, magSize: 8,
    reloadMs: 1880, recoil: 0.61, accuracy: 88, adsZoom: 1.55 },
};
export const WEAPON_LIST = Object.keys(WEAPONS);
export const PART_SLOTS = ['muzzle', 'barrel', 'scope', 'trigger', 'magWell', 'grip'];

export function computeWeaponStats(weaponId, upgrades = {}, useBaseStatsOnly = false) {
  const w = WEAPONS[weaponId] || WEAPONS.onyx;
  const stats = { ...w.baseStats };
  if (useBaseStatsOnly) return stats;

  for (const slot of PART_SLOTS) {
    const part = w.parts[slot];
    const tier = Math.max(0, Math.min(part.maxTier, Number(upgrades[slot] || 0)));
    if (tier > 0) {
      stats[part.stat] = Number((stats[part.stat] + part.perTier * tier).toFixed(2));
    }
  }
  stats.accuracy = Math.min(100, stats.accuracy);
  stats.reloadMs = Math.max(650, stats.reloadMs);
  return stats;
}

export function computeGunLevelAndMk(upgrades = {}) {
  let totalTiers = 0;
  for (const slot of PART_SLOTS) {
    totalTiers += Number(upgrades[slot] || 0);
  }
  const gunLevel = Math.min(10, 1 + Math.floor(totalTiers * 0.6));
  const mk = 1 + Math.floor(totalTiers / 2);
  return { gunLevel, mk, totalTiers };
}

export const FINISHES = {
  ion: { id:'ion', name:'Ion Storm', rarity:'mythic', primary:'#078eac', secondary:'#101923', accent:'#ff8e27', emissive:'#64faff', metalness:.6, roughness:.28 },
  standard: { id: 'standard', name: 'Tactical Slate', rarity: 'common', primary: '#3A4659', secondary: '#1E2736', accent: '#60A5FA', emissive: '#38BDF8', metalness: 0.62, roughness: 0.36 },
  desert: { id: 'desert', name: 'Desert Ops', rarity: 'common', primary: '#A88E68', secondary: '#262930', accent: '#E5C697', emissive: '#F59E0B', metalness: 0.38, roughness: 0.52 },
  arctic: { id: 'arctic', name: 'Arctic Onyx', rarity: 'rare', primary: '#E2E8F0', secondary: '#334155', accent: '#38BDF8', emissive: '#22D3EE', metalness: 0.55, roughness: 0.28 },
  cobalt: { id: 'cobalt', name: 'Cobalt Strike', rarity: 'rare', primary: '#1D4ED8', secondary: '#0F172A', accent: '#60A5FA', emissive: '#3B82F6', metalness: 0.72, roughness: 0.25 },
  crimson: { id: 'crimson', name: 'Crimson Ops', rarity: 'epic', primary: '#B91C1C', secondary: '#18181B', accent: '#FCA5A5', emissive: '#EF4444', metalness: 0.68, roughness: 0.28 },
  carbon: { id: 'carbon', name: 'Carbon Stealth', rarity: 'epic', primary: '#171A21', secondary: '#090B0F', accent: '#22D3EE', emissive: '#06B6D4', metalness: 0.82, roughness: 0.22 },
  cyber_cyan: { id: 'cyber_cyan', name: 'Cyber Neon', rarity: 'mythic', primary: '#0E7490', secondary: '#0F172A', accent: '#67E8F9', emissive: '#22D3EE', metalness: 0.78, roughness: 0.18 },
  plasma_violet: { id: 'plasma_violet', name: 'Plasma Pulse', rarity: 'mythic', primary: '#6D28D9', secondary: '#130D26', accent: '#D8B4FE', emissive: '#C084FC', metalness: 0.80, roughness: 0.18 },
  gold_arx: { id: 'gold_arx', name: 'Gold Sovereign', rarity: 'legendary', primary: '#D4AF37', secondary: '#1C1917', accent: '#FEF08A', emissive: '#FACC15', metalness: 0.94, roughness: 0.16 },
  obsidian_gold: { id: 'obsidian_gold', name: 'Obsidian Apex', rarity: 'legendary', primary: '#111827', secondary: '#090D16', accent: '#FACC15', emissive: '#F59E0B', metalness: 0.92, roughness: 0.15 },
};

export const TRACER_COLORS = {
  cyan: { id: 'cyan', name: 'Laser Cyan', color: '#38BDF8', rarity: 'common' },
  amber: { id: 'amber', name: 'Solar Gold', color: '#FACC15', rarity: 'rare' },
  crimson: { id: 'crimson', name: 'Crimson Beam', color: '#F43F5E', rarity: 'epic' },
  emerald: { id: 'emerald', name: 'Venom Green', color: '#34D399', rarity: 'rare' },
  violet: { id: 'violet', name: 'Hyper Violet', color: '#C084FC', rarity: 'mythic' },
  white_hot: { id: 'white_hot', name: 'Supernova White', color: '#F8FAFC', rarity: 'legendary' },
};

export const TAG_CARDS = {
  sunset_squadron: {
    id: 'sunset_squadron',
    name: 'Sunset Squadron',
    rarity: 'rare',
    gradient: 'linear-gradient(180deg, #B45309 0%, #D97706 45%, #F59E0B 82%, #1C1917 83%)',
    accent: '#22D3EE',
    motif: 'jets',
  },
  cobalt_grid: {
    id: 'cobalt_grid',
    name: 'Cobalt Vector',
    rarity: 'common',
    gradient: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 55%, #2563EB 100%)',
    accent: '#60A5FA',
    motif: 'grid',
  },
  warden_eye: {
    id: 'warden_eye',
    name: 'Warden Protocol',
    rarity: 'epic',
    gradient: 'linear-gradient(135deg, #18181B 0%, #450A0A 55%, #DC2626 100%)',
    accent: '#F87171',
    motif: 'eye',
  },
  neon_pulse: {
    id: 'neon_pulse',
    name: 'Neon Overdrive',
    rarity: 'mythic',
    gradient: 'linear-gradient(135deg, #083344 0%, #0E7490 50%, #7C3AED 100%)',
    accent: '#22D3EE',
    motif: 'waves',
  },
  gold_sovereign: {
    id: 'gold_sovereign',
    name: 'Gold Sovereign',
    rarity: 'legendary',
    gradient: 'linear-gradient(135deg, #1C1917 0%, #854D0E 48%, #EAB308 100%)',
    accent: '#FEF08A',
    motif: 'sunburst',
  },
  apex_storm: {
    id: 'apex_storm',
    name: 'Apex Storm',
    rarity: 'legendary',
    gradient: 'linear-gradient(135deg, #0F172A 0%, #312E81 45%, #06B6D4 100%)',
    accent: '#FACC15',
    motif: 'lightning',
  },
};

export const TACTICAL_GADGETS = {
  grenade: {
    id: 'grenade',
    name: 'Frag Grenade',
    short: 'GRENADE',
    count: 2,
    cooldownMs: 1800,
    damage: 115,
    blastRadius: 3.6,
    desc: 'Lands after a short delay and tags opponents.',
  },
  flashbang: {
    id: 'flashbang',
    name: 'Flashbang',
    short: 'FLASH',
    count: 2,
    cooldownMs: 2500,
    damage: 0,
    blastRadius: 4.5,
    desc: 'Whites out one opponent’s screen for 2.4 seconds.',
    delayMs: 950,
  },
  nova: {
    id: 'nova',
    name: 'Nova Bomb',
    short: 'NOVA',
    count: 1,
    cooldownMs: 3000,
    damage: 145,
    delayMs: 950,
    blastRadius: 4.4,
    desc: 'Deals 145 damage to one opponent. A shield can block it.',
  },
  cooldown: {
    id: 'cooldown',
    name: 'Cooldown Device',
    short: 'COOLDOWN',
    count: 2,
    cooldownMs: 4000,
    damage: 0,
    blastRadius: 0,
    desc: 'Instantly reloads your weapon, boosts fire rate 35% for 5s, and restores +35 HP.',
  },
};

export const RARITIES = {
  common: { id: 'common', label: 'COMMON', color: '#94A3B8', bg: '#475569', rayA: '#64748B', rayB: '#334155', odds: 40 },
  rare: { id: 'rare', label: 'RARE', color: '#3B82F6', bg: '#1D4ED8', rayA: '#2563EB', rayB: '#1E3A8A', odds: 30 },
  epic: { id: 'epic', label: 'EPIC', color: '#A855F7', bg: '#7E22CE', rayA: '#9333EA', rayB: '#4C1D95', odds: 17 },
  mythic: { id: 'mythic', label: 'MYTHIC', color: '#F97316', bg: '#C2410C', rayA: '#EA580C', rayB: '#7C2D12', odds: 9 },
  legendary: { id: 'legendary', label: 'LEGENDARY', color: '#FACC15', bg: '#A16207', rayA: '#D4B44C', rayB: '#8C7A42', odds: 4 },
};

export const RARITY_ORDER = ['common', 'rare', 'epic', 'mythic', 'legendary'];

export function rollSupplyDropRarity(guaranteedMinRarity = null) {
  const minIdx = guaranteedMinRarity ? RARITY_ORDER.indexOf(guaranteedMinRarity) : 0;
  let r = Math.random() * 100;
  let picked = 'common';
  for (const key of RARITY_ORDER) {
    r -= RARITIES[key].odds;
    if (r <= 0) {
      picked = key;
      break;
    }
  }
  const pickedIdx = RARITY_ORDER.indexOf(picked);
  return RARITY_ORDER[Math.max(minIdx, pickedIdx)];
}

export function getRankInfo(rating) {
  if (rating >= 2300) return { name: 'APEX', color: '#FACC15', nextAt: 3000 };
  if (rating >= 1950) return { name: 'DIAMOND', color: '#38BDF8', nextAt: 2300 };
  if (rating >= 1650) return { name: 'PLATINUM', color: '#E2E8F0', nextAt: 1950 };
  if (rating >= 1350) return { name: 'GOLD', color: '#F59E0B', nextAt: 1650 };
  if (rating >= 1050) return { name: 'SILVER', color: '#94A3B8', nextAt: 1350 };
  return { name: 'BRONZE', color: '#D97706', nextAt: 1050 };
}

export const INITIAL_PROFILE = {
  id: 'player_' + Math.random().toString(36).slice(2, 9),
  callsign: 'NOVA',
  level: 1,
  xp: 0,
  rating: 1000,
  lbucks: 2000, // Generous starter bonus
  supplyDrops: ['rare', 'legendary'], // 2 free Supply Drops ready to open!
  equippedWeapon: 'flux',
  equippedGadget: 'grenade',
  equippedTagCard: 'sunset_squadron',
  equippedTracer: 'cyan',
  unlockedWeapons: ['onyx', 'flux'],
  unlockedFinishes: ['standard', 'desert', 'ion'],
  unlockedTagCards: ['sunset_squadron', 'cobalt_grid'],
  unlockedTracers: ['cyan'],
  weaponFinishes: {
    flux: 'ion',
    onyx: 'standard',
    smg: 'desert',
    shotgun: 'standard',
    arx: 'standard',
    rpg90: 'standard',
  },
  weaponUpgrades: {
    onyx: { muzzle: 0, barrel: 0, scope: 0, trigger: 0, magWell: 0, grip: 0 },
    smg: { muzzle: 0, barrel: 0, scope: 0, trigger: 0, magWell: 0, grip: 0 },
    shotgun: { muzzle: 0, barrel: 0, scope: 0, trigger: 0, magWell: 0, grip: 0 },
    arx: { muzzle: 1, barrel: 1, scope: 1, trigger: 1, magWell: 1, grip: 1 },
    rpg90: { muzzle: 0, barrel: 0, scope: 0, trigger: 0, magWell: 0, grip: 0 },
  },
  shirtColor: { h: 215, s: 0.65, v: 0.65, hex: '#3B82F6', calibrated: false },
  stats: {
    kills: 0,
    deaths: 0,
    wins: 0,
    matches: 0,
    bestWave: 1,
    bossesDefeated: 0,
  },
  settings: {
    scene:'dawn', reducedMotion:false, reduceFlash:false, volume:.82,
    graphics: 'high', // 'high' | 'battery'
    haptics: true,
    sound: true,
    sensitivity: 1.0,
    visionDebug: false,
    unlockAll: false,
    serverUrl: 'ws://127.0.0.1:8080',
  },
};
