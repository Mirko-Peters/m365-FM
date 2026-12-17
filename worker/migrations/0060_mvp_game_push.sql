-- Voluntary permissions for the game host only. The community digest
-- never subscribes a player, and leaving this game does not touch it.
CREATE TABLE IF NOT EXISTS mvp_game_push (
 endpoint TEXT PRIMARY KEY,
 user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 auth TEXT NOT NULL,
 p256dh TEXT NOT NULL,
 lang TEXT NOT NULL,
 daily INTEGER NOT NULL CHECK(daily IN (0,1)),
 turns INTEGER NOT NULL CHECK(turns IN (0,1)),
 touched INTEGER NOT NULL,
 seen INTEGER NOT NULL DEFAULT 0,
 last_day INTEGER NOT NULL DEFAULT 0,
 last_turn INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS mvp_push_member ON mvp_game_push(user_id,turns);
CREATE INDEX IF NOT EXISTS mvp_push_reminders ON mvp_game_push(daily,last_day);
CREATE INDEX IF NOT EXISTS mvp_push_expiry ON mvp_game_push(touched);
