import {rememberTeam} from './SquadMemory.js';
import { rollSupplyDropRarity } from '../data/gameData.js';

// Keep local totals, history and the match recap based on one result.
export function settleMatch(profile,res,playerId,now=Date.now(),random=Math.random) {
  const me=res.standings.find(s=>s.id===playerId);
  const teams=res.mode==='teams';
  const draw=teams ? !res.winnerTeam : me?.place===1 && res.standings.filter(s=>s.place===1).length>1;
  const won=teams ? !draw && me?.team===res.winnerTeam : !draw && me?.place===1;
  const kills=me?.kills??res.kills??0, deaths=me?.deaths??res.deaths??0;
  const supplyDropEarned=res.supplyDropEarned || (won ? rollSupplyDropRarity('rare') : random()<.55 ? rollSupplyDropRarity() : null);
  const gainedXp=kills*30+(won?160:60);
  const xp=(profile.xp||0)+gainedXp;
  const earnedLbucks=res.earnedLbucks??80;
  const ratingDelta=won?45+kills*6:kills*4;
  const level=Math.max(profile.level||1,1+Math.floor(xp/350));
  const summary={date:now,mode:res.mode,won,draw,kills,deaths,place:me?.place,count:res.standings.length,
    weaponId:profile.equippedWeapon,earnedLbucks,gainedXp,ratingDelta,supplyDropEarned,levelUp:level>profile.level};
  const stats=profile.stats||{};
  return {
    result:{...res,...summary},
    next:{...profile,squadMemory:rememberTeam(profile,res,me,now),level,xp,rating:(profile.rating||1000)+ratingDelta,
      lbucks:(profile.lbucks||0)+earnedLbucks,
      history:[summary,...(profile.history||[])].slice(0,20),
      supplyDrops:supplyDropEarned?[...(profile.supplyDrops||[]),supplyDropEarned]:profile.supplyDrops,
      stats:{...stats,kills:(stats.kills||0)+kills,deaths:(stats.deaths||0)+deaths,
        matches:(stats.matches||0)+1,wins:(stats.wins||0)+Number(won)}}
  };
}
