import React,{useState} from 'react';
import {Check,Lock,Flame,Sun,Zap,Pencil,Orbit} from 'lucide-react';
import {TAG_CARDS,TACTICAL_GADGETS,TRACER_COLORS,getRankInfo} from '../data/gameData';
import {Header,Tabs} from '../components/Shell';
import TagCardBanner,{cardStyle} from '../components/TagCardBanner';
import {SoundEngine} from '../engine/SoundEngine';
export default function LockerScreen({profile:p,onUpdateCallsign,onSelectTagCard,onSelectGadget,onSelectTracer,onBack}){
  const [name,setName]=useState(p.callsign);
  const [tab,setTab]=useState('card');
  const [preview,look]=useState(null);
  const rank=getRankInfo(p.rating);
  const [catalog,owned,equipped,select]={
    card:[TAG_CARDS,p.unlockedTagCards,p.equippedTagCard,onSelectTagCard],
    gadget:[TACTICAL_GADGETS,null,p.equippedGadget,onSelectGadget],
    tracer:[TRACER_COLORS,p.unlockedTracers,p.equippedTracer,onSelectTracer]
  }[tab];
  const unlocked=id=>!owned||owned.includes(id)||p.settings.unlockAll;
  const focus=preview||equipped;
  const item=catalog[focus];
  const changed=name.trim().toUpperCase()!==p.callsign;
  const save=e=>{
    e.preventDefault();
    if(name.trim().length<2)return;
    const clean=name.trim().toUpperCase().slice(0,14);
    setName(clean);onUpdateCallsign(clean);SoundEngine.upgradeInstall();e.currentTarget.querySelector('input').blur();
  };
  return <main className="lw-screen subpage">
    <Header title="LOCKER" onBack={onBack}>
      <Tabs items={[[ 'card','Tag cards'],['gadget','Gadgets'],['tracer','Tracers']]} active={tab} onChange={id=>{look(null);setTab(id)}}/>
    </Header>
    <section className="locker">
      <aside>
        <form className="nameEdit horizontal" onSubmit={save}><Pencil size={15}/>
          <input aria-label="Callsign" value={name} maxLength={14} onChange={e=>setName(e.target.value.toUpperCase())}/>
          <button disabled={!changed||name.trim().length<2} className="primary">{changed?'SAVE':'SAVED'}</button>
        </form>
        <TagCardBanner compact prefix={'LEVEL '+p.level} callsign={p.callsign} rank={rank.name} tagCardId={tab==='card'?focus:p.equippedTagCard} weaponId={p.equippedWeapon} finishId={p.weaponFinishes[p.equippedWeapon]}/>
        <div className="lockerCaption">
          <span className="micro">{unlocked(focus)?'Equipped':'Locked preview'}</span>
          <strong className="pageTitle">{item.name.toUpperCase()}</strong>
          <p>{tab==='gadget'?item.desc:!unlocked(focus)?'Find this item in supply drops.':tab==='card'?'Shown when you tag another player.':'The color of your shot effects.'}</p>
        </div>
      </aside>
      <div className={'wardrobe '+tab}>
        {Object.values(catalog).map(it=>{
          const Glyph=({grenade:Flame,flashbang:Sun,nova:Orbit,cooldown:Zap})[it.id];
          return <button key={it.id} aria-pressed={focus===it.id}
            style={tab==='card'?cardStyle(it.id):{'--accent':it.color||'#78ddea'}} onClick={()=>{
              SoundEngine.uiClick();look(it.id);if(unlocked(it.id))select(it.id);
            }}>
            {Glyph&&<Glyph/>}{tab==='tracer'&&<i/>}
            <span>{it.name}<small>{it.count?it.count+' PER LIFE':it.rarity}</small></span>
            {it.id===equipped?<Check size={16}/>:!unlocked(it.id)?<Lock size={14}/>:null}
          </button>
        })}
      </div>
    </section>
  </main>
}
