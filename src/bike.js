
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import bikeModelUrl from './models/vintage-classic-motorcycle.glb?url';

export function createBike(scene) {
  const bike = new THREE.Group();
  scene.add(bike);

  // Keep compatibility with the existing game animation.
  bike.userData.wheels = [];
  bike.userData.rider = new THREE.Group();
  bike.add(bike.userData.rider);

  const loader = new GLTFLoader();

  loader.load(
    bikeModelUrl,
    (gltf) => {
      const model = gltf.scene;

      model.updateMatrixWorld(true);

      const bounds = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();

      bounds.getSize(size);
      bounds.getCenter(center);

      const longest = Math.max(size.x, size.z);
      if (!Number.isFinite(longest) || longest <= 0) {
        console.error('Invalid motorcycle model dimensions');
        return;
      }

      const scale = 2.5 / longest;
      model.scale.setScalar(scale);

      model.position.set(
        -center.x * scale,
        -bounds.min.y * scale,
        -center.z * scale
      );

      model.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });

      bike.add(model);
      bike.userData.model = model;
      console.log('Classic motorcycle model loaded');
    },
    undefined,
    (error) => {
      console.error('Motorcycle model failed to load:', error);
    }
  );

  return bike;
}
