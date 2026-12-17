const screenshots=process.env.LW_SHOTS||require('node:os').tmpdir();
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
  window.seats={};
  window.asPlayer=(id,msg)=>events.push(id+':'+JSON.stringify(msg));
  window.eventForClip=msg=>events.push('1:'+JSON.stringify(msg));
  window.LightWarsNative={
    loadProfile:()=>JSON.stringify({callsign:'JAX',equippedGadget:'nova',equippedWeapon:'flux'}),
    saveProfile(){},setHapticsEnabled(){}, vibrate(){},stopNearbyBeacon(){},
    hasCameraPermission:()=>true,sampleShirtColor:()=>JSON.stringify(window.sample||null),setCameraActive(){}, setVisionOpponents(){}, getLatestVision:()=> '{}',getSensorData:()=>'{}',
    hostLan:()=>45678,stopLan(){},pollLan:()=>events.shift()||null,
    startNearbyBeacon(json){window.room=JSON.parse(json)},
    sendLan(id,json){
      if(JSON.parse(json).type==='room_joined'){window.hostId=JSON.parse(json).room.hostId;seats[id]=JSON.parse(json).clientId;}
      if(JSON.parse(json).type==='welcome')events.push(id+':'+JSON.stringify({type:'join_room',code:room.code,sync:id===3?2:0,player:{gadgetId:'flashbang',finishId:'ion',rank:'PLATINUM',callsign:['','SOLSTICE','KAI','STORM','PIXEL','RIN','MICA','ZEKE','EMBER','SOL'][id],weaponId:['','flux','arx','smg','onyx','flux','shotgun','rpg90','smg','prism'][id]}}))
    }
  };
  window.join=()=>events.push(...Array.from({length:9},(_,i)=>'+'+(i+1)));
 });
 await p.goto('http://game.local/');
 await p.getByText('CREATE ROOM').waitFor();
 await p.waitForTimeout(1950);
 await p.getByText('TEAMS',{exact:true}).click();
 await p.getByText('CREATE ROOM').click();
 await p.getByText('SHARE YOUR CODE').waitFor();
 await p.evaluate(()=>join());
 await p.getByText('START MATCH').waitFor();
 await p.getByText('SOL',{exact:true}).waitFor();
 await p.getByText('START MATCH').click();
 await p.getByText('FIRE',{exact:true}).waitFor();
 await p.evaluate(()=>document.body.style.background='linear-gradient(#0b223542,#0b101959),url(/dawn.png) center/cover');
 const guard=p.getByLabel('Hold shield');
 await p.getByLabel('Nova Bomb').click();
 await p.getByText('NO TARGET').waitFor();
 await guard.hover();
 await p.mouse.down();
 await p.locator('.shieldField').waitFor();
 assert(await p.locator('.fire').isDisabled());
 await p.evaluate(()=>eventForClip({type:'report_hit',targetId:hostId,damage:180}));
 await p.getByText('BLOCKED',{exact:true}).waitFor();
 await p.screenshot({path:screenshots+'/shield.png'});
 await p.mouse.up();
 await p.locator('.shieldField').waitFor({state:'hidden'});
 await p.evaluate(()=>eventForClip({type:'report_hit',targetId:hostId,damage:180}));
 await p.locator('.tagRecap').waitFor();
 await p.locator('.recapStripe img').evaluate(img=>img.decode());
 await p.screenshot({path:screenshots+'/tagged.png'});
 await p.locator('.tagRecap').waitFor({state:'hidden'});
 assert(await p.locator('.fire').isEnabled());
 await p.evaluate(()=>{
    asPlayer(1,{type:'report_hit',targetId:seats[4],damage:180});
    for(const n of [1,5])asPlayer(2,{type:'report_hit',targetId:seats[n],damage:180});
 });
 await p.locator('.knockouts>div').nth(1).waitFor();
 const out=await p.locator('.knockouts').innerText();
 assert(out.includes('SOLSTICE')&&out.includes('RIN')&&!out.includes('PIXEL'));
 await p.screenshot({path:screenshots+'/countdown.png'});
 await p.locator('.knockouts').waitFor({state:'hidden'});
 await p.evaluate(()=>asPlayer(3,{type:'tactical_event',round:1,life:1,seq:1,gadget:'flashbang',targetId:hostId,targetLife:2}));
 await p.locator('.flashWash').waitFor();
 assert.equal(await p.locator('.flashWash').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(255, 255, 255)');
 await p.locator('.flashWash').waitFor({state:'hidden'});
 await p.evaluate(()=>window.__lwBackPressed());
 await p.getByText('LEAVE MATCH').click();
 await p.getByText('LOCKER',{exact:true}).click();
 await p.getByText('Gadgets',{exact:true}).click();
 await p.screenshot({path:screenshots+'/gadgets.png'});
 console.log('Passed no-target guard, shield, blocked hit, release, tag recap, opponent countdowns, respawn and flash');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
