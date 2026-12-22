import UIKit
import UserNotifications

func loc(_ key: String) -> String {
    NSLocalizedString(key, comment: "")
}

@main
@MainActor
final class RushApp: UIResponder, UIApplicationDelegate {
    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]? = nil
    ) -> Bool {
        PushCenter.shared.configure()
        application.shortcutItems = [
            UIApplicationShortcutItem(
                type: "replay", localizedTitle: "Captain Replay", localizedSubtitle: loc("show"),
                icon: .init(systemImageName: "play.rectangle.fill")),
            UIApplicationShortcutItem(
                type: "ideas", localizedTitle: loc("idea_title"), localizedSubtitle: nil,
                icon: .init(systemImageName: "lightbulb.fill")),
            UIApplicationShortcutItem(
                type: "show", localizedTitle: loc("show"), localizedSubtitle: nil,
                icon: .init(systemImageName: "mic.fill")),
        ]
        return true
    }
    #if APP_FCM
        func application(
            _ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken token: Data
        ) {
            PushCenter.shared.registered(token)
        }
        func application(
            _ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error
        ) {
            PushCenter.shared.registrationFailed()
        }
    #endif
}

@MainActor
final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private var game: GameController? { window?.rootViewController as? GameController }
    private func link(_ activity: NSUserActivity?) -> URL? {
        guard let activity, activity.activityType == NSUserActivityTypeBrowsingWeb else { return nil }
        return RushLinks.entry(activity.webpageURL)
    }
    private func shortcut(_ item: UIApplicationShortcutItem?) -> URL? {
        guard let type = item?.type,
            let fragment = ["replay": "youtube", "ideas": "linkedin", "show": "show"][type]
        else { return nil }
        return RushLinks.play(GameController.lastLanguage, fragment: fragment)
    }
    func scene(
        _ scene: UIScene, willConnectTo session: UISceneSession,
        options connectionOptions: UIScene.ConnectionOptions
    ) {
        guard let scene = scene as? UIWindowScene else { return }
        let entry =
            connectionOptions.userActivities.compactMap { link($0) }.first
            ?? shortcut(connectionOptions.shortcutItem)
        let root = GameController(entry: entry)
        let window = UIWindow(windowScene: scene)
        window.rootViewController = root
        self.window = window
        window.makeKeyAndVisible()
    }
    func sceneDidBecomeActive(_ scene: UIScene) { game?.refreshPush() }
    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        if let url = link(userActivity) { game?.open(url) }
    }
    func windowScene(
        _ windowScene: UIWindowScene, performActionFor shortcutItem: UIApplicationShortcutItem,
        completionHandler: @escaping (Bool) -> Void
    ) {
        guard let url = shortcut(shortcutItem), let game else {
            completionHandler(false)
            return
        }
        game.open(url)
        completionHandler(true)
    }
    // Login callbacks belong solely to the currently running ASWebAuthenticationSession.
    // Custom scheme URLs delivered to a cold scene have no effect.
}
