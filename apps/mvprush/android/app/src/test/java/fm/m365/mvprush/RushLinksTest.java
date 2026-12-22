package fm.m365.mvprush;

import static org.junit.Assert.*;

import org.junit.Test;

public final class RushLinksTest {
  @Test
  public void challengeIsS256AndNeverTheVerifier() {
    String pkce = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk";
    assertEquals("E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM", RushLinks.challenge(pkce));
    assertEquals(43, RushLinks.newVerifier().length());
    assertNotEquals(RushLinks.newVerifier(), RushLinks.newVerifier());
    String flow = RushLinks.login("github", "de", pkce);
    assertTrue(
        flow.startsWith(RushLinks.API + "/auth/mvprush?lang=de&provider=github&app_sha256="));
    assertFalse(flow.contains(pkce));
  }

  @Test
  public void onlyOfficialOriginsAndRoutes() {
    String base = RushLinks.SITE;
    assertTrue(RushLinks.inside(base + "/de/play/?topic=ai#items"));
    for (String url :
        new String[] {
          base + ".evil.example/de/play/",
          base + "@evil.example/",
          base + ":3000/play/",
          "http://mvprush.m365.fm/play/",
          "content://a",
          "file:///etc/",
          "https://user@mvprush.m365.fm/play/",
          "intent://arbitrary",
          "https://mvprush.m365.fm\\@example.com/play/"
        }) assertFalse(url, RushLinks.inside(url));
    assertEquals("he", RushLinks.language("iw"));
    assertEquals("id", RushLinks.language("in"));
    assertEquals("en", RushLinks.gameLanguage(base + "/play/#treff", "de"));
    assertEquals("ko", RushLinks.gameLanguage(base + "/ko/play/?topic=data", "de"));
    assertEquals(base + "/play/", RushLinks.play("../de"));
  }

  @Test
  public void oauthCallbackDoesNotAcceptSerializedRedirects() {
    String code = "a".repeat(43), cb = "fm.m365.mvprush://login/complete?code=" + code;
    assertEquals(code, RushLinks.code(cb));
    for (String url :
        new String[] {
          cb + "#foo",
          cb + "&next=1",
          cb.substring(0, cb.length() - 1),
          cb.replace("login", "other"),
          cb.replace("code=", "b=")
        }) assertNull(RushLinks.code(url));
    assertNull(
        RushLinks.provider(RushLinks.API + "/auth/login/microsoft?return=" + RushLinks.SITE));
    assertEquals(
        "google",
        RushLinks.provider(
            RushLinks.API + "/auth/login/google?return=https%3A%2F%2Fmvprush.m365.fm%2Fplay%2F"));
  }

  @Test
  public void gameImagesAndInvitesAreScoped() {
    String path = "/de/challenge/ABC123.abcdefghijklmnop/".replace("ABC123", "ABC234");
    assertEquals(
        RushLinks.SITE + path, RushLinks.sharedText("Join me! " + RushLinks.SITE + path + "!"));
    assertEquals(RushLinks.SITE + path, RushLinks.share("fm.m365.mvprush://share" + path, false));
    assertNull(RushLinks.sharedText(RushLinks.SITE + "/admin/"));
    assertNull(
        RushLinks.share("fm.m365.mvprush://image/de/image/etc.png?url=https://example.com", true));
    assertNull(RushLinks.share("fm.m365.mvprush://image/../../file.png", true));
    String award = "/win/" + "a".repeat(32) + "/image.png";
    assertEquals(RushLinks.SITE + award, RushLinks.share("fm.m365.mvprush://image" + award, true));
    assertEquals(
        RushLinks.SITE + "/de/image/item-azure-17.png?v=5",
        RushLinks.share("fm.m365.mvprush://image/de/image/item-azure-17.png", true));
  }

