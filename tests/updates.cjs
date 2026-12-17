const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const fs=require('node:fs');
const os=require('node:os');
const {createHash}=require('node:crypto');
const pkg='com.lasertag.lightwars.pulse';
async function serverCheck(){
 const port=process.env.TEST_PORT||3217;
 const tmp=fs.mkdtempSync(os.tmpdir()+'/pulse-');
 const server=spawn(process.execPath,['server/server.js'],{env:{...process.env,PORT:port,LW_DATA_DIR:tmp,LW_HOST:'127.0.0.1',LW_DISCOVERY:'0'}});
 try{
  await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Server startup failed')})]);
  const url='http://127.0.0.1:'+port+'/api/update/';
  const r=await (await fetch(url+pkg)).json();
  assert.equal(r.versionCode,350);
  assert.equal(r.packageId,pkg);
  const bytes=Buffer.from(await (await fetch(url+pkg+'/apk')).arrayBuffer());
  assert.equal(bytes.length,r.size);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),r.sha256);
  assert.equal((await fetch(url+'unknown')).status,404);
  console.log('Verified release endpoint, package, version, size and SHA-256');
  return r;
 }finally{server.kill();fs.rmSync(tmp,{recursive:true,force:true})}
}
async function appCheck(){
 const r=await serverCheck();
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:800,height:360}});
  p.setDefaultTimeout(12000);
  p.on('pageerror',e=>console.error(e));
  await p.route('http://game.local/**',route=>{
   const path=new URL(route.request().url()).pathname;
   return route.fulfill({path:'android/assets/www'+(path==='/'?'/index.html':path)});
  });
  await p.route('https://release.test/**',route=>route.fulfill({headers:{'Access-Control-Allow-Origin':'*'},json:r}));
  await p.addInitScript(pkg=>{
    window.LightWarsUpdates={packageId:()=>pkg,version:()=>349,unmetered:()=>true,
       download:(...a)=>window.downloaded=a,state:()=> 'ready',install:sha=>window.installed=sha};
    localStorage.setItem('lightwars_ar_profile_v3',JSON.stringify({settings:{updateServer:'https://release.test',reducedMotion:true}}));
  },pkg);
  await p.goto('http://game.local/');
  await p.getByText('INSTALL',{exact:true}).click();
  assert.deepEqual(await p.evaluate(()=>window.downloaded),['https://release.test',350,r.size,r.sha256]);
  assert.equal(await p.evaluate(()=>window.installed),r.sha256);
  await p.getByText('LATER',{exact:true}).click();
  await p.getByLabel('Settings',{exact:true}).click();
  await p.getByText('Updates',{exact:true}).click();
  const toggle=p.getByLabel('Automatic updates',{exact:true});
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-checked'),'false');
  await p.evaluate(()=>window.LightWarsUpdates.version=()=>350);
  await p.getByText('SAVE & CHECK',{exact:true}).click();
  await p.getByText('You’re up to date.',{exact:true}).waitFor();
  await p.getByLabel('Update server',{exact:true}).fill('http://example.org');
  await p.getByText('SAVE & CHECK',{exact:true}).click();
  await p.getByText('Use HTTPS or a private Wi-Fi IP address.').waitFor();
  console.log('Passed simulated update check, unmetered download, install handoff, disable, current version and URL validation');
 }finally{await browser.close()}
}
appCheck().catch(e=>{console.error(e);process.exitCode=1});
