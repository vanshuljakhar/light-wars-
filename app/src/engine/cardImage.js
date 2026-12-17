import {WEAPON_LIST,FINISHES} from '../data/gameData.js';

// Pre-render these once at build time instead of synchronous GPU readbacks on joins.
export function cardImage(id,finish){
  const model=WEAPON_LIST.includes(id)?id:'onyx';
  const skin=Object.prototype.hasOwnProperty.call(FINISHES,finish)?finish:'standard';
  return '/cards/'+model+'-'+skin+'.webp';
}
