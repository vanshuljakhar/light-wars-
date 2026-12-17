// Exercise the production controls, actual Web Audio decoder and the stereo mix.
const {chromium}=require('playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const cues=require('../app/src/engine/cues.json');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
   const page=await browser.newPage({viewport:{width:844,height:390}});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',m=>{if(m.type()==='error' && /shader/i.test(m.text()))errors.push(m.text())});
   await page.route('http://audio.local/**',r=>{
     const path=new URL(r.request().url()).pathname;
     if(path==='/engine.js')return r.fulfill({contentType:'text/javascript',body:fs.readFileSync('app/src/engine/SoundEngine.js','utf8')
       .replace("import cues from './cues.json';",'const cues='+JSON.stringify(cues)+';')});
     return r.fulfill({path:'android/assets/www'+(path==='/'?'/index.html':path)});
   });
   await page.addInitScript(()=>{
     const original=window.AudioContext;
     const begin=AudioBufferSourceNode.prototype.start;
     window.log=[];
     window.AudioContext=class extends original{constructor(opt){super(opt);window.audio=this}};
     AudioBufferSourceNode.prototype.start=function(...args){log.push(args);return begin.apply(this,args)};
   });
   await page.goto('http://audio.local/');
   await page.getByLabel('Settings').click();
   await page.waitForFunction(()=>window.audio?.state==='running');
   await page.getByText('TEST',{exact:true}).click();
   await page.waitForFunction(()=>window.log.length>0);
   await page.getByRole('switch',{name:'Sound effects'}).click();
   assert.ok(await page.getByText('TEST',{exact:true}).isDisabled());
   await page.getByRole('switch',{name:'Sound effects'}).click();
   await page.getByLabel('Effects volume').press('Home');
   assert.ok(await page.getByText('TEST',{exact:true}).isDisabled());
   await page.getByLabel('Effects volume').press('End');
   await page.getByText('TEST',{exact:true}).click();
   await page.screenshot({path:'/tmp/ion-settings.png'});
   const stats=await page.evaluate(async cues=>{
     const {SoundEngineImpl}=await import('/engine.js');
     window.AudioContext=class {
       constructor(){
         const ctx=new OfflineAudioContext(2,48000*2,48000);
         return new Proxy(ctx,{get(c,k){
           if(k==='state')return 'running';
           const v=c[k];return typeof v==='function'?v.bind(c):v;
         }});
       }
     };
     const engine=new SoundEngineImpl();
     await engine.prepare();
     const bank=engine.atlas;
     if(!bank || bank.numberOfChannels!==2)throw Error('Stereo decode failed');
     for(const [key,[offset,duration]] of Object.entries(cues)){
       for(let i=0;i<2;i++) {
         const samples=bank.getChannelData(i).subarray(Math.floor(offset*48000),Math.floor((offset+duration)*48000));
         if(!samples.some(x=>Math.abs(x)>.1))throw Error('Silent cue '+key);
       }
     }
     engine.reload(1.2);
     if(engine.voices.size!==4)throw Error('Reload sequence missing');
     engine.setEnabled(false);
     engine.hit(true);
     if(engine.voices.size)throw Error('Mute failed');
     const silence=await engine.ctx.startRendering();
     if(silence.getChannelData(0).some(x=>x!==0))throw Error('Scheduled reload leaked through mute');
     const stress=new SoundEngineImpl();
     await stress.prepare();
     stress.setVolume(1);
     for(let i=0;i<16;i++)stress.fireWeapon('flux');
     stress.incoming();stress.explosion();stress.hit(true);stress.kill();
     for(let i=0;i<10;i++)stress.remote();
     const voices=stress.voices.size;
     const output=await stress.ctx.startRendering();
     const peak=output.getChannelData(0).reduce((max,x)=>Math.max(max,Math.abs(x)),0);
     return {peak,voices,cues:Object.keys(cues).length};
   },cues);
   assert.deepEqual(errors,[]);
   assert.equal(stats.voices,21);
   assert.ok(stats.peak>.05 && stats.peak<1,JSON.stringify(stats));
   console.log('Audio settings, stereo bank, mute, crowd limiting and peak test passed',stats);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
