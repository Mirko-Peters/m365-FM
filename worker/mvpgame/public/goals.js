import {T,TOPICS,energyLeft,level} from './world.js';
import {GEAR} from './products.js';
import {companyLevel} from './firm.js';
import {NETWORK,FOLLOW,SPEAKERS,YOUTUBE} from './specials.js';
import {isMvp} from './meeting.js';
export {isMvp};
export const projects=[
 {id:'mix',n:2,art:3,name:'Bunt gemischt',kind:'mix'},
 {id:'three',n:3,art:4,name:'Dreierpack',kind:'mix'},
 {id:'winner',n:2,art:0,name:'Gemeinsam stark',kind:'win'},
 {id:'champion',n:3,art:9,name:'Dreifach stark',kind:'win'},
 {id:'tech',n:2,art:6,name:'Doppelte Ausrüstung',kind:'gear'},
 {id:'tech3',n:3,art:6,name:'Voll ausgestattet',kind:'gear'}
];
for(const [i,t] of TOPICS.entries())for(const other of TOPICS.slice(i+1)){
 projects.push({id:t.id+'-'+other.id,n:2,kind:'pair',topics:[t.id,other.id],art:(i+2)%10});
}
const triples=['azure,data,fabric','apps,bi,business','dev,security,infra','m365,security,copilot','apps,ai,copilot','azure,ai,infra',
 'data,bi,fabric','m365,apps,azure','ai,dev,data','business,copilot,bi','azure,security,m365','infra,dev,m365',
 'copilot,bi,data','fabric,ai,business','dev,azure,apps','apps,data,security','security,business,bi','m365,fabric,infra',
 'dev,copilot,azure','infra,business,data','security,ai,dev','bi,apps,infra','copilot,fabric,security','azure,business,ai'];
