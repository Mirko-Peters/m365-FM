import {suggestion,practiceMarks} from './practice.js';
import {ACTIONS,PHASES} from './tactics.js';
import {TACTICS,STAFF,result} from './world.js';
import {studioTake} from './meeting.js';
import {YOUTUBE} from './specials.js';
import {icon as I} from './icons.js';
import {tr} from './lang.js';
import {btn,ib,esc,card,logo,sprite,title} from './view.js';

export function practiceHeader(sound){
 return `<header class="trial-top">
   ${btn('practiceEnd',logo(),'brand','','aria-label="Zurück"')}
   <div><b>${I('GraduationCap',20)} <span>Probeduell</span></b><small>Leihdeck · Keine Kosten oder Belohnungen</small></div>
   <div>${ib('sound',sound?'Volume2':'VolumeX',sound?'Ton ausschalten':'Ton einschalten')}${ib('practiceEnd','X','Verlassen')}</div>
  </header>`;
}
export function coach(b,ui){
 const {text,move,extra}=suggestion(b);
 const phase=b.phase,n=b.rounds.length*3+PHASES.indexOf(phase)+1;
 const hero=phase==='hero',item=phase==='item';
 const same=hero?ui.slot===move.slot&&ui.tactic===move.tactic&&!!ui.spotlight===!!move.pitch:
   item?ui.item===move.item&&ui.boost===move.boost:ui.block===move.block;
 const path=hero?[STAFF[b.teams[0].cards[move.slot].id].name,TACTICS[move.tactic].name,...(move.pitch?['Großer Pitch']:[])]:
   item?[ACTIONS[move.item]?.name||'Ohne Item',tr('Boost')+' +'+move.boost]:[ACTIONS[move.block]?.name||'Passen'];
 return `<aside class="coach" aria-label="Probeduell">
   <div class="coach-stamp" aria-hidden="true">${sprite('studio',0)}</div>
   <div class="coach-line"><strong><bdi dir="ltr">${n} / 9</bdi> ${path.map(x=>'<span>'+esc(tr(x))+'</span>').join(' <i>+</i> ')}</strong>
     <p>${extra?'<b>'+esc(tr(extra))+' · +3</b> ':''}<span>${text}</span></p>
   </div>
   ${btn('practiceTip',I(same?'Check':'Lightbulb',18)+'<span>'+(same?'Ausgewählt':'Tipp übernehmen')+'</span>','btn coach-choose '+(same?'chosen-tip':''),'',same?'disabled':'')}
 </aside>`;
}
export function practiceScore({db,data,s}){
 const b=s.battle,{wins,scores,winner}=result(b),achieved=studioTake(b,0),marks=practiceMarks(b);
 return `<section class="page center trial-score">
  <span class="sticker">${I('GraduationCap',20)} <span>Probeduell</span> <bdi dir="ltr">${wins[0]} – ${wins[1]}</bdi></span>
  ${title(winner===0?'Sieg!':winner===-1?'Unentschieden!':'Kopf hoch!')}
  <div class="trial-card pane">
   <div class="trial-print">${card(db,s,YOUTUBE,{sample:true,label:'YouTube'})}</div>
   <div class="trial-review">
     <h2><bdi dir="ltr">Captain Replay</bdi> ${achieved?I('CircleCheck',24):''}</h2>
     <p>${achieved&&data.state.cards?.[YOUTUBE]?'Captain Replay gesammelt':achieved?'Die Kombi sitzt! Im regulären Duell kannst du damit die Karte verdienen.':'Spiele zuerst Support und dann den großen Pitch mit einer anderen Karte.'}</p>
     <div class="trial-marks">${marks.map(([icon,name,done])=>`<span class="${done?'met':'open'}">${I(icon,18)}<span>${name}</span> <b>${done?'✓':'–'}</b></span>`).join('')}</div>
     <div class="trial-points"><span>${I('Zap',16,'fill')} <span>Stärke</span> <bdi dir="ltr">${scores[0]} – ${scores[1]}</bdi></span><span>${I('Target',16)} <bdi dir="ltr">${marks.filter(m=>m[2]).length} / ${marks.length}</bdi></span></div>
   </div>
  </div>
  <div class="btn-row">${btn('practice',I('RotateCcw',20)+'<span>Erneut üben</span>','btn')}${btn('practiceEnd','<span>'+(data.state.starter?'Zur Firma':'Themenbooster')+'</span>'+I('ArrowRight',20,'flip'),'btn primary')}</div>
 </section>`;
}
