import Cocoa
import WebKit
let args = CommandLine.arguments
let html = args[1], outPath = args[2]
let hide = args.count > 3 && args[3] == "hide"
class D: NSObject, WKNavigationDelegate {
  var wv: WKWebView!; var win: NSWindow!
  func start() {
    let cfg = WKWebViewConfiguration()
    if hide {
      let css = "@font-face{font-family:'Khmer OS Battambang';src:url(data:font/ttf;base64,AAAA)}@font-face{font-family:'Khmer OS Muol Light';src:url(data:font/ttf;base64,AAAA)}@font-face{font-family:'Khmer OS';src:url(data:font/ttf;base64,AAAA)}@font-face{font-family:'Khmer OS Niroth';src:url(data:font/ttf;base64,AAAA)}"
      let js = "var s=document.createElement('style');s.textContent=\"\(css)\";(document.head||document.documentElement).appendChild(s);"
      cfg.userContentController.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true))
    }
    wv = WKWebView(frame: NSRect(x: 0, y: 0, width: 1300, height: 900), configuration: cfg)
    wv.navigationDelegate = self
    win = NSWindow(contentRect: NSRect(x: -3000, y: 0, width: 1300, height: 900), styleMask: [.titled], backing: .buffered, defer: false)
    win.contentView = wv; win.orderBack(nil)
    let u = URL(fileURLWithPath: html)
    wv.loadFileURL(u, allowingReadAccessTo: URL(fileURLWithPath: "/"))
    Timer.scheduledTimer(withTimeInterval: 1.0, repeats: true) { _ in self.poll() }
  }
  var n = 0
  func poll() {
    n += 1
    wv.evaluateJavaScript("document.title") { r, _ in
      let t = (r as? String) ?? ""
      if t.hasPrefix("DONE") {
        self.wv.evaluateJavaScript("document.getElementById('out').textContent") { r, _ in
          try? ((r as? String) ?? "").write(toFile: outPath, atomically: true, encoding: .utf8)
          print("DONE", t); exit(0)
        }
      } else if self.n > 280 { print("TIMEOUT", t); exit(1) }
    }
  }
}
let app = NSApplication.shared; app.setActivationPolicy(.accessory)
let d = D(); d.start(); app.run()
