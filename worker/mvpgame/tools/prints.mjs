// Export individual JPEG tiles for the social preview renderer. Original
// comic sheets stay unchanged. Personal photos are never part of the build.
import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const dir=fileURLToPath(new URL('../public/',import.meta.url));
await mkdir(dir+'prints',{recursive:true});
for(const sheet of ['crew','pets','analyst','expert','gear','enhance','deflect','junk','toolkit','cloudkit','stage','mirko','audience','medals','meeting']){
 const source=sharp(dir+'art/'+sheet+'.webp');
 const {width,height}=await source.metadata();
 const columns=sheet==='audience'?1:['stage','mirko'].includes(sheet)?2:4;
 const size=width/columns,n=columns*height/size;
 if(!Number.isInteger(n)||!Number.isInteger(size))throw Error(sheet);
 for(let i=0;i<n;i++){
  const inset=sheet==='gear'?9:4;
  const rect={left:(i%columns)*size+inset,top:Math.floor(i/columns)*size+inset,width:size-2*inset,height:size-2*inset};
  await source.clone().extract(rect).resize(columns<4?824:338,columns<4?824:338,{withoutEnlargement:true}).jpeg({quality:columns<4?93:84,mozjpeg:true}).toFile(dir+'prints/'+sheet+'-'+i+'.jpg');
 }
}
