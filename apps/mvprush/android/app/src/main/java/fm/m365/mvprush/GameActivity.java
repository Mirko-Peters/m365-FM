package fm.m365.mvprush;

import android.annotation.SuppressLint;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.webkit.CookieManager;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;
import androidx.activity.ComponentActivity;
import androidx.activity.OnBackPressedCallback;
import androidx.browser.customtabs.CustomTabsIntent;
import androidx.core.content.FileProvider;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import java.io.File;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public final class GameActivity extends ComponentActivity {
  private static final int NAVY = Color.rgb(6, 9, 30), SUN = Color.rgb(255, 223, 36);
  private WebView web;
  private LinearLayout cover;
  private Button retry;
  private TextView error;
  private ProgressBar spinner;
  private PushCenter push;
  private boolean failed, sharing;
  private boolean retried;
  private int generation;
  private String pending, contact, current, lastLanguage;
  private long started;
  final ExecutorService queue = Executors.newSingleThreadExecutor();

  private int dp(int count) {
    return Math.round(getResources().getDisplayMetrics().density * count);
  }

  private static FrameLayout.LayoutParams fill() {
    return new FrameLayout.LayoutParams(-1, -1);
  }

  boolean alive() {
    return !isDestroyed() && !isFinishing();
  }

  String lang() {
    return RushLinks.gameLanguage(web.getUrl(), lastLanguage);
  }

  void message(int id) {
    if (alive()) Toast.makeText(this, id, Toast.LENGTH_LONG).show();
  }

  @Override
  @SuppressLint("SetJavaScriptEnabled")
  protected void onCreate(Bundle saved) {
    super.onCreate(saved);
    WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
    lastLanguage =
        RushLinks.language(
            getPreferences(MODE_PRIVATE).getString("locale", Locale.getDefault().getLanguage()));
    FrameLayout root = new FrameLayout(this);
    root.setBackgroundColor(NAVY);
    ViewCompat.setOnApplyWindowInsetsListener(
        root,
        (view, insets) -> {
          var b =
              insets.getInsets(
                  WindowInsetsCompat.Type.systemBars()
                      | WindowInsetsCompat.Type.displayCutout()
                      | WindowInsetsCompat.Type.ime());
          view.setPadding(b.left, b.top, b.right, b.bottom);
          return WindowInsetsCompat.CONSUMED;
        });
    setContentView(root);
    web = new WebView(this);
    root.addView(web, fill());
    web.setBackgroundColor(NAVY);
    WebSettings settings = web.getSettings();
    settings.setAllowFileAccess(false);
    settings.setAllowContentAccess(false);
    settings.setDomStorageEnabled(true);
    settings.setJavaScriptEnabled(true);
    settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    settings.setSafeBrowsingEnabled(true);
    settings.setJavaScriptCanOpenWindowsAutomatically(false);
    settings.setSupportMultipleWindows(false);
    settings.setGeolocationEnabled(false);
    settings.setUserAgentString(
        settings.getUserAgentString()
            + " MvpRushNative/"
            + BuildConfig.VERSION_CODE
            + (BuildConfig.HAS_FCM ? " MvpRushFCM/1" : ""));
    CookieManager.getInstance().setAcceptThirdPartyCookies(web, false);
    web.setWebViewClient(
        new WebViewClient() {
          @Override
          public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
            if (!r.isForMainFrame()) return !RushLinks.inside(r.getUrl().toString());
            return route(r.getUrl().toString(), r.hasGesture());
          }

          @Override
          public void onPageStarted(WebView w, String url, Bitmap favicon) {
            if (!RushLinks.inside(url)) {
              w.stopLoading();
              return;
            }
            if (!url.equals(current)) retried = false;
            current = url;
            generation++;
            failed = false;
            lastLanguage = RushLinks.gameLanguage(url, lastLanguage);
            getPreferences(MODE_PRIVATE).edit().putString("locale", lastLanguage).apply();
          }

          @Override
          public void onReceivedError(WebView w, WebResourceRequest r, WebResourceError e) {
            if (r.isForMainFrame()) failure(r, e.getErrorCode());
          }

          @Override
          public void onReceivedHttpError(
              WebView w, WebResourceRequest r, WebResourceResponse response) {
            if (r.isForMainFrame()) failure(r, response.getStatusCode());
          }

          @Override
          public void onPageFinished(WebView w, String url) {
            if (!RushLinks.inside(url) || failed) return;
            retried = false;
            cover.setVisibility(View.GONE);
            if (BuildConfig.DEBUG) Log.i("MvpRushScreen", "Main frame ready");
            if (RushApi.session() == null) push.sessionCleared();
            else push.resume();
          }
        });
    buildCover(root);
    push = new PushCenter(this);
    queue.execute(() -> RushApi.sweep(getCacheDir()));
    getOnBackPressedDispatcher()
        .addCallback(
            this,
            new OnBackPressedCallback(true) {
              @Override
              public void handleOnBackPressed() {
                back();
              }
            });
    if (!handle(getIntent())) load(RushLinks.play(lastLanguage));
  }

  private void buildCover(FrameLayout root) {
    cover = new LinearLayout(this);
    cover.setBackgroundColor(NAVY);
    cover.setGravity(Gravity.CENTER);
    cover.setOrientation(LinearLayout.VERTICAL);
    cover.setPadding(dp(20), dp(10), dp(20), dp(10));
    ImageView mark = new ImageView(this);
    mark.setImageResource(R.drawable.rush_mark);
    GradientDrawable plate = new GradientDrawable();
    plate.setCornerRadius(dp(26));
    plate.setColor(NAVY);
    mark.setBackground(plate);
    mark.setClipToOutline(true);
    mark.setContentDescription(getString(R.string.app_name));
    cover.addView(mark, dp(126), dp(126));
    spinner = new ProgressBar(this);
    LinearLayout.LayoutParams progress = new LinearLayout.LayoutParams(dp(34), dp(34));
    progress.topMargin = dp(18);
    cover.addView(spinner, progress);
    error = new TextView(this);
    error.setTextColor(Color.WHITE);
    error.setGravity(Gravity.CENTER);
    error.setTextSize(18);
    error.setTypeface(Typeface.DEFAULT_BOLD);
    error.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
    error.setMaxWidth(dp(318));
    error.setText(R.string.offline);
    error.setPadding(0, dp(18), 0, dp(22));
    cover.addView(error);
    retry = new Button(this);
    retry.setText(R.string.retry);
    retry.setAllCaps(false);
    retry.setTextSize(17);
    retry.setTypeface(Typeface.DEFAULT_BOLD);
    GradientDrawable button = new GradientDrawable();
    button.setColor(SUN);
    button.setCornerRadius(dp(26));
    retry.setBackground(
        new android.graphics.drawable.RippleDrawable(
            android.content.res.ColorStateList.valueOf(0x446876bc), button, null));
    retry.setTextColor(NAVY);
    retry.setOnClickListener(v -> load(current));
    cover.addView(retry, dp(224), dp(52));
    root.addView(cover, fill());
    waiting();
  }

  private void waiting() {
    spinner.setVisibility(View.VISIBLE);
    error.setVisibility(View.GONE);
    retry.setVisibility(View.GONE);
    cover.setVisibility(View.VISIBLE);
  }

  private void failure(WebResourceRequest request, int code) {
    if (failed
        || current == null
        || !request.getUrl().toString().equals(current.split("#", 2)[0])
            && !request.getUrl().toString().equals(current)) return;
    if (BuildConfig.DEBUG) Log.i("MvpRushScreen", "Main frame status " + code);
    // Retry an idempotent public page once after the network comes up.
    // Never replay OAuth, a form submission, or a reward redirect.
    if (!retried && RushLinks.retryable(current, request.getMethod(), code)) {
      failed = true;
      retried = true;
      waiting();
      final int attempt = generation;
      web.postDelayed(
          () -> {
            if (alive() && generation == attempt && failed) web.loadUrl(current);
          },
          1750);
      return;
    }
    offline();
  }

  private void offline() {
    failed = true;
    spinner.setVisibility(View.GONE);
    error.setVisibility(View.VISIBLE);
    retry.setVisibility(View.VISIBLE);
    cover.setVisibility(View.VISIBLE);
  }

  private void load(String url) {
    generation++;
    retried = false;
    current = RushLinks.inside(url) ? url : RushLinks.play(lastLanguage);
    waiting();
    web.loadUrl(current);
  }

  @Override
  protected void onNewIntent(Intent intent) {
    super.onNewIntent(intent);
    setIntent(intent);
    handle(intent);
  }

  private boolean handle(Intent intent) {
    if (intent == null) return false;
    String action = intent.getAction(), url = null;
    if (Intent.ACTION_VIEW.equals(action)) {
      String target = RushLinks.website(intent.getDataString());
      if (target != null) {
        pending = null;
        load(target);
        return true;
      }
      String code = RushLinks.code(intent.getDataString());
      if (code == null) return false;
      // A consumed callback must not be re-used after rotation or process restoration.
      setIntent(new Intent(this, GameActivity.class).setAction(Intent.ACTION_MAIN));
      if (pending == null || SystemClock.elapsedRealtime() - started > 600_000L) {
        pending = null;
        message(R.string.login_failed);
        return false;
      }
      String verifier = pending;
      pending = null;
      String destination = contact;
      waiting();
      queue.execute(() -> {
        try {
          String cookie = RushApi.exchange(code, verifier);
          runOnUiThread(() -> {
            if (!alive()) return;
            CookieManager.getInstance()
                .setCookie(
                    RushLinks.API + "/",
                    cookie,
                    ok -> {
                      if (!alive()) return;
                      if (!ok) {
                        signInFailed();
                        return;
                      }
                      CookieManager.getInstance().flush();
                      web.clearHistory();
                      load(destination);
                    });
          });
        } catch (Exception e) {
          runOnUiThread(this::signInFailed);
        }
      });
      return true;
    }
    if (Intent.ACTION_SEND.equals(action) && "text/plain".equals(intent.getType()))
      url = RushLinks.sharedText(intent.getStringExtra(Intent.EXTRA_TEXT));
    if ("fm.m365.mvprush.IDEAS".equals(action)) url = RushLinks.play(lastLanguage) + "#linkedin";
    if ("fm.m365.mvprush.REPLAY".equals(action)) url = RushLinks.play(lastLanguage) + "#youtube";
    if ("fm.m365.mvprush.SHOW".equals(action)) url = RushLinks.play(lastLanguage) + "#show";
    if ("fm.m365.mvprush.PLAY".equals(action)) url = RushLinks.play(lastLanguage);
    if (url == null) return false;
    load(url);
    return true;
  }

  private void signInFailed() {
    if (alive()) {
      cover.setVisibility(View.GONE);
      message(R.string.login_failed);
    }
  }

  private boolean route(String target, boolean gesture) {
    if (RushLinks.inside(target)) return false;
    if (!RushLinks.inside(web.getUrl()) || !gesture) return true;
    try {
      String provider = RushLinks.provider(target);
      if (provider != null && RushLinks.game(web.getUrl())) {
        pending = RushLinks.newVerifier();
        started = SystemClock.elapsedRealtime();
        contact = web.getUrl();
        String address = RushLinks.login(provider, lang(), pending);
        new CustomTabsIntent.Builder()
            .setShowTitle(true)
            .build()
            .launchUrl(this, Uri.parse(address));
      } else if (RushLinks.MANAGE.equals(target) && RushLinks.game(web.getUrl())) push.manage();
      else if (RushLinks.share(target, true) != null) image(target);
      else if (RushLinks.share(target, false) != null) {
        Intent send =
            new Intent(Intent.ACTION_SEND)
                .setType("text/plain")
                .putExtra(Intent.EXTRA_TEXT, RushLinks.share(target, false));
        startActivity(Intent.createChooser(send, getString(R.string.share)));
      } else if (RushLinks.web(target) && !target.startsWith(RushLinks.API + "/auth/")) {
        startActivity(
            new Intent(Intent.ACTION_VIEW, Uri.parse(target))
                .addCategory(Intent.CATEGORY_BROWSABLE));
      }
    } catch (RuntimeException e) {
      message(R.string.offline);
    }
    return true;
  }

  private void image(String target) {
    if (sharing) return;
    sharing = true;
    queue.execute(() -> {
      try {
        File path = RushApi.image(target, getCacheDir());
        Uri uri = FileProvider.getUriForFile(this, "fm.m365.mvprush.images", path);
        runOnUiThread(() -> {
          sharing = false;
          if (!alive()) return;
          Intent send =
              new Intent(Intent.ACTION_SEND)
                  .setType("image/png")
                  .putExtra(Intent.EXTRA_STREAM, uri)
                  .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
          send.setClipData(ClipData.newRawUri("MVP Rush!", uri));
          try {
            startActivity(Intent.createChooser(send, getString(R.string.image)));
          } catch (RuntimeException e) {
            message(R.string.image_failed);
          }
        });
      } catch (Exception e) {
        runOnUiThread(() -> {
          sharing = false;
          message(R.string.image_failed);
        });
      }
    });
  }

  @Override
  public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
    super.onRequestPermissionsResult(code, permissions, results);
    if (code == 711)
      push.permission(results.length == 1 && results[0] == PackageManager.PERMISSION_GRANTED);
  }

  @Override
  protected void onResume() {
    super.onResume();
    web.onResume();
    push.resume();
  }

  @Override
  protected void onPause() {
    web.onPause();
    super.onPause();
  }

  @Override
  protected void onDestroy() {
    queue.shutdownNow();
    pending = null;
    ((FrameLayout) web.getParent()).removeView(web);
    web.destroy();
    super.onDestroy();
  }

  private void back() {
    if (failed) {
      finish();
      return;
    }
    web.evaluateJavascript(
        "typeof window.rushBack==='function' && window.rushBack()",
        handled -> {
          if (!alive() || "true".equals(handled)) return;
          if (web.canGoBack()) web.goBack();
          else moveTaskToBack(true);
        });
  }
}
