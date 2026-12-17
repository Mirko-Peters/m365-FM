import { DatabaseSync } from 'node:sqlite';
import { readFileSync,readdirSync } from 'node:fs';

// Minimal account schema. exec() verifies that the migration
// can be applied twice, exactly as with the project's other worker tests.
export function gameDb(path=':memory:',full=false) {
  const raw=new DatabaseSync(path);
  if(full){
    const dir=new URL('../migrations/',import.meta.url);
    for(const name of readdirSync(dir).filter(n=>n.endsWith('.sql')).sort())raw.exec(readFileSync(new URL(name,dir),'utf8'));
  }
  raw.exec('PRAGMA foreign_keys=ON; CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY,name TEXT,provider TEXT,sub TEXT,role TEXT,banned INTEGER DEFAULT 0,merged_into INTEGER)');
  raw.exec('CREATE TABLE IF NOT EXISTS audit (user_id INTEGER,action TEXT,created INTEGER)');
  raw.exec('CREATE TABLE IF NOT EXISTS mail_addr (user_id INTEGER PRIMARY KEY,email TEXT NOT NULL,verified INTEGER DEFAULT 0)');
  raw.exec('CREATE TABLE IF NOT EXISTS user_identities (id INTEGER PRIMARY KEY,user_id INTEGER NOT NULL,provider TEXT NOT NULL,sub TEXT NOT NULL,created INTEGER DEFAULT 0,UNIQUE(provider,sub))');
  const ddl=readFileSync(new URL('../migrations/0059_mvp_game.sql', import.meta.url),'utf8');
  raw.exec(ddl); raw.exec(ddl);
  const push=readFileSync(new URL('../migrations/0060_mvp_game_push.sql',import.meta.url),'utf8');
  raw.exec(push);raw.exec(push);
  const app=readFileSync(new URL('../migrations/0061_mvp_game_app.sql',import.meta.url),'utf8');
  raw.exec(app);raw.exec(app);
  const awards=readFileSync(new URL('../migrations/0062_mvp_game_award.sql',import.meta.url),'utf8');
  raw.exec(awards);raw.exec(awards);
  const events=readFileSync(new URL('../migrations/0064_mvp_rush_events.sql',import.meta.url),'utf8');
  raw.exec(events);raw.exec(events);
  const team=readFileSync(new URL('../migrations/0065_mvp_rush_alliance.sql',import.meta.url),'utf8');
  raw.exec(team);raw.exec(team);
  const cup=readFileSync(new URL('../migrations/0066_mvp_rush_tournament.sql',import.meta.url),'utf8');
  raw.exec(cup);raw.exec(cup);
  const web=readFileSync(new URL('../migrations/0067_mvp_rush_web_signin.sql',import.meta.url),'utf8');
  raw.exec(web);raw.exec(web);
  return {raw,prepare(sql){
    const stmt=raw.prepare(sql);
    let args=[];
    const api={bind(...v){args=v;return api;},first(){return stmt.get(...args)??null;},
      all(){return {results:stmt.all(...args)};},run(){const meta=stmt.run(...args);return {meta:{...meta,last_row_id:Number(meta.lastInsertRowid)}};}};
    if(full)for(const k of ['first','run','all']){
      const sync=api[k];
      api[k]=async()=>sync();
    }
    return api;
  },async batch(requests){
    raw.exec('BEGIN IMMEDIATE');
    try{const results=requests.map(r=>r.run());if(full)await Promise.all(results);raw.exec('COMMIT');return Promise.all(results);}
    catch(e){raw.exec('ROLLBACK');throw e;}
  }};
}
