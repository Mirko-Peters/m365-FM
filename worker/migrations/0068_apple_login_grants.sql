-- One revocation grant per Apple subject. Keys and plaintext never enter D1.
-- Account merges keep the original mapping. Unlink and deletion revoke it.
CREATE TABLE IF NOT EXISTS apple_login_grants (
  ref TEXT PRIMARY KEY,
  sealed TEXT NOT NULL
);
