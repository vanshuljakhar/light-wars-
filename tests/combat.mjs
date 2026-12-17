import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WEAPONS, WEAPON_LIST, computeWeaponStats, PART_SLOTS } from '../app/src/data/gameData.js';
import { buildWeaponMesh } from '../app/src/engine/Weapon3DBuilder.js';
import { nextShot, selectOpponent, disposeTree } from '../app/src/engine/combat.js';

test('automatic shots track time without accumulating a stall backlog', () => {
  for (const fps of [30,60,90,120]) for (const w of Object.values(WEAPONS).filter(w=>w.fireMode==='auto')) {
    let deadline=0, shots=0;
    const interval=60000/w.baseStats.fireRate;
    for(let f=0; f<fps*10; f++) {
      const next=nextShot(f*1000/fps,deadline,interval,f>0);
      if(next!==null){deadline=next; shots++;}
    }
    assert.ok(Math.abs(shots-w.baseStats.fireRate/6)<=2, w.id+' '+fps+' '+shots);
    assert.ok(nextShot(20000, deadline, interval, true)>=20000+interval/2);
  }
});

test('tracking uses only living opponents, latest headings and team rules',()=>{
  const players=['me','friend','rival','other'].map((id,i)=>({id,alive:true,team:i<2?'red':'blue',seenAt:100,compass:[0,181,170,182][i]}));
  const target = (vision,now=200)=> selectOpponent(players,'me','teams',vision,359,now,18)?.id;
  assert.equal(target(null),'other');
  assert.equal(target('friend'),undefined);
  assert.equal(target(null,2000),undefined);
  assert.equal(target('rival',2000),'rival');
  players[3].alive=false;
  assert.equal(target('other'),undefined);
  assert.equal(target('detected_person'),'rival');
});

test('seven models render finite geometry at base and max tiers with and without hands',()=>{
  assert.equal(WEAPON_LIST.length,7);
  for(const id of WEAPON_LIST){
    const max = Object.fromEntries(PART_SLOTS.map(slot=>[slot,WEAPONS[id].parts[slot].maxTier]));
    const base = computeWeaponStats(id,max,true);
    assert.deepEqual(base,WEAPONS[id].baseStats);
    assert.ok(computeWeaponStats(id,max).fireRate>base.fireRate);
    for(const upgrades of [{},max]) for(const includeHands of [true,false]){
      const mesh=buildWeaponMesh(id,'standard',upgrades,{includeHands});
      let calls=0;
      mesh.traverse(obj=>{
        if(!obj.geometry)return;
        calls++;
        obj.geometry.computeBoundingSphere();
        assert.ok(Number.isFinite(obj.geometry.boundingSphere.radius));
      });
      assert.ok(calls>1 && calls<32, id+' '+calls);
      disposeTree(mesh);
    }
  }
});
