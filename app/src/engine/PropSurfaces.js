import * as T from 'three';

// A repeatable finish atlas shared across the collection. R = fine grain,
// G = long scuffs, B = mottling. Mipmaps keep it stable in small previews.
let grain;
function surfaceMap() {
  if (grain) return grain;
  const n = 256;
  const bytes = new Uint8Array(n*n*4);
  let seed = 93021;
  const random = () => ((seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296);
  for (let i=0;i<bytes.length;i+=4) {
    bytes[i]=random()*255;
    bytes[i+2]=random()*255;
    bytes[i+3]=255;
  }
  for (let i=0;i<490;i++) {
    const x=random()*n, y=random()*n, len=4+random()*48;
    const slope=(random()-.5)*(i%7===0?1:.16);
    for(let j=0;j<len;j++) {
      const pixel=((Math.floor(y+j*slope)&255)*n+(Math.floor(x+j)&255))*4;
      bytes[pixel+1]=Math.sin(Math.PI*j/len)*random()*240;
    }
  }
  grain=new T.DataTexture(bytes,n,n,T.RGBAFormat);
  grain.wrapS=grain.wrapT=T.RepeatWrapping;
  grain.minFilter=T.LinearMipMapLinearFilter;
  grain.magFilter=T.LinearFilter;
  grain.generateMipmaps=true;
  grain.needsUpdate=true;
  return grain;
}

// Object-space paint grain stays attached during the inspection and reload motion.
// Analytic light cards give metal a reflected horizon without a per-view cubemap.
export function surface(color, metalness, roughness, wear=1) {
  const mat=new T.MeshStandardMaterial({color, metalness, roughness});
  mat.onBeforeCompile=shader=>{
    shader.uniforms.finishMap={value:surfaceMap()};
    shader.uniforms.abrade={value:wear};
    const varying='varying vec3 propPos; varying vec3 propN; varying float edgeLight;\n';
    shader.vertexShader=varying+'attribute float bevel;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\npropPos=position; propN=normal; edgeLight=bevel;');
    shader.fragmentShader=varying+'uniform sampler2D finishMap; uniform float abrade;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        vec2 finishUV = vec2(propPos.z + 0.73*propPos.x, propPos.y + 0.59*propPos.x);
        vec3 grit = texture2D(finishMap, finishUV * 2.3).rgb;
        float patches = texture2D(finishMap, finishUV * 0.095).b;
        float worn = abrade*(grit.g*.23+edgeLight*(.13+patches*.57));
        float occlusion = .78+.22*smoothstep(-.8,.3,propN.y);
        diffuseColor.rgb *= occlusion*(.77+.26*grit.r+.2*patches);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.41,.416,.414), clamp(worn*.50,0.,.68));
      `).replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+.17*(grit.r-.5)+.12*(patches-.5)-.15*worn,.18,.95);
      `).replace('#include <opaque_fragment>',`
        vec3 viewDir=normalize(vViewPosition);
        vec3 r=reflect(-viewDir,normal);
        float edge=pow(1.-clamp(dot(normal,viewDir),0.,1.),4.);
        float sky=smoothstep(-.22,.48,r.y);
        float strip=smoothstep(.68,.99,dot(r,normalize(vec3(-.3,.75,.43))));
        float back=smoothstep(.78,.985,dot(r,normalize(vec3(.18,.52,-.83))));
        float glint=smoothstep(.83,.997,dot(r,normalize(vec3(.75,.18,.78))));
        vec3 lit=vec3(.12,.135,.15)+sky*vec3(.39,.44,.5)+
                 vec3(1.,.94,.82)*strip*1.8+vec3(.86,.93,1.)*back*2.+vec3(.82,.89,1.)*glint;
        vec3 f0=mix(vec3(.032), diffuseColor.rgb, metalnessFactor);
        outgoingLight += occlusion*(lit*(f0+.17*edge)*(1.-.55*roughnessFactor)
          + diffuseColor.rgb*metalnessFactor*.48);
        #include <opaque_fragment>
      `);
  };
  return mat;
}

