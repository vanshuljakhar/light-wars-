// Preserve the 4 Hz movement budget. Send a slower heartbeat while still.
export function headingPublisher(send){
  let last=-Infinity, value;
  return (now,angle)=>{
    if(!Number.isFinite(angle)||now-last<250)return;
    const compass=Math.round(angle*10)/10;
    if(now-last<750 && Math.abs((compass-value+540)%360-180)<.5)return;
    if(send({type:'telemetry',compass})!==false){
      last=now;
      value=compass;
    }
  };
}
