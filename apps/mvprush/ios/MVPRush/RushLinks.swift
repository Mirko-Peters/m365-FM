import Foundation

/// Only explicitly supported entry points may arrive through a universal link.
/// No origin, API method or OAuth return URL comes from external input.
enum RushLinks {
    static let site = "https://mvprush.m365.fm"
    static let api = "https://api-dub.m365.fm"
    static let host = "mvprush.m365.fm"
    static let apiHost = "api-dub.m365.fm"
    static let scheme = "fm.m365.mvprush"
    static let cookie = "__Host-mvp-app"
    static let manage = scheme + "://push/manage"
    private static let locales = "de|es|fr|it|pt|nl|pl|id|ru|uk|ar|he|ja|ko"
    private static let prefix = "/(?:(?:" + locales + ")/)?"
    private static let win = "win/[A-Za-z0-9_-]{32}/"
    private static let item = "[a-z0-9-]{2,58}"
    private static let topic = "(?:azure|apps|bi|fabric|data|dev|business|infra|m365|copilot|ai|security)"
    private static let shareable =
        prefix + "(?:card/" + item + "/|challenge/[A-HJ-NP-Z2-9]{6}\\.[A-Za-z0-9_-]{16}/|" + win + ")"
    private static let png = prefix + "(?:image/" + item + "|" + win + "image)\\.png"
    private static let guide = prefix + "cards/(?:" + topic + "/)?"
    private static let hash =
        "(?:practice|youtube|linkedin|show|treff|conbonus|alliance|cup|items|blocks|products|packs|session=[0-9]{1,14}|offer=[a-z0-9-]{1,48}|team=[A-HJ-NP-Z2-9]{10}|join=[A-HJ-NP-Z2-9]{6}(?:\\.[A-Za-z0-9_-]{16})?)"
    private static let verifier = "[A-Za-z0-9_-]{43}"
    private static let providers = "(?:linkedin|github|google)"
    static func matches(_ text: String, _ pattern: String) -> Bool {
        text.utf8.count <= 4096
            && text.range(of: "\\A(?:" + pattern + ")\\z", options: .regularExpression) != nil
    }
    static func language(_ original: String?) -> String {
        guard let value = original?.lowercased() else { return "en" }
        if value == "iw" { return "he" }
        if value == "in" { return "id" }
        return matches(value, locales) ? value : "en"
    }
    static func play(_ lang: String, fragment: String? = nil) -> URL {
        let locale = language(lang)
        let path = locale == "en" ? "/play/" : "/\(locale)/play/"
        var target = site + path
        if let fragment, matches(fragment, hash) { target += "#" + fragment }
        return URL(string: target)!
    }
    static func web(_ url: URL) -> Bool {
        let raw = url.absoluteString
        guard raw.utf8.count <= 4096, raw.hasPrefix("https://"), !raw.contains("\\"),
            let c = URLComponents(url: url, resolvingAgainstBaseURL: false),
            let host = c.host, c.port == nil, c.user == nil, c.password == nil, !host.isEmpty
        else { return false }
        let authority = raw.dropFirst(8).prefix { !"/?#".contains($0) }
        return String(authority) == host
    }
    static func inside(_ url: URL?) -> Bool {
        guard let url else { return false }
        return url.absoluteString.hasPrefix(site + "/") && web(url)
    }
    static func gameLanguage(_ url: URL?) -> String? {
        guard let url, inside(url),
            let path = URLComponents(url: url, resolvingAgainstBaseURL: false)?.percentEncodedPath,
            matches(path, prefix + "play/")
        else { return nil }
        return language(path.split(separator: "/").first.map(String.init))
    }
    static func entry(_ url: URL?) -> URL? {
        guard let url, inside(url), let c = URLComponents(url: url, resolvingAgainstBaseURL: false) else {
            return nil
        }
        let path = c.percentEncodedPath
        if matches(path, shareable) || matches(path, guide) { return URL(string: site + path) }
        guard matches(path, prefix + "play/") else { return nil }
        var target = site + path
        if let query = c.percentEncodedQuery?.split(separator: "&").first(where: {
            matches(String($0), "topic=" + topic)
        }) {
            target += "?" + String(query)
        }
        if let anchor = c.percentEncodedFragment, matches(anchor, hash) { target += "#" + anchor }
        return URL(string: target)
    }
    static func provider(_ url: URL) -> String? {
        guard web(url), url.absoluteString.hasPrefix(api + "/auth/login/"),
            let c = URLComponents(url: url, resolvingAgainstBaseURL: false),
            c.fragment == nil, matches(c.percentEncodedPath, "/auth/login/" + providers)
        else { return nil }
        return url.lastPathComponent
    }
    static func login(provider: String, lang: String, proof: String) -> URL? {
        guard matches(provider, providers), matches(proof, verifier) else { return nil }
        return URL(
            string: api + "/auth/mvprush?lang=\(language(lang))&provider=\(provider)&app_sha256=\(proof)")
    }
    static func code(_ url: URL?) -> String? {
        let start = scheme + "://login/complete?code="
        guard let raw = url?.absoluteString, raw.hasPrefix(start) else { return nil }
        let value = String(raw.dropFirst(start.count))
        return matches(value, verifier) ? value : nil
    }
    static func share(_ url: URL, image: Bool) -> URL? {
        let start = scheme + (image ? "://image" : "://share")
        let raw = url.absoluteString
        guard raw.utf8.count <= 300, raw.hasPrefix(start) else { return nil }
        let path = String(raw.dropFirst(start.count))
        guard matches(path, image ? png : shareable) else { return nil }
        return URL(string: site + path + (image && !path.contains("/win/") ? "?v=5" : ""))
    }
    static func validSession(_ value: String) -> Bool {
        matches(value, "[0-9]{1,18}\\.[0-9]{10}\\." + providers + "\\.[a-zA-Z0-9_-]{16}\\." + verifier)
    }
    static func validHeader(_ header: String) -> Bool {
        let start = cookie + "="
        let end = "; Max-Age=5184000; Path=/; HttpOnly; Secure; SameSite=Lax"
        guard header.hasPrefix(start), header.hasSuffix(end) else { return false }
        return validSession(String(header.dropFirst(start.count).dropLast(end.count)))
    }
}
