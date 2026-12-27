export class EngineAudio{
 constructor(){this.ctx=null;this.osc=null;this.gain=null;this.filter=null;this.started=false;}
 start(){if(this.started)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  this.ctx=new C();this.osc=this.ctx.createOscillator();this.osc.type='sawtooth';
  this.filter=this.ctx.createBiquadFilter();this.filter.type='lowpass';this.filter.frequency.value=280;
  this.gain=this.ctx.createGain();this.gain.gain.value=.0001;
  this.osc.connect(this.filter).connect(this.gain).connect(this.ctx.destination);this.osc.start();this.started=true;
 }
 update(amount,accelerating){if(!this.started){if(accelerating)this.start();else return;}
  if(this.ctx.state==='suspended')this.ctx.resume();
  const t=this.ctx.currentTime;this.osc.frequency.setTargetAtTime(48+amount*145+(accelerating?12:0),t,.08);
  this.filter.frequency.setTargetAtTime(230+amount*1150,t,.1);
  this.gain.gain.setTargetAtTime(.018+amount*.045,t,.12);
 }
}