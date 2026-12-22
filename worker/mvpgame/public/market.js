import {ACTIONS} from './tactics.js';
import {GEAR} from './products.js';
import {productPrice} from './world.js';

// Only catalog IDs can open a listing. A deep link never purchases a card.
const sections=new Map([['#items','item'],['#blocks','block'],['#products','gear'],['#packs','packs']]);
export function shopTarget(fragment){
 if(sections.has(fragment))return {tab:sections.get(fragment)};
 const id=/^#offer=([a-z0-9-]{1,48})$/.exec(fragment)?.[1];
 if(!id)return null;
 const p=ACTIONS[id]||GEAR[id];
 if(!p)return null;
 return {id,tab:ACTIONS[id]?p.kind:'gear',modal:ACTIONS[id]?'effect':'item',topic:p.topic};
}
export const shopURL=p=>'?topic='+p.topic+'#offer='+p.id;
export function ask(s,id){
 const p=ACTIONS[id];
 if(p)return !p.single&&s.actions[id]?0:p.price;
 return productPrice(id,s.items[id]||0);
}
export function affordable(s,id){
 const cost=ask(s,id);
 return cost>0&&cost<=s.credits;
}
const span=prices=>[Math.min(...prices),Math.max(...prices)];
export function bounds(kind,topic=''){
 const actions=Object.values(ACTIONS).filter(p=>p.kind===kind&&(!topic||p.topic===topic));
 return [true,false].map(single=>span(actions.filter(p=>p.single===single).map(p=>p.price)));
}
