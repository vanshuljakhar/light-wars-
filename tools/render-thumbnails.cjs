// Run from the project root. Requires app dev dependencies and Playwright.
const {chromium}=require('playwright');
const {buildSync}=require('../app/node_modules/esbuild');
const {writeFileSync,mkdirSync}=require('node:fs');
const {WEAPON_LIST,FINISHES}=require('../app/src/data/gameData.js');
(async()=>{
 const js=buildSync({entryPoints:['app/src/engine/WeaponThumbnailer.js'],format:'iife',globalName:'Studio',bundle:true,write:false});
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
   const p=await browser.newPage();
   await p.addScriptTag({content:js.outputFiles[0].text});
   mkdirSync('app/public/cards',{recursive:true});
   for(const id of WEAPON_LIST){
     for(const finish of Object.keys(FINISHES)){
       const raw=await p.evaluate(([a,b])=>Studio.renderWeaponThumbnail(a,b),[id,finish]);
       if(!raw.startsWith('data:image/webp;base64,')||raw.length<1000)throw Error('Missing preview '+id+' '+finish);
       writeFileSync('app/public/cards/'+id+'-'+finish+'.webp',Buffer.from(raw.split(',')[1],'base64'));
     }
     console.log('Rendered',id);
   }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
