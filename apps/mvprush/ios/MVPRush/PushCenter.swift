import UIKit
import UserNotifications

#if APP_FCM
    import FirebaseCore
    import FirebaseMessaging
#endif

/// No Firebase installation or APNs approval request until a player opts in.
/// A refresh cannot create a new server subscription, including after logout.
@MainActor
final class PushCenter: NSObject {
    static let shared = PushCenter()
    weak var owner: GameController?
    private(set) var isReady = false
    #if !APP_FCM
        func configure() {}
        func resume() {}
        func manage() { owner?.notice("no_push") }
    #else
        private enum Failure: Error { case unavailable }
        private let prefs = UserDefaults.standard
        private let sessionKey = "rushAlertsOwner"
        private let devicesKey = "rushAlertsDevice"
        private let time = ContinuousClock()
        private var last: ContinuousClock.Instant?
        private var options: FirebaseOptions?
        private var operating = false
        private var needsRefresh = false
        private var registration: CheckedContinuation<String, Error>?
        private var registrationID: UUID?
        private var apnsReady = false
        private let notifications = UNUserNotificationCenter.current()
        func configure() {
            guard let path = Bundle.main.path(forResource: "GoogleService-Info", ofType: "plist"),
                let options = FirebaseOptions(contentsOfFile: path),
                options.bundleID == Bundle.main.bundleIdentifier,
                options.bundleID == "fm.m365.mvprush"
            else { return }
            self.options = options
            notifications.delegate = self
            isReady = true
        }
        private func startSDK() throws {
            guard isReady, let options else { throw Failure.unavailable }
            if FirebaseApp.app() == nil { FirebaseApp.configure(options: options) }
            Messaging.messaging().delegate = self
            guard Messaging.messaging().isInstallationIdEnabled else { throw Failure.unavailable }
        }
        private func installed() async -> Bool {
            let prompt = await notifications.notificationSettings()
            return [.authorized, .provisional, .ephemeral].contains(prompt.authorizationStatus)
        }
        private func noticeSettings() {
            guard let owner, owner.presentedViewController == nil else { return }
            let popup = UIAlertController(title: loc("push"), message: loc("settings"), preferredStyle: .alert)
            popup.addAction(.init(title: loc("cancel"), style: .cancel))
            popup.addAction(
                .init(title: loc("settings"), style: .default) { _ in
                    if let url = URL(string: UIApplication.openNotificationSettingsURLString) {
                        UIApplication.shared.open(url)
                    }
                })
            owner.present(popup, animated: true)
        }
        func manage() {
            guard isReady, !operating, let owner, owner.presentedViewController == nil else { return }
            operating = true
            Task {
                defer { operating = false }
                do {
                    guard let session = await owner.session() else { throw Failure.unavailable }
                    let state = try await RushAPI.push(.status, session: session, lang: owner.lang)
                    guard state.available || state.subscribing else { throw Failure.unavailable }
                    guard await owner.session() == session, owner.presentedViewController == nil else { return }
                    let view = PushChoiceView(state) { [weak self] next in
                        self?.save(session, next)
                    }
                    let sheet = UINavigationController(rootViewController: view)
                    sheet.modalPresentationStyle = .pageSheet
                    sheet.sheetPresentationController?.detents = [.medium(), .large()]
                    sheet.sheetPresentationController?.prefersGrabberVisible = true
                    owner.present(sheet, animated: true)
                } catch { owner.notice("no_push") }
            }
        }
        private func save(_ session: String, _ choices: RushAlerts) {
            guard !operating, let owner else { return }
            operating = true
            Task {
                defer { operating = false }
                guard await owner.session() == session else { return }
                do {
                    var fid: String?
                    if choices.subscribing {
                        guard choices.available else { throw Failure.unavailable }
                        let status = await notifications.notificationSettings()
                        if status.authorizationStatus == .notDetermined {
                            guard try await notifications.requestAuthorization(options: [.alert, .sound]) else {
                                return
                            }
                        }
                        guard await installed() else {
                            noticeSettings()
                            return
                        }
                        guard await owner.session() == session else { return }
                        fid = try await register()
                    }
                    guard await owner.session() == session else {
                        clear(force: true)
                        return
                    }
                    let result = try await RushAPI.push(
                        .save, session: session, lang: owner.lang, fid: fid, choices: choices)
                    guard await owner.session() == session else {
                        clear(force: true)
                        return
                    }
                    update(result, session: session, fid: fid)
                } catch {
                    if !choices.subscribing || prefs.string(forKey: sessionKey) == nil { clear(force: true) }
                    owner.notice("no_push")
                }
            }
        }
        func resume() {
            guard isReady, !operating, let marker = prefs.string(forKey: sessionKey), let owner else { return }
            operating = true
            Task {
                defer { operating = false }
                guard let session = await owner.session(), Proof.hash(session) == marker else {
                    clear()
                    return
                }
                if !(await installed()) {
                    let off = RushAlerts(available: true, turns: false, daily: false)
                    _ = try? await RushAPI.push(.save, session: session, lang: owner.lang, choices: off)
                    clear()
                    return
                }
                if !needsRefresh, let last, last.duration(to: time.now) < .seconds(120) { return }
                do {
                    let fid = try await register()
                    guard await owner.session() == session else {
                        clear()
                        return
                    }
                    let state = try await RushAPI.push(.refresh, session: session, lang: owner.lang, fid: fid)
                    guard await owner.session() == session else {
                        clear()
                        return
                    }
                    update(state, session: session, fid: fid)
                } catch { needsRefresh = true }
            }
        }
        private func update(_ next: RushAlerts, session: String, fid: String?) {
            guard next.subscribing, let fid else {
                clear(force: true)
                return
            }
            prefs.set(Proof.hash(session), forKey: sessionKey)
            prefs.set(Proof.hash(fid), forKey: devicesKey)
            prefs.set(next.turns, forKey: "rushAlertsTurns")
            prefs.set(next.daily, forKey: "rushAlertsDaily")
            last = time.now
            needsRefresh = false
        }
        private func clear(force: Bool = false) {
            guard force || prefs.string(forKey: sessionKey) != nil else { return }
            for key in [sessionKey, devicesKey, "rushAlertsTurns", "rushAlertsDaily"] {
                prefs.removeObject(forKey: key)
            }
            notifications.removeAllDeliveredNotifications()
            UIApplication.shared.unregisterForRemoteNotifications()
            apnsReady = false
            last = nil
            needsRefresh = false
            if let options {
                if FirebaseApp.app() == nil { FirebaseApp.configure(options: options) }
                Messaging.messaging().unregister(completion: { _ in })
            }
        }
        private func register() async throws -> String {
            try startSDK()
            guard registration == nil else { throw Failure.unavailable }
            let id = UUID()
            registrationID = id
            return try await withCheckedThrowingContinuation { (callback: CheckedContinuation<String, Error>) in
                registration = callback
                UIApplication.shared.registerForRemoteNotifications()
                Task { [weak self] in
                    try? await Task.sleep(for: .seconds(32))
                    if self?.registrationID == id { self?.registrationFailed() }
                }
            }
        }
        func registered(_ token: Data) {
            guard isReady, FirebaseApp.app() != nil, let id = registrationID else { return }
            Messaging.messaging().apnsToken = token
            apnsReady = true
            Messaging.messaging().register(completion: { [weak self] error in
                if error != nil {
                    Task { @MainActor in
                        if self?.registrationID == id { self?.registrationFailed() }
                    }
                }
            })
        }
        func registrationFailed() {
            let callback = registration
            registration = nil
            registrationID = nil
            apnsReady = false
            callback?.resume(throwing: Failure.unavailable)
        }
        private func installedID(_ id: String?) {
            guard let id, RushLinks.matches(id, "[A-Za-z0-9_-]{22}") else {
                registrationFailed()
                return
            }
            if let callback = registration, apnsReady {
                registration = nil
                registrationID = nil
                apnsReady = false
                callback.resume(returning: id)
            } else if prefs.string(forKey: sessionKey) != nil,
                prefs.string(forKey: devicesKey) != Proof.hash(id)
            {
                needsRefresh = true
            }
        }
        private func enabled(_ kind: String?) async -> Bool {
            guard let kind, ["daily", "turns"].contains(kind),
                prefs.bool(forKey: kind == "daily" ? "rushAlertsDaily" : "rushAlertsTurns"),
                let session = await owner?.session()
            else { return false }
            return prefs.string(forKey: sessionKey) == Proof.hash(session)
        }
    #endif
}
#if APP_FCM
    extension PushCenter: MessagingDelegate, UNUserNotificationCenterDelegate {
        nonisolated func messaging(_ messaging: Messaging, didReceiveRegistration installationId: String?) {
            Task { @MainActor in self.installedID(installationId) }
        }
        nonisolated func userNotificationCenter(
            _ center: UNUserNotificationCenter, willPresent notification: UNNotification,
            withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
        ) {
            let kind = notification.request.content.userInfo["kind"] as? String
            Task { @MainActor in completionHandler(await self.enabled(kind) ? [.banner, .sound] : []) }
        }
        nonisolated func userNotificationCenter(
            _ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse,
            withCompletionHandler completionHandler: @escaping () -> Void
        ) {
            let kind = response.notification.request.content.userInfo["kind"] as? String
            let opened = response.actionIdentifier == UNNotificationDefaultActionIdentifier
            Task { @MainActor in
                defer { completionHandler() }
                if opened, await self.enabled(kind), let owner = self.owner {
                    owner.returnToPlay()
                }
            }
        }
    }
#endif
