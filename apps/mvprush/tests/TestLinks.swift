import Foundation

#if canImport(FoundationNetworking)
    import FoundationNetworking
#endif

@main
struct RushTests {
    static func main() throws {
        let locales = [
            "en", "ar", "de", "es", "fr", "he", "id", "it", "ja", "ko", "nl", "pl", "pt", "ru", "uk",
        ]
        let topics = [
            "azure", "apps", "bi", "fabric", "data", "dev", "business", "infra", "m365", "copilot", "ai",
            "security",
        ]
        let origin = RushLinks.site
        let code = String(repeating: "A", count: 43)
        let token = "1234.1999999999.google.0123456789ABCDEF." + code
        let callback = "fm.m365.mvprush://login/complete?code=" + code
        for locale in locales {
            let root = origin + (locale == "en" ? "/" : "/" + locale + "/")
            let play = RushLinks.play(locale)
            let training = RushLinks.play(locale, fragment: "practice")
            precondition(training.fragment == "practice" && RushLinks.entry(training) == training)
            precondition(play.absoluteString == root + "play/")
            precondition(RushLinks.gameLanguage(play) == locale)
            for topic in topics {
                let url = URL(string: root + "cards/" + topic + "/")!
                precondition(RushLinks.entry(url) == url)
                let direct = URL(string: root + "play/?next=/untrusted&topic=" + topic + "#youtube")!
                precondition(
                    RushLinks.entry(direct)?.absoluteString == root + "play/?topic=" + topic + "#youtube")
            }
            for path in [
                "card/special-youtube/", "win/0123456789abcdef0123456789abcdef/",
                "challenge/ABCD23.0123456789abcdef/",
            ] {
                let expected = URL(string: root + path)!
                let share = URL(
                    string: "fm.m365.mvprush://share" + String((root + path).dropFirst(origin.count)))!
                precondition(RushLinks.entry(expected) == expected)
                precondition(RushLinks.share(share, image: false) == expected)
                precondition(RushLinks.share(share, image: true) == nil)
            }
        }
        for item in [
            "https://mvprush.m365.fm.evil.test/", "https://mvprush.m365.fm:444/", "http://mvprush.m365.fm/",
            "https://u@mvprush.m365.fm/", "https://mvprush.m365.fm@evil.test/", "javascript:", "file:///",
        ] {
            precondition(!RushLinks.inside(URL(string: item + "play/")))
        }
        for path in [
            "/de/play/../", "/en/play/", "/play/%2e%2e", "/de/cards/unknown/", "/login/", "/challenge/ABCD23/",
            "/win/a/", "//play/", "/play/%2F", "/cards/azure/two/", "/ar/card/HELLO/",
        ] {
            precondition(RushLinks.entry(URL(string: origin + path)) == nil)
        }
        precondition(
            RushLinks.entry(URL(string: origin + "/de/play/?user=1#screen=wrong"))?.absoluteString == origin
                + "/de/play/")
        precondition(RushLinks.gameLanguage(URL(string: origin + "/de/cards/")) == nil)
        precondition(RushLinks.language("iw") == "he" && RushLinks.language("in") == "id")
        for p in ["google", "github", "linkedin"] {
            precondition(
                RushLinks.provider(URL(string: RushLinks.api + "/auth/login/" + p + "?return=ignored")!) == p)
            precondition(
                RushLinks.login(provider: p, lang: "de", proof: code)?.absoluteString == RushLinks.api
                    + "/auth/mvprush?lang=de&provider=" + p + "&app_sha256=" + code)
        }
        precondition(RushLinks.login(provider: "xyz", lang: "en", proof: code) == nil)
        precondition(RushLinks.provider(URL(string: RushLinks.api + "/auth/login/google/fake")!) == nil)
        precondition(RushLinks.code(URL(string: callback)) == code)
        for invalid in [
            callback + "#", callback + "A", callback + "&next=/",
            callback.replacingOccurrences(of: "login/", with: "login.attacker/"),
        ] {
            precondition(RushLinks.code(URL(string: invalid)) == nil)
        }
        let image = URL(string: "fm.m365.mvprush://image/de/image/special-youtube.png")!
        precondition(
            RushLinks.share(image, image: true)?.absoluteString == origin + "/de/image/special-youtube.png?v=5")
        let win = URL(string: "fm.m365.mvprush://image/win/0123456789abcdef0123456789abcdef/image.png")!
        precondition(
            RushLinks.share(win, image: true)?.absoluteString == origin
                + "/win/0123456789abcdef0123456789abcdef/image.png")
        precondition(RushLinks.share(URL(string: image.absoluteString + "?foo=1")!, image: true) == nil)
        let header =
            RushLinks.cookie + "=" + token + "; Max-Age=5184000; Path=/; HttpOnly; Secure; SameSite=Lax"
        precondition(RushLinks.validHeader(header))
        for bad in [
            header + "; Domain=.m365.fm", header.replacingOccurrences(of: " Secure;", with: ""),
            header.replacingOccurrences(of: "HttpOnly", with: "Domain=.m365.fm"),
            header.replacingOccurrences(of: "google", with: "other"), header + "\r\nnext=x",
        ] {
            precondition(!RushLinks.validHeader(bad))
        }
        let cookies = HTTPCookie.cookies(
            withResponseHeaderFields: ["Set-Cookie": header], for: RushAPI.endpoint)
        precondition(cookies.count == 1 && RushAPI.accepts(cookies[0]) && cookies[0].value == token)
        let expired = header.replacingOccurrences(of: "1999999999", with: "1000000000")
        let past = HTTPCookie.cookies(withResponseHeaderFields: ["Set-Cookie": expired], for: RushAPI.endpoint)
        precondition(past.count == 1 && !RushAPI.accepts(past[0]))
        let notify = RushAlerts(available: true, turns: false, daily: true)
        let off = RushAlerts(available: true, turns: false, daily: false)
        let id = String(repeating: "z", count: 22)
        let request = try RushAPI.pushRequest(.save, session: token, lang: "pt", fid: id, choices: notify)
        precondition(request.url == RushAPI.endpoint && request.httpMethod == "POST")
        precondition(request.value(forHTTPHeaderField: "Origin") == origin)
        precondition(request.value(forHTTPHeaderField: "Cookie") == RushLinks.cookie + "=" + token)
        let data = try JSONSerialization.jsonObject(with: request.httpBody!) as! [String: Any]
        precondition(
            data["lang"] as? String == "pt" && data["type"] as? String == "appPushSave"
                && data["fid"] as? String == id)
        precondition(data["turns"] as? Bool == false && data["daily"] as? Bool == true)
        precondition((try? RushAPI.pushRequest(.save, session: token, lang: "fr", choices: notify)) == nil)
        precondition((try? RushAPI.pushRequest(.save, session: token, lang: "fr", choices: off)) != nil)
        precondition((try? RushAPI.pushRequest(.refresh, session: token, lang: "fr", fid: "bad")) == nil)
        let refresh = try RushAPI.pushRequest(.refresh, session: token, lang: "fr", fid: id, choices: notify)
        let json = try JSONSerialization.jsonObject(with: refresh.httpBody!) as! [String: Any]
        precondition(
            json["type"] as? String == "appPushRefresh" && json["turns"] == nil && json["daily"] == nil)
        precondition((try? RushAPI.pushRequest(.status, session: token + "; other=bad", lang: "ar")) == nil)
        precondition(!RushAPI.portrait(Data("not a PNG".utf8)))
        if CommandLine.arguments.count > 1 {
            let actual = try Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1]))
            precondition(RushAPI.portrait(actual))
        }
        print(
            "OK · 15 languages, 12 guides, app links, login callbacks, secure cookie scope, push choices and card images"
        )
    }
}
