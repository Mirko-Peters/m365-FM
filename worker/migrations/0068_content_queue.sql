-- One coalescing outbox, committed in the same transaction as the editorial
-- change. No text, addresses, draft IDs or credentials leave D1. Acknowledging
-- an older token cannot consume a concurrent edit. Only /export supplies content.
CREATE TABLE IF NOT EXISTS edition_search (
  id TEXT PRIMARY KEY, fetched INTEGER NOT NULL, revision INTEGER NOT NULL
);

CREATE TRIGGER IF NOT EXISTS edition_wiki_rev_insert AFTER INSERT ON wiki_rev WHEN (NEW.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_wiki_rev_update AFTER UPDATE ON wiki_rev WHEN (NEW.status='live' OR OLD.status='live') AND (NEW.status IS NOT OLD.status OR NEW.body IS NOT OLD.body OR NEW.lang IS NOT OLD.lang OR NEW.term IS NOT OLD.term)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_wiki_rev_delete AFTER DELETE ON wiki_rev WHEN (OLD.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_blog_coauthors_insert AFTER INSERT ON blog_coauthors WHEN (NEW.status='confirmed')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_blog_coauthors_update AFTER UPDATE ON blog_coauthors WHEN (NEW.status='confirmed' OR OLD.status='confirmed')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_blog_coauthors_delete AFTER DELETE ON blog_coauthors WHEN (OLD.status='confirmed')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_item_guests_insert AFTER INSERT ON item_guests WHEN (NEW.status='confirmed')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_item_guests_update AFTER UPDATE ON item_guests WHEN (NEW.status='confirmed' OR OLD.status='confirmed')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_item_guests_delete AFTER DELETE ON item_guests WHEN (OLD.status='confirmed')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_entity_claims_insert AFTER INSERT ON entity_claims WHEN (NEW.status='verified')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_entity_claims_update AFTER UPDATE ON entity_claims WHEN (NEW.status='verified' OR OLD.status='verified') AND (NEW.status IS NOT OLD.status OR NEW.user_id IS NOT OLD.user_id)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_entity_claims_delete AFTER DELETE ON entity_claims WHEN (OLD.status='verified')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_blog_posts_insert AFTER INSERT ON blog_posts WHEN (NEW.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_blog_posts_update AFTER UPDATE ON blog_posts WHEN (NEW.status='live' OR OLD.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_blog_posts_delete AFTER DELETE ON blog_posts WHEN (OLD.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_yt_videos_insert AFTER INSERT ON yt_videos WHEN (NEW.status='published')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_yt_videos_update AFTER UPDATE ON yt_videos WHEN (NEW.status='published' OR OLD.status='published')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_yt_videos_delete AFTER DELETE ON yt_videos WHEN (OLD.status='published')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_pod_episodes_insert AFTER INSERT ON pod_episodes WHEN (NEW.status='published')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_pod_episodes_update AFTER UPDATE ON pod_episodes WHEN (NEW.status='published' OR OLD.status='published')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_pod_episodes_delete AFTER DELETE ON pod_episodes WHEN (OLD.status='published')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_lib_items_insert AFTER INSERT ON lib_items WHEN (NEW.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_lib_items_update AFTER UPDATE ON lib_items WHEN (NEW.status='live' OR OLD.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_lib_items_delete AFTER DELETE ON lib_items WHEN (OLD.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_events_insert AFTER INSERT ON events WHEN (NEW.public=1)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_events_update AFTER UPDATE ON events WHEN (NEW.public=1 OR OLD.public=1) AND (NEW.public IS NOT OLD.public OR NEW.handle IS NOT OLD.handle OR NEW.owner_id IS NOT OLD.owner_id OR NEW.title IS NOT OLD.title OR NEW.summary IS NOT OLD.summary OR NEW.about IS NOT OLD.about OR NEW.start IS NOT OLD.start OR NEW.end IS NOT OLD.end OR NEW.mode IS NOT OLD.mode OR NEW.location IS NOT OLD.location OR NEW.country IS NOT OLD.country OR NEW.url IS NOT OLD.url OR NEW.tickets_url IS NOT OLD.tickets_url OR NEW.free IS NOT OLD.free OR NEW.lang IS NOT OLD.lang OR NEW.topics IS NOT OLD.topics OR NEW.tz IS NOT OLD.tz OR NEW.retired IS NOT OLD.retired OR NEW.merged_into IS NOT OLD.merged_into OR NEW.entity IS NOT OLD.entity OR NEW.organizer_name IS NOT OLD.organizer_name)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_events_delete AFTER DELETE ON events WHEN (OLD.public=1)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_event_sessions_insert AFTER INSERT ON event_sessions WHEN (NEW.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_event_sessions_update AFTER UPDATE ON event_sessions WHEN (NEW.status='live' OR OLD.status='live') AND (NEW.event_id IS NOT OLD.event_id OR NEW.title IS NOT OLD.title OR NEW.abstract IS NOT OLD.abstract OR NEW.start IS NOT OLD.start OR NEW.end IS NOT OLD.end OR NEW.room IS NOT OLD.room OR NEW.track IS NOT OLD.track OR NEW.level IS NOT OLD.level OR NEW.lang IS NOT OLD.lang OR NEW.topics IS NOT OLD.topics OR NEW.speakers IS NOT OLD.speakers OR NEW.recording_url IS NOT OLD.recording_url OR NEW.status IS NOT OLD.status OR NEW.merged_into IS NOT OLD.merged_into)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_event_sessions_delete AFTER DELETE ON event_sessions WHEN (OLD.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_feed_items_insert AFTER INSERT ON feed_items WHEN (NEW.hidden=0)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_feed_items_update AFTER UPDATE ON feed_items WHEN (NEW.hidden=0 OR OLD.hidden=0) AND (NEW.url IS NOT OLD.url OR NEW.title IS NOT OLD.title OR NEW.published IS NOT OLD.published OR NEW.hidden IS NOT OLD.hidden OR NEW.summary IS NOT OLD.summary OR NEW.thumb IS NOT OLD.thumb OR NEW.body IS NOT OLD.body OR NEW.topics IS NOT OLD.topics OR NEW.keypoints IS NOT OLD.keypoints OR NEW.faq IS NOT OLD.faq)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_feed_items_delete AFTER DELETE ON feed_items WHEN (OLD.hidden=0)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_item_tr_insert AFTER INSERT ON item_tr
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_item_tr_update AFTER UPDATE ON item_tr WHEN (NEW.title IS NOT OLD.title OR NEW.summary IS NOT OLD.summary OR NEW.body IS NOT OLD.body)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_item_tr_delete AFTER DELETE ON item_tr
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_i18n_override_insert AFTER INSERT ON i18n_override
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_i18n_override_update AFTER UPDATE ON i18n_override WHEN (NEW.text IS NOT OLD.text OR NEW.src_hash IS NOT OLD.src_hash)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_i18n_override_delete AFTER DELETE ON i18n_override
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_episode_notes_insert AFTER INSERT ON episode_notes
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_episode_notes_update AFTER UPDATE ON episode_notes WHEN (NEW.body IS NOT OLD.body OR NEW.keypoints IS NOT OLD.keypoints OR NEW.faq IS NOT OLD.faq)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_episode_notes_delete AFTER DELETE ON episode_notes
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_entity_rev_insert AFTER INSERT ON entity_rev WHEN (NEW.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_entity_rev_update AFTER UPDATE ON entity_rev WHEN (NEW.status='live' OR OLD.status='live') AND (NEW.data IS NOT OLD.data OR NEW.status IS NOT OLD.status)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_entity_rev_delete AFTER DELETE ON entity_rev WHEN (OLD.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_entity_q_insert AFTER INSERT ON entity_q WHEN (NEW.hidden=0)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_entity_q_update AFTER UPDATE ON entity_q WHEN (NEW.hidden=0 OR OLD.hidden=0) AND (NEW.q IS NOT OLD.q OR NEW.hidden IS NOT OLD.hidden)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_entity_q_delete AFTER DELETE ON entity_q WHEN (OLD.hidden=0)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_entity_a_insert AFTER INSERT ON entity_a WHEN (NEW.hidden=0)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_entity_a_update AFTER UPDATE ON entity_a WHEN (NEW.hidden=0 OR OLD.hidden=0) AND (NEW.a IS NOT OLD.a OR NEW.hidden IS NOT OLD.hidden OR NEW.accepted IS NOT OLD.accepted)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_entity_a_delete AFTER DELETE ON entity_a WHEN (OLD.hidden=0)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_guest_listings_insert AFTER INSERT ON guest_listings WHEN (NEW.active=1)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_guest_listings_update AFTER UPDATE ON guest_listings WHEN (NEW.active=1 OR OLD.active=1)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_guest_listings_delete AFTER DELETE ON guest_listings WHEN (OLD.active=1)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_profiles_insert AFTER INSERT ON profiles WHEN (NEW.public=1)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_profiles_update AFTER UPDATE ON profiles WHEN (NEW.public=1 OR OLD.public=1) AND (NEW.handle IS NOT OLD.handle OR NEW.headline IS NOT OLD.headline OR NEW.about IS NOT OLD.about OR NEW.company IS NOT OLD.company OR NEW.job IS NOT OLD.job OR NEW.country IS NOT OLD.country OR NEW.show_org IS NOT OLD.show_org OR NEW.public IS NOT OLD.public)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_profiles_delete AFTER DELETE ON profiles WHEN (OLD.public=1)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_users_update AFTER UPDATE ON users WHEN (NEW.banned IS NOT OLD.banned OR NEW.name IS NOT OLD.name)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_users_delete AFTER DELETE ON users
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_shows_insert AFTER INSERT ON shows WHEN (NEW.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_shows_update AFTER UPDATE ON shows WHEN (NEW.status='live' OR OLD.status='live') AND (NEW.status IS NOT OLD.status OR NEW.title IS NOT OLD.title OR NEW.slug IS NOT OLD.slug OR NEW.descr IS NOT OLD.descr OR NEW.site IS NOT OLD.site OR NEW.image IS NOT OLD.image OR NEW.lang IS NOT OLD.lang)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_shows_delete AFTER DELETE ON shows WHEN (OLD.status='live')
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_show_eps_insert AFTER INSERT ON show_eps
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_show_eps_update AFTER UPDATE ON show_eps WHEN (NEW.show_id IS NOT OLD.show_id OR NEW.slug IS NOT OLD.slug OR NEW.title IS NOT OLD.title OR NEW.descr IS NOT OLD.descr OR NEW.pub IS NOT OLD.pub OR NEW.audio IS NOT OLD.audio OR NEW.dur IS NOT OLD.dur OR NEW.image IS NOT OLD.image OR NEW.season IS NOT OLD.season OR NEW.num IS NOT OLD.num OR NEW.link IS NOT OLD.link OR NEW.tr_url IS NOT OLD.tr_url OR NEW.transcript IS NOT OLD.transcript)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_show_eps_delete AFTER DELETE ON show_eps
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;

CREATE TRIGGER IF NOT EXISTS edition_orgs_insert AFTER INSERT ON orgs WHEN (NEW.public=1)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_orgs_update AFTER UPDATE ON orgs WHEN (NEW.public=1 OR OLD.public=1)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
CREATE TRIGGER IF NOT EXISTS edition_orgs_delete AFTER DELETE ON orgs WHEN (OLD.public=1)
BEGIN
  INSERT INTO meta(k,v) VALUES('edition_pending',unixepoch()||':'||lower(hex(randomblob(12))))
    ON CONFLICT(k) DO UPDATE SET v=excluded.v;
END;
