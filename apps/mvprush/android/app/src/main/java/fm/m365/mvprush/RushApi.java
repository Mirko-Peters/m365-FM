package fm.m365.mvprush;

import android.graphics.BitmapFactory;
import android.webkit.CookieManager;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import javax.net.ssl.HttpsURLConnection;
import org.json.JSONObject;

/** Sends only the game-only cookie, with redirects and response caching disabled. */
final class RushApi {
  private RushApi() {}

  static String session() {
    return RushLinks.session(CookieManager.getInstance().getCookie(RushLinks.API + "/"));
  }

  private static HttpsURLConnection connect(String target) throws IOException {
    HttpsURLConnection c = (HttpsURLConnection) new URL(target).openConnection();
    c.setConnectTimeout(12000);
    c.setReadTimeout(18000);
    c.setInstanceFollowRedirects(false);
    c.setUseCaches(false);
    return c;
  }

  private static byte[] read(HttpsURLConnection c, int bound, String type) throws IOException {
    if (c.getResponseCode() != 200
        || c.getContentType() == null
        || !c.getContentType().split(";")[0].equalsIgnoreCase(type)
        || c.getContentLengthLong() > bound) throw new IOException();
    try (InputStream input = c.getInputStream();
        ByteArrayOutputStream buffer = new ByteArrayOutputStream()) {
      byte[] part = new byte[16384];
      for (int n; (n = input.read(part)) != -1; ) {
        if (buffer.size() + n > bound) throw new IOException();
        buffer.write(part, 0, n);
      }
      return buffer.toByteArray();
    }
  }

  private static HttpsURLConnection request(JSONObject body, String session) throws IOException {
    HttpsURLConnection c = connect(RushLinks.API + "/api/mvpgame");
    try {
      c.setRequestMethod("POST");
      c.setRequestProperty("Content-Type", "application/json");
      c.setRequestProperty("X-Requested-With", "m365");
      c.setRequestProperty("Origin", RushLinks.SITE);
      if (session != null) c.setRequestProperty("Cookie", session);
      byte[] data = body.toString().getBytes(StandardCharsets.UTF_8);
      c.setFixedLengthStreamingMode(data.length);
      c.setDoOutput(true);
      try (OutputStream stream = c.getOutputStream()) {
        stream.write(data);
      }
      return c;
    } catch (IOException ex) {
      c.disconnect();
      throw ex;
    }
  }

  static String exchange(String code, String verifier) throws Exception {
    JSONObject body =
        new JSONObject().put("type", "appLogin").put("code", code).put("verifier", verifier);
    HttpsURLConnection c = request(body, null);
    try {
      JSONObject data =
          new JSONObject(new String(read(c, 2048, "application/json"), StandardCharsets.UTF_8));
      if (!data.getBoolean("ok")) throw new IOException();
      for (var header : c.getHeaderFields().entrySet())
        if ("Set-Cookie".equalsIgnoreCase(header.getKey())) {
          for (String cookie : header.getValue())
            if (RushLinks.trustedCookie(cookie)) return cookie;
        }
      throw new IOException();
    } finally {
      c.disconnect();
    }
  }

  static JSONObject notifications(
      String session, String type, String language, String fid, boolean turns, boolean daily)
      throws Exception {
    if (session == null
        || !session.equals(RushLinks.session(session))
        || !type.matches("appPush(Status|Save|Refresh)")) throw new IOException();
    JSONObject body = new JSONObject().put("type", type).put("lang", RushLinks.language(language));
    if (fid != null) body.put("fid", fid);
    if ("appPushSave".equals(type)) body.put("turns", turns).put("daily", daily);
    HttpsURLConnection c = request(body, session);
    try {
      JSONObject data =
          new JSONObject(new String(read(c, 2048, "application/json"), StandardCharsets.UTF_8));
      return data.getJSONObject("notifications");
    } finally {
      c.disconnect();
    }
  }

  static File image(String nativeUrl, File cache) throws IOException {
    String src = RushLinks.share(nativeUrl, true);
    if (src == null) throw new IOException();
    HttpsURLConnection c = connect(src);
    try {
      byte[] bytes = read(c, 8 * 1024 * 1024, "image/png");
      BitmapFactory.Options meta = new BitmapFactory.Options();
      meta.inJustDecodeBounds = true;
      BitmapFactory.decodeByteArray(bytes, 0, bytes.length, meta);
      if (meta.outWidth != 1080 || meta.outHeight != 1350 || !"image/png".equals(meta.outMimeType))
        throw new IOException();
      File dir = new File(cache, "rush-share");
      if (!dir.isDirectory() && !dir.mkdirs()) throw new IOException();
      File out = File.createTempFile("MVP-Rush-", ".png", dir);
      try (FileOutputStream file = new FileOutputStream(out)) {
        file.write(bytes);
      }
      return out;
    } finally {
      c.disconnect();
    }
  }

  static void sweep(File cache) {
    File[] files = new File(cache, "rush-share").listFiles();
    if (files != null)
      for (File file : files)
        if (file.isFile()
            && file.getName().endsWith(".png")
            && file.lastModified() < System.currentTimeMillis() - 3600000L) file.delete();
  }
}
