const serveUpdate=require('./updates');
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const dgram = require('dgram');
const { WebSocketServer } = require('ws');

const PORT = parseInt(process.env.PORT || '8080', 10);
const DISCOVERY_PORT = 45991;
const DATA_DIR = process.env.LW_DATA_DIR || path.join(__dirname, 'data');
const LB_FILE = path.join(DATA_DIR, 'leaderboard.json');
const STATIC_DIR = path.join(__dirname, '..', 'android', 'assets', 'www');

fs.mkdirSync(DATA_DIR, { recursive: true });

const SEED_LEADERBOARD = [];
function loadLeaderboard() {
  try {
    if (fs.existsSync(LB_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(LB_FILE, 'utf8'));
      if (Array.isArray(parsed) && parsed.length > 0) return parsed.filter(p => !String(p.id).startsWith('seed-'));
    }
  } catch (e) {}
  fs.writeFileSync(LB_FILE, JSON.stringify(SEED_LEADERBOARD, null, 2));
  return [...SEED_LEADERBOARD];
}

let leaderboard = loadLeaderboard();

// Ten end-of-match updates should cost one disk write, off the socket loop.
// Rename only a complete file and defer a newer snapshot until this write finishes.
let dirty=false, writing=false;
function saveLeaderboard(){
  dirty=true;
  if(writing)return;
  writing=true;
  setImmediate(async()=>{
    try{
      while(dirty){
        dirty=false;
        const temp=LB_FILE+'.'+process.pid+'.tmp';
        await fs.promises.writeFile(temp,JSON.stringify(leaderboard,null,2));
        await fs.promises.rename(temp,LB_FILE);
      }
    }catch(err){
      console.warn('Could not save rankings',err.message);
    }finally{writing=false}
  });
}
const score=value=>Number.isSafeInteger(value)&&value>=0&&value<1e9?value:0;

function getRankFromRating(rating) {
  if (rating >= 2300) return 'APEX';
  if (rating >= 1950) return 'DIAMOND';
  if (rating >= 1650) return 'PLATINUM';
  if (rating >= 1350) return 'GOLD';
  if (rating >= 1050) return 'SILVER';
  return 'BRONZE';
}

function upsertLeaderboard(entry,completed=false) {
  if (!entry || typeof entry.callsign!=='string' || !entry.callsign.trim())return false;
  const key = (typeof entry.id==='string' && entry.id.trim() || entry.callsign.trim()).slice(0,64);
  if(!key)return false;
  const idx = leaderboard.findIndex((p) => p.id === key);
  const existing = idx >= 0 ? leaderboard[idx] : {
    id: key,
    callsign: String(entry.callsign).toUpperCase().slice(0, 16),
    rating: 1000,
    kills: 0,
    wins: 0,
    bestWave: 1,
    bossesDefeated: 0,
    weaponId: 'onyx',
  };
  existing.callsign = String(entry.callsign).toUpperCase().slice(0, 16);
  for(const field of ['kills','wins','rating']){
    const value=score(entry[field]);
    const before=score(existing[field]);
    existing[field]=completed?before+Math.max(0,value-(field==='rating'?1000:0)):Math.max(before,value);
  }
  existing.rank = getRankFromRating(existing.rating);
  if (typeof entry.weaponId==='string') existing.weaponId = entry.weaponId.slice(0,32);
  existing.updatedAt = Date.now();

  if (idx >= 0) leaderboard[idx] = existing;
  else leaderboard.push(existing);

  leaderboard.sort((a, b) => b.rating - a.rating || b.kills - a.kills);
  leaderboard = leaderboard.slice(0, 100);
  saveLeaderboard();
  return true;
}

function getLocalLanIp() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return '127.0.0.1';
}

const { createRoomServer, MAX_PLAYERS } = require('../app/src/engine/RoomServer.mjs');
const { rooms, accept } = createRoomServer(upsertLeaderboard);

// ---- HTTP Server (REST API + Static Client Hosting) ----
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
};

const APK_PATH = path.join(__dirname, '..', 'build', 'LightWarsAR.apk');

