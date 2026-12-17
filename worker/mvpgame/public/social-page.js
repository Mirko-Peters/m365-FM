import {ink} from './ink.js';
import {language} from './lang.js';
import {printClicks} from './photo-post.js';
ink(document);
language().then(printClicks).catch(printClicks);
