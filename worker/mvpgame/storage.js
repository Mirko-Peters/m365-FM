const seconds=()=>Math.floor(Date.now()/1000);
export function saveQuery(d,u,extra='',values=[]){
  const state=JSON.stringify(u.state);
  if(!u.rev)return d.prepare('INSERT OR IGNORE INTO mvp_game_players(pid,user_id,rev,state,touched) VALUES(?,?,1,?,?)')
    .bind(u.pid,u.member.id,state,seconds());
  return d.prepare('UPDATE mvp_game_players SET state=?,rev=rev+1,touched=? WHERE pid=? AND rev=? AND user_id IS ? '+extra)
    .bind(state,seconds(),u.pid,u.rev,u.member.id,...values);
}
export class Conflict extends Error {}
export function changed(x){if(!x?.meta?.changes)throw new Conflict();}
