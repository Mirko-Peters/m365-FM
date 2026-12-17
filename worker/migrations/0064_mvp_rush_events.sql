-- One account-bound collectible per visit/event. Credits and the print are
-- granted in the same D1 transaction as the receipt. No addresses, names,
-- third-party responses, access keys or raw outbound tokens are retained.
CREATE TABLE IF NOT EXISTS mvp_game_collectibles (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  prize TEXT NOT NULL,
  issued INTEGER NOT NULL,
  token TEXT UNIQUE,
  verified INTEGER,
  proof TEXT,
  collected INTEGER,
  serial TEXT UNIQUE,
  PRIMARY KEY (user_id,prize),
  UNIQUE (prize,proof)
);
CREATE INDEX IF NOT EXISTS mvp_game_collectibles_expiry ON mvp_game_collectibles(collected,issued);
