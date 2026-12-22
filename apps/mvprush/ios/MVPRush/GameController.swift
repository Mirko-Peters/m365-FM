import UIKit
import WebKit

/// The only web-to-native script hook accepts four haptic events from the visible game.
@MainActor
private final class GameFeedback: NSObject, WKScriptMessageHandler {
    private var last: ContinuousClock.Instant?
    func userContentController(
        _ userContentController: WKUserContentController, didReceive message: WKScriptMessage
    ) {
        let origin = message.frameInfo.securityOrigin
        guard message.name == "rushFeedback", message.frameInfo.isMainFrame,
            origin.protocol == "https", origin.host == RushLinks.host,
            origin.port == 0 || origin.port == 443,
            RushLinks.gameLanguage(message.webView?.url) != nil,
            let value = message.body as? String,
            !UIAccessibility.isReduceMotionEnabled,
            UIApplication.shared.applicationState == .active
        else { return }
        let now = ContinuousClock.now
        if let last, last.duration(to: now) < .milliseconds(90) { return }
        last = now
        switch value {
        case "strike": UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        case "up": UISelectionFeedbackGenerator().selectionChanged()
        case "rare", "win": UINotificationFeedbackGenerator().notificationOccurred(.success)
        default: break
        }
    }
}

@MainActor
final class GameController: UIViewController, WKNavigationDelegate, WKUIDelegate {
    private let navy = UIColor(named: "Navy") ?? UIColor(red: 6 / 255, green: 9 / 255, blue: 30 / 255, alpha: 1)
    private let sun = UIColor(red: 1, green: 223 / 255, blue: 36 / 255, alpha: 1)
    private let cover = UIView()
    private let spinner = UIActivityIndicatorView(style: .large)
    private let hint = UILabel()
    private let retry = UIButton(type: .system)
    private lazy var auth = RushAuth(self)
    private let web: WKWebView
    private var current: URL
    private var failed = false
    private var sharing = false
    private var latestNavigation: WKNavigation?
    static var lastLanguage: String {
        RushLinks.language(
            UserDefaults.standard.string(forKey: "rushLanguage") ?? Bundle.main.preferredLocalizations.first)
    }
    var lang: String { RushLinks.gameLanguage(web.url) ?? Self.lastLanguage }
    var cookies: WKHTTPCookieStore { web.configuration.websiteDataStore.httpCookieStore }
    func session() async -> String? {
        let list = await cookies.allCookies()
        return list.first(where: RushAPI.accepts)?.value
    }
    init(entry: URL?) {
        current = RushLinks.entry(entry) ?? RushLinks.play(Self.lastLanguage)
        let config = WKWebViewConfiguration()
        let build = Bundle.main.object(forInfoDictionaryKey: "CFBundleVersion") as? String ?? "1"
        config.applicationNameForUserAgent =
            "MvpRushNative/\(build)" + (PushCenter.shared.isReady ? " MvpRushFCM/1" : "")
        config.preferences.javaScriptCanOpenWindowsAutomatically = false
        config.userContentController.add(GameFeedback(), name: "rushFeedback")
        config.allowsInlineMediaPlayback = true
        web = WKWebView(frame: .zero, configuration: config)
        super.init(nibName: nil, bundle: nil)
    }
    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError() }
    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }
    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = navy
        web.isOpaque = false
        web.backgroundColor = navy
        web.scrollView.backgroundColor = navy
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.allowsBackForwardNavigationGestures = true
        web.allowsLinkPreview = false
        web.navigationDelegate = self
        web.uiDelegate = self
        let guide = view.safeAreaLayoutGuide
        for layer in [web, cover] {
            layer.translatesAutoresizingMaskIntoConstraints = false
            view.addSubview(layer)
            NSLayoutConstraint.activate([
                layer.topAnchor.constraint(equalTo: guide.topAnchor),
                layer.leadingAnchor.constraint(equalTo: guide.leadingAnchor),
                layer.trailingAnchor.constraint(equalTo: guide.trailingAnchor),
                layer.bottomAnchor.constraint(equalTo: guide.bottomAnchor),
            ])
        }
        cover.backgroundColor = navy
        let logo = UIImageView(image: UIImage(named: "Mark"))
        logo.isAccessibilityElement = true
        logo.accessibilityLabel = loc("app_name")
        logo.contentMode = .scaleAspectFit
        spinner.color = sun
        hint.text = loc("offline")
        hint.font = .preferredFont(forTextStyle: .headline)
        hint.textColor = .white
        hint.numberOfLines = 0
        hint.adjustsFontForContentSizeCategory = true
        hint.textAlignment = .center
        var style = UIButton.Configuration.filled()
        style.baseBackgroundColor = sun
        style.baseForegroundColor = navy
        style.title = loc("retry")
        style.image = UIImage(systemName: "arrow.clockwise")
        style.imagePadding = 9
        style.cornerStyle = .capsule
        style.buttonSize = .large
        retry.configuration = style
        retry.addTarget(self, action: #selector(again), for: .touchUpInside)
        let stack = UIStackView(arrangedSubviews: [logo, spinner, hint, retry])
        stack.translatesAutoresizingMaskIntoConstraints = false
        stack.spacing = 14
        stack.axis = .vertical
        stack.alignment = .center
        cover.addSubview(stack)
        let logoHeight = logo.heightAnchor.constraint(equalToConstant: 127)
        logoHeight.priority = .defaultHigh
        NSLayoutConstraint.activate([
            stack.centerXAnchor.constraint(equalTo: cover.centerXAnchor),
            stack.centerYAnchor.constraint(equalTo: cover.centerYAnchor),
            stack.leadingAnchor.constraint(greaterThanOrEqualTo: cover.leadingAnchor, constant: 20),
            stack.trailingAnchor.constraint(lessThanOrEqualTo: cover.trailingAnchor, constant: -20),
            stack.topAnchor.constraint(greaterThanOrEqualTo: cover.topAnchor, constant: 12),
            stack.bottomAnchor.constraint(lessThanOrEqualTo: cover.bottomAnchor, constant: -12),
            logo.widthAnchor.constraint(equalTo: logo.heightAnchor), logoHeight,
            retry.heightAnchor.constraint(greaterThanOrEqualToConstant: 48),
        ])
        PushCenter.shared.owner = self
        open(current)
    }
    @objc private func again() { open(current) }
    func open(_ url: URL) {
        guard RushLinks.inside(url) else { return }
        auth.cancel()
        current = url
        loading()
        latestNavigation = web.load(URLRequest(url: url))
    }
    func loading() {
        failed = false
        cover.isHidden = false
        hint.isHidden = true
        retry.isHidden = true
        spinner.startAnimating()
    }
    private func ready() {
        cover.isHidden = true
        spinner.stopAnimating()
    }
    private func offline() {
        failed = true
        cover.isHidden = false
        spinner.stopAnimating()
        hint.isHidden = false
        retry.isHidden = false
        UIAccessibility.post(notification: .screenChanged, argument: hint)
    }
    func notice(_ key: String) {
        guard presentedViewController == nil else { return }
        let pop = UIAlertController(title: loc("app_name"), message: loc(key), preferredStyle: .alert)
        pop.addAction(.init(title: loc("close"), style: .cancel))
        present(pop, animated: true)
    }
    func authFailed() {
        ready()
        notice("login_failed")
    }
    func returnToPlay() {
        // Do not reload an in-progress pitch in response to a stale notification.
        if RushLinks.gameLanguage(web.url) == nil { open(RushLinks.play(Self.lastLanguage)) }
    }
    func refreshPush() { PushCenter.shared.resume() }
    private func share(_ item: Any) {
        guard presentedViewController == nil else { return }
        let share = UIActivityViewController(activityItems: [item], applicationActivities: nil)
        share.popoverPresentationController?.sourceView = view
        share.popoverPresentationController?.sourceRect = CGRect(
            x: view.bounds.midX, y: view.bounds.midY, width: 1, height: 1)
        share.popoverPresentationController?.permittedArrowDirections = []
        present(share, animated: true)
    }
    private func shareImage(_ action: URL) {
        guard !sharing else { return }
        sharing = true
        Task { [weak self] in
            defer { self?.sharing = false }
            do {
                let bytes = try await RushAPI.image(action)
                guard let image = UIImage(data: bytes), image.size == CGSize(width: 1080, height: 1350) else {
                    throw RushAPI.Failure.unexpectedResponse
                }
                self?.share(image)
            } catch { self?.notice("image_failed") }
        }
    }
    private func route(_ url: URL) {
        guard let source = web.url, RushLinks.inside(source) else { return }
        if let provider = RushLinks.provider(url), RushLinks.gameLanguage(source) != nil {
            auth.begin(provider: provider, from: source)
        } else if url.absoluteString == RushLinks.manage, RushLinks.gameLanguage(source) != nil {
            PushCenter.shared.manage()
        } else if let link = RushLinks.share(url, image: false) {
            share(link)
        } else if RushLinks.share(url, image: true) != nil {
            shareImage(url)
        } else if RushLinks.web(url), url.host != RushLinks.apiHost {
            UIApplication.shared.open(url)
        }
    }
    func webView(
        _ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
        decisionHandler: @escaping (WKNavigationActionPolicy) -> Void
    ) {
        guard let url = action.request.url else {
            decisionHandler(.cancel)
            return
        }
        if RushLinks.inside(url) {
            if action.targetFrame == nil {
                decisionHandler(.cancel)
                if action.sourceFrame.isMainFrame && action.navigationType == .linkActivated { open(url) }
            } else {
                decisionHandler(.allow)
            }
            return
        }
        decisionHandler(.cancel)
        let origin = action.sourceFrame.securityOrigin
        guard action.sourceFrame.isMainFrame, origin.protocol == "https", origin.host == RushLinks.host,
            origin.port == 0 || origin.port == 443,
            action.targetFrame?.isMainFrame != false, action.navigationType == .linkActivated
        else { return }
        route(url)
    }
    func webView(
        _ webView: WKWebView, decidePolicyFor response: WKNavigationResponse,
        decisionHandler: @escaping (WKNavigationResponsePolicy) -> Void
    ) {
        guard response.isForMainFrame else {
            decisionHandler(.allow)
            return
        }
        guard let reply = response.response as? HTTPURLResponse, RushLinks.inside(reply.url),
            (200..<300).contains(reply.statusCode), response.canShowMIMEType
        else {
            decisionHandler(.cancel)
            offline()
            return
        }
        decisionHandler(.allow)
    }
    func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        latestNavigation = navigation
        failed = false
        if let url = webView.url, RushLinks.inside(url) { current = url }
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        guard latestNavigation === navigation, !failed, let url = webView.url, RushLinks.inside(url) else {
            return
        }
        current = url
        if let language = RushLinks.gameLanguage(url) {
            UserDefaults.standard.set(language, forKey: "rushLanguage")
        }
        ready()
        refreshPush()
    }
    private func failure(_ navigation: WKNavigation?, _ error: Error) {
        guard latestNavigation === navigation, (error as NSError).code != NSURLErrorCancelled else { return }
        offline()
    }
    func webView(
        _ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error
    ) { failure(navigation, error) }
    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        failure(navigation, error)
    }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { offline() }
    override var keyCommands: [UIKeyCommand]? {
        [UIKeyCommand(input: UIKeyCommand.inputEscape, modifierFlags: [], action: #selector(back))]
    }
    @objc private func back() {
        guard RushLinks.inside(web.url), !failed else { return }
        web.evaluateJavaScript("typeof window.rushBack==='function' && window.rushBack()") {
            [weak self] answer, _ in
            if (answer as? Bool) != true, self?.web.canGoBack == true { self?.web.goBack() }
        }
    }
}
