
import * as THREE from 'three';

export function createWorld(scene) {
  const group = new THREE.Group();
  scene.add(group);

  const mat = (c, r = .9) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const sand = mat(0xc59b58), sand2 = mat(0xd5ad6d), road = mat(0x343638, .96), line = mat(0xf3e8c7, .65), rock = mat(0x8b6747), plant = mat(0x657044);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), sand);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -.18;
  floor.receiveShadow = true;
  group.add(floor);

  const roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(18, 600), road);
  roadMesh.rotation.x = -Math.PI / 2;
  roadMesh.position.y = -.12;
  roadMesh.receiveShadow = true;
  group.add(roadMesh);

  const marks = [];
  for (let z = -280; z < 320; z += 12) {
    for (const x of [-.16, .16]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(.12, .025, 5.2), line);
      m.position.set(x, -.09, z);
      group.add(m);
      marks.push(m);
    }
    for (const x of [-8.55, 8.55]) {
      const edge = new THREE.Mesh(new THREE.BoxGeometry(.16, .025, 12), line);
      edge.position.set(x, -.085, z);
      group.add(edge);
      marks.push(edge);
    }
  }

  const scenery = [];

  for (let i = 0; i < 32; i++) {
    const side = i % 2 ? 1 : -1;
    const z = -260 + Math.floor(i / 2) * 34;
    const x = side * (17 + Math.random() * 27);
    const dune = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), i % 3 ? sand2 : sand);
    dune.scale.set(13 + Math.random() * 10, 2 + Math.random() * 4, 24 + Math.random() * 18);
    dune.position.set(x, -1.2, z);
    dune.castShadow = true;
    group.add(dune);
    scenery.push(dune);
  }

  for (let i = 0; i < 12; i++) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(18 + Math.random() * 15, 22 + Math.random() * 20, 5), mat(i % 2 ? 0x987b61 : 0x806d60));
    m.position.set((i - 5.5) * 42, 8, -245 - Math.random() * 20);
    m.rotation.y = Math.random();
    group.add(m);
  }

  for (let i = 0; i < 95; i++) {
    const side = i % 2 ? 1 : -1;
    const z = -245 + Math.random() * 520;
    const x = side * (12 + Math.random() * 34);
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.45 + Math.random() * 1.2, 0), rock);
    r.position.set(x, -.1, z);
    r.rotation.set(Math.random(), Math.random(), Math.random());
    r.scale.y = .55 + Math.random() * .7;
    r.castShadow = true;
    group.add(r);
    scenery.push(r);

    if (i % 2 === 0) {
      const shrub = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(.07, .12, .8, 6), plant);
      stem.position.y = .35;
      shrub.add(stem);
      for (let k = 0; k < 4; k++) {
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(.12, .65, 5), plant);
        leaf.position.set((Math.random() - .5) * .45, .55, (Math.random() - .5) * .4);
        leaf.rotation.z = (Math.random() - .5) * 1.3;
        shrub.add(leaf);
      }
      shrub.position.set(x + .7, 0, z + 1);
      group.add(shrub);
      scenery.push(shrub);
    }
  }

  const clouds = [];
  for (let i = 0; i < 12; i++) {
    const c = new THREE.Group();
    for (let j = 0; j < 5; j++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .68 }));
      p.scale.set(2 + Math.random() * 2, .6 + Math.random() * .6, 1.2);
      p.position.set((j - 2) * 1.7, Math.random() * .4, Math.random() * .5);
      c.add(p);
    }
    c.position.set((Math.random() - .5) * 120, 24 + Math.random() * 20, -220 + Math.random() * 450);
    group.add(c);
    clouds.push(c);
  }

  let offset = 0;
  return {
    update(dt, velocity) {
      offset += velocity * dt;
      for (const m of marks) {
        m.position.z -= velocity * dt;
        if (m.position.z < -292) m.position.z += 600;
      }
      for (const item of scenery) {
        item.position.z -= velocity * dt;
        if (item.position.z < -300) item.position.z += 600;
      }
      for (const c of clouds) {
        c.position.x += dt * .6;
        if (c.position.x > 90) c.position.x = -90;
      }
    }
  };
}
