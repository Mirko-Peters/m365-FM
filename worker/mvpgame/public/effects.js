// The art is static. The moving parts are original sparks, burst lines,
// typographic impact marks and the foil of the unopened pack.
import {tr} from './lang.js';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let context;
export function sound(kind,on){
 if(!on)return;
 try{
  context??=new AudioContext();
  if(context.state==='suspended')context.resume().catch(()=>{});
  const tones={click:[365],shuffle:[380,480],rare:[390,523,659,784,1047],up:[525,660,780],
   strike:[180,90,54],win:[520,650,780,1040],loss:[278,239,197],pack:[220,335,494,660,880]};
  (tones[kind]||tones.click).forEach((freq,i)=>{
   const signal=context.createOscillator(),gain=context.createGain();
   const time=context.currentTime+i*(kind==='click'?.025:.072);
   signal.type=kind==='strike'?'sawtooth':kind==='shuffle'?'sine':'triangle';
   signal.frequency.setValueAtTime(freq,time);
   const length=kind==='click'?.055:kind==='shuffle'?.08:.22;
   signal.frequency.exponentialRampToValueAtTime(Math.max(28,freq*(kind==='strike'?.55:1.04)),time+length);
   gain.gain.setValueAtTime(.0002,time);
   gain.gain.exponentialRampToValueAtTime(kind==='strike'?.024:.062,time+.01);
   gain.gain.exponentialRampToValueAtTime(.0001,time+length);
   signal.connect(gain);gain.connect(context.destination);signal.start(time);signal.stop(time+length+.03);
  });
 }catch{}
}
export function sparkle(type='win',point){
 if(reduce.matches||document.body.classList.contains('reduced'))return;
 const pane=document.querySelector('dialog[open]');
 let host=document.getElementById('effects');
 if(pane){
   host=pane.querySelector('.fx-inside')||document.createElement('div');
   host.className='fx-inside';host.setAttribute('aria-hidden','true');pane.append(host);
 }
 const canvas=document.createElement('canvas');
 const width=innerWidth,height=innerHeight,ratio=Math.min(devicePixelRatio,2);
 const x=point?.x||width/2,y=point?.y||height*.47;
 canvas.width=width*ratio;canvas.height=height*ratio;host.append(canvas);
 const g=canvas.getContext('2d');g.scale(ratio,ratio);
 const colors=['#ffde28','#fff','#36eeff','#ff3c8b','#92ffb5','#d0a6ff'];
 const burst=type==='hit'||type==='counter';
 const size=burst?100:type==='small'?44:148;
 const parts=Array.from({length:size},(_,i)=>{
   const r=Math.random(),a=(Math.random()-.5)*(burst?2*Math.PI:3.65)-Math.PI/2;
   return {vx:Math.cos(a)*(r*625+165),vy:Math.sin(a)*(r*720+150),color:colors[i%colors.length],
    scale:Math.random()*.7+.45,turn:Math.random()*6,rot:Math.random()*12-6,phase:Math.random()*.1};
 });
 const start=performance.now(),life=burst?.64:1.62;
 function frame(now){
   const t=(now-start)/1000;
   g.clearRect(0,0,width,height);
   if(t>life){canvas.remove();return;}
   if(burst&&t<.42){
     g.save();g.translate(x,y);
     g.globalAlpha=Math.max(0,1-t/.42);
     const d=95+380*t;
     for(let i=0;i<34;i++){
       g.rotate(Math.PI*2/34);g.fillStyle=colors[i%3];
       g.beginPath();g.moveTo(-2,d*.74);g.lineTo(3,d*.84);g.lineTo(1,d*(i%2?1.9:1.27));g.fill();
     }
     g.restore();
   }
   for(const p of parts){
     const dt=t-p.phase;
     if(dt<0)continue;
     const a=burst?dt*.84:(1-Math.exp(-1.22*dt))/1.22;
     const px=x+p.vx*a,py=y+p.vy*a+(burst?130:390)*dt*dt;
     if(py>height+40)continue;
     g.save();g.translate(px,py);g.rotate(p.turn+p.rot*dt);g.fillStyle=p.color;
     g.globalAlpha=Math.min(1,(life-t)*3);
     g.scale(p.scale,Math.cos(dt*10)*p.scale);
     if(p.turn<2.1){
       g.beginPath();g.moveTo(0,-10);g.lineTo(2,-2);g.lineTo(9,0);g.lineTo(2,2);
       g.lineTo(0,10);g.lineTo(-2,2);g.lineTo(-9,0);g.lineTo(-2,-2);g.fill();
     }else g.fillRect(-3,-8,6,16);
     g.restore();
   }
   requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
 if(burst){
   const shout=document.createElement('span');
   shout.className='sfx';shout.textContent=type==='counter'?tr('Konter!'):'BAM!';
   host.append(shout);setTimeout(()=>shout.remove(),720);
 }
}
