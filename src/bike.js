import * as THREE from 'three';
export function createBike(scene){
 const bike=new THREE.Group();scene.add(bike);
 const mat=(color,metalness=0,roughness=.55)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
 const black=mat(0x101316,.45,.42),rubber=mat(0x08090a,0,.92),chrome=mat(0xbac4c8,.88,.22),red=mat(0x8f1d17,.55,.3),leather=mat(0x33231b,0,.8),glass=mat(0xffd28a,.5,.18);
 function box(parent,w,h,d,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
 function cyl(parent,r1,r2,len,m,x,y,z,rx=0,rz=Math.PI/2){const o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,len,16),m);o.position.set(x,y,z);o.rotation.x=rx;o.rotation.z=rz;o.castShadow=true;parent.add(o);return o}
 // Main chassis and engine
 cyl(bike,.13,.13,1.15,black,0,.78,-.05,Math.PI/2);
 box(bike,.48,.55,.38,black,0,.77,.03);
 const engine=new THREE.Mesh(new THREE.CylinderGeometry(.29,.29,.35,20),chrome);engine.rotation.z=Math.PI/2;engine.position.set(0,.72,.02);engine.castShadow=true;bike.add(engine);
 for(let i=0;i<5;i++)box(bike,.52,.035,.035,chrome,0,.55+i*.075,.02);
 // fuel tank
 const tank=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),red);tank.scale.set(.47,.34,.72);tank.position.set(0,1.25,.03);tank.castShadow=true;bike.add(tank);
 const tankTop= new THREE.Mesh(new THREE.SphereGeometry(1,20,12),mat(0xc6a36a,.65,.3));tankTop.scale.set(.24,.035,.5);tankTop.position.set(0,1.56,.03);bike.add(tankTop);
 // seat and rear mudguard
 const seat=box(bike,.48,.15,.82,leather,0,1.39,-.86);seat.rotation.x=-.04;
 const fender=new THREE.Mesh(new THREE.SphereGeometry(1,20,12,0,Math.PI*2,0,Math.PI/2),chrome);fender.scale.set(.48,.12,.85);fender.position.set(0,1.03,-1.1);bike.add(fender);
 // wheels, fork, suspension
 const wheels=[];
 function wheel(z){
  const g=new THREE.Group();g.position.set(0,.39,z);bike.add(g);
  const tire=new THREE.Mesh(new THREE.TorusGeometry(.39,.105,12,32),rubber);tire.rotation.y=Math.PI/2;tire.castShadow=true;g.add(tire);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.29,.025,8,32),chrome);rim.rotation.y=Math.PI/2;g.add(rim);
  cyl(g,.07,.07,.24,chrome,0,0,0,Math.PI/2);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;const spoke= new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.56,5),chrome);spoke.position.set(0,Math.sin(a)*.28,Math.cos(a)*.28);spoke.rotation.x=a;g.add(spoke);}
  wheels.push(g);return g;
 }
 wheel(1.12);wheel(-1.12);
 for(const x of [-.16,.16]){
  const fork=cyl(bike,.045,.045,1.0,chrome,x,.91,.84,.13,0);fork.rotation.x=-.16;
  cyl(bike,.025,.025,.62,black,x,1.04,-.94,0,0);
 }
 // handlebar, lamps, mirrors
 cyl(bike,.035,.035,1.0,chrome,0,1.62,.78,0,0);
 for(const x of [-.53,.53]){cyl(bike,.055,.055,.22,black,x,1.62,.78,0,0);cyl(bike,.018,.018,.38,chrome,x,1.83,.75,.2,0);}
 const lamp=new THREE.Mesh(new THREE.SphereGeometry(.19,16,12),glass);lamp.position.set(0,1.35,.97);bike.add(lamp);
 const lampRing=new THREE.Mesh(new THREE.TorusGeometry(.2,.025,8,24),chrome);lampRing.position.copy(lamp.position);bike.add(lampRing);
 const dash=box(bike,.42,.16,.2,black,0,1.76,.7);dash.rotation.x=-.2;
 // Rider: suit torso, arms, legs, helmet.
 const rider=new THREE.Group();rider.position.set(0,1.38,-.28);bike.add(rider);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.25,.48,5,10),mat(0x252d35,.05,.8));torso.position.set(0,.34,-.13);torso.rotation.x=-.38;torso.castShadow=true;rider.add(torso);
 const helmet=new THREE.Mesh(new THREE.SphereGeometry(.235,20,16),mat(0x171c22,.45,.18));helmet.position.set(0,.91,.05);helmet.scale.set(1,1.1,1.05);helmet.castShadow=true;rider.add(helmet);
 const visor=new THREE.Mesh(new THREE.SphereGeometry(.19,16,10,0,Math.PI,0,Math.PI),mat(0x6e9ba9,.7,.12));visor.position.set(0,.92,.235);visor.rotation.y=Math.PI;rider.add(visor);
 for(const s of [-1,1]){
  const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.52,4,8),mat(0x343d45));arm.position.set(s*.31,.48,.28);arm.rotation.x=1.05;arm.rotation.z=s*.38;arm.castShadow=true;rider.add(arm);
  const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.48,4,8),mat(0x171c22));leg.position.set(s*.22,-.03,-.35);leg.rotation.x=-.65;leg.rotation.z=s*.2;leg.castShadow=true;rider.add(leg);
  const boot=box(rider,.17,.13,.3,black,s*.24,-.3,-.08);
 }
 bike.userData={wheels,rider};bike.position.y=0;return bike;
}