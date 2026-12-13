// Code Break for macOS: a native window around the shared games (web/ copied into Resources/web).
// No Electron and no network: the files are served to a WKWebView through the private scheme
// codebreak://app/..., which (unlike file://) lets the page load ES modules and keep its settings.
//
//   CODEBREAK_SELFTEST=1        plays the three games in both languages, prints one line, exits
//   CODEBREAK_SHOTS=<folder>    with the self-test: also saves mac-home.png and mac-hangman.png there
import Cocoa
import WebKit

let scheme = "codebreak"
let origin = "codebreak://app/"

/// Serves Resources/web.
final class Files: NSObject, WKURLSchemeHandler {
    let root: URL
    init(root: URL) { self.root = root.standardizedFileURL }

    static func mime(_ ext: String) -> String {
        switch ext.lowercased() {
        case "html": return "text/html; charset=utf-8"
        case "js": return "text/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "svg": return "image/svg+xml"
        case "png": return "image/png"
        case "woff2": return "font/woff2"
        default: return "text/plain; charset=utf-8"
        }
    }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return task.didFailWithError(URLError(.badURL)) }
        let path = url.path.isEmpty || url.path == "/" ? "/index.html" : url.path
        let file = root.appendingPathComponent(String(path.dropFirst())).standardizedFileURL
        guard file.path.hasPrefix(root.path + "/"), let data = try? Data(contentsOf: file) else { return respond(task, url, 404, Data(), "text/plain") }
        respond(task, url, 200, data, Files.mime(file.pathExtension))
    }

    private func respond(_ task: WKURLSchemeTask, _ url: URL, _ status: Int, _ data: Data, _ type: String) {
        let headers = ["Content-Type": type, "Content-Length": String(data.count), "Cache-Control": "no-store"]
        task.didReceive(HTTPURLResponse(url: url, statusCode: status, httpVersion: "HTTP/1.1", headerFields: headers)!)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

final class AppDelegate: NSObject, NSApplicationDelegate, WKUIDelegate, WKNavigationDelegate {
    var window: NSWindow!
    var web: WKWebView!
    var files: Files!
    var titleWatch: NSKeyValueObservation?
    let env = ProcessInfo.processInfo.environment
    var selfTest: Bool { env["CODEBREAK_SELFTEST"] == "1" }

    func applicationDidFinishLaunching(_ notification: Notification) {
        files = Files(root: Bundle.main.resourceURL!.appendingPathComponent("web", isDirectory: true))
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(files, forURLScheme: scheme)
        config.mediaTypesRequiringUserActionForPlayback = []
        web = WKWebView(frame: .zero, configuration: config)
        web.uiDelegate = self
        web.navigationDelegate = self

        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1240, height: 880),
                          styleMask: [.titled, .closable, .miniaturizable, .resizable],
                          backing: .buffered, defer: false)
        window.title = "Code Break"
        window.minSize = NSSize(width: 420, height: 560)
        window.backgroundColor = NSColor(red: 1, green: 0.5, blue: 0.184, alpha: 1)
        window.contentView = web
        window.collectionBehavior.insert(.fullScreenPrimary)
        if !selfTest { window.setFrameAutosaveName("CodeBreakMainWindow") }
        if selfTest || !window.setFrameUsingName("CodeBreakMainWindow") { window.center() }
        titleWatch = web.observe(\.title) { [weak self] web, _ in if let t = web.title, !t.isEmpty { self?.window.title = t } }
        window.makeKeyAndOrderFront(nil)
        window.makeFirstResponder(web)
        web.load(URLRequest(url: URL(string: origin + "index.html")!))
        if env["CODEBREAK_SHOTS"] != nil { NSApp.activate(ignoringOtherApps: true) }   // macOS stops drawing hidden windows
        if selfTest {   // never hang
            DispatchQueue.main.asyncAfter(deadline: .now() + 90) { self.finish("selftest: FAIL timeout", 1) }
        } else {
            NSApp.activate(ignoringOtherApps: true)
        }
    }

    /* ---------- menu commands ---------- */
    func send(_ action: String) { web.evaluateJavaScript("window.codeBreakMenu && window.codeBreakMenu('\(action)')", completionHandler: nil) }
    @objc func allGames(_ sender: Any?) { send("home") }
    @objc func pauseGame(_ sender: Any?) { send("pause") }
    @objc func switchLanguage(_ sender: Any?) { send("lang") }
    @objc func toggleSound(_ sender: Any?) { send("sound") }
    @objc func toggleMusic(_ sender: Any?) { send("music") }
    @objc func howToPlay(_ sender: Any?) { send("help") }

    /* ---------- links open in the default browser, the game stays inside the app ---------- */
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url, url.scheme != scheme, url.scheme != "about" else { return decisionHandler(.allow) }
        if url.scheme == "https" { NSWorkspace.shared.open(url) }
        decisionHandler(.cancel)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for action: WKNavigationAction,
                 windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url, url.scheme == "https" { NSWorkspace.shared.open(url) }
        return nil
    }

    /* ---------- self-test ---------- */
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) { if selfTest { waitForPage(0) } }

    func waitForPage(_ tries: Int) {
        web.evaluateJavaScript("window.codeBreakReady === true") { value, _ in
            if (value as? Bool) == true { self.runSelfTest() }
            else if tries < 150 { DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) { self.waitForPage(tries + 1) } }
            else { self.finish("selftest: FAIL page did not start", 1) }
        }
    }

    func runSelfTest() {
        web.callAsyncJavaScript("return await window.codeBreakSelfTest()", arguments: [:], in: nil, in: .page) { result in
            guard case .success(let value) = result, let text = value as? String,
                  let json = try? JSONSerialization.jsonObject(with: Data(text.utf8)) as? [String: Any] else {
                return self.finish("selftest: FAIL \(result)", 1)
            }
            let line = (json["ok"] as? Bool) == true ? "selftest: OK \(text)" : "selftest: FAIL \(text)"
            let code: Int32 = (json["ok"] as? Bool) == true ? 0 : 1
            guard let folder = self.env["CODEBREAK_SHOTS"] else { return self.finish(line, code) }
            self.shoot("\(folder)/mac-home.png") {
                self.web.evaluateJavaScript("document.querySelector('[data-act=open][data-v=hangman]').click(); document.querySelector('[data-act=start]').click()", completionHandler: nil)
                self.waitForGame(0) { self.shoot("\(folder)/mac-hangman.png") { self.finish(line, code) } }
            }
        }
    }

    func waitForGame(_ tries: Int, then next: @escaping () -> Void) {
        web.evaluateJavaScript("document.body.dataset.screen === 'hang'") { value, _ in
            if (value as? Bool) == true { next() }
            else if tries < 200 { DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) { self.waitForGame(tries + 1, then: next) } }
            else { self.finish("selftest: FAIL the game did not open", 1) }
        }
    }

    func shoot(_ path: String, then next: @escaping () -> Void) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 1) {
            self.web.takeSnapshot(with: nil) { image, _ in
                if let tiff = image?.tiffRepresentation, let png = NSBitmapImageRep(data: tiff)?.representation(using: .png, properties: [:]) {
                    try? png.write(to: URL(fileURLWithPath: path))
                }
                next()
            }
        }
    }

    var finished = false
    func finish(_ line: String, _ code: Int32) {
        guard !finished else { return }
        finished = true
        print(line)
        fflush(stdout)
        exit(code)
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
    func applicationSupportsSecureRestorableState(_ app: NSApplication) -> Bool { true }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.regular)