  @Test
  public void appLinksPreserveOnlyAllowedRoutes() {
    String base = RushLinks.SITE;
    for (String l :
        new String[] {
          "", "de/", "es/", "fr/", "it/", "pt/", "nl/", "pl/", "id/", "ru/", "uk/", "ar/", "he/",
          "ja/", "ko/"
        }) {
      String root = base + "/" + l;
      for (String path :
          new String[] {
            "card/special-youtube/",
            "cards/",
            "cards/m365/",
            "play/#youtube",
            "play/#practice",
            "play/#cup",
            "play/?topic=ai#items",
            "play/#offer=item-azure-17",
            "play/#session=917909",
            "challenge/ABC234.abcdefghijklmnop/",
            "win/" + "x".repeat(32) + "/"
          }) assertEquals(root + path, RushLinks.website(root + path));
      assertEquals(
          root + "play/?topic=bi#youtube",
          RushLinks.website(root + "play/?utm=ignored&topic=bi#youtube"));
      assertEquals(root + "play/", RushLinks.website(root + "play/?topic=madeup#invite=untrusted"));
      assertEquals(
          root + "card/h-azure/", RushLinks.website(root + "card/h-azure/?utm_source=test#xyz"));
    }
    for (String suffix :
        new String[] {
          "/en/play/",
          "/zh/play/",
          "/cards/../admin",
          "/de/%63ard/abc/",
          "/de/win/xyz/",
          "/visit/treff",
          "/de/challenge/ABC123.foo/",
          "/auth/login/google",
          "/api/mvpgame",
          "/play",
          "/card/a/",
          "/cards/bogus/",
          "/de/card/one/extra/",
          "/de/win/" + "a".repeat(32) + "/image.png",
          ":443/play/",
          "@example.org/play/",
          ".bad.example/play/"
        }) assertNull(RushLinks.website(base + suffix));
    assertNull(RushLinks.website(null));
  }

  @Test
  public void retryOnlyPublicNavigationAfterTransientFailure() {
    String play = RushLinks.SITE + "/de/play/#youtube";
    for (int status : new int[] {-2, -6, -7, -8, 502, 503, 504}) {
      assertTrue(RushLinks.retryable(play, "GET", status));
      assertTrue(RushLinks.retryable(RushLinks.SITE + "/cards/azure/", "GET", status));
      assertFalse(RushLinks.retryable(play, "POST", status));
      assertFalse(RushLinks.retryable(RushLinks.SITE + "/visit/treff", "GET", status));
      assertFalse(RushLinks.retryable(RushLinks.SITE + "/play/?unknown=1", "GET", status));
      assertFalse(RushLinks.retryable(RushLinks.API + "/auth/login/google", "GET", status));
    }
    for (int status : new int[] {-11, -12, 400, 401, 403, 404, 429})
      assertFalse(RushLinks.retryable(play, "GET", status));
  }

  @Test
  public void sendOnlyTheScopedCookie() {
    String cookie =
        "__Host-mvp-app=49.2630000012.linkedin." + "A".repeat(16) + "." + "b".repeat(43);
    String header = cookie + "; Max-Age=5184000; Path=/; HttpOnly; Secure; SameSite=Lax";
    assertTrue(RushLinks.trustedCookie(header));
    assertFalse(RushLinks.trustedCookie(header.replace("Secure;", "")));
    assertFalse(RushLinks.trustedCookie(header.replace("Path=/", "Domain=m365.fm; Path=/")));
    assertFalse(RushLinks.trustedCookie(header.replace("5184000", "0")));
    assertFalse(RushLinks.trustedCookie(header.replace("Secure;", "Secure; Path=/other;")));
    assertFalse(RushLinks.trustedCookie(header.replace("2630000012", "2333")));
    assertFalse(RushLinks.trustedCookie(header + "\nX-Injection: invalid"));
    assertEquals(cookie, RushLinks.session("m365s=unused; " + cookie + "; other=value"));
    assertNull(RushLinks.session("m365s=unused"));
  }
}
