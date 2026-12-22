// Standalone evaluator for the pinned 256x256 MediaPipe Selfie Segmentation
// model. No face recognition, feature storage or network inference. Output
// is a single foreground opacity per pixel, only used for the current card.
// See /licenses/MediaPipe.txt. Shape and operator assumptions are specific to
// this exact model. No third-party scripts, eval or WebAssembly needed.
const digest='sha256-jRO3+udK9iXGQSJoE2FqIRe9a8oZ6zt1V0Yh/AhVfyc=';
let weights;
export async function foreground(rgba){
 if(!weights)weights=fetch('/silhouette.tflite',{integrity:digest}).then(async r=>{
   if(!r.ok)throw Error('Missing segmentation weights');
   const bytes=await r.arrayBuffer();
   if(bytes.byteLength!==249024)throw Error('Wrong model size');
   return compile(bytes);
 });
 return (await weights)(rgba);
}
const half=v=>(v>>15?-1:1)*((v&1023)/1024+((v>>10)&31?1:0))*2**(Math.max(1,(v>>10)&31)-15);
// Only read tables and vectors from the bundled, integrity-checked FlatBuffer.
export function compile(bytes){
 const f=new DataView(bytes);
 const u16=k=>f.getUint16(k,true),i32=k=>f.getInt32(k,true);
 const field=(ptr,n)=>{
   const vt=ptr-i32(ptr),slot=4+2*n;
   const shift=slot<u16(vt)?u16(vt+slot):0;
   return shift?ptr+shift:0;
 };
 const uint=(ptr,n)=>field(ptr,n)?i32(field(ptr,n)):0;
 const vec=(ptr,n,unit=4)=>{
   const offset=field(ptr,n);
   if(!offset)return [];
   const start=offset+i32(offset);
   return Array.from({length:i32(start)},(_,i)=>start+4+i*unit);
 };
 const list=(ptr,n)=>vec(ptr,n).map(k=>k+i32(k));
 const root=i32(0),graph=list(root,2)[0],buffers=list(root,4);
 const tensors=list(graph,0).map(ptr=>({shape:vec(ptr,0).map(i32),buffer:buffers[uint(ptr,2)]}));
 const nodes=[];
 for(const ptr of list(graph,3)){
   const op=uint(ptr,0),args=vec(ptr,1).map(i32),out=vec(ptr,2).map(i32)[0];
   if(op===10){
     const key=field(tensors[args[0]].buffer,0),data=key+i32(key);
     const fp16=new Uint16Array(bytes,data+4,i32(data)/2);
     tensors[out].value=Float32Array.from(fp16,half);
   }else{
     const [a,b,c]=args.map(i=>tensors[i]),y=tensors[out];
     y.value=new Float32Array(y.shape.reduce((x,k)=>x*k,1));
     nodes.push({op,a,b,c,y});
   }
 }
 const input=tensors[0].value=new Float32Array(256*256*3);
 return pixels=>{
   for(let p=0,q=0;p<pixels.length;p+=4){
     input[q++]=pixels[p]/255;input[q++]=pixels[p+1]/255;input[q++]=pixels[p+2]/255;
   }
   for(const node of nodes)process(node);
   return tensors[249].value;
 };
}
function process({op,a,b,c,y}){
 const x=a.value,v=b?.value,out=y.value,n=out.length,s=a.shape[1],d=a.shape[3],w=y.shape[1],channels=y.shape[3];
 switch(op){
 case 0:
  if(s===w)return dense(x,v,c.value,out,d,channels);
  return first(x,v,c.value,out);
 case 1:
  for(let i=0;i<n;i++)out[i]=x[i]*Math.min(6,Math.max(0,x[i]+3))/6;
  return;
 case 2:
  for(let i=0;i<n;i++)out[i]=Math.max(0,x[i]);
  return;
 case 3:return depth(x,v,c.value,out,s,d,w,b.shape[1]);
 case 4:
  out.fill(0);
  for(let p=0;p<x.length;p+=d)for(let k=0;k<d;k++)out[k]+=x[p+k];
  for(let k=0;k<d;k++)out[k]/=s*s;
  return;
 case 5:
  for(let i=0;i<n;i++)out[i]=1/(1+Math.exp(-x[i]));
  return;
 case 6:
  for(let p=0;p<n;p+=d)for(let k=0;k<d;k++)out[p+k]=x[p+k]*v[k];
  return;
 case 7:
  for(let i=0;i<n;i++)out[i]=x[i]+v[i];
  return;
 case 8:return expand(x,out,s,d,w);
 case 9:
  // 2x2 stride-2 transposed convolution, one output channel.
  for(let row=0;row<s;row++)for(let col=0;col<s;col++){
   const k=(row*s+col)*d;
   for(let v1=0;v1<4;v1++){
     let sum=c.value[0];for(let j=0;j<d;j++)sum+=x[k+j]*v[v1*d+j];
     out[(2*row+(v1>>1))*w+col*2+(v1&1)]=sum;
   }
  }
  return;
 default:throw Error('Unsupported layer');
 }
}
function dense(x,f,b,y,depth,n){
 // All 1x1 input channel counts in this network are multiples of eight.
 for(let p=0,r=0;p<x.length;p+=depth){
  for(let q=0,o=0;q<n;q++,o+=depth){
    let t=b[q];
    for(let i=0;i<depth;i+=8){
      const a=i+p,k=i+o;
      t+=x[a]*f[k]+x[a+1]*f[k+1]+x[a+2]*f[k+2]+x[a+3]*f[k+3]+
        x[a+4]*f[k+4]+x[a+5]*f[k+5]+x[a+6]*f[k+6]+x[a+7]*f[k+7];
    }
    y[r++]=t;
  }
 }
}
function first(x,f,b,y){
 let p=0;
 for(let r=0;r<256;r+=2)for(let c=0;c<256;c+=2)for(let o=0;o<16;o++){
  let t=b[o];
  for(let j=0;j<3&&r+j<256;j++){
    const base=((r+j)*256+c)*3,filter=o*27+j*9;
    for(let k=0;k<(c===254?6:9);k++)t+=x[base+k]*f[filter+k];
  }
  y[p++]=t;
 }
}
function depth(x,f,b,y,s,d,w,k){
 const step=s/w,pad=(k-step)>>1;
 let dest=0;
 for(let r=-pad;r<w*step-pad;r+=step)for(let c=-pad;c<w*step-pad;c+=step){
  y.set(b,dest);
  for(let j=Math.max(0,-r);j<k&&r+j<s;j++){
   let src=((r+j)*s+Math.max(0,c))*d,filter=(j*k+Math.max(0,-c))*d;
   for(let i=Math.max(0,-c);i<k&&c+i<s;i++,src+=d,filter+=d)
    for(let z=0;z<d;z++)y[dest+z]+=x[src+z]*f[filter+z];
  }
  dest+=d;
 }
}
function expand(x,y,s,d,w){
 let p=0;
 for(let r=0;r<w;r++)for(let c=0;c<w;c++){
  const a=Math.max(0,r/2-.25),b=Math.max(0,c/2-.25);
  const h=Math.floor(a),i=Math.floor(b),k=a-h,v=b-i;
  let tl=(h*s+i)*d,tr=tl+(i<s-1?d:0),bt=h<s-1?s*d:0;
  for(let j=0;j<d;j++,tl++,tr++)
    y[p++]=(x[tl]*(1-v)+v*x[tr])*(1-k)+(x[tl+bt]*(1-v)+v*x[tr+bt])*k;
 }
}