let mainMenu = NSMenu()
func addMenu(_ title: String, _ build: (NSMenu) -> Void) {
    let item = NSMenuItem()
    let menu = NSMenu(title: title)
    build(menu)
    item.submenu = menu
    mainMenu.addItem(item)
}
addMenu("Code Break") { m in
    m.addItem(withTitle: "About Code Break", action: #selector(NSApplication.orderFrontStandardAboutPanel(_:)), keyEquivalent: "")
    m.addItem(.separator())
    m.addItem(withTitle: "Hide Code Break", action: #selector(NSApplication.hide(_:)), keyEquivalent: "h")
    m.addItem(withTitle: "Quit Code Break", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
}
addMenu("Game") { m in
    m.addItem(withTitle: "All Games", action: #selector(AppDelegate.allGames(_:)), keyEquivalent: "n").target = delegate
    m.addItem(withTitle: "Pause / Resume", action: #selector(AppDelegate.pauseGame(_:)), keyEquivalent: "p").target = delegate
    m.addItem(.separator())
    m.addItem(withTitle: "Switch Language (English / עברית)", action: #selector(AppDelegate.switchLanguage(_:)), keyEquivalent: "l").target = delegate
    m.addItem(withTitle: "Sound On / Off", action: #selector(AppDelegate.toggleSound(_:)), keyEquivalent: "u").target = delegate
    let music = m.addItem(withTitle: "Music On / Off", action: #selector(AppDelegate.toggleMusic(_:)), keyEquivalent: "u")
    music.target = delegate
    music.keyEquivalentModifierMask = [.command, .shift]
    m.addItem(.separator())
    m.addItem(withTitle: "Close", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")
}
addMenu("Edit") { m in
    m.addItem(withTitle: "Undo", action: Selector(("undo:")), keyEquivalent: "z")
    m.addItem(withTitle: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x")
    m.addItem(withTitle: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
    m.addItem(withTitle: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v")
    m.addItem(withTitle: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")
}
addMenu("Window") { m in
    m.addItem(withTitle: "Minimize", action: #selector(NSWindow.performMiniaturize(_:)), keyEquivalent: "m")
    m.addItem(withTitle: "Zoom", action: #selector(NSWindow.performZoom(_:)), keyEquivalent: "")
    m.addItem(withTitle: "Enter Full Screen", action: #selector(NSWindow.toggleFullScreen(_:)), keyEquivalent: "f").keyEquivalentModifierMask = [.command, .control]
}
addMenu("Help") { m in
    m.addItem(withTitle: "How to Play", action: #selector(AppDelegate.howToPlay(_:)), keyEquivalent: "?").target = delegate
}
app.mainMenu = mainMenu
app.run()
