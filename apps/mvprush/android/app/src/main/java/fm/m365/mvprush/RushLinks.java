package fm.m365.mvprush;

import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Only the listed app operations and share paths have native behavior. */
final class RushLinks {
  private RushLinks() {}

  static final String SITE = "https://mvprush.m365.fm", API = "https://api-dub.m365.fm";
  static final String MANAGE = "fm.m365.mvprush://push/manage";
  static final String COOKIE = "__Host-mvp-app";
  private static final String LANG = "de|es|fr|it|pt|nl|pl|id|ru|uk|ar|he|ja|ko";
  private static final String PREFIX = "/(?:(?:" + LANG + ")/)?";
  private static final String CARD = "card/[a-z0-9-]{2,58}/";
  private static final String CHALLENGE = "challenge/[A-HJ-NP-Z2-9]{6}\\.[a-zA-Z0-9_-]{16}/";
  private static final String WIN = "win/[a-zA-Z0-9_-]{32}/";
  private static final String PUBLIC = PREFIX + "(?:" + CARD + "|" + CHALLENGE + "|" + WIN + ")";
  private static final String TOPIC =
      "(?:azure|apps|bi|fabric|data|dev|business|infra|m365|copilot|ai|security)";
  private static final String GUIDE = PREFIX + "cards/(?:" + TOPIC + "/)?";
  private static final Pattern ENTRY =
      Pattern.compile("(?:" + PUBLIC + "|" + GUIDE + "|" + PREFIX + "play/)");
  private static final Pattern HASH =
      Pattern.compile(
          "(?:practice|youtube|linkedin|show|treff|conbonus|alliance|cup|items|blocks|products|packs|session=[0-9]{1,14}|offer=[a-z0-9-]{1,48}|team=[A-HJ-NP-Z2-9]{10}|join=[A-HJ-NP-Z2-9]{6}(?:\\.[a-zA-Z0-9_-]{16})?)");
  private static final String PNG = PREFIX + "(?:image/[a-z0-9-]{2,58}|" + WIN + "image)\\.png";
  private static final Pattern CALLBACK =
      Pattern.compile("fm\\.m365\\.mvprush://login/complete\\?code=([a-zA-Z0-9_-]{43})");
  private static final Pattern LOGIN =
      Pattern.compile(Pattern.quote(API) + "/auth/login/(linkedin|github|google)(?:\\?[^#\\s]*)?");
  private static final Pattern GAME =
      Pattern.compile(Pattern.quote(SITE) + "/(?:(" + LANG + ")/)?play/(?:[?#].*)?");
  private static final Pattern INVITE =
      Pattern.compile("(?<![\\w/])" + Pattern.quote(SITE) + PUBLIC + "(?=$|[\\s)\\]>.,!])");
  private static final Pattern SESSION =
      Pattern.compile(
          "(?:^|;\\s*)("
              + COOKIE
              + "=\\d{1,18}\\.[0-9]{10}\\.(?:google|github|linkedin)\\.[a-zA-Z0-9_-]{16}\\.[a-zA-Z0-9_-]{43})(?=;|$)");

  static String language(String code) {
    if ("iw".equals(code)) return "he";
    if ("in".equals(code)) return "id";
    return code != null && code.matches(LANG) ? code : "en";
  }

  static String play(String language) {
    String code = language(language);
    return SITE + ("en".equals(code) ? "/" : "/" + code + "/") + "play/";
  }

  static String gameLanguage(String url, String fallback) {
    Matcher game = GAME.matcher(url == null ? "" : url);
    return game.matches() ? language(game.group(1)) : language(fallback);
  }

  static boolean game(String url) {
    return url != null && GAME.matcher(url).matches();
  }

  static boolean web(String raw) {
    if (raw == null || raw.length() > 4096 || raw.contains("\\") || !raw.startsWith("https://"))
      return false;
    try {
      URI u = URI.create(raw);
      return u.getHost() != null
          && u.getRawUserInfo() == null
          && u.getPort() == -1
          && u.getRawAuthority().equals(u.getHost());
    } catch (IllegalArgumentException ex) {
      return false;
    }
  }

  static boolean inside(String raw) {
    return web(raw) && raw.startsWith(SITE + "/");
  }

  // Never use an inbound intent to load an arbitrary endpoint or execute
  // an action. Keep only the navigational fields the game understands.
  static String website(String raw) {
    if (!inside(raw)) return null;
    URI uri = URI.create(raw);
    String path = uri.getRawPath();
    if (!ENTRY.matcher(path).matches()) return null;
    String link = SITE + path;
    if (!path.endsWith("/play/")) return link;
    String query = uri.getRawQuery(), hash = uri.getRawFragment();
    if (query != null) {
      for (String part : query.split("&")) {
        if (part.matches("topic=" + TOPIC)) {
          link += "?" + part;
          break;
        }
      }
    }
    if (hash != null && HASH.matcher(hash).matches()) link += "#" + hash;
    return link;
  }

  static boolean retryable(String raw, String method, int status) {
    if (!"GET".equals(method) || raw == null || !raw.equals(website(raw))) return false;
    // WebViewClient reports host lookup, connect, network I/O and timeout
    // failures as -2, -6, -7, -8. Certificate errors must fail immediately.
    return status == -2
        || status == -6
        || status == -7
        || status == -8
        || status == 502
        || status == 503
        || status == 504;
  }

  static String provider(String raw) {
    Matcher m = LOGIN.matcher(raw == null ? "" : raw);
    return m.matches() && web(raw) ? m.group(1) : null;
  }

  static String code(String callback) {
    Matcher m = CALLBACK.matcher(callback == null ? "" : callback);
    return m.matches() ? m.group(1) : null;
  }

  static String sharedText(String raw) {
    if (raw == null || raw.length() > 4096) return null;
    Matcher m = INVITE.matcher(raw);
    return m.find() ? m.group() : null;
  }

  static String share(String raw, boolean image) {
    String prefix = "fm.m365.mvprush://" + (image ? "image" : "share");
    if (raw == null || raw.length() > 300 || !raw.startsWith(prefix)) return null;
    String path = raw.substring(prefix.length());
    if (!path.matches(image ? PNG : PUBLIC)) return null;
    return SITE + path + (image && !path.contains("/win/") ? "?v=5" : "");
  }

  static String session(String raw) {
    if (raw == null) return null;
    Matcher m = SESSION.matcher(raw);
    return m.find() ? m.group(1) : null;
  }

  static boolean trustedCookie(String cookie) {
    String value = session(cookie);
    return value != null
        && cookie.equals(value + "; Max-Age=5184000; Path=/; HttpOnly; Secure; SameSite=Lax");
  }

  static String newVerifier() {
    byte[] rnd = new byte[32];
    new SecureRandom().nextBytes(rnd);
    return Base64.getUrlEncoder().withoutPadding().encodeToString(rnd);
  }

  static String challenge(String verifier) {
    try {
      byte[] digest =
          MessageDigest.getInstance("SHA-256").digest(verifier.getBytes(StandardCharsets.US_ASCII));
      return Base64.getUrlEncoder().withoutPadding().encodeToString(digest);
    } catch (java.security.NoSuchAlgorithmException e) {
      throw new AssertionError(e);
    }
  }

  static String login(String provider, String language, String verifier) {
    if (provider == null
        || !provider.matches("linkedin|github|google")
        || !verifier.matches("[A-Za-z0-9_-]{43}")) throw new IllegalArgumentException();
    return API
        + "/auth/mvprush?lang="
        + language(language)
        + "&provider="
        + provider
        + "&app_sha256="
        + challenge(verifier);
  }
}
