// Only the public play ID crosses the room boundary. History stays on this device.
export function newPlayId(){
  const bytes=globalThis.crypto?.getRandomValues(new Uint8Array(12));
  return bytes?Array.from(bytes,x=>x.toString(16).padStart(2,'0')).join(''):'';
}
export const validPlayId=id=>typeof id==='string' && /^[a-f0-9]{24}$/.test(id);

export function rememberTeam(profile,res,me,now){
  const previous=profile.squadMemory||[];
  if(profile.settings?.rememberTeams===false || res.mode!=='teams'||!me)return previous;
  const contacts=new Map(previous.map(p=>[p.id,p]));
  const ids=new Set();
  for(const p of res.room?.players||[]){
    if(p.id===me.id||!validPlayId(p.playId)||p.playId===profile.playId||ids.has(p.playId))continue;
    ids.add(p.playId);
    const old=contacts.get(p.playId);
    const ally=me.team===p.team;
    contacts.set(p.playId,{id:p.playId,name:p.callsign,ally,last:now,
      together:(old?.together||0)+Number(ally),against:(old?.against||0)+Number(!ally)});
  }
  return [...contacts.values()].sort((a,b)=>b.last-a.last).slice(0,60);
}

// Host explicitly applies this suggestion. Keep the host's color and split evenly.
export function familiarSides(room,profile){
  if(room.mode!=='teams'||profile.settings?.rememberTeams===false)return null;
  const host=room.players.find(p=>p.id===room.hostId);
  if(!host)return null;
  const other=host.team==='blue'?'red':'blue';
  const peers=room.players.filter(p=>p!==host).map(p=>{
    const known=profile.squadMemory?.find(c=>c.id===p.playId);
    return {p,known,weight:known?(known.ally?1:-1)*(10+Math.min(8,known.ally?known.together:known.against)):0};
  });
  if(!peers.some(e=>e.known))return null;
  peers.sort((a,b)=>b.weight-a.weight||Number(b.p.team===host.team)-Number(a.p.team===host.team));
  const count=room.players.length;
  const allies=Math.max(Math.floor(count/2)-1,Math.min(Math.ceil(count/2)-1,peers.filter(e=>e.weight>0).length));
  return peers.map(({p},i)=>({id:p.id,team:i<allies?host.team:other}));
}
