-- 0068 belongs to the selective site release. Provider data is independent.
-- Shared drafts are private to the firm's active editing team. The public
-- renderer only reads answers tied to the currently confirmed entity.
CREATE TABLE IF NOT EXISTS org_provider (
  org_id INTEGER PRIMARY KEY REFERENCES orgs(id) ON DELETE CASCADE,
  revision INTEGER NOT NULL DEFAULT 0,
  mutation TEXT NOT NULL DEFAULT '',
  draft TEXT,
  draft_base TEXT NOT NULL DEFAULT '',
  answers TEXT,
  published_eid TEXT NOT NULL DEFAULT '',
  published_at INTEGER NOT NULL DEFAULT 0,
  updated INTEGER NOT NULL
);
-- No addresses or unencrypted confirmation secrets are retained.
CREATE TABLE IF NOT EXISTS org_provider_check (
  org_id INTEGER NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  eid TEXT NOT NULL,
  domain TEXT NOT NULL,
  token_hash TEXT NOT NULL,
  expires INTEGER NOT NULL,
  confirmed_at INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(org_id,user_id)
);
CREATE INDEX IF NOT EXISTS provider_expiry ON org_provider_check(expires) WHERE confirmed_at=0;
-- Keep cleanup independent of SQLite's per-connection foreign key setting.
CREATE TRIGGER IF NOT EXISTS provider_org_delete AFTER DELETE ON orgs BEGIN
  DELETE FROM org_provider WHERE org_id=OLD.id;
  DELETE FROM org_provider_check WHERE org_id=OLD.id;
END;
CREATE TRIGGER IF NOT EXISTS provider_user_delete AFTER DELETE ON users BEGIN
  DELETE FROM org_provider_check WHERE user_id=OLD.id;
END;
CREATE TRIGGER IF NOT EXISTS provider_member_delete AFTER DELETE ON org_members BEGIN
  DELETE FROM org_provider_check WHERE org_id=OLD.org_id AND user_id=OLD.user_id;
END;
CREATE TRIGGER IF NOT EXISTS provider_member_update AFTER UPDATE ON org_members
WHEN NEW.role NOT IN ('owner','admin') OR NEW.status!='active' OR NEW.org_id!=OLD.org_id OR NEW.user_id!=OLD.user_id BEGIN
  DELETE FROM org_provider_check WHERE org_id=OLD.org_id AND user_id=OLD.user_id;
END;
CREATE TRIGGER IF NOT EXISTS provider_site_update AFTER UPDATE ON orgs
WHEN rtrim(OLD.website,'/') IS NOT rtrim(NEW.website,'/') OR NEW.unclaimed=1 BEGIN
  DELETE FROM org_provider_check WHERE org_id=OLD.id;
  DELETE FROM org_provider WHERE org_id=OLD.id AND NEW.unclaimed=1;
END;
-- Losing the last domain proof also changes the public profile. Use the
-- normal org update path so selective releases see membership changes.
CREATE TRIGGER IF NOT EXISTS provider_proof_removed AFTER DELETE ON org_provider_check
WHEN OLD.confirmed_at>0 BEGIN
  UPDATE orgs SET public=public WHERE id=OLD.org_id AND public=1;
END;
CREATE TRIGGER IF NOT EXISTS provider_link_update AFTER UPDATE ON org_entity
WHEN OLD.eid IS NOT NEW.eid OR NEW.confirmed=0 BEGIN
  DELETE FROM org_provider_check WHERE org_id=OLD.org_id;
  UPDATE org_provider SET answers=NULL, published_eid='', published_at=0, revision=revision+1 WHERE org_id=OLD.org_id;
END;
CREATE TRIGGER IF NOT EXISTS provider_link_delete AFTER DELETE ON org_entity BEGIN
  DELETE FROM org_provider_check WHERE org_id=OLD.org_id;
  UPDATE org_provider SET answers=NULL, published_eid='', published_at=0, revision=revision+1 WHERE org_id=OLD.org_id;
END;

-- One-time, manually confirmed invitations only. One row per mailbox group;
-- no recipient, message, raw token, or identifying company name is retained.
CREATE TABLE IF NOT EXISTS org_provider_invitation (
  recipient_key TEXT PRIMARY KEY NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  org_ids TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('reserved','sent','unconfirmed')),
  created INTEGER NOT NULL
);