// All 12 choose 3 combinations count exactly once, in any order. Keep
// the original 24 keys so saved accomplishments survive catalogue updates.
const existing=new Map(triples.map(key=>[key.split(',').sort().join(','),key]));
for(const [i,t] of TOPICS.entries())for(let j=i+1;j<TOPICS.length;j++)for(const third of TOPICS.slice(j+1)){
 const topics=[t.id,TOPICS[j].id,third.id];
 const id=existing.get(topics.slice().sort().join(','))||topics.join(',');
 projects.push({id,n:3,art:(i+j+third.art)%12,topics,kind:'triple'});
}
export const challenges={
 combo:['Teamplay','Gewinne mit einer Karte dieses Themas und einer Karte aus einem zweiten Booster.'],
 rival:['Rivalen','Spiele dieses Thema und einen weiteren Booster gegen einen Menschen.'],
 expert:['Fachjury','Gewinne mit diesem Thema einen fachlich passenden Auftrag. Nutze zwei Booster.'],
 tool:['Werkstatt','Spiele eine Karte dieses Themas mit dem passenden Produkt. Nutze zwei Booster.'],
 counter:['Gegenzug','Kontere mit einer Karte dieses Themas. Nutze drei Booster.'],
 finish:['Finale','Gewinne den letzten Auftrag mit diesem Thema. Nutze drei Booster.']
};
for(const t of TOPICS)for(const kind of Object.keys(challenges)){
 projects.push({id:kind+':'+t.id,topics:[t.id],kind,n:['counter','finish'].includes(kind)?3:2,art:t.art});
}
projects.push({id:'grand365',kind:'grand365',n:3,art:11,name:'Projekt 365'});
// Compute the origins once per view, even for a complete album.
export function inventory(s){
 const cards=Object.values(s.cards).filter(c=>c.pack);
 return {themes:new Set(cards.map(c=>c.origin)),packs:new Set(cards.map(c=>c.pack)).size,
  gear:new Set(cards.filter(c=>c.gear).map(c=>c.pack)).size};
}
export function projectProgress(s,p,inv=inventory(s)){
 if(s.projects[p.id])return p.n;
 if(p.kind==='gear')return Math.min(p.n,inv.gear);
 if(!p.topics)return Math.min(p.n,inv.packs);
 const have=p.topics.filter(t=>inv.themes.has(t)).length;
 if(!challenges[p.kind])return have;
 if(!have||p.kind==='tool'&&!Object.keys(s.items).some(id=>GEAR[id]?.topic===p.topics[0]))return 0;
 return Math.min(p.n,inv.packs);
}
export function completeProjects(s,cards,won,b,side){
 const serials=new Set(cards.map(c=>c.pack).filter(Boolean));
 const topics=new Set(cards.filter(c=>c.pack).map(c=>c.origin));
 const tech=new Set(cards.filter(c=>c.gear&&c.pack).map(c=>c.pack));
 const done=[];
 for(const p of projects){
   if(s.projects[p.id])continue;
   if(p.kind==='gear'?tech.size<p.n:serials.size<p.n)continue;
   if(p.kind==='win'&&!won)continue;
   if(p.topics&&!p.topics.every(t=>topics.has(t)))continue;
   if(p.kind==='grand365'&&(b.rounds.length!==3||!b.rounds.every(r=>r.winner===side)||energyLeft(b,side)!==0))continue;
   if(challenges[p.kind]&&!cards.some((c,i)=>{
    if(!c.pack||p.topics[0]!==c.origin)return false;
    const r=b.rounds[i];
    switch(p.kind){
     case 'combo':return won;
     case 'rival':return b.mode!=='cpu';
     case 'expert':return r.winner===side&&r.details[side].fach>0;
     case 'tool':return GEAR[c.gear]?.topic===c.origin;
     case 'counter':return r.details[side].taktik>0;
     case 'finish':return i===b.rounds.length-1&&r.winner===side;
    }
    return false;
   }))continue;
   s.projects[p.id]=s.duels;
   done.push(p.id);
 }
 return done;
}
// Badges are deterministic milestones. Once stamped, a badge is permanent,
// even if a product changes hands or talents are re-assigned.
export const achievements=[];
function ladder(category,stat,name,thresholds,art,tip){
 for(const [j,n] of thresholds.entries())achievements.push({id:stat+'-'+n,category,stat,name,n,art,tip,tier:j+1});
}
ladder('duels','duels','Dauerbrenner',[1,3,5,10,25,50,100,250,500,1000],1,'Gespielte Duelle');
ladder('duels','wins','Projektprofi',[1,3,5,10,25,50,100,250,500],0,'Gewonnene Duelle');
ladder('duels','best','Unaufhaltsam',[2,3,5,7,10,15,20,30],2,'Siege in Folge');
ladder('duels','human','Rivalität',[1,3,5,10,20,50,100,200],3,'Duelle gegen Menschen');
ladder('duels','perfect','Durchmarsch',[1,3,5,10,20,50,100],9,'Duelle mit allen gewonnenen Aufträgen');
ladder('duels','counters','Taktikgenie',[1,5,10,25,50,100,250,500],2,'Erfolgreiche Konter');
ladder('collection','packs','Packfieber',[1,2,5,10,25,50,100,250,500,1000],4,'Geöffnete Booster');
ladder('collection','mvps','Sternensammler',[1,2,3,5,10,20,50,100,250,500],5,'Verschiedene MVPs');
ladder('collection','items','Werkzeugkasten',[1,3,6,9,12],6,'Verschiedene Produkte');
ladder('collection','maxgear','Vollversion',[1,3,6,9,12],11,'Produkte auf Stufe 3');
ladder('collection','team','Talentscout',[2,4,8,12,16,20,24],3,'Spezialisten');
ladder('collection','training','Bootcamp',[1,5,10,25,50,100,250],7,'Genutzte Trainings');
ladder('collection','holo','Holo-Held',[1,3,5,10,25,50,100],11,'Karten auf Stufe 5');
ladder('collection','talent','Talentfabrik',[1,4,10,20,50,100,250],7,'Verteilte Talentpunkte');
ladder('projects','missions','Großauftrag',[1,3,5,10,20,30,40,50,60,70,80,90,96,100,120,140,160,190,220,250,280,310,340,projects.length],1,'Abgeschlossene Großprojekte');
for(const t of TOPICS)ladder('tech','use-'+t.id,t.name,[1,3,5,10,20,40,75,100],t.art%10,'Einsätze mit diesem Boosterthema');
for(const [id,name,art,tip] of [
 ['pioneer','Erste Stunde',8,'Firma vor Februar 2027 gegründet'],
 ['vintage','Zeitkapsel',9,'Eine Karte im Archiv'],
 ['network','Vitamin B',3,'LinkedIn-Sonderkarte'],
 ['con27','Auf Sendung',10,'M365Con-Sonderkarte'],
 ['wish','Wunsch erfüllt',5,'Wunsch-MVP gezogen']
])ladder('special',id,name,[1],art,tip);
ladder('special','speakers','Erste Reihe',[1,3,5,10,20,35,50,70,Object.keys(SPEAKERS).length],10,'Gesammelte Speakerkarten');
for(const t of TOPICS){
 ladder('tech','won-'+t.id,t.name,[1,3,5,10,20,40,75],t.art,'Gewonnene Aufträge mit diesem Boosterthema');
 ladder('tech','master-'+t.id,t.name,[1,3,5,10,20,40,75],t.art,'Erfolgreiche Konter mit diesem Boosterthema');
}
for(const [category,stat,name,art,tip,steps] of [
 ['duels','rush','Blitzstart',2,'Mit Tempo gewonnene Aufträge'],
 ['duels','plan','Strategie',7,'Mit Planung gewonnene Aufträge'],
 ['duels','quality','Qualitätssiegel',11,'Mit Qualität gewonnene Aufträge'],
 ['duels','save','Sparfuchs',4,'Siege mit übriger Energie'],
 ['duels','turn','Comeback',0,'Siege nach verlorenem ersten Auftrag'],
 ['duels','bold','Ohne Anlauf',1,'Gewonnene Aufträge ohne Boost'],
 ['duels','boost','Volle Ladung',2,'Gewonnene Aufträge mit drei Boostpunkten'],
 ['duels','rival','Auf Augenhöhe',3,'Siege gegen Menschen'],
 ['duels','versatile','Alleskönner',6,'Siege mit drei verschiedenen Taktiken'],
 ['duels','edge','Punktlandung',5,'Mit einem Punkt Vorsprung gewonnene Aufträge'],
 ['collection','pro','Starauftritt',5,'Mit MVPs gewonnene Aufträge'],
 ['collection','companion','Tierisch gut',3,'Mit Sidekicks gewonnene Aufträge'],
 ['collection','gearplay','Passgenau',6,'Produkt passt zu Karte und Auftrag'],
 ['collection','trained','Meisterklasse',7,'Einsätze mit vier Talenten'],
 ['projects','pairs','Doppelspitze',6,'Abgeschlossene Zweierkombinationen',[1,6,12,24,42,66]],
 ['projects','trios','Dreierbündnis',8,'Abgeschlossene Dreierkombinationen',[1,10,30,70,120,220]],
 ['projects','challenges','Branchenkenner',9,'Abgeschlossene Themenaufgaben',[1,6,12,24,48,72]]
])ladder(category,stat,name,steps||[1,3,7,15,30,60],art,tip);
// Expansion milestones follow the founding set, preserving collector numbers.
for(const [category,key,name,n,art,tip] of [
 ['duels','league','Ligaaufstieg',[2,3,4,5,6,7,8,9,10],0,'Firmenstufe'],
 ['duels','gold','Goldrausch',[1,5,10,25,50,100,250,500],0,'Goldbooster verdient'],
 ['duels','silver','Silberstreif',[1,5,10,25,50,100,250,500],4,'Silberbooster verdient'],
 ['duels','combos','Kombokünstler',[1,10,25,50,100,250,500,1000],6,'Aktivierte Item-Kombos'],
 ['duels','blocks','Türsteher',[1,10,25,50,100,250,500,1000],2,'Erfolgreiche Blocks'],
 ['duels','pitch','Pokergesicht',[1,3,10,25,50,100],3,'Gewonnene Pitches mit Einsatz'],
 ['duels','elite','Vorstand',[1,3,10,25,50],5,'Siege in Liga 10'],
 ['collection','actions','Kartentaktiker',[6,12,24,48,96,144,216,288],4,'Verschiedene Aktionskarten'],
 ['collection','clutter','Schreibtischchaos',[1,5,12,24,36,48],8,'Verschiedene Bürokram-Karten'],
 ['collection','recycled','Kreislauf',[1,5,10,20,50],6,'Recycling-Aktionen'],
 ['collection','masters','Legenden',[1,2,4,8,12,24,50],11,'Karten auf Stufe 10'],
 ['collection','office','Schlüsselübergabe',[2,3,4,5,6,7,8,9,10],7,'Bürostufe'],
 ['special','show','Stammgast',[1],10,'M365 Show auf LinkedIn']
])ladder(category,key,name,n,art,tip);
// Keep sequence numbers stable in previously issued share links.
for(const [category,key,name,n,art,tip] of [
 ['duels','marathon','Langstrecke',[1,3,10,25,50,100,250,500],4,'Duelle mit mindestens neun Runden'],
 ['duels','fullwin','Bis zum Schluss',[1,2,5,10,20,50,100,250],5,'Siege in 18 Runden'],
 ['special','cooperation','Gemeinsame Sache',[1,2,4,8,12,20,36,52],6,'Abgeholte Allianzprämien'],
 ['special','effort','Teamgeist',[3,6,12,24,60,120,300,600],8,'Punkte für die Allianz'],
 ['special','redbull','Dosenpfand',[1,3,7,15,30,60],10,'Red Bull mit Mirko kombiniert'],
 ['special','keeps','Erinnerungsstücke',[1,2],11,'Gesammelte Eventkarten'],
 ['duels','cups','Pokalfieber',[1,3,6,12,24],1,'Monatspokale mit abgeholter Prämie'],
 ['duels','cupWins','K.-o.-Profi',[1,3,5,10,20,40,80],2,'Gewonnene Pokalduelle'],
 ['duels','finals','Finalist',[1,3,6,12],5,'Erreichte Endspiele'],
 ['duels','titles','Pokalsieger',[1,2,5,10],11,'Gewonnene Monatspokale'],
 ['special','studio','Klappe, die Erste!',[1],9,'Captain Replay gesammelt']
])ladder(category,key,name,n,art,tip);
export function recordMilestones(s,b,side,won){
 const add=key=>s.stats[key]=(s.stats[key]||0)+1;
 if(won){
  if(energyLeft(b,side)>0)add('save');
  if(b.rounds[0].winner===1-side)add('turn');
  if(b.mode!=='cpu')add('rival');
  if(new Set(b.rounds.map(r=>r.moves[side].tactic)).size===3)add('versatile');
 }
 for(const r of b.rounds){
   const m=r.moves[side],f=b.teams[side].cards[m.slot];
   if(r.effects?.[side]?.bonusXP)add('redbull');
   if(r.details[side].taktik&&f.origin)add('master-'+f.origin);
   if(f.gear===r.task&&f.topics.includes(r.task))add('gearplay');
   if(f.skills.length>=4)add('trained');
   if(r.winner!==side)continue;
   if(f.origin)add('won-'+f.origin);
   add(['rush','plan','quality'][m.tactic]);
   if(m.boost===0)add('bold');
   if(m.boost===3)add('boost');
   if(r.total[side]-r.total[1-side]===1)add('edge');
   if(isMvp(f.id))add('pro');
   if(f.id.startsWith('p-'))add('companion');
 }
}
export function metrics(s,db){
 const all=Object.values(s.cards),ids=Object.keys(s.cards);
 const scores={...s.stats,keeps:Object.keys(s.keeps||{}).length,duels:s.duels,wins:s.wins,best:s.best,human:s.human,packs:s.packs,
  mvps:ids.filter(isMvp).length,team:ids.filter(id=>/^[phxa]-/.test(id)).length,
  items:Object.keys(s.items).length,maxgear:Object.values(s.items).filter(n=>n>=3).length,
  actions:Object.keys(s.actions||{}).length,clutter:Object.keys(s.junk||{}).length,
  league:companyLevel(s),office:s.office?.hq||1,masters:all.filter(c=>level(c.xp)===10).length,show:s.cards[FOLLOW]?1:0,studio:s.cards[YOUTUBE]?1:0,
  holo:all.filter(c=>level(c.xp)>=5).length,talent:all.reduce((n,c)=>n+c.skills.length,0),
  missions:Object.keys(s.projects).length,pioneer:s.founded&&s.founded<'2027-02'?1:0,
  speakers:ids.filter(id=>SPEAKERS[id]).length,vintage:ids.some(id=>isMvp(id)&&!db.people[id])?1:0,network:s.cards[NETWORK]?1:0,con27:ids.some(id=>SPEAKERS[id])?1:0};
 scores.pairs=scores.trios=scores.challenges=0;
 for(const p of projects)if(s.projects[p.id]){
  if(p.kind==='pair')scores.pairs++;
  if(p.kind==='triple')scores.trios++;
  if(challenges[p.kind])scores.challenges++;
 }
 return scores;
}
export function awardBadges(s,db){
 const m=metrics(s,db),added=[];
 for(const a of achievements)if(!s.badges[a.id]&&m[a.stat]>=a.n){s.badges[a.id]=true;added.push(a.id);}
 return added;
}

export function titleFor(p,t){
 if(p.name)return t(p.name);
 if(challenges[p.kind])return t(challenges[p.kind][0])+' · '+t(T[p.topics[0]].name);
 if(p.id==='azure-fabric')return t('Datenumzug');
 return p.topics.map(k=>t(T[k].name)).join(' + ');
}
export function missionFor(p,t){
 if(challenges[p.kind])return t(challenges[p.kind][1]);
 if(p.kind==='grand365')return t('Gewinne alle drei Aufträge mit Karten aus drei Boostern und verbrauche genau fünf Energiepunkte.');
 if(p.kind==='win')return t('Gewinne mit Karten aus {0} verschiedenen Boostern.').replace('{0}',p.n);
 if(p.kind==='gear')return t('Spiele ausgerüstete Karten aus {0} Boostern.').replace('{0}',p.n);
 if(p.kind==='mix')return t('Spiele Karten aus {0} verschiedenen Boostern.').replace('{0}',p.n);
 return t('Setze Karten aus diesen Boostern im selben Duell ein.');
}
