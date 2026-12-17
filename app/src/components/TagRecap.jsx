import React,{useState} from 'react';
import {ChevronsUp,RotateCcw,Crosshair} from 'lucide-react';
import {cardStyle} from './TagCardBanner';
import {cardImage} from '../engine/cardImage';
import {WEAPONS,TACTICAL_GADGETS} from '../data/gameData';
export default function TagRecap({killer,clock,tags,outs,until}){
  const source=TACTICAL_GADGETS[killer.method]?.name||WEAPONS[killer.weaponId]?.name||'Tag';
  const [duration]=useState(()=>Math.max(0,until-performance.now()));
  return <section className="tagRecap" aria-label="Tag recap">
    <header><b><i/> TAGGED</b><span>{clock}　·　MATCH LIVE</span></header>
    <div className="recapStripe" style={cardStyle(killer.tagCardId)}>
      <div><small><Crosshair/> TAGGED BY</small>
        <strong style={{fontSize:'min(14vh,'+Math.min(8,64/Math.max(1,killer.callsign.length))+'vw)'}}>{killer.callsign}</strong>
        <span><ChevronsUp/>{killer.rank}</span></div>
      <img src={cardImage(killer.weaponId,killer.finishId)} alt=""/>
      <b>{source}{killer.damage?'　/　'+killer.damage+' HP':''}</b>
    </div>
    <footer><div><small>YOUR SCORE</small><strong>{tags} {tags===1?'TAG':'TAGS'}　·　{outs} {outs===1?'OUT':'OUTS'}</strong></div>
      <div className="respawn"><RotateCcw/><span>RESPAWN IN</span><b>{killer.respawnSec}s</b></div></footer>
    <div className="returnTrack"><i style={{animationDelay:(duration-4000)+'ms'}}/></div>
  </section>
}
