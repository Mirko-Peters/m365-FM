import {home,LANGS} from './public/lang.js';
const bundle='fm.m365.mvprush';
export const activity='/.well-known/assetlinks.json';
export const universal='/.well-known/apple-app-site-association';

// Do not associate a demonstration signing key or a placeholder team.
// These identifiers come from the Play App Signing and Apple Developer portals.
export function associations(env,path){
 if(path===activity){
  const values=String(env.MVP_ANDROID_CERT_SHA256||'').trim().toUpperCase().split(/[\s,]+/);
  const certs=[...new Set(values)];
  if(certs.length>4||certs.some(x=>!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(x)||new Set(x.split(':')).size<2))return null;
  return [{relation:['delegate_permission/common.handle_all_urls'],target:{
   namespace:'android_app',package_name:bundle,sha256_cert_fingerprints:certs
  }}];
 }
 if(path===universal){
  const prefix=String(env.MVP_APPLE_APP_ID_PREFIX||'').trim();
  if(!/^[A-Z0-9]{10}$/.test(prefix)||/^(.)\1+$/.test(prefix))return null;
  const paths=Object.keys(LANGS).flatMap(l=>['cards/*','card/*','play/','challenge/*','win/*'].map(k=>({'/':home(l)+k})));
  return {applinks:{details:[{appIDs:[prefix+'.'+bundle],components:paths}]}};
 }
 return null;
}
