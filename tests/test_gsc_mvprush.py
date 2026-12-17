"""Fixture-only tests. No real accounts, secrets or network calls."""
import contextlib
import io
import json
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
import gsc_mvprush as g


def xml(url):
    suffix = 'de/card/special-youtube/' if 'cards.xml' in url else 'de/cards/m365/'
    return ('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
            g.SITE + suffix + '</loc></url></urlset>').encode()


class Console(unittest.TestCase):
    def setUp(self):
        self.rights = {g.PARENTS[1]: 'siteOwner'}
        self.sent = []
        self.listed = []
        self.inspected = []
        self.site = g.property_url(g.SITE)
        self.feed = [self.site + '/sitemaps/' + g.encode(s) for s in g.SITEMAPS]
        self.logs = io.StringIO()

    def call(self, method, url, body=None):
        if method == 'GET':
            if url == g.SITES:
                return {'siteEntry': [{'siteUrl': k, 'permissionLevel': v} for k, v in self.rights.items()]}
            self.assertIn(url, [g.property_url(u) + '/sitemaps' for u in self.rights if u in (*g.PARENTS, g.SITE)])
            return {'sitemap': [{'path': path, 'isPending': True} for path in self.listed]}
        if method == 'POST':
            self.assertEqual(url, g.INSPECT)
            self.assertIn(body['siteUrl'], self.rights)
            self.inspected.append(body['inspectionUrl'])
            return {'inspectionResult': {'indexStatusResult': {'verdict': 'NEUTRAL'}}}
        self.fail('unexpected read request')

    def put(self, method, url):
        self.assertEqual(method, 'PUT')
        self.sent.append(url)
        if url == self.site:
            self.rights[g.SITE] = 'siteOwner'
        else:
            self.listed.append(g.urllib.parse.unquote(url.split('/')[-1]))

    def run_setup(self, apply=True, public=xml):
        with contextlib.redirect_stdout(self.logs):
            return g.run(self.call, apply=apply, public=public, editor=lambda: self.put)

    def test_check_does_not_create_properties_or_submit(self):
        self.assertFalse(self.run_setup(False))
        self.assertEqual(self.sent, [])
        self.assertEqual(self.inspected, list(g.URLS))

    def test_visibility_details_are_allowlisted_and_exclude_external_urls(self):
        def read(method, url, body):
            return {'inspectionResult': {'indexStatusResult': {
                'verdict': 'NEUTRAL', 'coverageState': 'URL is unknown to Google',
                'lastCrawlTime': '2026-12-01T04:02:11.123Z', 'pageFetchState': 'SUCCESSFUL',
                'robotsTxtState': 'ALLOWED', 'indexingState': 'INDEXING_ALLOWED',
                'googleCanonical': 'https://other.invalid/private', 'referringUrls': ['private'],
            }}}

        with contextlib.redirect_stdout(self.logs):
            g.inspect(read, g.PARENTS[1])
        log = self.logs.getvalue()
        self.assertIn('unknown-to-Google SUCCESSFUL ALLOWED INDEXING_ALLOWED crawled=2026-12-01 other-canonical', log)
        self.assertIn('de/card/special-youtube/', log)
        self.assertNotIn('private', log)

    def test_public_failure_blocks_all_writes_but_preserves_read_access(self):
        def blocked(_):
            raise g.Failure(403)
        self.assertFalse(self.run_setup(False, public=blocked))
        self.assertEqual(self.inspected, list(g.URLS))
        with self.assertRaises(g.Failure):
            self.run_setup(public=blocked)
        self.assertEqual(self.sent, [])

    def test_owner_can_add_prefix_and_submits_only_once(self):
        self.assertTrue(self.run_setup())
        self.assertTrue(self.run_setup())
        self.assertEqual(self.sent, [self.site] + self.feed)
        self.assertNotIn('sc-domain', self.sent[1])

    def test_unrelated_or_restricted_user_has_no_writes(self):
        self.rights = {'sc-domain:other.example': 'siteOwner', g.SITE: 'siteUnverifiedUser'}
        self.assertFalse(self.run_setup())
        self.assertEqual(self.inspected, [])
        self.rights[g.PARENTS[1]] = 'siteRestrictedUser'
        self.assertFalse(self.run_setup())
        self.assertEqual(self.sent, [])
        self.assertNotIn('other.example', self.logs.getvalue())

    def test_full_user_submits_to_covering_domain_without_verifying_ownership(self):
        self.rights[g.PARENTS[1]] = 'siteFullUser'
        self.listed.append(g.SITEMAPS[0])
        self.assertFalse(self.run_setup())
        self.assertEqual(self.sent, [g.property_url(g.PARENTS[1]) + '/sitemaps/' + g.encode(g.SITEMAPS[1])])

    def test_reject_foreign_hosts_or_account_urls_before_writing(self):
        for bad in ['https://example.net/', g.SITE + 'play/', g.SITE + 'win/']:
            with self.assertRaises(ValueError):
                self.run_setup(public=lambda url: xml(url).replace(g.SITE.encode(), bad.encode()))
        self.assertEqual(self.sent, [])

    def test_refused_submission_does_not_appear_successful(self):
        self.rights[g.SITE] = 'siteFullUser'
        with patch.object(self, 'put', side_effect=g.Failure(403)):
            self.assertFalse(self.run_setup())
        self.assertIn('HTTP 403', self.logs.getvalue())
        self.assertNotIn('registered', self.logs.getvalue())

    def test_auth_scope_is_narrow_by_default_and_token_never_goes_to_game(self):
        raw = json.dumps({'token_uri': 'https://other.invalid/token'})
        with patch.object(g.U, 'jwt_assertion', return_value='fixture') as jwt, \
                patch.object(g, 'request', return_value=b'{"access_token":"fake"}') as req:
            call = g.authorize(raw)
            self.assertEqual(jwt.call_args.kwargs['scope'], 'https://www.googleapis.com/auth/webmasters.readonly')
            self.assertEqual(req.call_args.args[0], 'https://oauth2.googleapis.com/token')
            with self.assertRaises(ValueError):
                call('GET', g.SITEMAPS[0])
            self.assertEqual(req.call_count, 1)
            g.authorize(raw, write=True)
            self.assertEqual(jwt.call_args.kwargs['scope'], 'https://www.googleapis.com/auth/webmasters')
