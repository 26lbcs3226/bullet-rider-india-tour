import * as THREE from 'three';
import './style.css';
import { createBike } from './bike.js';
import { createWorld } from './world.js';
import { EngineAudio } from './audio.js';
import { Input } from './input.js';

const root = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x91c8e5);
scene.fog = new THREE.Fog(0xc9b17e, 75, 330);
const camera = new THREE.PerspectiveCamera(65, innerWidth/innerHeight, .1, 600);
camera.position.set(0,4,-9);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
root.prepend(renderer.domElement);

const hemi = new THREE.HemisphereLight(0xdaf1ff,0x9b6335,2.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe0ad,3.1);
sun.position.set(-45,75,25); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-45; sun.shadow.camera.right=45; sun.shadow.camera.top=55; sun.shadow.camera.bottom=-55; sun.shadow.bias=-.0002; scene.add(sun);

const world = createWorld(scene);
const bike = createBike(scene);
const input = new Input();
const audio = new EngineAudio();
let speed=0, steer=0, cameraMode=0, yaw=0, last=performance.now(), started=false;
const speedEl=document.querySelector('#speed'), gearEl=document.querySelector('#gear');
const cameraBtn=document.querySelector('#cameraBtn');
function reset(){speed=0;steer=0;yaw=0;bike.position.set(0,0,0);bike.rotation.set(0,0,0);bike.userData.wheels.forEach(w=>w.rotation.x=0);toast('RIDE THE DESERT HIGHWAY');}
function toast(t){const el=document.querySelector('#toast');el.textContent=t;el.style.opacity='1';clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.style.opacity='0',2600)}
function switchCamera(){cameraMode=1-cameraMode;cameraBtn.innerHTML=cameraMode?'CAM <b>1ST</b>':'CAM <b>3RD</b>';toast(cameraMode?'FIRST PERSON VIEW':'CHASE CAMERA')}
cameraBtn.addEventListener('click',switchCamera);document.querySelector('#restartBtn').addEventListener('click',reset);
addEventListener('keydown',e=>{if(e.code==='KeyC'&&!e.repeat)switchCamera();if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));});
function smooth(current,target,rate,dt){return THREE.MathUtils.damp(current,target,rate,dt)}
function animate(now){
 requestAnimationFrame(animate); const dt=Math.min((now-last)/1000,.04);last=now;
 const controls=input.state;
 if(controls.accelerate){speed+=22*dt;started=true}else speed-= (controls.brake?48:7.5)*dt;
 if(controls.brake)speed-=26*dt;
 if(controls.handbrake)speed-=55*dt;
 speed=THREE.MathUtils.clamp(speed,0,190);
 const steerTarget=(controls.left?1:0)-(controls.right?1:0);
 steer=smooth(steer,steerTarget,7,dt);
 const velocity=speed/3.6;
 yaw += steer*THREE.MathUtils.clamp(velocity/16,0,1.8)*dt;
 bike.rotation.y=smooth(bike.rotation.y,-steer*.17,8,dt);
 bike.position.x=THREE.MathUtils.clamp(bike.position.x+Math.sin(yaw)*velocity*dt*.62,-8.4,8.4);
 // Road scroll is represented by moving the world against the rider.
 world.update(dt,velocity,yaw);
 bike.userData.wheels.forEach(w=>w.rotation.x-=velocity*dt/.36);
 bike.position.y=Math.sin(now*.008)*Math.min(velocity*.0015,.045);
 bike.userData.rider.rotation.z=smooth(bike.userData.rider.rotation.z,-steer*.13,5,dt);
 const forward=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));
 let desiredPos, target;
 if(cameraMode===0){
   desiredPos=bike.position.clone().add(new THREE.Vector3(-forward.x*8,4.0,-forward.z*8));
   desiredPos.x-=Math.cos(yaw)*1.1;
   target=bike.position.clone().add(new THREE.Vector3(forward.x*5,1.15,forward.z*5));
 }else{
   desiredPos=bike.position.clone().add(new THREE.Vector3(0,1.43,0)).add(new THREE.Vector3(forward.x*.25,0,forward.z*.35));
   target=desiredPos.clone().add(new THREE.Vector3(forward.x*24,-.8,forward.z*24));
 }
 camera.position.lerp(desiredPos,1-Math.exp(-5.5*dt));camera.lookAt(target);
 speedEl.textContent=String(Math.round(speed)).padStart(3,'0');
 gearEl.textContent=speed<1?'N':String(Math.min(5,Math.floor(speed/34)+1));
 audio.update(speed/190,controls.accelerate);
 renderer.render(scene,camera);
}
requestAnimationFrame(animate);
toast('W / ↑ ACCELERATE  ·  A / D STEER');
