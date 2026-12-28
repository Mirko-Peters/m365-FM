"""Static provider entry, public directory profile, schema and privacy boundaries."""
import json
import re
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
with patch("site_fetch.fetch", return_value=None):
    import site_providers as providers
    import site_members
    import site_directory
    import site_legal
    import site_search

BASE = "https://www.m365.fm"
API = "https://api-dub.m365.fm"
COMPANY = {
    "type": "o", "name": "Musterfirma", "handle": "muster", "eid": "muster", "claimed": True, "public": True,
    "eid_ok": True, "website": "https://www.muster.example/", "tagline": "Beispiel",
    "provider": {
        "services": ["training", "invented"], "products": ["m365", "sharepoint"], "languages": ["en", "de"],
        "clients": ["medium"], "delivery": ["online"], "contact": "https://muster.example/contact",
        "regions": "DE & AT", "domain_verified": True, "draft": "confidential",
        "email": "secret@muster.example", "token": "private-token",
    },
}


def render():
    pages = {}

    def page(lang, title, desc, url, body, *args, **kw):
        return dict(lang=lang, url=url, title=title, description=desc, html=kw.get("extra_head", "") + body, **kw)

    cfg = dict(BASE=BASE, api=API, write=lambda k,v: pages.update({k:v}), page=page,
               header=lambda *_: "<header></header>", footer=lambda *_: "<footer></footer>",
               footer_en=lambda: "<footer></footer>", community_tags=lambda _: '<script defer src="/assets/community.js"></script>',
               TODAY="2026-12-28", LANGS=site_members.COMM_LANGS, sitemap=[])
    with patch.object(providers.SA, "path", side_effect=lambda n: "/assets/"+n):
        providers.build(cfg)
    return cfg, pages


