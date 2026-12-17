import React,{useEffect,useState} from 'react';
import {Timer} from 'lucide-react';

// Keep one small clock for all opponents. Only a server respawn removes a timer.
export default function Knockouts({rows}){
  const [now,setNow]=useState(()=>performance.now());
  useEffect(()=>{
    if(!rows.length)return;
    setNow(performance.now());
    const id=setInterval(()=>setNow(performance.now()),200);
    return ()=>clearInterval(id);
  },[rows]);
  if(!rows.length)return null;
  return <aside className={rows.length>6?"knockouts dense":"knockouts"} aria-label="Knocked out opponents">
    <header><Timer/> OPPONENTS OUT</header>
    {rows.map(r=><div key={r.id}><b>{r.callsign}</b><span>{r.until>now?Math.ceil((r.until-now)/1000)+'s':'…'}</span></div>)}
  </aside>;
}
