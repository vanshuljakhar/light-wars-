import * as T from 'three';

// Flash, afterglow, sparks, shock rings and trails share a single buffer.
// The GPU integrates motion in world space while the player turns.
export function createEffects(scene, high, tracerColor) {
  const capacity=high?240:80;
  const quad=new T.PlaneGeometry(2,2);
  const g=new T.InstancedBufferGeometry();
  g.setIndex(quad.index);
  g.setAttribute('position',quad.attributes.position);
  g.instanceCount=capacity;
  const buffer=new T.InstancedInterleavedBuffer(new Float32Array(capacity*13),13);
  buffer.setUsage(T.DynamicDrawUsage);
  for(const [id,dim,start] of [['origin',3,0],['velocity',3,3],['tint',3,6],['timing',4,9]])
    g.setAttribute(id,new T.InterleavedBufferAttribute(buffer,dim,start));
  const clock={value:0};
  const m=new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    forceSinglePass:true,toneMapped:false,uniforms:{clock},
    vertexShader:`
      uniform float clock;
      attribute vec3 origin,velocity,tint;
      attribute vec4 timing;
      varying vec2 vCoord;
      varying vec3 vTint;
      varying float vAge,vKind;
      void main(){
        float age=clock-timing.x;
        if(age<0. || age>=timing.y){gl_Position=vec4(2.,2.,2.,1.);return;}
        float t=age/timing.y;
        float kind=timing.w;
        float r=timing.z;
        vec3 loc=origin+velocity*age;
        if(kind==1.) loc.y-=age*age*3.4;
        vec4 p=viewMatrix*vec4(loc,1.);
        vec2 q=position.xy;
        if(kind==1. || kind==2.) {
          vec3 v=mat3(viewMatrix)*velocity;
          vec2 dir=normalize(v.xy+v.z*p.xy/max(-p.z,.01)+vec2(.000001,0.));
          float len=kind==1.?r*4.:r*8.;
          p.xy+=q.x*r*vec2(-dir.y,dir.x)+q.y*len*dir;
        } else {
          if(kind==3.) r*=.08+1.28*t-.36*t*t;
          else if(kind==4.) r*=.4+t*1.4;
          else r*=.8+.55*t;
          p.xy+=q*r;
        }
        gl_Position=projectionMatrix*p;
        vCoord=q;vAge=t;vTint=tint;vKind=kind;
      }`,
    fragmentShader:`
      varying vec2 vCoord;
      varying vec3 vTint;
      varying float vAge,vKind;
      void main(){
        vec2 p=vCoord;
        float d=length(p);
        if(d>=1.)discard;
        float a=1.-vAge, core=0., halo=0.;
        if(vKind==0.){
          core=exp(-d*d*145.)+exp(-abs(p.x*p.y)*300.)*.43*(1.-d);
          halo=pow(1.-d,3.)+.24*exp(-abs(p.y)*58.)*(1.-abs(p.x));
          a*=a;
        }else if(vKind==3.){
          halo=.61*exp(-abs(d-.81)*32.)+.22*exp(-abs(d-.74)*112.);
        }else if(vKind==4.){
          halo=.21*pow(1.-d,2.)*(.77+.23*sin(18.*p.x+sin(16.*p.y)+5.*vAge));
        }else{
          core=exp(-p.x*p.x*45.)*(1.-abs(p.y));
          halo=(1.-d)*(1.-d);
        }
        vec3 c=mix(vTint,vec3(1.),min(1.,core));
        gl_FragColor=vec4(c,min(1.,(core+halo)*a));
      }`
  });
  const mesh=new T.Mesh(g,m);
  scene.add(mesh);
  mesh.frustumCulled=false;
  mesh.visible=false;
  mesh.renderOrder=4;
  const cool=new T.Color(tracerColor).convertLinearToSRGB();
  const amber=new T.Color(1,.45,.09),white=new T.Color(.8,.96,1);
  let write=0,latest=-1,now=0;
  function emit(p,x,y,z,c,lifetime,radius,kind) {
    const b=buffer.array;
    let i=write*13;
    b[i++]=p.x;b[i++]=p.y;b[i++]=p.z;
    b[i++]=x;b[i++]=y;b[i++]=z;
    b[i++]=c.r;b[i++]=c.g;b[i++]=c.b;
    b[i++]=now;b[i++]=lifetime;b[i++]=radius;b[i]=kind;
    write=(write+1)%capacity;
    latest=Math.max(latest,now+lifetime);
  }
  function sparks(p,amount,scale,c){
    for(let i=0;i<amount;i++){
      const a=Math.random()*6.2832,v=scale*(.35+Math.random()*.65);
      emit(p,Math.cos(a)*v,(Math.sin(a)+.35)*v,(Math.random()-.57)*v,
        i%4===0?white:c,(.09+.2*Math.random())*Math.sqrt(scale),(.003+.003*Math.random())*scale,1);
    }
  }
  return {
    shot(p,forward,aimed){
      const r=aimed ? .095 : .245;
      emit(p,0,0,0,cool,.109,r,0);
      emit(p,forward.x*32,forward.y*32,forward.z*32,cool,.14,.022,2);
      if(high){
        emit(p,.05,.3,0,cool,.34,r*.74,4);
        if(!aimed)sparks(p,9,1.27,cool);
      }
      buffer.needsUpdate=true;
    },
    blast(p,r,flash){
      const c=flash?white:amber;
      emit(p,0,0,0,c,.34,r,0);
      emit(p,0,0,0,c,.46,r*1.25,3);
      sparks(p,high?65:21,6.3,c);
      for(let i=0;i<(high?12:4);i++){
        emit(p,(Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*5,c,.45+Math.random()*.48,r*.38,4);
      }
      buffer.needsUpdate=true;
    },
    update(dt){
      mesh.visible=latest>now;
      clock.value=now;
      now+=dt;
    }
  };
}
