// Exercise a small landscape viewport with a native-size WebGL canvas.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',
   args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:800,height:360}});
  const errors=[];
  p.on('pageerror',err=>errors.push(err));
  await p.route('http://localhost/**',r=>{
    const path=new URL(r.request().url()).pathname;
    return r.fulfill({path:'android/assets/www'+(path==='/'?'/index.html':path)});
  });
  await p.addInitScript(()=>{
    window.draws=0;
    for(const name of ['drawElements','drawArrays']){
      const gl=WebGL2RenderingContext.prototype, orig=gl[name];
      gl[name]=function(...args){ window.draws++; return orig.apply(this,args) };
    }
    const key='lightwars_ar_profile_v3';
    if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({settings:{reducedMotion:true}}));
    window.stored=()=>JSON.parse(localStorage.getItem(key));
  });
  const click=name=>p.getByText(name,{exact:true}).click();
  async function idle(){
    await p.waitForTimeout(700);
    const before=await p.evaluate(()=>draws);
    assert.ok(before>0);
    await p.waitForTimeout(550);
    assert.equal(await p.evaluate(()=>draws),before);
    return before;
  }
  await p.goto('http://localhost/');
  await p.getByText('CREATE ROOM').waitFor();
  const before=await idle();
  const rect=await p.locator('canvas').first().boundingBox();
  await p.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2);
  await p.mouse.down();
  await p.mouse.move(rect.x+rect.width*.7,rect.y+rect.height/2);
  await p.mouse.up();
  await p.waitForFunction(n=>draws>n,before);
  await idle();
  await click('GUNSMITH');await click('FINISHES');
  await click('Gold Sovereign');
  await p.getByText(/PREVIEW · GOLD SOVEREIGN/).waitFor();
  assert.equal(await p.evaluate(()=>stored().weaponFinishes.flux),'ion');
  await idle();
  await p.screenshot({path:'/tmp/h-gold.png'});
  await p.reload();await click('LOCKER');
  await p.getByText(/Apex Storm/i).click();
  await p.getByText('Locked preview').waitFor();
  assert.equal(await p.evaluate(()=>stored().equippedTagCard),'sunset_squadron');
  await p.getByLabel('Callsign').fill('JAX');
  await click('SAVE');
  await p.waitForFunction(()=>stored().callsign==='JAX');
  await p.getByLabel('Back').click();
  await p.getByText('SUPPLY DROPS').click();
  await idle();
  await click('OPEN DROP');
  await p.getByText('NEXT DROP').waitFor();
  await idle();
  const stored=await p.evaluate(()=>stored());
  assert.equal(stored.supplyDrops.length,1);
  assert(stored.lbucks>2000||stored.unlockedFinishes.length>3||stored.unlockedTagCards.length>2||stored.unlockedTracers.length>1);
  await p.reload();await p.getByText('CREATE ROOM').waitFor();
  assert.deepEqual(await p.evaluate(()=>stored()),stored);
  await p.getByLabel('Settings').click();await click('Display');
  await p.getByRole('switch',{name:'Reduce motion'}).click();
  await p.getByLabel('Back').click();await p.getByText('SUPPLY DROPS').click();
  await click('OPEN DROP');await p.getByLabel('Back').click();
  await p.reload();await p.getByText('CREATE ROOM').waitFor();
  assert.equal(await p.evaluate(()=>stored().supplyDrops.length),0);
  assert.deepEqual(errors,[]);
  console.log('Passed idle WebGL, drag wake, locked previews, name save, reward persistence and leaving during reveal');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
