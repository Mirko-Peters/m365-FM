import {roleLabel,esc,btn,card,tag,coin,title} from './view.js';
import {tr,lang} from './lang.js';
import {icon as I} from './icons.js';
import {TACTICS,T,fighter,lookup,strength} from './world.js';
import {capFighter,selected} from './firm.js';
import {meetingEffect,roleOf,hardwarePower,pitchPower} from './meeting.js';
import {ACTIONS,expense} from './tactics.js';
import {cupRule,CUP_LEVEL,CUP_PRIZES,CUP_LIMIT,CUP_ENERGY} from './cup-rules.js';

const month=c=>new Date(c.season+'-01T12:00:00Z').toLocaleDateString(lang,{month:'long',year:'numeric',timeZone:'UTC'});
const when=time=>'<bdi>'+new Date(time*1000).toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'})+'</bdi>';
const number=n=>'<bdi dir="ltr">'+n+'</bdi>';
const word=(db,id)=>esc(tr(lookup(db,id).name));
const rank=c=>c.place===1?'Pokalsieger':c.place===2?'Zweiter Platz':c.eliminated?'Ausgeschieden':c.done&&c.count<2?'Zu wenige Firmen':c.done?'Pokal beendet':c.plan?'Angemeldet':c.open?'Anmeldung offen':'Anmeldung geschlossen';
export function cupButton(c){
 const prize=c?.ready||c?.previous?.ready;
 return btn('nav',`<span class="mode-title"><span>Monatspokal</span> ${I('ArrowRight',26,'flip')}</span>
   <span class="mode-note">${prize?I('Gift',17)+' <span>Bonus abholen</span>':I('Trophy',17)+' <span>K.-o.-Turnier</span> · +'+coin(CUP_PRIZES.first,16)}</span>`,'season-link cup-banner','cup');
}

