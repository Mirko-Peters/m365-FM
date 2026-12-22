package fm.m365.mvprush;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

/**
 * Only data messages from the game carry a matching topic. No links from a notification are
 * followed.
 */
// FCM 26+ publishes installation IDs via onRegistered, replacing onNewToken.
@android.annotation.SuppressLint("MissingFirebaseInstanceTokenRefresh")
public final class GameMessagingService extends FirebaseMessagingService {
  @Override
  public void onRegistered(String fid) {
    var prefs = PushCenter.prefs(this);
    if (prefs.contains("session")
        && !RushLinks.challenge(fid).equals(prefs.getString("installation", "")))
      prefs.edit().putBoolean("dirty", true).apply();
  }

  @Override
  public void onMessageReceived(RemoteMessage message) {
    var data = message.getData();
    var prefs = PushCenter.prefs(this);
    String kind = data.get("kind"), body = data.get("body");
    if (!prefs.contains("session")
        || body == null
        || body.length() > 240
        || kind == null
        || !(kind.equals("turns") || kind.equals("daily"))
        || !prefs.getBoolean(kind, false)) return;
    if (Build.VERSION.SDK_INT >= 33
        && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
            != PackageManager.PERMISSION_GRANTED) return;
    NotificationManager system = getSystemService(NotificationManager.class);
    if (!system.areNotificationsEnabled()) return;
    Intent game =
        new Intent(this, GameActivity.class)
            .setAction("fm.m365.mvprush.PLAY")
            .addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
    PendingIntent open =
        PendingIntent.getActivity(
            this, 0, game, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    Notification alert =
        new Notification.Builder(this, "rush")
            .setSmallIcon(R.drawable.bolt)
            .setContentTitle(getString(R.string.app_name))
            .setContentText(body)
            .setVisibility(Notification.VISIBILITY_PRIVATE)
            .setContentIntent(open)
            .setAutoCancel(true)
            .build();
    system.notify(kind.equals("daily") ? 711 : 712, alert);
  }
}
