"""Manual Search Console setup for MVP Rush. Never exports search terms.

A check is read-only. --apply can add the one fixed URL prefix to the
service account if it already owns a covering domain property, and submit
two validated sitemap URLs. No ownership changes, DNS changes or deletions.
The existing scheduled export keeps its original read-only scope.
"""
import argparse
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

import update_ai_stats as U

SITE = 'https://mvprush.m365.fm/'
PARENTS = ('sc-domain:mvprush.m365.fm', 'sc-domain:m365.fm')
SITEMAPS = (SITE + 'sitemap.xml', SITE + 'sitemap-cards.xml')
URLS = (SITE, SITE + 'de/', SITE + 'cards/', SITE + 'de/cards/',
        SITE + 'de/cards/azure/', SITE + 'de/card/special-youtube/')
# Only these English labels and fixed enums may reach the public job log.
COVERAGE = {
    'URL is unknown to Google': 'unknown-to-Google',
    'Crawled - currently not indexed': 'crawled-unindexed',
    'Discovered - currently not indexed': 'discovered-unindexed',
    'Page with redirect': 'redirect',
    'Not found (404)': 'not-found',
    'Blocked by robots.txt': 'robots-block',
    "Excluded by ‘noindex’ tag": 'noindex',
    "Excluded by 'noindex' tag": 'noindex',
    'Crawled as duplicate': 'duplicate',
    'Duplicate without user-selected canonical': 'duplicate',
    'Duplicate, Google chose different canonical than user': 'duplicate',
    'Alternate page with proper canonical tag': 'alternate',
    'URL is on Google': 'indexed',
    'Submitted and indexed': 'indexed',
    'Indexed, not submitted in sitemap': 'indexed',
    'Page is indexed': 'indexed',
    'Soft 404': 'soft-404',
    'Server error (5xx)': 'server-error',
}
SIGNALS = {
    'pageFetchState': ('SUCCESSFUL', 'SOFT_404', 'BLOCKED_ROBOTS_TXT', 'NOT_FOUND', 'ACCESS_DENIED',
                       'SERVER_ERROR', 'REDIRECT_ERROR', 'BLOCKED_4XX', 'INTERNAL_CRAWL_ERROR', 'INVALID_URL'),
    'robotsTxtState': ('ALLOWED', 'DISALLOWED'),
    'indexingState': ('INDEXING_ALLOWED', 'BLOCKED_BY_META_TAG', 'BLOCKED_BY_HTTP_HEADER', 'BLOCKED_BY_ROBOTS_TXT'),
}
BASE = 'https://searchconsole.googleapis.com/'
SITES = BASE + 'webmasters/v3/sites'
INSPECT = BASE + 'v1/urlInspection/index:inspect'
WRITE = 'https://www.googleapis.com/auth/webmasters'
FULL = {'siteOwner', 'siteFullUser'}
READ = FULL | {'siteRestrictedUser'}
MAX_BODY = 2_500_000


class Failure(Exception):
    """Only numeric HTTP codes are emitted. Never log upstream responses."""

    def __init__(self, status):
        self.status = status if isinstance(status, int) else 0
        super().__init__('HTTP ' + str(self.status))


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def request(url, method='GET', headers=None, data=None):
    if not url.startswith(BASE) and url not in (*U.TOKEN_URIS, *SITEMAPS):
        raise ValueError('unsupported destination')
    http = urllib.request.build_opener(NoRedirect())
    user_agent = 'M365FM-SitemapCheck/1.0 (+https://mvprush.m365.fm/)' if url in SITEMAPS else 'M365FM-SearchConsole/1.0'
    req = urllib.request.Request(url, method=method, headers={'User-Agent': user_agent, **(headers or {})}, data=data)
    for n in range(3):
        try:
            with http.open(req, timeout=30) as res:
                raw = res.read(MAX_BODY + 1)
            if len(raw) > MAX_BODY:
                raise ValueError('invalid length')
            return raw
        except urllib.error.HTTPError as error:
            status = error.code
        except (urllib.error.URLError, TimeoutError):
            status = 0
        if n == 2 or status not in (0, 429, 500, 502, 503, 504):
            stage = 'public XML' if url in SITEMAPS else 'Google login' if url in U.TOKEN_URIS else 'Search Console API'
            print('GSC: request failed at', stage, status)
            raise Failure(status)
        time.sleep(2 ** n)


def authorize(account, write=False):
    key = json.loads(account)
    jwt = U.jwt_assertion(key, int(time.time()), scope=WRITE if write else U.GSC_SCOPE)
    body = urllib.parse.urlencode({'grant_type': 'urn:ietf:params:oauth:grant-type:jwt-bearer',
                                   'assertion': jwt}).encode()
    response = request(U.token_uri(key), 'POST', {'Content-Type': 'application/x-www-form-urlencoded'}, body)
    token = json.loads(response)['access_token']
    if not isinstance(token, str) or not token:
        raise ValueError('empty token')

    def call(method, url, body=None):
        if not url.startswith(BASE):
            raise ValueError('outside Search Console')
        headers = {'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'}
        data = json.dumps(body).encode() if body is not None else (b'' if method == 'PUT' else None)
        return json.loads(request(url, method, headers, data) or b'{}')

    return call


