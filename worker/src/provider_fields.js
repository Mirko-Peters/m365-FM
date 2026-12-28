// Shared, strictly allowlisted public projection. Both callers have already
// joined the current public, confirmed company to published_eid in SQL.
import fields from "../../data/provider_fields.json" with { type: "json" };

export function publicChoices(data) {
  const out={regions:typeof data.regions==="string"?data.regions.slice(0,180):""};
  for (const [k,v] of Object.entries(fields))
    out[k]=Object.keys(v.options).filter(x=>Array.isArray(data[k]) && data[k].includes(x));
  return out;
}

export function directoryChoices(answers) {
  if (!answers) return null;
  let parsed;
  try { parsed=JSON.parse(answers); } catch { return null; }
  if (!parsed || typeof parsed!=="object" || Array.isArray(parsed)) return null;
  const p=publicChoices(parsed);
  const words=(k,i)=>p[k].map(v=>fields[k].options[v][i]);
  p.summary=[0,1].map(i=>[words("services",i).slice(0,3).join(", "),words("products",i).slice(0,3).join(", "),
    p.languages.map(l=>l.toUpperCase()).join(", ")].filter(Boolean).join(" · "));
  return p;
}

export function directoryMatches(item,query) {
  if (!query) return true;
  // Keep the original display names. Also match unaccented typing and
  // text pasted from keyboards that send a separate combining accent.
  const fold=s=>s.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  query=fold(query).trim();
  if (!query) return false;
  const base=fold([item.name,item.headline,item.city,item.country,...item.topics,...item.programs].join(" "));
  if (base.includes(query)) return true;
  const p=item.provider;
  if (!p) return false;
  const terms=[base,p.regions];
  for (const k of Object.keys(fields)) for (const option of p[k]) terms.push(option,...fields[k].options[option]);
  const corpus=fold(terms.join(" "));
  return query.split(/\s+/).every(word=>corpus.includes(word));
}
