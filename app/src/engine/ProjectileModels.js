import * as THREE from 'three';

export function buildGrenadeMesh(type = 'grenade') {
  const g = new THREE.Group();
  const bodyColor = type === 'flashbang' ? 0xe2e8f0 : 0x4b5563;
  const glowColor = type === 'flashbang' ? 0x38bdf8 : 0xef4444;
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: bodyColor, metalness: 0.65, roughness: 0.35 })
  );
  g.add(body);
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.028, 12),
    new THREE.MeshStandardMaterial({ color: glowColor, emissive: glowColor, emissiveIntensity: 2.2 })
  );
  band.position.y = 0.025;
  g.add(band);
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.042, 0.035, 10),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.25 })
  );
  cap.position.y = 0.082;
  g.add(cap);
  return g;
}

export function buildRocketMesh() {
  const g = new THREE.Group();
  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.038, 0.34, 10),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.25 })
  );
  tube.rotation.x = Math.PI / 2;
  g.add(tube);
  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.048, 0.12, 10),
    new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 1.5 })
  );
  nose.rotation.x = -Math.PI / 2;
  nose.position.z = -0.22;
  g.add(nose);
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.045, 0.18, 8),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.9 })
  );
  flame.rotation.x = Math.PI / 2;
  flame.position.z = 0.24;
  g.add(flame);
  return g;
}

// Fictional energy pulse, shared geometry for its three tilted orbits.
export function novaOrb(){
  const orb=new THREE.Group();
  orb.add(new THREE.Mesh(new THREE.IcosahedronGeometry(.09,1),new THREE.MeshBasicMaterial({color:0xd8a6ff})));
  const orbit=new THREE.TorusGeometry(.14,.009,6,28);
  const violet=new THREE.MeshBasicMaterial({color:0x9b54ff});
  for(let i=0;i<3;i++){
    const ring=new THREE.Mesh(orbit,violet);
    ring.rotation.set(i*Math.PI/3,.6*i,0);
    orb.add(ring);
  }
  return orb;
}