def encode(value):
    return urllib.parse.quote(value, safe='')


def property_url(site):
    if site not in (SITE, *PARENTS):
        raise ValueError('unexpected site')
    return SITES + '/' + encode(site)


def validate(public=request):
    """Require public, nonempty XML from the exact game host before writing."""
    ns = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
    for n, url in enumerate(SITEMAPS):
        raw = public(url)
        if b'<!' in raw or len(raw) > MAX_BODY:
            raise ValueError('invalid XML')
        root = ET.fromstring(raw)
        locs = [x.findtext(ns + 'loc') or '' for x in root]
        path = r'card/[a-z0-9-]+/' if n else r'(?:about/mirko-peters/|updates/|cards/(?:[a-z0-9]+/)?)?'
        if root.tag != ns + 'urlset' or not locs or len(set(locs)) != len(locs) or any(
            not re.fullmatch(re.escape(SITE) + r'(?:[a-z]{2}/)?' + path, loc) for loc in locs
        ):
            raise ValueError('invalid sitemap')
        print('GSC: public', url, len(locs), 'URLs')


def sites(api):
    entries = api('GET', SITES).get('siteEntry', [])
    return {row['siteUrl']: row['permissionLevel'] for row in entries
            if row.get('siteUrl') in (SITE, *PARENTS) and row.get('permissionLevel') in READ}


def maps(api, target):
    rows = api('GET', property_url(target) + '/sitemaps').get('sitemap', [])
    return {r['path']: r for r in rows if r.get('path') in SITEMAPS}


def inspect(api, target):
    for url in URLS:
        try:
            result = api('POST', INSPECT, {'siteUrl': target, 'inspectionUrl': url, 'languageCode': 'en-US'})
            status = result['inspectionResult']['indexStatusResult']
            verdict = status['verdict']
            if verdict not in {'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'}:
                verdict = 'UNKNOWN'
            labels = [COVERAGE.get(status.get('coverageState'), 'coverage-unreported')]
            for field, allowed in SIGNALS.items():
                if status.get(field) in allowed:
                    labels.append(status[field])
            when = status.get('lastCrawlTime', '')
            if isinstance(when, str) and re.fullmatch(r'\d{4}-\d{2}-\d{2}T[\d:.]+Z', when):
                labels.append('crawled=' + when[:10])
            if status.get('googleCanonical'):
                labels.append('self-canonical' if status['googleCanonical'] == url else 'other-canonical')
            print('GSC: index', url, verdict, *labels)
        except (Failure, KeyError):
            print('GSC: index', url, 'unavailable')


def run(api, apply=False, public=request, editor=None):
    rights = sites(api)
    try:
        validate(public)
    except (Failure, ValueError, ET.ParseError):
        if apply:
            raise
        # A runner blocked by an edge filter must not stop URL inspection.
        print('GSC: public XML could not be verified from this runner')
    writer = None

    def put(url):
        nonlocal writer
        if writer is None:
            writer = editor()
        writer('PUT', url)

    # A verified parent includes this host. Never try to verify a new owner.
    if apply and SITE not in rights and any(rights.get(p) == 'siteOwner' for p in PARENTS):
        try:
            put(property_url(SITE))
            rights = sites(api)
        except Failure as err:
            print('GSC: prefix', err)
    prefix = SITE in rights
    print('GSC: verified prefix', 'yes' if prefix else 'unavailable')
    for target in (SITE, *PARENTS):
        if target in rights:
            print('GSC: visible', target, 'submission access' if rights[target] in FULL else 'read only')
    readable = next((p for p in (SITE, *PARENTS) if p in rights), None)
    if readable is None:
        print('GSC: no readable property for this game')
        return False
    target = next((p for p in (SITE, *PARENTS) if rights.get(p) in FULL), readable)
    listed = maps(api, target)
    if apply and rights[target] in FULL:
        for url in SITEMAPS:
            if url in listed and not int(listed[url].get('errors', 0)):
                continue
            try:
                put(property_url(target) + '/sitemaps/' + encode(url))
                print('GSC: submitted', url, 'for', target)
            except Failure as err:
                print('GSC: submission refused', url, err)
        listed = maps(api, target)
    ok = True
    for url in SITEMAPS:
        if url not in listed:
            print('GSC: absent', url)
            ok = False
        else:
            row = listed[url]
            errors, warnings = int(row.get('errors', 0)), int(row.get('warnings', 0))
            print('GSC: registered', url, 'pending' if row.get('isPending') else 'read',
                  'errors', errors, 'warnings', warnings)
            ok = ok and not errors
    inspect(api, readable)
    return prefix and ok


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--apply', action='store_true')
    args = parser.parse_args()
    try:
        key = os.environ['GSC_SERVICE_ACCOUNT_JSON']
        ready = run(authorize(key), args.apply, editor=lambda: authorize(key, write=True))
        if not ready:
            print('::notice::GSC: verification or sitemap submission still outstanding')
        return int(args.apply and not ready)
    except Failure as err:
        print('::error::GSC: request failed', err)
    except Exception:
        print('::error::GSC: configuration, sitemap or API response invalid')
    return 1


if __name__ == '__main__':
    sys.exit(main())
