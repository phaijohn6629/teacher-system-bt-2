/* ========================================================================
   📲 Service worker (PWA) — រក្សាទុក «ឯកសារកម្មវិធី» ក្នុងឧបករណ៍ ដើម្បីបើកលឿន និងពេលអ៊ីនធឺណិតខ្សោយ
   ❗ មិនប៉ះទិន្នន័យ៖ មិនរក្សាទុក Firestore / Firebase Auth / Google Drive (ឆ្លងកាត់ផ្ទាល់ទៅអ៊ីនធឺណិត)
   - HTML៖ ទាញពីអ៊ីនធឺណិតជានិច្ច (មានកំណែថ្មីភ្លាម) · ដាច់អ៊ីនធឺណិត ឬយឺតជាង ៣.៥ វិនាទី → ប្រើកំណែចុងក្រោយក្នុងឧបករណ៍
     (មិនគិត ?e= / ?t= ដើម្បីកុំឱ្យ Refresh ទំព័រប្រឡង/តេស្តជាប់គាំងពេលអ៊ីនធឺណិតខ្សោយ)
   - JS/CSS ក្នុងគម្រោង៖ Network-first ដូច HTML (កំណែថ្មីជានិច្ច → កុំឱ្យមានកំណែលាយគ្នា/អេក្រង់ខ្មៅ) · ដាច់អ៊ីនធឺណិត ឬយឺត → ប្រើពីឧបករណ៍
   - CDN (KaTeX · Firebase SDK · ពុម្ពអក្សរ)៖ URL មានលេខកំណែ → ប្រើពីឧបករណ៍ · ទុកក្នុង cache ដាច់ដោយឡែក (CDN_C) មិនលុបពេលដំឡើងកំណែ
   - ពេលដំឡើង (install)៖ ផ្ទុកទំព័រសិស្ស (student · exam · test) ជាមុន · ផ្ទុកមិនគ្រប់ → ទុក service worker ចាស់ដដែល
   - 404 / 5xx (ពេល GitHub Pages កំពុង Deploy) = ដូចដាច់អ៊ីនធឺណិត → ប្រើច្បាប់ក្នុងឧបករណ៍
   - ទុកតែចម្លើយ status 200 (មិនទុកកំហុស ឬ opaque) · JS/CSS ផ្គូផ្គងលេខកំណែ ?v= ឱ្យត្រូវគ្នា (មិនយកកំណែផ្សេងជំនួស)
   - រូប/ពុម្ពអក្សរក្នុងគម្រោង៖ ប្រើពីឧបករណ៍ ហើយធ្វើបច្ចុប្បន្នភាពនៅពីក្រោយ
   បិទ PWA បន្ទាន់៖ បើក index.html?nosw (លុប service worker + cache)
   ======================================================================== */
var C = "ngs-app-v384";
var CDN_C = "ngs-cdn-v1";          /* ប្ដូរតែពេលចង់បោះចោល CDN ទាំងអស់ */
var HTML_WAIT = 3500;
var CDN = /^(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.gstatic\.com)$/;
/* ទំព័រសិស្ស៖ ត្រូវតែផ្ទុកបានគ្រប់ · លេខ ?v= ត្រូវដូចក្នុង HTML (tools/bump.py កែទាំងពីរ) */
var SHELL = ["student.html", "exam.html", "test.html", "stlink.js?v=3", "lsguard.js?v=3", "khcal.js?v=1", "fig.js?v=9", "expaper.js?v=28"];
var EXTRA = ["manifest-student.json", "icon-180.png", "icon-192.png", "fonts/khmer-os-muol-light.ttf", "fonts/latinmodern-math.woff2"];   /* ខ្វះក៏បាន */
var FB = "https://www.gstatic.com/firebasejs/10.8.0/", KX = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/";
var LIBS = [FB + "firebase-app.js", FB + "firebase-firestore-lite.js", KX + "katex.min.css", KX + "katex.min.js", KX + "contrib/auto-render.min.js",
  KX + "fonts/KaTeX_Main-Regular.woff2", KX + "fonts/KaTeX_Math-Italic.woff2", KX + "fonts/KaTeX_Size1-Regular.woff2", KX + "fonts/KaTeX_Size2-Regular.woff2"];