const fighterFor=(s,db,id)=>capFighter(fighter(db,s,id),Math.min(selected(s),CUP_LEVEL));
function strategy(c){
 const {tactic,topic}=cupRule(c.season,c.stage),rule=tactic!==null?TACTICS[tactic]:T[topic];
 return `<span class="cup-rule">${I(rule.icon,21)} ${esc(tr('Nur {0}',tr(rule.name)))}</span>`;
}
export function createDraft({s,data,ui},edit=false){
 const cup=data.cup;
 if(!cup||!cup.canPlan){ui.draft=null;return;}
 const rule=cupRule(cup.season,cup.stage);
 const moves=cup.plan?cup.plan.turns.map(m=>({id:cup.plan.team.cards[m.slot].id,
    tactic:rule.tactic??m.tactic,pitch:!!m.pitch,item:m.item,block:m.block,boost:m.boost})):
  s.squad.slice(0,3).map((id,j)=>({id,tactic:rule.tactic??j,item:null,block:null,boost:[2,2,1][j]}));
 ui.draft={editing:!cup.plan||edit,moves};
}
export function changePlan(draft,el){
 const key=el.dataset.pick,index=Number(el.dataset.turn),v=el.value;
 if(!draft?.editing)return;
 const row=draft.moves[index];
 if(!row)return;
 if(key==='pitch'){
   for(const m of draft.moves)m.pitch=false;
   row.pitch=el.checked;
 }else if(key==='id'){
   const other=draft.moves.find(m=>m.id===v);
   if(other)other.id=row.id;
   row.id=v;
 }else if(['item','block'].includes(key))row[key]=v||null;
 else if(['boost','tactic'].includes(key))row[key]=Number(v);
}
const actionName=id=>id?esc(tr(ACTIONS[id].name))+' · '+esc(tr(T[ACTIONS[id].topic].name)):tr('Passen');
const fields={id:'Teamkarte',tactic:'Taktik',boost:'Boost',item:'Item',block:'Block'};
function controls(s,db,draft,j,rule,f){
 const m=draft.moves[j];
 const option=(value,label,selected,disabled=false)=>`<option value="${esc(value)}" ${selected?'selected':''} ${disabled?'disabled':''}>${label}</option>`;
 const select=(kind,options,disabled=false)=>`<label class="pick-${kind}"><span>${fields[kind]}</span>
   <select id="turn-${j}-${kind}" data-pick="${kind}" data-turn="${j}" class="no-tr" ${disabled?'disabled':''}>${options}</select></label>`;
 const collection=Object.keys(s.cards).map(id=>({id,match:fighter(db,s,id).topics.includes(rule.tasks[j])}));
 collection.sort((a,b)=>Number(b.match)-Number(a.match));
 const equipment=kind=>{
   const choices=Object.keys(s.actions).filter(id=>s.actions[id]>0&&ACTIONS[id]?.kind===kind&&!ACTIONS[id].single);
   const taken=id=>draft.moves.some((p,i)=>j!==i&&p[kind]===id);
   return select(kind,option('',tr('Passen'),!m[kind])+choices.map(id=>
    option(id,actionName(id)+' · ⚡'+ACTIONS[id].cost,m[kind]===id,taken(id))).join(''));
 };
 return `<div class="cup-controls">
  ${select('id',collection.map(({id,match})=>option(id,(match?'★ ':'')+word(db,id),id===m.id)).join(''))}
  ${select('tactic',TACTICS.map((a,i)=>option(i,tr(a.name),m.tactic===i)).join(''),rule.tactic!==null)}
  ${select('boost',[0,1,2,3].map(n=>option(n,'+'+n,m.boost===n)).join(''))}
  ${equipment('item')}${equipment('block')}
  <label class="cup-pitch"><input type="checkbox" data-pick="pitch" data-turn="${j}" id="turn-${j}-pitch" ${m.pitch?'checked':''}>
   ${I('Target',17)} <span>Großer Pitch</span> <bdi dir="ltr">+${pitchPower(f)}</bdi></label>
  <div class="plan-check">${f.topics.includes(rule.tasks[j])?I('Check',17)+' <span>Passendes Fachgebiet</span> · +3':''}
   <b>${I('Zap',16,'fill')} ${expense(f,m)}</b></div>
 </div>`;
}
function planned(m){
 const a=TACTICS[m.tactic];
 return `<div class="cup-saved">
   <div style="color:${a.color}">${I(a.icon,18)} <span>${a.name}</span> · +${m.boost}</div>
   ${m.pitch?'<div class="pitch-active">'+I('Target',17)+' <span>Großer Pitch</span></div>':''}
   <div>${I('Package',18)} ${actionName(m.item)}</div>
   <div>${I('ShieldCheck',18)} ${actionName(m.block)}</div>
 </div>`;
}
// An open-loop forecast includes only guaranteed role and hardware points.
// There are no consumable counters in the cup and no hidden opponent is read.
function forecast(cards,moves,tasks){
 const b={meeting:true,tasks,teams:[{cards}],rounds:[]};
 let device;
 return moves.map((m,slot)=>{
  const move={...m,slot},played=ACTIONS[m.item];
  if(played?.family==='hardware')device=played;
  const {points,exit}=meetingEffect(b,0,move,played);
  const bonus=hardwarePower(device,m.tactic);
  b.rounds.push({task:tasks[slot],moves:[move],effects:[{sent:exit?.send}]});
  const base=strength(cards[slot],tasks[slot],m.boost);
  return {power:base+bonus+Object.values(points).reduce((a,v)=>a+v,0),pass:points.handoff,bonus};
 });
}
function planner({s,data,db,ui}){
 const c=data.cup,draft=ui.draft,rule=cupRule(c.season,c.stage);
 if(!c.canPlan||!draft)return '';
 const {editing,moves}=draft;
 const cards=editing?moves.map(m=>fighterFor(s,db,m.id)):c.plan.team.cards;
 const cost=cards.reduce((n,f,i)=>n+expense(f,moves[i]),0);
 const over=cost>CUP_ENERGY,estimate=forecast(cards,moves,rule.tasks);
 const plan=cards.map((f,i)=>`<article class="pane cup-turn">
    <div class="contract-head"><b>${i+1}</b>${tag(rule.tasks[i])}</div>
    <div class="cup-face">${card(db,s,f.id,{f,power:estimate[i].power,hint:false})}
     ${roleLabel(roleOf(f.id))}
     ${estimate[i].pass?'<small>'+I('ArrowRight',14)+' <span>Übergabe</span> +'+estimate[i].pass+'</small>':''}
     ${estimate[i].bonus?'<small>'+I('Cpu',14)+' <span>Hardware</span> +'+estimate[i].bonus+'</small>':''}
    </div>
    ${editing?controls(s,db,draft,i,rule,f):planned(moves[i])}
   </article>`).join('');
 return `<section class="cup-planner">
  <div class="cup-heading"><h2>${editing?'Züge planen':'Gespeicherter Plan'}</h2>
   ${editing?'<b class="plan-energy'+(over?' over':'')+'">'+I('Zap',17,'fill')+' <span>Energie</span> '+number(cost+' / '+CUP_ENERGY)+'</b>':btn('cupEdit',I('Pencil',18)+' <span>Plan ändern</span>','btn')}
  </div>
  <p>Ohne Änderung spielt dein letzter Plan weiter. Die Pflicht-Taktik gilt nur für die jeweilige Runde.</p>
  ${editing?'<p>Wähle drei verschiedene Karten. Der Stern zeigt das passende Fachgebiet. Nur dauerhafte Items und Blocks sind erlaubt.</p><p>Lege den großen Pitch auf einen deiner drei Aufträge.</p>':''}
  <div class="cup-hand">${plan}</div>
  ${editing?`<div class="cup-submit pane ${over?'over':''}">
   <div role="status"><b>${I('Zap',19,'fill')} <span>Energie</span> ${number(cost+' / '+CUP_ENERGY)}</b>
   ${over?'<small>Nicht genug Energie.</small>':'<small>Dein Plan bleibt bis zur Auswertung geheim.</small>'}</div>
   <div class="cup-buttons">${c.plan?btn('cupCancel','Abbrechen','small-link'):''}
   ${btn('cupSave',I('Lock',18)+' <span>'+(c.plan?'Änderungen speichern':'Zum Pokal anmelden')+'</span>','btn primary','',over?'disabled':'')}</div>
  </div>`:''}
 </section>`;
}

