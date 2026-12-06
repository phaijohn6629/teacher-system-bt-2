import Cocoa
import WebKit
let args = CommandLine.arguments
let url = args[1], outPath = args[2]
class D: NSObject, WKNavigationDelegate {
  var wv: WKWebView!; var win: NSWindow!; var n = 0; var printed = false
  func start() {
    let cfg = WKWebViewConfiguration()
    let css = "@font-face{font-family:'Khmer OS Battambang';src:url(data:font/ttf;base64,AAAA)}@font-face{font-family:'Khmer OS Muol Light';src:url(data:font/ttf;base64,AAAA)}@font-face{font-family:'Khmer OS';src:url(data:font/ttf;base64,AAAA)}@font-face{font-family:'Khmer OS Niroth';src:url(data:font/ttf;base64,AAAA)}"
    let js = "var s=document.createElement('style');s.textContent=\"\(css)\";(document.head||document.documentElement).appendChild(s);"
    cfg.userContentController.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true))
    wv = WKWebView(frame: NSRect(x: 0, y: 0, width: 1300, height: 900), configuration: cfg)
    wv.navigationDelegate = self
    win = NSWindow(contentRect: NSRect(x: -3000, y: 0, width: 1300, height: 900), styleMask: [.titled], backing: .buffered, defer: false)
    win.contentView = wv; win.orderBack(nil)
    let parts = url.components(separatedBy: "#")
    var u = URLComponents(url: URL(fileURLWithPath: parts[0]), resolvingAgainstBaseURL: false)!
    u.fragment = parts.count > 1 ? parts[1...].joined(separator: "#") : nil
    wv.loadFileURL(u.url!, allowingReadAccessTo: URL(fileURLWithPath: "/"))
    Timer.scheduledTimer(withTimeInterval: 1.0, repeats: true) { _ in self.poll() }
  }
  func poll() {
    n += 1
    if n > 40 { print("TIMEOUT"); exit(1) }
    wv.evaluateJavaScript("document.title") { r, _ in
      let t = (r as? String) ?? ""
      if t.hasPrefix("SHEETS=") && !self.printed && self.n > 6 {
        self.printed = true
        let info = NSPrintInfo()
        info.paperSize = NSSize(width: 595.28, height: 841.89)
        info.topMargin = 0; info.bottomMargin = 0; info.leftMargin = 0; info.rightMargin = 0
        info.jobDisposition = .save
        info.dictionary()[NSPrintInfo.AttributeKey.jobSavingURL] = URL(fileURLWithPath: outPath)
        let op = self.wv.printOperation(with: info)
        op.showsPrintPanel = false; op.showsProgressPanel = false
        op.view?.frame = NSRect(x: 0, y: 0, width: 595.28, height: 841.89)
        op.runModal(for: self.win, delegate: self, didRun: #selector(self.done(_:success:contextInfo:)), contextInfo: nil)
      }
    }
  }
  @objc func done(_ op: NSPrintOperation, success: Bool, contextInfo: UnsafeMutableRawPointer?) { print("PRINTED", success, wv.url?.fragment ?? ""); exit(success ? 0 : 2) }
}
let app = NSApplication.shared; app.setActivationPolicy(.accessory)
let d = D(); d.start(); app.run()
