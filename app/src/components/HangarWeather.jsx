import React,{useEffect,useRef} from 'react';

// Rain lives behind the showcase and never draws over the camera.
export default function HangarWeather(){
  const ref=useRef(null);
  useEffect(()=>{
    const canvas=ref.current;
    const ctx=canvas.getContext('2d');
    const drops=Array.from({length:124},()=>({
      x:Math.random()*1180,y:Math.random()*381,s:.24+Math.random()*.71
    }));
    let last=0,id;
    function draw(now){
      id=requestAnimationFrame(draw);
      if(now-last<32)return;
      const dt=Math.min(.06,(now-last)*.001);
      last=now;
      ctx.clearRect(0,0,1180,381);
      ctx.strokeStyle='#9ce9ff';
      for(const d of drops){
        d.y+=dt*336*d.s;
        d.x-=dt*64*d.s;
        if(d.y>381){d.x=Math.random()*1250;d.y=-18}
        ctx.globalAlpha=.08+.23*d.s;
        ctx.beginPath();ctx.moveTo(d.x,d.y);ctx.lineTo(d.x+2*d.s,d.y-d.s*11);ctx.stroke();
      }
    }
    id=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(id);
  },[]);
  return <div aria-hidden className="hangarFX"><canvas ref={ref} width="1180" height="381"/></div>;
}