class ProviderTest(unittest.TestCase):
    def test_account_pages_are_generic_private_and_not_in_the_sitemap(self):
        cfg,pages=render()
        self.assertEqual(set(pages),{"de/anbieter/index.html","providers/index.html"})
        self.assertFalse(cfg["sitemap"])
        for path,doc in pages.items():
            body=doc["html"]
            self.assertTrue(doc["noindex"])
            self.assertFalse(doc["share"])
            self.assertEqual(doc["url"],BASE+"/"+path.removesuffix("index.html"))
            self.assertIn('name="referrer" content="no-referrer"',body)
            self.assertIn("history.replaceState",body)
            self.assertLess(body.index("history.replaceState"),body.index("community.js"))
            self.assertLess(body.index("community.js"),body.index("provider.js"))
            self.assertNotIn("api/org/provider/confirm",body)
            self.assertNotIn("private-provider-demo",body)
            self.assertNotIn("muster.example",body)
            m=re.search(r'<script type="application/json" id="pv-config">(.+?)</script>',body)
            conf=json.loads(m[1])
            self.assertEqual(conf["api"],API)
            self.assertEqual(conf["lang"],doc["lang"])
            self.assertEqual(set(conf["fields"]),set(providers.LABELS))
            self.assertIn('id="provider-portal"',body)
            # generate_site.single_main adds id="main" during final assembly.
            self.assertIn('<main class="pv">',body)
            self.assertNotIn('id="main"',body)
            self.assertIn('id="pv-alert"',body)

    def test_public_page_and_schema_use_only_released_answers(self):
        cfg,pages=render()
        site_members.build(cfg, [], [COMPANY])
        for lang,prefix,entry,label in [("de","de/","/de/anbieter/","Schulungen"),("en","","/providers/","Training")]:
            body=pages[prefix+"community/c/muster/index.html"]["html"]
            self.assertIn(entry+"?company=muster",body)
            self.assertIn(entry,pages[prefix+"community/companies/index.html"]["html"])
            self.assertIn(label,body)
            self.assertIn('rel="noopener noreferrer nofollow ugc"',body)
            self.assertIn("DE &amp; AT",body)
            self.assertNotIn("invented",body)
            self.assertNotRegex(body,"confidential|private-token|secret@")
            self.assertIn("Firmendomain" if lang=="de" else "Company domain",body)
            schema = site_members.org_ld(BASE, COMPANY, {}, lang)
            self.assertEqual(schema["makesOffer"][0]["itemOffered"]["name"], label)
            self.assertIn("SharePoint und OneDrive" if lang=="de" else "SharePoint and OneDrive", schema["knowsAbout"])
        node=site_members.org_ld(BASE,COMPANY,{})
        self.assertEqual(node["areaServed"],"DE & AT")
        self.assertEqual(node["makesOffer"][0]["itemOffered"]["name"],"Training")
        self.assertEqual(node["contactPoint"]["availableLanguage"],["de","en"])
        self.assertIn("Microsoft 365",node["knowsAbout"])
        self.assertNotRegex(json.dumps(node),"confidential|private-token|secret@|domain_verified")
        self.assertNotIn("memberOf",node)

    def test_company_search_terms_come_only_from_visible_offers(self):
        url=BASE+"/community/c/muster/"
        def indexed(company):
            node=site_members.org_ld(BASE,company,{})
            html=('<html lang="en"><title>Musterfirma</title>'
                  '<script type="application/ld+json">'+json.dumps(node)+'</script></html>')
            return site_search.extract(url, html, "en", "community")["keywords"]
        terms = indexed(COMPANY)
        self.assertIn("Microsoft 365",terms)
        self.assertIn("Training",terms)
        self.assertNotRegex(terms,"invented|draft|confidential|private-token|secret@")
        for field in ("public", "claimed", "eid_ok"):
            self.assertEqual(indexed({**COMPANY, field:False}), "")
        self.assertEqual(indexed({**COMPANY,"provider":{"domain_verified":True}}), "")

    def test_no_proof_without_a_domain_and_no_unreleased_data(self):
        for name in ("public","claimed","eid_ok"):
            hidden={**COMPANY,name:False}
            self.assertEqual(providers.public_html(hidden,"de"),"")
            self.assertNotIn("makesOffer",site_members.org_ld(BASE,hidden,{}))
        for val in (None, {}, {"draft":{"name":"privat"}}, {"domain_verified":"true"}):
            self.assertEqual(providers.public_html({**COMPANY,"provider":val},"de"),"")
        self.assertNotIn("Firmendomain",providers.public_html({**COMPANY,"provider":{"services":["training"]}},"de"))
        for bad in ("http://muster.example/page","https://muster.example.bad.example/",
                    "https://name:password@muster.example/","javascript:alert(1)","https://muster.example/hi?token=secret"):
            o={**COMPANY,"provider":{"contact":bad,"regions":"<img src=x onerror=alert(1)>"}}
            body=providers.public_html(o,"de")
            self.assertNotIn("href=",body)
            self.assertNotIn("<img",body)
            self.assertIn("&lt;img",body)
            self.assertNotIn("contactPoint",site_members.org_ld(BASE,o,{}))

    def test_localised_entry_points_and_privacy_text(self):
        self.assertEqual(providers.url(BASE,"de","firma"),BASE+"/de/anbieter/?company=firma")
        self.assertEqual(providers.url(BASE,"en",entity="firma"),BASE+"/providers/?entity=firma")
        self.assertEqual(providers.url(BASE,"fr",'"><script>'),BASE+"/providers/")
        self.assertTrue(set(site_members.COMM_LANGS).issubset(providers.CTA))
        self.assertIn('id="anbieter"',site_legal.privacy_de())
        self.assertIn('id="providers"',site_legal.privacy_en())
        self.assertNotIn("innerHTML",(ROOT/"assets/provider.js").read_text("utf-8"))
        self.assertNotIn("localStorage.",(ROOT/"assets/provider.js").read_text("utf-8"))
        self.assertNotIn("provider-demo",(ROOT/"assets/provider.js").read_text("utf-8"))

    def test_public_directory_lists_the_supported_languages_and_escapes_the_label(self):
        item = {"type":"company","name":"Firma","url":BASE+"/community/c/muster/",
                "provider":{"summary":["Schulung & Beratung","Training"],"languages":["de","en","pl"]}}
        self.assertEqual(site_directory._facets([item])["lang"], ["de","en","pl"])
        self.assertIn("Schulung &amp; Beratung",site_directory._list([item],"de",{"none":"-"}))
        self.assertIn("Training",site_directory._list([item],"en",{"none":"-"}))
        self.assertIn(BASE+"/de/community/c/muster/", site_directory._list([item],"de",{"none":"-"}))
        self.assertEqual(site_directory._item_href(item, "en"), item["url"])
        for alternate in [BASE+"/de/community/c/muster/", "https://extern.de/community/c/muster/", "/events/example/"]:
            self.assertEqual(site_directory._item_href({**item,"url":alternate},"de"), alternate)


if __name__=="__main__":
    unittest.main()
