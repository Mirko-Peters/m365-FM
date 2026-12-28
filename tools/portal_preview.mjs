// Read-only local UX preview of the generated docs + r2out trees.
// Usage: node tools/portal_preview.mjs <build directory> 3000 [0.0.0.0]
// No OAuth, remote API, vector service, ad requests or search analytics.
import { createServer } from "node:http";
import { readFileSync, realpathSync, readdirSync, statSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { handleSearch } from "../worker/src/search.js";

const source = resolve(process.argv[2] || ".");
const port = Number(process.argv[3] || 3000), host = process.argv[4] || "127.0.0.1";
const SITE = "https://www.m365.fm";
const headers = {
  "cache-control": "no-store", "x-robots-tag": "noindex, nofollow", "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff",
  "content-security-policy": "default-src 'self'; connect-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data: https://img.m365.fm; frame-src 'none'; form-action 'self'; base-uri 'none'; worker-src 'none'",
};
const types = { ".html": "text/html", ".css": "text/css", ".js": "application/javascript", ".json": "application/json",
  ".svg": "image/svg+xml", ".woff2": "font/woff2", ".webp": "image/webp", ".jpeg": "image/jpeg", ".jpg": "image/jpeg",
  ".png": "image/png", ".ico": "image/x-icon", ".xml": "application/xml", ".txt": "text/plain", ".webmanifest": "application/manifest+json" };

function publicFile(path) {
  if (!path.startsWith("/") || /[\\\0]|\/\.|\/\//.test(path) ||
      /^\/(?:api|meta|admin|__|blog-(?:import|content)|search\/(?:part-|manifest))/.test(path)) return;
  for (const dir of ["docs", "r2out"]) {
    const root = realpathSync(join(source, dir));
    try {
      const file = realpathSync(join(root, path.endsWith("/") ? path + "index.html" : path));
      if (file.startsWith(root + sep) && statSync(file).isFile() && Object.hasOwn(types, extname(file))) return file;
    } catch { /* try the other tree */ }
  }
}

function index() {
  const db = new DatabaseSync(":memory:");
  const migrations = new URL("../worker/migrations/", import.meta.url);
  for (const f of readdirSync(migrations).filter((f) => f.endsWith(".sql")).sort()) db.exec(readFileSync(new URL(f, migrations), "utf8"));
  db.exec("CREATE VIRTUAL TABLE search_fts USING fts5(title,keywords,summary,tokenize='trigram'); BEGIN");
  const add = db.prepare("INSERT OR REPLACE INTO search_doc(id,url,lang,type,title,title_norm,summary,keywords,entities,date,image,h,gone,updated,grp) VALUES(?,?,?,?,?,?,?,?,?,?,?,'preview',0,1,?)");
  const dir = join(source, "r2out", "search");
  const manifest = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
  for (let n = 1; n <= manifest.parts; n++) {
    for (const doc of JSON.parse(readFileSync(join(dir, "part-" + n + ".json"), "utf8")).docs) {
      const norm = " " + doc.title.toLocaleLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " ";
      add.run(doc.id, doc.url, doc.lang, doc.type, doc.title, norm, doc.summary || "", doc.keywords || "",
        (doc.entities || []).join(","), doc.date || "", doc.image || "", (doc.group || "").replace(/\/+$/, ""));
    }
  }
  db.exec("INSERT INTO search_fts(rowid,title,keywords,summary) SELECT rowid,title,keywords,summary FROM search_doc; COMMIT");
  console.log("Local search ready", manifest.count);
  return { prepare(sql) {
    const stmt = db.prepare(sql);
    let params = [];
    return {
      bind(...args) { params = args; return this; },
      async first() { return stmt.get(...params); },
      async all() { return { results: stmt.all(...params) }; },
      async run() { return stmt.run(...params); },
    };
  } };
}

const env = { DB: index(), SITE, RL_SEARCH: { limit: async () => ({ success: true }) } };
const localize = (body) => body.replaceAll(SITE + "/", "/").replaceAll("https://api-dub.m365.fm", "")
  .replaceAll("https://img.m365.fm/release-share/", "/release-share/")
  .replace(/https:\/\/img\.m365\.fm\/ui\/portal\/([a-z-]+)\.[0-9a-f]{12}\.svg/g, "/assets/$1.svg");
createServer(async (req, res) => {
  function send(status, mime, body) {
    res.writeHead(status, { ...headers, "content-type": mime });
    res.end(req.method === "HEAD" ? null : body);
  }
  try {
    if (!["GET", "HEAD"].includes(req.method)) return send(405, "text/plain", "Read only");
    const url = new URL(req.url, SITE);
    const path = decodeURIComponent(url.pathname);
    if (path === "/api/search") {
      return await handleSearch(env, new Request(url), url, (data, status) => {
        if (data.results) data.results.forEach(row => { row.url = row.url.replace(SITE + "/", "/"); });
        send(status, types[".json"], JSON.stringify(data));
      });
    }
    const file = publicFile(path);
    if (!file) return send(404, "text/plain", "Not available in the read-only preview");
    const ext = extname(file), data = readFileSync(file);
    const text = [".html", ".json", ".css"].includes(ext);
    send(200, types[ext] + (text ? "; charset=utf-8" : ""), text ? localize(data.toString()) : data);
  } catch { send(400, "text/plain", "Invalid request"); }
}).listen(port, host, () => console.log("Read-only preview on port", port));
