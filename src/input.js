export class Input{
 constructor(){
  this.state={accelerate:false,brake:false,left:false,right:false,handbrake:false};
  this.map={KeyW:'accelerate',ArrowUp:'accelerate',KeyS:'brake',ArrowDown:'brake',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'handbrake'};
  addEventListener('keydown',e=>{const k=this.map[e.code];if(k){this.state[k]=true;e.preventDefault();}});
  addEventListener('keyup',e=>{const k=this.map[e.code];if(k){this.state[k]=false;e.preventDefault();}});
  addEventListener('blur',()=>this.clear());
  document.querySelectorAll('[data-control]').forEach(btn=>{
   const key=btn.dataset.control;
   const down=e=>{e.preventDefault();this.state[key]=true;};
   const up=e=>{e.preventDefault();this.state[key]=false;};
   btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);
   btn.addEventListener('pointercancel',up);btn.addEventListener('pointerleave',up);
  });
 }
 clear(){Object.keys(this.state).forEach(k=>this.state[k]=false);}
}