function isCdn(u) { return CDN.test(u.hostname) || (u.hostname === "www.gstatic.com" && /^\/firebasejs\/\d/.test(u.pathname)); }
function abs(p) { return new URL(p, self.registration.scope).href; }
function find(key) { return caches.match(key, { ignoreVary: true }); }
function save(name, key, res) { return caches.open(name).then(function (c) { return c.put(key, res); }); }
/* cors → ឃើញ status ពិត (no-cors = opaque មើលមិនដឹងថាកំហុស) */
function corsGet(url) { return fetch(url, { mode: "cors", credentials: "omit" }); }
function precache(p) {
  return fetch(new Request(abs(p), { cache: "reload" })).then(function (res) {
    if (res.status !== 200) throw new Error(p + " " + res.status);
    return save(C, abs(p), res);
  });
}
function preLib(url) {
  return find(url).then(function (m) {
    if (m && m.status === 200) return save(CDN_C, url, m);
    return corsGet(url).then(function (res) { if (res.status === 200) return save(CDN_C, url, res); });
  }).catch(function () {});
}
self.addEventListener("install", function (e) {
  e.waitUntil(Promise.all(SHELL.map(precache)
    .concat(EXTRA.map(function (p) { return precache(p).catch(function () {}); }))
    .concat(LIBS.map(preLib))
  ).then(function () { return self.skipWaiting(); }));
});
/* មុនលុប cache ចាស់ → ផ្ទេរ CDN (status 200) ទៅ CDN_C */
function keepLibs(name) {
  return caches.open(name).then(function (old) {
    return old.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return isCdn(new URL(k.url)); }).map(function (k) {
        return old.match(k).then(function (res) { if (res && res.status === 200) return save(CDN_C, k.url, res); });
      }));
    });
  }).catch(function () {});
}
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    var old = ks.filter(function (k) { return k !== C && k !== CDN_C; });
    return Promise.all(old.map(keepLibs)).then(function () {
      return Promise.all(old.map(function (k) { return caches.delete(k); }));
    });
  }).then(function () { return self.clients.claim(); }));
});
function put(key, res) {
  if (!res || res.status !== 200 || res.redirected) return;
  var copy = res.clone(), u = new URL(key);
  caches.open(C).then(function (c) {
    /* លុបកំណែចាស់នៃឯកសារដដែល (ឧ. exam.js កំណែ 22 ពេលមានកំណែ 23) */
    if (u.search) c.keys().then(function (ks) { ks.forEach(function (k) { var x = new URL(k.url); if (x.origin === u.origin && x.pathname === u.pathname && x.search !== u.search) c.delete(k); }); });
    c.put(key, copy);
  });
}
/* GitHub Pages ពេល Deploy ឆ្លើយ 404/503 មួយភ្លែត */
function down(res) { return res.status === 404 || res.status >= 500; }
/* ទំព័រពេលគ្មានអ៊ីនធឺណិត ហើយគ្មានច្បាប់ក្នុងឧបករណ៍ (❗ មិនបង្ហាញ index.html របស់គ្រូជំនួសទំព័រសិស្ស) */
function offlinePage() {
  return new Response('<!DOCTYPE html><html lang="km"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>គ្មានអ៊ីនធឺណិត</title>'
    + '<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#eef2ff;color:#0f172a;font-family:"Khmer OS Siemreap",system-ui,sans-serif;line-height:1.7;padding:16px}'
    + 'div{background:#fff;border-radius:18px;padding:28px 22px;max-width:380px;text-align:center;box-shadow:0 10px 30px rgba(30,58,138,.15)}b{display:block;font-size:3rem}'
    + 'button{border:0;border-radius:14px;padding:12px 18px;font:inherit;font-weight:700;background:#1e3a8a;color:#fff;width:100%;cursor:pointer}</style></head>'
    + '<body><div><b>📶</b><h2>មិនអាចផ្ទុកទំព័របានទេ</h2><p>សូមពិនិត្យអ៊ីនធឺណិត រួចចុចព្យាយាមម្ដងទៀត។ ចម្លើយដែលបានរក្សាក្នុងទូរស័ព្ទ មិនបាត់ទេ។</p>'
    + '<button onclick="location.reload()">🔄 ព្យាយាមម្ដងទៀត</button></div><script>addEventListener("online",function(){location.reload()})</script></body></html>',
    { status: 503, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}
/* Network-first ដែលមានម៉ោងកំណត់ · យឺត → ច្បាប់ក្នុងឧបករណ៍ (ការទាញពីបណ្ដាញនៅតែបន្ត ដើម្បីទុកលើកក្រោយ)
   គ្មានច្បាប់ក្នុងឧបករណ៍ → រង់ចាំបណ្ដាញ · បណ្ដាញបរាជ័យ → none(ចម្លើយ 404/5xx ឬ null) */
function netFirst(r, key, cached, none) {
  return new Promise(function (resolve) {
    var done = false, finish = function (x) { if (!done && x) { done = true; resolve(x); } };
    var t = setTimeout(function () { cached().then(finish); }, HTML_WAIT);
    var fail = function (res) { clearTimeout(t); cached().then(function (m) { finish(m || none(res)); }); };
    fetch(r, { cache: "no-cache" }).then(function (res) {   /* ផ្ទៀងផ្ទាត់ជាមួយ server ជានិច្ច (GitHub Pages max-age=600 → កុំឱ្យ HTTP cache ផ្ដល់កំណែចាស់ ១០ នាទី) */
      if (down(res)) return fail(res);
      clearTimeout(t); put(key, res); finish(res);
    }, function () { fail(null); });
  });
}
/* HTML៖ គន្លឹះ cache មិនគិត query (?e= / ?t=) → Refresh ទំព័រប្រឡង/តេស្តពេលអ៊ីនធឺណិតខ្សោយ មិនជាប់គាំង */
function htmlFirst(r) {
  var u = new URL(r.url), key = u.origin + u.pathname;
  return netFirst(r, key, function () {
    return find(key).then(function (m) { return m || (/\/$/.test(key) ? find(key + "index.html") : m); });
  }, function (res) { return r.mode === "navigate" ? offlinePage() : res || Response.error(); });
}
/* JS/CSS ក្នុងគម្រោង៖ យកពីឧបករណ៍តែកំណែ ?v= ដូចគ្នាបេះបិទ (កុំឱ្យលាយកំណែ) */
function assetFirst(r) {
  return netFirst(r, r.url, function () { return find(r.url); }, function (res) { return res || Response.error(); });
}
function cdnFirst(r) {
  return find(r.url).then(function (m) {
    if (m && m.status === 200) return m;
    return corsGet(r.url).then(function (res) {
      if (res.status === 200) save(CDN_C, r.url, res.clone());
      return res;
    }, function () { return fetch(r); });          /* CDN គ្មាន CORS → ឆ្លងកាត់ធម្មតា (មិនទុក) */
  });
}
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET") return;                  /* HEAD (ពិនិត្យម៉ោង Server) ក៏ឆ្លងកាត់ផ្ទាល់ */
  var u = new URL(r.url), same = u.origin === self.location.origin;
  if (!same) { if (isCdn(u)) e.respondWith(cdnFirst(r)); return; }   /* Firestore · Auth · Drive · Google Fonts CSS → មិនប៉ះ */
  if (/\/sw\.js$/.test(u.pathname)) return;
  if (r.mode === "navigate" || /\.html?$/.test(u.pathname) || /\/$/.test(u.pathname)) { e.respondWith(htmlFirst(r)); return; }
  if (/\.(js|css)$/.test(u.pathname)) { e.respondWith(assetFirst(r)); return; }
  var get = function () { return fetch(r).then(function (res) { put(r.url, res); return res; }); };
  if (/[?&]v=/.test(u.search)) { e.respondWith(find(r.url).then(function (m) { return m || get(); })); return; }
  e.respondWith(find(r.url).then(function (m) {    /* រូប · ពុម្ពអក្សរ · manifest */
    var net = get().catch(function () { return m || Response.error(); });
    return m || net;
  }));
});