function calendarPanel(c){
 const schedule=c.drawn&&c.dates.length?`<ol class="cup-weeks">
   ${c.dates.map((n,i)=>`<li class="${i+1===c.stage&&!c.done?'now':''}">
     <span>${number(i+1)} ${strategy({...c,stage:i+1})}</span>
     ${i+1<c.stage||c.done?I('CheckCheck',19):when(n)}
   </li>`).join('')}
  </ol>`:!c.drawn?'<p>Nach Anmeldeschluss werden die Paarungen ausgelost und die Termine festgelegt. Das Finale ist am letzten Tag des Monats.</p>':'';
 const label=c.drawn?'Auswertung':'Anmeldeschluss';
 const deadline=c.drawn?c.dates[c.stage-1]:c.signup;
 return `<div class="cup-overview pane">
     <div class="cup-meta"><b>${c.drawn&&!c.done?'<span>Runde</span> '+number(c.stage+' / '+c.dates.length):I('UsersRound',18)+' '+number(c.count+' / '+CUP_LIMIT)+' <span>Firmen</span>'}</b>
     ${!c.done?strategy(c):''}</div>
     ${!c.done?'<div class="cup-time">'+I('CalendarClock',19)+' <span>'+label+'</span> · '+when(deadline)+'</div>':''}
     ${!c.done&&c.drawn?'<div class="cup-time">'+I('UsersRound',19)+number(c.remaining+' / '+c.count)+' <span>Firmen</span></div>':''}
     ${schedule}
     ${!c.drawn?'<div class="cup-time">'+I('Trophy',19)+' <span>Finale</span> · '+when(c.end)+'</div>':''}
   </div>`;
}
function rules(){
 const prize=(n,label)=>`<li>${coin(n,16)} <span>${label}</span></li>`;
 return `<article class="cup-rules pane">
   <h2>${I('Trophy',21)} <span>K.-o.-Turnier</span></h2>
   <p>Du spielst gegen die geplanten Decks anderer Firmen. Eine Niederlage beendet deinen Pokal für diesen Monat.</p>
   <ul class="cup-prizes">${prize(CUP_PRIZES.played,'Je Duell')}${prize(CUP_PRIZES.won,'Je Sieg')}${prize(CUP_PRIZES.second,'Zweiter Platz')}${prize(CUP_PRIZES.first,'Pokalsieger')}</ul>
   <details><summary>Spielregeln</summary>
    <p>Die Teilnahme ist kostenlos. Karten und Produkte zählen bis zur gewählten Liga, höchstens bis Stufe 3. Rückerstattete Energie ist kein Teil des Plans.</p>
    <p>Es zählen gewonnene Aufträge, dann Gesamtstärke, dann Restenergie. Bei Gleichstand entscheidet das Los. Freilose geben keine Prämie.</p>
    <p>Nach dem Ausscheiden oder dem Finale kannst du die Prämie bis Ende des Folgemonats abholen.</p>
   </details>
 </article>`;
}
function playLog(db,m,c){
 const row=(turn,i)=>{
   const card=side=>{
     const move=turn.moves[side],tic=TACTICS[move.tactic];
     return `<div><b class="user-text" dir="auto">${word(db,move.id)}</b>
       <small style="color:${tic.color}"><span>${tic.name}</span> · +${move.boost}</small>
       ${move.pitch?'<small class="pitch-active">'+I('Target',15)+' <span>Großer Pitch</span></small>':''}
       ${move.item?'<small>'+I('Package',15)+actionName(move.item)+'</small>':''}
       ${move.block?'<small>'+I('ShieldCheck',15)+actionName(move.block)+'</small>':''}</div>`;
   };
   return `<div class="cup-step">
      <div>${tag(cupRule(c.season,m.stage).tasks[i])}</div>
      ${card(0)}<strong>${number(turn.score.join(' : '))}</strong>${card(1)}
    </div>`;
 };
 const tie={score:'Gesamtstärke',energy:'Restenergie',draw:'Losentscheid'}[m.reason];
 const result=m.rounds?m.won?'Sieg':'Niederlage':m.reason==='withdrawn'?'Rückzug':'Freilos';
 const text=`<span><b>${tr('Runde')} ${m.stage}</b> · <span class="user-text" dir="auto">${esc(m.opponent)}</span></span>
   <strong class="${m.won?'advances':'eliminated'}"><span>${result}</span> ${m.rounds?number(m.wins.join(' : ')):''}</strong>`;
 if(!m.rounds)return '<div class="bye-row">'+text+'</div>';
 return `<details class="cup-history">
  <summary>${text} ${I('ChevronDown',18)}</summary>
  <div class="cup-sides"><b>Du</b><span class="user-text" dir="auto">${esc(m.opponent)}</span></div>
  ${m.rounds.map(row).join('')}
  <div class="cup-totals">
   <span><span>Gesamtstärke</span> ${number(m.scores.join(' : '))}</span>
   <span><span>Restenergie</span> ${number(m.remaining.join(' : '))}</span>
   ${tie?'<b>'+I('Medal',17)+' <span>'+tie+'</span></b>':''}
  </div>
 </details>`;
}
function recap(db,c,previous=false){
 if(!c||(!c.history.length&&!c.eliminated))return '';
 const content=`<div class="cup-result-head"><h2>${I(c.place===1?'Trophy':'History',23)}<span>${previous||!c.canPlan?rank(c):'Dein Weg'}</span></h2>
    ${c.ready?btn('cupCollect','<span>Bonus abholen</span> +'+coin(c.prize,20),'btn primary',c.season):
     c.claimed?'<b class="earned-stamp">'+I('Check',19)+' <span>Abgeholt</span> +'+coin(c.prize,18)+'</b>':''}
   </div>
   ${c.history.map(m=>playLog(db,m,c)).join('')}`;
 return previous?`<details class="cup-results pane" ${c.ready?'open':''}><summary>${esc(month(c))} ${I('ChevronDown',17)}</summary>${content}</details>`:
   '<section class="cup-results pane">'+content+'</section>';
}
export function cup(ctx){
 const {db,data}=ctx,c=data.cup;
 return `<section class="page cup-page">
   <div class="contest-top">${btn('nav',I('ChevronLeft',17,'flip')+' <span>Spielen</span>','small-link','game')}
    ${btn('cupSync',I('RefreshCw',17)+' <span>Aktualisieren</span>','small-link')}</div>
   <div class="season-main cup-banner"><div>
    <span class="sticker">${I('Trophy',17)} <span>${c?esc(month(c)):'K.-o.-Turnier'}</span></span>
    ${title('Monatspokal')}
    ${c?'<b class="team-limit">'+rank(c)+'</b>':''}
   </div></div>
   ${c?recap(db,c.previous,true)+recap(db,c)+
      '<div class="cup-info">'+calendarPanel(c)+rules()+'</div>'+planner(ctx):
      '<p role="status">Die Liga wird geladen …</p>'}
  </section>`;
}
