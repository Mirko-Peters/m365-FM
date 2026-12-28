// D1 reports the delta of SQLite total_changes(), including writes from
// triggers. DatabaseSync.run().changes alone counts just the outer statement.
export function d1Write(raw, sql, args) {
  const total = raw.prepare("SELECT total_changes() AS n");
  const before = total.get().n;
  const result = raw.prepare(sql).run(...args);
  return { results: [], meta: { changes: total.get().n - before, last_row_id: Number(result.lastInsertRowid) } };
}
