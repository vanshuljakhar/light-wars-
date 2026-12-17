const path=require('node:path');
const fs=require('node:fs');
const {createHash}=require('node:crypto');
const {version}=require('./package.json');
const build=path.join(__dirname,'..','build');
const manifest=fs.readFileSync(path.join(__dirname,'../android/AndroidManifest.xml'),'utf8');
const versionCode=Number(manifest.match(/android:versionCode="(\d+)"/)[1]);
const channels=new Map([
  ['com.lasertag.lightwars',path.join(build,'LightWarsAR.apk')],
  ['com.lasertag.lightwars.pulse',path.join(build,'LW-Preview-'+version+'.apk')]
]);
const cached=new Map();
async function serveUpdate(url,res){
  const [,pkg,apk]=url.match(/^\/api\/update\/([a-z.]+)(\/apk)?$/)||[];
  const file=channels.get(pkg);
  res.setHeader('Cache-Control','no-store');
  if(!file)return res.writeHead(404).end();
  try{
    const {size,mtimeMs}=await fs.promises.stat(file);
    if(apk){
      res.writeHead(200,{'Content-Type':'application/vnd.android.package-archive','Content-Length':size});
      fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
      return;
    }
    const key=size+'-'+mtimeMs;
    if(cached.get(pkg)?.key!==key){
      const hash=createHash('sha256');
      for await(const bytes of fs.createReadStream(file))hash.update(bytes);
      cached.set(pkg,{key,sha256:hash.digest('hex')});
    }
    res.writeHead(200,{'Content-Type':'application/json'});
    res.end(JSON.stringify({packageId:pkg,version,versionCode,size,sha256:cached.get(pkg).sha256}));
  }catch{res.writeHead(404).end()}
}
module.exports=serveUpdate;
