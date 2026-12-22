-- Collection state is separate from editorial content and removed with its account.
CREATE TABLE IF NOT EXISTS mvp_game_players (
  pid TEXT PRIMARY KEY,
  user_id INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  rev INTEGER NOT NULL,
  state TEXT NOT NULL,
  touched INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS mvp_game_expiry ON mvp_game_players(user_id, touched);
CREATE TABLE IF NOT EXISTS mvp_game_rooms (
  code TEXT PRIMARY KEY,
  -- A finished room holds the other player's unclaimed reward for seven
  -- days. Deleting a participant must not invalidate that independent claim.
  host TEXT REFERENCES mvp_game_players(pid) ON DELETE SET NULL,
  guest TEXT REFERENCES mvp_game_players(pid) ON DELETE SET NULL,
  rev INTEGER NOT NULL,
  data TEXT NOT NULL,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS mvp_room_expiry ON mvp_game_rooms(expires);
CREATE INDEX IF NOT EXISTS mvp_room_host ON mvp_game_rooms(host);
CREATE INDEX IF NOT EXISTS mvp_room_guest ON mvp_game_rooms(guest);
CREATE TABLE IF NOT EXISTS mvp_game_directory (
  id INTEGER PRIMARY KEY,
  stamp TEXT NOT NULL,
  lease INTEGER NOT NULL DEFAULT 0,
  snapshot TEXT
);
-- Single-account proof for an event visit or a personal LinkedIn connection.
-- No emails, messages, external credentials or social graphs.
CREATE TABLE IF NOT EXISTS mvp_game_proofs (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  special TEXT NOT NULL,
  ticket TEXT NOT NULL UNIQUE,
  issued INTEGER NOT NULL,
  verified INTEGER,
  verified_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  PRIMARY KEY (user_id,special)
);
-- Optional import of a verified live attendance report, scoped to a single
-- talk. Only opaque HMACs are retained. The source CSV never leaves the host.
CREATE TABLE IF NOT EXISTS mvp_game_attendance (
  session_key TEXT NOT NULL,
  proof TEXT NOT NULL,
  expires INTEGER NOT NULL,
  claimed_by INTEGER REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (session_key,proof)
);
CREATE INDEX IF NOT EXISTS mvp_game_attendance_expiry ON mvp_game_attendance(expires);
