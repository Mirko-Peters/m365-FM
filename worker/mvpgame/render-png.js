// Loaded on demand only. Cloudflare compiles this module during deployment.
import source from '@resvg/resvg-wasm/index_bg.wasm';
import {initWasm,Resvg} from '@resvg/resvg-wasm';
let initialized;
export async function png(svg,fonts){
 await (initialized??=initWasm(source));
 const doc=new Resvg(svg,{font:{fontBuffers:fonts,defaultFontFamily:'Barlow Condensed',loadSystemFonts:false}});
 let frame;
 try{frame=doc.render();return frame.asPng();}
 finally{frame?.free();doc.free();}
}