const labels = new Map();
export function stencil(name) {
  if (typeof document === 'undefined') return null;
  if (!labels.has(name)) {
    const canvas=document.createElement('canvas');
    canvas.width=512; canvas.height=128;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='white';
    ctx.font='900 60px sans-serif';
    ctx.fillText(name,6,59,398);
    ctx.fillRect(8,71,492,4);
    ctx.font='bold 28px monospace';
    ctx.fillText('LW  /  SERIES 04',8,109);
    for(let i=0;i<28;i++)ctx.fillRect(330+i*6,85,1+(i*i)%5,28);
    for(let i=0;i<3;i++){
      ctx.beginPath();
      const x=418+i*26;
      ctx.moveTo(x,58); ctx.lineTo(x+15,58); ctx.lineTo(x+26,15); ctx.lineTo(x+11,15);
      ctx.fill();
    }
    const tex=new T.CanvasTexture(canvas);
    tex.anisotropy=4;
    labels.set(name,tex);
  }
  return new T.MeshBasicMaterial({map:labels.get(name), color:0xcacac4,
    transparent:true, opacity:.78, depthWrite:false, toneMapped:false});
}

// Metallic enamel with sweeping enamel bands and thin contour pinstripes.
// Shared object coordinates keep the graphic continuous across separate panels.
export function stormEnamel() {
  const mat=surface(0x0d7b9c,.6,.26,.46);
  const configure=mat.onBeforeCompile;
  mat.customProgramCacheKey=()=> 'ion-enamel';
  mat.onBeforeCompile=shader=>{
    configure(shader);
    shader.fragmentShader=shader.fragmentShader.replace('float worn =',`
      vec2 p = vec2(propPos.z+.31*propPos.y, propPos.y+.65*propPos.x*abs(propN.y));
      float u = p.x + .61*p.y;
      float swirl = p.y+.046*sin(p.x*19.)+.021*sin(36.*p.x+7.*p.y);
      float crest = .5+.5*sin(22.*swirl+9.*p.x);
      float contour = abs(fract(63.*swirl+1.6*p.x)-.5);
      float fine = (1.-smoothstep(.018,.09,contour))*(1.-smoothstep(.09,.42,fwidth(63.*swirl)));
      vec3 enamel=mix(vec3(.004,.016,.053),vec3(.006,.39,.57),pow(crest,1.9));
      enamel+=fine*vec3(.18,.53,.68);
      float band=mod(u+.156,.307);
      float gold=step(.013,band)*step(band,.043)+step(.049,band)*step(band,.052);
      enamel=mix(enamel,vec3(.95,.315,.023),gold);
      enamel=mix(enamel,vec3(.77,.865,.86),step(.058,band)*step(band,.068));
      diffuseColor.rgb=enamel;
      float worn =`).replace('#include <opaque_fragment>',`
        outgoingLight += vec3(.026,.32,.49)*edge*(.5+.5*sin(17.*u))+vec3(.025,.05,.08)*fine;
        #include <opaque_fragment>`);
  };
  return mat;
}

// A tiling weave is mipmapped once and shared by both moving sleeves.
let cloth;
export function fabricMaterial(){
  if(!cloth){
    const n=256, bytes=new Uint8Array(n*n*4);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const warp=((x>>2)+(y>>2))%2;
      const thread=.5+.5*Math.cos(Math.PI*.5*(warp?y:x));
      const seam=(x%64<2||y%64<2)?-.14:0;
      const fleck=.5+.5*Math.sin(x*15+y*y*.1);
      const tint=.79+.21*thread+seam+.115*fleck;
      bytes.set([tint*216,tint*222,tint*224,255],(y*n+x)*4);
    }
    cloth=new T.DataTexture(bytes,n,n,T.RGBAFormat);
    cloth.wrapS=cloth.wrapT=T.RepeatWrapping;
    cloth.minFilter=T.LinearMipmapLinearFilter;
    cloth.magFilter=T.LinearFilter;
    cloth.generateMipmaps=true;
    cloth.anisotropy=4;
    cloth.needsUpdate=true;
  }
  return new T.MeshStandardMaterial({vertexColors:true,map:cloth,roughness:.84});
}
