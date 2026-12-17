import Foundation

#if canImport(FoundationNetworking)
    import FoundationNetworking
#endif

/// Every request has its own ephemeral session and a serial delegate queue.
/// Don't follow redirects or share any of Safari's authentication cookies.
private final class ReplyReader: NSObject, URLSessionDataDelegate, @unchecked Sendable {
    enum Failure: Error { case invalid }
    private var bytes = Data()
    private var header: HTTPURLResponse?
    private var completion: CheckedContinuation<(Data, HTTPURLResponse), Error>?
    private let type: String
    private let maximum: Int
    init(_ type: String, _ maximum: Int) {
        self.type = type
        self.maximum = maximum
    }
    func read(_ request: URLRequest) async throws -> (Data, HTTPURLResponse) {
        let config = URLSessionConfiguration.ephemeral
        config.httpCookieStorage = nil
        config.httpShouldSetCookies = false
        config.urlCredentialStorage = nil
        config.urlCache = nil
        config.requestCachePolicy = .reloadIgnoringLocalCacheData
        config.timeoutIntervalForRequest = 15
        config.timeoutIntervalForResource = 35
        let queue = OperationQueue()
        queue.maxConcurrentOperationCount = 1
        let session = URLSession(configuration: config, delegate: self, delegateQueue: queue)
        defer { session.invalidateAndCancel() }
        return try await withCheckedThrowingContinuation {
            (callback: CheckedContinuation<(Data, HTTPURLResponse), Error>) in
            completion = callback
            session.dataTask(with: request).resume()
        }
    }
    func urlSession(
        _ session: URLSession, task: URLSessionTask,
        willPerformHTTPRedirection response: HTTPURLResponse, newRequest request: URLRequest,
        completionHandler: @escaping @Sendable (URLRequest?) -> Void
    ) {
        completionHandler(nil)
    }
    func urlSession(
        _ session: URLSession, dataTask: URLSessionDataTask, didReceive response: URLResponse,
        completionHandler: @escaping @Sendable (URLSession.ResponseDisposition) -> Void
    ) {
        guard let r = response as? HTTPURLResponse, r.statusCode == 200, r.mimeType == type,
            r.expectedContentLength <= Int64(maximum), r.url == dataTask.originalRequest?.url
        else {
            completionHandler(.cancel)
            return
        }
        header = r
        completionHandler(.allow)
    }
    func urlSession(_ session: URLSession, dataTask: URLSessionDataTask, didReceive data: Data) {
        guard data.count <= maximum - bytes.count else {
            header = nil
            dataTask.cancel()
            return
        }
        bytes.append(data)
    }
    func urlSession(_ session: URLSession, task: URLSessionTask, didCompleteWithError error: Error?) {
        guard let callback = completion else { return }
        completion = nil
        guard error == nil, let header, !bytes.isEmpty else {
            callback.resume(throwing: Failure.invalid)
            return
        }
        callback.resume(returning: (bytes, header))
    }
}

struct RushAlerts: Codable, Equatable, Sendable {
    let available: Bool
    var turns: Bool
    var daily: Bool
    var subscribing: Bool { turns || daily }
}
enum RushAPI {
    enum Action: String { case status = "appPushStatus", save = "appPushSave", refresh = "appPushRefresh" }
    enum Failure: Error { case unexpectedResponse, invalidInput }
    static let endpoint = URL(string: RushLinks.api + "/api/mvpgame")!
    private struct Reply: Decodable {
        let ok: Bool?
        let notifications: RushAlerts?
    }
    static func request(_ body: [String: Any], session: String? = nil) throws -> URLRequest {
        var request = URLRequest(url: endpoint)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue("m365", forHTTPHeaderField: "X-Requested-With")
        request.setValue(RushLinks.site, forHTTPHeaderField: "Origin")
        if let session {
            guard RushLinks.validSession(session) else { throw Failure.invalidInput }
            request.setValue(RushLinks.cookie + "=" + session, forHTTPHeaderField: "Cookie")
        }
        request.httpBody = try JSONSerialization.data(withJSONObject: body)
        return request
    }
    static func accepts(_ value: HTTPCookie) -> Bool {
        guard value.name == RushLinks.cookie, value.isSecure, value.isHTTPOnly,
            value.domain == RushLinks.apiHost, value.path == "/",
            RushLinks.validSession(value.value),
            let timestamp = TimeInterval(value.value.split(separator: ".")[1])
        else { return false }
        // Some Foundation implementations keep Max-Age but expose no expiresDate.
        // Never extend a session beyond the expiry in its server-signed value.
        let signedExpiry = Date(timeIntervalSince1970: timestamp)
        return min(signedExpiry, value.expiresDate ?? signedExpiry) > Date()
    }
    static func exchange(code: String, verifier: String) async throws -> HTTPCookie {
        guard RushLinks.matches(code, "[a-zA-Z0-9_-]{43}"), RushLinks.matches(verifier, "[a-zA-Z0-9_-]{43}")
        else { throw Failure.invalidInput }
        let request = try request(["type": "appLogin", "code": code, "verifier": verifier])
        let (data, reply) = try await ReplyReader("application/json", 2048).read(request)
        guard try JSONDecoder().decode(Reply.self, from: data).ok == true,
            let header = reply.value(forHTTPHeaderField: "Set-Cookie"),
            RushLinks.validHeader(header),
            let cookie = HTTPCookie.cookies(withResponseHeaderFields: ["Set-Cookie": header], for: endpoint)
                .first,
            accepts(cookie)
        else { throw Failure.unexpectedResponse }
        return cookie
    }
    static func pushRequest(
        _ action: Action, session: String, lang: String, fid: String? = nil,
        choices: RushAlerts? = nil
    ) throws -> URLRequest {
        var body: [String: Any] = ["type": action.rawValue, "lang": RushLinks.language(lang)]
        if action == .save {
            guard let choices else { throw Failure.invalidInput }
            body["turns"] = choices.turns
            body["daily"] = choices.daily
        }
        if action == .refresh || (action == .save && choices?.subscribing == true) {
            guard let fid, RushLinks.matches(fid, "[A-Za-z0-9_-]{22}") else { throw Failure.invalidInput }
            body["fid"] = fid
        }
        return try request(body, session: session)
    }
    static func push(
        _ action: Action, session: String, lang: String, fid: String? = nil, choices: RushAlerts? = nil
    ) async throws -> RushAlerts {
        let request = try pushRequest(action, session: session, lang: lang, fid: fid, choices: choices)
        let (data, _) = try await ReplyReader("application/json", 2048).read(request)
        guard let settings = try JSONDecoder().decode(Reply.self, from: data).notifications else {
            throw Failure.unexpectedResponse
        }
        return settings
    }
    static func portrait(_ data: Data) -> Bool {
        // PNG signature, 13-byte IHDR and a single 1080 x 1350 canvas.
        let expected: [UInt8] = [
            137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 4, 56, 0, 0, 5, 70,
        ]
        return data.count > expected.count && data.starts(with: expected)
    }
    static func image(_ action: URL) async throws -> Data {
        guard let link = RushLinks.share(action, image: true) else { throw Failure.invalidInput }
        let (data, _) = try await ReplyReader("image/png", 8 * 1024 * 1024).read(URLRequest(url: link))
        guard portrait(data) else { throw Failure.unexpectedResponse }
        return data
    }
}
