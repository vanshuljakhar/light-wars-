// Keep HUD and camera at native resolution. Only the transparent 3D layer scales.
export function renderBudget(maximum){
  let scale=maximum,start=null,frames=0;
  const minimum=Math.min(maximum,.8);
  return {
    sample(now,active){
      if(!active || start===null || now-start>3500){
        start=now;frames=0;return;
      }
      frames++;
      const elapsed=now-start;
      if(elapsed<2200)return;
      const fps=1000*frames/elapsed;
      const next=fps<43?Math.max(minimum,scale-.2):fps>56?Math.min(maximum,scale+.1):scale;
      start=now;frames=0;
      if(Math.abs(next-scale)<.001)return;
      scale=next;return scale;
    }
  };
}
