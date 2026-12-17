import {icon as I} from './icons.js';
import {tr} from './lang.js';
import {T,TACTICS,signature,energyLeft,strength,hasPlayed,definition,lookup} from './world.js';
import {PHASES,LABELS,ACTIONS,useLabel,signatureHint,actionSpent,expense,resolveRound,sameTopic} from './tactics.js';
import {quirk,revive} from './quirks.js';
import {GEAR,GEAR_EFFECTS} from './products.js';
import {btn,ib,esc,portrait,card,tag,title} from './view.js';
import {actionCard} from './arsenal.js';
import {salary} from './firm.js';
import {legStart} from './format.js';
const nrg=(n,max=5)=>`<span class="energy-gauge" dir="ltr">${I('Zap',17,'fill')}${Array.from({length:max},(_,i)=>`<i class="${i<n?'lit':''}"></i>`).join('')} <b>${n} / ${max}</b></span>`;
const label=x=>esc(tr(x));
export function choose(b,ui){
 if(b.phase==='hero')return {slot:ui.slot,tactic:ui.tactic};
 if(b.phase==='item')return {item:ui.item||null,boost:ui.boost};
 return {block:ui.block||null};
}
function phaseLine(b,i){
 const phase=PHASES.indexOf(b.phase),icons=['BriefcaseBusiness','Zap','ShieldCheck'];
 return `<div class="phase-line"><ol>${PHASES.map((p,k)=>`<li class="${k<phase?'done':k===phase?'current':''}" ${k===phase?'aria-current="step"':''}>
 ${I(k<phase?'Check':icons[k],18)} <span>${LABELS[p]}</span></li>`).join('')}</ol>${nrg(energyLeft(b,i))}</div>`;
}
const commit=(label,disabled)=>btn('play',I('Swords',21)+'<span>'+label+'</span>','btn primary commit','',disabled?'disabled':'');
function crewHand({s,db,ui},b,i,t,activeProject){
 const hand=b.teams[i].cards,c=hand[ui.slot],ability=c&&quirk(c.id),tool=GEAR[c?.product];
 return `<div class="battle-lower">
  <div class="hand-side"><div class="hand-title"><h3>Deine Karten</h3>
    ${activeProject?`<span class="project-tracked">${I('Target',15)} ${esc(activeProject)}</span>`:''}
    ${btn('opponent',I('Eye',16)+'<span>Gegner ansehen</span>','small-link')}
  </div>
  <div class="squad-grid hand">${hand.map((f,n)=>{
    const used=hasPlayed(b,i,n),selection=ui.slot===n,power=strength(f,t)+signature(b,i,f);
    return `<div class="hand-card ${used?'used':''} ${selection?'in-play':''}">
      ${card(db,s,f.id,{f,action:'slot',value:n,power,hint:false,attrs:'aria-pressed="'+selection+'" '+(used?'disabled':'')})}
      <span class="hand-notice">${used?I('Check',17)+'<span>Gespielt</span>':revive(b,i,n)?I('RotateCcw',16)+'<span>Wieder da!</span>':f.topics.includes(t)?I('Star',14,'fill')+' <span>Fachbonus</span> <bdi dir="ltr">+3</bdi>':esc(T[f.origin]?.name||'Special')}</span>
      ${selection?'<span class="selected-mark">'+I('Check',20)+'</span>':''}
    </div>`;
  }).join('')}</div></div>
  <aside class="pane console">
    <div class="console-label"><b>Taktik</b>${ib('duelHelp','CircleHelp','Spielregeln','round-mini','',17)}</div>
    <div class="tactics">${TACTICS.map((tactic,j)=>btn('tactic',I(tactic.icon,19)+'<span>'+tactic.name+'</span>','option '+(ui.tactic===j?'chosen':''),j,'style="--tone:'+tactic.color+'" aria-pressed="'+(ui.tactic===j)+'"')).join('')}</div>
    <p class="counter-hint"><span>${TACTICS[ui.tactic].tip}</span> <strong>+3</strong></p>
    ${c?`<div class="habit-box"><b>${I('Sparkles',16)} ${label(ability[0])}</b><span>${ability[1]}</span>
    ${signatureHint(c.id,tr)?'<small>'+esc(signatureHint(c.id,tr))+'</small>':''}
    ${tool?`<small>${esc(tool.name)} · +${tool.license} <span>${GEAR_EFFECTS[tool.effect]}</span></small>`:''}</div>
    <div class="preview"><span><span>Honorar</span> ${salary(c,b.league,s.office)} C</span>${btn('inspectOwn',I('Eye',16)+'<span>Details</span>','small-link',ui.slot)}</div>`:
     '<div class="habit-box">'+I('MousePointerClick',20)+'<span>Wähle eine Karte und eine Taktik. Beides wird gleichzeitig aufgedeckt.</span></div>'}
    ${commit(c?'Karte spielen':'Karte wählen',!c)}
  </aside>
 </div>`;
}
function sides({db},b,i,preview){
 const pair=[i,1-i];
 return `<div class="duo-preview">${pair.map(j=>{
  const m=preview.moves[j],f=b.teams[j].cards[m.slot],info=lookup(db,f.id,f.topic),t=TACTICS[m.tactic],p=preview.details[j];
  return `<div class="duo-side ${j===i?'ally':'rival'}">${portrait(info,'mini-pic')}
    <span class="duo-info"><strong class="user-text">${esc(info.name)}</strong>
    <span style="color:${t.color}">${I(t.icon,15)} <span>${t.name}</span> ${p.taktik?'+3':''}</span>
    ${m.item?`<span>${label(ACTIONS[m.item].name)} +${p.item}${preview.effects[j].combo?' ✦':''}</span>`:''}
    ${m.boost?`<span><span>Boost</span> +${p.boost}</span>`:''}
    </span><b dir="ltr">${preview.total[j]}</b>
  </div>`;
 }).join('<b class="vs-sign">VS</b>')}</div>`;
}
function actions(ctx,b,i){
 const {ui}=ctx,k=b.phase,enhance=k==='item',pick=b.picks[i],f=b.teams[i].cards[pick.slot],n=energyLeft(b,i);
 const move={boost:0,item:null,block:null,...pick,...choose(b,ui)},cost=expense(f,move),remaining=n-cost;
 const list=b.teams[i].kit[k],chosen=ACTIONS[move[k]];
 const preview=resolveRound(b,b.picks.map((p,j)=>j===i?move:{boost:0,item:null,block:null,...p}));
 const e=preview.effects[i];
 return `<div class="battle-lower stage-${k}">
  <div class="hand-side">
    ${sides(ctx,b,i,preview)}
    <div class="hand-title"><h3>${enhance?'Items':'Blocks'}</h3><span class="preview-caption">${I('Eye',16)}<span>Vorschau ohne Gegenzug</span></span></div>
    <div class="action-hand" style="--cards:${Math.max(list.length,3)}">${list.map(id=>{
      const a=ACTIONS[id],used=actionSpent(b,i,id),active=move[k]===id,match=sameTopic(a,f);
      const expensive=expense(f,{...move,[k]:id})>n;
      return `<div class="hand-card ${used?'used':''} ${active?'in-play':''}">
       ${actionCard(id,{action:'pickAction',attrs:'aria-pressed="'+active+'" '+(used||expensive?'disabled':'')})}
       ${btn('effect',I(used?'Check':expensive?'Lock':match?'Star':'Info',15,match?'fill':'')+'<span>'+(used?'Gespielt':expensive?'Energie fehlt':match?'Fachbonus':'Details')+'</span>','hand-notice',id)}
       ${active?'<span class="selected-mark">'+I('Check',20)+'</span>':''}
      </div>`;
    }).join('')||'<p>Keine Karten im Deck.</p>'}</div>
  </div>
  <aside class="pane console">
   <div class="console-label"><b>${LABELS[k]}</b>${ib('duelHelp','CircleHelp','Spielregeln','round-mini','',17)}</div>
   <div class="habit-box">${chosen?
    `<b>${label(chosen.name)} ${I('Zap',15,'fill')} ${chosen.cost}</b><span>${chosen.text}</span><strong class="use-tag ${chosen.single?'one':'keep'}">${useLabel(chosen)}</strong>${e.combo&&enhance?'<strong class="combo-spark">✦ <span>Kombo!</span></strong>':''}`:
    `<b>${enhance?'Ohne Item':'Passen'}</b><span>${enhance?'Spiele ein Item oder spare es auf. Boost funktioniert auch allein.':'Ohne Block lädst du 1 Energie für den nächsten Auftrag.'}</span>`}</div>
   ${enhance?`<div class="energy-label"><b>Boost</b>${nrg(remaining)}</div>
    <div class="boost">${[0,1,2,3].map(n2=>btn('boost','+'+n2,'option '+(move.boost===n2?'chosen':''),n2,'aria-pressed="'+(move.boost===n2)+'" '+(expense(f,{...move,boost:n2})>n?'disabled':''))).join('')}</div>`:nrg(remaining)}
   <div class="preview"><span><span>Gesamtkosten</span> ${I('Zap',15,'fill')} ${cost}</span>
    ${chosen?btn('pickAction',I('X',15)+'<span>Zurücknehmen</span>','small-link',''):''}</div>
   ${commit(enhance?(chosen||move.boost?'Verstärken':'Ohne Verstärkung'):chosen?'Blocken':'Passen',remaining<0)}
  </aside>
 </div>`;
}
export function arena(ctx,scoreboard,project){
 const b=ctx.s.battle,i=b.side,t=b.tasks[b.rounds.length];
 const hero=b.phase==='hero',start=legStart(b);
 return `<section class="page battle phase-${b.phase}">
    <div class="round-top">${ib('leave','X','Duell verlassen','round-mini')}${scoreboard}${ib('duelHelp','CircleHelp','Spielregeln','round-mini')}</div>
    <div class="banner contract boss-${(b.art+b.rounds.length)%3}">
     <div class="banner-ink"></div>
     <div class="brief"><div class="contract-info"><span class="sticker"><span>Auftrag</span> <bdi dir="ltr">${b.rounds.length+1} / ${b.tasks.length}</bdi></span>${tag(t,tr(T[t].name)+' +3')}</div>
      ${title(T[t].job)}${hero?`<p>${definition(t)}</p>`:''}
     </div>
    </div>
    <div class="next-tasks"><span>${I('CalendarClock',16)} <span>Aufträge</span></span>
      ${b.tasks.slice(start,start+3).map((t,n)=>`<span class="${start+n===b.rounds.length?'is-next':start+n<b.rounds.length?'past':''}"><b>${start+n+1}</b>${T[t].name}</span>`).join('')}
    </div>
    ${phaseLine(b,i)}
    ${b.locked?`<aside class="pane console wait-move">${I('CheckCheck',48)}<h3>Zug gespeichert</h3><p class="loading">Warte auf den Gegenzug …</p></aside>`:hero?crewHand(ctx,b,i,t,project):actions(ctx,b,i)}
    <p class="tip muted-copy">${I('Lightbulb',16)} <span>${b.tasks.length>3?'Nach je drei Aufträgen sind Team, Energie und dauerhafte Karten wieder einsatzbereit.':hero?'Du teilst deine Energie auf drei Aufträge auf.':'Jede Aktionskarte kannst du einmal pro Duell einsetzen.'}</span></p>
   </section>`;
}
export function breakdown(r,j,f){
 const m=r.moves[j],p=r.details[j],e=r.effects?.[j];
 const rows=[['Basis',p.basis],['Fachbonus',p.fach],['Produkt',p.produkt],['Talente',p.talent],['Holo',p.holo],['Special',p.special],['Teamwork',p.teamwork],['Schlussapplaus',p.applause],['Boost',p.boost],
 ['Lieblingskombo',p.favorite],[quirk(f.id)[0],p.quirk],['Kaffee für alle',p.aura],['Büro',p.office],['Lizenz',p.license],[ACTIONS[m.item]?.name,p.item],
 [ACTIONS[m.block]?.name,p.block],['Abzug',p.loss]];
 const labels=[m.item,m.block].filter(Boolean).map(id=>label(ACTIONS[id].name));
 return `<div class="resolution-label">${labels.join(' · ')}
 ${e?.bonusXP?'<b>Red Bull · +1 <span>Energie</span> · +2 <span>EP</span></b>':''} ${e?.combo?'<b>✦ <span>Kombo!</span></b>':''} ${e?.countered?'<b>Gekontert!</b>':''} ${e?.blocked?'<b>'+I('ShieldCheck',15)+' '+e.blocked+'</b>':''}
 </div><p class="score-details">${rows.filter(([,v])=>v).map(([k,v])=>'<span><span>'+label(k)+'</span> '+v+'</span>').join('')}</p>`;
}
