-- One row per browser sign-in. A 90-second receipt is atomically rotated to
-- an opaque, game-only session. Never store a cookie, grant or OAuth token.
CREATE TABLE IF NOT EXISTS mvp_game_web_sessions (
 digest TEXT PRIMARY KEY,
 challenge TEXT,
 community_hash TEXT NOT NULL,
 user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 provider TEXT NOT NULL CHECK(provider IN ('github','google','linkedin')),
 expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS mvp_web_expiry ON mvp_game_web_sessions(expires);
CREATE INDEX IF NOT EXISTS mvp_web_community ON mvp_game_web_sessions(community_hash);
CREATE INDEX IF NOT EXISTS mvp_web_user ON mvp_game_web_sessions(user_id);
