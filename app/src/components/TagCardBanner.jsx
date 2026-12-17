import React from 'react';
import {TAG_CARDS,WEAPONS} from '../data/gameData';
import {cardImage} from '../engine/cardImage';
import {ChevronsUp} from 'lucide-react';

export function cardStyle(id){
  const card=TAG_CARDS[id]||TAG_CARDS.sunset_squadron;
  const photo={jets:'dawn',lightning:'storm',grid:'breakwater'}[card.motif];
  return {'--accent':card.accent,backgroundImage:photo?
    'linear-gradient(95deg,#060c1ed6,#06111c0c),url(/'+photo+'.png)':
    'repeating-linear-gradient(116deg,transparent 0 8%,#ffffff12 8% 9%),'+card.gradient};
}
export default function TagCardBanner({callsign,weaponId,finishId,tagCardId,rank,prefix='Tagged by',compact=false}){
  const image=cardImage(weaponId,finishId);
  return <article style={cardStyle(tagCardId)} className={'playerTag'+(compact?' smallCard':'')}>
    <span className="micro">{prefix}</span>
    <strong>{callsign}</strong>
    <img alt={WEAPONS[weaponId]?.name||''} src={image}/>
    <footer className="horizontal"><ChevronsUp size={17}/>{rank}<span>{WEAPONS[weaponId]?.name}</span></footer>
  </article>
}
