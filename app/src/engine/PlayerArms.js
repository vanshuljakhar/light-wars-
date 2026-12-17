import { fabricMaterial } from './PropSurfaces.js';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Camera-space wrists follow separate anchors. Bake all rigid glove details into
// vertex colors so moving the arms does not require dozens of draw calls.
function part(build, fabric=false) {
  const pieces = [];
  function add(geo, color, x,y,z, rx=0, ry=0, rz=0) {
    if (geo.index) geo = geo.toNonIndexed();
    geo.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
    const c = new T.Color(color);
    const rgb = new Float32Array(geo.attributes.position.count*3);
    for (let i=0;i<rgb.length;i+=3) c.toArray(rgb,i);
    geo.setAttribute('color',new T.BufferAttribute(rgb,3));
    pieces.push(geo);
  }
  const round = (w,h,d,c,...pose) =>
    add(new RoundedBoxGeometry(w,h,d,1,Math.min(w,h,d)*.37),c,...pose);
  const oval = (x,y,z,c,...pose) =>
    add(new T.SphereGeometry(1,12,9).scale(x,y,z),c,...pose);
  build(add,round,oval);
  const shape = mergeGeometries(pieces);
  pieces.forEach(p=>p.dispose());
  return new T.Mesh(shape,fabric?fabricMaterial():new T.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.06}));
}

const charcoal=0x20252c, rubber=0x11171d, leather=0x424952, piping=0xc89754;
function sleeve() {
  return part((add,round)=>{
    // +Y goes from elbow (0) to wrist (1). Taper and bunch the fabric.
    const ring=(y,h,a,b,color)=>add(new T.CylinderGeometry(a,b,h,18),color,0,y,0);
    const fabric = new T.CylinderGeometry(.066,.092,.81,36,64,true);
    const pos = fabric.attributes.position;
    const tones = [];
    for (let i=0;i<pos.count;i++) {
      const u=pos.getX(i), v=pos.getY(i), w=pos.getZ(i);
      const a=Math.atan2(w,u), fold=74*v+1.5*Math.sin(3*a+v*17)+.9*Math.cos(a-v*8);
      const crease=Math.pow(.5+.5*Math.sin(fold),4);
      const r=1+.028*Math.cos(a*6+12*v)+.055*Math.sin(.54*fold)-.085*crease;
      pos.setXYZ(i,u*r,v,w*r);
      tones.push(.88-.43*crease+.08*Math.sin(18*a+v*60));
    }
    fabric.computeVertexNormals();
    const cloth=fabric.toNonIndexed();
    add(cloth,0x47525a,0,.39,0);
    const colors=cloth.attributes.color;
    for(let i=0;i<colors.count;i++){
      const shade=tones[fabric.index.getX(i)];
      colors.setXYZ(i,colors.getX(i)*shade,colors.getY(i)*shade,colors.getZ(i)*shade);
    }
    fabric.dispose();
    ring(.86,.20,.054,.071,charcoal);
    ring(.788,.026,.071,.072,piping);
    ring(.846,.083,.069,.07,rubber);
    ring(.95,.054,.054,.059,leather);
    ring(.958,.012,.055,.057,0xa0afbc);
    round(.064,.09,.015,0x616c74,0,.845,.067);
    round(.054,.068,.015,rubber,0,.845,.074);
    for(let i=-1;i<=1;i++)round(.008,.033,.004,0x55f6ff,.014*i,.845,.082,0,0,-.26);
    ring(.734,.034,.074,.075,0x161f27);
    ring(.698,.011,.076,.077,0xe6913e);
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16;
      round(.006,.009,.01,0x987b65,.074*Math.cos(a),.738,.074*Math.sin(a),0,-a,0);
    }
  },true);
}

function glove(side) {
  return part((add,round,oval)=>{
    oval(.052,.068,.077,charcoal,0,0,0,.2);
    oval(.047,.051,.05,charcoal,0,-.027,.054);
    round(.029,.091,.106,leather,side*.035,.006,.002,.12);
    round(.016,.071,.083,rubber,side*.049,.005,.006,.12);
    for(let i=0;i<3;i++) round(.008,.008,.066,leather,side*.057,.023-i*.018,.008,.16);
    for(let i=0;i<8;i++) round(.004,.003,.009,0xb4b1a0,side*.051,.044,.043-i*.012);
    oval(.021,.025,.065,leather,-side*.012,.055,-.002,.38,-side*.23);
    oval(.019,.02,.035,charcoal,-side*.021,.069,-.049,.05,-side*.37);
  });
}

