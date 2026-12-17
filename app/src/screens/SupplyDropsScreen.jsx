import React,{useEffect,useState,useRef} from 'react';
import { Header,Funds } from '../components/Shell';
import { Package, Sparkles } from 'lucide-react';
import { RARITIES, RARITY_ORDER, FINISHES, TAG_CARDS, TRACER_COLORS } from '../data/gameData';
import SupplyDropCanvas3D from '../components/SupplyDropCanvas3D';
import { SoundEngine } from '../engine/SoundEngine';
import { NativeBridge } from '../engine/NativeBridge';

export default function SupplyDropsScreen({ profile, onConsumeDrop, onBack }) {
  const drops = profile.supplyDrops || [];
  const currentRarity = drops[0] || 'legendary';


  const [stage, setStage] = useState('ready'); // 'ready' | 'opening' | 'revealed'
  const [reward, setReward] = useState(null);
  const [showOdds, setShowOdds] = useState(false);

  const generateReward = (rarity) => {
    const finPool = Object.values(FINISHES).filter(
      (f) => f.rarity === rarity && !(profile.unlockedFinishes || []).includes(f.id)
    );
    const cardPool = Object.values(TAG_CARDS).filter(
      (c) => c.rarity === rarity && !(profile.unlockedTagCards || []).includes(c.id)
    );
    const tracerPool = Object.values(TRACER_COLORS).filter(
      (t) => t.rarity === rarity && !(profile.unlockedTracers || []).includes(t.id)
    );

    const roll = Math.random();
    if (finPool.length > 0 && roll < 0.50) {
      const f = finPool[Math.floor(Math.random() * finPool.length)];
      return { type: 'finish', id: f.id, title: f.name, subtitle: 'WEAPON FINISH', color: f.primary, accent: f.accent, rarity };
    }
    if (cardPool.length > 0 && roll < 0.78) {
      const c = cardPool[Math.floor(Math.random() * cardPool.length)];
      return { type: 'tagCard', id: c.id, title: c.name, subtitle: 'TAG CARD THEME', color: c.accent, rarity };
    }
    if (tracerPool.length > 0 && roll < 0.90) {
      const t = tracerPool[Math.floor(Math.random() * tracerPool.length)];
      return { type: 'tracer', id: t.id, title: t.name, subtitle: 'TRACER COLOR', color: t.color, rarity };
    }
    const lbucksByRarity = { common: 120, rare: 220, epic: 360, mythic: 550, legendary: 900 };
    const amt = lbucksByRarity[rarity] || 200;
    return { type: 'lbucks', amount: amt, title: `+${amt} L-BUCKS`, subtitle: 'CURRENCY JACKPOT', color: '#3B82F6', rarity };
  };

  const busy=useRef(false);
  const timer=useRef();
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  const rarity=reward?.rarity||currentRarity;
  const cfg=RARITIES[rarity];
  const open=()=>{
    if(busy.current||!drops.length)return;
    busy.current=true;
    const value=generateReward(currentRarity);
    // Commit the reward and dequeue together. The reveal is purely cosmetic.
    onConsumeDrop(value);
    setReward(value);
    SoundEngine.supplyDropOpen(); NativeBridge.vibrate('supply_drop');
    if(profile.settings.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches){setStage('revealed');return}
    setStage('opening');
    timer.current=setTimeout(()=>setStage('revealed'),900);
  };
  const next=()=>{
    if(stage==='opening'){clearTimeout(timer.current);setStage('revealed');return}
    if(!drops.length){onBack();return}
    busy.current=false;setStage('ready');setReward(null);
  };
  const empty=!reward&&!drops.length;
  return <main className="lw-screen subpage">
    <Header title="SUPPLY DROPS" onBack={onBack}>
      <Funds profile={profile}/>
      <button className="outline" aria-pressed={showOdds} onClick={()=>setShowOdds(v=>!v)}>{showOdds?'CLOSE':'DROP ODDS'}</button>
    </Header>
    <section className="drops" style={{'--rarity':cfg.color}}>
      <div className="pedestal">
        {empty?<Package size="23vh"/>:<SupplyDropCanvas3D rarity={rarity} stage={stage} settings={profile.settings}/>}
      </div>
      <div className="glass dropDetails">
        {showOdds?<div className="odds">
          <strong className="pageTitle">RARITY ODDS</strong>
          {RARITY_ORDER.map(k=><div key={k}><span>{RARITIES[k].label}</span><i><b style={{background:RARITIES[k].color,width:RARITIES[k].odds*2.5+'%'}}/></i>{RARITIES[k].odds}%</div>)}
          <p>Wins guarantee Rare or higher. Other completed matches have a 55% chance of a drop.</p>
        </div>:empty?<><span className="micro">COLLECTION</span><strong className="pageTitle">ALL OPENED</strong><p>Complete matches to earn more. Every win guarantees a drop.</p>
          <button className="primary" onClick={onBack}>BACK TO HOME</button></>:<>
          <div className="micro horizontal"><Package size={17}/> {drops.length} IN QUEUE</div>
          <div className="rewardTitle" aria-live="polite">
            <small className="micro" style={{color:cfg.color}}>{stage==='revealed'?reward.subtitle:cfg.label}</small>
            <strong>{stage==='revealed'?reward.title:'SUPPLY DROP'}</strong>
          </div>
          {stage==='revealed'?<p className="horizontal"><Sparkles size={18}/> {reward.type==='lbucks'?'Added to your balance.':reward.type==='finish'?'Available in Gunsmith.':'Available in your Locker.'}</p>:
            <div className="queue">{drops.slice(0,6).map((key,i)=><Package key={i} color={RARITIES[key].color}/>)}{drops.length>6&&'+'+(drops.length-6)}</div>}
          <button className="primary" onClick={stage==='ready'?open:next}>{stage==='ready'?'OPEN DROP':stage==='opening'?'SKIP':drops.length?'NEXT DROP':'DONE'}</button>
        </>}
      </div>
    </section>
  </main>
}
