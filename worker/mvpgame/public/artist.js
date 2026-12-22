// The art pass works on a single static texture. A silhouette, contour inks,
// a small palette of flat tones and Ben-Day dots give each new edition the
// same visual language as the illustrated cards. No portrait is uploaded.
import {foreground} from './silhouette.js';
const w=384,total=w*w;
const clamp=(v,lo=0,hi=1)=>v<lo?lo:v>hi?hi:v;
function texture(bitmap,n){
 const s=Math.min(bitmap.width,bitmap.height),ctx=new OffscreenCanvas(n,n).getContext('2d',{willReadFrequently:true});
 ctx.imageSmoothingQuality='high';
 ctx.fillStyle='#7581b9';ctx.fillRect(0,0,n,n);
 ctx.drawImage(bitmap,(bitmap.width-s)/2,(bitmap.height-s)*.35,s,s,0,0,n,n);
 return ctx;
}
// Drop isolated mask noise before outlining. A stray pixel should never
// become a conspicuous white ring when the card is enlarged.
function clean(alpha){
 const n=256,limit=n*n,seen=new Uint8Array(limit);
 const queue=new Int32Array(limit);
 let total=0,top=0;
 for(let i=0;i<limit;i++)if(alpha[i]>.47)total++;
 const min=Math.max(80,total*.025);
 for(let start=0;start<limit;start++){
   if(seen[start]||alpha[start]<=.47)continue;
   seen[start]=1;queue[0]=start;
   let first=0,last=1;
   const visit=x=>{if(!seen[x]&&alpha[x]>.47){seen[x]=1;queue[last++]=x;}};
   while(first<last){
    const i=queue[first++],x=i%256;
    if(x>0)visit(i-1);if(x<255)visit(i+1);
    if(i>=256)visit(i-256);if(i+256<limit)visit(i+256);
   }
   if(last<min)for(let i=0;i<last;i++)alpha[queue[i]]=0;
 }
 for(let i=0;i<256*90;i++)if(alpha[i]>.47)top++;
 // Very tightly cropped images need the bottom edge of the source.
 return clamp((top/(256*90)-.43)/.25);
}
function contour(alpha){
 if(!alpha)return null;
 const sum=alpha.reduce((c,v)=>c+v,0)/65536;
 if(!(sum>.035&&sum<.993))return null;
 const m=new Float32Array(total);
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
   const u=x*255/(w-1),v=y*255/(w-1),i=u|0,j=v|0;
   const a=j*256+i,b=i===255?a:a+1,c=j===255?0:256;
   const f=u-i,g=v-j;
   m[y*w+x]=((1-f)*alpha[a]+f*alpha[b])*(1-g)+((1-f)*alpha[a+c]+f*alpha[b+c])*g;
 }
 // Signed distance to the outline, limited to a narrow strip.
 const dist=new Float32Array(total);
 for(let i=0;i<total;i++)dist[i]=m[i]>.47?24:-24;
 const step=(i,j,cost)=>{
  const a=dist[i],b=dist[j];
  if(a<0)dist[i]=b>=0?-.5:Math.max(a,b-cost);
  else dist[i]=b<0?.5:Math.min(a,b+cost);
 };
 for(let i=w+1;i<total;i++){step(i,i-1,1);step(i,i-w,1);step(i,i-w-1,1.4);if(i+1<total)step(i,i-w+1,1.4);}
 for(let i=total-w-2;i>=0;i--){step(i,i+1,1);step(i,i+w,1);step(i,i+w+1,1.4);if(i)step(i,i+w-1,1.4);}
 return dist;
}
function tones(pixels){
 // A small edge-aware, separable smoothing kernel clears blocks and camera
 // grain without losing glasses, hair, eyes or the outline of a smile.
 const bw=new Float32Array(total),p=new Float32Array(pixels),tmp=new Float32Array(pixels.length);
 for(let i=0,j=0;i<total;i++,j+=4)bw[i]=p[j]*.299+p[j+1]*.587+p[j+2]*.114;
 const weight=Array.from({length:257},(_,i)=>Math.exp(-i*i/1110));
 function pass(src,dest,step){
  for(let i=3*w;i<total-3*w;i++){
    let r=0,g=0,b=0,sum=0;
    for(let d=-3;d<=3;d++){
      const n=i+d*step,j=n*4;
      const v=weight[Math.abs(bw[i]-bw[n])|0]*(d===0?1:Math.abs(d)===1?.92:Math.abs(d)===2?.75:.4);
      r+=src[j]*v;g+=src[j+1]*v;b+=src[j+2]*v;sum+=v;
    }
    const j=i*4;
    dest[j]=r/sum;dest[j+1]=g/sum;dest[j+2]=b/sum;
  }
 }
 pass(p,tmp,1);pass(tmp,p,w);pass(p,tmp,1);pass(tmp,p,w);
 const soft=new Float32Array(total);
 for(let i=0,j=0;i<total;i++,j+=4)soft[i]=p[j]*.299+p[j+1]*.587+p[j+2]*.114;
 return [p,bw,soft];
}
function press(img,edges){
 const px=img.data,[rgb,lum,l]=tones(px);
 let light=0,samples=0;
 for(let y=60;y<270;y+=4)for(let x=68;x<316;x+=4){
   const i=y*w+x;
   if(!edges||edges[i]>2){light+=l[i];samples++;}
 }
 const lift=clamp((115-light/(samples||1))*.32,0,22);
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
   const i=y*w+x,j=i*4;
   const d=edges?edges[i]:40;
   if(d<0){
     if(d< -7){px[j+3]=0;continue;}
     const rim=clamp(-d-3.1);
     px[j]=12+239*rim;px[j+1]=8+241*rim;px[j+2]=34+213*rim;
     px[j+3]=255*clamp(7+d);continue;
   }
   const a=clamp(i,5*w,total-5*w-1);
   const v=l[a];
   const horizontal=l[a+2]-l[a-2],vertical=l[a+w*2]-l[a-w*2];
   const gradient=Math.sqrt(horizontal*horizontal+vertical*vertical);
   const ambient=(l[a+4]+l[a-4]+l[a+4*w]+l[a-4*w]+l[a+w*3+3]+l[a+w*3-3]+l[a-w*3+3]+l[a-w*3-3])*.125;
   const detail=.48*(lum[i+1]+lum[i-1]+lum[i+w]+lum[i-w]-4*lum[i])||0;
   const line=clamp((gradient*.46+(ambient-v)*1.65+detail*.24-29)/20);
   const E=clamp((v-125)*1.13+135+lift*(1-v/255),0,255);
   const t=Math.floor((E+15)/34)*34;
   const flat=clamp(t*.75+E*.25,16,247),lightness=flat/255;
   const sat=1.25*clamp((flat+12)/92,.36,1);
   // Oblique print screen, strongest on the shadow side.
   const dotX=((x*4+y*3)%29-14),dotY=((y*4+1537-x*3)%29-14);
   const dot=clamp((1-lightness)*103-dotX*dotX-dotY*dotY,0,6)*.048;
   const k=(1-line)*(1-dot)*clamp((E-9)/34);
   const warm=1-Math.abs(2*lightness-1);
   const highlight=clamp(1.7-d)*.74;
   px[j]=(11+k*(flat+(rgb[j]-v)*sat+warm*11-11))*(1-highlight)+highlight*142;
   px[j+1]=(6+k*(flat+(rgb[j+1]-v)*sat-9))*(1-highlight)+highlight*233;
   px[j+2]=(32+k*(flat+(rgb[j+2]-v)*sat-31-warm*7))*(1-highlight)+highlight*255;
 }
}
let queue=Promise.resolve();
self.onmessage=({data})=>{
 queue=queue.then(async()=>{
   const {key,bitmap}=data;
   try{
    const thumb=texture(bitmap,256),full=texture(bitmap,w);
    const mask=await foreground(thumb.getImageData(0,0,256,256).data).catch(()=>null);
    const image=full.getImageData(0,0,w,w);
    const tight=mask?clean(mask):.36;
    press(image,contour(mask));
    full.putImageData(image,0,0);
    const done=full.canvas.transferToImageBitmap();
    self.postMessage({key,bitmap:done,tight},[done]);
   }catch{self.postMessage({key});}
   finally{bitmap.close();}
 });
};
