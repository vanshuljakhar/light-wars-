import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {disposeTree} from '../engine/combat';
import { buildWeaponMesh, GUNSMITH_CAMERA_PRESETS } from '../engine/Weapon3DBuilder';

/**
 * Interactive 3D PBR Weapon Showcase used on Home and Gunsmith.
 * Supports smooth touch/pointer drag 360° orbit and animated Gunsmith camera focus
 * when selecting WHOLE GUN / MUZZLE / BARREL / SCOPE / TRIGGER / MAG WELL / GRIP.
 */
export default function GunPreview3D({
  weaponId = 'arx',
  finishId = 'standard',
  upgrades = {},
  focusSlot = 'whole',
  interactive = true,
  autoSpin = false,
  lowPower = false,
  reduceMotion = false,
  className = '',
  style = {},
}) {
  const mountRef = useRef(null);
  const wake = useRef(null);
  const stateRef = useRef({
    rotY: Math.PI + 0.32,
    rotX: 0.06,
    targetRotY: Math.PI + 0.32,
    targetRotX: 0.06,
    dragging: false,
    lastX: 0,
    lastY: 0,
    focusSlot,
  });

  stateRef.current.focusSlot = focusSlot;

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const width = el.clientWidth || 500;
    const height = el.clientHeight || 300;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.05, 30);
    camera.position.set(1.22, 0.16, 0.42);
    const lookTarget = new THREE.Vector3(0, 0, 0);

    // Studio lighting matching gunsmith.webp
    scene.add(new THREE.AmbientLight(0xdbeafe, 1.15));
    const keyLight = new THREE.DirectionalLight(0xfff4eb, 2.65);
    keyLight.position.set(2.8, 3.2, 2.2);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x7ff9ff, 3.45);
    rimLight.position.set(-2.5, 1.5, -2.5);
    scene.add(rimLight);
    const warmFill = new THREE.DirectionalLight(0xffb262, 1.06);
    warmFill.position.set(1.5, -1.0, 2.0);
    scene.add(warmFill);

    const pivot = new THREE.Group();
    const gun = buildWeaponMesh(weaponId, finishId, upgrades, { includeHands: false });
    pivot.add(gun);
    scene.add(pivot);

    // Scale gently by weapon size so Onyx & RPG90 both frame heroically
    const baseScale = weaponId === 'onyx' ? 1.28 : (weaponId === 'rpg90' ? 0.88 : 1.05);
    pivot.scale.setScalar(baseScale);

    const bounds = new THREE.Box3().setFromObject(gun);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3()).multiplyScalar(baseScale);
    // Use the active model's extent when zooming in on short and long props.
    const tip = gun.userData.muzzlePoint.z;
    const localFocus = {muzzle:tip+.035,barrel:tip*.64,scope:0,trigger:.08,
      grip:weaponId==='onyx' ? .21 : .15,magWell:weaponId==='onyx' ? .06 : -.07};
    const camGoal = new THREE.Vector3();
    const tgtGoal = new THREE.Vector3();
    let rafId = 0, last = -Infinity;
    const reduce=reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();

    // Stop requesting frames when the preview settles. Drag, focus and resize wake it.
    let first = true;
    const request = () => { if (!rafId) rafId=requestAnimationFrame(animate); };
    wake.current=request;
    const animate = () => {
      rafId=0;
      const now=performance.now();
      if(!stateRef.current.dragging && now-last<(lowPower?48:22)) return request();
      last=now;
      const dt = Math.min(0.07, clock.getDelta());
      const t = clock.elapsedTime;
      const st = stateRef.current;

      if (autoSpin && !reduce && !st.dragging) {
        st.targetRotY += dt * .117 * Math.cos(t*.49);
        keyLight.position.z=1.7+Math.sin(t*.94)*2.3;
      }

      const spin = reduce ? 1 : 1-Math.exp(-dt*6);
      st.rotY += (st.targetRotY - st.rotY) * spin;
      st.rotX += (st.targetRotX - st.rotX) * spin;

      pivot.rotation.y = st.rotY;
      pivot.rotation.x = st.rotX + (autoSpin ? -.18 : -.08);
      pivot.position.y = reduce ? 0 : Math.sin(t * 1.6) * 0.012;

      const preset = GUNSMITH_CAMERA_PRESETS[st.focusSlot] || GUNSMITH_CAMERA_PRESETS.whole;
      if (st.focusSlot === 'whole') {
        const distance = Math.max(size.y, size.z / camera.aspect) * (autoSpin ? 2.07 : 1.89);
        tgtGoal.copy(center).multiplyScalar(baseScale).applyQuaternion(pivot.quaternion);
        camGoal.set(1, .23, -.13).setLength(distance).add(tgtGoal);
      } else {
        tgtGoal.set(0, preset.target[1],localFocus[st.focusSlot] ?? 0)
          .multiplyScalar(baseScale).applyQuaternion(pivot.quaternion);
        camGoal.set(.55,.11,-.14).add(tgtGoal);
      }
      const blend=first||reduce ? 1 : 1-Math.exp(-dt*9);
      first=false;
      camera.position.lerp(camGoal, blend);
      lookTarget.lerp(tgtGoal, blend);
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);
      if ((autoSpin && !reduce) || Math.abs(st.rotY-st.targetRotY)+Math.abs(st.rotX-st.targetRotX)>.0002 ||
          camera.position.distanceToSquared(camGoal)>1e-8 || lookTarget.distanceToSquared(tgtGoal)>1e-8) request();
    };
    animate();

    const onResize = () => {
      if (!el) return;
      const w = el.clientWidth || 500;
      const h = el.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      request();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);

      wake.current=null;
      disposeTree(scene);
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [weaponId, finishId, JSON.stringify(upgrades), autoSpin, lowPower, reduceMotion]);

  // Reset nice 3/4 view angle when changing Gunsmith part focus
  useEffect(() => {
    wake.current?.();
    if (focusSlot === 'whole') {
      stateRef.current.targetRotY = Math.PI + (autoSpin ? .48 : .25);
      stateRef.current.targetRotX = 0.05;
    } else {
      stateRef.current.targetRotY = Math.PI + 0.12;
      stateRef.current.targetRotX = 0.04;
    }
  }, [focusSlot]);

  const handlePointerDown = (e) => {
    if (!interactive) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    stateRef.current.dragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e) => {
    if (!interactive || !stateRef.current.dragging) return;
    wake.current?.();
    const dx = e.clientX - stateRef.current.lastX;
    const dy = e.clientY - stateRef.current.lastY;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.targetRotY += dx * 0.012;
    stateRef.current.targetRotX = Math.max(-0.55, Math.min(0.55, stateRef.current.targetRotX + dy * 0.008));
  };

  const handlePointerUp = () => {
    stateRef.current.dragging = false;
  };

  return (
    <div
      ref={mountRef}
      className={className}
      style={{ width: '100%', height: '100%', touchAction: 'none', cursor: interactive ? 'grab' : 'default', ...style }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
    />
  );
}