function fingers(side) {
  return part((add,round,oval)=>{
    for(let i=0;i<4;i++){
      const y=.043-i*.029;
      const reach=.053-(i === 3 ? .012 : 0);
      oval(.023,.016,.029,leather,side*.022,y,0);
      round(.037,.027,reach,charcoal,side*.01,y,-.024,0,side*.34);
      round(.059,.026,.028,leather,-side*.029,y,-.046,0,side*.1);
      oval(.018,.013,.022,charcoal,-side*.06,y,-.035);
      round(.016,.021,.031,rubber,side*.032,y,-.011,0,side*.25);
    }
  });
}

const smooth = (a,b,t) => { const x=T.MathUtils.clamp((t-a)/(b-a),0,1); return x*x*(3-2*x); };
const axis=new T.Vector3(0,1,0);
export function createPlayerArms(camera, rig, id) {
  const compact = id === 'onyx';
  const light = id === 'flux' || id === 'smg';
  const rear = {onyx:.21, flux:.135, prism:.135, smg:.16, arx:.19, shotgun:.12, rpg90:-.02}[id];
  const joints = [-1,1].map(side=>{
    const hand = new T.Group();
    const curl = fingers(side);
    curl.position.z=-.04;
    hand.add(glove(side),curl);
    const arm=sleeve();
    const elbow=new T.Vector3(side*(side < 0 ? .29 : .41),-.325,-.14);
    const anchor=side<0 ? new T.Vector3(compact?-.069:-.078, compact?-.086:-.049,
      compact ? .088 : light ? -.215 : -.29) : new T.Vector3(.059,-.108,rear);
    camera.add(arm,hand);
    return {hand,curl,arm,anchor,side,elbow};
  });
  const cell=part((add,round)=>{
    round(.075,.166,.072,rubber,0,0,0);
    round(.081,.035,.078,leather,0,-.07,0);
    for(let i=0;i<3;i++) round(.081,.008,.075,0x51dce7,0,.046-i*.015,0);
    round(.072,.014,.066,piping,0,.084,0);
  });
  joints[0].hand.add(cell);
  cell.position.set(.073,.041,-.044);
  const delta=new T.Vector3(), wrist=new T.Vector3(), target=new T.Vector3();
  return (ads,kick,t) => {
    const lift=smooth(0,.21,t)-smooth(.74,1,t);
    const reach=smooth(.08,.29,t)-smooth(.71,.94,t);
    const swap=smooth(.29,.47,t)-smooth(.49,.66,t);
    const tap=smooth(.52,.66,t)-smooth(.70,.81,t);
    rig.position.x += .035*lift;
    rig.position.y += .034*lift-.026*swap;
    rig.rotation.y = (.12+.042*Number(compact))*(1-ads) + lift*.48;
    rig.rotation.z = -.07*(1-ads) - lift*.72 + tap*.14;
    rig.rotation.x += .15*lift - .1*swap + .06*tap;
    cell.visible=t>.43 && t<.71;
    for(const {hand,curl,arm,anchor,side,elbow} of joints){
      hand.position.copy(anchor).applyQuaternion(rig.quaternion).add(rig.position);
      hand.quaternion.copy(rig.quaternion);
      if(side<0){
        target.set(.023-.147*swap+.062*tap,-.156-.147*swap+.051*tap,-.49+.118*swap);
        hand.position.lerp(target,reach);
        hand.position.y-=.014*kick;
        hand.rotateZ(.32*(1-reach)-.48*reach);
        hand.rotateX(.21+.38*tap);
        hand.rotateY(-.18-.55*swap);
        curl.rotation.y=.82*(smooth(.06,.18,t)-smooth(.29,.44,t)+smooth(.67,.73,t)-smooth(.78,.93,t));
      } else {
        hand.rotateX(.21);
        hand.rotateY(.18);
        curl.rotation.y=-.10*kick;
      }
      wrist.set(0,-.03,.06).applyQuaternion(hand.quaternion).add(hand.position);
      delta.subVectors(wrist,elbow);
      arm.position.copy(elbow);
      arm.scale.y=delta.length();
      arm.quaternion.setFromUnitVectors(axis,delta.normalize());
    }
  };
}
