/* ========================================================================
   gauth.js — ចូលដោយប្រើ Google + ភ្ជាប់គណនី Google ទៅគណនីគ្រូ (ផ្ទុកបន្ទាប់ពី script.js)
   🛡️ ចូលដោយ Google បានតែគណនីដែលមាន users/{uid} រួចហើយ (បានភ្ជាប់ពីក្នុងប្រព័ន្ធ)។
      គណនី Google ថ្មី ឬមិនទាន់ភ្ជាប់ → លុបគណនី Auth ដែលទើបកើត ហើយចាកចេញ។
      សិទ្ធិលើទិន្នន័យនៅតែបង្ខំដោយ firestore.rules (គ្មាន profile = គ្មានសិទ្ធិ)។
   ======================================================================== */
(function () {
  var NOLINK = "គណនី Google នេះមិនទាន់បានភ្ជាប់ជាមួយគណនីគ្រូទេ។ សូមចូលដោយប្រើលេខ ID និងលេខសម្ងាត់ជាមុនសិន រួចចុចភ្ជាប់ Google។";
  var LOADING = "ប្រព័ន្ធកំពុងផ្ទុក សូមរង់ចាំបន្តិចរួចចុចម្ដងទៀត។";
  var busy = false, linkedNow = "", errFor = "", errText = "";

  function providers(u) { return ((u && u.providerData) || []).map(function (p) { return p.providerId; }); }
  function isLinked(u) { return providers(u).indexOf("google.com") >= 0; }
  /* គណនីដែលកើតពីការចុច «ចូលដោយ Google» តែប៉ុណ្ណោះ (គ្មានលេខសម្ងាត់) — គណនីគ្រូពិតមាន "password" ជានិច្ច */
  function googleOnly(u) { var p = providers(u); return p.length > 0 && p.every(function (x) { return x === "google.com"; }); }
  function provider() { var p = new window.FB.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); return p; }

  /* សារកំហុស · "" = មិនបង្ហាញ */
  function message(e) {
    var c = (e && e.code) || "";
    if (c === "auth/popup-closed-by-user" || c === "auth/user-cancelled") return "អ្នកបានបិទផ្ទាំង Google មុនពេលបញ្ចប់។ សូមចុចម្ដងទៀត។";
    if (c === "auth/cancelled-popup-request") return "";
    if (c === "auth/popup-blocked") return "កម្មវិធីរុករកបានរារាំងផ្ទាំង Google។ សូមអនុញ្ញាត Pop-up សម្រាប់គេហទំព័រនេះ រួចចុចម្ដងទៀត។";
    if (c === "auth/credential-already-in-use" || c === "auth/email-already-in-use" || c === "auth/account-exists-with-different-credential")
      return "គណនី Google នេះត្រូវបានភ្ជាប់ជាមួយគណនីផ្សេងរួចហើយ (ប្រហែលជាគ្រូម្នាក់ទៀត)។ សូមជ្រើសគណនី Google ផ្សេង ឬទាក់ទងអ្នកគ្រប់គ្រង។";
    if (c === "auth/operation-not-allowed") return "ការចូលដោយ Google មិនទាន់ត្រូវបានបើកក្នុងប្រព័ន្ធទេ។ សូមទាក់ទងអ្នកគ្រប់គ្រង។";
    if (c === "auth/unauthorized-domain") return "គេហទំព័រនេះមិនទាន់ត្រូវបានអនុញ្ញាតសម្រាប់ការចូលដោយ Google ទេ។ សូមទាក់ទងអ្នកគ្រប់គ្រង។";
    if (c === "auth/operation-not-supported-in-this-environment" || c === "auth/web-storage-unsupported")
      return "កម្មវិធីរុករកនេះមិនគាំទ្រការចូលដោយ Google ទេ។ សូមបើកគេហទំព័រក្នុង Chrome ឬ Safari។";
    if (c === "auth/requires-recent-login" || c === "auth/user-token-expired") return "សូមចាកចេញ (Logout) ហើយចូលម្ដងទៀត រួចចុចភ្ជាប់ Google។";
    if (c === "auth/network-request-failed" || c === "unavailable") return "មិនអាចភ្ជាប់បណ្ដាញបានទេ! សូមពិនិត្យអ៊ីនធឺណិត រួចសាកម្ដងទៀត។";
    if (c === "auth/too-many-requests") return "ព្យាយាមច្រើនដងពេក សូមរង់ចាំបន្តិចរួចសាកម្ដងទៀត!";
    return "មានបញ្ហា៖ " + (c || (e && e.message) || e);
  }

  function show(el, t) { if (!el) return; el.textContent = t || ""; el.hidden = !t; }
  function lock(on) {
    var l = [$("btnGoogle"), $("btnLogin")].concat([].slice.call(document.querySelectorAll("[data-glink]")));
    l.forEach(function (b) { if (b) b.disabled = on; });
  }
  function loginMsg(t) { show($("gLoginMsg"), t); }

  /* ផ្ទាំងភ្ជាប់ (Dashboard) និងស្ថានភាពក្នុងប្រវត្តិរូប · ហៅច្រើនដងបានដោយមិនប៉ះពាល់ */
  function paint() {
    var u = window.FB && window.FB.auth && window.FB.auth.currentUser;
    var me = !!(u && who && who.role !== "monitor");
    var linked = me && isLinked(u), fresh = linked && linkedNow === u.uid, err = me && errFor === u.uid ? errText : "";
    [["gLink", me && (!linked || fresh)], ["pfGoogle", me && (typeof pfFor === "undefined" || !pfFor || pfFor === who.id)]].forEach(function (x) {
      var box = $(x[0]); if (!box) return;
      box.hidden = !x[1];
      if (!x[1]) return;
      box.querySelector("[data-glink]").hidden = linked;
      box.querySelector(".g-ok").hidden = !fresh;
      show(box.querySelector(".g-err"), linked ? "" : err);
      var bd = box.querySelector(".g-badge");
      if (bd) {
        bd.hidden = !linked;
        var g = linked ? u.providerData.filter(function (p) { return p.providerId === "google.com"; })[0] : null;
        bd.querySelector("small").textContent = (g && g.email) || "";
      }
    });
  }

  /* ភ្ជាប់ Google ទៅគណនីដែលកំពុង Login · ត្រូវហៅ popup ភ្លាមពីការចុច (Safari រារាំង បើរង់ចាំអ្វីមុន) */
  function link() {
    var F = window.FB, u = F && F.auth.currentUser;
    if (busy || !u || !who || who.role === "monitor") return Promise.resolve();
    busy = true; lock(true); errFor = u.uid; errText = ""; paint();
    var done = function () { linkedNow = u.uid; notify("ភ្ជាប់គណនី Google បានជោគជ័យ!"); };
    var p; try { p = F.linkWithPopup(u, provider()); } catch (e) { p = Promise.reject(e); }
    return p.then(done, function (e) {
      if (e && e.code === "auth/provider-already-linked") return u.reload().catch(function () {});
      console.warn("google link:", e); errText = message(e);
    }).then(function () { busy = false; lock(false); paint(); });
  }

  /* បដិសេធគណនី Google ដែលគ្មានសិទ្ធិ៖ លុប (បើជាគណនីដែលកើតពី Google) → ចាកចេញ → បង្ហាញសារ */
  function deny(u, remove) {
    var F = window.FB;
    return (remove ? F.deleteUser(u).catch(function (e) { console.warn("google delete:", e); }) : Promise.resolve())
      .then(function () { return F.signOut(F.auth).catch(function () {}); })
      .then(function () {
        try { localStorage.removeItem("remUntil"); } catch (e) {}
        $("appSection").hidden = true; $("loginSection").hidden = false; loginMsg(NOLINK);
      });
  }

  /* script.js goApp ហៅ ពេលគណនីគ្មាន profile (ឧ. បិទ Tab មុនលុបរួច) · true = បានដោះស្រាយនៅទីនេះ */
  function reject(u) {
    if (!googleOnly(u)) return false;
    deny(u, true);
    return true;
  }

  function signIn() {
    if (busy) return Promise.resolve();
    var F = window.FB;
    if (!F) { loginMsg(LOADING); return Promise.resolve(); }
    var rem = !!($("loginRem") && $("loginRem").checked);
    busy = true; lock(true); loginMsg("");   /* busy → onAuthStateChanged មិនបើកកម្មវិធី រហូតដល់ផ្ទៀងផ្ទាត់រួច */
    var end = function () { busy = false; lock(false); };
    var p; try { p = F.signInWithPopup(F.auth, provider()); } catch (e) { p = Promise.reject(e); }
    return p.then(function (cr) {
      var u = cr.user, info = F.getAdditionalUserInfo(cr);
      if (info && info.isNewUser) return deny(u, true).then(end);   /* គណនីទើបកើត = មិនអាចមានសិទ្ធិ */
      return F.getDocFromServer(F.doc(window.db, "users", u.uid)).then(function (sn) {
        if (!sn.exists()) return deny(u, googleOnly(u)).then(end);
        return F.setRemember(rem).catch(function () {}).then(function () {
          try { if (rem) localStorage.setItem("remUntil", String(Date.now() + 30 * 864e5)); else localStorage.removeItem("remUntil"); } catch (e) {}
          end(); window._justLogin = true; enterApp(u);   /* គណនីបិទសិទ្ធិ · ដែនកំណត់ Admin ៧ ថ្ងៃ → goApp ដូច Login ធម្មតា */
        });
      }, function (e) {   /* ផ្ទៀងផ្ទាត់មិនបាន → មិនឱ្យចូល ហើយមិនលុបគណនី */
        console.warn("google verify:", e);
        return F.signOut(F.auth).catch(function () {}).then(function () { loginMsg(message(e)); end(); });
      });
    }).catch(function (e) { console.warn("google sign-in:", e); loginMsg(message(e)); end(); });
  }

  window.GAUTH = { busy: function () { return busy; }, paint: paint, link: link, signIn: signIn, reject: reject, message: message };
  if ($("btnGoogle")) $("btnGoogle").onclick = signIn;
  [].slice.call(document.querySelectorAll("[data-glink]")).forEach(function (b) { b.onclick = link; });
  paint();
})();
