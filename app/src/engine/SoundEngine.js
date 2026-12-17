import cues from './cues.json';

// One decoded stereo atlas, shared compressor and post-mix volume control.
// Only a BufferSource and a gain are needed per voice, even during bursts.
export class SoundEngineImpl {
  constructor() {
    this.ctx = null;
    this.voices = new Map();
    this.enabled = true;
    this.volume = .82;
    this.variant = 0;
    this.lastRemote = this.lastHit = this.lastTag = -Infinity;
    this.generation = 0;
    this.reloadId = 0;
  }
  prepare() {
    if (!this.enabled || typeof window === 'undefined') return;
    if (!this.ctx || this.ctx.state === 'closed') {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      try {
        const c = this.ctx = new Audio({latencyHint:'interactive'});
        this.mix = c.createDynamicsCompressor();
        this.mix.threshold.value=-14;
        this.mix.knee.value=10;
        this.mix.ratio.value=6;
        this.mix.attack.value=.002;
        this.mix.release.value=.105;
        this.master = c.createGain();
        this.master.gain.value=this.volume;
        // The compressor takes a few milliseconds to react to simultaneous hits.
        // Preserve quieter samples and round off only peaks above -4 dB.
        const limit=c.createWaveShaper();
        limit.curve=Float32Array.from({length:2049},(_,i)=>{
          const x=i/1024-1;
          return Math.abs(x)<.62 ? x : Math.sign(x)*(.62+.33*Math.tanh((Math.abs(x)-.62)/.33));
        });
        this.mix.connect(limit).connect(this.master).connect(c.destination);
        this.atlas = this.loading = null;
      } catch { this.ctx=null; return; }
    }
    const c=this.ctx;
    if (!this.loading) {
      this.loading=fetch('/ion.wav').then(r=>{
        if(!r.ok) throw new Error('Sound bank unavailable');
        return r.arrayBuffer();
      }).then(bytes=>c.decodeAudioData(bytes)).then(buf=>{
        if(c===this.ctx) this.atlas=buf;
      }).catch(()=>{
        if(c===this.ctx) this.loading=null;
      });
    }
    return this.loading;
  }
  unlock() {
    this.prepare();
    const c=this.ctx;
    if(this.enabled && c && (c.state==='suspended'||c.state==='interrupted')){
      c.resume().catch(()=>{});
    }
  }
  bind() {
    const unlock=()=>this.unlock();
    const onVisibility=()=>{ if(document.hidden) this.stop(); else unlock(); };
    const events=['pointerdown','touchend','keydown'];
    for(const event of events) window.addEventListener(event,unlock,true);
    document.addEventListener('visibilitychange',onVisibility);
    return ()=>{
      for(const event of events) window.removeEventListener(event,unlock,true);
      document.removeEventListener('visibilitychange',onVisibility);
      this.stop();
    };
  }
  setEnabled(on) {
    this.enabled=!!on;
    if(!on) this.stop();
    else this.prepare();
    this.applyVolume();
  }
  setVolume(value=.82) {
    this.volume=Number.isFinite(value) ? Math.min(1,Math.max(0,value)) : .82;
    if(!this.volume) this.stop();
    this.applyVolume();
  }
  applyVolume() {
    if(!this.master) return;
    this.master.gain.setTargetAtTime(this.enabled ? this.volume : 0,this.ctx.currentTime,.006);
  }
  stop(group) {
    if(!group) this.generation++;
    if(group==='reload')this.reloadId++;
    for(const [s,kind] of this.voices){
      if(group && group!==kind) continue;
      s.stop();
      this.voices.delete(s);
    }
  }
  play(key,level=.65,delay=0,speed=1,group='game') {
    if(!this.enabled || !this.volume || document.hidden || !Object.prototype.hasOwnProperty.call(cues,key))return;
    const ready=this.prepare();
    const c=this.ctx;
    if(!c) return;
    if(!this.atlas) {
      const start=performance.now(), id=this.generation, reloadId=this.reloadId;
      ready?.then(()=>{
        if(group==='reload' && reloadId!==this.reloadId)return;
        if(this.atlas && id===this.generation && performance.now()-start<180)
          this.play(key,level,delay,speed,group);
      });
      return;
    }
    if(c.state==='suspended'||c.state==='interrupted')return;
    const [offset,length]=cues[key];
    const s=c.createBufferSource(),gain=c.createGain();
    s.buffer=this.atlas;
    s.playbackRate.value=speed;
    gain.gain.value=level;
    s.connect(gain).connect(this.mix);
    if(this.voices.size>=24) {
      const oldest=this.voices.keys().next().value;
      oldest.stop();
      this.voices.delete(oldest);
    }
    this.voices.set(s,group);
    s.onended=()=>{ this.voices.delete(s);s.disconnect();gain.disconnect(); };
    s.start(c.currentTime+delay,offset,length);
  }
  fireWeapon(id) {
    this.variant=(this.variant+1)%3;
    this.play(id+this.variant,.68,0,.98+Math.random()*.04);
  }
  remote() {
    const now=performance.now();
    if(now-this.lastRemote<155) return;
    this.lastRemote=now;
    this.play('distant',.34,0,.92+Math.random()*.14);
  }
  reload(seconds=1.4) {
    this.stop('reload');
    for(const [key,phase,level] of [['open',.035,.55],['slide',.28,.5],['seat',.61,.63],['charge',.82,.46]])
      this.play(key,level,phase*seconds,1,'reload');
  }
  emptyClick(){this.play('click',.36,0,.65)}
  hit(critical){
    const now=performance.now();
    if(now-this.lastHit<38)return;
    this.lastHit=now;
    this.play(critical?'critical':'hit',.5);
  }
  kill(){
    const now=performance.now();
    if(now-this.lastTag<130)return;
    this.lastTag=now;
    this.play('tag',.65);
  }
  incoming(){this.play('impact',.84)}
  tagged(){this.stop('reload');this.play('out',.8)}
  explosion(){this.play('blast',.82)}
  flashbang(){this.play('flash',.62)}
  cooldownPulse(){this.stop('reload');this.play('revive',.58)}
  supplyDropOpen(){this.play('drop',.61)}
  uiClick(){this.play('click',.24)}
  upgradeInstall(){this.play('confirm',.47)}
}
export const SoundEngine = new SoundEngineImpl();
