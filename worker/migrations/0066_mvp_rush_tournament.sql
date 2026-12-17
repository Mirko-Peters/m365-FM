-- One sealed strategy per account and season. Deleting the game revokes
-- the plan, retaining only the admission marker until the season expires.
CREATE TABLE IF NOT EXISTS mvp_game_cup_entries(
 season TEXT NOT NULL,
 user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 seed TEXT NOT NULL,
 version INTEGER NOT NULL DEFAULT 1,
 plan TEXT,
 receipt TEXT UNIQUE,
 PRIMARY KEY(season,user_id),
 UNIQUE(season,seed)
);
CREATE INDEX IF NOT EXISTS mvp_game_cup_player ON mvp_game_cup_entries(user_id,season);

-- The draw and each knockout stage are immutable. Only per-month random
-- seeds, card IDs and match scores are stored here, never profile names.
CREATE TABLE IF NOT EXISTS mvp_game_cup_rounds(
 season TEXT NOT NULL,
 stage INTEGER NOT NULL CHECK(stage BETWEEN 0 AND 8),
 result TEXT NOT NULL,
 PRIMARY KEY(season,stage)
);
