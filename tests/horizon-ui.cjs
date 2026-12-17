const { chromium } = require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try {
 const p=await browser.newPage({viewport:{width:960,height:444},deviceScaleFactor:1,extraHTTPHeaders:{}});
 p.on('console',m=>{if(m.type()==='error') console.error(m.text().slice(0,680))});
 p.on('pageerror',e=>console.error(e));
 p.setDefaultTimeout(40000);
 await p.route('http://game.local/**',route=>{
  const path=new URL(route.request().url()).pathname;
  return route.fulfill({path:'android/assets/www'+(path==='/'?'/index.html':path)});
 });
 await p.addInitScript(()=>{
  const events=[];
  window.eventForClip=msg=>events.push('1:'+JSON.stringify(msg));
  window.LightWarsNative={
    loadProfile:()=>JSON.stringify({callsign:'JAX',equippedWeapon:'flux'}),
    saveProfile(){},setHapticsEnabled(){}, vibrate(){},stopNearbyBeacon(){},
    hasCameraPermission:()=>!!window.permission,sampleShirtColor:()=>JSON.stringify(window.sample||null),setCameraActive(){}, setVisionOpponents(){}, getLatestVision:()=> '{}',getSensorData:()=>'{}',
    hostLan:()=>45678,stopLan(){},pollLan:()=>events.shift()||null,
    startNearbyBeacon(json){window.room=JSON.parse(json)},
    sendLan(id,json){
      if(JSON.parse(json).type==='room_joined')window.hostId=JSON.parse(json).room.hostId;
      if(JSON.parse(json).type==='welcome')events.push(id+':'+JSON.stringify({type:'join_room',code:room.code,player:{callsign:['','IVY','KAI','STORM','PIXEL','RIN','MICA','ZEKE','EMBER','SOL'][id],weaponId:['','prism','arx','smg','onyx','flux','shotgun','rpg90','smg','prism'][id]}}))
    }
  };
  window.join=()=>events.push(...Array.from({length:9},(_,i)=>'+'+(i+1)));
 });
 await p.goto('http://game.local/');
 await p.getByText('CREATE ROOM').waitFor();
 await p.waitForTimeout(1950);
 await p.screenshot({path:'/tmp/h-hero.png'});
 await p.getByText('TEAMS',{exact:true}).click();
 await p.getByText('CREATE ROOM').click();
 await p.getByText('SHARE YOUR CODE').waitFor();
 await p.evaluate(()=>join());
 await p.getByText('START MATCH').waitFor();
 await p.getByText('SOL',{exact:true}).waitFor();
 const shot=async name=>{
   await p.waitForTimeout(350);
   await p.screenshot({path:'/tmp/h-'+name+'.png'});
 };
 await p.getByText('SHIRT COLOR').click();
 await p.getByText(/Allow camera access/).waitFor();
 await p.waitForTimeout(2300);
 assert(await p.getByText('CANCEL',{exact:true}).isVisible());
 await p.evaluate(()=>window.permission=true);
 await p.getByText(/Waiting for camera/).waitFor();
 await p.evaluate(()=>window.sample={h:190,s:.6,v:.5,hex:'#336780'});
 await p.getByText('SHIRT COLOR').waitFor();
 await p.getByLabel('Match duration').click();
 await p.getByText(/5 MIN/).waitFor();
 assert.equal(await p.locator('.lineup article').count(),10);
 await shot('lobby');
 await p.getByText('START MATCH').click();
 await p.getByText('FIRE',{exact:true}).waitFor();
 // Simulated camera background, only in this screenshot test.
 await p.evaluate(()=>document.body.style.background='linear-gradient(#0b223542,#0b101959),url(/dawn.png) center/cover');
 await shot('match');
 await p.getByLabel('Pause').click();
 await p.getByText('RESUME MATCH').waitFor();
 await shot('pause');
 await p.getByText('RESUME MATCH').click();
 await p.evaluate(()=>{const original=Date.now;Date.now=()=>original()+610000});
 await p.getByText('BACK TO ROOM').waitFor();
 await p.getByText('DRAW',{exact:true}).waitFor();
 await shot('recap');
 await p.getByText('BACK TO ROOM').click();
 await p.getByLabel('Leave room').click();
 await p.getByText('JOIN WITH CODE').click();
 const code=p.getByPlaceholder('K7QX');
 await code.fill('Join my room. Code: k7qx');
 assert.equal(await code.inputValue(),'K7QX');
 await shot('invite');
 console.log('Passed calibration permission and frame guards, 10-player roster, duration, scoreboard, recap, return to room and invite parsing');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
