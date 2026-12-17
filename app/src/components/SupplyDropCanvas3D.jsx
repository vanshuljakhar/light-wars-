import React, { useEffect, useRef } from 'react';
import { disposeTree } from '../engine/combat';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import * as THREE from 'three';
import { RARITIES } from '../data/gameData';

/**
 * 3D Metallic Supply Drop Chest on a circular pedestal matching supply-drop.webp 1:1.
 * Features glowing rarity seam, shake tension buildup, and animated lid-opening light beam!
 */
export default function SupplyDropCanvas3D({ rarity = 'legendary', stage = 'ready', settings = {} }) {
  const mountRef = useRef(null);
  const redraw=useRef(null);
  useEffect(()=>{redraw.current?.()},[stage]);
  const stageRef = useRef(stage);
  stageRef.current = stage;

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const rCfg = RARITIES[rarity] || RARITIES.legendary;

    const w = el.clientWidth || 500;
    const h = el.clientHeight || 300;
    const low=settings.graphics==='battery';
    const reduce=settings.reducedMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !low });
    renderer.setPixelRatio(low?1:Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 30);
    camera.position.set(1.52, 1.53, 3.34);
    camera.lookAt(0, 0.25, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim=new THREE.DirectionalLight(0x66e5ff,3);
    rim.position.set(-2,3,-4);
    scene.add(rim);
    const glowColor = new THREE.Color(rCfg.color);
    const innerLight = new THREE.PointLight(glowColor, 5, 6);
    innerLight.position.set(0, 0.52, 0.2);
    scene.add(innerLight);

    // Circular metallic pedestal with glowing rarity trim ring
    const pedGroup = new THREE.Group();
    const pedBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.38, 1.48, 0.12, 36),
      new THREE.MeshStandardMaterial({ color: 0x3f4756, metalness: 0.85, roughness: 0.28 })
    );
    pedBase.position.y = -0.1;
    pedGroup.add(pedBase);
    const pedTop = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.24, 0.06, 36),
      new THREE.MeshStandardMaterial({ color: glowColor, metalness: 0.72, roughness: 0.22, emissive: glowColor, emissiveIntensity: 0.45 })
    );
    pedTop.position.y = -0.02;
    pedGroup.add(pedTop);
    const pedRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.032, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.9, roughness: 0.2 })
    );
    pedRing.rotation.x = Math.PI / 2;
    pedRing.position.y = -0.02;
    pedGroup.add(pedRing);
    scene.add(pedGroup);

    // Metallic tactical crate body
    const chestGroup = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, metalness: 0.54, roughness: 0.26 });
    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.52, roughness: 0.34 });
    const glowMat = new THREE.MeshBasicMaterial({ color: glowColor });

    const bottomBox = new THREE.Mesh(new RoundedBoxGeometry(1.48,.56,.96,2,.035), steelMat);
    bottomBox.position.y = 0.28;
    chestGroup.add(bottomBox);

    // Corner reinforcements
    for (const sx of [-0.72, 0.72]) {
      for (const sz of [-0.46, 0.46]) {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.58, 0.12), darkSteel);
        pillar.position.set(sx, 0.28, sz);
        chestGroup.add(pillar);
      }
    }

    // Glowing energy seam across chest front!
    const seam = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.055, 0.99), glowMat);
    seam.position.y = 0.56;
    chestGroup.add(seam);

    // Articulated hinged lid
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.58, -0.48);
    const lidBox = new THREE.Mesh(new RoundedBoxGeometry(1.5,.34,.98,2,.045), steelMat);
    lidBox.position.set(0, 0.17, 0.48);
    lidPivot.add(lidBox);
    const lidCap = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.10, 0.74), darkSteel);
    lidCap.position.set(0, 0.36, 0.48);
    lidPivot.add(lidCap);
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.08), glowMat);
    latch.position.set(0, 0.08, 0.98);
    lidPivot.add(latch);
    chestGroup.add(lidPivot);

    // Vertical light beam when opening
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.42, 3.2, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: glowColor, transparent: true, opacity: 0, side: THREE.DoubleSide })
    );
    beam.position.y = 1.9;
    chestGroup.add(beam);

    const plate=(group,mat,x,y,z,w,h,d,tilt=0)=>{
      const shape=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,1,.013),mat);
      shape.position.set(x,y,z);shape.rotation.z=tilt;group.add(shape);
    };
    const badge=new THREE.MeshStandardMaterial({color:0xffb04b,metalness:.4,roughness:.26});
    plate(chestGroup,darkSteel,0,.27,.491,1.13,.38,.05);
    for(let k=-1;k<=1;k++)plate(chestGroup,glowMat,k*.103,.275,.521,.062,.22,.021,-.36);
    for(const side of [-1,1]){
      plate(chestGroup,badge,side*.55,.28,0,.075,.59,1.08);
      plate(lidPivot,badge,side*.55,.19,.47,.077,.41,1.065);
      for(let k=0;k<4;k++)plate(chestGroup,darkSteel,.751*side,.148+k*.082,0,.028,.043,.67);
      plate(lidPivot,glowMat,side*.36,.166,.98,.18,.033,.031);
    }
    scene.add(chestGroup);

    let rafId = 0;
    const clock = new THREE.Clock();
    let lidAngle = 0,last=-Infinity;

    const animate = () => {
      if(!reduce)rafId = requestAnimationFrame(animate);
      const now=performance.now();
      if(!reduce && now-last<(low?48:23))return;
      last=now;
      const dt = Math.min(0.07, clock.getDelta());
      const t = clock.elapsedTime;
      const st = stageRef.current;

      if (st === 'ready') {
        chestGroup.position.y = Math.sin(t * 2.1) * 0.02;
        chestGroup.rotation.z = 0;
        lidAngle += (0.14 - lidAngle) * 0.08;
        innerLight.intensity = 4.5 + Math.sin(t * 4) * 1.2;
        beam.material.opacity = 0.08 + Math.sin(t * 3) * 0.04;
      } else if (st === 'opening') {
        chestGroup.position.y = Math.sin(t * 36) * 0.035;
        chestGroup.rotation.z = Math.sin(t * 48) * 0.045;
        lidAngle += (-1.35 - lidAngle) * Math.min(1, dt * 6);
        innerLight.intensity = 12;
        beam.material.opacity = Math.min(0.75, beam.material.opacity + dt * 2.2);
      } else {
        chestGroup.position.y = 0;
        chestGroup.rotation.z = 0;
        lidAngle += (-1.55 - lidAngle) * 0.1;
        innerLight.intensity = 8;
        beam.material.opacity = 0.45 + Math.sin(t * 4) * 0.1;
      }
      if(reduce){
        chestGroup.position.y=0;chestGroup.rotation.z=0;
        lidAngle=st==='ready'?0:-1.55;
        innerLight.intensity=4;
        beam.material.opacity=0;
      }else chestGroup.rotation.y=.18*Math.sin(.92*t);
      lidPivot.rotation.x = lidAngle;
      if(!reduce)pedGroup.rotation.y += dt * 0.25;

      renderer.render(scene, camera);
    };
    redraw.current=reduce?animate:null;
    animate();

    const onResize = () => {
      if (!el) return;
      const nw = el.clientWidth || 500;
      const nh = el.clientHeight || 300;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
      redraw.current?.();
    };
    window.addEventListener('resize', onResize);

    return () => {
      redraw.current=null;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      disposeTree(scene);
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [rarity,settings.reducedMotion,settings.graphics]);

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} />;
}
