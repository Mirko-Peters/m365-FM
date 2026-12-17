package fm.m365.mvprush;

import android.Manifest;
import android.app.AlertDialog;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.SystemClock;
import android.provider.Settings;
import com.google.firebase.installations.FirebaseInstallations;
import com.google.firebase.messaging.FirebaseMessaging;
import org.json.JSONObject;

/**
 * Consent is per game session. No Firebase installation ID is exposed to web content or local logs.
 */
final class PushCenter {
  private final GameActivity a;
  private final SharedPreferences local;
  private boolean busy;
  private long checked;
  private String waiting;
  private boolean[] switches;

  PushCenter(GameActivity a) {
    this.a = a;
    local = prefs(a);
  }

  static SharedPreferences prefs(Context c) {
    return c.getSharedPreferences("alerts", Context.MODE_PRIVATE);
  }

  private boolean authorized() {
    return a.getSystemService(NotificationManager.class).areNotificationsEnabled()
        && (Build.VERSION.SDK_INT < 33
            || a.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                == PackageManager.PERMISSION_GRANTED);
  }

  private void channel() {
    NotificationChannel channel =
        new NotificationChannel(
            "rush", a.getString(R.string.push), NotificationManager.IMPORTANCE_DEFAULT);
    a.getSystemService(NotificationManager.class).createNotificationChannel(channel);
  }

  private boolean valid(String cookie) {
    return a.alive() && cookie != null && cookie.equals(RushApi.session());
  }

  void resume() {
    String cookie = RushApi.session();
    String marker = local.getString("session", null);
    if (marker == null || busy || !a.alive()) return;
    if (cookie == null || !RushLinks.challenge(cookie).equals(marker)) {
      sessionCleared();
      return;
    }
    if (!authorized()) {
      save(cookie, false, false, false);
      return;
    }
    long time = SystemClock.elapsedRealtime();
    if (checked != 0 && time - checked < 120000L && !local.getBoolean("dirty", false)) return;
    checked = time;
    refresh(cookie);
  }

  void manage() {
    String cookie = RushApi.session();
    if (cookie == null || busy) return;
    busy = true;
    String language = a.lang();
    a.queue.execute(() -> {
      try {
        JSONObject state =
            RushApi.notifications(cookie, "appPushStatus", language, null, false, false);
        a.runOnUiThread(() -> {
          busy = false;
          if (!valid(cookie)) return;
          boolean[] next = {state.optBoolean("turns"), state.optBoolean("daily")};
          if (!state.optBoolean("available") && !next[0] && !next[1]) {
            a.message(R.string.no_push);
            return;
          }
          String[] labels = {a.getString(R.string.turns), a.getString(R.string.daily)};
          new AlertDialog.Builder(a)
              .setTitle(R.string.push)
              .setMultiChoiceItems(labels, next, (d, i, value) -> next[i] = value)
              .setNegativeButton(R.string.cancel, null)
              .setPositiveButton(R.string.save, (d, i) -> choose(cookie, next))
              .show();
        });
      } catch (Exception e) {
        failure(true);
      }
    });
  }

  private void choose(String cookie, boolean[] next) {
    if (!valid(cookie) || busy) return;
    if (!next[0] && !next[1]) {
      save(cookie, false, false, true);
      return;
    }
    channel();
    if (authorized()) {
      save(cookie, next[0], next[1], true);
      return;
    }
    if (Build.VERSION.SDK_INT >= 33
        && a.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
            != PackageManager.PERMISSION_GRANTED) {
      waiting = cookie;
      switches = next;
      a.requestPermissions(new String[] {Manifest.permission.POST_NOTIFICATIONS}, 711);
    } else settings();
  }

  private void settings() {
    new AlertDialog.Builder(a)
        .setMessage(R.string.settings)
        .setNegativeButton(R.string.cancel, null)
        .setPositiveButton(
            R.string.settings,
            (d, i) -> {
              try {
                a.startActivity(
                    new Intent(
                        Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.fromParts("package", a.getPackageName(), null)));
              } catch (RuntimeException e) {
                a.message(R.string.no_push);
              }
            })
        .show();
  }

  void permission(boolean granted) {
    String cookie = waiting;
    waiting = null;
    if (!valid(cookie) || switches == null) return;
    if (granted && authorized()) save(cookie, switches[0], switches[1], true);
    else settings();
    switches = null;
  }

  private void failure(boolean report) {
    a.runOnUiThread(() -> {
      busy = false;
      if (report) a.message(R.string.no_push);
    });
  }

  private void save(String cookie, boolean turns, boolean daily, boolean report) {
    busy = true;
    if (!turns && !daily) {
      post(cookie, "appPushSave", null, false, false, report);
      return;
    }
    obtain(cookie, "appPushSave", turns, daily, report);
  }

  private void refresh(String cookie) {
    busy = true;
    obtain(cookie, "appPushRefresh", false, false, false);
  }

  private void obtain(String cookie, String action, boolean turns, boolean daily, boolean report) {
    FirebaseMessaging.getInstance()
        .register()
        .onSuccessTask(v -> FirebaseInstallations.getInstance().getId())
        .addOnCompleteListener(result -> {
          if (!result.isSuccessful() || !valid(cookie) || !authorized()) {
            failure(report);
            return;
          }
          post(cookie, action, result.getResult(), turns, daily, report);
        });
  }

  private void post(
      String cookie, String action, String fid, boolean turns, boolean daily, boolean report) {
    if (!valid(cookie)) {
      busy = false;
      return;
    }
    String language = a.lang();
    a.queue.execute(() -> {
      try {
        JSONObject state = RushApi.notifications(cookie, action, language, fid, turns, daily);
        boolean t = state.getBoolean("turns"), d = state.getBoolean("daily");
        a.runOnUiThread(() -> {
          busy = false;
          if (!valid(cookie)) return;
          if (!t && !d) {
            sessionCleared();
            return;
          }
          local
              .edit()
              .putString("session", RushLinks.challenge(cookie))
              .putBoolean("daily", d)
              .putBoolean("turns", t)
              .putBoolean("dirty", false)
              .putString("installation", RushLinks.challenge(fid))
              .apply();
          checked = SystemClock.elapsedRealtime();
        });
      } catch (Exception e) {
        failure(report);
      }
    });
  }

  void sessionCleared() {
    if (!local.contains("session")) return;
    local.edit().clear().apply();
    a.getSystemService(NotificationManager.class).cancelAll();
    FirebaseMessaging.getInstance().unregister();
  }
}
