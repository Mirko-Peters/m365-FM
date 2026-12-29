// Only approved topic IDs leave the API. No raw phrases, exact times, visitor IDs,
// one-off searches, dates or volumes are exposed by this public endpoint.
import topics from "../../data/search_topics.json" with { type: "json" };

const aliases = JSON.stringify(Object.fromEntries(Object.entries(topics)
  .flatMap(([key, terms]) => terms.map(term => [term.toLowerCase(), key]))));

export async function searchTrends(db, min, now = Date.now()) {
  const day = offset => new Date(now - offset * 86400000).toISOString().slice(0, 10);
  // search_q has UTC days, not timestamps. Break same-day ties by demand.
  // Aggregate aliases across languages before applying the public threshold.
  const rows = (await db.prepare(
    "WITH approved AS (SELECT key term,value topic FROM json_each(?)) " +
    "SELECT a.topic topic,MAX(q.day) last_day,SUM(q.n) volume " +
    "FROM search_q q JOIN approved a ON q.q_norm=a.term " +
    "WHERE q.day BETWEEN ? AND ? AND q.zero=0 GROUP BY a.topic " +
    "HAVING SUM(q.n)>=? AND COUNT(DISTINCT q.day)>=2 ORDER BY volume DESC,last_day DESC,topic ASC"
  ).bind(aliases, day(27), day(0), Math.max(3, min || 0)).all()).results || [];
  const allowed = rows.filter(r => Object.hasOwn(topics, r.topic));
  const top = allowed.slice(0, 3).map(r => r.topic);
  const latest = allowed.filter(r => r.last_day >= day(6))
    .sort((a, b) => b.last_day.localeCompare(a.last_day) || b.volume - a.volume || a.topic.localeCompare(b.topic))
    .slice(0, 3).map(r => r.topic);
  return { latest, top };
}

export async function handleSearchTrends(db, request, min, J) {
  if (request.method !== "GET") return J({ error: "method_not_allowed" }, 405);
  const headers = { "cache-control": "public, max-age=600", "x-robots-tag": "noindex" };
  return J(await searchTrends(db, min), 200, headers);
}
