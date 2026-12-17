import * as T from 'three';
import { FINISHES, WEAPONS } from '../data/gameData.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { surface, stencil, stormEnamel } from './PropSurfaces.js';

// Stylized game props. Polygons are drawn in a local side elevation and mirrored
// across X. Coordinates here are art units, scaled once for the camera rig.
export function buildWeaponMesh(id, finishId='standard', upgrades={}) {
  const f=FINISHES[finishId] || FINISHES.standard;
  const std=f===FINISHES.standard;
  const palette={onyx:0x686e70, arx:0x414540, smg:0x554e43, shotgun:0x373c40,
    flux:0x947959, prism:0x636b62, rpg90:0x656954};
  const storm=finishId==='ion';
  const coat=storm?stormEnamel():surface(std?palette[id]:f.primary, f.metalness,.1+f.roughness*.77);
  const black=surface(std?0x24262a:f.secondary,.45,.51,.73);
  const rubber=surface(0x171919,.08,.83,.24);
  const nick=surface(0x777b7b,.86,.31);
  const grey=surface(0x43464a,.7,.36);
  const voids=surface(0x080909,.05,.94,0);
  const trim=surface(std?0xbd8443:f.accent,.64,.39);
  const surfaceRed=surface(0x8e251b,.23,.53);
  const fill=surface(std?(id==='onyx'?0x59382b:0x323334):f.secondary,.14,.62,.46);
  const light=new T.MeshBasicMaterial({toneMapped:false,color:std?0xff6437:f.emissive});
  const group=new T.Group();
  group.name='weapon_'+id;
  const batches=new Map();
  const half=Math.PI/2;
  const {muzzle=0,barrel=0,magWell=0,grip=0,trigger=0,scope=0}=upgrades;
  function add(geo,mat,x,y,z,rx=0,ry=0,rz=0,wear=false) {
    if(geo.index) geo=geo.toNonIndexed();
    const normals=geo.attributes.normal;
    const edge=new Float32Array(normals.count);
    if(wear) for(let i=0;i<edge.length;i++){
      const a=Math.max(Math.abs(normals.getX(i)),Math.abs(normals.getY(i)),Math.abs(normals.getZ(i)));
      edge[i]=Math.min(1,(1-a)*4)*.57;
    }
    geo.setAttribute('bevel',new T.BufferAttribute(edge,1));
    geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)));
    geo.translate(x,y,z).scale(.01,.01,.01);
    if(!batches.has(mat)) batches.set(mat,[]);
    batches.get(mat).push(geo);
  }
  function box(mat,x,y,z,w,h,d,r=0,a=0) {
    add(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),mat,x,y,z,a,0,0,!!r);
  }
  function profile(mat,w,path,b=.32,x=0) {
    const shape=new T.Shape(path.map(([z,y])=>new T.Vector2(z,y)));
    const g=new T.ExtrudeGeometry(shape,{depth:w-2*b,bevelSize:b,bevelThickness:b,
      bevelSegments:1,steps:1,bevelEnabled:b>0});
    g.translate(0,0,b-w/2).rotateY(-half);
    add(g,mat,x,0,0,0,0,0,true);
  }
  const tube=(mat,r,y,z,d,n=24,x=0)=>add(new T.CylinderGeometry(r,r,d,n),mat,x,y,z,half);
  const sides=fn=>{fn(-1);fn(1)};
  function rivet(x,y,z,r=.65) {
    sides(s=>{
      add(new T.CylinderGeometry(r,r,.28,14),voids,s*x,y,z,0,0,half);
      add(new T.CylinderGeometry(r*.79,r*.79,.34,12),grey,s*(x+.07),y,z,0,0,half);
      add(new T.CylinderGeometry(r*.43,r*.43,.08,6),voids,s*(x+.25),y,z,0,0,half);
    });
  }
  const decal=stencil(WEAPONS[id].name);
  function mark(x,y,z,w) {
    if(!decal)return;
    sides(s=>add(new T.PlaneGeometry(w,w/4),decal,s*x,y,z,0,s*half));
  }
  function ribs(mat,z0,z1,y,w) {
    box(black,0,y-.46,(z0+z1)/2,w-.65,.94,z1-z0,.17);
    for(let z=z0+.73;z<z1;z+=1.95)box(mat,0,y+.17,z,w,.8,1.17,.16);
  }
  function handle(z,len) {
    const path=[[z-5,-4],[z+4,-4],[z+4,-9],[z+8,-len+2],[z+8,-len],[z-1,-len],
      [z-2,-len+3],[z-4,-14],[z-6,-10]];
    profile(black,7.8,path,.62);
    sides(s=>{
      profile(fill,.85,[[z-3,-8],[z+2.7,-9],[z+6.5,-len+1.3],[z-.3,-len+1.4],[z-2.4,-14]],.18,s*3.97);
      for(let i=0;i<8+grip;i++)box(rubber,s*4.45,-12-i*1.14,z+.68+i*.4,.26,.46,5.6,.1,-.13);
    });
    rivet(4.42,-10.1,z,.67);
    box(rubber,0,-len,z+3.5,8.5,1.8+grip*.45,10,.49);
    profile(black,2.5,[[z-18,-4],[z-17,-10],[z-15,-12],[z-4,-12],[z-4,-11],
      [z-14,-11],[z-16,-9],[z-17,-4]],.19);
    profile(trigger?trim:grey,1.4,[[z-10,-4],[z-10,-7],[z-12,-9.5],[z-10.3,-9],[z-8.6,-7],[z-8.6,-4]],.14);
  }
  function lower(z,len,tilt) {
    const h=len+magWell*2;
    const path=[[z-5,-6],[z+5,-6],[z+4,-h*.54],[z+4+tilt,-h],[z-6+tilt,-h+1],[z-6,-h*.54]];
    profile(black,6.3,path,.43);
    sides(s=>{
      for(let i=-1;i<=1;i++) {
        const k=z+i*2.36;
        profile(rubber,.42,[[k-.7,-11],[k+.68,-11],[k+.5+tilt,-h+2],[k-1.1+tilt,-h+2]],.09,s*3.22);
      }
    });
    box(rubber,0,-h+.4,z-1+tilt,7.4,2.25,11.8,.46,-.09);
    box(grey,0,-h+1.2,z-1+tilt,7.55,.38,11.5,.08,-.09);
  }
  function tail(end,short) {
    tube(black,3.6,2,(22+end)/2,end-22,16);
    if(short) {
      box(black,0,-3.2,(end+21)/2,3.3,2,end-20,.41,-.095);
      profile(black,6,[[end-9,5],[end,5],[end,-11],[end-3,-10],[end-6,0],[end-9,1]]);
    } else {
      profile(fill,8.6,[[end-24,4],[end-19,6],[end-2,6],[end,3],[end,-12],
        [end-4,-11],[end-19,-3],[end-24,-2]],.73);
      sides(s=>profile(rubber,.69,[[end-17,1],[end-3,1],[end-3,-7]],.21,4.39*s));
      box(black,0,5.6,end-11,9.5,2.4,21,.84);
      rivet(4.54,2.6,end-4);
    }
    box(rubber,0,-3,end+.8,8.7,18.8,2.6,.79);
    for(let i=0;i<10;i++)box(black,0,4.5-i*1.65,end+2.1,7.4,.67,.49,.1);
  }
  function shell(rear,front,top) {
    profile(coat,9.8,[[front,top-1],[front+3,top],[rear-3,top],[rear,top-3],[rear,-2.5],
      [rear-4,-5.8],[3,-5.8],[-1,-9],[front+4,-8],[front,-4]],.65);
    sides(s=>{
      profile(black,1,[[front+1,top-1.5],[rear-3,top-1.5],[rear-4,top-2.9],[front+2,top-2.9]],.14,s*4.94);
      profile(grey,.79,[[front+1,-2],[rear-3,-2],[rear-6,-4.9],[1,-5],[-2,-7.5],[front+2,-7]],.14,s*4.94);
      box(voids,s*5.02,2,9,.6,3.55,12,.29);
      box(grey,s*5.36,2.1,10,.25,2.73,9,.12);
      box(black,s*5.88,2.1,14,1.15,1.84,2.3,.26);
      for(let i=0;i<4;i++)box(black,s*5.05,1.6,rear-2-i*1.04,.41,4,.49,.1,-.23);
    });
    for(const z of [front+2,2,rear-3])rivet(5.29,-3.44,z,.69);
    mark(5.04,1.58,(front+2)*.5,Math.min(13,-front-1));
    profile(black,10.25,[[rear-1.7,top-.2],[rear+1,top-2.6],[rear+1,-2],[rear-1.7,-4]],.29);
    box(black,0,1.5,rear+1.1,7.7,6.2,1.07,.47);
    box(grey,0,1.6,rear+1.7,5.9,3.9,.42,.19);
    box(voids,0,1.6,rear+1.95,4.7,2.55,.13);
    for(const x of [-3.5,3.5])tube(nick,.48,3.6,rear+1.64,.32,10,x);
  }
  function fore(front,back,w,material,high=6.7) {
    profile(material,w,[[front,high-1.6],[front+2,high],[back,high],[back,-4.5],
      [front+3,-4.5],[front,-2]],.84);
    const n=Math.floor((back-front-3)/4.8);
    sides(s=>{
      for(let i=0;i<n;i++){
        const z=front+4+i*4.8;
        for(const y of [high-2.36,-.56]){
          box(grey,s*w/2,y,z,.38,2.14,3.95,.18);
          box(voids,s*(w/2+.16),y,z,.35,1.53,3.57,.17);
          if(storm)box(light,s*(w/2+.35),y-.39,z,.07,.21,2.83,.04);
        }
      }
      box(black,s*(w/2-.22),-2.9,(front+back)/2,.9,.79,back-front-6,.16);
    });
    for(const z of [front+1.6,back-1])rivet(w/2+.04,1.54,z);
    ribs(black,front+1,back,high+.84,4.5);
    box(rubber,0,-4.72,(front+back)/2,w*.72,1.16,back-front-4,.31);
    if(grip)box(fill,0,-7-grip,-26,5.1,5+grip*3,6,1,-.31);
  }
  const depth=barrel*4;
  let nose, top, sight=6;
  if(id==='onyx'){
    top=9.5; nose=-46-depth;
    handle(18,26);
    profile(coat,8.8,[[-11,7],[13,7],[18,9],[22,8],[19,5],[23,2],[22,-7],[14,-8],[8,-5],[-8,-5],[-11,-2]],.62);
    profile(coat,7.1,[[nose,6.8],[nose+2,8],[-9,8],[-9,-3.1],[nose+5,-3.1],[nose,-.6]],.5);
    box(black,0,8.49,(nose-10)/2,5.3,1.25,-nose-9,.28);
    sides(s=>{
      box(grey,s*3.58,2.4,(nose-11)/2,.38,3.94,-nose-14,.17);
      for(let i=0;i<5;i++)box(voids,s*3.65,5.8,nose+3+i*3,.46,1.65,1.7,.22,.27);
    });
    mark(3.89,2.4,-26,12);
    tube(black,6.83,.85,1,17,40);
    tube(grey,6.68,.85,.91,15.2,40);
    for(let i=0;i<9;i++){
      const a=i*Math.PI*2/9;
      add(new T.CylinderGeometry(1.46,1.46,11.5,12),black,5.59*Math.sin(a),.85+5.59*Math.cos(a),-.4,half);
      tube(trim,.93,.85+4.81*Math.cos(a),9.65,.4,16,4.81*Math.sin(a));
    }
    for(const z of [-7,8])tube(nick,6.86,.85,z,.37);
    for(const z of [12,17])rivet(4.46,-1,z,.84);
    for(let i=0;i<6;i++)box(black,0,4.1,13.5+i*1.04,9.15,5,.43,.12,-.28);
    box(black,0,7.66,5,5,2.9,27,.45);
    sight=15;
    box(rubber,0,-26,21,8.3,1+magWell*.64,10,.34);
    if(grip)box(fill,0,-4,-21,6,2+grip,13,.45);
  } else if(id==='rpg90'){
    top=13; nose=-76-depth;
    tube(coat,8.65,2,-8,93+depth,36);
    for(const z of [-48-depth/2,-31,-17,12,27,36]){
      tube(black,9.1,2,z,2.45,36);
      tube(grey,9.27,2,z+.77,.38,36);
    }
    tube(fill,9.05,2,20,12,32);
    add(new T.CylinderGeometry(11,9,9,32),black,0,2,42,half);
    add(new T.CylinderGeometry(8.2,1.6,19,32),fill,0,2,nose+9.5,half);
    tube(trim,7.99,2,nose+18.5,.84);
    tube(black,8,2,nose+21,7+depth,32);
    handle(-1,24);
    box(black,0,11,0,6,3.3,34,.49);
    box(black,0,-9,-26,6,11+grip*3,7,.81);
    box(black,0,-6,16,10,4+magWell,21,.69);
    sides(s=>box(black,s*8.45,2,-3,1.65,6.1,21,.6));
    mark(9.32,2,-3,16);
  } else if(id==='shotgun'){
    nose=-61-depth; top=11;
    shell(23,-14,9);
    handle(13,22);
    profile(fill,10.8,[[20,7],[43,7],[48,4],[47,-12],[39,-10],[20,-4]],.86);
    box(rubber,0,-3,47.8,11,19,3,.8);
    tube(black,3.2,3,nose/2,-nose);
    tube(grey,2.62,-3,nose/2+2,-nose-5);
    fore(nose+11,-14,10.6,black,7);
    for(let i=0;i<9;i++)box(fill,0,-3,-20-2.4*i,11.1,6.1,1.36,.54);
    sides(s=>box(black,s*5.45,-.1,30,1.1,9.7,19,.48));
    for(let i=0;i<4+magWell;i++){
      const z=22+i*3.3;
      add(new T.CylinderGeometry(1.48,1.48,8.2,14),surfaceRed,-6.8,-.4,z);
      add(new T.CylinderGeometry(1.51,1.51,1.6,14),trim,-6.8,4.1,z);
      box(black,-7.9,.36,z,1.1,2.4,3,.18);
    }
    ribs(black,-14,23,10,5);
  } else {
    const compact=id==='smg'||id==='flux';
    const length={arx:71,smg:48,flux:43,prism:78}[id]+depth;
    nose=-length; top=10;
    shell(22,-15,8.2);
    handle(id==='arx'?18:14.4,compact?22:24);
    lower(id==='flux'?-7:-8,id==='smg'?32:id==='prism'?19:25,id==='smg'?-5:-2.7);
    profile(coat,8.4,[[-15,-4],[-1,-4],[-2,-11],[-14,-11]],.36);
    rivet(4.31,-8.5,-11,.51);
    if(id!=='flux')tail(id==='prism'?53:compact?42:48,compact);
    else {
      box(rubber,0,.2,24,9.2,10.6,2.5,1.04);
      box(black,0,.7,25.23,7.55,6.02,.54,.26);
      box(voids,0,.7,25.47,6.6,5,.16,.08);
      for(let i=0;i<3;i++)box(i===1?trim:grey,0,-2.88-i*.67,25.32,5.75,.28,.35,.08);
      for(const x of [-3.77,3.77]) {
        box(light,x,.7,25.32,.18,3.9,.34,.07);
        for(const y of [-3.9,4.22])tube(nick,.26,y,25.34,.21,10,x);
      }
      sides(s=>{
        profile(coat,1.07,[[13,7.85],[19,7.85],[23.66,4.5],[23.66,-3.75],[21.2,-4.3],[19.1,3],[11,3.7]],.23,s*5.2);
        box(light,s*5.84,4.87,16.62,.25,.36,6.8,.08);
        for(let i=0;i<4;i++)box(black,s*5.84,1.11-i*.95,21.77,.24,.4,2.3,.12,-.23);
      });
      rivet(5.61,5.97,19.22,.53);
      box(trim,0,-9.51,-7,9,1.28,13.2,.32);
      for(let i=0;i<5;i++)box(light,0,-12.6-i*1.82,-9,6.72,.46,4.91,.16);
      tube(trim,2.52,3,nose+4.3,1.33);
      tube(light,2.52,3,nose+3.31,.45);
    }
    tube(black,2.35,3,(nose-14)/2,-nose-14);
    fore(nose+(compact?6:13),-15,compact?9.7:10.7,id==='smg'?fill:coat,8.2);
    ribs(grey,-15,19,9.09,4.8);
    if(id==='prism'){
      tube(grey,3.37,3,nose+7,11);
      sides(s=>box(fill,s*5.49,1,-43,1.1,6.4,20,.47));
    }
    if(id==='flux'||id==='prism'){
      for(let i=0;i<3;i++)box(i===0?light:trim,0,1,-20-i*2,11.52,2.55,.89,.13,.3);
    }
  }

  // Cosmetic end bands, beveled rims and dark inset.
  if(id!=='rpg90'||muzzle){
    const r=(id==='shotgun'?3.46:2.85)+muzzle*.42;
    const d=3.6+muzzle*4.7;
    tube(black,r,3,nose-d/2+.9,d);
    tube(grey,r+.16,3,nose+.31,.91);
    tube(nick,r+.05,3,nose-d+1.26,.34);
    tube(voids,r*.8,3,nose-d+.83,.23);
    for(let i=0;i<1+muzzle;i++)tube(rubber,r+.11,3,nose-i*2.2-.66,.48);
    nose-=d;
  }
  const hood=Math.max(scope,['arx','shotgun','prism','rpg90'].includes(id)?1:0);
  if(hood){
    const d=5+hood*2;
    box(black,0,top+1,sight,9.8,2.85,14+hood,.53);
    box(grey,0,top+2.56,sight,9.1,1.26,13,.42);
    const cy=top+6.97;
    const contour=[[-5,-4.5],[-5,2.25],[-3.2,4.76],[3.2,4.76],[5,2.25],[5,-4.5]];
    const frame=new T.Shape(contour.map(([x,y])=>new T.Vector2(x,y)));
    frame.holes.push(new T.Path(contour.map(([x,y])=>new T.Vector2(x*.765,y*.765))));
    const g=new T.ExtrudeGeometry(frame,{depth:d,bevelThickness:.22,bevelSize:.19,bevelSegments:1});
    add(g,black,0,cy,sight-d/2);
    const glass=new T.MeshBasicMaterial({color:0x5c9392,transparent:true,opacity:.17,side:T.DoubleSide,depthWrite:false});
    add(new T.PlaneGeometry(7.55,6.6),glass,0,cy,sight);
    add(new T.RingGeometry(.35,.49,24),light,0,cy,sight+.22);
    sides(s=>{
      for(let i=0;i<3;i++)box(grey,s*5.12,cy-1,sight+1.7-i*1.7,.48,4,.65,.19);
      add(new T.CylinderGeometry(1.33,1.33,1.88,20),black,5.5*s,top+1.64,sight+4,0,0,half);
    });
    box(hood>1?trim:grey,0,cy+5,sight,4.4,.6,3,.17);
  } else {
    box(black,0,top+.14,sight,7.83,1.25,5,.31);
    sides(s=>{
      box(black,2.63*s,top+1.37,sight,2.6,3.15,4,.44);
      tube(light,.44,top+1.83,sight+2.04,.22,12,s*2.49);
    });
    box(black,0,top-.31,nose+9,1.57,6.6,2.86,.27);
    tube(light,.45,top+2.46,nose+10.5,.27,10);
  }
  for(const [mat,geos] of batches){
    const merged=mergeGeometries(geos);
    group.add(new T.Mesh(merged,mat));
    geos.forEach(g=>g.dispose());
  }
  group.userData={weaponId:id,muzzlePoint:new T.Vector3(0,.03,nose*.01),
    adsOffset:new T.Vector3(0,-(top+(hood?6.97:3.48))*.01,.18)};
  return group;
}

export const GUNSMITH_CAMERA_PRESETS = {
  whole: { pos: [0.65, 0.18, 0.92], target: [-0.04, 0.0, 0.0] },
  muzzle: { pos: [0.34, 0.10, -0.45], target: [0.0, 0.03, -0.58] },
  barrel: { pos: [0.44, 0.11, -0.22], target: [0.0, 0.02, -0.35] },
  scope: { pos: [0.32, 0.24, 0.20], target: [0.0, 0.14, -0.02] },
  trigger: { pos: [0.34, -0.02, 0.24], target: [0.0, -0.06, 0.10] },
  magWell: { pos: [0.38, -0.12, 0.16], target: [0.0, -0.12, -0.04] },
  grip: { pos: [0.38, -0.12, -0.10], target: [0.0, -0.10, -0.24] },
};
