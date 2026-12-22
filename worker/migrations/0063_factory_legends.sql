-- One pairwise identifier per consenting community member. No data copied from profiles.
-- A subsequent consent replaces the last short-lived challenge. No bearer token storage.
CREATE TABLE IF NOT EXISTS factory_legends_identity (
  user_id INTEGER NOT NULL PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL UNIQUE,
  code_hash TEXT UNIQUE,
  challenge TEXT,
  expires INTEGER,
  flow_hash TEXT NOT NULL,
  issued INTEGER NOT NULL
);
