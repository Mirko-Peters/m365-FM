import {coach} from './coach.js';
import {ROLES,roleOf,room,meetingEffect,canPitch,pitchCount,pitchPower,hardwarePower,canHoldEncore} from './meeting.js';
import {icon as I} from './icons.js';
import {tr} from './lang.js';
import {T,TACTICS,signature,energyLeft,strength,hasPlayed,definition,lookup} from './world.js';
import {PHASES,LABELS,ACTIONS,useLabel,signatureHint,actionSpent,expense,resolveRound,sameTopic} from './tactics.js';
import {quirk,revive} from './quirks.js';
import {GEAR,GEAR_EFFECTS} from './products.js';
import {roleLabel,btn,ib,esc,portrait,card,tag,title} from './view.js';
import {actionCard} from './arsenal.js';
import {salary} from './firm.js';
import {legStart} from './format.js';
const nrg=(n,max=5)=>`<span class="energy-gauge" dir="ltr">${I('Zap',17,'fill')}${Array.from({length:max},(_,i)=>`<i class="${i<n?'lit':''}"></i>`).join('')} <b>${n} / ${max}</b></span>`;
const label=x=>esc(tr(x));
export function choose(b,ui){
 if(b.phase==='hero')return {slot:ui.slot,tactic:ui.tactic,...(ui.spotlight&&canPitch(b,b.side||0,b.teams[b.side||0].cards[ui.slot])?{pitch:true}:{})};
 if(b.phase==='item')return {item:ui.item||null,boost:ui.boost};
 return {block:ui.block||null};
}
function phaseLine(b,i){
 const phase=PHASES.indexOf(b.phase),icons=['BriefcaseBusiness','Zap','ShieldCheck'];
 return `<div class="phase-line"><ol>${PHASES.map((p,k)=>`<li class="${k<phase?'done':k===phase?'current':''}" ${k===phase?'aria-current="step"':''}>
 ${I(k<phase?'Check':icons[k],18)} <span>${LABELS[p]}</span></li>`).join('')}</ol>${nrg(energyLeft(b,i))}</div>`;
}
const commit=(label,disabled)=>btn('play',I('Swords',21)+'<span>'+label+'</span>','btn primary commit','',disabled?'disabled':'');
// Public room state only. Hidden selections never appear before both teams lock.
function roomStrip(b,i){
 if(!b.meeting)return '';
 return `<div class="room-strip"><b>${I('BriefcaseBusiness',16)} <span>Meetingraum</span></b>${[i,1-i].map(j=>{
  const effect=room(b,j),m=b.picks[j],item=ACTIONS[m.item],device=item?.family==='hardware'?item:ACTIONS[effect?.desk];
  const count=pitchCount(b,j)+Number(!!m.pitch);
  const max=b.teams[j].cards.some(canHoldEncore)?2:1;
  return `<div class="room-side ${i===j?'ally':'rival'}">
   <strong>${j===i?'Du':'Gegner'}</strong>
   <span class="reserve ${count>=max?'empty':''}" title="Großer Pitch">${I('Target',15)} <bdi dir="ltr">${max-count} / ${max}</bdi></span>
   ${device?btn('effect',I('Cpu',15)+'<span>'+label(device.name)+'</span>','room-device',device.id):'<span class="idle">'+I('Cpu',14)+' <span>Frei</span></span>'}
   ${effect?.sent?`<span class="incoming" title="Übergabe">${I('ArrowRight',14)} <bdi dir="ltr">+${effect.sent}</bdi>${effect.cover?I('ShieldCheck',14):''}</span>`:''}
  </div>`;
 }).join('')}</div>`;
}
function rolePower(b,i,slot,ui){
 if(!b.meeting)return 0;
 const pts=meetingEffect(b,i,{slot,tactic:ui.tactic,pitch:ui.spotlight&&ui.slot===slot}).points;
 return Object.values(pts).reduce((a,v)=>a+v,0)+hardwarePower(ACTIONS[room(b,i)?.desk],ui.tactic);
}
function pitchButton(b,i,c,ui){
 if(!b.meeting)return '';
 const m=choose(b,ui),role=roleOf(c.id),r=ROLES[role],current=meetingEffect(b,i,m);
 const p=current.points,desk=hardwarePower(ACTIONS[room(b,i)?.desk],m.tactic),active=!!m.pitch;
 const entries=[['Übergabe',p.handoff],['Hardware',desk],['Fähigkeit',p.mastery],['Energie',current.energy+(current.exit?.exitEnergy||0)]];
 return `<div class="spotlight role-${role}">
   <div class="read-out">${roleLabel(role)} <span>${r.base}</span></div>
   <div class="this-move">${entries.filter(([,v])=>v).map(([k,v])=>`<span><span>${k}</span> <bdi dir="ltr">+${v}</bdi></span>`).join('')}
   ${current.exit?`<span>${I('ArrowRight',12)} <span>Übergabe</span> <bdi dir="ltr">+${current.exit.send}</bdi></span>`:''}</div>
   ${canPitch(b,i,c)?btn('spotlight',I(active?'CircleCheck':'Target',20)+'<span>'+(pitchCount(b,i)?'Zugabe':'Großer Pitch')+'</span><bdi dir="ltr">+'+pitchPower(c)+'</bdi>','pitch-toggle '+(active?'on':''),'',`aria-pressed="${active}"`):''}
  </div>`;
}
function crewHand({s,db,ui},b,i,t,activeProject){
 const hand=b.teams[i].cards,c=hand[ui.slot],ability=c&&quirk(c.id),tool=GEAR[c?.product];
 return `<div class="battle-lower">
  <div class="hand-side"><div class="hand-title"><h3>Deine Karten</h3>
    ${activeProject?`<span class="project-tracked">${I('Target',15)} ${esc(activeProject)}</span>`:''}
    ${btn('opponent',I('Eye',16)+'<span>Gegner ansehen</span>','small-link')}
  </div>
  <div class="squad-grid hand">${hand.map((f,n)=>{
    const used=hasPlayed(b,i,n),selection=ui.slot===n,power=strength(f,t)+signature(b,i,f)+rolePower(b,i,n,ui);
    return `<div class="hand-card ${used?'used':''} ${selection?'in-play':''}">
      ${card(db,s,f.id,{f,action:'slot',value:n,power,hint:false,attrs:'aria-pressed="'+selection+'" '+(used?'disabled':'')})}
      ${b.meeting&&!used?roleLabel(roleOf(f.id)):''}
      <span class="hand-notice">${used?I('Check',17)+'<span>Gespielt</span>':revive(b,i,n)?I('RotateCcw',16)+'<span>Wieder da!</span>':f.topics.includes(t)?I('Star',14,'fill')+' <span>Fachbonus</span> <bdi dir="ltr">+3</bdi>':esc(T[f.origin]?.name||'Special')}</span>
      ${selection?'<span class="selected-mark">'+I('Check',20)+'</span>':''}
    </div>`;
  }).join('')}</div>
  ${c?pitchButton(b,i,c,ui):''}</div>
  <aside class="pane console">
    <div class="console-label"><b>Taktik</b>${ib('duelHelp','CircleHelp','Spielregeln','round-mini','',17)}</div>
    <div class="tactics">${TACTICS.map((tactic,j)=>btn('tactic',I(tactic.icon,19)+'<span>'+tactic.name+'</span>','option '+(ui.tactic===j?'chosen':''),j,'style="--tone:'+tactic.color+'" aria-pressed="'+(ui.tactic===j)+'"')).join('')}</div>
    <p class="counter-hint"><span>${TACTICS[ui.tactic].tip}</span> <strong>+3</strong></p>
    ${c?`<div class="habit-box"><b>${I('Sparkles',16)} ${label(ability[0])}</b><span>${ability[1]}</span>
    ${signatureHint(c.id,tr)?'<small>'+esc(signatureHint(c.id,tr))+'</small>':''}
    ${tool?`<small>${esc(tool.name)} · +${tool.license} <span>${GEAR_EFFECTS[tool.effect]}</span></small>`:''}</div>
    <div class="preview"><span><span>Honorar</span> ${s.practice?0:salary(c,b.league,s.office)} C</span>${btn('inspectOwn',I('Eye',16)+'<span>Details</span>','small-link',ui.slot)}</div>`:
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
    ${p.pitch?`<span class="pitch-active">${I('Target',14)} <span>Großer Pitch</span> +${p.pitch}</span>`:''}
    ${p.handoff?`<span><span>Übergabe</span> +${p.handoff}</span>`:''}
    ${p.hardware?`<span><span>Hardware</span> +${p.hardware}</span>`:''}
    ${m.item&&p.item?`<span>${label(ACTIONS[m.item].name)} +${p.item}${preview.effects[j].combo?' ✦':''}</span>`:''}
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
      const a=ACTIONS[id],plugged=room(b,i)?.desk===id,used=actionSpent(b,i,id),active=move[k]===id,match=sameTopic(a,f);
      const expensive=expense(f,{...move,[k]:id})>n;
      return `<div class="hand-card ${used?'used':''} ${active?'in-play':''}">
       ${actionCard(id,{action:'pickAction',attrs:'aria-pressed="'+active+'" '+(used||expensive?'disabled':'')})}
       ${btn('effect',I(used?'Check':expensive?'Lock':match?'Star':'Info',15,match?'fill':'')+'<span>'+(plugged?'Im Raum':used?'Gespielt':expensive?'Energie fehlt':match?'Fachbonus':'Details')+'</span>','hand-notice',id)}
       ${active?'<span class="selected-mark">'+I('Check',20)+'</span>':''}
      </div>`;
    }).join('')||'<p>Keine Karten im Deck.</p>'}</div>
  </div>
  <aside class="pane console">
   <div class="console-label"><b>${LABELS[k]}</b>${ib('duelHelp','CircleHelp','Spielregeln','round-mini','',17)}</div>
   <div class="habit-box">${chosen?
    `<b>${label(chosen.name)} ${I('Zap',15,'fill')} ${chosen.cost}</b><span>${chosen.text}</span>${chosen.family==='hardware'?'<small>Bleibt bis zum Austausch, zum Abstecken oder bis zum Duellende im Raum. Du behältst die Karte.</small>':chosen.family==='soft'?'<small>Wirkt nur für diesen Auftrag.</small>':''}<strong class="use-tag ${chosen.single?'one':'keep'}">${useLabel(chosen)}</strong>${e.combo&&enhance?'<strong class="combo-spark">✦ <span>Kombo!</span></strong>':''}`:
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
    <div class="round-top">${ctx.s.practice?'<span class="trial-space" aria-hidden="true"></span>':ib('leave','X','Duell verlassen','round-mini')}${scoreboard}${ib('duelHelp','CircleHelp','Spielregeln','round-mini')}</div>
    <div class="banner contract boss-${(b.art+b.rounds.length)%3}">
     <div class="banner-ink"></div>
     <div class="brief"><div class="contract-info"><span class="sticker"><span>Auftrag</span> <bdi dir="ltr">${b.rounds.length+1} / ${b.tasks.length}</bdi></span>${tag(t,tr(T[t].name)+' +3')}</div>
      ${title(T[t].job)}${hero?`<p>${definition(t)}</p>`:''}
     </div>
    </div>
    <div class="next-tasks"><span>${I('CalendarClock',16)} <span>Aufträge</span></span>
      ${b.tasks.slice(start,start+3).map((t,n)=>`<span class="${start+n===b.rounds.length?'is-next':start+n<b.rounds.length?'past':''}"><b>${start+n+1}</b>${T[t].name}</span>`).join('')}
    </div>
    ${phaseLine(b,i)}${roomStrip(b,i)}${ctx.s.practice?coach(b,ctx.ui):''}
    ${b.locked?`<aside class="pane console wait-move">${I('CheckCheck',48)}<h3>Zug gespeichert</h3><p class="loading">Warte auf den Gegenzug …</p></aside>`:hero?crewHand(ctx,b,i,t,project):actions(ctx,b,i)}
    <p class="tip muted-copy">${I('Lightbulb',16)} <span>${b.tasks.length>3?'Nach je drei Aufträgen sind Team, Energie und dauerhafte Karten wieder einsatzbereit.':hero?'Du teilst deine Energie auf drei Aufträge auf.':'Jede Aktionskarte kannst du einmal pro Duell einsetzen.'}</span></p>
   </section>`;
}
export function breakdown(r,j,f){
 const m=r.moves[j],p=r.details[j],e=r.effects?.[j];
 const rows=[['Basis',p.basis],['Fachbonus',p.fach],['Produkt',p.produkt],['Talente',p.talent],['Holo',p.holo],['Special',p.special],['Teamwork',p.teamwork],['Schlussapplaus',p.applause],['Boost',p.boost],
 [ROLES[roleOf(f.id)].name,p.role],['Fähigkeit',p.mastery],['Übergabe',p.handoff],['Großer Pitch',p.pitch],['Hardware',p.hardware],
 ['Lieblingskombo',p.favorite],[quirk(f.id)[0],p.quirk],['Kaffee für alle',p.aura],['Büro',p.office],['Lizenz',p.license],[ACTIONS[m.item]?.name,p.item],
 [ACTIONS[m.block]?.name,p.block],['Abzug',p.loss]];
 const labels=[m.item,m.block].filter(Boolean).map(id=>label(ACTIONS[id].name));
 const exit=e?.muted?I('Lock',15)+'<span>Übergabe gestoppt</span>':e?.sent?
  `${I('ArrowRight',17)}<span>Übergabe</span> <bdi dir="ltr">+${e.sent}</bdi>${e.cover?I('ShieldCheck',15)+' <bdi dir="ltr">+2</bdi>':''}`:'';
 const hardware=e?.unplugged?'<span>Stecker raus</span> · '+label(ACTIONS[e.unplugged].name):'';
 return `${exit||hardware?`<div class="exit-strip">${exit}${exit&&hardware?' · ':''}${hardware}</div>`:''}<div class="resolution-label">${labels.join(' · ')}
 ${e?.bonusXP?'<b>Red Bull · +1 <span>Energie</span> · +2 <span>EP</span></b>':''} ${e?.combo?'<b>✦ <span>Kombo!</span></b>':''} ${e?.countered?'<b>Gekontert!</b>':''} ${e?.blocked?'<b>'+I('ShieldCheck',15)+' '+e.blocked+'</b>':''}
 </div><p class="score-details">${rows.filter(([,v])=>v).map(([k,v])=>'<span><span>'+label(k)+'</span> '+v+'</span>').join('')}</p>`;
}
