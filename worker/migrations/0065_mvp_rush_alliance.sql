-- Membership is part of the player's versioned save. A company belongs
-- to at most one private alliance. Never maintain a second roster.
CREATE INDEX IF NOT EXISTS mvp_game_alliance_code
 ON mvp_game_players(json_extract(state,'$.alliance.code'))
 WHERE json_extract(state,'$.alliance.code') IS NOT NULL;

-- One contribution and payout record per account and UTC week. Leaving
-- cannot take away a partner's earned progress or reset the weekly cap.
CREATE TABLE IF NOT EXISTS mvp_game_alliance_work(
 user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 week INTEGER NOT NULL,
 code TEXT NOT NULL,
 points INTEGER NOT NULL CHECK(points BETWEEN 1 AND 12),
 receipt TEXT UNIQUE,
 PRIMARY KEY(user_id,week)
);
CREATE INDEX IF NOT EXISTS mvp_game_alliance_rollup ON mvp_game_alliance_work(week,code);
