// Run against a local build with Playwright and Chromium available.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const url = 'http://127.0.0.1:3197';
const server = spawn(process.execPath, ['server/server.js'], { env: { ...process.env,
  LW_HOST: '127.0.0.1', PORT: '3197', LW_DISCOVERY: '0' }, stdio: 'inherit' });
(async () => {
 const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/chromium',
   args: ['--enable-unsafe-swiftshader','--use-angle=swiftshader'] });
 const errors = [];
 try {
  async function player(name, weapon) {
    const page = await browser.newPage({ viewport: { width: 844, height: 390 } });
    page.setDefaultTimeout(35000);
    page.on('pageerror', e => {errors.push(e);console.error(e)});
    page.on('console',m=>{ if (m.type()==='error' && m.text().includes('Shader')) errors.push(m.text()) });
    await page.addInitScript(({name,weapon}) => {
      localStorage.setItem('lightwars_ar_profile_v3', JSON.stringify({callsign:name,equippedWeapon:weapon}));
      window.feed = [];
      class TestSocket extends WebSocket {
        constructor(...args) {
          super(...args);
          window.testSocket=this;
          this.addEventListener('message', e => window.feed.push(JSON.parse(e.data)));
        }
      }
      window.WebSocket=TestSocket;
    }, {name,weapon});
    await page.goto(url);
    return page;
  }
  const a = await player('JADE','flux');
  const b = await player('SOL','prism');
  await a.getByText('CREATE ROOM',{exact:true}).click();
  await a.getByText('SHARE YOUR CODE').waitFor();
  const code = (await (await fetch(url+'/api/rooms')).json()).rooms[0].code;
  await b.getByText('JOIN WITH CODE',{exact:true}).click();
  await b.getByPlaceholder('K7QX').fill(code);
  await b.getByRole('button',{name:'JOIN ROOM'}).click();
  await a.getByText('START MATCH').click();
  for (const page of [a,b]) await page.getByText('FIRE',{exact:true}).waitFor();
  const fire = a.getByText('FIRE',{exact:true});
  await a.screenshot({path:'/tmp/arms.png'});
  await fire.click();
  await b.locator('.lw-alert').waitFor();
  assert.match(await b.locator('.lw-alert').innerText(),/FIRING.*JADE/s);
  assert.equal(await b.locator('.lw-impact-rim').count(),0);
  for (const [page,alpha] of [[a,1],[b,181]]) {
    await page.evaluate(alpha=>window.dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha,beta:90,gamma:0})),alpha);
  }
  await a.waitForFunction(()=>feed.some(e=>e.type==='player_telemetry'||e.type==='headings'));
  await fire.click();
  await b.locator('.lw-alert-hit').waitFor();
  assert.match(await b.locator('.lw-alert-hit').innerText(),/18 HP.*JADE/s);
  await b.screenshot({path:'/tmp/combat.png'});
  // Interrupt the actual live socket, not the application teardown path.
  await b.evaluate(()=>{
    window.sawRecovery=false;
    const observer=new MutationObserver(()=>{
      if(document.querySelector('.networkRecovery')){window.sawRecovery=true;observer.disconnect()}
    });
    observer.observe(document.body,{subtree:true,childList:true});
    window.testSocket.close();
  });
  await b.waitForFunction(()=>feed.some(e=>e.type==='room_resumed'));
  assert(await b.evaluate(()=>sawRecovery && feed.find(e=>e.type==='room_resumed').clientId===feed.find(e=>e.type==='room_joined').clientId));
  await b.locator('.networkRecovery').waitFor({state:'hidden'});
  await b.waitForFunction(()=>document.querySelector('.readout.life').innerText.includes('152'));
  await a.getByLabel('Reload').click();
  await a.waitForTimeout(650);
  await a.screenshot({path:'/tmp/armreload.png'});
  await a.waitForTimeout(850);
  await fire.hover();
  await a.mouse.down();
  await b.waitForFunction(()=>feed.some(e=>e.type==='player_eliminated'));
  await a.mouse.up();
  await b.waitForFunction(()=>feed.some(e=>e.type==='player_respawn'));
  await b.locator('.lw-alert-hit').waitFor({state:'hidden'});
  assert.equal(await b.evaluate(()=>feed.filter(e=>e.type==='player_eliminated').length),1);
  await b.getByLabel('Pause').click();
  await b.getByText('LEAVE MATCH',{exact:true}).click();
  await a.getByText('SHARE YOUR CODE').waitFor();
  await b.getByText('CREATE ROOM').waitFor();
  await b.getByText('GUNSMITH',{exact:true}).click();
  await b.getByText('FLUX',{exact:true}).click();
  await b.waitForTimeout(600);
  await b.screenshot({path:'/tmp/flux.png'});
  assert.deepEqual(errors,[]);
  console.log('Passed browser match, miss, hit, disconnect overlay, restored seat and HP, elimination, respawn, lobby cancellation and catalog');
 } finally {await browser.close();}
})().catch(e=>{ console.error(e);process.exitCode=1; }).finally(()=>server.kill());
