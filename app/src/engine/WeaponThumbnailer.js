import * as THREE from 'three';
import { buildWeaponMesh } from './Weapon3DBuilder';

/**
 * Single shared offscreen WebGL renderer that produces crisp studio-lit 3D PNG renders
 * of any weapon + finish + Gunsmith upgrade configuration.
 * Prevents WebGL context exhaustion in Android WebView on Squad Room (6 cards) & Podium (3 cards).
 */
const cache = new Map();
let renderer = null;
let scene = null;
let camera = null;

function ensureOffscreen() {
  if (renderer) return true;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 240;
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(480, 240, false);
    renderer.setPixelRatio(1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(32, 480 / 240, 0.05, 20);
    camera.position.set(1.25, 0.14, 0.08);
    camera.lookAt(0, 0, -0.08);

    const amb = new THREE.AmbientLight(0xdbeafe, 1.15);
    scene.add(amb);
    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(2.5, 3.0, 2.0);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x60a5fa, 1.35);
    rim.position.set(-2.2, 1.2, -2.5);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0xfef3c7, 0.7);
    fill.position.set(1.5, -1.2, 1.5);
    scene.add(fill);
    return true;
  } catch (e) {
    return false;
  }
}

export function renderWeaponThumbnail(weaponId, finishId = 'standard', upgrades = {}, focusPart = null) {
  const key = `${weaponId}|${finishId}|${JSON.stringify(upgrades)}|${focusPart || 'full'}`;
  if (cache.has(key)) return cache.get(key);
  if (!ensureOffscreen()) return '';

  const gun = buildWeaponMesh(weaponId, finishId, upgrades, { includeHands: false });
  // Orient side-profile pointing right (exact orientation in squad-room.webp, gunsmith.webp, podium.webp!)
  gun.rotation.y = Math.PI;
  scene.add(gun);

  // Fit camera nicely for side profile or Gunsmith zoomed part close-up
  if (focusPart === 'muzzle') {
    camera.position.set(0.55, 0.08, 0.56);
    camera.lookAt(0, 0.03, 0.56);
  } else if (focusPart === 'barrel') {
    camera.position.set(0.68, 0.10, 0.36);
    camera.lookAt(0, 0.02, 0.36);
  } else if (focusPart === 'scope') {
    camera.position.set(0.54, 0.22, -0.02);
    camera.lookAt(0, 0.14, -0.02);
  } else if (focusPart === 'trigger') {
    camera.position.set(0.54, -0.04, -0.10);
    camera.lookAt(0, -0.06, -0.10);
  } else if (focusPart === 'magWell') {
    camera.position.set(0.60, -0.10, 0.04);
    camera.lookAt(0, -0.12, 0.04);
  } else if (focusPart === 'grip') {
    camera.position.set(0.60, -0.08, 0.24);
    camera.lookAt(0, -0.10, 0.24);
  } else {
    const bounds = new THREE.Box3().setFromObject(gun);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    const dist = 1.98 * Math.max(size.y, size.z / camera.aspect);
    camera.position.set(dist, .13*dist, .06*dist).add(center);
    camera.lookAt(center);
  }

  renderer.render(scene, camera);
  const dataUrl = renderer.domElement.toDataURL('image/webp',.94);
  scene.remove(gun);

  // Dispose transient geometries/materials
  gun.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
      else obj.material.dispose();
    }
  });

  if (cache.size > 60) {
    const firstKey = cache.keys().next().value;
    cache.delete(firstKey);
  }
  cache.set(key, dataUrl);
  return dataUrl;
}
