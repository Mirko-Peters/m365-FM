package fm.m365.mvprush;

final class PushCenter {
  private final GameActivity activity;

  PushCenter(GameActivity a) {
    activity = a;
  }

  void manage() {
    activity.message(R.string.no_push);
  }

  void resume() {}

  void permission(boolean granted) {}

  void sessionCleared() {}
}
