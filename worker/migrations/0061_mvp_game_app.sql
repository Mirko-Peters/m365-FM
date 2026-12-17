-- Single-use handoff from the provider's browser to the installed game.
-- No OAuth tokens, web sessions, plain codes or PKCE verifiers are stored.
CREATE TABLE IF NOT EXISTS mvp_game_app_codes (
 digest TEXT PRIMARY KEY,
 challenge TEXT NOT NULL,
 user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 provider TEXT NOT NULL CHECK(provider IN ('github','google','linkedin')),
 expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS mvp_app_expiry ON mvp_game_app_codes(expires);
CREATE INDEX IF NOT EXISTS mvp_app_user ON mvp_game_app_codes(user_id);
