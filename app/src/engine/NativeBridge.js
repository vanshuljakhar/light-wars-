// Unified bridge between JavaScript UI/3D engine and Android NativeBridge (window.LightWarsNative)
// Gracefully falls back to browser Web APIs if opened on desktop/mobile browser.

const getNative = () => (typeof window !== 'undefined' && window.LightWarsNative ? window.LightWarsNative : null);

let browserOrientation = { active: false, yaw: 0, pitch: 0, roll: 0, compass: 0, ax: 0, ay: 0, az: 0 };
let browserOrientationBound = false;

export function initBrowserSensorsIfNeeded() {
  if (getNative() || browserOrientationBound || typeof window === 'undefined') return;
  browserOrientationBound = true;
  window.addEventListener('deviceorientation', (e) => {
    if (e.alpha == null) return;
    browserOrientation = {
      active: true,
      yaw: e.alpha || 0,
      pitch: (e.beta || 0) - 90,
      roll: e.gamma || 0,
      compass: (360 - (e.alpha || 0)) % 360,
      ax: 0,
      ay: 0,
      az: 0,
    };
  });
}

export const NativeBridge = {
  isNative() {
    return !!getNative();
  },

  hasCameraPermission() {
    const n = getNative();
    return n?.hasCameraPermission ? !!n.hasCameraPermission() : true;
  },

  requestPermissions() {
    const n = getNative();
    if (n) n.requestPermissions();
  },

  setCameraActive(active) {
    const n = getNative();
    if (n) {
      n.setCameraActive(!!active);
    }
  },

  getSensorData() {
    const n = getNative();
    if (n) {
      try {
        return JSON.parse(n.getSensorData());
      } catch (e) {
        return { active: false, yaw: 0, pitch: 0, roll: 0, compass: 0, ax: 0, ay: 0, az: 0 };
      }
    }
    return browserOrientation;
  },

  getLatestVision() {
    const n = getNative();
    if (n) {
      try {
        return JSON.parse(n.getLatestVision());
      } catch (e) {
        return { people: [], centerColor: { h: 210, s: 0.5, v: 0.5, hex: '#3B82F6' }, crosshairTarget: null, luma: 128 };
      }
    }
    return { people: [], centerColor: { h: 210, s: 0.5, v: 0.5, hex: '#3B82F6' }, crosshairTarget: null, luma: 128 };
  },

  sampleShirtColor() {
    const n = getNative();
    if (n) {
      try {
        return JSON.parse(n.sampleShirtColor());
      } catch (e) {}
    }
    return null;
  },

  setVisionOpponents(opponents) {
    const n = getNative();
    if (n) {
      try {
        n.setVisionOpponents(JSON.stringify(opponents || []));
      } catch (e) {}
    }
  },

  vibrate(pattern) {
    const n = getNative();
    if (n) {
      n.vibrate(pattern || 'tap');
    } else if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(pattern === 'incoming' ? [28, 35, 38] : pattern === 'explosion' ? [60, 30, 90] : 22);
    }
  },

  setHapticsEnabled(enabled) {
    const n = getNative();
    if (n) n.setHapticsEnabled(!!enabled);
  },

  startNearbyBeacon(payload) {
    const n = getNative();
    if (n) n.startNearbyBeacon(JSON.stringify(payload));
  },

  stopNearbyBeacon() {
    const n = getNative();
    if (n) n.stopNearbyBeacon();
  },

  getNearbySquads() {
    const n = getNative();
    if (n) {
      try {
        return JSON.parse(n.getNearbySquads());
      } catch (e) {}
    }
    return [];
  },

  getLocalIp() {
    const n = getNative();
    return n ? n.getLocalIp() : '127.0.0.1';
  },

  copyToClipboard(text) {
    const n = getNative();
    if (n) {
      n.copyToClipboard(text);
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  },

  shareSquadCode(code, serverUrl) {
    const n = getNative();
    if (n) {
      n.shareSquadCode(code, serverUrl || '');
    } else {
      this.copyToClipboard(code);
    }
  },
};
