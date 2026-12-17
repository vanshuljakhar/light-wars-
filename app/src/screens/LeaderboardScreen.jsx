import React,{useEffect,useState,useRef} from 'react';
import {RefreshCw,Trophy,History} from 'lucide-react';
import {getRankInfo,WEAPONS} from '../data/gameData';
import {Header,Tabs} from '../components/Shell';
import {mpClient} from '../engine/MultiplayerClient';

export default function LeaderboardScreen({profile:p,serverUrl,onBack,onClear}){
  const [remote,setRemote]=useState([]);
  const [status,setStatus]=useState('Loading');
  const [tab,choose]=useState('rank');
  const request=useRef(0);
  const local=window.LightWarsNative && serverUrl==='ws://127.0.0.1:8080';
  async function load(){
    const id=++request.current;
    setStatus('Loading');
    const list=local?null:await mpClient.fetchLeaderboard(serverUrl);
    if(request.current!==id)return;
    setRemote(list||[]);setStatus(local?'This phone':list?'Server rankings':'Offline · Local results');
  }
  useEffect(()=>{load();return ()=>{request.current++}},[serverUrl]);
  const me={...p.stats,id:p.id,callsign:p.callsign,rating:p.rating};
  const rows=[...remote.filter(r=>r.id!==p.id),me].sort((a,b)=>b.rating-a.rating||b.kills-a.kills);
  const rank=getRankInfo(p.rating);
  const stats=p.stats;
  return <main className="lw-screen subpage">
    <Header title="LEADERBOARD" onBack={onBack}>
      <Tabs items={[[ 'rank','Rankings'],['recent','History'],['friends','Players']]} active={tab} onChange={choose}/>
    </Header>
    <section className="records">
      <div className="career glass">
        <Trophy color={rank.color} size="8vh"/>
        <strong className="pageTitle">{rank.name}</strong>
        <span className="micro">{p.rating.toLocaleString()} RATING</span>
        <div>{['Matches','Wins','Tags','Win rate'].map((name,i)=><p key={name}>{name}<b>{[stats.matches,stats.wins,stats.kills,Math.round(100*stats.wins/Math.max(1,stats.matches))+'%'][i]}</b></p>)}</div>
      </div>
      {tab==='friends'?<div className="glass tablePane">
        <header><b className="micro">Team matches · This device</b>
        {!!p.squadMemory?.length&&<button onClick={()=>{if(window.confirm('Forget all teammates and opponents and reset your play ID?'))onClear()}}>FORGET ALL</button>}</header>
        {p.squadMemory?.length?<div className="lw-scroll">
          <div className="recordRow peopleRow micro"><span>Player</span><span>With</span><span>Against</span><span>Last side</span></div>
          {p.squadMemory.map(r=><div key={r.id} className="recordRow peopleRow"><b>{r.name}</b><span>{r.together}</span><span>{r.against}</span><span style={{color:r.ally?'#8be7ff':'#ff9b87'}}>{r.ally?'ALLY':'RIVAL'}</span></div>)}
        </div>:<div className="emptyRecord">Finish a Teams match to remember players.</div>}
      </div>:tab==='rank'?<div className="glass tablePane">
        <header><b className="micro">{status}</b>
          {!local&&<button className="horizontal" disabled={status==='Loading'} onClick={load}><RefreshCw size={14}/>Refresh</button>}
        </header>
        <div className="lw-scroll">
          <div className="recordRow micro"><span>#</span><span>Player</span><span>Rating</span><span>Tags</span><span>Wins</span></div>
          {rows.map((r,i)=><div className={'recordRow '+(r.id===p.id?'mine':'')} key={r.id}>
            <span>{i+1}</span><b>{r.callsign}{r.id===p.id?' · YOU':''}</b><span>{r.rating}</span><span>{r.kills}</span><span>{r.wins}</span>
          </div>)}
        </div>
      </div>:<div className="glass tablePane">
        <header className="micro">Last 20 matches · This device</header>
        {p.history?.length?<div className="lw-scroll">{p.history.map((r,i)=>
          <div className="recordRow logEntry" key={i}>
            <span style={{color:r.won?'#80efcb':'#c6d1df'}}>{r.draw?'DRAW':r.won?'WIN':r.mode==='teams'?'LOSS':'#'+r.place}<small>{r.mode==='teams'?'TEAMS':'FFA'}</small></span>
            <b>{WEAPONS[r.weaponId]?.name}<small>{new Date(r.date).toLocaleDateString()}</small></b>
            <span>{r.kills} / {r.deaths}<small>TAGS / OUTS</small></span>
            <span>+{r.gainedXp} XP</span>
          </div>
        )}</div>:<div className="emptyRecord"><History/>Finish your first match to see it here.</div>}
      </div>}
    </section>
  </main>
}
