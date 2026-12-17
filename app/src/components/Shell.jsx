import React from 'react';
import { ChevronLeft, Check } from 'lucide-react';
import { SoundEngine } from '../engine/SoundEngine';

export const scenes=[['dawn','Horizon'],['storm','Ion Storm'],['breakwater','Breakwater']];
export function Header({title,onBack,children}) {
  return <header className="pagehead">
    <button className="iconBtn" aria-label="Back" onClick={()=>{SoundEngine.uiClick();onBack()}}><ChevronLeft/></button>
    <strong className="pageTitle">{title}</strong>
    <div className="toolbar horizontal">{children}</div>
  </header>
}
export function Tabs({items,active,onChange}) {
  return <nav className="tabs">{items.map(([id,text])=>
    <button key={id} aria-pressed={id===active} onClick={()=>{SoundEngine.uiClick();onChange(id)}}>{text}</button>)}</nav>
}
export function ScenePicker({value,onChange}){
  return <div className="scenes">{scenes.map(([id,label])=>
    <button key={id} style={{backgroundImage:'linear-gradient(transparent,#050810d9),url(/'+id+'.png)'}} aria-pressed={id===value}
      onClick={()=>{SoundEngine.uiClick();onChange(id)}}>
      {id===value&&<Check size={15}/>} {label}
    </button>)}</div>
}
export function Funds({profile}) {
  return <span className="funds"><i className="lw-lbucks-coin">L</i>{profile.lbucks.toLocaleString()}</span>
}
