-- Only an explicit share action issues a random, revocable award link.
-- No display name, company, credit balance or save snapshot in the link.
CREATE TABLE IF NOT EXISTS mvp_game_awards (
 token TEXT PRIMARY KEY,
 pid TEXT NOT NULL REFERENCES mvp_game_players(pid) ON DELETE CASCADE,
 user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 kind TEXT NOT NULL CHECK(kind IN ('badge','project')),
 milestone TEXT NOT NULL,
 UNIQUE(pid,kind,milestone)
);
CREATE INDEX IF NOT EXISTS mvp_awards_user ON mvp_game_awards(user_id);
