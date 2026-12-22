// No invitation codes, cards or identifiers are sent to a QR service.
import {copyFile} from 'node:fs/promises';
const src=new URL('./node_modules/uqr/',import.meta.url),dst=new URL('../public/',import.meta.url);
await copyFile(new URL('dist/index.mjs',src),new URL('uqr.js',dst));
await copyFile(new URL('LICENSE',src),new URL('licenses/uqr.txt',dst));
