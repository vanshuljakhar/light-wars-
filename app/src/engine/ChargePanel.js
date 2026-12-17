import * as T from 'three';

// Small illuminated game-state display on the back of the Flux prop.
// Redraw only when a digit changes, never per frame.
export function addChargePanel(model, capacity) {
  if(model.userData.weaponId!=='flux') return {update(){},dispose(){}};
  const canvas=document.createElement('canvas');
  canvas.width=192;canvas.height=144;
  const ctx=canvas.getContext('2d');
  const tex=new T.CanvasTexture(canvas);
  tex.colorSpace=T.SRGBColorSpace;
  const panel=new T.Mesh(new T.PlaneGeometry(.064,.048),new T.MeshBasicMaterial({map:tex,toneMapped:false}));
  panel.position.set(0,.007,.256);
  model.add(panel);
  let previous;
  function update(ammo,loading) {
    const value=loading?'••':String(ammo).padStart(2,'0');
    if(previous===value)return;
    previous=value;
    const ink=loading?'#ffbd48':ammo<=capacity*.2?'#ff6937':'#55faff';
    ctx.fillStyle='#03141b';ctx.fillRect(0,0,192,144);
    ctx.fillStyle=ink;
    ctx.shadowBlur=12;ctx.shadowColor=ink;
    ctx.font='bold 100px monospace';ctx.textAlign='center';ctx.fillText(value,96,99);
    ctx.globalAlpha=.23;ctx.fillRect(17,115,158,12);
    ctx.globalAlpha=1;ctx.fillRect(17,115,158*ammo/capacity,12);
    ctx.shadowBlur=0;
    for(let y=0;y<144;y+=4){ctx.fillStyle='rgba(0,0,0,.1)';ctx.fillRect(0,y,192,1)}
    tex.needsUpdate=true;
  }
  update(capacity,false);
  return {update,dispose(){tex.dispose()}};
}
