import AuthenticationServices
import CryptoKit
import Security
import UIKit
import WebKit

enum Proof {
    static func encode(_ data: Data) -> String {
        data.base64EncodedString().replacingOccurrences(of: "+", with: "-")
            .replacingOccurrences(of: "/", with: "_").replacingOccurrences(of: "=", with: "")
    }
    static func hash(_ text: String) -> String { encode(Data(SHA256.hash(data: Data(text.utf8)))) }
    static func random() -> String? {
        var bytes = [UInt8](repeating: 0, count: 32)
        guard SecRandomCopyBytes(kSecRandomDefault, bytes.count, &bytes) == errSecSuccess else { return nil }
        return encode(Data(bytes))
    }
}

@MainActor
final class RushAuth: NSObject, ASWebAuthenticationPresentationContextProviding {
    private weak var owner: GameController?
    private var running: ASWebAuthenticationSession?
    private var active: UUID?
    private var anchor: ASPresentationAnchor?
    init(_ owner: GameController) { self.owner = owner }
    func presentationAnchor(for session: ASWebAuthenticationSession) -> ASPresentationAnchor {
        anchor ?? ASPresentationAnchor()
    }
    func cancel() {
        active = nil
        running?.cancel()
        running = nil
        anchor = nil
    }
    func begin(provider: String, from url: URL) {
        guard let owner, let language = RushLinks.gameLanguage(url), let destination = RushLinks.entry(url),
            let window = owner.view.window, let verifier = Proof.random(),
            let address = RushLinks.login(provider: provider, lang: language, proof: Proof.hash(verifier))
        else { return }
        cancel()
        anchor = window
        let requestID = UUID()
        let started = ContinuousClock.now
        active = requestID
        let flow = ASWebAuthenticationSession(url: address, callbackURLScheme: RushLinks.scheme) {
            [weak self] callback, error in
            Task { @MainActor in
                guard let self, self.active == requestID, let owner = self.owner else { return }
                self.running = nil
                self.anchor = nil
                defer { if self.active == requestID { self.active = nil } }
                if (error as? ASWebAuthenticationSessionError)?.code == .canceledLogin { return }
                guard error == nil, started.duration(to: .now) < (.seconds(600)),
                    let code = RushLinks.code(callback)
                else {
                    owner.notice("login_failed")
                    return
                }
                owner.loading()
                do {
                    let cookie = try await RushAPI.exchange(code: code, verifier: verifier)
                    guard self.active == requestID else { return }
                    await owner.cookies.setCookie(cookie)
                    let saved = await owner.session()
                    guard self.active == requestID else { return }
                    guard saved == cookie.value else { throw RushAPI.Failure.unexpectedResponse }
                    owner.open(destination)
                } catch {
                    if self.active == requestID { owner.authFailed() }
                }
            }
        }
        flow.presentationContextProvider = self
        flow.prefersEphemeralWebBrowserSession = false
        running = flow
        if !flow.start() {
            cancel()
            owner.notice("login_failed")
        }
    }
}
