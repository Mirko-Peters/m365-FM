"""Exercise the actual provider bundle without login providers, live data or outbound mail."""
import json
import os
from pathlib import Path
import sys
import unittest
from unittest.mock import patch
from urllib.parse import urlsplit, parse_qs

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sync_playwright = None

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
with patch("site_fetch.fetch",return_value=None):
    import site_providers as portal

BASE = "https://portal.example"
TOKEN = "a"*43


@unittest.skipIf(sync_playwright is None, "optional Playwright browser")
class ProviderBrowser(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pw = sync_playwright().start()
        try:
            path = os.environ.get("PW_CHROMIUM")
            cls.browser = cls.pw.chromium.launch(**({"executable_path":path} if path else {}))
        except Exception as exc:
            cls.pw.stop()
            if "Executable doesn't exist" in str(exc):
                raise unittest.SkipTest("Playwright browser not installed")
            raise
        cls.docs={}
        def page(lang, title, description, url, body, **kw):
            return f'<!doctype html><html lang="{lang}"><head>{kw["extra_head"]}</head><body>{body}</body></html>'
        def community(lang):
            return '<script>window.M365C='+json.dumps({"api":BASE,"lang":lang})+'</script><script defer src="/assets/community.js"></script>'
        with patch.object(portal.SA,"path",side_effect=lambda n:"/assets/"+n):
            portal.build(dict(BASE=BASE,api=BASE,header=lambda *_:"",footer=lambda *_:"",page=page,
                              write=lambda p,s:cls.docs.update({"/"+p.removesuffix("index.html"):s}),community_tags=community))

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()

    def setUp(self):
        self.ctx=self.browser.new_context(viewport={"width":360,"height":820})
        self.addCleanup(self.ctx.close)
        self.page=self.ctx.new_page()
        self.page.set_default_timeout(4500)
        self.issues=[]
        self.page.on("pageerror",lambda e:self.issues.append(str(e)))
        self.requests=[]
        self.posts=[]
        self.current_user={"id":1,"name":"Beispiel"}
        self.state={"role":"owner","handle":"example","linked":True,"public":True,"eid":"example",
                    "profile":{"name":"Beispiel GmbH","tagline":"Unterstützung","website":"https://example.test/"},
                    "draft":None,"revision":0,"etag":"tag","verify_domain":"example.test","mail":True,
                    "published":{"products":["m365"],"services":["training"],"clients":["medium"],"languages":["de"],"delivery":["online"]}}
        self.conflict=False
        self.ctx.route("**/*",self.serve)

    def serve(self,r):
        q=r.request
        u=urlsplit(q.url)
        path=u.path
        self.requests.append(q.url)
        if u.netloc!="portal.example":
            self.issues.append("unexpected network")
            return r.abort()
        if path in self.docs:
            return r.fulfill(body=self.docs[path],content_type="text/html; charset=utf-8")
        if path.startswith("/assets/"):
            return r.fulfill(path=ROOT/path.lstrip("/"))
        body=q.post_data_json if q.post_data else None
        if q.method=="POST":
            self.posts.append((path,body))
            if q.headers.get("x-requested-with")!="m365":
                self.issues.append("missing CSRF header")
        elif q.method=="GET" and "x-requested-with" in q.headers:
            self.issues.append("unnecessary preflight for read-only request")
        def respond(x,status=200):
            r.fulfill(status=status,content_type="application/json",body=json.dumps(x))
        if path=="/api/me":
            return respond({"user":self.current_user})
        if path=="/api/providers":
            return respond({"providers":["google","microsoft"]})
        if path=="/api/org/mine":
            pair={"eid":self.state["eid"],"eid_ok":self.state["linked"],"public":self.state["public"]}
            return respond({"orgs":[{"name":"Firma","handle":"example","role":self.state["role"],"status":"active","org":pair}]})
        if path=="/api/orgs/search":
            return respond({"items":[],"entities":[{"name":"Beispiel GmbH","eid":"example"}]})
        if path=="/api/org/provider/confirm":
            self.state["domain_verified"]=True
            return respond({"ok":True})
        if path=="/api/org/provider/profile":
            if body:
                if self.conflict:
                    return respond({"error":"conflict"},409)
                if body["action"]=="draft":
                    self.state["draft"]=body["values"]
                    self.state["revision"]+=1
                elif body["action"]=="preview":
                    return respond({"values":body["values"]})
                elif body["action"]=="publish":
                    self.state["profile"]["name"]=body["values"]["name"]
                    self.state["draft"]=None
                    self.state["revision"]+=1
            return respond(self.state)
        if path=="/api/admin/provider-invitations":
            if not body:
                return respond({"total":2,"eligible":2,"configured":True,
                     "groups":[{"id":"id-one","names":["A GmbH","B GmbH"],"mail":{"lang":"de","subject":"Freie Pflege",
                       "url":BASE+"/de/anbieter/","paragraphs":["Hallo","kostenlos","jetzt","Team"],"stop":"Abmelden"}}]})
            return respond({"sent":1,"companies":2,"skipped":0,"unconfirmed":0})
        return respond({})

    def tearDown(self):
        self.assertEqual(self.issues,[])
        self.assertNotIn(TOKEN,str(self.requests))

    def test_slow_session_keeps_footer_below_view_and_account_controls_in_one_row(self):
        p=self.page
        markup=self.docs["/de/anbieter/"].replace("</body>","<footer>Footer</footer></body>")
        p.route(BASE+"/de/anbieter/",lambda r:r.fulfill(body=markup,content_type="text/html; charset=utf-8"))
        p.add_init_script("""
          const nativeFetch=window.fetch;
          const ready=new Promise(resolve=>window.releaseSession=resolve);
          window.fetch=(url,opts)=>new URL(url,location.href).pathname==="/api/me" ?
            ready.then(()=>nativeFetch(url,opts)) : nativeFetch(url,opts);
        """)
        for width,logged_in in [(320,True),(390,False),(1350,False)]:
            with self.subTest(width=width,logged_in=logged_in):
                self.current_user={"id":1,"name":"Alexandra mit einem langen Nachnamen"} if logged_in else None
                p.set_viewport_size({"width":width,"height":823})
                p.goto(BASE+"/de/anbieter/")
                p.locator("#provider-portal > h1").wait_for()
                before=p.locator("#provider-portal").bounding_box()["y"]
                self.assertGreaterEqual(p.locator("footer").bounding_box()["y"],823)
                p.evaluate("window.releaseSession()")
                p.locator(".pv-main" if logged_in else ".pv-splash").wait_for()
                self.assertAlmostEqual(p.locator("#provider-portal").bounding_box()["y"],before,delta=1)
                self.assertTrue(p.evaluate("document.documentElement.scrollWidth <= innerWidth"))
                if logged_in:
                    self.assertTrue(p.get_by_role("button",name="Abmelden").is_visible())

    def test_locations_open_the_right_company_and_keep_its_confirmed_non_org_link(self):
        p=self.page
        p.goto(BASE+"/de/anbieter/?company=example")
        advanced=p.get_by_role("link",name="Logo, Standorte und Team verwalten")
        self.assertEqual(advanced.get_attribute("href"),BASE+"/de/community/#c-orgs/example")
        config=json.dumps(dict(base=BASE,api=BASE,lang="de"))
        html=('<!doctype html><meta charset="utf-8"><div id="c-page"></div><div id="c-expert"></div>'
              '<script>window.M365X='+config+'</script><script src="/assets/profile.js"></script>')
        org=dict(self.state["profile"],handle="example",eid="radio",eid_ok=True,public=True)
        p.route(BASE+"/de/community/",lambda r:r.fulfill(body=html,content_type="text/html; charset=utf-8"))
        p.route(BASE+"/entities.json",lambda r:r.fulfill(json={"entities":[
            {"id":"radio","name":"Radio","type":"media"},{"id":"expo","name":"Expo","type":"event"}]}))
        p.route(BASE+"/api/org/mine",lambda r:r.fulfill(json={"orgs":[
            {"name":"Andere","handle":"other","role":"member","status":"pending"},
            {"name":org["name"],"handle":"example","role":"owner","status":"active","org":org}]}))
        advanced.click()
        panel=p.locator("#c-orgs > section > details[open]")
        panel.wait_for()
        self.assertIn(org["name"],panel.locator("summary").first.inner_text())
        self.assertTrue(panel.locator("summary").first.evaluate("s => document.activeElement===s"))
        self.assertEqual(panel.locator('a[href*="?company="]').get_attribute("href"),BASE+"/de/anbieter/?company=example")
        panel.get_by_role("button",name="+ Standort",exact=True).click()
        panel.get_by_label("Stadt",exact=True).fill("Berlin")
        save=panel.get_by_role("button",name="Profil speichern",exact=True)
        with p.expect_response(BASE+"/api/org"):
            save.click()
        path,body=self.posts[-1]
        self.assertEqual((path,body["handle"]),("/api/org","example"))
        self.assertNotIn("eid",body)
        self.assertEqual(body["locations"][0]["city"],"Berlin")
        self.assertFalse(body["locations"][0]["public"])
        # A pre-existing media binding does not authorize creating an event binding.
        panel.get_by_label("Verknüpfte Firmen-Entität",exact=True).fill("Expo")
        save.click()
        self.assertEqual(len(self.posts),1)
        p.evaluate("location.hash='c-orgs/other'")
        self.assertFalse(p.locator("#c-orgs > section > details").first.evaluate("d => d.open"))

    def test_new_owner_can_reopen_a_confirmed_private_listing_from_the_entity(self):
        self.state["public"]=False
        p=self.page
        p.goto(BASE+"/de/anbieter/?entity=example")
        p.wait_for_selector("#pv-name")
        self.assertIn("?company=example",p.url)
        self.assertFalse(any("/api/orgs/search" in url for url in self.requests))
        p.locator(".pv-heading button").click()
        p.locator(".pv-search input[name=q]").fill("Beispiel")
        p.locator(".pv-search button").click()
        self.assertEqual(p.locator(".pv-results button").inner_text(),"Profil bearbeiten")
        p.locator(".pv-results button").click()
        p.wait_for_selector("#pv-name")
        self.assertFalse(self.posts)
        self.state["linked"]=False
        p.goto(BASE+"/de/anbieter/?entity=example")
        p.wait_for_selector(".pv-search")
        self.assertFalse(p.locator("#pv-name").count())
        self.assertEqual(p.locator(".pv-row button").first.inner_text(),"Zuständigkeit nachweisen")

    def test_fragment_survives_login_in_the_same_tab_and_only_a_click_confirms(self):
        self.current_user=None
        p=self.page
        p.goto(BASE+"/de/anbieter/?company=example#verify="+TOKEN)
        p.wait_for_selector(".pv-login-button")
        self.assertEqual(p.locator(".pv-login-button").count(),2)
        self.assertNotIn(TOKEN,p.url)
        for href in p.locator(".pv-login-button").evaluate_all("aa=>aa.map(a=>a.href)"):
            dest=parse_qs(urlsplit(href).query)["return"]
            self.assertEqual(dest,[BASE+"/de/anbieter/?company=example"])
        self.assertFalse(self.posts)
        self.current_user={"id":1,"name":"Beispiel"}
        p.reload()
        p.wait_for_selector(".pv-proof .pv-primary")
        self.assertFalse(self.posts)
        p.locator(".pv-proof .pv-primary").click()
        p.wait_for_selector(".pv-proof .pv-ok")
        self.assertEqual(self.posts,[("/api/org/provider/confirm",{"handle":"example","token":TOKEN})])
        self.assertFalse(p.evaluate("sessionStorage.getItem('pv.proof.example')"))
        self.assertNotIn(TOKEN,p.content())

    def test_fragment_only_navigation_keeps_unsaved_inputs_and_needs_a_click(self):
        p=self.page
        url=BASE+"/de/anbieter/?company=example"
        p.goto(url)
        p.locator("#pv-name").fill("Noch ungespeichert")
        p.goto(url+"#verify=short")
        p.wait_for_selector("#pv-alert:not(:empty)")
        self.assertEqual(p.url,url)
        self.assertFalse(self.posts)
        p.goto(url+"#verify="+TOKEN)
        p.wait_for_selector(".pv-proof > div > .pv-primary")
        self.assertEqual(p.url,url)
        self.assertNotIn(TOKEN,p.content())
        self.assertEqual(p.locator("#pv-name").input_value(),"Noch ungespeichert")
        self.assertFalse(self.posts)
        p.locator(".pv-proof .pv-primary").click()
        p.wait_for_selector(".pv-proof .pv-ok")
        self.assertEqual(self.posts,[("/api/org/provider/confirm",{"handle":"example","token":TOKEN})])
        self.assertEqual(p.locator("#pv-name").input_value(),"Noch ungespeichert")

    def test_draft_preview_consent_and_mobile_editor(self):
        p=self.page
        p.goto(BASE+"/de/anbieter/")
        p.locator("#pv-name").fill("Neuer Name")
        p.locator(".pv-actions button").first.click()
        p.wait_for_selector("#pv-status:not(:empty)")
        self.assertTrue(self.state["draft"])
        self.assertEqual(self.state["profile"]["name"],"Beispiel GmbH")
        p.reload()
        self.assertEqual(p.locator("#pv-name").input_value(),"Neuer Name")
        p.locator(".pv-actions .pv-primary").click()
        p.locator('[name=services][value=training]').uncheck()
        p.locator(".pv-actions .pv-primary").click()
        p.wait_for_selector("#pv-services[aria-invalid]")
        p.locator('[name=services][value=consulting]').check()
        p.locator(".pv-actions .pv-primary").click()
        p.locator("#pv-contact").fill("https://different.example/")
        p.locator(".pv-actions .pv-primary").click()
        p.wait_for_selector("#pv-contact[aria-invalid]")
        p.locator("#pv-contact").fill("https://example.test/contact")
        p.locator(".pv-actions .pv-primary").click()
        p.wait_for_selector("#pv-consent")
        self.assertIn("Beratung",p.locator(".pv-summary").inner_text())
        self.assertFalse(p.evaluate("document.documentElement.scrollWidth>innerWidth"))
        p.locator(".pv-actions .pv-primary").click()
        self.assertEqual([x[1]["action"] for x in self.posts],["draft","preview"])
        p.locator("#pv-consent").check()
        p.locator(".pv-actions .pv-primary").click()
        p.wait_for_selector("#pv-name")
        self.assertEqual(self.posts[-1][1]["action"],"publish")
        self.assertTrue(self.posts[-1][1]["confirm_public"])
        self.assertEqual(self.state["profile"]["name"],"Neuer Name")

    def test_editor_cannot_publish_and_a_conflict_preserves_inputs(self):
        self.state["role"]="editor"
        self.conflict=True
        p=self.page
        p.goto(BASE+"/providers/")
        p.locator("#pv-name").fill("My unsaved input")
        p.locator(".pv-actions button").first.click()
        p.wait_for_selector("#pv-alert a")
        self.assertEqual(p.locator("#pv-name").input_value(),"My unsaved input")
        self.conflict=False
        p.locator(".pv-steps button").last.click()
        p.wait_for_selector(".pv-summary")
        self.assertEqual(p.locator("#pv-consent,.pv-actions .pv-primary,.pv-proof form,.pv-invitations").count(),0)

    def test_invitation_preview_needs_positive_confirmation(self):
        self.current_user["admin"]=True
        p=self.page
        p.goto(BASE+"/de/anbieter/")
        p.locator(".pv-invitations summary").first.click()
        p.locator(".pv-invitations button").first.click()
        p.wait_for_selector(".pv-recipient")
        self.assertFalse(self.posts)
        p.locator('.pv-invitations button[type="submit"]').click()
        self.assertFalse(self.posts)
        p.locator('input[name="confirm"]').check()
        p.once("dialog",lambda dialog:dialog.accept())
        p.locator('.pv-invitations button[type="submit"]').click()
        p.wait_for_selector("#pv-status:not(:empty)")
        self.assertEqual(self.posts,[("/api/admin/provider-invitations",{"selection":["id-one"],"confirm_send":True})])
