import React from 'react';
import { Home, Package, Trophy } from 'lucide-react';
import { SoundEngine } from '../engine/SoundEngine';

export default function PodiumScreen({result,localPlayerId,onContinue,onPlayAgain}) {
  const {mode,standings,teamScores,supplyDropEarned,earnedLbucks}=result;
  const teams=mode==='teams';
  const {draw,won}=result;
  const go=action=>()=>{SoundEngine.uiClick();action()};
  return <main className="lw-screen arena recap">
    <section>
      <Trophy size="10vh" color="#ffca65"/>
      <small className="micro">{result.levelUp?"LEVEL UP　·　":""}{teams?'TEAMS':'FREE FOR ALL'}</small>
      <h1 className="lw-display">{draw?'DRAW':won?'VICTORY':'MATCH COMPLETE'}</h1>
      {teams && <strong>BLUE {teamScores.blue}　/　{teamScores.red} RED</strong>}
      <div className="horizontal"><i className="lw-lbucks-coin">L</i> +{earnedLbucks}　·　+{result.gainedXp} XP　·　+{result.ratingDelta} RATING</div>
      {supplyDropEarned && <div className="horizontal"><Package size={18}/> {supplyDropEarned.toUpperCase()} DROP</div>}
    </section>
    <div className="board lw-scroll">
      <div className="micro"><span>#</span><span>PLAYER</span><span>TAGS</span><span>OUTS</span></div>
      {standings.map(p=><div key={p.id} className={p.id===localPlayerId?'mine':''}>
        <span>{p.place}</span><b style={{color:teams?(p.team==='blue'?'#8bcfff':'#ff9187'):'inherit'}}>{p.callsign} {p.id===localPlayerId?' · YOU':''}</b>
        <span>{p.kills}</span><span>{p.deaths}</span>
      </div>)}
    </div>
    <footer className="horizontal">
      <button className="outline" onClick={go(onContinue)}><Home size={17}/> HOME</button>
      <button className="primary startBtn" onClick={go(onPlayAgain)}>BACK TO ROOM</button>
    </footer>
  </main>
}