const httpServer = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const urlPath = (req.url || '/').split('?')[0];
  if(req.method==="GET"&&urlPath.startsWith("/api/update/"))return serveUpdate(urlPath,res);

  if (urlPath === '/LightWarsAR.apk' || urlPath === '/download') {
    if (!fs.existsSync(APK_PATH)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('LightWarsAR.apk not built yet.');
      return;
    }
    const stat = fs.statSync(APK_PATH);
    res.writeHead(200, {
      'Content-Type': 'application/vnd.android.package-archive',
      'Content-Disposition': 'attachment; filename="LightWarsAR.apk"',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(APK_PATH).pipe(res);
    return;
  }

  if (urlPath === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      ok: true,
      app: 'Light Wars AR Server',
      version: '3.5.0',
      lanIp: getLocalLanIp(),
      port: PORT,
      activeRooms: rooms.size,
      uptimeSec: Math.floor(process.uptime()),
    }));
    return;
  }

  if (urlPath === '/api/rooms') {
    const open = [];
    for (const r of rooms.values()) {
      if (r.status === 'lobby') {
        const host = r.players.get(r.hostId);
        open.push({
          code: r.code,
          mode: r.mode,
          host: host ? host.callsign : 'HOST',
          players: r.players.size,
          maxPlayers: MAX_PLAYERS,
          armoryRules: r.armoryRules,
        });
      }
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ rooms: open }));
    return;
  }

  if (urlPath === '/api/leaderboard' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ leaderboard: leaderboard.slice(0, 50) }));
    return;
  }

  if (urlPath === '/api/leaderboard/submit' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; if (body.length > 32768) req.destroy(); });
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        if(!upsertLeaderboard(data))throw new Error('Invalid result');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, leaderboard: leaderboard.slice(0, 50) }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, error: 'Invalid JSON' }));
      }
    });
    return;
  }

  // Optional static file serving so friends can also open via browser
  let filePath = path.join(STATIC_DIR, urlPath === '/' ? 'index.html' : urlPath);
  if (!filePath.startsWith(STATIC_DIR + path.sep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(STATIC_DIR, 'index.html');
  }
  if (fs.existsSync(filePath)) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ service: 'Light Wars AR Multiplayer Server', status: 'running' }));
  }
});

// ---- WebSocket Server ----
const wss = new WebSocketServer({ server: httpServer, maxPayload: 32768 });

wss.on('connection',ws=>{
  ws.alive=true;
  ws.on('error',()=>ws.terminate());
  ws.on('pong',()=>{ws.alive=true});
  accept(ws);
});
// Detect a silently lost network even in a quiet lobby.
const probe=setInterval(()=>{
  for(const socket of wss.clients){
    if(!socket.alive || socket.bufferedAmount>524288){socket.terminate();continue}
    if(socket.readyState===1){socket.alive=false;socket.ping()}
  }
},8000);
probe.unref();
wss.on('close',()=>clearInterval(probe));

// ---- UDP Nearby Squad Beacon (lets Android phones auto-discover open rooms on LAN) ----
let udpSock = null;
if (process.env.LW_DISCOVERY !== '0') try {
  udpSock = dgram.createSocket('udp4');
  udpSock.on('error', (err) => console.warn('Discovery unavailable:', err.message));
  udpSock.bind(() => {
    try { udpSock.setBroadcast(true); } catch (e) {}
  });
  setInterval(() => {
    const lanIp = getLocalLanIp();
    for (const room of rooms.values()) {
      if (room.status !== 'lobby') continue;
      const host = room.players.get(room.hostId);
      const beacon = JSON.stringify({
        type: 'LIGHTWARS_SQUAD',
        code: room.code,
        host: host ? host.callsign : 'HOST',
        mode: room.mode,
        players: room.players.size,
        maxPlayers: MAX_PLAYERS,
        serverUrl: `ws://${lanIp}:${PORT}`,
      });
      const buf = Buffer.from(beacon);
      udpSock.send(buf, 0, buf.length, DISCOVERY_PORT, '255.255.255.255', () => {});
    }
  }, 1800);
} catch (e) {}

httpServer.listen(PORT, process.env.LW_HOST || '0.0.0.0', () => {
  const lanIp = getLocalLanIp();
  console.log('=====================================================');
  console.log('  LIGHT WARS AR — REAL-TIME MULTIPLAYER SERVER v3.5.0');
  console.log('=====================================================');
  console.log(`  Local Wi-Fi URL : http://${lanIp}:${PORT}`);
  console.log(`  WebSocket URL   : ws://${lanIp}:${PORT}`);
  if(process.env.LW_DISCOVERY!=='0')console.log(`  Nearby Discovery: UDP broadcast on port ${DISCOVERY_PORT}`);
  console.log('=====================================================');
});
