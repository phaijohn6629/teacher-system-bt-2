/* ========================================================================
   លទ្ធផលសិក្សា › 📝 តេស្ត
   - ធនាគារលំហាត់៖ qbq/{ID គ្រូ}_{id} = {o, id, g, ls, lv, t:"mc"|"num", q, ch, a, bl, u} — មួយឯកសារក្នុងមួយលំហាត់ · ទាញតាមថ្នាក់
     (ទម្រង់ចាស់ qb/{ID គ្រូ} = {o, j:JSON[...]} ត្រូវផ្ទេរមក qbq/ ដោយស្វ័យប្រវត្តិ ហើយទុក mig:true ជាការបម្រុងទុក)
   - តេស្ត៖ tests/{id} (គ្មានចម្លើយ · សិស្សអានបានពេលបើក) + tkeys/{id} (ចម្លើយ · តែម្ចាស់)
   - សិស្សផ្ញើ៖ subs/{id}_{សិស្ស} (ម្ដងគត់ · មិនកែបាន) · គ្រូកែពិន្ទុក្នុង browser
   - Google Drive៖ cfg/drive.cid (Client ID ដែល Admin កំណត់) · scope drive.file
   - រូបមន្ត៖ LaTeX ក្នុង $...$ ឬ $$...$$ (KaTeX)
   ======================================================================== */
(function(){
"use strict";
var QB_PAGE=40,qbShow=QB_PAGE;   /* បង្ហាញលំហាត់ម្ដង ៤០ (KaTeX គូររូបមន្តលឿនជាង) */
var LV={1:"ងាយ",2:"មធ្យម",3:"ពិបាក"},QV="bank",qb={},fG=0,fL="",fV=0,fP=-1,mine=false;   /* fP = តម្រងចំណុច (-1 ទាំងអស់ · 0 មិនទាន់កំណត់) */
var mk={tid:"",ci:0,ls:{},pt:{},pc:true,n:{1:5,2:3,3:2},dur:30,lx:3,title:"",items:null,kind:"g",mo:"",guest:false},tests=[],curTest=null,subUn=null,subs=[],keyOf={};
/* ប្រភេទតេស្ត៖ g = ទូទៅ (មិនរាប់ពិន្ទុ) · t1/t2 = តេស្តលើកទី១/ទី២ (ចូល «ពិន្ទុប្រចាំខែ» ១៥% ដោយស្វ័យប្រវត្តិ) */
var KIND={g:"តេស្តទូទៅ",t1:"តេស្តលើកទី១",t2:"តេស្តលើកទី២",c:"ប្រឡងទម្រង់បិទ"};   /* c = ចូល «ប្រឡងបិទ» ក្នុងពិន្ទុប្រចាំខែ (បំប្លែងតាមពិន្ទុអតិបរមា · គ្រូកែបាន) */
function curMo(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)}
function kindBadge(t){var k=t.kind||"g";return"<span class='qz-kind k-"+k+"'>"+KIND[k]+(k!=="g"&&t.mo?" · "+moName(t.mo):"")+"</span>"}
function moName(m){var p=String(m||"").split("-");return p.length===2?"ខែ"+M[+p[1]-1]+" "+kn(p[0]):""}
var KX="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/";
var KXM={"\\R":"\\mathbb{R}","\\C":"\\mathbb{C}","\\N":"\\mathbb{N}","\\Z":"\\mathbb{Z}","\\Q":"\\mathbb{Q}"};   /* ម៉ាក្រូដែលគ្រូប្រើញឹកញាប់ */
/* កម្រិត Bloom (មតិយោបល់ % ចងចាំ …) → កម្រិតលំបាក */
var BLOOM={"ចងចាំ":1,"យល់":1,"អនុវត្ត":2,"វិភាគ":2,"វាយតម្លៃ":3,"បង្កើត":3};

/* ---------- 📚 មុខវិជ្ជា៖ ធនាគារ · មេរៀន · តេស្ត ដាច់ពីគ្នា ----------
   គណិតវិទ្យា = qbq/qimg + CUR (ដូចមុន) · ផ្សេង = qbs/qbsimg (field sj) + មេរៀនរបស់គ្រូ qbls/{sj}_{ថ្នាក់} = {sj,g,ls:{លេខ:{n,c}}}
   Admin ប្ដូរតាម #sjView · ផ្សេងទៀតជាប់មុខវិជ្ជាខ្លួន */
var curSj="math",LSD=null,lsdP=null;
function qsj(){return isAdm()?viewSj():mySj()}
function isMath(){return qsj()==="math"}
function qCol(){return isMath()?"qbq":"qbs"}
function iCol(){return isMath()?"qimg":"qbsimg"}
function tsj(t){return sjKey(t.sj)}   /* តេស្តគ្មាន sj = គណិតវិទ្យា */
function lsMap(d){
  var LS={},ch=[];Object.keys(d||{}).sort(function(a,b){return a-b}).forEach(function(k){var x=d[k]||{},c=x.c||"";if(c&&ch.indexOf(c)<0)ch.push(c);LS[k]=[x.n||"",0,"",c?ch.indexOf(c)+1:0,c,+k,x.s||[]]});
  return LS;
}
function cur(g){return isMath()?window.CUR&&window.CUR[g]:{LS:lsMap(LSD&&LSD[g]),W:[]}}
function chKey(l){return l[3]?"ជំពូកទី"+kn(l[3])+" "+l[4]:!isMath()?"មេរៀន":l[2]==="ធ"?"ធរណីមាត្រ":"ពីជគណិត"}
function hasLs(){return isMath()||grades().some(function(g){return lsOf(g).length})}
function loadLs(){
  if(lsdP)return lsdP;
  var s=qsj();
  lsdP=qGet("qbls",["sj","==",s]).then(function(sn){var o={};sn.forEach(function(d){var v=d.data();o[v.g]=v.ls||{}});if(s===curSj)LSD=o},
    function(e){console.error("qbls:",e);if(s===curSj){LSD={};qbErr="មិនអាចផ្ទុកបញ្ជីមេរៀនបានទេ · "+qErr(e)}});
  return lsdP;
}
/* ប្ដូរមុខវិជ្ជា → បោះចោលទិន្នន័យមុខវិជ្ជាចាស់ទាំងអស់ */
function sjSync(){
  var s=qsj();if(s===curSj)return;curSj=s;
  Object.keys(qkU).forEach(function(k){try{qkU[k]()}catch(x){}});
  QD={};LEG={};qkP={};qkU={};CNT={};qb={};qbErr="";legP=null;LSD=null;lsdP=null;PTC={};SEL={};
  fL="";fP=-1;mk.tid="";mk.ci=0;mk.ls={};mk.pt={};mk.items=null;mk.title="";curTest=null;watchSubs(null);
}
/* មេរៀន (មុខវិជ្ជាក្រៅគណិត)៖ អាន-កែ-សរសេរ ក្នុង transaction ដើម្បីកុំជាន់គ្រូផ្សេងក្នុងក្រុម */
function lsSave(g,fn){
  var FB=window.FB,s=qsj();if(s==="math")return Promise.reject(new Error("subject"));
  var ref=FB.doc(db,"qbls",s+"_"+g),out;
  return FB.runTransaction(db,function(tx){return tx.get(ref).then(function(d){
    var m=Object.assign({},d.exists()?d.data().ls:{});fn(m);out=m;
    var u={ls:m,u:new Date().toISOString(),ub:who.id};
    if(d.exists())tx.update(ref,u);else tx.set(ref,Object.assign({sj:s,g:g},u));
  })}).then(function(){if(s===curSj){(LSD=LSD||{})[g]=out;PTC={}}},function(e){alert("មិនអាចរក្សាទុកមេរៀនបានទេ · "+qErr(e));throw e});
}
function sylCan(){return canSyl(qsj())}
/* 📋 នាំចូលកម្មវិធីសិក្សា (Admin · ប្រធាន · អនុប្រធាន) */
function lsDlg(){
  if(!sylCan())return;
  var d=$("qzLs");if(!d){d=document.createElement("dialog");d.id="qzLs";d.className="wide";document.body.appendChild(d)}
  d.innerHTML="<div class=dlgb><h2 style='margin:0 0 6px'>📋 នាំចូលកម្មវិធីសិក្សា · "+esc(sjName(qsj()))+"</h2><p class=note>មួយបន្ទាត់៖ <code>ថ្នាក់ | ជំពូក | មេរៀន | ចំណងជើងរង</code><br>"+
    "៣ ផ្នែក = <code>ថ្នាក់ | ជំពូក | មេរៀន</code> · ២ ផ្នែក = <code>ថ្នាក់ | មេរៀន</code> · គ្មានថ្នាក់ = "+(fG?"ថ្នាក់ទី"+kn(fG):"ត្រូវជ្រើសថ្នាក់ជាមុន")+" · ស្ទួននឹងត្រូវរំលង</p>"+
    "<textarea id=lsT rows=12 placeholder='10 | ជំពូកទី១ ឈ្មោះ | មេរៀនទី១ ឈ្មោះ | ចំណងជើងរង'></textarea><p class=note id=lsP></p></div>"+
    "<div class=dlgf><button type=button id=lsX>បោះបង់</button><button type=button class=primary id=lsOK>💾 រក្សាទុក</button></div>";
  function info(){
    var P=sylParse($("lsT").value,fG);
    $("lsP").textContent=$("lsT").value.trim()?"បន្ទាត់ត្រឹមត្រូវ "+kn(P.rows.length)+(P.errs.length?" · ⚠️ "+P.errs.slice(0,5).map(function(e){return"បន្ទាត់ "+kn(e.line)+"៖ "+e.why}).join(" · ")+(P.errs.length>5?" …":""):""):"";
    return P;
  }
  $("lsT").oninput=info;
  $("lsX").onclick=function(){d.close()};
  $("lsOK").onclick=function(){
    var P=info();
    if(P.errs.length){alert("សូមកែបន្ទាត់ដែលខុសជាមុន");return}
    if(!P.rows.length){alert("សូមសរសេរមេរៀនយ៉ាងតិចមួយ");return}
    if(P.rows.length>600){alert("អតិបរមា ៦០០ បន្ទាត់ ក្នុងមួយដង");return}
    var b=$("lsOK");b.disabled=true;
    var by={},sum={lessons:0,subs:0,dup:0};P.rows.forEach(function(r){(by[r.g]=by[r.g]||[]).push(r)});
    Object.keys(by).reduce(function(p,g){return p.then(function(){var res;
      return lsSave(+g,function(m){res=sylMerge(m,by[g]);Object.assign(m,res.ls)}).then(function(){for(var k in sum)sum[k]+=res[k]});
    })},Promise.resolve()).then(function(){d.close();renderQuiz();notify("មេរៀនថ្មី "+kn(sum.lessons)+" · ចំណងជើងរង "+kn(sum.subs)+" · រំលងស្ទួន "+kn(sum.dup))},function(){b.disabled=false;renderQuiz()});
  };
  d.showModal();
}
/* ✏️ ចំណងជើងរង · លុប = ទុកកន្លែងទទេ (q.pt របស់លំហាត់ផ្សេងមិនរំកិល) */
function subRename(){
  var g=fG,ls=fL,i=fP-1,x=LSD&&LSD[g]&&LSD[g][ls];if(!sylCan()||!x||!(x.s||[])[i])return;
  var n=prompt("ចំណងជើងរង (ទុកទទេ = លុប)",x.s[i]);if(n===null)return;n=sylTxt(n).slice(0,150);
  if(!n){
    if(allQ().some(function(q){return q.g===g&&String(q.ls)===String(ls)&&+q.pt===i+1})){alert("ចំណងជើងរងនេះមានលំហាត់ · សូមលុប ឬផ្លាស់លំហាត់ចេញសិន");return}
    if(!confirm("លុប «"+x.s[i]+"»?"))return;
  }
  lsSave(g,function(m){var y=Object.assign({},m[ls]),S=(y.s||[]).slice();S[i]=n;y.s=S;m[ls]=y}).then(function(){if(!n)fP=-1;renderQuiz()},function(){});
}
function lsRename(){
  var g=fG,ls=fL,x=LSD&&LSD[g]&&LSD[g][ls];if(!sylCan()||!x)return;
  var n=prompt("ឈ្មោះមេរៀន (ទុកទទេ = លុបមេរៀន)",x.n);if(n===null)return;n=n.trim().slice(0,150);
  if(!n){
    if(allQ().some(function(q){return q.g===g&&String(q.ls)===String(ls)})){alert("មេរៀននេះមានលំហាត់ · សូមលុប ឬផ្លាស់លំហាត់ចេញសិន");return}
    if(!confirm("លុបមេរៀន «"+x.n+"»?"))return;
  }
  lsSave(g,function(m){if(!n)delete m[ls];else m[ls]=Object.assign({},m[ls]||x,{n:n})}).then(function(){if(!n)fL="";renderQuiz()},function(){});
}

/* ---------- ជំនួយ ---------- */
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function loadJs(src){return new Promise(function(ok,no){var s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
/* ---------- ការអានម្ដង (មិនតាមដានផ្ទាល់)៖ firestore-lite (REST) ----------
   SDK ពេញ បញ្ជូន getDocs តាមខ្សែតាមដានផ្ទាល់ (onSnapshot) តែមួយ → រង់ចាំពីក្រោយការ Sync ធំៗ/long-polling ទោះទិន្នន័យតូច
   lite ហៅ REST ផ្ទាល់ (App/Auth ដដែល) · បរាជ័យ → ប្រើ SDK ពេញវិញស្វ័យប្រវត្តិ */
var liteP=null;
function lite(){
  if(liteP)return liteP;
  liteP=import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore-lite.js").then(function(L){return{L:L,db:L.getFirestore()}})
    .catch(function(e){console.warn("firestore-lite:",e);return null});
  return liteP;
}
/* qGet("tests",["o","==",id]) · dGet("tkeys",id) → snapshot (API ដូចគ្នា៖ forEach · id · data() · exists() · size) */
function qGet(col,w,o){   /* o = {ob:["cr","desc"],lim:n} → តម្រៀប + កំណត់ចំនួន (សន្សំការអាន) */
  var full=function(){var F=window.FB,c=F.collection(window.db,col),a=[];if(w)a.push(F.where(w[0],w[1],w[2]));if(o&&o.ob&&F.orderBy)a.push(F.orderBy(o.ob[0],o.ob[1]));if(o&&o.lim&&F.limit)a.push(F.limit(o.lim));return F.getDocs(a.length?F.query.apply(null,[c].concat(a)):c)};
  return lite().then(function(x){if(!x)return full();var L=x.L,c=L.collection(x.db,col),a=[];
    if(w)a.push(L.where(w[0],w[1],w[2]));if(o&&o.ob)a.push(L.orderBy(o.ob[0],o.ob[1]));if(o&&o.lim)a.push(L.limit(o.lim));
    return L.getDocs(a.length?L.query.apply(null,[c].concat(a)):c).catch(function(e){console.warn("lite→full:",col,e&&e.code);return full()})});
}
function dGet(col,id){
  var full=function(){return window.FB.getDoc(window.FB.doc(window.db,col,id))};
  return lite().then(function(x){if(!x)return full();return x.L.getDoc(x.L.doc(x.db,col,id)).catch(function(e){console.warn("lite→full:",col,e&&e.code);return full()})});
}
var kxP=null;
function katexReady(){
  if(kxP)return kxP;
  var l=document.createElement("link");l.rel="stylesheet";l.href=KX+"katex.min.css";document.head.appendChild(l);
  kxP=loadJs(KX+"katex.min.js").then(function(){return loadJs(KX+"contrib/auto-render.min.js")});
  return kxP;
}
function math(el){if(!el)return;katexReady().then(function(){try{renderMathInElement(el,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false},{left:"\\(",right:"\\)",display:false}],throwOnError:false,macros:KXM})}catch(x){}})}
/* ចុះបន្ទាត់ក្នុងរូបមន្ត ($…$ · $$…$$) → \\ (LaTeX) · ក្រៅរូបមន្ត → <br> (កុំឱ្យ cases/matrix បែក) */
function mathNL(s){return String(s||"").replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g,function(m){return m.replace(/\s*\\\\\s*\n\s*/g,"\\\\ ").replace(/\s*\n\s*/g,"\\\\ ")})}
function tx(s){return esc(mathNL(s)).replace(/\n/g,"<br>")}
function grades(){return[7,8,9,10,11,12]}
function lsName(g,n){var C=cur(g),l=C&&C.LS[n];if(!l)return"";return l[3]?"ជំពូកទី"+kn(l[3])+" · មេរៀនទី"+kn(l[5])+" "+l[0]:"មេរៀនទី"+kn(+n)+" "+l[0]}
function lsOpts(g,sel,all){
  var C=cur(g);if(!C||!Object.keys(C.LS).length)return"<option value=''>— មិនទាន់មានមេរៀន —</option>";
  return(all?"<option value=''>— មេរៀនទាំងអស់ —</option>":"")+Object.keys(C.LS).sort(function(a,b){return a-b}).map(function(n){return"<option value='"+n+"'"+(String(n)===String(sel)?" selected":"")+">"+esc(lsName(g,n))+"</option>"}).join("");
}
function allQ(){var a=[];Object.keys(qb).forEach(function(t){(qb[t]||[]).forEach(function(q){a.push(Object.assign({by:t},q))})});return a}
function normNum(v){return String(v==null?"":v).trim().replace(/[០-៩]/g,function(c){return"០១២៣៤៥៦៧៨៩".indexOf(c)}).replace(/\s+/g,"").replace(",",".")}
function correct(q,ans){
  if(ans==null||ans==="")return false;
  if(q.t==="mc")return+ans===+q.a;
  var x=normNum(ans),y=normNum(q.a);if(x===y)return true;
  var fx=parseFloat(x),fy=parseFloat(y);return isFinite(fx)&&isFinite(fy)&&Math.abs(fx-fy)<1e-6&&/^[-+]?[\d.]+(e[-+]?\d+)?$/i.test(x);
}
function testLink(id){return location.origin+location.pathname.replace(/[^\/]*$/,"")+"test.html?t="+encodeURIComponent(id)}

/* ---------- ផ្ទុក/រក្សាទុកធនាគារលំហាត់ ---------- */
/* ធនាគារលំហាត់៖ តាមដានផ្ទាល់ (onSnapshot) តែថ្នាក់ដែលកំពុងប្រើ · qb = {ID គ្រូ:[លំហាត់]} (គណនាពីឯកសារ qbq/ + ទម្រង់ចាស់ដែលមិនទាន់ផ្ទេរ) */
var QD={},LEG={},qkP={},qkU={},CNT={},qbErr="",legP=null,legReg=null,GR=[7,8,9,10,11,12];   /* qkP["ថ្នាក់|មេរៀន"] = ការតាមដាន · CNT[ថ្នាក់] = ចំនួនលំហាត់តាមមេរៀន (ពី Server) */
function qid(o,id){return o+"_"+id}
function toQ(v){var q={id:v.id,g:+v.g,ls:v.ls,lv:+v.lv||1,t:v.t,q:v.q||"",a:v.a};if(+v.pt)q.pt=+v.pt;if(v.ch)q.ch=v.ch;if(v.bl)q.bl=v.bl;if(v.fg)q.fg=v.fg;if(v.sl)q.sl=v.sl;if(v.ub)q.ub=v.ub;if(v.u)q.u=v.u;if(v.im)q.im=true;return q}
/* រូបភាពលំហាត់៖ qimg/{ID គ្រូ}_{id} = {o, d:dataURL} (ទាញតែពេលបង្ហាញ · ចងចាំក្នុង QIM) */
var QIM={};
function qimg(k){
  if(QIM[k])return QIM[k];
  QIM[k]=dGet(iCol(),k).then(function(d){return d.exists()?d.data().d:""},function(){delete QIM[k];return""});
  return QIM[k];
}
function figHtml(q,k){return(q.fg&&window.FIG?FIG.svg(q.fg):"")+(q.im?"<div class=qz-im data-qim='"+esc(k)+"'><span class=note>🖼️ កំពុងផ្ទុករូប…</span></div>":"")}
function loadImgs(el){[].forEach.call(el.querySelectorAll("[data-qim]"),function(b){qimg(b.dataset.qim).then(function(u){b.innerHTML=u?"<img src='"+safeSrc(u)+"' alt=''>":"<span class=note>⚠️ រកមិនឃើញរូប</span>"})})}
/* រូបភាព → JPEG (ទទឹងអតិបរមា ៩០០px · ≤ ~២៥០KB) */
function shrinkImg(f,cb){
  var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){
    var w=Math.min(900,im.width),h=Math.round(im.height*w/im.width),c=document.createElement("canvas");c.width=w;c.height=h;
    var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);
    var q=.85,u=c.toDataURL("image/jpeg",q);while(u.length>250000&&q>.35){q-=.1;u=c.toDataURL("image/jpeg",q)}cb(u);
  };im.onerror=function(){alert("ឯកសារនេះមិនមែនជារូបភាពទេ")};im.src=r.result};r.readAsDataURL(f);
}
function rebuild(){
  var o={};
  Object.keys(QD).forEach(function(k){var x=QD[k];(o[x.o]=o[x.o]||[]).push(x.q)});
  Object.keys(LEG).forEach(function(t){var have={};(o[t]||[]).forEach(function(q){have[q.id]=1});(LEG[t]||[]).forEach(function(q){if(!have[q.id])(o[t]=o[t]||[]).push(q)})});
  qb=o;
}
function qbFresh(){if(!$("p17").hidden&&(QV==="bank"||QV==="make")&&!document.querySelector("dialog[open]")){var y=window.scrollY;keepFocus(QV==="bank"?renderBank:renderMake);window.scrollTo(0,y)}}
function qErr(e){return e&&e.code==="permission-denied"?"គ្មានសិទ្ធិ (សូម Admin Publish firestore.rules កំណែថ្មី · មាន qbq)":e&&e.code==="resource-exhausted"&&!/too large|exceeds/i.test(String(e.message||""))?"ពេញកម្រិតអានទិន្នន័យប្រចាំថ្ងៃរបស់ Firebase (Quota exceeded) — សូមរង់ចាំម៉ោង ៣:០០ រសៀល ដើម្បី Reset ឬព្យាយាមម្ដងទៀត":e&&/resource-exhausted|too large|exceeds/i.test(String(e.code||"")+String(e.message||""))?"ទិន្នន័យធំពេក":"សូមពិនិត្យអ៊ីនធឺណិត"}
/* ទម្រង់ចាស់ qb/{ID}៖ ផ្ទុកម្ដង · ម្ចាស់ ឬ Admin ផ្ទេរទៅ qbq/ (batch ម្ដង ៤០០) រួចសម្គាល់ mig:true
   cfg/qbdone = {v:true} → គ្រប់ qb/ បានផ្ទេររួច · លែងទាញ qb/ (ឯកសារធំ) ទៀត · qb/ នៅដដែលជាការបម្រុងទុក (មិនលុប)
   បើចង់ឱ្យប្រព័ន្ធពិនិត្យ qb/ ម្ដងទៀត៖ លុប cfg/qbdone ក្នុង Firebase Console */
function legDone(){try{return localStorage.getItem("qbLegDone")==="1"}catch(x){return false}}
/* Admin ចុចម្ដង៖ qb/ គ្រប់ឯកសារ mig:true ឬទទេ → បង្កើត cfg/qbdone · បើនៅមានលំហាត់ចាស់មិនទាន់ផ្ទេរ → មិនបង្កើត */
function qbDoneNow(){
  if(!isAdm())return;
  qGet("qb").then(function(sn){
    var left=0;sn.forEach(function(d){var v=d.data();if(v.mig)return;var a=[];try{a=JSON.parse(v.j)||[]}catch(x){}if(a.length)left++});
    if(left){alert("នៅមានលំហាត់ចាស់ "+left+" គណនីមិនទាន់ផ្ទេរ · សូមឱ្យគ្រូនោះបើកធនាគារលំហាត់ មុននឹងបញ្ចប់");return}
    return FB.setDoc(FB.doc(db,"cfg","qbdone"),{v:true,at:new Date().toISOString()}).then(function(){try{localStorage.setItem("qbLegDone","1")}catch(x){}notify("✅ បានបង្កើត cfg/qbdone");renderQuiz()});
  }).catch(function(e){alert("មិនអាចបញ្ចប់បានទេ · "+qErr(e))});
}
function loadLegacy(){
  if(!isMath())return Promise.resolve();   /* ទម្រង់ចាស់ qb/ មានតែគណិតវិទ្យា */
  if(legP)return legP;
  if(window.unsubs&&legReg!==window.unsubs){legReg=window.unsubs;unsubs.push(function(){legP=null;LEG={}})}   /* ចាកចេញ → លុបចោល */
  try{if(localStorage.getItem("qbLegDone")==="1"){legP=Promise.resolve();legP.ok=1;return legP}}catch(x){}   /* ធ្លាប់ឃើញ cfg/qbdone → គ្មានការអានទៀត */
  legP=dGet("cfg","qbdone").then(function(f){return{f:f}},function(e){console.warn("qbdone:",e&&e.code);return{err:1}}).then(function(r){
    if(r.err)return;   /* អានមិនបាន (កូតាពេញ/អុហ្វឡាញ) → កុំស្កេន qb/ (ទាំង collection) · 🔄 ដើម្បីសាកម្ដងទៀត */
    var f=r.f;
    if(f&&f.exists()&&f.data().v){try{localStorage.setItem("qbLegDone","1")}catch(x){}return}
    return qGet("qb").then(function(sn){
      var todo=[],left=0;
      sn.forEach(function(d){var v=d.data();if(v.mig)return;var arr=[];try{arr=JSON.parse(v.j)||[]}catch(x){}var o=v.o||d.id;if(!arr.length)return;left++;LEG[o]=arr;if(isAdm()||who.id===o)todo.push([o,arr])});
      rebuild();if(left)qbFresh();   /* មានលំហាត់ចាស់មិនទាន់ផ្ទេរ → បង្ហាញបន្ថែម */
      /* ផ្ទេរនៅពីក្រោយ (មិនបាច់រង់ចាំ) · Admin ផ្ទេរគ្រប់គ្នាជោគជ័យ → កត់ cfg/qbdone */
      todo.reduce(function(pr,x){return pr.then(function(ok){return migrate(x[0],x[1]).then(function(r){return ok&&r})})},Promise.resolve(true))
        .then(function(ok){if(ok&&isAdm()&&todo.length===left)return FB.setDoc(FB.doc(db,"cfg","qbdone"),{v:true,at:new Date().toISOString()}).then(function(){try{localStorage.setItem("qbLegDone","1")}catch(x){}})})
        .catch(function(e){console.warn("qbdone:",e)});
    });
  }).catch(function(e){console.error("qb legacy:",e)});
  var me=legP;legP.then(function(){me.ok=1});
  return legP;
}
function migrate(o,arr){
  if(!isMath())return Promise.resolve(false);
  var ch=[];for(var i=0;i<arr.length;i+=400)ch.push(arr.slice(i,i+400));
  return ch.reduce(function(pr,part){return pr.then(function(){var b=FB.writeBatch(db);part.forEach(function(q){if(q&&q.id)b.set(FB.doc(db,"qbq",qid(o,q.id)),qDoc(o,q))});return b.commit()})},Promise.resolve())
    .then(function(){return FB.updateDoc(FB.doc(db,"qb",o),{mig:true})})
    .then(function(){delete LEG[o];rebuild();notify("បានផ្ទេរលំហាត់ "+arr.length+" ទៅទម្រង់ថ្មី");return true},function(e){console.error("qb migrate:",o,e);return false});
}
/* ទាញតែលំហាត់នៃ «ថ្នាក់ + មេរៀន» ដែលកំពុងប្រើ (onSnapshot · ចងចាំរហូតដល់ចាកចេញ) */
function kOf(g,ls){return g+"|"+ls}
function qArgs(g,ls){return[FB.collection(db,qCol())].concat(isMath()?[]:[FB.where("sj","==",qsj())],[FB.where("g","==",g),FB.where("ls","==",ls)])}
function ensureK(ks){
  if(!window.FB||!window.db||!who)return new Promise(function(r){setTimeout(r,500)});
  loadLegacy();   /* មិនរង់ចាំ */
  return Promise.all(ks.map(function(key){
    if(qkP[key])return qkP[key];
    var q=key.split("|"),g=+q[0],ls=+q[1],done=null,first=true;
    qkP[key]=new Promise(function(r){done=r});
    var un=FB.onSnapshot(FB.query.apply(null,qArgs(g,ls)),function(sn){
      Object.keys(QD).forEach(function(k){var x=QD[k].q;if(x.g===g&&+x.ls===ls)delete QD[k]});
      sn.forEach(function(d){var v=d.data();QD[d.id]={o:v.o,q:toQ(v)}});
      rebuild();qbErr="";if(CNT[g]&&CNT[g].v){CNT[g].v[ls]=sn.size;if(CNT[g].ok&&!sn.metadata.fromCache)try{var ot=0;try{ot=(JSON.parse(localStorage.getItem(cntKey(g))||"null")||{}).t||0}catch(e){}var cj=JSON.stringify({t:ot||Date.now(),v:CNT[g].v});   /* t ដើម (កុំបន្ថយ TTL ឱ្យមេរៀនផ្សេង) */if(window.LSG)LSG.set(localStorage,cntKey(g),cj);else localStorage.setItem(cntKey(g),cj)}catch(e){}}
      if(first){first=false;if(qkP[key])qkP[key].ok=1;done()}else qbFresh();
    },function(e){console.error("qbq:",key,e);qbErr="មិនអាចផ្ទុកធនាគារលំហាត់បានទេ · "+qErr(e);delete qkP[key];done();qbFresh()});
    qkU[key]=un;
    /* ពេលចាកចេញ ឬចាប់ផ្ដើមសមកាលកម្មឡើងវិញ៖ បិទការតាមដាន ហើយកុំឱ្យជាប់ «កំពុងផ្ទុក…» */
    if(window.unsubs)unsubs.push(function(){un();delete qkP[key];delete qkU[key];legP=null;CNT={};if(first){first=false;done();setTimeout(function(){if(!$("p17").hidden)renderQuiz()},0)}});
    return qkP[key];
  }));
}
/* ទម្រង់ចាស់ (qb/ · ឯកសារធំ) ទាញនៅពីក្រោយ · គ្មានផ្ទាំងណារង់ចាំវាទេ (មកដល់ → qbFresh) */
function ready(ks){return ks.every(function(k){return qkP[k]&&qkP[k].ok})}
function lsOf(g){var C=cur(g);return C?Object.keys(C.LS).sort(function(a,b){return a-b}):[]}
/* ចំនួនលំហាត់តាមមេរៀន៖ Firestore count() (១ ការអាន ក្នុង ១០០០ លំហាត់) · មិនទាញខ្លឹមសារ */
var CNT_TTL=20*60*1000;
function cntKey(g){return"qbCnt_"+(isMath()?"":qsj()+"_")+g}
function cntCache(g){try{var j=JSON.parse(localStorage.getItem(cntKey(g))||"null");if(j&&j.v&&Date.now()-j.t<CNT_TTL&&Date.now()>=j.t)return j.v}catch(e){}return null}
function loadCnt(g){
  if(CNT[g])return CNT[g].p;
  var o={v:{}};CNT[g]=o;
  var c=cntCache(g);
  if(c){o.v=c;o.ok=1;o.p=Promise.resolve();return o.p}   /* ចំនួនថ្មីៗ (≤ ២០ នាទី) ពី localStorage → មិនហៅ Firestore */
  if(!FB.getCountFromServer){o.p=Promise.resolve();return o.p}
  var ls=lsOf(g),bad=0,err=null,key=cntKey(g),sj=curSj;
  o.p=Promise.all(ls.map(function(n){
    return FB.getCountFromServer(FB.query.apply(null,qArgs(g,+n))).then(function(r){o.v[n]=r.data().count},function(e){bad++;err=err||e;console.warn("count:",g,n,e)});
  })).then(function(){
    if(sj!==curSj)return;
    if(ls.length&&bad===ls.length){   /* ទាំងអស់បរាជ័យ → កុំចាត់ទុកថារួច · បង្ហាញកំហុស · 🔄 ដើម្បីសាកម្ដងទៀត */
      o.fail=1;qbErr="មិនអាចរាប់លំហាត់បានទេ · "+qErr(err);qbFresh();return;
    }
    o.ok=1;
    if(!bad){try{var j=JSON.stringify({t:Date.now(),v:o.v});if(window.LSG)LSG.set(localStorage,key,j);else localStorage.setItem(key,j)}catch(e){}}
    qbFresh();
  });
  return o.p;
}
/* ចំនួនលំហាត់នៃមេរៀន៖ បើទាញរួច → រាប់ពិត · បើមិនទាន់ → ពី count() + ទម្រង់ចាស់ដែលមិនទាន់ផ្ទេរ */
function nLs(g,n){
  if(qkP[kOf(g,n)]&&qkP[kOf(g,n)].ok)return allQ().filter(function(q){return q.g===g&&+q.ls===+n}).length;
  var c=CNT[g]&&CNT[g].v[n],l=0;Object.keys(LEG).forEach(function(t){(LEG[t]||[]).forEach(function(q){if(+q.g===g&&+q.ls===+n)l++})});
  return c==null?(l||null):c+l;
}
function cntChanged(g){try{localStorage.removeItem(cntKey(g))}catch(e){}if(CNT[g]&&!CNT[g].ok&&!CNT[g].fail)return;delete CNT[g]}
function needG(){
  if(QV==="bank")return fG&&fL?[kOf(fG,fL)]:[];
  if(QV==="make"){var c=myClasses(mkTid())[mk.ci||0],g=c?XC.gc(c):0;return g?Object.keys(mk.ls).filter(function(k){return mk.ls[k]}).map(function(k){return kOf(g,k)}):[]}
  return[];
}
/* ---------- ចំណុចនៃមេរៀន (ពីកម្មវិធីសិក្សាលម្អិត CUR[g].W · «1. ឫសការ៉េ» → [1,"ឫសការ៉េ"]) · q.pt = លេខចំណុច (0/គ្មាន = មិនទាន់កំណត់) ---------- */
var PTC={};
function ptsOf(g,ls){
  var k=g+"|"+ls;if(PTC[k])return PTC[k];
  var C=cur(g),o=[],seen={};if(!C)return o;
  if(!isMath()){((C.LS[ls]||[])[6]||[]).forEach(function(t,i){if(t)o.push([i+1,t])});return PTC[k]=o}   /* ចំណងជើងរងពី qbls */
  (C.W||[]).forEach(function(w){(w.x||[]).forEach(function(s){if(s.t!=="L"||+s.n!==+ls)return;
    (s.s||[]).forEach(function(t){var m=/^\s*(\d+)\s*[.)]\s*(.+)$/.exec(t);if(m&&!seen[m[1]]){seen[m[1]]=1;o.push([+m[1],m[2].trim()])}})})});
  o.sort(function(a,b){return a[0]-b[0]});return PTC[k]=o;
}
function ptName(g,ls,p){var a=ptsOf(g,ls).filter(function(x){return x[0]===+p})[0];return a?kn(a[0])+". "+a[1]:""}
function ptOpts(g,ls,sel){return"<option value=0>— មិនកំណត់ (ទាំងមេរៀន) —</option>"+ptsOf(g,ls).map(function(x){return"<option value="+x[0]+(+sel===x[0]?" selected":"")+">"+kn(x[0])+". "+esc(x[1])+"</option>"}).join("")}
/* បង្កើតតេស្ត៖ mk.pt[មេរៀន] = {លេខចំណុច:true} · មិនធីកចំណុចណា = យកទាំងមេរៀន · 0 = លំហាត់មិនទាន់កំណត់ចំណុច */
function ptSel(ls){var o=mk.pt&&mk.pt[ls];return o&&Object.keys(o).some(function(k){return o[k]})?o:null}
function inMk(q){if(!mk.ls[q.ls])return false;var s=ptSel(q.ls);return!s||!!s[+q.pt||0]}
function qDoc(o,q){var d={o:o,id:q.id,g:+q.g,ls:q.ls,lv:+q.lv||1,t:q.t,q:q.q||"",a:q.a,u:new Date().toISOString()};if(+q.pt)d.pt=+q.pt;if(q.ch)d.ch=q.ch;if(q.bl)d.bl=q.bl;if(q.fg)d.fg=q.fg;if(q.sl)d.sl=String(q.sl).slice(0,8000);if(q.im)d.im=true;if(who&&who.id)d.ub=who.id;if(!isMath())d.sj=qsj();return d}   /* o = អ្នកបញ្ចូលដើម (មិនប្ដូរ) · ub/u = អ្នកកែចុងក្រោយ/ពេល */
function saveQ(o,q){var old=QD[qid(o,q.id)];if(old)cntChanged(old.q.g);cntChanged(+q.g);return FB.setDoc(FB.doc(db,qCol(),qid(o,q.id)),qDoc(o,q)).catch(function(e){alert("មិនអាចរក្សាទុកលំហាត់បានទេ · "+qErr(e));throw e})}
function saveMany(o,list){
  list.forEach(function(q){cntChanged(+q.g)});
  var ch=[];for(var i=0;i<list.length;i+=400)ch.push(list.slice(i,i+400));
  return ch.reduce(function(pr,part){return pr.then(function(){var b=FB.writeBatch(db);part.forEach(function(q){b.set(FB.doc(db,qCol(),qid(o,q.id)),qDoc(o,q))});return b.commit()})},Promise.resolve())
    .catch(function(e){alert("មិនអាចរក្សាទុកលំហាត់បានទេ · "+qErr(e));throw e});
}
function delQ(o,id){
  var k=qid(o,id);
  var leg=!!(LEG[o]&&LEG[o].some(function(q){return q.id===id}));
  /* លុបជានិច្ច (លំហាត់ដែលទើបផ្ទេរ អាចមិនទាន់មកដល់ QD) · លំហាត់ទម្រង់ចាស់ដែលមិនទាន់ផ្ទេរ → មិនទាន់មានក្នុង qbq (កំហុសគ្មានសិទ្ធិ = ធម្មតា) */
  if(QD[k]&&QD[k].q.im)FB.deleteDoc(FB.doc(db,iCol(),k)).catch(function(){});
  if(QD[k])cntChanged(QD[k].q.g);
  return FB.deleteDoc(FB.doc(db,qCol(),k)).catch(function(e){if(!leg){alert("មិនអាចលុបបានទេ · "+qErr(e));throw e}}).then(function(){
    delete QD[k];if(leg)LEG[o]=LEG[o].filter(function(q){return q.id!==id});rebuild();
  });
}

/* ជ្រើសច្រើន (☑️)៖ SEL = {"by|id":1} · កំណត់ឡើងវិញពេលប្ដូរថ្នាក់/មេរៀន · BK = លំហាត់របស់ខ្ញុំក្នុងតម្រងបច្ចុប្បន្ន */
var SEL={},SELK="",BK=[];
function selKeys(){return Object.keys(SEL).filter(function(k){return SEL[k]})}
function selQ(){return selKeys().map(function(k){var p=k.split("|"),q=(qb[p[0]]||[]).filter(function(x){return x.id===p[1]})[0];return q?{o:p[0],q:q}:null}).filter(Boolean)}
function selUpd(){var n=selKeys().length,b=$("qzBody");
  [].forEach.call(b.querySelectorAll("[data-qs]"),function(c){c.checked=!!SEL[c.dataset.qs];c.closest(".qz-q").classList.toggle("sel",c.checked)});
  var e=$("qsN");if(e)e.textContent=kn(n);var a=$("qsAll");if(a){a.checked=n>0&&n===BK.length;a.indeterminate=n>0&&n<BK.length}
  [].forEach.call(b.querySelectorAll(".qz-selb [data-qa=sdel],.qz-selb select"),function(x){x.disabled=!n})}
function delMany(L){
  var FB=window.FB,inQ=L.filter(function(x){return QD[qid(x.o,x.q.id)]}),leg=L.filter(function(x){return!QD[qid(x.o,x.q.id)]}),ch=[];
  for(var i=0;i<inQ.length;i+=400)ch.push(inQ.slice(i,i+400));
  return ch.reduce(function(pr,part){return pr.then(function(){var b=FB.writeBatch(db);part.forEach(function(x){b.delete(FB.doc(db,qCol(),qid(x.o,x.q.id)))});return b.commit()})},Promise.resolve())
    .then(function(){inQ.forEach(function(x){var k=qid(x.o,x.q.id);cntChanged(+x.q.g);if(QD[k]&&QD[k].q.im)FB.deleteDoc(FB.doc(db,iCol(),k)).catch(function(){});delete QD[k]});rebuild();
      return leg.reduce(function(pr,x){return pr.then(function(){return delQ(x.o,x.q.id).catch(function(){})})},Promise.resolve())})
    .catch(function(e){alert("មិនអាចលុបបានទេ · "+qErr(e));throw e});
}
function editMany(L,fn){var by={};L.forEach(function(x){var nq=Object.assign({},x.q);fn(nq);delete nq.by;(by[x.o]=by[x.o]||[]).push(nq)});
  return Object.keys(by).reduce(function(pr,o){return pr.then(function(){return saveMany(o,by[o])})},Promise.resolve())}

/* ===================== 📚 ធនាគារលំហាត់ ===================== */
/* សន្ទស្សន៍៖ ថ្នាក់ → មេរៀន + ចំនួនលំហាត់ (ចុចដើម្បីបើក) */
function bankIdx(){
  if(!fG)return"<div class=qz-gidx>"+grades().map(function(g){return"<button type=button data-qa=g data-g="+g+">ថ្នាក់ទី"+kn(g)+"</button>"}).join("")+"</div><p class=note>ជ្រើសថ្នាក់ ដើម្បីមើលមេរៀន និងចំនួនលំហាត់។</p>";
  var C=cur(fG);if(!C)return"<p class=note>ថ្នាក់នេះមិនទាន់មានកម្មវិធីសិក្សា។</p>";
  if(!isMath()&&!lsOf(fG).length)return"<p class=note>📭 "+esc(sjName(qsj()))+" · ថ្នាក់ទី"+kn(fG)+" មិនទាន់មានមេរៀន និងលំហាត់ទេ។ "+(sylCan()?"ចុច «📋 នាំចូលកម្មវិធីសិក្សា» ដើម្បីចាប់ផ្ដើម។":"សូមប្រធាន ឬអនុប្រធានក្រុមបញ្ចូលកម្មវិធីសិក្សាជាមុន។")+"</p>";
  if(!CNT[fG])loadCnt(fG);
  var wait=CNT[fG]&&!CNT[fG].ok&&!CNT[fG].fail,fail=CNT[fG]&&CNT[fG].fail,grp={},order=[],tot=0;
  lsOf(fG).forEach(function(n){var l=C.LS[n],k=chKey(l);if(!grp[k]){grp[k]=[];order.push(k)}grp[k].push(n)});
  var h="<div class=qz-idx>"+order.map(function(k){return"<div class=qz-ich><b>"+esc(k)+"</b>"+grp[k].map(function(n){
    var c=nLs(fG,n);if(c)tot+=c;
    return"<button type=button data-qa=ls data-ls="+n+(c?"":" class=z")+"><span>"+esc(lsName(fG,n).replace(/^ជំពូកទី\S+ · /,""))+"</span><em>"+(c==null?(wait?"…":"?"):kn(c))+"</em></button>"}).join("")+"</div>"}).join("")+"</div>";
  return"<p class=note style='margin:0 0 10px'>ថ្នាក់ទី"+kn(fG)+" · "+(wait?"កំពុងរាប់…":fail?"មិនអាចរាប់បាន":"សរុប <b>"+kn(tot)+"</b> លំហាត់")+" · ចុចលើមេរៀន ដើម្បីមើល ឬកែលំហាត់</p>"+h;
}
/* 🧱 បញ្ចូល HTML ក្នុង #qzBody តែពេលខ្លឹមសារប្ដូរពិតប្រាកដ → refreshView (Cloud sync) មិនគូរ select/input ឡើងវិញ (បើមិនដូច្នេះ ៖ select ដែលកំពុងបើកបិទ · ជម្រើសលោតត្រឡប់ · អត្ថបទដែលកំពុងវាយបាត់) */
function setBody(h){var b=$("qzBody"),k=QV+"|"+h;if(b.__h===k&&b.__f&&b.firstChild===b.__f)return false;b.__h=k;b.innerHTML=h;b.__f=b.firstChild;return true}   /* firstChild ត្រូវនៅដដែល → DOM មិនត្រូវបានជំនួសដោយកូដផ្សេង (placeholder, EXAM…) */
function renderBank(){
  if(!ready(needG())&&!qbErr)return renderQuiz();   /* ថ្នាក់ថ្មីដែលមិនទាន់ទាញ */
  var list=allQ().filter(function(q){return(!fG||q.g===fG)&&(!fL||String(q.ls)===String(fL))&&(!fV||q.lv===fV)&&(!mine||q.by===who.id)});
  var pts=fG&&fL?ptsOf(fG,fL):[],pc={};list.forEach(function(q){var k=+q.pt||0;pc[k]=(pc[k]||0)+1});
  if(fP>=0)list=list.filter(function(q){return(+q.pt||0)===fP});
  var h="<div class=bar>"+
    "<label>ថ្នាក់៖</label><select id=qfG><option value=0>ទាំងអស់</option>"+grades().map(function(g){return"<option value="+g+(g===fG?" selected":"")+">ថ្នាក់ទី"+kn(g)+"</option>"}).join("")+"</select>"+
    (fG?"<label>មេរៀន៖</label><select id=qfL style='max-width:320px'>"+lsOpts(fG,fL,true)+"</select>":"")+
    "<label>កម្រិត៖</label><select id=qfV><option value=0>ទាំងអស់</option>"+[1,2,3].map(function(v){return"<option value="+v+(v===fV?" selected":"")+">"+LV[v]+"</option>"}).join("")+"</select>"+
    (pts.length?"<label>ចំណុច៖</label><select id=qfP style='max-width:280px'><option value=-1>ទាំងអស់</option>"+pts.map(function(x){return"<option value="+x[0]+(fP===x[0]?" selected":"")+">"+kn(x[0])+". "+esc(x[1])+" ("+kn(pc[x[0]]||0)+")</option>"}).join("")+"<option value=0"+(fP===0?" selected":"")+">⚠️ មិនទាន់កំណត់ចំណុច ("+kn(pc[0]||0)+")</option></select>":"")+
    "<label style='display:flex;gap:6px;align-items:center'><input type=checkbox id=qfM "+(mine?"checked":"")+" style='width:auto;margin:0'> តែរបស់ខ្ញុំ</label>"+
    (sylCan()?"<button type=button data-qa=lsadd>📋 នាំចូលកម្មវិធីសិក្សា</button>"+(fG&&fL?"<button type=button data-qa=lsren>✏️ ឈ្មោះមេរៀន</button>"+(fP>0?"<button type=button data-qa=subren>✏️ ចំណងជើងរង</button>":""):""):"")+
    "<button type=button class=primary data-qa=new>＋ បន្ថែមលំហាត់</button><button type=button data-qa=tex>📥 នាំចូលពី LaTeX (.tex)</button>"+(isAdm()&&isMath()&&!legDone()?"<button type=button data-qa=qbdone title='ពិនិត្យថា qb/ ចាស់ផ្ទេររួច រួចបង្កើត cfg/qbdone (បញ្ឈប់ការស្កេន qb/ គ្រប់ Session)'>✔ បញ្ចប់ការផ្ទេរលំហាត់ចាស់</button>":"")+"</div>"+
    (qbErr?"<p class=cxwarn>⚠️ "+esc(qbErr)+" <button type=button data-qa=reload>🔄 ផ្ទុកម្ដងទៀត</button></p>":"");
  /* មិនទាន់ជ្រើសមេរៀន → បង្ហាញតែចំនួនលំហាត់តាមមេរៀន (មិនទាញខ្លឹមសារ ដើម្បីសន្សំការអាន) */
  if(!fG||!fL){setBody(h+bankIdx());return}
  h+="<p class=note style='margin:0 0 10px'><button type=button class=qz-back data-qa=ls data-ls=''>‹ មេរៀនទាំងអស់</button> សរុប <b>"+kn(list.length)+"</b> លំហាត់ ក្នុងមេរៀននេះ"+(fV||mine?" (តាមតម្រង)":"")+" · សរសេររូបមន្តជា LaTeX ក្នុង <code>$…$</code> ឧ. <code>$\\frac{a}{b}$</code>, <code>$x^2+\\sqrt{3}$</code></p>";
  var nUn=allQ().filter(function(q){return q.g===fG&&String(q.ls)===String(fL)&&!(+q.pt)&&(q.by===who.id||isAdm())}).length;
  if(pts.length&&nUn)h+="<div class=qz-autob>⚠️ មានលំហាត់ <b>"+kn(nUn)+"</b> មិនទាន់កំណត់ចំណុច <button type=button class=primary data-qa=auto>🤖 កំណត់ចំណុចស្វ័យប្រវត្តិ</button><small>ប្រព័ន្ធណែនាំតាមខ្លឹមសារ · អ្នកពិនិត្យ/កែ មុនរក្សាទុក</small></div>";
  if(SELK!==fG+"|"+fL){SEL={};SELK=fG+"|"+fL}
  BK=list.filter(function(q){return q.by===who.id||isAdm()}).map(function(q){return q.by+"|"+q.id});
  var ok={};BK.forEach(function(k){ok[k]=1});Object.keys(SEL).forEach(function(k){if(!ok[k])delete SEL[k]});
  if(BK.length)h+="<div class=qz-selb><label><input type=checkbox id=qsAll> ជ្រើសទាំងអស់ ("+kn(BK.length)+")</label><span>បានជ្រើស <b id=qsN>0</b></span>"+
    "<button type=button class=danger data-qa=sdel>🗑️ លុបដែលបានជ្រើស</button>"+
    "<select id=qsLv><option value=''>🎚️ ប្ដូរកម្រិត…</option>"+[1,2,3].map(function(v){return"<option value="+v+">"+LV[v]+"</option>"}).join("")+"</select>"+
    "<select id=qsLs style='max-width:260px'><option value=''>📦 ផ្លាស់ទៅមេរៀន…</option>"+lsOpts(fG,"")+"</select>"+
    (pts.length?"<select id=qsPt style='max-width:240px'><option value=''>📍 កំណត់ចំណុច…</option>"+ptOpts(fG,fL,-1)+"</select>":"")+"</div>";
  var more=list.length-qbShow;if(more>0)list=list.slice(0,qbShow);
  h+=list.length?"<div class=qz-list>"+list.map(function(q){
    var own=q.by===who.id||isAdm();
    var sk=q.by+"|"+q.id;
    return"<div class='qz-q"+(SEL[sk]?" sel":"")+"'><div class=qz-qh>"+(own?"<input type=checkbox class=qz-sel data-qs='"+sk+"'"+(SEL[sk]?" checked":"")+" title='ជ្រើស'>":"")+"<span class='qz-lv l"+q.lv+"'>"+LV[q.lv]+"</span>"+(q.bl?"<span class=qz-bl>"+esc(q.bl)+"</span>":"")+"<span class=qz-ls>ថ្នាក់ទី"+kn(q.g)+" · "+esc(lsName(q.g,q.ls))+"</span>"+(pts.length?(true?"<select class=qz-pt data-qp='"+q.by+"|"+q.id+"' title='ចំណុចនៃមេរៀន'>"+ptOpts(q.g,q.ls,q.pt).replace("— មិនកំណត់ (ទាំងមេរៀន) —","⚠️ ជ្រើសចំណុច…")+"</select>":(q.pt?"<span class=qz-bl>"+esc(ptName(q.g,q.ls,q.pt))+"</span>":"")):"")+"<span class=qz-by>"+audit(q)+"</span>"+
      "<button type=button data-qe='"+q.by+"|"+q.id+"' title='កែសម្រួល (គ្រូគ្រប់រូប)'>✏️</button>"+(own?"<button type=button class=danger data-qd='"+q.by+"|"+q.id+"'>🗑️</button>":"")+"</div>"+
      "<div class=qz-qt>"+tx(q.q)+"</div>"+figHtml(q,qid(q.by,q.id))+
      (q.t==="mc"?"<ol class=qz-ch type=A>"+q.ch.map(function(c,i){return"<li"+(i===+q.a?" class=ok":"")+">"+tx(c)+"</li>"}).join("")+"</ol>":"<div class=qz-num>ចម្លើយ៖ <b>"+tx(q.a)+"</b></div>")+"</div>"}).join("")+"</div>"+
      (more>0?"<button type=button class=qz-more data-qa=more>⬇️ បង្ហាញបន្ថែម ("+kn(Math.min(more,QB_PAGE))+" ក្នុងចំណោម "+kn(more)+" នៅសល់)</button>":"")
    :"<p class=note>មិនទាន់មានលំហាត់ទេ។ ចុច «＋ បន្ថែមលំហាត់» ដើម្បីចាប់ផ្ដើម។</p>";
  if(setBody(h)){math($("qzBody"));loadImgs($("qzBody"));selUpd()}
}
/* ---------- 🤖 កំណត់ចំណុចស្វ័យប្រវត្តិ (ptauto.js) · លំហាត់មិនទាន់កំណត់ចំណុចក្នុងមេរៀននេះ · គ្រូពិនិត្យ → រក្សាទុកម្ដងទាំងអស់ ---------- */
function autoDlg(){
  var g=fG,ls=fL,pts=ptsOf(g,ls),key=g+"|"+ls;
  var list=allQ().filter(function(q){return q.g===g&&String(q.ls)===String(ls)&&!(+q.pt)&&(q.by===who.id||isAdm())});
  if(!list.length){notify("គ្មានលំហាត់មិនទាន់កំណត់ចំណុចទេ");return}
  var S={},onlyU=false,C={h:"🟢",m:"🟡",l:"🟠",n:"⚪"};
  list.forEach(function(q){var r=window.PTAUTO?PTAUTO.guess(q,pts,isMath()?key:qsj()+"|"+key):null;S[q.by+"|"+q.id]={q:q,pt:r?r.pt:0,c:r?r.conf:"n"}});
  var d=$("qzAuto");if(!d){d=document.createElement("dialog");d.id="qzAuto";d.className="wide";document.body.appendChild(d)}
  function sum(){var c={},n0=0;Object.keys(S).forEach(function(k){var p=S[k].pt;if(p)c[p]=(c[p]||0)+1;else n0++});
    return pts.map(function(x){return"<span class=pa-s>"+kn(x[0])+". "+esc(x[1])+" <b>"+kn(c[x[0]]||0)+"</b></span>"}).join("")+(n0?"<span class='pa-s pa-s0'>⚪ មិនទាន់ជ្រើស <b>"+kn(n0)+"</b></span>":"")}
  function draw(){
    var ks=Object.keys(S).filter(function(k){return!onlyU||S[k].c!=="h"});
    d.innerHTML="<div class=dlgb><h2 style='margin:0 0 6px'>🤖 កំណត់ចំណុចស្វ័យប្រវត្តិ · "+esc(lsName(g,ls))+"</h2>"+
      "<p class=note style='margin:0 0 8px'>ប្រព័ន្ធណែនាំចំណុចតាមខ្លឹមសារលំហាត់ ("+kn(list.length)+" លំហាត់)។ ពិនិត្យ ហើយប្ដូរបើខុស មុនចុចរក្សាទុក។ 🟢 ច្បាស់ · 🟡 ប្រហែល · 🟠 មិនសូវច្បាស់ · ⚪ មិនដឹង (មិនរក្សាទុកទេ)</p>"+
      "<div class=pa-sum id=paSum>"+sum()+"</div>"+
      "<label style='display:flex;gap:6px;align-items:center;margin:8px 0'><input type=checkbox id=paU"+(onlyU?" checked":"")+" style='width:auto;margin:0'> បង្ហាញតែដែលមិនច្បាស់ ("+kn(Object.keys(S).filter(function(k){return S[k].c!=="h"}).length)+")</label>"+
      "<div class=pa-list>"+ks.map(function(k){var x=S[k];return"<div class=pa-r><div class=pa-h><span title='កម្រិតទំនុកចិត្ត'>"+C[x.c]+"</span><select data-pa='"+esc(k)+"'>"+ptOpts(g,ls,x.pt).replace("— មិនកំណត់ (ទាំងមេរៀន) —","⚪ មិនទាន់ជ្រើស")+"</select><span class='qz-lv l"+x.q.lv+"'>"+LV[x.q.lv]+"</span></div><div class=qz-qt>"+tx(x.q.q)+"</div></div>"}).join("")+"</div></div>"+
      "<div class=dlgf><button type=button id=paX>បោះបង់</button><button type=button class=primary id=paS>✅ រក្សាទុក</button></div>";
    math(d);
    $("paX").onclick=function(){d.close()};
    $("paU").onchange=function(e){onlyU=e.target.checked;draw()};
    $("paS").onclick=function(){
      var by={},n=0;Object.keys(S).forEach(function(k){var x=S[k];if(!x.pt)return;var o=x.q.by,nq=Object.assign({},x.q);delete nq.by;nq.pt=x.pt;(by[o]=by[o]||[]).push(nq);n++});
      if(!n){alert("មិនទាន់មានលំហាត់ណាមួយបានជ្រើសចំណុចទេ");return}
      var b=$("paS");b.disabled=true;b.textContent="កំពុងរក្សាទុក…";
      Object.keys(by).reduce(function(pr,o){return pr.then(function(){return saveMany(o,by[o])})},Promise.resolve())
        .then(function(){d.close();notify("✅ បានកំណត់ចំណុចឱ្យលំហាត់ "+kn(n));renderBank()},function(){b.disabled=false;b.textContent="✅ រក្សាទុក"});
    };
  }
  d.onchange=function(e){var k=e.target.dataset.pa;if(!k||!S[k])return;S[k].pt=+e.target.value;S[k].c=S[k].pt?"h":"n";$("paSum").innerHTML=sum()};
  draw();d.showModal();
}
/* បញ្ចូលដោយ (o) · កែចុងក្រោយដោយ (ub · u) */
function audit(q){var o=tn(q.by)||q.by,h="បញ្ចូលដោយ៖ "+esc(o);if(q.ub&&q.ub!==q.by)h+=" | កែចុងក្រោយដោយ៖ "+esc(tn(q.ub)||q.ub)+(q.u?" ("+esc(String(q.u).slice(0,10))+")":"");return h}
function qDialog(q){
  var d=$("qzDlg");
  if(!d){d=document.createElement("dialog");d.id="qzDlg";d.className="wide";document.body.appendChild(d)}
  q=q||{id:"",g:fG||10,ls:fL||"",lv:1,t:"mc",q:"",ch:["","","",""],a:0,pt:fP>0?fP:0};   /* ថ្មី → ចំណុចតាមតម្រងដែលកំពុងជ្រើស */
  var g=q.g;
  d.innerHTML="<form method=dialog class=dlgb><h2 style='margin:0 0 10px'>"+(q.id?"✏️ កែលំហាត់":"＋ បន្ថែមលំហាត់")+"</h2><div class=fg>"+
    "<div><label>ថ្នាក់</label><select id=qdG>"+grades().map(function(x){return"<option value="+x+(x===g?" selected":"")+">ថ្នាក់ទី"+kn(x)+"</option>"}).join("")+"</select></div>"+
    "<div><label>មេរៀន</label><select id=qdL>"+lsOpts(g,q.ls,false)+"</select></div>"+
    "<div><label>ចំណុច</label><select id=qdPt>"+ptOpts(g,q.ls,q.pt)+"</select></div>"+
    "<div><label>កម្រិត</label><select id=qdV>"+[1,2,3].map(function(v){return"<option value="+v+(v===q.lv?" selected":"")+">"+LV[v]+"</option>"}).join("")+"</select></div>"+
    "<div><label>ប្រភេទ</label><select id=qdT><option value=mc"+(q.t==="mc"?" selected":"")+">ជ្រើសរើសចម្លើយ (ក ខ គ ឃ)</option><option value=num"+(q.t==="num"?" selected":"")+">ចម្លើយជាលេខ</option></select></div>"+
    "<div class=full><label>សំណួរ (LaTeX ក្នុង $…$)</label><textarea id=qdQ rows=3 placeholder='ឧ. គណនា $\\int_0^1 x^2\\,dx$'>"+esc(q.q)+"</textarea></div>"+
    "<div class='full qd-fig'><label>📈 រូបគូរស្វ័យប្រវត្តិ (ទុកទទេ = គ្មាន) <select id=qdFT><option value=''>＋ គំរូ ("+(window.FIG?kn(FIG.TPL.length):"")+")…</option>"+(window.FIG?(function(){var gs=[],o="";FIG.TPL.forEach(function(t){if(gs.indexOf(t[2])<0)gs.push(t[2])});gs.forEach(function(g){o+="<optgroup label='"+esc(g)+"'>"+FIG.TPL.map(function(t,i){return t[2]===g?"<option value="+i+">"+esc(t[0])+"</option>":""}).join("")+"</optgroup>"});return o})():"")+"</select> <a href='#' id=qdFH>❔ របៀបសរសេរ</a></label>"+
      "<textarea id=qdF rows=3 spellcheck=false placeholder='ឧ. y=x^2-2x-3  ·  area y=x^2 [0,2]  ·  complex z1=1+i  ·  A(0,0) B(4,0) C(1,3) poly A B C'>"+esc(q.fg||"")+"</textarea>"+
      "<div id=qdFHelp class=note hidden>មួយបន្ទាត់មួយពាក្យបញ្ជា៖ <code>y=…</code> ក្រាប · <code>y=… [a,b]</code> តែលើចន្លោះ · <code>area y=f [a,b]</code> ផ្ទៃ · <code>area y=f | y=g [a,b]</code> ផ្ទៃរវាងខ្សែកោង · <code>tangent y=f at 1</code> បន្ទាត់ប៉ះ · <code>x=1</code> ឬ <code>asym y=2</code> បន្ទាត់ដាច់ៗ · <code>x^2/9+y^2/4=1</code> សមីការខ្សែកោង · <code>A(1,2)</code> ចំណុច · <code>seg A B</code> <code>line A B</code> <code>vec A B</code> <code>poly A B C</code> <code>circle A 2</code> · <code>complex z1=1+i</code> · <code>text (1,2) ស្លាក</code> · <code>window x=-4..6 y=-3..5</code> · ពណ៌នៅចុងបន្ទាត់៖ red blue green orange purple gray</div></div>"+
    "<div class='full qd-img'><label>🖼️ រូបភាព (ជ្រើស ឬ Ctrl+V បិទភ្ជាប់រូបថតអេក្រង់)</label><div class=qd-imr><div id=qdIm class=qd-imp></div><label class=qd-file>📷 ជ្រើសរូប<input type=file accept='image/*' id=qdIF></label><button type=button id=qdIX class=danger hidden>✕ ដករូប</button></div></div>"+
    "<div class=full id=qdMC"+(q.t==="mc"?"":" hidden")+"><label>ជម្រើស (ចុចរង្វង់ = ចម្លើយត្រូវ)</label>"+[0,1,2,3].map(function(i){return"<div class=qd-ch><input type=radio name=qdA value="+i+(q.t==="mc"&&+q.a===i?" checked":"")+"><b>"+"ABCD"[i]+".</b><input id=qdC"+i+" value='"+esc((q.ch||[])[i]||"")+"'></div>"}).join("")+"</div>"+
    "<div class=full id=qdNUM"+(q.t==="num"?"":" hidden")+"><label>ចម្លើយត្រឹមត្រូវ (លេខ ឧ. 2.5 ឬ 1/3)</label><input id=qdN value='"+esc(q.t==="num"?q.a:"")+"'></div>"+
    "<div class=full><label>💡 ដំណោះស្រាយ (ស្រេចចិត្ត · គ្រូមើលក្នុងរបាយការណ៍ · សិស្សមិនឃើញ)</label><textarea id=qdSl rows=2 placeholder='ឧ. $\\Delta=b^2-4ac=9$ ⇒ $x=\\frac{-b\\pm 3}{2a}$'>"+esc(q.sl||"")+"</textarea></div>"+
    "<div class=full><label>មើលជាមុន</label><div id=qdP class=qz-prev></div></div></div>"+
    "<div class=dlgf><button type=button id=qdX>បោះបង់</button><button type=button class=primary id=qdS>រក្សាទុក</button></div></form>";
  var img=null,imgCh=false,k0=q.id?qid(q.by||who.id,q.id):"";
  function imShow(){$("qdIm").innerHTML=img?"<img src='"+safeSrc(img)+"' alt=''>":"<span class=note>គ្មានរូប</span>";$("qdIX").hidden=!img;prev()}
  if(q.im&&k0){setTimeout(function(){qimg(k0).then(function(u){if(!imgCh){img=u||null;imShow()}})},0)}
  function setImg(f){shrinkImg(f,function(u){img=u;imgCh=true;imShow()})}
  function prev(){
    var t=$("qdT").value,h="<div class=qz-qt>"+tx($("qdQ").value)+"</div>"+(window.FIG?FIG.svg($("qdF").value):"")+(img?"<div class=qz-im><img src='"+safeSrc(img)+"' alt=''></div>":"");
    if(t==="mc")h+="<ol class=qz-ch type=A>"+[0,1,2,3].map(function(i){var ck=d.querySelector("input[name=qdA]:checked");return"<li"+(ck&&+ck.value===i?" class=ok":"")+">"+tx($("qdC"+i).value)+"</li>"}).join("")+"</ol>";
    else h+="<div class=qz-num>ចម្លើយ៖ <b>"+tx($("qdN").value)+"</b></div>";
    if($("qdSl").value.trim())h+="<div class=qr-sol>💡 "+tx($("qdSl").value)+"</div>";
    $("qdP").innerHTML=h;math($("qdP"));
  }
  var pt=0;d.oninput=function(){clearTimeout(pt);pt=setTimeout(prev,250)};
  d.onpaste=function(e){var it=[].filter.call((e.clipboardData||{}).items||[],function(x){return/^image\//.test(x.type)})[0];if(it){e.preventDefault();setImg(it.getAsFile())}};
  d.onclick=function(e){
    if(e.target.id==="qdFH"){e.preventDefault();$("qdFHelp").hidden=!$("qdFHelp").hidden}
    if(e.target.id==="qdIX"){img=null;imgCh=true;imShow()}
  };
  d.onchange=function(e){
    if(e.target.id==="qdIF"&&e.target.files[0]){setImg(e.target.files[0]);e.target.value="";return}
    if(e.target.id==="qdFT"&&e.target.value!==""){var tp=FIG.TPL[+e.target.value][1],f=$("qdF");f.value=(f.value.trim()?f.value.trim()+"\n":"")+tp;e.target.value=""}
    if(e.target.id==="qdG"){$("qdL").innerHTML=lsOpts(+e.target.value,"",false);$("qdPt").innerHTML=ptOpts(+e.target.value,"",0)}
    if(e.target.id==="qdL")$("qdPt").innerHTML=ptOpts(+$("qdG").value,+e.target.value,0);
    if(e.target.id==="qdT"){$("qdMC").hidden=e.target.value!=="mc";$("qdNUM").hidden=e.target.value!=="num"}
    prev();
  };
  $("qdX").onclick=function(){d.close()};
  $("qdS").onclick=function(){
    var t=$("qdT").value,o={id:q.id||uid(),g:+$("qdG").value,ls:+$("qdL").value||"",lv:+$("qdV").value,t:t,q:$("qdQ").value.trim()};if(+$("qdPt").value)o.pt=+$("qdPt").value;
    if(!o.q){alert("សូមសរសេរសំណួរ");return}
    if(o.q.length>3000){alert("សំណួរវែងពេក (អតិបរមា ៣,០០០ តួអក្សរ)");return}
    if(!o.ls){alert("សូមជ្រើសមេរៀន");return}
    if(t==="mc"){o.ch=[0,1,2,3].map(function(i){return $("qdC"+i).value.trim()});var ck=d.querySelector("input[name=qdA]:checked");
      if(o.ch.some(function(x){return x.length>600})){alert("ជម្រើសវែងពេក (អតិបរមា ៦០០ តួអក្សរ)");return}
      var nz=o.ch.filter(Boolean);if(nz.filter(function(x,i){return nz.indexOf(x)!==i}).length&&!confirm("មានជម្រើសដូចគ្នា ២ ឬច្រើន។ បន្តរក្សាទុក?"))return;
      if(o.ch.filter(Boolean).length<2){alert("សូមបញ្ចូលជម្រើសយ៉ាងតិច ២");return}if(!ck||!o.ch[+ck.value]){alert("សូមចុចរង្វង់ចម្លើយត្រូវ");return}o.a=+ck.value}
    else{o.a=$("qdN").value.trim();if(!o.a){alert("សូមបញ្ចូលចម្លើយត្រឹមត្រូវ");return}if(o.a.length>200){alert("ចម្លើយវែងពេក (អតិបរមា ២០០ តួអក្សរ)");return}}
    var fg=$("qdF").value.trim();if(fg.length>4000){alert("កូដរូប (FIG) វែងពេក");return}if(fg)o.fg=fg;
    var sl=$("qdSl").value.trim();if(sl)o.sl=sl;
    if(img)o.im=true;
    var owner=q.by||who.id,sb=$("qdS"),k=qid(owner,o.id);sb.disabled=true;
    var pi=!imgCh?Promise.resolve():img?FB.setDoc(FB.doc(db,iCol(),k),Object.assign({o:owner,d:img},isMath()?{}:{sj:qsj()})).then(function(){QIM[k]=Promise.resolve(img)})
      :FB.deleteDoc(FB.doc(db,iCol(),k)).catch(function(){}).then(function(){delete QIM[k]});
    pi.catch(function(e){alert("មិនអាចរក្សាទុករូបភាពបានទេ · "+qErr(e));throw e})
      .then(function(){return saveQ(owner,o)}).then(function(){d.close();
        if(mk.items&&QV==="make"){o.ub=who.id;o.u=new Date().toISOString();mk.items=mk.items.map(function(x){return x.by===owner&&x.id===o.id?Object.assign({by:owner},o):x})}else{fG=o.g;fL=o.ls}renderQuiz();notify("បានរក្សាទុកលំហាត់")},function(){sb.disabled=false});
  };
  d.showModal();imShow();
}

/* ===================== 📥 នាំចូលពីឯកសារ LaTeX =====================
   គាំទ្រ៖ exam class (\question · \choice · \CorrectChoice) · ex_test (\begin{ex} · \choice{\True A}{B}{C}{D})
          enumerate (\item … ជម្រើស A. B. C. D. ឬ \begin{enumerate} ខាងក្នុង) · ចម្លើយសម្គាល់ដោយ \True \CorrectChoice \correct ឬ * */
function grp(str,i){   /* អាន {…} ដែលមានតុល្យភាព ចាប់ពី i (str[i]==="{") → [ខ្លឹមសារ, ទីតាំងបន្ទាប់] */
  var d=0,j=i;for(;j<str.length;j++){var c=str[j];if(c==="\\"){j++;continue}if(c==="{")d++;else if(c==="}"){d--;if(!d)return[str.slice(i+1,j),j+1]}}
  return[str.slice(i+1),str.length];
}
function texClean(t){
  t=String(t||"");
  t=t.replace(/(^|[^\\])%.*$/gm,"$1");                          /* មតិយោបល់ */
  t=t.replace(/\\\[([\s\S]*?)\\\]/g,"$$$$$1$$$$").replace(/\\begin\{(equation|align|gather)\*?\}([\s\S]*?)\\end\{\1\*?\}/g,"$$$$$2$$$$");
  t=t.replace(/\\(textbf|textit|emph|underline|text|mbox|textrm)\{([^{}]*)\}/g,function(m,c,x,o,all){return inMath(all,o)?m:x});
  t=t.replace(/\\includegraphics(\[[^\]]*\])?\{[^}]*\}/g,"[រូបភាព]").replace(/\\begin\{(tikzpicture|center|figure)\}[\s\S]*?\\end\{\1\}/g,function(m,k){return k==="center"?m.replace(/\\(begin|end)\{center\}/g,""):"[រូបភាព]"});
  t=t.replace(/\\(vspace|hspace)\*?\{[^}]*\}|\\(noindent|hfill|medskip|bigskip|smallskip|centering|par|newline)\b/g," ");
  /* \\ ចុះបន្ទាត់៖ ក្រៅរូបមន្តប៉ុណ្ណោះ (ក្នុង cases · matrix · aligned ត្រូវរក្សា) */
  t=t.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$|\\\\(\[[^\]]*\])?/g,function(m){return m.charAt(0)==="$"?m:"\n"}).replace(/~/g," ");
  return t.replace(/[ \t]+/g," ").replace(/\n\s*\n+/g,"\n").trim();
}
function inMath(all,o){var n=0;for(var i=0;i<o;i++){if(all[i]==="\\"){i++;continue}if(all[i]==="$")n++}return n%2===1}
function isTrue(c){return/\\(True|CorrectChoice|correct)\b|^\s*\*/.test(c)}
function stripTrue(c){return c.replace(/\\(True|CorrectChoice|correct)\b\s*/g,"").replace(/^\s*\*\s*/,"")}
function mkQ(text,ch,ans,num){
  var q={q:texClean(text),t:ch.length>=2?"mc":"num",ch:[],a:""};
  if(q.t==="mc"){q.ch=ch.slice(0,4).map(function(c){return texClean(stripTrue(c))});while(q.ch.length<4)q.ch.push("");q.a=ans>=0&&ans<4?ans:-1}
  else q.a=num!=null?String(num).trim():"";
  return q;
}
function parseTex(src){
  src=String(src).replace(/\r/g,"");
  var b=src.indexOf("\\begin{document}");if(b>=0)src=src.slice(b+16);var e=src.indexOf("\\end{document}");if(e>=0)src=src.slice(0,e);
  var out=[],m;
  /* ០. \mcq{សំណួរ}{ក}{ខ}{គ}{ឃ}{ចម្លើយ ក/ខ/គ/ឃ} · មតិយោបល់ % ចងចាំ/យល់/អនុវត្ត/វិភាគ/វាយតម្លៃ/បង្កើត ពីលើ = កម្រិត */
  if(/\\mcq\s*\{/.test(src)){
    var reM=/\\mcq\s*(?=\{)/g,bl="";
    while((m=reM.exec(src))){
      var before=src.slice(0,m.index),cm=/%\s*([^\n%]+?)\s*\n[\s]*$/.exec(before);if(cm)bl=cm[1].trim();
      var i=reM.lastIndex,gs=[];
      while(gs.length<6){while(/\s/.test(src[i]||""))i++;if(src[i]!=="{")break;var g=grp(src,i);gs.push(g[0]);i=g[1]}
      reM.lastIndex=i;if(gs.length<5)continue;
      var key=String(gs[5]||"").trim(),ai="កខគឃ".indexOf(key);if(ai<0)ai="ABCD".indexOf(key.toUpperCase());if(ai<0&&/^[1-4]$/.test(key))ai=+key-1;
      var q=mkQ(gs[0],gs.slice(1,5),ai,null);q.bl=bl;q.lv=BLOOM[bl]||1;out.push(q);
    }
    return out;
  }
  /* ១. ex_test៖ \begin{ex} … \end{ex} */
  var reEx=/\\begin\{(ex|bt|vd)\}([\s\S]*?)\\end\{\1\}/g;
  while((m=reEx.exec(src))){
    var body=m[2].replace(/\\loigiai\s*\{[\s\S]*$/,""),k=body.search(/\\choice(TF)?\b/),ch=[],ans=-1,num=null;
    if(k>=0){var i=k+body.slice(k).indexOf("{");
      while(i<body.length&&body[i]==="{"&&ch.length<6){var g=grp(body,i);if(isTrue(g[0]))ans=ch.length;ch.push(g[0]);i=g[1];while(/\s/.test(body[i]||""))i++}
      body=body.slice(0,k)}
    var sh=/\\shortans(\[[^\]]*\])?\{([^}]*)\}/.exec(body);if(sh){num=sh[2];body=body.replace(sh[0],"")}
    out.push(mkQ(body,ch,ans,num));
  }
  if(out.length)return out;
  /* ២. exam class៖ \question … */
  if(/\\question\b/.test(src)){
    src.split(/\\question\b(?:\[[^\]]*\])?/).slice(1).forEach(function(part){
      part=part.replace(/\\end\{questions\}[\s\S]*$/,"").replace(/\\begin\{solution\}[\s\S]*?\\end\{solution\}/g,"");
      var c0=part.search(/\\begin\{(choices|oneparchoices|checkboxes)\}/),ch=[],ans=-1;
      var text=c0>=0?part.slice(0,c0):part;
      if(c0>=0){part.slice(c0).replace(/\\end\{(choices|oneparchoices|checkboxes)\}[\s\S]*$/,"").split(/\\(?=choice\b|CorrectChoice\b)/).slice(1).forEach(function(x){
        var cor=/^CorrectChoice/.test(x);x=x.replace(/^(choice|CorrectChoice)\b/,"");if(cor)ans=ch.length;ch.push(x)})}
      out.push(mkQ(text,ch,ans,null));
    });
    return out;
  }
  /* ៣. enumerate៖ \item នៅកម្រិតខាងក្រៅ */
  var en=/\\begin\{enumerate\}(\[[^\]]*\])?/.exec(src);
  if(en){
    var s2=src.slice(en.index+en[0].length),depth=0,items=[],cur="",re=/\\begin\{(enumerate|itemize)\}|\\end\{(enumerate|itemize)\}|\\item\b(\[[^\]]*\])?/g,last=0;
    while((m=re.exec(s2))){
      cur+=s2.slice(last,m.index);last=re.lastIndex;
      if(m[1]){depth++;cur+=m[0]}else if(m[2]){if(!depth){break}depth--;cur+=m[0]}
      else if(!depth){if(cur.trim())items.push(cur);cur=""}else cur+=m[0];
    }
    if(cur.trim())items.push(cur);
    items.forEach(function(it){
      var ch=[],ans=-1,text=it,inner=/\\begin\{(enumerate|itemize|tasks)\}[\s\S]*?\\end\{\1\}/.exec(it);
      if(inner){text=it.slice(0,inner.index);inner[0].replace(/^\\begin\{\w+\}(\[[^\]]*\]|\(\d\))?|\\end\{\w+\}$/g,"").split(/\\item\b|\\task\b/).slice(1).forEach(function(x){if(isTrue(x))ans=ch.length;ch.push(x)})}
      else{var mm=it.split(/\s(?=\(?[A-Dក-ឃ][\.\)]\s)/);if(mm.length>=3){text=mm[0];mm.slice(1).forEach(function(x){x=x.replace(/^\(?[A-Dក-ឃ][\.\)]\s*/,"");if(isTrue(x))ans=ch.length;ch.push(x)})}}
      out.push(mkQ(text,ch,ans,null));
    });
  }
  return out;
}
function texImport(){
  var f=document.createElement("input");f.type="file";f.accept=".tex,.txt,text/plain";f.multiple=true;
  f.onchange=function(){
    var files=[].slice.call(f.files||[]);if(!files.length)return;
    var bad=files.filter(function(x){return!/\.(tex|txt)$/i.test(x.name)||x.size>2e6});
    if(bad.length){alert("ទទួលតែឯកសារ .tex ឬ .txt (ទំហំ ≤ 2 MB)៖\n"+bad.map(function(x){return x.name}).join("\n"));return}
    Promise.all(files.map(function(file){return new Promise(function(ok){var r=new FileReader();r.onload=function(){ok((/\u0000/.test(r.result)?[]:parseTex(r.result)).map(function(q){q.src=file.name;return q}))};r.onerror=function(){ok([])};r.readAsText(file,"utf-8")})})).then(function(all){
    var Q=[].concat.apply([],all).filter(function(q){return q.q});
    var file={name:files.length>1?files.length+" ឯកសារ":files[0].name};
    if(!Q.length){alert("រកមិនឃើញលំហាត់ក្នុងឯកសារនេះទេ។\n\nទម្រង់ដែលគាំទ្រ៖\n• \\question … \\choice … \\CorrectChoice … (exam class)\n• \\begin{ex} … \\choice{\\True A}{B}{C}{D} \\end{ex}\n• \\begin{enumerate} \\item … \\end{enumerate}");return}
    texPreview(Q,file.name);
  })};
  f.click();
}
function texPreview(Q,fname){
  var d=$("qzTex");if(!d){d=document.createElement("dialog");d.id="qzTex";d.className="wide";document.body.appendChild(d)}
  d.innerHTML="";   /* កុំឱ្យអាន txG/txL ចាស់ពីការនាំចូលមុន */
  var g=fG||10,P0=fG&&fL&&fP>0?fP:0;   /* 📍 ចំណុច៖ តាមតម្រងដែលកំពុងជ្រើសក្នុងធនាគារ */
  Q.forEach(function(q){q.pt=P0});
  function curPts(){var G=$("txG")?+$("txG").value:g,L=$("txL")?+$("txL").value:+fL;return L?ptsOf(G,L):[]}
  function ptSel(){var pts=curPts();return pts.length?"<label>ចំណុច (សម្រាប់លំហាត់ទាំងអស់)</label><select id=txP><option value=0>— មិនកំណត់ (ទាំងមេរៀន) —</option>"+pts.map(function(x){return"<option value="+x[0]+(x[0]===P0?" selected":"")+">"+kn(x[0])+". "+esc(x[1])+"</option>"}).join("")+"<option value=-2>🤖 ស្វ័យប្រវត្តិ (ប្រព័ន្ធទាយតាមខ្លឹមសារ · ពិនិត្យម្ដងមួយៗខាងក្រោម)</option></select>":""}
  function ptAll(v){var pts=curPts(),G=$("txG")?+$("txG").value:g,L=$("txL")?+$("txL").value:0;
    Q.forEach(function(q){if(v===-2){var r=window.PTAUTO&&pts.length?PTAUTO.guess(q,pts,isMath()?G+"|"+L:qsj()+"|"+G+"|"+L):null;q.pt=r?r.pt:0}else q.pt=v})}
  function body(){
    var pts=curPts();
    var miss=Q.filter(function(q){return q.t==="mc"?q.a<0:!q.a}).length;
    return Q.map(function(q,i){
      return"<div class='qz-q"+((q.t==="mc"?q.a<0:!q.a)?" qz-miss":"")+"'><div class=qz-qh><label style='display:flex;gap:6px;align-items:center;margin:0'><input type=checkbox data-ti="+i+(q.skip?"":" checked")+" style='width:auto;margin:0'> <b>លំហាត់ទី"+kn(i+1)+"</b></label>"+
        (q.bl?"<span class=qz-bl>"+esc(q.bl)+"</span>":"")+(q.src?"<span class=qz-ls>"+esc(q.src)+"</span>":"")+(pts.length?"<select data-tp="+i+" style='width:auto;max-width:240px;margin:0' title='ចំណុចនៃមេរៀន'><option value=0>⚠️ ចំណុច…</option>"+pts.map(function(x){return"<option value="+x[0]+(+q.pt===x[0]?" selected":"")+">"+kn(x[0])+". "+esc(x[1])+"</option>"}).join("")+"</select>":"")+"<select data-tv="+i+" style='width:auto;margin:0'>"+[1,2,3].map(function(v){return"<option value="+v+((q.lv||1)===v?" selected":"")+">"+LV[v]+"</option>"}).join("")+"</select>"+
        (q.t==="mc"?(q.a<0?"<span class=qz-warn>⚠️ ចុចជម្រើសត្រូវ</span>":""):"<span>ចម្លើយ៖ <input data-tn="+i+" value='"+esc(q.a)+"' style='width:110px;margin:0'></span>"+(q.a?"":"<span class=qz-warn>⚠️ បញ្ចូលចម្លើយ</span>"))+"</div>"+
        "<div class=qz-qt>"+tx(q.q)+"</div>"+
        (q.t==="mc"?"<ol class=qz-ch type=A>"+q.ch.map(function(c,j){return c?"<li class='pick"+(j===q.a?" ok":"")+"' data-tc='"+i+"|"+j+"'>"+tx(c)+"</li>":""}).join("")+"</ol>":"")+"</div>"}).join("")+
      (miss?"<p class=qz-warn style='margin-top:8px'>មាន "+kn(miss)+" លំហាត់មិនទាន់មានចម្លើយត្រូវ — លំហាត់ទាំងនោះនឹងមិនត្រូវនាំចូលទេ</p>":"");
  }
  d.innerHTML="<div class=dlgb><h2 style='margin:0 0 6px'>📥 នាំចូលពី «"+esc(fname)+"»</h2><p class=note style='margin:0 0 8px'>រកឃើញ <b>"+kn(Q.length)+"</b> លំហាត់។ ពិនិត្យ ជ្រើសចម្លើយត្រូវ (ចុចលើជម្រើស) និងកម្រិត មុននាំចូល។</p>"+
    "<div class=fg><div><label>ថ្នាក់</label><select id=txG>"+grades().map(function(x){return"<option value="+x+(x===g?" selected":"")+">ថ្នាក់ទី"+kn(x)+"</option>"}).join("")+"</select></div>"+
    "<div><label>មេរៀន (សម្រាប់លំហាត់ទាំងអស់)</label><select id=txL>"+lsOpts(g,fL,false)+"</select></div><div id=txPW>"+ptSel()+"</div></div>"+
    "<div id=txB class=qz-list style='margin-top:10px'>"+body()+"</div></div>"+
    "<div class=dlgf><button type=button id=txX>បោះបង់</button><button type=button class=primary id=txOK>📥 នាំចូល</button></div>";
  function re(){$("txB").innerHTML=body();math($("txB"))}
  d.onchange=function(e){var el=e.target;
    if(el.id==="txG"){$("txL").innerHTML=lsOpts(+el.value,"",false);P0=0;ptAll(0);$("txPW").innerHTML=ptSel();re()}
    else if(el.id==="txL"){P0=0;ptAll(0);$("txPW").innerHTML=ptSel();re()}
    else if(el.id==="txP"){ptAll(+el.value);re()}
    else if(el.dataset.tp)Q[+el.dataset.tp].pt=+el.value;
    else if(el.dataset.ti)Q[+el.dataset.ti].skip=!el.checked;
    else if(el.dataset.tv)Q[+el.dataset.tv].lv=+el.value;
    else if(el.dataset.tn){Q[+el.dataset.tn].a=el.value.trim();re()}};
  d.onclick=function(e){var li=e.target.closest("[data-tc]");if(!li)return;var p=li.dataset.tc.split("|");Q[+p[0]].a=+p[1];re()};
  $("txX").onclick=function(){d.close()};
  $("txOK").onclick=function(){
    var G=+$("txG").value,L=+$("txL").value;if(!L){alert("សូមជ្រើសមេរៀន");return}
    var ok=Q.filter(function(q){return!q.skip&&(q.t==="mc"?q.a>=0:q.a)});if(!ok.length){alert("គ្មានលំហាត់ដែលរួចរាល់សម្រាប់នាំចូលទេ");return}
    var arr=[];
    var hasP=ptsOf(G,L).length,P=$("txP")?+$("txP").value:0;
    ok.forEach(function(q){var o={id:uid(),g:G,ls:L,lv:q.lv||1,t:q.t,q:q.q};if(q.bl)o.bl=q.bl;if(hasP&&+q.pt>0)o.pt=+q.pt;if(q.t==="mc"){o.ch=q.ch;o.a=q.a}else o.a=q.a;arr.push(o)});
    var tb=$("txOK");tb.disabled=true;
    saveMany(who.id,arr).then(function(){d.close();fG=G;fL=L;fP=P>0?P:-1;renderQuiz();notify("បាននាំចូល "+ok.length+" លំហាត់")},function(){tb.disabled=false});
  };
  d.showModal();math($("txB"));
}

/* ===================== 🧪 បង្កើតតេស្ត ===================== */
function myClasses(tid){return((rs.c&&rs.c[tid])||[]).concat(window.XC?XC.of(tid):[])}
/* គ្រូដែលកំពុងបង្កើតតេស្តឱ្យ៖ Admin ជ្រើសបានតែគ្រូក្នុងមុខវិជ្ជាកំពុងមើល */
function mkTid(){
  if(!isAdm())return mk.tid=who.id;
  var P=sjPeers(qsj()),has=function(i){return P.some(function(t){return t.id===i})};
  if(!(mk.tid&&(has(mk.tid)||(isMath()&&mk.tid===who.id)))){mk.tid=has(who.id)||!P.length?who.id:P[0].id;mk.ci=0}
  return mk.tid;
}
function renderMake(){
  if(!ready(needG())&&!qbErr)return renderQuiz();
  var adm=isAdm();mkTid();
  var cl=myClasses(mk.tid);if(mk.ci>=cl.length)mk.ci=0;var c=cl[mk.ci],g=c?XC.gc(c):0,C=cur(g);
  var pool=allQ().filter(function(q){return q.g===g});
  var h="<div class=bar>"+(adm?"<label>គ្រូ៖</label><select id=qmT>"+sjPeers(qsj()).map(function(t){return"<option value='"+esc(t.id)+"'"+(t.id===mk.tid?" selected":"")+">"+esc(t.name)+"</option>"}).join("")+"</select>":"")+
    "<label>ថ្នាក់៖</label><select id=qmC>"+(cl.length?cl.map(function(x,i){return"<option value="+i+(i===mk.ci?" selected":"")+">"+esc(x.n)+XC.tag(x)+" ("+kn(x.st.length)+" នាក់)</option>"}).join(""):"<option>— មិនទាន់មានថ្នាក់ —</option>")+"</select>"+
    "<label>ចំណងជើង៖</label><input id=qmTi value='"+esc(mk.title||("តេស្ត "+(c?c.n:"")))+"' style='flex:1 1 220px'>"+
    "<label>រយៈពេល (នាទី)៖</label><input id=qmD type=number min=0 value="+mk.dur+" style='width:80px;flex:0 0 80px'></div>"+
    "<div class=bar><label class=qm-pcl><input type=checkbox id=qmPc"+(mk.pc?" checked":"")+"> 🔑 ត្រូវការលេខកូដចូល</label><span class=note style='margin:0'>លេខ ៦ ខ្ទង់ បង្ហាញពេលបើកតេស្ត · បញ្ជីឈ្មោះបង្ហាញតែក្រោយវាយលេខកូដ · គ្រូសរសេរលើក្ដារខៀន → អ្នកនៅក្រៅថ្នាក់ (មានតែតំណ) ធ្វើមិនបាន</span></div>"+
    "<div class=bar><label>🚫 សិស្សចាកចេញពីផ្ទាំងតេស្ត៖</label><select id=qmX>"+[[0,"កត់ត្រា និងព្រមានតែប៉ុណ្ណោះ"],[1,"ផ្ញើស្វ័យប្រវត្តិ ពេលចាកចេញលើកទី ១"],[2,"ផ្ញើស្វ័យប្រវត្តិ ពេលចាកចេញលើកទី ២"],[3,"ផ្ញើស្វ័យប្រវត្តិ ពេលចាកចេញលើកទី ៣"],[5,"ផ្ញើស្វ័យប្រវត្តិ ពេលចាកចេញលើកទី ៥"]].map(function(o){return"<option value="+o[0]+(o[0]===mk.lx?" selected":"")+">"+o[1]+"</option>"}).join("")+"</select><span class=note style='margin:0'>ប្ដូរ Tab · បើកកម្មវិធីផ្សេង · ចម្លងលំហាត់ → កត់ត្រា និងបង្ហាញក្នុងលទ្ធផល 🚩</span></div>"+
    "<div class=bar><label class=qm-pcl><input type=checkbox id=qmGu"+(mk.guest?" checked":"")+"> 🌐 អនុញ្ញាតឱ្យសិស្សក្រៅប្រព័ន្ធវាយឈ្មោះខ្លួនឯង (Guest Mode)</label><span class=note style='margin:0'>សិស្សភ្ញៀវវាយឈ្មោះពេញ · មានស្លាក [ភ្ញៀវ] ក្នុងលទ្ធផល · ជា «តេស្តទូទៅ» ជានិច្ច (មិនចូលពិន្ទុប្រចាំខែ) · ត្រូវការការការពារ v2</span></div>"+
    "<div class=bar><label>ប្រភេទតេស្ត៖</label><select id=qmK"+(mk.guest?" disabled":"")+">"+Object.keys(KIND).map(function(k){return"<option value="+k+(k===mk.kind?" selected":"")+">"+KIND[k]+"</option>"}).join("")+"</select>"+
    (mk.kind!=="g"?"<label>ខែ៖</label><input id=qmM type=month value='"+(mk.mo||curMo())+"' style='width:160px;flex:0 0 160px'><span class=note style='margin:0'>📌 ពិន្ទុនឹងចូល «🗓️ ពិន្ទុប្រចាំខែ › "+(mk.kind==="c"?"ប្រឡងបិទ» ដោយស្វ័យប្រវត្តិ (បំប្លែងតាមពិន្ទុអតិបរមា · គ្រូកែបាន)":KIND[mk.kind]+"» ដោយស្វ័យប្រវត្តិ")+"</span>":"<span class=note style='margin:0'>តេស្តទូទៅ មិនរាប់ចូលពិន្ទុសកម្មភាពប្រចាំខែទេ</span>")+(isMath()?"<button type=button data-qa=goexam style='margin-left:auto' title='វិញ្ញាសាសរសេរលើក្រដាស · បោះពុម្ព ឬមើលអនឡាញ'>📝 ប្រឡងទម្រង់បើក →</button>":"")+"</div>";
  if(!c){setBody(h+"<p class=note>សូមបង្កើតថ្នាក់ និងបញ្ចូលសិស្សជាមុន។</p>");return}
  if(!C){setBody(h+"<p class=note>ថ្នាក់ «"+esc(c.n)+"» មិនទាន់មានកម្មវិធីសិក្សា។</p>");return}
  if(!isMath()&&!lsOf(g).length){setBody(h+"<p class=note>📭 "+esc(sjName(qsj()))+" · ថ្នាក់ទី"+kn(g)+" មិនទាន់មានមេរៀន និងលំហាត់ទេ · បន្ថែមក្នុង «📚 ធនាគារលំហាត់» ជាមុន។</p>");return}
  var cnt={};pool.forEach(function(q){if(!inMk(q)&&mk.ls[q.ls])return;var k=q.ls+"_"+q.lv;cnt[k]=(cnt[k]||0)+1});
  if(!CNT[g])loadCnt(g);   /* មេរៀនមិនទាន់ធីក → បង្ហាញតែចំនួនសរុប (count) · ធីក → ទាញលំហាត់ ហើយបង្ហាញតាមកម្រិត */
  var grp={},order=[];Object.keys(C.LS).sort(function(a,b){return a-b}).forEach(function(n){var l=C.LS[n],k=chKey(l);if(!grp[k]){grp[k]=[];order.push(k)}grp[k].push(n)});
  h+="<div class=qm-grid><div class=card><h3>១. ជ្រើសមេរៀន</h3><div class=qm-ls>"+order.map(function(k){return"<div class=qm-ch><b>"+esc(k)+"</b>"+grp[k].map(function(n){
      var on=!!mk.ls[n],tot=on?(cnt[n+"_1"]||0)+(cnt[n+"_2"]||0)+(cnt[n+"_3"]||0):nLs(g,n);
      return"<label class=qm-l><input type=checkbox data-ml="+n+(on?" checked":"")+(tot||on||tot==null?"":" disabled")+"> "+esc(lsName(g,n).replace(/^ជំពូកទី\S+ · /,""))+" <small>("+(on?kn(cnt[n+"_1"]||0)+"·"+kn(cnt[n+"_2"]||0)+"·"+kn(cnt[n+"_3"]||0):tot==null?"…":kn(tot))+")</small></label>"+(on?ptBox(g,n,pool):"")}).join("")+"</div>"}).join("")+"</div>"+
    "<p class=note style='margin:6px 0 0'>(ចំនួន) = លំហាត់សរុបក្នុងមេរៀន · ពេលធីក → (ងាយ·មធ្យម·ពិបាក) · ធីកចំណុច ដើម្បីយកតែចំណុចដែលបានបង្រៀន (មិនធីក = ទាំងមេរៀន)</p></div>"+
   "<div class=card><h3>២. ចំនួនលំហាត់</h3>"+[1,2,3].map(function(v){
      var av=pool.filter(function(q){return inMk(q)&&q.lv===v}).length;
      return"<div class=qm-n><span class='qz-lv l"+v+"'>"+LV[v]+"</span><input type=number min=0 data-mn="+v+" value="+mk.n[v]+"><small>មាន "+kn(av)+"</small></div>"}).join("")+
    "<button type=button class=primary data-qa=shuffle style='width:100%;margin-top:10px'>🎲 ក្រឡុកលំហាត់</button></div></div>";
  if(mk.items){
    h+="<div class=card><h3>៣. វិញ្ញាសា ("+kn(mk.items.length)+" លំហាត់)</h3><div class=qz-list>"+mk.items.map(function(q,i){
      return"<div class=qz-q><div class=qz-qh><b>លំហាត់ទី"+kn(i+1)+"</b><span class='qz-lv l"+q.lv+"'>"+LV[q.lv]+"</span><span class=qz-ls>"+esc(lsName(q.g,q.ls))+"</span><span class=qz-by>"+audit(q)+"</span><button type=button data-qe='"+q.by+"|"+q.id+"' title='កែសម្រួលលំហាត់នេះ (មុនបើកតេស្ត)'>✏️</button></div><div class=qz-qt>"+tx(q.q)+"</div>"+
        (q.t==="mc"?"<ol class=qz-ch type=A>"+q.ch.map(function(c2,j){return"<li"+(j===+q.a?" class=ok":"")+">"+tx(c2)+"</li>"}).join("")+"</ol>":"<div class=qz-num>ចម្លើយ៖ <b>"+tx(q.a)+"</b></div>")+"</div>"}).join("")+"</div>"+
      "<div class=bar style='margin-top:10px'><button type=button data-qa=shuffle>🎲 ក្រឡុកម្ដងទៀត</button><button type=button class=primary data-qa=open>🚀 បើកតេស្តឱ្យសិស្សធ្វើ</button></div>"+
      "<p class=note>សិស្សម្នាក់ៗទទួលបានលំដាប់លំហាត់ និងលំដាប់ជម្រើស ក ខ គ ឃ ខុសៗគ្នា ដើម្បីកុំឱ្យចម្លងគ្នា។</p></div>";
  }
  if(setBody(h))math($("qzBody"));
}
/* ចំណុចនៃមេរៀនដែលបានធីក៖ (ចំនួនលំហាត់តាមចំណុច) · មិនធីក = ទាំងមេរៀន */
function ptBox(g,n,pool){
  var P=ptsOf(g,n);if(!P.length)return"";
  var c={},s=mk.pt[n]||{},any=!!ptSel(n);pool.forEach(function(q){if(+q.ls===+n){var k=+q.pt||0;c[k]=(c[k]||0)+1}});
  var row=function(p,t,cl){return"<label class='qm-pt"+(cl?" "+cl:"")+"'><input type=checkbox data-mp='"+n+"|"+p+"'"+(s[p]?" checked":"")+"> "+t+" <small>("+kn(c[p]||0)+")</small></label>"};
  return"<div class=qm-pts><small class=note style='margin:0'>"+(any?"🎯 យកតែចំណុចដែលធីក":"📘 យកទាំងមេរៀន · ធីកចំណុចដែលបានបង្រៀន")+"</small>"+
    P.map(function(x){return row(x[0],kn(x[0])+". "+esc(x[1]))}).join("")+(c[0]?row(0,"⚠️ លំហាត់មិនទាន់កំណត់ចំណុច","qm-pt0"):"")+"</div>";
}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function doShuffle(){
  var cl=myClasses(mk.tid),c=cl[mk.ci],g=c&&XC.gc(c);if(!c)return;
  if(!Object.keys(mk.ls).some(function(k){return mk.ls[k]})){alert("សូមជ្រើសមេរៀនយ៉ាងតិចមួយ");return}
  var pool=allQ().filter(function(q){return q.g===g&&inMk(q)}),out=[],short=[];
  [1,2,3].forEach(function(v){var a=shuffle(pool.filter(function(q){return q.lv===v})),n=+mk.n[v]||0;if(a.length<n)short.push(LV[v]+" ខ្វះ "+kn(n-a.length));out=out.concat(a.slice(0,n))});
  if(!out.length){alert("គ្មានលំហាត់ត្រូវនឹងការជ្រើសទេ");return}
  if(short.length)notify("⚠️ "+short.join(" · "));
  mk.items=out;renderMake();
}
var opening=false;
function openTest(){
  if(opening)return;opening=true;   /* ការពារចុចពីរដង → តេស្តស្ទួន */
  var fin=function(){opening=false};
  Promise.all([loadTests(true),rulesV2()]).then(function(r){openTest2.v2=r[1];return openTest2()}).then(fin,function(e){fin();console.error(e);alert("មិនអាចបើកតេស្តបានទេ · សូមពិនិត្យអ៊ីនធឺណិត")});
}   /* ទាញថ្មី ដើម្បីពិនិត្យតេស្តលើកទី១/ទី២ ជាន់គ្នាឱ្យត្រឹមត្រូវ */
/* ---------- 🔒 សុវត្ថិភាពតេស្ត (v2) ----------
   Rules ថ្មី (st/ · rcpt/) បាន Publish? → អាន st/_probe បាន (គ្រូ) → បង្កើតតេស្ត v2 · មិនទាន់ → v1 ដូចមុន (កុំឱ្យសិស្សជាប់)
   v2៖ សិស្សចាប់ផ្ដើម = st/{t}_{សិស្ស} (ឧបករណ៍មួយ · លេខកូដចូល · ម៉ោង Server) · ផ្ញើ = subs + rcpt */
var v2P=null,pcOf={},namesOf={},itemsOf={},stl=[],stUn=null,rcp={},rcpUn=null;
/* ⏱ រយៈពេលពី Server (rcpt.at − st.at · ទាំងពីរ = request.time) ធៀបនឹង subs.dur ពីឧបករណ៍សិស្ស */
var DUR_GAP=30,DUR_FAST=5;   /* ខុសគ្នា > ៣០ វិនាទី · លឿនជាង ៥ វិនាទី/លំហាត់ */
function tsMs(v){return!v?NaN:v.toMillis?v.toMillis():v.toDate?v.toDate().getTime():v.seconds!=null?v.seconds*1000:NaN}
function srvDur(stAt,rcAt){var d=(tsMs(rcAt)-tsMs(stAt))/1000;return d>=0?Math.round(d):null}
function durCheck(srv,cli,n){
  if(srv==null)return{gap:false,fast:false};
  var c=typeof cli==="number"?cli:null;
  return{gap:c!=null&&Math.abs(srv-c)>DUR_GAP,fast:n>0&&Math.max(srv,c||0)<n*DUR_FAST};
}
function mmss(s){return kn(Math.floor(s/60))+":"+kn(("0"+s%60).slice(-2))}
function durCell(t,s,n){
  var cli=s.dur?kn(Math.round(s.dur/60))+" នាទី":"";
  if((t.v||1)<2)return cli;
  var x=stl.filter(function(a){return a.sid===s.sid})[0],srv=x?srvDur(x.at,rcp[s.sid]):null;
  if(srv==null)return cli;
  var f=durCheck(srv,s.dur,n);
  return cli+"<br><small title='Server = ពីពេលចាប់ផ្ដើម ដល់ពេលចម្លើយមកដល់ (ការរង់ចាំអ៊ីនធឺណិតក៏រាប់ដែរ)'>🖥 "+mmss(srv)+"</small>"+
    (f.gap?"<br><small style='color:#b91c1c'>⚠️ ខុសពីឧបករណ៍</small>":"")+(f.fast?"<br><small style='color:#b91c1c'>⚠️ លឿនខុសធម្មតា</small>":"");
}
function rulesV2(){if(!v2P)v2P=dGet("st","_probe").then(function(){return true},function(){v2P=null;return false});return v2P}
function genPc(){var a=new Uint32Array(1);(window.crypto||window.msCrypto).getRandomValues(a);return String(100000+a[0]%900000)}
function openTest2(){
  var cl=myClasses(mk.tid),c=cl[mk.ci];if(!c||!mk.items)return Promise.resolve();
  /* 🔒 ពិនិត្យការការពារ v2 មិនបាន → មិនបង្កើតតេស្តទេ (មុននេះធ្លាក់ទៅ v1 ដែលគ្មានលេខកូដ) · rulesV2() សាកម្ដងទៀតពេលចុចលើកក្រោយ */
  if(!openTest2.v2){alert("មិនអាចបើកតេស្តបានទេ ព្រោះពិនិត្យការការពារតេស្តមិនបាន។\n\nសូមពិនិត្យអ៊ីនធឺណិត ហើយចុចម្ដងទៀត។ បើនៅតែមិនបាន សូម Admin Publish firestore.rules កំណែថ្មី។");return Promise.resolve()}
  var id=uid().slice(-8),items=mk.items.map(function(q){var o={id:q.id,t:q.t,q:q.q};if(q.t==="mc")o.ch=q.ch;if(q.fg)o.fg=q.fg;if(q.im)o.im=1;return o}),keys={};
  mk.items.forEach(function(q){keys[q.id]=q.t==="mc"?{t:"mc",a:+q.a}:{t:"num",a:String(q.a)};if(q.sl)keys[q.id].s=String(q.sl).slice(0,4000)});
  if(STID.dups(c).length){alert("មិនអាចបើកតេស្តបានទេ ព្រោះមាន ID សិស្សជាន់គ្នាក្នុងថ្នាក់ "+c.n+"៖\n"+STID.dupText(c)+"\n\nសូមកែ ID នៅផ្ទាំង «សិស្ស និងអវត្តមាន» ជាមុន។");return Promise.resolve()}
  var SK=STID.sids(c),names=c.st.map(function(s,i){return{k:SK[i],n:s.n}});
  var guest=!!($("qmGu")&&$("qmGu").checked)||!!mk.guest;
  var kind=(c.isExternal||guest)?"g":(mk.kind||"g"),mo=kind==="g"?"":(($("qmM")||{}).value||curMo());
  var dup=kind==="g"?null:tests.filter(function(t){return t.o===mk.tid&&t.cls===c.n&&t.kind===kind&&t.mo===mo})[0];
  if(dup&&!confirm("ថ្នាក់ "+c.n+" មាន «"+KIND[kind]+"» "+moName(mo)+" រួចហើយ («"+dup.title+"»)។\n\nបើបង្កើតថ្មី ពិន្ទុប្រចាំខែនឹងប្រើតេស្តថ្មីនេះជំនួស ហើយតេស្តចាស់ក្លាយជា «តេស្តទូទៅ»។ បន្តទេ?"))return Promise.resolve();
  var dur=Math.round(+$("qmD").value||0),endMs=Date.now()+((+dur||60)+30)*60000;
  var T={o:mk.tid,title:$("qmTi").value.trim()||("តេស្ត "+c.n),cls:c.n,g:XC.gc(c),ext:!!c.isExternal,dur:dur,endMs:endMs,lx:+(($("qmX")||{}).value||0),open:true,names:names,items:items,cr:new Date().toISOString(),kind:kind,mo:mo};
  if(guest)T.guest=true;
  if(!isMath())T.sj=qsj();
  var pc=mk.pc?genPc():"";T.v=2;T.pc=!!pc;
  if(dup)window.FB.updateDoc(window.FB.doc(window.db,"tests",dup.id),{kind:"g",mo:""}).catch(function(){});
  var FB=window.FB;
  /* 🔍 m = {លំហាត់:[មេរៀន,ចំណុច]} សម្រាប់វិភាគការសិក្សា (ក្នុង tkeys · តែគ្រូអានបាន) · នៅប្រើបាន ទោះលំហាត់ត្រូវលុបពីធនាគារ */
  var tags={};mk.items.forEach(function(q){tags[q.id]=[+q.ls||0,+q.pt||0]});
  var kd={o:mk.tid,a:JSON.stringify(keys),m:JSON.stringify(tags)};if(pc)kd.pc=pc;
  /* 🔒 មានលេខកូដ → បញ្ជីឈ្មោះមិននៅក្នុង tests (ឯកសារសាធារណៈ)៖ tkeys.names (គ្រូ · Rules) + tq/{តេស្ត}_{លេខកូដ} (សិស្ស) */
  if(pc){kd.names=names;kd.items=items;delete T.names;T.items=items.map(function(q){var o={id:q.id,t:q.t};if(q.im)o.im=1;return o})}   /* អត្ថបទសំណួរ ក៏លាក់ដូចឈ្មោះ */
  var W=[FB.setDoc(FB.doc(window.db,"tests",id),T),FB.setDoc(FB.doc(window.db,"tkeys",id),kd)];
  if(pc)W.push(FB.setDoc(FB.doc(window.db,"tq",id+"_"+pc),{o:mk.tid,t:id,names:names,items:items}));
  return Promise.all(W).then(function(){
    /* រូបភាពលំហាត់ → timg/{តេស្ត}_{លំហាត់} (សិស្សអានបានពេលតេស្តបើក) */
    return Promise.all(mk.items.filter(function(q){return q.im}).map(function(q){return qimg(qid(q.by,q.id)).then(function(u){if(u)return FB.setDoc(FB.doc(window.db,"timg",id+"_"+q.id),{t:id,o:mk.tid,d:u})})}));
  }).then(function(){
    /* តេស្តបានរក្សាទុករួច → ជំហានបន្ទាប់នីមួយៗមិនត្រូវបំបាក់ការបង្ហាញតំណ/QR ឡើយ */
    mk.items=null;QV="res";curTest=Object.assign({id:id},T,{names:names,items:items});namesOf[id]=names;itemsOf[id]=items;if(pc)pcOf[id]=pc;if(dup){dup.kind="g";dup.mo=""}tests.unshift(curTest);
    try{watchSubs(curTest)}catch(x){console.error("watchSubs:",x)}
    try{renderQuiz()}catch(x){console.error("renderQuiz:",x)}
    try{showLink(id)}catch(x){console.error("showLink:",x);alert("តេស្តបានបើករួច · តំណ៖ "+testLink(id))}
    notify("បានបើកតេស្ត");
  }).catch(function(e){console.error(e);alert(e&&e.code==="permission-denied"?"គ្មានសិទ្ធិ។ សូមប្រាប់ Admin ឱ្យ Publish firestore.rules កំណែថ្មី។":"មិនអាចបើកតេស្តបានទេ")});
}
function drawQR(el,u,w){
  if(!el)return;el.innerHTML="";
  (window.QRCode?Promise.resolve():loadJs("https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js")).then(function(){if(el.isConnected)new QRCode(el,{text:u,width:w,height:w})})
    .catch(function(){if(el.isConnected){el.innerHTML="<small style='color:#b45309'>⚠️ មិនអាចបង្កើត QR បានទេ · ចម្លងតំណខាងក្រោមផ្ញើឱ្យសិស្សបាន · <button type=button class=qz-qrr>🔄 ព្យាយាមម្ដងទៀត</button></small>";var b=el.querySelector(".qz-qrr");if(b)b.onclick=function(){drawQR(el,u,w)}}});
}
function openDlg(d){if(d.open)d.close();d.showModal()}
function showLinkUrl(u,title){
  var d=$("qzLink2");if(!d){d=document.createElement("dialog");d.id="qzLink2";document.body.appendChild(d)}
  d.innerHTML="<div class=dlgb style='text-align:center;min-width:320px'><h2 style='margin:0 0 8px'>"+esc(title)+"</h2><div id=qzQR2 class=qz-qr></div><input value='"+esc(u)+"' readonly style='text-align:center;margin:10px 0' onclick='this.select()'><div class=bar style='justify-content:center'><button type=button id=qzX2>បិទ</button></div><p class=note>ឱ្យសិស្សស្កេន QR ហើយជ្រើសឈ្មោះខ្លួន។</p></div>";
  $("qzX2").onclick=function(){d.close()};openDlg(d);drawQR($("qzQR2"),u,220);
}
function showLink(id){
  var d=$("qzLink");if(!d){d=document.createElement("dialog");d.id="qzLink";document.body.appendChild(d)}
  var u=testLink(id),tt=tests.filter(function(x){return x.id===id})[0];
  d.innerHTML="<div class=dlgb style='text-align:center;min-width:320px'><h2 style='margin:0 0 8px'>🔗 តំណតេស្តសម្រាប់សិស្ស</h2><div id=qzQR class=qz-qr></div>"+
    "<input id=qzU value='"+esc(u)+"' readonly style='text-align:center;margin:10px 0'><div class=bar style='justify-content:center'><button type=button class=primary id=qzCp>📋 ចម្លងតំណ</button><button type=button id=qzX>បិទ</button></div>"+
    (pcOf[id]?"<div class=qz-pc>🔑 លេខកូដចូល <b>"+esc(pcOf[id])+"</b><small>សរសេរលើក្ដារខៀន ពេលចាប់ផ្ដើមតេស្តក្នុងថ្នាក់ · កុំផ្ញើតាមក្រុម Telegram</small></div>":"")+
    (tt&&tt.open===false?"<p class=note style='color:#b45309'>🔒 តេស្តនេះបិទហើយ · សិស្សបើកតំណបាន ប៉ុន្តែមិនអាចផ្ញើទៀតទេ (ចុច «បើក» នៅទំព័រលទ្ធផលដើម្បីអនុញ្ញាតឡើងវិញ)</p>":"")+
    "<p class=note>ឱ្យសិស្សស្កេន QR ឬបើកតំណ ហើយជ្រើសឈ្មោះខ្លួន។</p></div>";
  $("qzX").onclick=function(){d.close()};
  $("qzCp").onclick=function(){var i=$("qzU");i.select();try{navigator.clipboard.writeText(u)}catch(x){document.execCommand("copy")}notify("បានចម្លងតំណ")};
  openDlg(d);drawQR($("qzQR"),u,200);
}

/* ===================== 📊 លទ្ធផលតេស្ត ===================== */
/* បញ្ជីតេស្ត៖ ទាញម្ដង ហើយចងចាំ (tests/ មានខ្លឹមសារលំហាត់ពេញ → ធ្ងន់) · កែ/លុប/បង្កើត → ធ្វើបច្ចុប្បន្នភាពក្នុង memory · 🔄 = ទាញថ្មី · ចាកចេញ → លុបចោល */
var tOK=false,tErr="",tReg=null,tP=null,TLIM=60,tMore=false;   /* Admin៖ ទាញតេស្តថ្មីៗ TLIM ដំបូង (tests/ មានខ្លឹមសារពេញ) · «ផ្ទុកបន្ថែម» +៦០ */
function loadTests(force){
  if(tOK&&!force)return Promise.resolve();
  if(tP)return tP;
  if(window.unsubs&&tReg!==window.unsubs){tReg=window.unsubs;unsubs.push(function(){tOK=false;tErr="";tests=[];tP=null})}
  tP=qGet("tests",isAdm()?null:["o","==",who.id],isAdm()?{ob:["cr","desc"],lim:TLIM}:null).then(function(sn){var a=[];tMore=isAdm()&&sn.size>=TLIM;sn.forEach(function(d){a.push(Object.assign({id:d.id},d.data()))});a.sort(function(x,y){return(y.cr||"").localeCompare(x.cr||"")});tests=a;tErr="";
      /* 🔒 តេស្តរបស់ខ្លួនដែលផុតម៉ោងយូរហើយ → បិទនៅពីក្រោយ (script.js AUTOCLOSE) */
      if(window.AUTOCLOSE)AUTOCLOSE.list("tests",a).then(function(n){if(n&&QV==="res"&&!curTest)renderRes()})})
    .catch(function(e){console.error(e);tErr="មិនអាចផ្ទុកបញ្ជីតេស្តបានទេ · សូមពិនិត្យអ៊ីនធឺណិត"})
    .then(function(){tOK=true;tP=null});
  return tP;
}
function grade(t){
  var K=keyOf[t.id]||{};
  return subs.map(function(s){
    var sc=0;t.items.forEach(function(q){var k=K[q.id];if(k&&correct({t:k.t,a:k.a},s.a&&s.a[q.id]))sc++});
    return{s:s,sc:sc,n:t.items.length,p:t.items.length?sc/t.items.length*100:0};
  }).sort(function(a,b){return b.sc-a.sc||tCmp(a,b)||String(a.s.sn).localeCompare(String(b.s.sn),"km")});
}
/* ===================== 🎓 Certificate (cert.js · ផ្ទុកតាមតម្រូវការ) =====================
   (លក្ខខណ្ឌលម្អិតនៅខាងក្រោម · ពិន្ទុស្មើគ្នា = ចំណាត់ថ្នាក់ដូចគ្នា + tie)
   ត្រូវការចម្លើយត្រឹមត្រូវផ្ទុករួច (keyOf) បើមិនដូច្នោះពិន្ទុជា ០ ទាំងអស់ */
var certP=null;
function certLoad(){
  if(window.CERT)return Promise.resolve();
  if(certP)return certP;
  certP=new Promise(function(ok,no){var s=document.createElement("script");s.src="cert.js?v=13";s.onload=ok;s.onerror=function(){certP=null;no(new Error("cert.js"))};document.body.appendChild(s)});
  return certP;
}
/* 🔒 Certificate = ពានរង្វាន់ពិសេស មិនមែនចេញគ្រប់តេស្តទេ · លក្ខខណ្ឌតឹង៖
   ១) គ្រូត្រូវបើកដោយដៃក្នុងតេស្តនោះ (checkbox · លំនាំដើម = បិទ · ចងចាំក្នុងឧបករណ៍ certOn_{id})
   ២) តេស្តត្រូវបិទហើយ (លទ្ធផលចុងក្រោយ) · មានយ៉ាងតិច CERT_MIN_Q លំហាត់ · សិស្សផ្ញើយ៉ាងតិច CERT_MIN_N នាក់ · ចម្លើយត្រឹមត្រូវផ្ទុករួច
   ៣) កាត់សិស្សមានសញ្ញាសង្ស័យ (ផ្ញើស្វ័យប្រវត្តិដោយចាកចេញ · ចាកចេញ > ២ ដង · ចម្លង/បិទភ្ជាប់) ចេញ មុនរាប់ចំណាត់ថ្នាក់
   ៤) ខ្សែពិន្ទុជាប់ ≥ CERT_PCT_MIN% (លំនាំដើម ៨០%) · ចំណាត់ថ្នាក់ទី១–៣ ត្រូវ ≥ max(ខ្សែ, CERT_PCT_MIN)% ហើយមិនលើស CERT_RANK_MAX នាក់ (ស្មើគ្នាច្រើនពេក = មិនចេញ «ជ័យលាភី») */
var CERT_PCT_MIN=70,CERT_PCT_DEF=80,CERT_MIN_Q=10,CERT_MIN_N=5,CERT_RANK_MAX=5;
function certPct(){var v=NaN;try{v=parseFloat(localStorage.getItem("certPct"))}catch(x){}return isFinite(v)&&v>=CERT_PCT_MIN&&v<=100?v:CERT_PCT_DEF}
function certOn(t){try{return!!t&&localStorage.getItem("certOn_"+t.id)==="1"}catch(x){return false}}
function certBad(s){return!!(s.ax||(s.lv||0)>2||(s.cp||0)>0)}
function certGate(t,R){   /* → "" បើអាចចេញបាន · បើមិនដូច្នោះ ហេតុផល */
  if(!t||!t.items)return"គ្មានតេស្ត";
  if(!Object.keys(keyOf[t.id]||{}).length)return"ចម្លើយត្រឹមត្រូវមិនទាន់ផ្ទុក";
  if(t.items.length<CERT_MIN_Q)return"តេស្តត្រូវមានយ៉ាងតិច "+kn(CERT_MIN_Q)+" លំហាត់";
  if(t.open)return"ត្រូវបិទតេស្តជាមុន (លទ្ធផលចុងក្រោយ)";
  if(R.length<CERT_MIN_N)return"ត្រូវមានសិស្សផ្ញើយ៉ាងតិច "+kn(CERT_MIN_N)+" នាក់";
  return"";
}
/* ⏱️ ពេលវេលា៖ s.dur = វិនាទីដែលសិស្សប្រើជាក់ស្តែង (១–៨៦៤០០) · t.dur = នាទីសរុបរបស់តេស្ត · គ្មាន/មិនត្រឹមត្រូវ = មិនស្គាល់ (null)
   ពិន្ទុស្មើគ្នា → អ្នកប្រើពេលតិចជាងឈ្នះ · មិនស្គាល់ពេល = ក្រោយអ្នកស្គាល់ពេល · «ស្មើគ្នា» = ពិន្ទុស្មើ + ពេលស្មើ (វិនាទីដូចគ្នា ឬមិនស្គាល់ទាំងពីរ) */
function durOf(s){var d=s&&+s.dur;return isFinite(d)&&d>0&&d<=86400?Math.round(d):null}
function tCmp(x,y){var a=durOf(x.s),b=durOf(y.s);if(a===b)return 0;if(a==null)return 1;if(b==null)return-1;return a-b}   /* <0 = x លឿនជាង */
function better(x,y){return x.sc!==y.sc?x.sc>y.sc:tCmp(x,y)<0}
function sameRank(x,y){return x.sc===y.sc&&tCmp(x,y)===0}
function certKind(t,R){   /* → [{r,rank,kind,tie}] តាមលំដាប់ R (ពិន្ទុធំ → តូច) · [] បើមិនបើក ឬមិនដល់លក្ខខណ្ឌតេស្ត */
  if(!certOn(t)||certGate(t,R))return[];
  var pc=certPct(),C=R.filter(function(r){return!certBad(r.s)});   /* ចំណាត់ថ្នាក់រាប់ក្នុងចំណោមសិស្សស្អាតតែប៉ុណ្ណោះ */
  var rm=Math.max(pc,CERT_PCT_MIN),L=C.map(function(r){
    var rank=1+C.filter(function(x){return better(x,r)}).length;
    return{r:r,rank:rank,kind:r.sc>0&&rank<=3&&r.p>=rm?"rank":(r.p>=pc?"pass":""),tie:C.filter(function(x){return x!==r&&sameRank(x,r)}).length>0};
  });
  if(L.filter(function(e){return e.kind==="rank"}).length>CERT_RANK_MAX)L.forEach(function(e){if(e.kind==="rank")e.kind=e.r.p>=pc?"pass":""});
  return L.filter(function(e){return e.kind});
}
function certItem(t,e){
  var r=e.r,d=r.s.at?new Date(String(r.s.at).replace(" ","T")):null;
  return{subj:subjOf(t.o)==="math"?"":subjOf(t.o),name:r.s.sn,cls:t.cls,title:t.title,score:r.sc,max:r.n,kind:e.kind,rank:e.rank,tie:!!e.tie,pass:certPct(),dur:durOf(r.s),limit:+t.dur>0?+t.dur:0,id:window.CERT.id(t.id,r.s.sid,r.sc,r.n),
    date:window.CERT.dateKh(d&&!isNaN(d)?d:new Date())}
}
function certPrint(sid){
  var t=curTest;if(!t)return;var R=grade(t),L=certKind(t,R);
  if(sid)L=L.filter(function(e){return e.r.s.sid===sid});
  if(!L.length){notify(certOn(t)&&certGate(t,R)?"🔒 "+certGate(t,R):sid?"សិស្សនេះមិនទាន់ដល់លក្ខខណ្ឌ Certificate ទេ":"មិនមានសិស្សដល់លក្ខខណ្ឌ Certificate ទេ (ពិនិត្យខ្សែពិន្ទុ)");return}
  if(!sid&&L.length>1&&!confirm("បោះពុម្ព Certificate សរុប "+kn(L.length)+" សន្លឹក (១ សិស្ស = ១ សន្លឹក)?"))return;
  certLoad().then(function(){return window.CERT.print(L.map(function(e){return certItem(t,e)}))})
    .catch(function(){notify("⚠️ មិនអាចផ្ទុក Certificate បានទេ · សូមពិនិត្យអ៊ីនធឺណិត")});
}
/* សិស្សផ្ញើច្រើននាក់ក្នុងពេលតែមួយ → គូរតារាង + KaTeX ឡើងវិញតែម្ដង (រង់ចាំ ០.៨ វិនាទី) មិនមែនម្ដងក្នុងមួយសិស្ស */
var resT=0;
function resSoon(t,now){clearTimeout(resT);var go=function(){if(QV==="res"&&curTest===t){var y=window.scrollY;renderRes();window.scrollTo(0,y)}};if(now)go();else resT=setTimeout(go,800)}
/* ម៉ោងរក្សាទុកជា UTC → បង្ហាញតាមម៉ោងឧបករណ៍ «YYYY-MM-DD HH:MM» */
function locT(v){if(!v)return"";var d=new Date(v);if(isNaN(d))return String(v);var p=function(n){return(n<10?"0":"")+n};return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+" "+p(d.getHours())+":"+p(d.getMinutes())}
function noText(t){return(t.items||[]).some(function(q){return q.q==null})}
function watchSubs(t){
  if(subUn){subUn();subUn=null}if(stUn){stUn();stUn=null}if(rcpUn){rcpUn();rcpUn=null}clearTimeout(resT);subs=[];stl=[];rcp={};if(!t)return;
  var FB=window.FB,first=true;
  if(!t.names&&namesOf[t.id])t.names=namesOf[t.id];
  if(itemsOf[t.id])t.items=itemsOf[t.id];
  if(!keyOf[t.id]||!t.names||noText(t))dGet("tkeys",t.id).then(function(d){var v=d.data()||{};if(v.pc)pcOf[t.id]=v.pc;if(v.names&&!t.names)t.names=namesOf[t.id]=v.names;if(v.items)t.items=itemsOf[t.id]=v.items;try{keyOf[t.id]=JSON.parse(v.a)}catch(x){keyOf[t.id]={}}resSoon(t,true)}).catch(function(){});
  /* v2៖ សិស្សដែលកំពុងធ្វើ (st/) → «⏳ កំពុងធ្វើ» · គ្រូអនុញ្ញាតឱ្យធ្វើម្ដងទៀតបាន */
  if((t.v||1)>=2)stUn=FB.onSnapshot(FB.query(FB.collection(window.db,"st"),FB.where("t","==",t.id)),function(sn){var a=[];sn.forEach(function(d){a.push(d.data())});stl=a;resSoon(t,false)},function(e){console.warn("st:",e)});
  /* បង្កាន់ដៃ (rcpt) → ម៉ោងចម្លើយមកដល់ Server · ឯកសារនីមួយៗអានតែម្ដង */
  if((t.v||1)>=2)rcpUn=FB.onSnapshot(FB.query(FB.collection(window.db,"rcpt"),FB.where("t","==",t.id)),function(sn){var m={};sn.forEach(function(d){m[String(d.id).slice(t.id.length+1)]=d.data().at});rcp=m;resSoon(t,false)},function(e){console.warn("rcpt:",e)});
  /* បង្ហាញភ្លាមតាម REST · បន្ទាប់មក onSnapshot តាមដានសិស្សផ្ញើថ្មី */
  /* ⚡ Quota៖ Listener អានរួចហើយ → REST តែពេល Listener យឺត (> ២ វិនាទី) កុំអានដដែលពីរដង */
  setTimeout(function(){if(!first||curTest!==t)return;qGet("subs",["t","==",t.id]).then(function(sn){if(!first||curTest!==t)return;var a=[];sn.forEach(function(d){a.push(d.data())});subs=a;resSoon(t,true)}).catch(function(){})},2000);
  subUn=FB.onSnapshot(FB.query(FB.collection(window.db,"subs"),FB.where("t","==",t.id)),function(sn){
    var a=[];sn.forEach(function(d){a.push(d.data())});subs=a;resSoon(t,first);first=false;autoDrive(t);
  },function(e){console.error("subs:",e)});
}
function stTime(at,addMin){var d=at&&at.toDate?at.toDate():at&&at.seconds?new Date(at.seconds*1000):null;if(!d)return"…";if(addMin)d=new Date(d.getTime()+addMin*60000);return kn(("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2))}
/* អនុញ្ញាតឱ្យធ្វើម្ដងទៀត៖ លុប subs + rcpt + st របស់សិស្សម្នាក់ (នីមួយៗ catch ដាច់ដោយឡែក) */
function resetSt(t,sid){var FB=window.FB,k=t.id+"_"+sid,has=subs.some(function(x){return x.sid===sid});   /* គ្មាន subs → មិនលុប subs (ឯកសារមិនមាន → rules របស់គ្រូមិនម្ចាស់ Admin បដិសេធ) */
  return Promise.all(["subs","rcpt","st"].filter(function(c){return c!=="subs"||has}).map(function(c){return FB.deleteDoc(FB.doc(window.db,c,k)).catch(function(e){if(c==="subs"||(c==="st"&&e&&e.code==="permission-denied"))throw e;
    /* បង្កាន់ដៃនៅសល់ = សិស្សនៅតែជាប់ → ត្រូវរាយការណ៍ថាបរាជ័យ */
    if(c==="rcpt")return dGet(c,k).then(function(d){if(d.exists())throw e})})}))}
function setOpen(t,nx){var patch={open:nx};if(nx)patch.endMs=Date.now()+((+t.dur||60)+30)*60000;
  window.FB.updateDoc(window.FB.doc(window.db,"tests",t.id),patch).then(function(){t.open=nx;if(nx)t.endMs=patch.endMs;if(QV==="res"&&curTest===t)renderRes();notify(t.open?"បានបើកតេស្ត":"បានបិទតេស្ត — សិស្សមិនអាចផ្ញើបានទៀត")},function(e){alert("មិនអាចប្ដូរបានទេ · "+qErr(e))})}
function elapsed(at){var d=at&&at.toDate?at.toDate():at&&at.seconds?new Date(at.seconds*1000):null;if(!d)return"";var m=Math.max(0,Math.round((Date.now()-d.getTime())/60000));return m<60?kn(m)+" នាទីមុន":m<1440?kn(Math.floor(m/60))+" ម៉ោងមុន":kn(Math.floor(m/1440))+" ថ្ងៃមុន"}
/* ⚠️ ប្លុក «មិនបានផ្ញើ» ៖ ចាប់ផ្ដើមហើយ (st/) តែគ្មាន subs · តេស្តបិទ/ផុតម៉ោង */
function staleBlock(t,L){
  if(!L.length)return"";
  return"<div class=qr-stale><div class=qr-sth><b>⚠️ មិនបានផ្ញើចម្លើយ ("+kn(L.length)+" នាក់)</b><button type=button class=danger data-qa=resetall title='លុបការចាប់ផ្ដើមរបស់សិស្សទាំងនេះ ដើម្បីឱ្យចាប់ផ្ដើមថ្មីបាន'>🔄 អនុញ្ញាតឱ្យទាំងអស់ធ្វើម្ដងទៀត</button></div>"+
    "<p class=note style='margin:4px 0 8px'>ចាប់ផ្ដើមហើយ តែចម្លើយមិនបានដល់ Server។ មូលហេតុដែលអាចកើតមាន៖ ទូរស័ព្ទបិទ/អស់អ៊ីនធឺណិត · <b>តេស្តត្រូវបានបិទមុនសិស្សផ្ញើ</b> (Rules មិនទទួលពេលបិទ) · ផុតម៉ោង (+១០ នាទី)។ ចម្លើយអាចនៅរក្សាទុកក្នុងទូរស័ព្ទសិស្ស៖ ចុច «🔓 បើកតេស្តវិញ» ហើយឱ្យសិស្សបើកតំណម្ដងទៀត ទើបផ្ញើបាន។ បើចង់ឱ្យធ្វើថ្មី ចុច 🔄។</p>"+
    "<div class=qr-stl>"+L.map(function(x){return"<span class=qr-stc><b>"+esc(x.sn||x.sid)+"</b><small>"+esc(stTime(x.at))+" · "+esc(elapsed(x.at))+"</small><button type=button class=qr-rs data-qrs='"+esc(x.sid)+"' title='អនុញ្ញាតឱ្យធ្វើម្ដងទៀត'>🔄</button></span>"}).join("")+"</div></div>";
}
function renderRes(){
  var h="",TL=tests.filter(function(t){return tsj(t)===qsj()});
  if(!curTest){
    h="<div class=bar><b>តេស្តទាំងអស់ ("+kn(TL.length)+(tMore?"+":"")+")</b><button type=button data-qa=treload title='ទាញបញ្ជីតេស្តថ្មីពី Server'>🔄 ផ្ទុកឡើងវិញ</button>"+(tMore?"<button type=button data-qa=tmore>⬇️ ផ្ទុកបន្ថែម</button>":"")+"</div>"+
      (tErr?"<p class=cxwarn>⚠️ "+esc(tErr)+"</p>":"")+
      (TL.length?"<div class=qr-list>"+TL.map(function(t){return"<div class=qr-card><div><b>"+esc(t.title)+"</b><small>"+kindBadge(t)+" "+esc(t.cls)+" · "+kn(t.items.length)+" លំហាត់ · "+esc(locT(t.cr).slice(0,10))+(isAdm()?" · "+esc(tn(t.o)):"")+"</small></div>"+
      "<span class='qr-st "+(t.open?"on":"")+"'>"+(t.open?"🟢 កំពុងបើក":"⚪ បានបិទ")+"</span><button type=button class=primary data-qo="+t.id+">មើលលទ្ធផល</button></div>"}).join("")+"</div>"
      :"<p class=note>មិនទាន់មានតេស្តទេ។ ចូល «🧪 បង្កើតតេស្ត» ដើម្បីបង្កើត។</p>");
    setBody(h);return;
  }
  var t=curTest,R=grade(t),n=t.items.length,avg=R.length?R.reduce(function(s,r){return s+r.sc},0)/R.length:0,K=keyOf[t.id]||{};
  var done={},CK={};R.forEach(function(r){done[r.s.sid]=1});certKind(t,R).forEach(function(e){CK[e.r.s.sid]=1});
  var prog=stl.filter(function(x){return!done[x.sid]}),inP={};prog.forEach(function(x){inP[x.sid]=1});
  /* ⌛ ចាប់ផ្ដើមហើយ តែមិនទាន់ផ្ញើ ហើយតេស្តបានបិទ ឬផុតម៉ោង (ម៉ោង + ១០ នាទី) → មិនបង្ហាញ «កំពុងធ្វើ» ជាប់រហូតទៀត (ទូរស័ព្ទបិទ · ផ្ញើបរាជ័យ) */
  var nowMs=Date.now();function stale(x){var d=x.at&&x.at.toDate?x.at.toDate():x.at&&x.at.seconds?new Date(x.at.seconds*1000):null;return!t.open||(t.dur&&d&&nowMs>d.getTime()+(+t.dur+10)*60000)}
  var progLive=prog.filter(function(x){return!stale(x)}),progStale=prog.filter(stale);
  var miss=(t.names||[]).filter(function(x){return!done[x.k]&&!inP[x.k]}),v2=(t.v||1)>=2;
  h="<div class=bar><button type=button data-qa=back>‹ តេស្តទាំងអស់</button><b style='font-size:1.05rem'>"+esc(t.title)+"</b><span class=note style='margin:0'>"+esc(t.cls)+"</span>"+
    (t.guest?"<span class=qz-kind k-g title='តេស្តភ្ញៀវ · មិនចូលពិន្ទុប្រចាំខែ'>🌐 Guest</span>":"<select id=qrK title='ប្រភេទតេស្ត' style='width:auto;margin:0'>"+Object.keys(KIND).map(function(k){return"<option value="+k+((t.kind||"g")===k?" selected":"")+">"+KIND[k]+"</option>"}).join("")+"</select>")+
    ((t.kind||"g")!=="g"&&!t.guest?"<input id=qrM type=month value='"+(t.mo||curMo())+"' style='width:150px;margin:0'>":"")+
    "<button type=button data-qa=link>🔗 តំណ/QR</button><button type=button data-qa=toggle>"+(t.open?"🔒 បិទតេស្ត":"🔓 បើកតេស្តវិញ")+"</button>"+
    "<button type=button data-qa=csv>⬇️ Excel</button><span class=qr-cert title='Certificate = ពានរង្វាន់ពិសេស៖ បើកដោយដៃ · តេស្តបិទ · សិស្ស ≥ ៥ នាក់ · ≥ ១០ លំហាត់ · ខ្សែ ≥ ៧០%' style='display:inline-flex;gap:6px;align-items:center;flex-wrap:wrap'><label class=note style='margin:0'><input type=checkbox id=qrCo"+(certOn(t)?" checked":"")+"> 🎓 បើក Certificate</label>"+(certOn(t)?(certGate(t,R)?"<span class=note style='margin:0;color:#b45309'>🔒 "+esc(certGate(t,R))+"</span>":"<button type=button data-qa=cert>🎓 បោះពុម្ព ("+kn(certKind(t,R).length)+")</button><label class=note style='margin:0'>ខ្សែ ≥ <input id=qrCp type=number min="+CERT_PCT_MIN+" max=100 value='"+certPct()+"' style='width:60px;margin:0'>%</label>"):"")+"</span><button type=button class=primary data-qa=drive>💾 រក្សាទុកក្នុង Drive</button><button type=button class=danger data-qa=del>🗑️</button></div>"+
    (v2?"<div class=qr-sec>🔒 <b>តេស្តមានការការពារ</b> · មួយឈ្មោះ មួយឧបករណ៍ · ផ្ញើបានក្នុងរយៈពេលកំណត់"+(t.dur?" (+១០ នាទី)":"")+(t.pc?" · 🔑 លេខកូដចូល <b class=qz-pcb>"+esc(pcOf[t.id]||"…")+"</b>":"")+"</div>":"<div class=qr-sec off>ℹ️ តេស្តនេះបង្កើតមុនការការពារថ្មី (គ្មានលេខកូដ · គ្មានការកំណត់ឧបករណ៍)</div>")+
    "<div class=qr-kpi><div><b>"+kn(R.length)+"/"+kn((t.names||[]).length)+"</b>បានធ្វើ</div>"+(v2?"<div><b style='color:#d97706'>"+kn(progLive.length)+"</b>⏳ កំពុងធ្វើ</div>"+(progStale.length?"<div><b style='color:#b91c1c'>"+kn(progStale.length)+"</b>⚠️ មិនបានផ្ញើ</div>":""):"")+"<div><b>"+(n?kn((avg).toFixed(1)):"—")+"/"+kn(n)+"</b>មធ្យម</div><div><b>"+kn(R.filter(function(r){return r.p>=50}).length)+"</b>ជាប់ (≥៥០%)</div><div><b style='color:#b91c1c'>"+kn(R.filter(function(r){return r.s.lv||r.s.cp}).length)+"</b>🚩 សង្ស័យ</div><div id=qrDrv><b>"+(driveTok()?"✅":"—")+"</b>Drive ស្វ័យប្រវត្តិ</div></div>"+
    "<div class=wrap><table><thead><tr><th>ចំណាត់ថ្នាក់</th><th>ឈ្មោះសិស្ស</th><th>ពិន្ទុ</th><th>ភាគរយ</th><th>ពេលផ្ញើ</th><th>រយៈពេល</th><th title='ចាកចេញពីផ្ទាំងតេស្ត (ប្ដូរ Tab/កម្មវិធី) · ចម្លង/បិទភ្ជាប់'>🚩 សង្ស័យ</th><th></th></tr></thead><tbody>"+
    (R.length||progLive.length?R.map(function(r,i){return"<tr><td>"+kn(i+1)+"</td><td class=nm><button type=button class=qr-stb data-qst='"+esc(r.s.sid)+"' title='មើលក្រដាសកិច្ចការលម្អិតរបស់សិស្សនេះ'>"+esc(r.s.sn)+" <small>📄</small></button></td><td><b>"+kn(r.sc)+"/"+kn(r.n)+"</b></td><td><span class=pb><i style='width:"+r.p+"%'></i></span> "+r.p.toFixed(0)+"%</td><td>"+esc(locT(r.s.at).slice(5))+"</td><td>"+durCell(t,r.s,r.n)+"</td><td>"+acCell(r.s)+"</td><td><button type=button class=qr-rs data-qrs='"+esc(r.s.sid)+"' title='លុបចម្លើយរបស់សិស្សនេះ ហើយអនុញ្ញាតឱ្យធ្វើម្ដងទៀត' style='white-space:nowrap'>🔄 ឱ្យប្រឡងម្តងទៀត</button>"+(CK[r.s.sid]?" <button type=button class=qr-rs data-qcert='"+esc(r.s.sid)+"' title='បោះពុម្ព Certificate'>🎓</button>":"")+"</td></tr>"}).join("")+
      progLive.map(function(x){return"<tr class=qr-ip><td>⏳</td><td class=nm>"+esc(x.sn||x.sid)+"</td><td colspan=5>កំពុងធ្វើ · ចាប់ផ្ដើម "+esc(stTime(x.at))+(t.dur?" · ផុតម៉ោង "+esc(stTime(x.at,t.dur)):"")+"</td><td><button type=button class=qr-rs data-qrs='"+esc(x.sid)+"' title='អនុញ្ញាតឱ្យចាប់ផ្ដើមម្ដងទៀត (ឧ. ប្ដូរឧបករណ៍ ឬមានអ្នកផ្សេងប្រើឈ្មោះនេះ)'>🔄</button></td></tr>"}).join(""):"<tr><td colspan=8 class=empty>មិនទាន់មានសិស្សផ្ញើចម្លើយទេ។</td></tr>")+"</tbody></table></div>"+
    staleBlock(t,progStale)+(miss.length?"<p class=note>មិនទាន់ធ្វើ ("+kn(miss.length)+")៖ "+miss.map(function(x){return esc(x.n)}).join(" · ")+"</p>":"")+
    "<h3 style='margin:16px 0 8px'>📊 វិភាគតាមលំហាត់</h3><div class=qz-list>"+(noText(t)?"<p class=note>⏳ កំពុងផ្ទុកសំណួរ…</p>":t.items.map(function(q,i){return qBreak(t,q,i,K[q.id],R)}).join(""))+"</div>";
  if(setBody(h))math($("qzBody"));
}
/* ---------- 📊 វិភាគតាមលំហាត់ · ❌ បញ្ជីសិស្សធ្វើខុស · 📄 ក្រដាសកិច្ចការសិស្សម្នាក់ៗ ----------
   ទិន្នន័យ៖ subs.a[លំហាត់] = ចម្លើយដែលសិស្សរើស (MC = លេខជម្រើសដើម 0–3 មុនក្រឡុក · num = អត្ថបទ) · tkeys.a[លំហាត់] = {t,a,s?}
   s = ដំណោះស្រាយ (តេស្តថ្មី) · តេស្តចាស់ → រកក្នុងធនាគារលំហាត់តាម id (បើមាន) · ជម្រើសបង្ហាញជា A–D តាមលំដាប់ក្នុងធនាគារ (សិស្សឃើញក្រឡុក) */
var ABCD="ABCD",WOPEN={};
function ansOf(r,q){var a=r.s.a&&r.s.a[q.id];return a==null||a===""?null:String(a)}
function ansTx(q,a){if(a==null)return"<i class=qr-blank>— មិនបានឆ្លើយ —</i>";if(q.t==="mc"){var j=+a;return"<b>"+(ABCD[j]||"?")+".</b> "+tx((q.ch||[])[j]||"")}return"<b>"+tx(a)+"</b>"}
function solOf(q,k){if(k&&k.s)return k.s;var b=allQ().filter(function(x){return x.id===q.id&&x.sl})[0];return b?b.sl:""}
function isOk(q,k,a){return!!k&&correct({t:k.t,a:k.a},a)}
function qStat(q,k,R){var o={ok:[],bad:[],blank:[],dist:{}};R.forEach(function(r){var a=ansOf(r,q);if(a==null){o.blank.push(r);return}(isOk(q,k,a)?o.ok:o.bad).push(r);var d=q.t==="mc"?String(+a):normNum(a);o.dist[d]=(o.dist[d]||0)+1});return o}
function qBreak(t,q,i,k,R){
  var S=qStat(q,k,R),N=R.length,p=N?S.ok.length/N*100:0,W=S.bad.concat(S.blank),pc=function(n){return N?Math.round(n/N*100):0},h="";
  h+="<div class=qz-q data-qq='"+esc(q.id)+"'><div class=qz-qh><b>លំហាត់ទី"+kn(i+1)+"</b><span class=qr-rate style='--p:"+p+"%'>"+p.toFixed(0)+"% ត្រូវ</span></div><div class=qz-qt>"+tx(q.q)+"</div>"+(q.fg&&window.FIG?FIG.svg(q.fg):"")+
    "<div class=qr-cnt><span class=qr-ok>✅ ត្រូវ <b>"+kn(S.ok.length)+"</b> នាក់</span><span class=qr-bad>❌ ខុស <b>"+kn(S.bad.length)+"</b> នាក់</span>"+(S.blank.length?"<span class=qr-bl>⬜ មិនឆ្លើយ <b>"+kn(S.blank.length)+"</b> នាក់</span>":"")+"<span class=qr-of>ក្នុងចំណោម "+kn(N)+" នាក់</span></div>";
  if(q.t==="mc"){
    var top=-1,tn=0;(q.ch||[]).forEach(function(c,j){var n=S.dist[String(j)]||0;if(k&&+k.a!==j&&n>tn){tn=n;top=j}});
    h+="<div class=qr-dist>"+(q.ch||[]).map(function(c,j){if(!c)return"";var n=S.dist[String(j)]||0,ok=k&&+k.a===j;
      return"<div class='qr-dr"+(ok?" ok":j===top?" top":"")+"'><span class=qr-dl>"+ABCD[j]+"</span><span class=qr-dc>"+tx(c)+"</span><span class=qr-db><i style='width:"+pc(n)+"%'></i></span><span class=qr-dn>"+kn(n)+" នាក់ · "+kn(pc(n))+"%"+(ok?" ✓":j===top?" ⚠️ ច្រឡំច្រើនជាងគេ":"")+"</span></div>"}).join("")+"</div>";
  }else{
    var wr=Object.keys(S.dist).filter(function(v){return!isOk(q,k,v)}).sort(function(a,b){return S.dist[b]-S.dist[a]}).slice(0,5);
    h+="<div class=qr-dist><div class='qr-dr ok'><span class=qr-dl>✓</span><span class=qr-dc>ចម្លើយត្រូវ៖ <b>"+(k?tx(String(k.a)):"…")+"</b></span><span class=qr-db><i style='width:"+pc(S.ok.length)+"%'></i></span><span class=qr-dn>"+kn(S.ok.length)+" នាក់</span></div>"+
      wr.map(function(v,x){return"<div class='qr-dr"+(x?"":" top")+"'><span class=qr-dl>✗</span><span class=qr-dc>"+tx(v)+"</span><span class=qr-db><i style='width:"+pc(S.dist[v])+"%'></i></span><span class=qr-dn>"+kn(S.dist[v])+" នាក់"+(x?"":" ⚠️ ច្រើនជាងគេ")+"</span></div>"}).join("")+"</div>";
  }
  if(W.length){var wk=t.id+"_"+q.id;
    h+="<details class=qr-wd data-wk='"+esc(wk)+"'"+(WOPEN[wk]?" open":"")+"><summary>👁 មើលបញ្ជីសិស្សធ្វើខុស ("+kn(W.length)+" នាក់)</summary><div class=wrap><table class=qr-wt><thead><tr><th>ឈ្មោះសិស្ស</th><th>សិស្សរើស</th><th>ចម្លើយត្រូវ</th></tr></thead><tbody>"+
      W.map(function(r){return"<tr><td class=nm><button type=button class=qr-stb data-qst='"+esc(r.s.sid)+"' data-qsq='"+esc(q.id)+"'>"+esc(r.s.sn)+"</button></td><td class=qr-bad>"+ansTx(q,ansOf(r,q))+"</td><td class=qr-ok>"+(k?ansTx(q,String(k.a)):"…")+"</td></tr>"}).join("")+"</tbody></table></div></details>";}
  var sl=solOf(q,k),sk="s_"+t.id+"_"+q.id;if(sl)h+="<details class=qr-sd2 data-wk='"+esc(sk)+"'"+(WOPEN[sk]?" open":"")+"><summary>💡 ដំណោះស្រាយ</summary><div class=qr-sol>"+tx(sl)+"</div></details>";
  return h+"</div>";
}
/* 📄 ក្រដាសកិច្ចការលម្អិត៖ គ្រប់លំហាត់ (ត្រូវ/ខុស · សិស្សរើស · ចម្លើយត្រូវ · ដំណោះស្រាយ) · តម្រង «តែខុស» · ‹ › ប្ដូរសិស្ស */
var SDBAD=false;
function stDlg(sid,focus){
  var t=curTest;if(!t)return;if(noText(t)){notify("កំពុងផ្ទុកសំណួរ · សូមចុចម្ដងទៀត");return}var R=grade(t),ix=-1;R.forEach(function(r,i){if(r.s.sid===sid)ix=i});if(ix<0)return;
  var r=R[ix],K=keyOf[t.id]||{},d=$("qrSd");
  if(!d){d=document.createElement("dialog");d.id="qrSd";d.className="wide";document.body.appendChild(d);
    d.addEventListener("click",function(e){if(e.target===d){d.close();return}var b=e.target.closest("[data-sdg]");if(b){stDlg(b.dataset.sdg);return}if(e.target.id==="qrSdX")d.close()});
    d.addEventListener("change",function(e){if(e.target.id==="qrSdB"){SDBAD=e.target.checked;$("qrSdL").classList.toggle("only-bad",SDBAD)}})}
  var nb=0,rows=t.items.map(function(q,i){var k=K[q.id],a=ansOf(r,q),ok=a!=null&&isOk(q,k,a);if(!ok)nb++;var sl=solOf(q,k);
    return"<div class='qr-sq "+(ok?"ok":"bad")+"' id='qrSq_"+esc(q.id)+"'><div class=qz-qh><b>លំហាត់ទី"+kn(i+1)+"</b><span class=qr-mk>"+(ok?"✅ ត្រូវ":a==null?"⬜ មិនបានឆ្លើយ":"❌ ខុស")+"</span></div><div class=qz-qt>"+tx(q.q)+"</div>"+(q.fg&&window.FIG?FIG.svg(q.fg):"")+
      (q.t==="mc"?"<ol class=qr-ch>"+(q.ch||[]).map(function(c,j){if(!c)return"";var isK=k&&+k.a===j,isA=a!=null&&+a===j;return"<li class='"+(isK?"key ":"")+(isA?(isK?"me ok":"me bad"):"")+"'><b>"+ABCD[j]+".</b> "+tx(c)+(isA?" <em>← សិស្សរើស</em>":"")+(isK?" <em class=k>✓ ចម្លើយត្រូវ</em>":"")+"</li>"}).join("")+"</ol>"
        :"<div class=qr-na><span>សិស្សឆ្លើយ៖ "+ansTx(q,a)+"</span><span class=qr-ok>ចម្លើយត្រូវ៖ "+(k?ansTx(q,String(k.a)):"…")+"</span></div>")+
      (sl?"<details class=qr-sd2"+(ok?"":" open")+"><summary>💡 ដំណោះស្រាយ</summary><div class=qr-sol>"+tx(sl)+"</div></details>":"")+"</div>"}).join("");
  d.innerHTML="<div class=dlgb><div class=qr-sdh><button type=button data-sdg='"+(ix>0?esc(R[ix-1].s.sid):"")+"'"+(ix>0?"":" disabled")+" title='សិស្សមុន'>‹</button><div><h2 style='margin:0'>📄 "+esc(r.s.sn)+"</h2><small>"+esc(t.title)+" · ពិន្ទុ <b>"+kn(r.sc)+"/"+kn(r.n)+"</b> ("+r.p.toFixed(0)+"%) · ចំណាត់ថ្នាក់ទី"+kn(ix+1)+"/"+kn(R.length)+(r.s.dur?" · "+kn(Math.round(r.s.dur/60))+" នាទី":"")+"</small></div><button type=button data-sdg='"+(ix<R.length-1?esc(R[ix+1].s.sid):"")+"'"+(ix<R.length-1?"":" disabled")+" title='សិស្សបន្ទាប់'>›</button></div>"+
    "<label class=qr-flt><input type=checkbox id=qrSdB"+(SDBAD?" checked":"")+"> បង្ហាញតែសំណួរដែលធ្វើខុស ("+kn(nb)+")</label>"+
    "<div id=qrSdL class='qr-sdl"+(SDBAD?" only-bad":"")+"'>"+rows+(nb?"":"<p class='note qr-allok'>🎉 ត្រូវទាំងអស់</p>")+"</div></div>"+
    "<div class=dlgf><button type=button id=qrSdX>បិទ</button></div>";
  math(d);if(!d.open)d.showModal();
  var f=focus&&document.getElementById("qrSq_"+focus);if(f)setTimeout(function(){f.scrollIntoView({block:"center"});f.classList.add("flash");setTimeout(function(){f.classList.remove("flash")},2500)},50);else{var L=$("qrSdL");if(L)L.scrollTop=0;d.querySelector(".dlgb").scrollTop=0}
}
function acCell(s){   /* lv = ចាកចេញ (ដង) · lt = វិនាទី · cp = ចម្លង/បិទភ្ជាប់ · ax = ផ្ញើស្វ័យប្រវត្តិដោយសារចាកចេញ */
  if(s.lv==null&&s.cp==null)return"<span class=note style='margin:0'>—</span>";
  if(!s.lv&&!s.cp)return"<span style='color:#16a34a'>✓ ល្អ</span>";
  return"<b style='color:#b91c1c'>"+(s.lv?"🚩 ចាកចេញ "+kn(s.lv)+" ដង"+(s.lt?" ("+(s.lt>=60?kn(Math.round(s.lt/60))+" នាទី":kn(s.lt)+" វិ")+")":""):"")+(s.cp?(s.lv?" · ":"")+"📋 ចម្លង "+kn(s.cp):"")+"</b>"+(s.ax?"<br><small>⚠️ ផ្ញើស្វ័យប្រវត្តិ</small>":"");
}
function resRows(t){var R=grade(t);return[["ល.រ","ឈ្មោះសិស្ស","លេខសម្គាល់","ពិន្ទុ","សរុប","ភាគរយ","ពេលផ្ញើ","ចាកចេញ (ដង)","ចាកចេញ (វិនាទី)","ចម្លង/បិទភ្ជាប់","ផ្ញើស្វ័យប្រវត្តិ"]].concat(R.map(function(r,i){return[i+1,r.s.sn,r.s.sid,r.sc,r.n,r.p.toFixed(1)+"%",locT(r.s.at),r.s.lv||0,r.s.lt||0,r.s.cp||0,r.s.ax?"បាទ/ចាស":""]}))}

/* ===================== Google Drive ===================== */
var drv={tok:null,exp:0,cid:"",client:null};
function driveTok(){return drv.tok&&Date.now()<drv.exp?drv.tok:null}
function driveConnect(silent){
  return new Promise(function(ok,no){
    function go(){
      if(!drv.client)drv.client=google.accounts.oauth2.initTokenClient({client_id:drv.cid,scope:"https://www.googleapis.com/auth/drive.file",callback:function(r){
        if(r&&r.access_token){drv.tok=r.access_token;drv.exp=Date.now()+(+r.expires_in-60)*1000;drvBtn();drv.ok&&drv.ok(r.access_token)}else drv.no&&drv.no(r)}});
      drv.ok=ok;drv.no=no;drv.client.requestAccessToken({prompt:silent?"":"consent"});
    }
    var cfgP=drv.cid?Promise.resolve():window.FB.getDoc(window.FB.doc(window.db,"cfg","drive")).then(function(d){drv.cid=(d.exists()&&d.data().cid)||""});
    cfgP.then(function(){
      if(!drv.cid){no("nocid");return}
      (window.google&&google.accounts&&google.accounts.oauth2?Promise.resolve():loadJs("https://accounts.google.com/gsi/client")).then(go,no);
    },no);
  });
}
function drvBtn(){var b=$("qzDrive");if(b){b.textContent=driveTok()?"✅ Google Drive បានភ្ជាប់":"🔗 ភ្ជាប់ Google Drive";b.classList.toggle("on",!!driveTok())}}
function gapi(url,opt){opt=opt||{};opt.headers=Object.assign({Authorization:"Bearer "+drv.tok},opt.headers||{});return fetch(url,opt).then(function(r){if(!r.ok)throw new Error("Drive "+r.status);return r.json()})}
function driveFolder(){
  var k="drvF_"+who.id,f=null;try{f=localStorage.getItem(k)}catch(x){}
  if(f)return Promise.resolve(f);
  var q="name='លទ្ធផលតេស្ត' and mimeType='application/vnd.google-apps.folder' and trashed=false";
  return gapi("https://www.googleapis.com/drive/v3/files?q="+encodeURIComponent(q)+"&fields=files(id)").then(function(r){
    if(r.files&&r.files.length)return r.files[0].id;
    return gapi("https://www.googleapis.com/drive/v3/files",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:"លទ្ធផលតេស្ត",mimeType:"application/vnd.google-apps.folder"})}).then(function(x){return x.id});
  }).then(function(id){try{localStorage.setItem(k,id)}catch(x){}return id});
}
function driveSave(t,quiet){
  if(!driveTok())return Promise.reject("notok");
  var csv=resRows(t).map(function(r){return r.map(function(v){return'"'+String(v).replace(/"/g,'""')+'"'}).join(",")}).join("\r\n");
  var fk="drv_"+t.id,fid=null;try{fid=localStorage.getItem(fk)}catch(x){}
  var name=t.title+" · "+t.cls+" ("+locT(t.cr).slice(0,10)+")";
  function upload(folder){
    var meta=fid?{name:name}:{name:name,mimeType:"application/vnd.google-apps.spreadsheet",parents:[folder]},b="qz"+uid();
    var body="--"+b+"\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n"+JSON.stringify(meta)+"\r\n--"+b+"\r\nContent-Type: text/csv; charset=UTF-8\r\n\r\n﻿"+csv+"\r\n--"+b+"--";
    return gapi("https://www.googleapis.com/upload/drive/v3/files"+(fid?"/"+fid:"")+"?uploadType=multipart",{method:fid?"PATCH":"POST",headers:{"Content-Type":"multipart/related; boundary="+b},body:body});
  }
  return driveFolder().then(upload).then(function(r){try{localStorage.setItem(fk,r.id);localStorage.setItem(fk+"_n",String(subs.length))}catch(x){}if(!quiet)notify("បានរក្សាទុកក្នុង Google Drive › លទ្ធផលតេស្ត");return r})
    .catch(function(e){if(String(e).indexOf("404")>=0){try{localStorage.removeItem(fk)}catch(x){}}if(!quiet)alert("មិនអាចរក្សាទុកក្នុង Drive បានទេ ("+e+")");throw e});
}
var adT=0;
function autoDrive(t){   /* ពេលមានសិស្សផ្ញើថ្មី និង Drive បានភ្ជាប់ → រក្សាទុកស្វ័យប្រវត្តិ */
  if(!driveTok()||!subs.length)return;var n="";try{n=localStorage.getItem("drv_"+t.id+"_n")}catch(x){}
  if(n===String(subs.length))return;
  clearTimeout(adT);adT=setTimeout(function(){driveSave(t,true).then(function(){var d=$("qrDrv");if(d)d.innerHTML="<b>✅</b>បានរក្សាទុក "+new Date().toTimeString().slice(0,5)}).catch(function(){})},1500);
}
function driveClick(){
  driveConnect(false).then(function(){notify("បានភ្ជាប់ Google Drive");if(curTest)autoDrive(curTest)}).catch(function(e){
    if(e==="nocid")alert("Admin មិនទាន់កំណត់ Google Client ID ទេ។\n\nAdmin៖ ⚙️ ការកំណត់ → 🏫 សាលា → «Google Drive Client ID»");
    else alert("មិនអាចភ្ជាប់ Google Drive បានទេ។");
  });
}

/* ===================== គោល ===================== */
function renderQuiz(ext){   /* ext = ហៅពី refreshView (Cloud sync) → កុំរំខាន select/input ដែលកំពុងប្រើ */
  if(!who)return;
  sjSync();
  var m=isMath();
  [].forEach.call($("qzSeg").querySelectorAll("[data-qv=exam],[data-qv=prac],.qz-prac"),function(b){b.style.display=m?"":"none"});
  if(!m&&(QV==="exam"||QV==="prac")){if(QV==="exam"&&window.EXAM)EXAM.leave();QV="bank"}
  if(ext===true&&QV!=="exam"){var ae=document.activeElement,qb0=$("qzBody");if(ae&&qb0&&qb0.contains(ae)&&/^(SELECT|INPUT|TEXTAREA)$/.test(ae.tagName))return}
  [].forEach.call($("qzSeg").querySelectorAll("[data-qv]"),function(b){b.setAttribute("aria-selected",b.dataset.qv===QV)});drvBtn();
  if(!renderQuiz.g0){renderQuiz.g0=1;var c0=myClasses(who.id)[0],g0=c0?XC.gc(c0):0;if(!fG&&GR.indexOf(g0)>=0)fG=g0}   /* ចាប់ផ្ដើមនៅថ្នាក់របស់គ្រូ (ទាញតែថ្នាក់នោះ) */
  if(!m&&!LSD){$("qzBody").innerHTML="<p class=note>កំពុងផ្ទុក…</p>";loadLs().then(renderQuiz);return}
  var gs=needG();
  if((QV==="bank"||QV==="make")&&window.FB&&window.db)loadLegacy();   /* នៅពីក្រោយ · មិនរង់ចាំ */
  if(!ready(gs)&&!qbErr){$("qzBody").innerHTML="<p class=note>កំពុងផ្ទុក…</p>";ensureK(gs).then(renderQuiz);return}
  if(QV==="exam"){if(window.EXAM)EXAM.render();else $("qzBody").innerHTML="<p class=cxwarn>⚠️ មិនទាន់ផ្ទុកផ្ទាំងប្រឡងបើក · សូមចុច <button type=button onclick='location.reload()'>🔄 Refresh</button></p>";return}
  if(QV==="bank")renderBank();else if(QV==="make")renderMake();else if(QV==="prac")renderPrac();
  else{if(!tOK){$("qzBody").innerHTML="<p class=note>កំពុងផ្ទុក…</p>";loadTests().then(renderQuiz);return}renderRes()}
}
window.renderQuiz=renderQuiz;
window.QUIZVIEW=function(){return QV};
/* ===================== 🏆 តារាងហាត់ថ្នាក់ (practice.html#c=កូដ) =====================
   pcls/{កូដ} = {o, cls, g, names:[{k,n}], open, cr} · prt/{កូដ}_{k} = ពានរង្វាន់របស់សិស្ស {t:{"មេរៀន-កម្រិត":ms}} */
var PC={list:null,ci:0,rows:{},rerr:{},at:0,certs:{},busy:false};
function pcDup(c){if(!c||!STID.dups(c).length)return false;alert("មាន ID សិស្សជាន់គ្នាក្នុងថ្នាក់ "+c.n+"៖\n"+STID.dupText(c)+"\n\nសូមកែ ID ជាមុន។");return true}
function pcNames(c){var SK=STID.sids(c);return c.st.map(function(s,i){return{k:SK[i],n:s.n||("សិស្ស "+(i+1))}})}
/* 📋 keys = គន្លឹះដែលធ្លាប់នៅក្នុងបញ្ជី (បន្ថែមតែ) · Rules prt/pcert ពិនិត្យ · ប្ដូរ ID មិនរារាំងជួរពានរង្វាន់ចាស់ */
function pcKeys(p,names){var seen={},out=[];[].concat((p&&p.keys)||[],((p&&p.names)||[]).map(function(x){return x.k}),names.map(function(x){return x.k})).forEach(function(k){if(k&&!seen[k]){seen[k]=1;out.push(k)}});return out}
function pcUrl(code){return location.origin+location.pathname.replace(/[^\/]*$/,"")+"practice.html#c="+code}
function pcMsg(e,what){return e&&e.code==="permission-denied"?"គ្មានសិទ្ធិអាន"+what+" (សូម Admin Publish firestore.rules កំណែថ្មី · មាន pcls/prt)":e&&e.code==="deadline-exceeded"?"ការតភ្ជាប់យឺតពេក":"មិនអាចផ្ទុក"+what+"បានទេ · សូមពិនិត្យអ៊ីនធឺណិត"}
function pcLoad(){return qGet("pcls",["o","==",who.id]).then(function(sn){var a=[];sn.forEach(function(d){a.push(Object.assign({id:d.id},d.data()))});PC.list=a;PC.err="";PC.at=Date.now();a.forEach(function(p){var e=pcExOf(p);if(e.on===true||e.oid)pexSync(p)})},function(e){console.error("pcls:",e);PC.list=[];PC.err=pcMsg(e,"តំណហ្វឹកហាត់")})}
function pcRows(code){return qGet("prt",["c","==",code]).then(function(sn){var o={};sn.forEach(function(d){var v=d.data();o[v.k]=v});PC.rows[code]=o;delete PC.rerr[code]},function(e){console.error("prt:",e);PC.rows[code]={};PC.rerr[code]=pcMsg(e,"កំណត់ត្រាពានរង្វាន់")})}
/* តំណទាំងអស់របស់ថ្នាក់ (បើកមុន · ថ្មីមុន) · [0] = តំណចម្បងសម្រាប់ប៊ូតុងគ្រប់គ្រង · កំណត់ត្រាបូករួមពីគ្រប់តំណ */
function pcLinks(c){return(PC.list||[]).filter(function(x){return c&&x.cls===c.n}).sort(function(a,b){return(b.open?1:0)-(a.open?1:0)||String(b.cr||"").localeCompare(String(a.cr||""))})}
function pcMain(c){return pcLinks(c)[0]}
/* បើកផ្ទាំងនេះ → អានថ្មីម្ដងទៀត បើទិន្នន័យចាស់ជាង ១ នាទី ឬមានកំហុសពីមុន */
function pcFresh(){if(!PC.list||PC.err||Object.keys(PC.rerr).length||Date.now()-PC.at>60000){PC.list=null;PC.rows={};PC.rerr={};PC.err=""}}
/* ជួរសិស្ស៖ ឈ្មោះពីគ្រប់តំណ (តំណចម្បងមុន) · កំណត់ត្រាបូករួម · «មិនទាន់ផ្គូផ្គង» = គន្លឹះមិនស្គាល់ (n1 n2… ចាស់ ឬ ID ប្ដូរ) */
function pcCombine(links){
  var names=[],seen={},docs=[];
  links.forEach(function(l){(l.names||[]).forEach(function(x){if(x&&!seen[x.k]){seen[x.k]=1;names.push(x)}});var r=PC.rows[l.id]||{};Object.keys(r).forEach(function(k){docs.push(r[k])})});
  return{names:names,sp:STID.pracSplit(names,docs)}}
function renderPrac(){
  if(!PC.list){$("qzBody").innerHTML="<p class=note>កំពុងផ្ទុក…</p>";pcLoad().then(renderPrac);return}
  var cl=myClasses(who.id);if(PC.ci>=cl.length)PC.ci=0;var c=cl[PC.ci],g=c?XC.gc(c):0;
  var h="<div class=bar><label>ថ្នាក់៖</label><select id=pcC>"+(cl.length?cl.map(function(x,i){return"<option value="+i+(i===PC.ci?" selected":"")+">"+esc(x.n)+XC.tag(x)+" ("+kn(x.st.length)+" នាក់)</option>"}).join(""):"<option>— មិនទាន់មានថ្នាក់ —</option>")+"</select>"+
    "<a href='practice.html' target=_blank rel=noopener class=qz-prac style='margin-left:0'>🧮 បើកទំព័រហ្វឹកហាត់បន្ថែម</a></div>"+
    (PC.err?"<p class=cxwarn role=alert>⚠️ "+esc(PC.err)+" <button type=button data-qa=pcreload>🔄 ព្យាយាមម្ដងទៀត</button></p>":"")+
    "<p class=note style='margin:0 0 10px'>សិស្សបើកតំណ/QR របស់ថ្នាក់ → ជ្រើសឈ្មោះខ្លួន (ម្ដង) → ហាត់។ ពេលឆ្លើយត្រូវទាំងកម្រិត ពានរង្វាន់ 🏆 ចូលតារាងខាងក្រោម។</p>";
  if(!c){$("qzBody").innerHTML=h;return}
  var LK=pcLinks(c),p=LK[0];
  if(!p){$("qzBody").innerHTML=h+"<div class=card style='text-align:center;padding:24px'><p>ថ្នាក់ <b>"+esc(c.n)+"</b> មិនទាន់មានតំណហ្វឹកហាត់ទេ។</p><button type=button class=primary data-qa=pcnew"+(PC.busy||PC.err?" disabled":"")+">＋ បង្កើតតំណហ្វឹកហាត់សម្រាប់ថ្នាក់នេះ</button></div>";return}
  var u=pcUrl(p.id);
  h+="<div class='card pc-link'><div class=pc-lr><b>🔗 តំណហ្វឹកហាត់ថ្នាក់ "+esc(c.n)+"</b> <span class='pc-st"+(p.open?" on":"")+"'>"+(p.open?"✅ កំពុងបើក":"⏸️ បានបិទ")+"</span></div>"+
    "<input readonly value='"+esc(u)+"' onclick='this.select()'>"+
    "<div class=bar style='margin:6px 0 0'><button type=button data-qa=pccp>📋 ចម្លងតំណ</button><button type=button data-qa=pcqr>📱 QR</button><button type=button data-qa=pcnm title='ប្រើបញ្ជីឈ្មោះសិស្សបច្ចុប្បន្នរបស់ថ្នាក់'>🔄 ធ្វើបច្ចុប្បន្នភាពបញ្ជីឈ្មោះ ("+kn(p.names.length)+")</button><button type=button data-qa=pctg>"+(p.open?"⏸️ បិទតំណ":"▶️ បើកតំណវិញ")+"</button><button type=button data-qa=pcgu title='អនុញ្ញាតឱ្យសិស្សក្រៅប្រព័ន្ធវាយឈ្មោះខ្លួនឯងដើម្បីហាត់'>"+(p.guest?"🌐 Guest៖ បើក ✅":"🌐 Guest៖ បិទ")+"</button><button type=button data-qa=pccl title='អនុញ្ញាត ឬបិទម៉ាស៊ីនគិតលេខក្នុងទំព័រហ្វឹកហាត់ និងប្រឡងរបស់ថ្នាក់នេះ'>"+(p.calc===false?"🧮 ម៉ាស៊ីនគិតលេខ៖ បិទ ⛔":"🧮 អនុញ្ញាតម៉ាស៊ីនគិតលេខ ✅")+"</button></div></div>";
  h+=pcExHtml(p,g);
  var miss=LK.filter(function(l){return!PC.rows[l.id]});
  if(miss.length){$("qzBody").innerHTML=h+"<p class=note>កំពុងផ្ទុកតារាង…</p>";Promise.all(miss.map(function(l){return pcRows(l.id)})).then(function(){PC.at=Date.now()}).then(renderPrac);return}
  var CB=pcCombine(LK),sp=CB.sp,NM=CB.names;
  var C=window.CUR&&window.CUR[g],L=C?Object.keys(C.LS).sort(function(a,b){return a-b}):[],done=0;
  var cnt=function(r,l){var n=0,x=0;if(r&&r.t)[1,2,3,4,5,6].forEach(function(v){var q=l+"-"+v;if(r.t[q]){n++;if(r.rc&&r.rc[q])x++}});return[n,x]};   /* កម្រិត ១–៥ + PISA · x = ស្ដារឡើងវិញ */
  var tot=function(r){var n=0,x=0,last=0;if(r&&r.t)Object.keys(r.t).forEach(function(q){n++;if(r.rc&&r.rc[q])x++;if(r.t[q]>last)last=r.t[q]});return{n:n,x:x,last:last}};
  var dt=function(m){return m?kn(new Date(m).toLocaleDateString("en-GB")):"—"};
  var rcB=function(x){return x?" <small class=pc-rc title='ពានរង្វាន់ស្ដារឡើងវិញពីឧបករណ៍ចាស់ · សិស្សបានបញ្ជាក់ឈ្មោះខ្លួនឯង · មិនទាន់ផ្ទៀងផ្ទាត់ដោយគ្រូ'>↺"+kn(x)+"</small>":""};
  var cells=function(r){return L.map(function(l){var c2=cnt(r,l),n=c2[0];return"<td class='pc-c n"+n+"' title='"+esc(lsName(g,l))+"'>"+(n?(n>3?"🏆×"+kn(n):"🏆".repeat(n))+(c2[1]?"<small class=pc-rc>↺</small>":""):"")+"</td>"}).join("")};
  var body=NM.map(function(x,i){
    var r=STID.pracMerge(sp.rows[x.k]),t=tot(r);if(t.n)done++;
    return"<tr><td>"+kn(i+1)+"</td><td class=nm>"+esc(x.n)+rcB(t.x)+"</td>"+cells(r)+"<td class=pc-t><b>"+kn(t.n)+"</b></td><td class=pc-d>"+dt(t.last)+"</td></tr>"}).join("");
  var gk={};sp.guests.forEach(function(d){(gk[d.k]=gk[d.k]||[]).push(d)});
  Object.keys(gk).forEach(function(k){var r=STID.pracMerge(gk[k]),t=tot(r);
    body+="<tr><td>🌐</td><td class=nm>"+esc(r.n||k)+rcB(t.x)+"</td>"+cells(r)+"<td class=pc-t><b>"+kn(t.n)+"</b></td><td class=pc-d>"+dt(t.last)+"</td></tr>"});
  var ek=Object.keys(PC.rerr).filter(function(k){return LK.some(function(l){return l.id===k})});
  h+=(ek.length?"<p class=cxwarn role=alert>⚠️ "+esc(PC.rerr[ek[0]])+(ek.length>1?" (+"+kn(ek.length-1)+" តំណ)":"")+" — តារាងខាងក្រោមអាចមិនពេញលេញ។ <button type=button data-qa=pcrf>🔄 ព្យាយាមម្ដងទៀត</button></p>":"")+
    "<div class=bar><b>🏆 កំណត់ត្រាហ្វឹកហាត់</b><span class=note style='margin:0'>សិស្សបានហ្វឹកហាត់ "+kn(done)+" / "+kn(NM.length)+" នាក់"+(LK.length>1?" · បូករួមពី "+kn(LK.length)+" តំណរបស់ថ្នាក់នេះ":"")+"</span><button type=button data-qa=pcrf>🔄 ផ្ទុកឡើងវិញ</button></div>"+
    "<div class=wrap><table class=pc-tb><thead><tr><th>ល.រ</th><th>ឈ្មោះ</th>"+L.map(function(l){return"<th title='"+esc(lsName(g,l))+"'>"+esc(lsName(g,l).replace(/^ជំពូកទី\S+ · /,"").replace(/^មេរៀនទី\S+ /,"").slice(0,14))+"</th>"}).join("")+"<th>សរុប</th><th>ចុងក្រោយ</th></tr></thead><tbody>"+body+"</tbody></table></div>"+
    "<p class=note>🏆 មួយ = កម្រិតមួយដែលឆ្លើយត្រូវទាំងអស់ (អតិបរមា ៥ ក្នុងមួយមេរៀន · ៦ បើមានកម្រិត 🌐 PISA)។ ដាក់ម៉ៅស៍លើក្បាលជួរ ដើម្បីមើលឈ្មោះមេរៀនពេញ។ <b>↺</b> = ពានរង្វាន់ស្ដារឡើងវិញពីឧបករណ៍ចាស់ (សិស្សបញ្ជាក់ឈ្មោះខ្លួនឯង · មិនទាន់ផ្ទៀងផ្ទាត់)។</p>";
  if(sp.loose.length){
    h+="<div class='card pc-loose'><b>⚠️ កំណត់ត្រាមិនទាន់ផ្គូផ្គង / ចាស់ ("+kn(sp.loose.length)+")</b><p class=note style='margin:4px 0 8px'>ពានរង្វាន់ដែលរក្សាក្រោមគន្លឹះចាស់ (n១ n២ …) ឬ ID ដែលបានប្ដូរ ហើយមិនមានក្នុងបញ្ជីឈ្មោះរបស់តំណ — <b>មិនបាត់ទេ</b>។ ពេលនាំចូលពិន្ទុប្រចាំខែ ប្រព័ន្ធផ្គូផ្គងតាមឈ្មោះ (ត្រូវតែមានតែមួយក្នុងថ្នាក់)។ ចុច «🔄 ធ្វើបច្ចុប្បន្នភាពបញ្ជីឈ្មោះ» ដើម្បីបញ្ចូលសិស្សថ្មី។</p>"+
      "<div class=wrap><table class=pc-tb><thead><tr><th>ឈ្មោះក្នុងកំណត់ត្រា</th><th>គន្លឹះ</th><th>ពានរង្វាន់</th><th>ចុងក្រោយ</th><th>សំណូមពរ</th></tr></thead><tbody>"+
      sp.loose.map(function(o){var r=STID.pracMerge([o.d]),t=tot(r);return"<tr><td class=nm>"+esc(o.d.n||o.d.k)+rcB(t.x)+"</td><td><code>"+esc(o.d.k)+"</code></td><td class=pc-t><b>"+kn(t.n)+"</b></td><td class=pc-d>"+dt(t.last)+"</td><td>"+(o.hint?"ប្រហែលជា៖ <b>"+esc(o.hint.n)+"</b>":"—")+"</td></tr>"}).join("")+"</tbody></table></div></div>";
  }
  setBody(h);
}
/* 🏁 ប្រឡង ៦ កម្រិត (ថ្នាក់ទី ៩ · practice.html#c=កូដ) · pcls.ex = {on,g,l,t,p,ext:[{k,n,h}]} · ប្រើ updateDoc (dotted path) មិនប៉ះវាល pcls ផ្សេង
   h = SHA-256(កូដ|លេខសម្គាល់|លេខសម្ងាត់) · លេខសម្ងាត់បង្ហាញម្តងគត់ · ទ្វារទន់ (មើល pexam.js gate/enter) */
function pcExG(p){var g=parseInt(p&&p.g)||STID.grade(p&&p.cls);return g>=7&&g<=12?g:9}
/* មេរៀនគ្មានកម្រិត PISA (key 4) → ប្រឡង ៦ កម្រិតបង្កើតមិនបាន · លាក់ពីបញ្ជី (តេស្ត tests/pexam.js ផ្ទៀងផ្ទាត់ឱ្យត្រូវគ្នា) */
var PEX_NOPISA={};
function pexOk(g,n){return(PEX_NOPISA[g]||[]).indexOf(+n)<0}
function pcExOf(p){return p&&p.ex&&typeof p.ex==="object"?p.ex:{}}
function pcLocalDt(ms){if(typeof ms!=="number"||!isFinite(ms))return"";var d=new Date(ms),z=function(n){return("0"+n).slice(-2)};return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())+"T"+z(d.getHours())+":"+z(d.getMinutes())}
/* ជ្រើសច្រើនមេរៀន (ដំណាក់កាលទី ២) · ex.ls = [មេរៀន…] (ឡើង) · ex.l = ls[0] (ត្រូវគ្នាជាមួយកំណែចាស់) · ≤ PX_MAXLS = pexam.js MAXLS
   ព្រាងជម្រើស (PC.xd) រស់ពីការ render ឡើងវិញ (cloud sync) ដូច្នេះ checkbox/details មិនបិទ ឬបាត់ */
var PX_MAXLS=30;
function pxNq(n){return n<=1?4:n<=4?4:n<=8?6:8}
function pcExLs(e,L){
  var a=Array.isArray(e.ls)&&e.ls.length?e.ls:(+e.l>0?[e.l]:[]),seen={},o=[];
  a.forEach(function(x){x=+x;if(x>0&&L.indexOf(x)>=0&&!seen[x]){seen[x]=1;o.push(x)}});
  return o.sort(function(a,b){return a-b}).slice(0,PX_MAXLS);
}
function pcExDraft(p,L){
  if(!PC.xd||PC.xd.id!==p.id)PC.xd={id:p.id,ls:pcExLs(pcExOf(p),L),open:false};
  PC.xd.ls=PC.xd.ls.filter(function(x){return L.indexOf(x)>=0});
  return PC.xd;
}
function pcExSum(n){return n?"បានជ្រើស "+kn(n)+" មេរៀន · "+kn(pxNq(n))+" សំណួរ/កម្រិត = "+kn(pxNq(n)*6)+" សំណួរ":"មិនទាន់ជ្រើសមេរៀន"}
function pcExHtml(p,g){
  if(!(g>=7&&g<=12))return"";
  var e=pcExOf(p),C=window.CUR&&window.CUR[g],L=C?Object.keys(C.LS).filter(function(n){return pexOk(g,n)}).map(Number).sort(function(a,b){return a-b}):[],ext=Array.isArray(e.ext)?e.ext:[];
  var dr=pcExDraft(p,L),on=e.on===true,exp=typeof e.t==="number"&&Date.now()>=e.t;
  return"<div class='card pc-link pc-ex'><div class=pc-lr><b>🏁 ប្រឡង ៦ កម្រិត (កម្រិត ១–៥ + PISA)</b> <span class='pc-st"+(on&&!exp?" on":"")+"'>"+(on?(exp?"⌛ ផុតម៉ោងកំណត់":"✅ កំពុងបើក"):"⏸️ បានបិទ")+"</span></div>"+
    "<details class=pc-xd id=pxD"+(dr.open?" open":"")+"><summary><b>មេរៀន៖</b> <span id=pxS>"+esc(pcExSum(dr.ls.length))+"</span></summary>"+
    "<div class=pc-xb><button type=button data-qa=pcxall>☑️ ទាំងអស់</button><button type=button data-qa=pcxclr>⬜ សម្អាត</button><small>អតិបរមា "+kn(PX_MAXLS)+" មេរៀន</small></div>"+
    "<div class=pc-xl id=pxL>"+L.map(function(n){return"<label><input type=checkbox data-pxl="+n+(dr.ls.indexOf(n)>=0?" checked":"")+"><span>"+esc(lsName(g,n))+"</span></label>"}).join("")+"</div></details>"+
    "<div class=bar style='margin:6px 0'><label>ម៉ោងបិទ៖ <input type=datetime-local id=pxT value='"+esc(pcLocalDt(e.t))+"'></label>"+
    "<label>ពិន្ទុជាប់ ≥ <input type=number id=pxP min=50 max=100 step=1 value="+(+e.p>=50&&+e.p<=100?+e.p:80)+" style='width:5em'> %</label></div>"+
    "<div class=bar style='margin:6px 0'><button type=button data-qa=pcxtg>"+(on?"⏸️ បិទប្រឡង":"▶️ បើកប្រឡង")+"</button><button type=button data-qa=pcxsv>💾 រក្សាទុកការកំណត់</button></div>"+
    (on&&!exp&&pexPinShow(p)?"<p style='margin:8px 0;font-size:18px'>🔑 លេខកូដប្រឡង៖ <b style='font-size:26px;letter-spacing:3px'>"+esc(pexPinShow(p))+"</b><br><small>ប្រាប់សិស្សក្នុងថ្នាក់ · សិស្សចូលតាមទំព័រសិស្សត្រូវវាយលេខនេះ</small></p>":"")+
    "<p class=note style='margin:4px 0'>សិស្សក្នុងបញ្ជីថ្នាក់ចូលតាមឈ្មោះ · សិស្សក្រៅបញ្ជីប្រើលេខសម្គាល់ + លេខសម្ងាត់ (បង្ហាញម្តងគត់ពេលបង្កើត)។ ពេលសិស្សជាប់ កំណត់ត្រាវិញ្ញាបនបត្រត្រូវផ្ញើមកបញ្ជីខាងក្រោម (ខណៈតំណ និងប្រឡងកំពុងបើក)។</p>"+
    "<div class=bar style='margin:6px 0'><input id=pxN placeholder='ឈ្មោះសិស្សក្រៅបញ្ជី' maxlength=60 autocomplete=off><button type=button data-qa=pcxadd>＋ បន្ថែម + បង្កើតលេខសម្ងាត់</button></div>"+
    (ext.length?"<table class=pc-tb><thead><tr><th>លេខសម្គាល់</th><th>ឈ្មោះ</th><th></th></tr></thead><tbody>"+ext.map(function(x,i){return"<tr><td>"+esc(x.k)+"</td><td class=nm>"+esc(x.n)+"</td><td><button type=button data-qa=pcxdel data-pxd="+i+" title='លុប'>🗑️</button></td></tr>"}).join("")+"</tbody></table>":"")+pcCertHtml(p,g)+"</div>";
}
/* 🎓 វិញ្ញាបនបត្រ ៦ កម្រិតដែលសិស្សទទួលបាន · pcert (សិស្សបង្កើតដោយគ្មាន Login → មិនបានផ្ទៀងផ្ទាត់) · ឈ្មោះយកពីបញ្ជីថ្នាក់តាម k បើមាន */
function pcCertLoad(code){return qGet("pcert",["c","==",code]).then(function(sn){var a=[];sn.forEach(function(d){a.push(Object.assign({id:d.id},d.data()))});PC.certs[code]=a.sort(function(x,y){return y.at-x.at})},
  function(e){console.error("pcert:",e);PC.certs[code]={err:e&&e.code==="permission-denied"?"គ្មានសិទ្ធិ (សូម Admin Publish firestore.rules កំណែថ្មី · មាន pcert)":"មិនអាចផ្ទុកបានទេ"}})}
function pcCertName(p,x){var m=(p.names||[]).filter(function(n){return n.k===x.k})[0];return{n:m?m.n:x.n,listed:!!m}}
function pcCertLs(g,ls){
  var a=Array.isArray(ls)?ls:[],nm=a.map(function(n){return lsName(g,n)}),j=nm.join(" · ");
  return a.length<=3&&j.length<=110?j:kn(a.length)+" មេរៀន (លេខ "+a.map(function(n){return kn(n)}).join(", ")+")";
}
function pcCertObj(p,x){
  var w=pcCertName(p,x),n=x.mx/6,sc=String(p.id).replace(/[^A-Za-z0-9-]/g,"")+"-"+String(x.k).replace(/[^A-Za-z0-9-]/g,"");
  return{name:w.n,cls:p.cls,grade:x.g,lessons:pcCertLs(x.g,x.ls),score:x.pt,max:x.mx,
    levels:[1,5,2,6,3,4].map(function(v,i){return{v:v,c:(x.lv||[])[i]||0,n:n}}),durText:kn(Math.floor(x.el/60))+" នាទី "+kn(x.el%60)+" វិនាទី",
    date:CERT.dateKh(new Date(x.at)),unlisted:!w.listed,id:CERT.id(["px",sc,x.g,x.l,x.at].join("_"),x.k,x.pt,x.mx)};
}
function pcCertHtml(p,g){
  var L=PC.certs[p.id];
  if(!L){pcCertLoad(p.id).then(renderPrac);return"<p class=note>កំពុងផ្ទុកវិញ្ញាបនបត្រ…</p>"}
  var h="<div class=bar style='margin:10px 0 4px'><b>🎓 វិញ្ញាបនបត្រដែលទទួលបាន"+(L.err?"":" ("+kn(L.length)+")")+"</b><span class='pc-st'>មិនបានផ្ទៀងផ្ទាត់ / self-reported</span><button type=button data-qa=pccr>🔄</button>"+
    (L.length?"<button type=button data-qa=pcca>🖨️ បោះពុម្ពទាំងអស់</button>":"")+"</div>";
  if(L.err)return h+"<p class=cxwarn>⚠️ "+esc(L.err)+"</p>";
  if(!L.length)return h+"<p class=note style='margin:4px 0'>មិនទាន់មានទេ។</p>";
  return h+"<div class=wrap><table class=pc-tb><thead><tr><th>ឈ្មោះ</th><th>មេរៀន</th><th>ពិន្ទុ</th><th>ថ្ងៃ</th><th></th></tr></thead><tbody>"+L.map(function(x,i){var w=pcCertName(p,x);
    return"<tr><td class=nm>"+esc(w.n)+(w.listed?"":" <small>(ក្រៅបញ្ជី)</small>")+"</td><td title='"+esc(pcCertLs(x.g,x.ls))+"'>"+esc((x.ls||[]).map(function(n){return kn(n)}).join(", "))+"</td><td>"+kn(x.pt)+"/"+kn(x.mx)+"</td><td class=pc-d>"+kn(new Date(x.at).toLocaleDateString("en-GB"))+"</td>"+
      "<td style='white-space:nowrap'><button type=button data-qa=pcc1 data-pxd="+i+" title='មើល / បោះពុម្ព'>🖨️</button> <button type=button data-qa=pccd data-pxd="+i+" title='លុប (សិស្សអាចផ្ញើថ្មីបាន)'>🗑️</button></td></tr>"}).join("")+"</tbody></table></div>";
}
function pcCertAct(a,i){
  var c=myClasses(who.id)[PC.ci],p=c&&pcMain(c);if(!p)return;
  if(a==="pccr"){delete PC.certs[p.id];renderPrac();return}
  var L=PC.certs[p.id];if(!L||L.err)return;
  if(a==="pccd"){var x=L[i];if(!x||!confirm("លុបវិញ្ញាបនបត្ររបស់ «"+pcCertName(p,x).n+"»?"))return;
    FB.deleteDoc(FB.doc(db,"pcert",x.id)).then(function(){var j=L.indexOf(x);if(j>=0)L.splice(j,1);renderPrac();notify("បានលុប")},function(){alert("មិនអាចលុបបានទេ")});return}
  var pick=a==="pcc1"?L.slice(i,i+1):L;
  certLoad().then(function(){return CERT.print(pick.map(function(x){return pcCertObj(p,x)}))}).catch(function(e){console.error(e);alert("មិនអាចបង្កើតវិញ្ញាបនបត្របានទេ")});
}
function pcExForm(){
  var ls=PC.xd&&PC.xd.ls?PC.xd.ls.slice().sort(function(a,b){return a-b}).slice(0,PX_MAXLS):[],l=ls[0]||0,tv=($("pxT")||{}).value,pv=Math.round(+($("pxP")||{}).value);
  var t=tv?new Date(tv).getTime():null;if(t!=null&&!isFinite(t))t=null;
  return{l:l,ls:ls,t:t,p:pv>=50&&pv<=100?pv:80};
}
function pcSha(code,k,pw){
  var sub=window.crypto&&crypto.subtle;if(!sub||!window.TextEncoder)return Promise.reject("nosubtle");
  return sub.digest("SHA-256",new TextEncoder().encode(code+"|"+k+"|"+pw)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")});
}
function pcPw(){var A="ABCDEFGHJKMNPQRSTUVWXYZ23456789",a=new Uint8Array(8),o="";crypto.getRandomValues(a);for(var i=0;i<8;i++)o+=A[a[i]%A.length];return o}
/* 🔑 ប្រឡង ៦ កម្រិតដែលកំពុងបើក៖ pexopen/{oid} (ទំព័រសិស្ស · គ្មានឈ្មោះ គ្មានកូដថ្នាក់) + pxk/{oid}_{លេខកូដ} → កូដថ្នាក់ (get ប៉ុណ្ណោះ) */
function pexPin(){var a=new Uint32Array(1);crypto.getRandomValues(a);return String(100000+a[0]%900000)}
/* TODO (សុវត្ថិភាព)៖ ex.ext[].h (SHA-256 លេខសម្ងាត់សិស្សក្រៅបញ្ជី) នៅក្នុង pcls ដដែល ព្រោះ pexam.js ផ្ទៀងផ្ទាត់ «@ext» នៅខាងសិស្ស។
   ផ្លូវដោះស្រាយ៖ pxext/{កូដថ្នាក់}_{h} = {o,k,n} (get សាធារណៈ · list បិទ) → សិស្សគណនា h រួច get · ផ្ទេរ ex.ext ចាស់ រួចលុប h ចេញពី pcls។ */
/* 🔒 លេខកូដនៅ pxpriv/{កូដថ្នាក់} (គ្រូ/Admin) · pcls.ex រក្សាតែ oid · តំណចាស់ដែលមាន ex.pin → ផ្ទេរ រួចលុប */
var PXPIN={},PXQ={};
function pexPinShow(p){return PXPIN[p.id]||pcExOf(p).pin||""}
function pexPinOf(p){
  var e=pcExOf(p);
  if(PXPIN[p.id])return Promise.resolve(PXPIN[p.id]);
  if(e.pin)return Promise.resolve(e.pin);
  if(!e.oid)return Promise.resolve(null);
  return dGet("pxpriv",p.id).then(function(d){var v=d.exists()?d.data():null;return v&&v.pin?String(v.pin):null});
}
/* ហៅជាន់គ្នា → តម្រង់ជួរតាមតំណ (កុំបង្កើតលេខកូដពីរ) */
function pexSync(p){
  return PXQ[p.id]=(PXQ[p.id]||Promise.resolve()).then(function(){return pexSync1(p)}).catch(function(x){
    console.error("pexopen:",x);alert("មិនអាចបង្ហាញប្រឡងលើទំព័រសិស្សបានទេ · សូម Publish firestore.rules កំណែថ្មី (pexopen/pxk/pxpriv)")});
}
function pexSync1(p){
  var live0=function(){var e=pcExOf(p);return p.open!==false&&e.on===true&&!(typeof e.t==="number"&&Date.now()>=e.t)};
  if(!live0()&&!pcExOf(p).oid)return Promise.resolve();
  /* អាន pxpriv មិនបាន → បោះបង់ (កុំបង្កើតលេខថ្មីជាន់លើលេខដែលកំពុងប្រើ) */
  return pexPinOf(p).then(function(pin){
    var e=pcExOf(p),oid=e.oid,old=!!e.pin;
    var keep=function(o,n){return FB.updateDoc(FB.doc(db,"pcls",p.id),{"ex.oid":o,"ex.pin":null}).then(function(){
      p.ex=Object.assign({},pcExOf(p),{oid:o,pin:null});if(n)PXPIN[p.id]=n;else delete PXPIN[p.id]})};
    var no=function(){};
    var drop=function(col,id){return FB.deleteDoc(FB.doc(db,col,id)).catch(no)};
    if(!live0()){if(!oid)return;
      return Promise.all([drop("pexopen",oid)].concat(pin?[drop("pxk",oid+"_"+pin),drop("pxpriv",p.id)]:[])).then(function(){return keep(null,null)}).then(renderPrac,no)}
    var fresh=!oid||!pin,stale=fresh&&oid;if(fresh){oid=uid().slice(-12);pin=pexPin()}
    var shown=PXPIN[p.id]===pin;
    var x={on:true,t:typeof e.t==="number"?e.t:null,l:+e.l||0,ls:Array.isArray(e.ls)?e.ls:[],p:+e.p||80};
    /* pxpriv មុនគេ៖ Rules ចាស់បដិសេធ → pcls នៅដដែល */
    /* មាន ex.pin ចាស់ ហើយ Rules ថ្មីមិនទាន់ Publish → ទុកនៅដដែល (មិនផ្ទេរ) ហើយបន្តដំណើរការ */
    var moved=true;
    return(fresh||old?FB.setDoc(FB.doc(db,"pxpriv",p.id),{o:p.o,pin:pin,oid:oid}):Promise.resolve())
      .catch(function(x){if(!fresh&&x&&x.code==="permission-denied"){moved=false;return}throw x})
      .then(function(){return Promise.all([FB.setDoc(FB.doc(db,"pxk",oid+"_"+pin),{o:p.o,c:p.id}),FB.setDoc(FB.doc(db,"pexopen",oid),{o:p.o,cls:p.cls||"",g:+p.g||0,guest:p.guest===true,open:true,ex:x})])})
      .then(function(){return stale?drop("pexopen",stale):null})
      .then(function(){if(!moved)return;if(fresh||old)return keep(oid,pin).then(renderPrac);if(!shown){PXPIN[p.id]=pin;renderPrac()}});
  });
}
function pcExSave(p,patch,msg){
  var u={};Object.keys(patch).forEach(function(k){u["ex."+k]=patch[k]});
  return FB.updateDoc(FB.doc(db,"pcls",p.id),u).then(function(){p.ex=Object.assign({},pcExOf(p),patch);renderPrac();if(msg)notify(msg);pexSync(p)},function(e){alert(e&&e.code==="permission-denied"?"គ្មានសិទ្ធិ":"មិនអាចរក្សាទុកបានទេ")});
}
function pcExDel(i){
  var cl=myClasses(who.id),c=cl[PC.ci],p=c&&pcMain(c);if(!p)return;
  var ext=(pcExOf(p).ext||[]).slice(),x=ext[i];if(!x||!confirm("លុបសិស្សក្រៅបញ្ជី «"+x.n+"» ("+x.k+")?"))return;
  ext.splice(i,1);pcExSave(p,{ext:ext},"បានលុប");
}
/* ធ្វើបច្ចុប្បន្នភាព DOM ដោយផ្ទាល់ (គ្មាន renderPrac → details/រមូរមិនបាត់) */
function pcExPaint(){
  var d=PC.xd;if(!d)return;
  var bx=document.querySelectorAll("#pxL input[data-pxl]");
  Array.prototype.forEach.call(bx,function(i){i.checked=d.ls.indexOf(+i.dataset.pxl)>=0});
  var s=$("pxS");if(s)s.textContent=pcExSum(d.ls.length);
}
function pcExAct(a,p){
  var e=pcExOf(p),f=pcExForm();
  if(a==="pcxall"||a==="pcxclr"){
    var g0=pcExG(p),C0=window.CUR&&window.CUR[g0],L0=C0?Object.keys(C0.LS).filter(function(n){return pexOk(g0,n)}).map(Number).sort(function(a,b){return a-b}):[];
    var d0=pcExDraft(p,L0);d0.ls=a==="pcxall"?L0.slice(0,PX_MAXLS):[];
    pcExPaint();if(a==="pcxall"&&L0.length>PX_MAXLS)alert("បានជ្រើសតែ "+kn(PX_MAXLS)+" មេរៀនដំបូង (អតិបរមា)");return}
  if(a==="pcxsv"){if(!(f.l>0)){alert("សូមជ្រើសមេរៀន");return}pcExSave(p,{g:pcExG(p),l:f.l,ls:f.ls,t:f.t,p:f.p},"បានរក្សាទុកការកំណត់ប្រឡង");return}
  if(a==="pcxtg"){
    var on=e.on!==true;if(on&&!(f.l>0)){alert("សូមជ្រើសមេរៀនយ៉ាងតិច ១");return}
    if(on&&f.t!=null&&f.t<=Date.now()){alert("ម៉ោងបិទបានកន្លងហើយ · សូមកំណត់ម៉ោងបិទថ្មី ឬសម្អាតវាល");return}
    if(on&&!p.open){alert("តំណថ្នាក់កំពុងបិទ · សូមបើកតំណថ្នាក់ជាមុនសិន (▶️ បើកតំណវិញ)");return}
    pcExSave(p,{g:pcExG(p),l:f.l,ls:f.ls,t:f.t,p:f.p,on:on},on?"បានបើកប្រឡង":"បានបិទប្រឡង");return}
  if(a==="pcxadd"){
    var nm=(($("pxN")||{}).value||"").trim().slice(0,60);if(!nm){alert("សូមវាយឈ្មោះសិស្ស");return}
    var ext=(Array.isArray(e.ext)?e.ext:[]).slice();if(ext.length>=60){alert("ច្រើនពេក (អតិបរមា ៦០)");return}
    var n=1,ids={};ext.forEach(function(x){ids[x.k]=1});while(ids["X"+("0"+n).slice(-2)])n++;var id="X"+("0"+n).slice(-2),pw;
    try{pw=pcPw()}catch(x){alert("កម្មវិធីរុករកមិនគាំទ្រការបង្កើតលេខសម្ងាត់");return}
    pcSha(p.id,id,pw).then(function(h){
      ext.push({k:id,n:nm,h:h});
      return pcExSave(p,{ext:ext},"បានបន្ថែម «"+nm+"»").then(function(){prompt("លេខសម្គាល់៖ "+id+"\nលេខសម្ងាត់៖ (បង្ហាញម្តងគត់ · ចម្លង ហើយប្រគល់ឱ្យសិស្ស)","លេខសម្គាល់ "+id+" · លេខសម្ងាត់ "+pw)});
    },function(){alert("មិនអាចបង្កើតបានទេ")});
  }
}
function pcAct(a){
  var cl=myClasses(who.id),c=cl[PC.ci];if(!c)return;var p=pcMain(c);
  if(a==="pcreload"){PC.list=null;PC.rows={};PC.rerr={};PC.err="";renderPrac();return}
  if(a==="pcnew"){
    if(pcDup(c))return;
    var code=uid().slice(-10),doc={o:who.id,cls:c.n,g:XC.gc(c)||0,ext:!!c.isExternal,names:pcNames(c),open:true,cr:new Date().toISOString()};doc.keys=pcKeys(null,doc.names);PC.busy=true;renderPrac();
    FB.setDoc(FB.doc(db,"pcls",code),doc).then(function(){PC.busy=false;PC.list.push(Object.assign({id:code},doc));PC.rows[code]={};renderPrac();notify("បានបង្កើតតំណហ្វឹកហាត់")},function(e){PC.busy=false;renderPrac();alert(e&&e.code==="permission-denied"?"គ្មានសិទ្ធិ · សូម Admin Publish firestore.rules កំណែថ្មី (មាន pcls/prt)":"មិនអាចបង្កើតបានទេ")});
    return;
  }
  if(!p)return;
  if(/^pcx/.test(a)){pcExAct(a,p);return}
  if(a==="pccp"){var u=pcUrl(p.id);try{navigator.clipboard.writeText(u)}catch(x){}notify("បានចម្លងតំណ");return}
  if(a==="pcqr"){showLinkUrl(pcUrl(p.id),"🧮 តំណហ្វឹកហាត់ថ្នាក់ "+c.n);return}
  if(a==="pcrf"){pcLinks(c).forEach(function(l){delete PC.rows[l.id];delete PC.rerr[l.id]});renderPrac();return}
  if(a==="pcgu"){var gv=!p.guest;FB.updateDoc(FB.doc(db,"pcls",p.id),{guest:gv}).then(function(){p.guest=gv;renderPrac();pexSync(p);notify(gv?"បានបើក Guest Mode · សិស្សក្រៅប្រព័ន្ធវាយឈ្មោះខ្លួនឯងបាន":"បានបិទ Guest Mode")},function(){alert("មិនអាចប្ដូរបានទេ")});return}
  if(a==="pccl"){var cv=p.calc===false;FB.updateDoc(FB.doc(db,"pcls",p.id),{calc:cv}).then(function(){p.calc=cv;renderPrac();notify(cv?"បានអនុញ្ញាតម៉ាស៊ីនគិតលេខ":"បានបិទម៉ាស៊ីនគិតលេខ · សិស្សមិនឃើញប៊ូតុង 🧮 ទេ")},function(){alert("មិនអាចប្ដូរបានទេ")});return}
  if(a==="pcnm"){if(pcDup(c))return;var nm=pcNames(c),ks=pcKeys(p,nm);FB.updateDoc(FB.doc(db,"pcls",p.id),{names:nm,keys:ks}).then(function(){p.names=nm;p.keys=ks;renderPrac();notify("បានធ្វើបច្ចុប្បន្នភាពបញ្ជីឈ្មោះ ("+nm.length+" នាក់)")},function(){alert("មិនអាចធ្វើបច្ចុប្បន្នភាពបានទេ")});return}
  if(a==="pctg"){var o=!p.open;FB.updateDoc(FB.doc(db,"pcls",p.id),{open:o}).then(function(){p.open=o;renderPrac();pexSync(p);notify(o?"បានបើកតំណ":"បានបិទតំណ · សិស្សមិនអាចផ្ញើពានរង្វាន់បានទេ")},function(){alert("មិនអាចប្ដូរបានទេ")})}
}
/* សម្រាប់ «ពិន្ទុប្រចាំខែ» (monthly.js)៖ បញ្ជីតេស្តរបស់គ្រូ និងពិន្ទុតាមសិស្ស */
/* ឱ្យផ្នែកផ្សេង (Backup ទៅ Drive) ប្រើការភ្ជាប់ Google Drive តែមួយ */
window.DRIVE={tok:driveTok,connect:driveConnect,api:gapi,
  prep:function(){   /* ផ្ទុក Client ID និង Google script ជាមុន ដើម្បីឱ្យផ្ទាំង Login បើកភ្លាមពេលចុច (មិនត្រូវ browser ទប់) */
    var p=drv.cid?Promise.resolve():window.FB.getDoc(window.FB.doc(window.db,"cfg","drive")).then(function(d){drv.cid=(d.exists()&&d.data().cid)||""});
    return p.then(function(){if(drv.cid&&!(window.google&&google.accounts&&google.accounts.oauth2))return loadJs("https://accounts.google.com/gsi/client")}).catch(function(){});
  }};
/* ---------- 🔍 លទ្ធផលតាមសំណួរ សម្រាប់ «វិភាគការសិក្សា» (analysis.js) · អានតែប៉ុណ្ណោះ មិនប៉ះការដាក់ពិន្ទុប្រចាំខែ ---------- */
/* មេរៀន/ចំណុចនៃលំហាត់ ៖ ធនាគារបច្ចុប្បន្ន (qbq តាម id) → ទម្រង់ចាស់ក្នុងអង្គចងចាំ → ស្លាកក្នុង tkeys.m */
function bankTags(ids){
  var out={},ch=[],failed=false;
  for(var i=0;i<ids.length;i+=30)ch.push(ids.slice(i,i+30));
  return Promise.all(ch.map(function(part){
    return qGet("qbq",["id","in",part]).then(function(sn){sn.forEach(function(d){var v=d.data();(out[v.id]=out[v.id]||[]).push({g:+v.g,ls:+v.ls||0,pt:+v.pt||0})})},
      function(e){failed=true;console.warn("qbq tags:",e&&e.code)});
  })).then(function(){
    Object.keys(LEG).forEach(function(t){(LEG[t]||[]).forEach(function(q){if(q&&ids.indexOf(q.id)>=0&&!out[q.id])out[q.id]=[{g:+q.g,ls:+q.ls||0,pt:+q.pt||0}]})});
    return{by:out,failed:failed};
  });
}
function testDetail(u){
  var t=u.t;
  return Promise.all([dGet("tkeys",t.id),qGet("subs",["t","==",t.id])]).then(function(r){
    var v=r[0].data()||{},K=JSON.parse(v.a),m={};try{m=JSON.parse(v.m)||{}}catch(x){}
    var by={},bn={},dn={},ans={},items=t.items||[];
    r[1].forEach(function(d){var s=d.data(),sc=0,bits="";
      items.forEach(function(q){var k=K[q.id],ok=!!(k&&correct({t:k.t,a:k.a},s.a&&s.a[q.id]));if(ok)sc++;bits+=ok?"1":"0"});
      by[s.sid]=sc;ans[s.sid]=bits;var nm=nmKey(s.sn);if(nm){if(nm in bn)dn[nm]=1;else bn[nm]=s.sid}});
    Object.keys(dn).forEach(function(k){delete bn[k]});
    return{id:t.id,kind:u.kind,cur:u.cur,title:t.title||"",g:+t.g||0,ids:items.map(function(q){return q.id}),snap:m,ans:ans,x:{n:items.length,by:by,bn:bn,names:t.names||v.names||[]}};
  });
}
function nmKey(s){return String(s||"").replace(/[\s​-‍]+/g,"")}
window.QUIZ={
  ptName:ptName,
  /* តេស្ត t1/t2/c ថ្មីបំផុតរបស់ថ្នាក់ក្នុងខែ + តេស្តចាស់ដែលពិន្ទុប្រចាំខែនៅតែយោង (refs = [{id,kind}])
     → {tests:[{id,kind,cur,title,g,qs:[{id,ls,pt}],ans:{sid:"1010"},x}], failed:ចំនួនតេស្តអានមិនបាន, bankFailed} */
  detail:function(tid,cls,mo,refs){
    return this.list(tid).then(function(L){
      var use=[],kinds={},have={};
      L.forEach(function(t){if(t.cls===cls&&t.mo===mo&&(t.kind==="t1"||t.kind==="t2"||t.kind==="c")&&!kinds[t.kind]){kinds[t.kind]=1;have[t.id]=1;use.push({t:t,kind:t.kind,cur:true})}});
      (refs||[]).forEach(function(r){if(have[r.id])return;var t=L.filter(function(x){return x.id===r.id&&x.cls===cls})[0];if(t){have[r.id]=1;use.push({t:t,kind:r.kind,cur:false})}});
      var failed=0;
      return Promise.all(use.map(function(u){return testDetail(u).catch(function(e){failed++;console.warn("detail:",u.t.id,e&&e.code||e);return null})})).then(function(D){
        D=D.filter(Boolean);
        var ids=[],seen={};D.forEach(function(d){d.ids.forEach(function(i){if(!seen[i]){seen[i]=1;ids.push(i)}})});
        return bankTags(ids).then(function(B){
          D.forEach(function(d){
            d.qs=d.ids.map(function(i){
              var c=B.by[i]||[],b=c.filter(function(z){return z.g===d.g})[0]||c[0],s=d.snap[i];
              return b?{id:i,ls:b.ls,pt:b.pt}:{id:i,ls:s?+s[0]||0:0,pt:s?+s[1]||0:0};
            });
            delete d.ids;delete d.snap;
          });
          return{tests:D,failed:failed,bankFailed:B.failed};
        });
      });
    });
  },
  _res:function(t,k,sb,st){curTest=t;keyOf[t.id]=k;subs=sb;stl=st||[];QV="res";tOK=true;tests=[t];renderRes()},   /* ជំនួយតេស្ត (headless) */
  KIND:KIND,nmKey:nmKey,
  forMonth:function(tid,cls,mo){   /* {t1:{t,n,by}, t2:{…}} · ប្រសិនបើមានច្រើន យកតេស្តថ្មីបំផុត */
    var self=this;return self.list(tid).then(function(L){
      var out={},pick={};L.forEach(function(t){if(t.cls===cls&&t.mo===mo&&(t.kind==="t1"||t.kind==="t2"||t.kind==="c")&&!pick[t.kind])pick[t.kind]=t});
      return Promise.all(Object.keys(pick).map(function(k){return self.scores(pick[k]).then(function(S){out[k]={t:pick[k],n:S.n,by:S.by,bn:S.bn,names:S.names}})})).then(function(){return out});
    });
  },
  /* 🏆 → ពិន្ទុប្រចាំខែ ៖ តំណហ្វឹកហាត់ទាំងអស់របស់ថ្នាក់ផ្លូវការ + ពានរង្វាន់ (អានថ្មីរាល់ដង · មិនប្រើ PC.rows) */
  practice:function(tid,cls){
    return qGet("pcls",["o","==",tid]).then(function(sn){
      var L=[];sn.forEach(function(d){var v=d.data();if(v.cls===cls&&!v.ext)L.push({id:d.id,names:v.names||[]})});
      return Promise.all(L.map(function(l){return qGet("prt",["c","==",l.id])})).then(function(R){var D=[];R.forEach(function(s){s.forEach(function(d){D.push(d.data())})});return{links:L,docs:D}});
    });
  },
  list:function(tid){return qGet("tests",["o","==",tid]).then(function(sn){var a=[];sn.forEach(function(d){a.push(Object.assign({id:d.id},d.data()))});return a.sort(function(x,y){return(y.cr||"").localeCompare(x.cr||"")})})},
  scores:function(t){
    return Promise.all([dGet("tkeys",t.id),qGet("subs",["t","==",t.id])]).then(function(r){
      var K={};try{K=JSON.parse(r[0].data().a)}catch(x){}var by={},bn={},dn={};
      /* by = តាមលេខសម្គាល់ក្នុងតេស្ត · bn = តាមឈ្មោះ (ពេលបញ្ជីឈ្មោះថ្នាក់ប្ដូរក្រោយបង្កើតតេស្ត · ឈ្មោះជាន់គ្នា = មិនប្រើ) */
      r[1].forEach(function(d){var s=d.data(),sc=0;t.items.forEach(function(q){var k=K[q.id];if(k&&correct({t:k.t,a:k.a},s.a&&s.a[q.id]))sc++});by[s.sid]=sc;
        var nm=nmKey(s.sn);if(nm){if(nm in bn)dn[nm]=1;else bn[nm]=s.sid}});   /* bn[ឈ្មោះ] = sid */
      Object.keys(dn).forEach(function(k){delete bn[k]});
      return{n:t.items.length,by:by,bn:bn,names:t.names||(r[0].data()||{}).names||[]};
    })}
};
$("qzBody").addEventListener("change",function(e){if(e.target.id==="pcC"){PC.ci=+e.target.value;renderPrac()}
  var t=e.target;if(t&&t.dataset&&t.dataset.pxl&&PC.xd){
    var n=+t.dataset.pxl,a=PC.xd.ls,i=a.indexOf(n);
    if(t.checked&&i<0){if(a.length>=PX_MAXLS){t.checked=false;alert("អតិបរមា "+kn(PX_MAXLS)+" មេរៀន");return}a.push(n);a.sort(function(x,y){return x-y})}
    else if(!t.checked&&i>=0)a.splice(i,1);
    pcExPaint();
  }});
$("qzBody").addEventListener("toggle",function(e){if(e.target.id==="pxD"&&PC.xd)PC.xd.open=e.target.open},true);
$("qzSeg").onclick=function(e){
  if(e.target.closest("#qzDrive"))return driveClick();
  var b=e.target.closest("[data-qv]");if(!b)return;if(QV==="exam"&&b.dataset.qv!=="exam"&&window.EXAM)EXAM.leave();QV=b.dataset.qv;if(QV==="prac")pcFresh();
  if(QV==="res"){curTest=null;watchSubs(null);loadTests().then(renderQuiz);return}
  renderQuiz();
};
$("qzBody").addEventListener("change",function(e){
  var el=e.target,id=el.id;
  if(/^qf[GLVM]$/.test(id))qbShow=QB_PAGE;
  if(id==="qfG"){fG=+el.value;fL="";fP=-1;renderBank()}else if(id==="qfL"){fL=el.value;fP=-1;renderBank()}else if(id==="qfP"){fP=+el.value;renderBank()}else if(id==="qfV"){fV=+el.value;renderBank()}else if(id==="qfM"){mine=el.checked;renderBank()}
  else if(id==="qmT"){mk.tid=el.value;mk.ci=0;mk.ls={};mk.pt={};mk.items=null;renderMake()}else if(id==="qmC"){mk.ci=+el.value;mk.ls={};mk.pt={};mk.items=null;renderMake()}
  else if(id==="qmPc")mk.pc=el.checked;else if(id==="qmTi")mk.title=el.value;else if(id==="qmD")mk.dur=+el.value||0;else if(id==="qmX")mk.lx=+el.value||0;
  else if(id==="qmK"){mk.kind=el.value;mk.title=($("qmTi")||{}).value||mk.title;renderMake()}else if(id==="qmM")mk.mo=el.value;
  else if(id==="qmGu"){mk.guest=el.checked;mk.title=($("qmTi")||{}).value||mk.title;if(mk.guest)mk.kind="g";renderMake()}
  else if(id==="qrCo"&&curTest){try{localStorage.setItem("certOn_"+curTest.id,el.checked?"1":"0")}catch(x){}renderRes()}
  else if(id==="qrCp"&&curTest){var cv=parseFloat(el.value);if(isFinite(cv)&&cv>=CERT_PCT_MIN&&cv<=100){try{localStorage.setItem("certPct",String(cv))}catch(x){}}renderRes()}
  else if((id==="qrK"||id==="qrM")&&curTest){
    var t=curTest,k=$("qrK").value,mo=k==="g"?"":(($("qrM")||{}).value||t.mo||curMo()),FB=window.FB,ops=[FB.updateDoc(FB.doc(window.db,"tests",t.id),{kind:k,mo:mo})];
    var dup=k==="g"?null:tests.filter(function(x){return x.id!==t.id&&x.o===t.o&&x.cls===t.cls&&x.kind===k&&x.mo===mo})[0];
    if(dup){if(!confirm("មាន «"+KIND[k]+"» "+moName(mo)+" រួចហើយ («"+dup.title+"»)។ ប្ដូរតេស្តនោះទៅ «តេស្តទូទៅ» ហើយប្រើតេស្តនេះជំនួស?")){renderRes();return}ops.push(FB.updateDoc(FB.doc(window.db,"tests",dup.id),{kind:"g",mo:""}));dup.kind="g";dup.mo=""}
    Promise.all(ops).then(function(){t.kind=k;t.mo=mo;renderRes();notify(k==="g"?"ប្ដូរទៅ «តេស្តទូទៅ»":"ពិន្ទុនឹងចូល «"+KIND[k]+"» "+moName(mo))}).catch(function(){alert("មិនអាចប្ដូរបានទេ")});
  }
  else if(el.dataset.ml){mk.ls[el.dataset.ml]=el.checked;if(!el.checked)delete mk.pt[el.dataset.ml];mk.items=null;renderMake()}
  else if(el.dataset.mp){var mp=el.dataset.mp.split("|");(mk.pt[mp[0]]=mk.pt[mp[0]]||{})[mp[1]]=el.checked;mk.items=null;renderMake()}
  else if(el.dataset.qs){SEL[el.dataset.qs]=el.checked;selUpd()}
  else if(id==="qsAll"){SEL={};if(el.checked)BK.forEach(function(k){SEL[k]=1});selUpd()}
  else if((id==="qsLv"||id==="qsLs"||id==="qsPt")&&el.value!==""){
    var L=selQ(),v=el.value,what=id==="qsLv"?"ប្ដូរកម្រិតទៅ «"+LV[+v]+"»":id==="qsLs"?"ផ្លាស់ទៅ «"+lsName(fG,v)+"»":"កំណត់ចំណុច «"+(+v?ptName(fG,fL,v):"មិនកំណត់")+"»";
    if(!L.length||!confirm(what+" សម្រាប់លំហាត់ "+kn(L.length)+" ?")){el.value="";return}
    el.disabled=true;
    editMany(L,function(q){if(id==="qsLv")q.lv=+v;else if(id==="qsLs"){q.ls=/^\d+$/.test(v)?+v:v;delete q.pt}else{if(+v)q.pt=+v;else delete q.pt}})
      .then(function(){SEL={};notify("✅ បានកែ "+kn(L.length)+" លំហាត់");renderBank()},function(){el.disabled=false;el.value=""});
  }
  else if(el.dataset.qp){var qp=el.dataset.qp.split("|"),qq=(qb[qp[0]]||[]).filter(function(x){return x.id===qp[1]})[0];if(qq){var nq=Object.assign({},qq);if(+el.value)nq.pt=+el.value;else delete nq.pt;saveQ(qp[0],nq).then(function(){notify("បានកំណត់ចំណុច")})}}
  else if(el.dataset.mn){mk.n[el.dataset.mn]=Math.max(0,+el.value||0)}
});
$("qzBody").addEventListener("toggle",function(e){var w=e.target.dataset&&e.target.dataset.wk;if(w)WOPEN[w]=e.target.open},true);   /* បើក/បិទ «បញ្ជីខុស» នៅដដែល ពេលសិស្សផ្ញើថ្មី */
$("qzBody").addEventListener("click",function(e){
  var b=e.target.closest("[data-qa],[data-qe],[data-qd],[data-qo],[data-qrs],[data-qst],[data-qcert]");if(!b)return;
  if(b.dataset.qcert){certPrint(b.dataset.qcert);return}
  if(b.dataset.qst){stDlg(b.dataset.qst,b.dataset.qsq);return}
  if(b.dataset.qe){var p=b.dataset.qe.split("|"),q=(qb[p[0]]||[]).filter(function(x){return x.id===p[1]})[0];if(q)qDialog(Object.assign({by:p[0]},q));return}
  if(b.dataset.qd){var p2=b.dataset.qd.split("|");if(!confirm("លុបលំហាត់នេះ?"))return;delQ(p2[0],p2[1]).then(function(){renderBank();notify("បានលុបលំហាត់")});return}
  if(b.dataset.qo){curTest=tests.filter(function(t){return t.id===b.dataset.qo})[0];watchSubs(curTest);renderRes();return}
  if(b.dataset.qrs&&curTest){var t0=curTest,sid=b.dataset.qrs,nm=((t0.names||[]).filter(function(x){return x.k===sid})[0]||{}).n||sid;
    if(!confirm("ឱ្យ «"+nm+"» ប្រឡងម្តងទៀត?\n\n• ចម្លើយ និងពិន្ទុក្នុងតេស្តនេះរបស់សិស្សនេះ (បើមាន) នឹងត្រូវលុប\n• សិស្សផ្សេងដែលបានផ្ញើរួច មិនប៉ះពាល់ ហើយធ្វើម្ដងទៀតមិនបានទេ"))return;
    b.disabled=true;resetSt(t0,sid).then(function(){notify("✅ «"+nm+"» អាចធ្វើតេស្តម្ដងទៀតបាន");
      if(!t0.open&&confirm("តេស្តកំពុងបិទ។ បើកវិញឥឡូវនេះ ដើម្បីឱ្យ «"+nm+"» ធ្វើបាន?\n\n(សិស្សដែលមិនទាន់ផ្ញើ ក៏អាចធ្វើបានដែរ)"))setOpen(t0,true)},function(e){b.disabled=false;alert("មិនអាចលុបបានទេ · "+qErr(e))});return}
  if(b.dataset.qa==="pcxdel"){pcExDel(+b.dataset.pxd);return}
  if(/^pcc[a1dr]$/.test(b.dataset.qa||"")){pcCertAct(b.dataset.qa,+b.dataset.pxd);return}
  var a=b.dataset.qa,t=curTest;
  if(a==="resetall"&&t){var nowMs2=Date.now(),L=stl.filter(function(x){return!subs.some(function(y){return y.sid===x.sid})&&(!t.open||(t.dur&&(function(){var d=x.at&&x.at.toDate?x.at.toDate():null;return d&&nowMs2>d.getTime()+(+t.dur+10)*60000})()))});
    if(!L.length)return;if(!confirm("អនុញ្ញាតឱ្យសិស្ស "+kn(L.length)+" នាក់ ដែលមិនបានផ្ញើ ធ្វើតេស្តម្ដងទៀត?\n\nការចាប់ផ្ដើមរបស់ពួកគេនឹងត្រូវលុប (ចម្លើយដែលបានផ្ញើរួច មិនប៉ះពាល់)។\nចំណាំ៖ តេស្តត្រូវតែ «បើក» ទើបសិស្សចាប់ផ្ដើមថ្មីបាន។"))return;
    b.disabled=true;Promise.all(L.map(function(x){return resetSt(t,x.sid).then(function(){return 0},function(){return 1})})).then(function(r){var bad=r.reduce(function(p,q){return p+q},0);b.disabled=false;notify(bad?"✅ "+kn(L.length-bad)+" នាក់ · ⚠️ បរាជ័យ "+kn(bad):"✅ អនុញ្ញាតឱ្យ "+kn(L.length)+" នាក់ធ្វើម្ដងទៀតបាន")});return}
  if(/^pc/.test(a)){pcAct(a);return}
  if(a==="qbdone"){qbDoneNow();return}
  if(a==="reload"){Object.keys(qkU).forEach(function(k){try{qkU[k]()}catch(x){}});try{localStorage.removeItem("qbLegDone")}catch(x){}qbErr="";qkP={};qkU={};CNT={};legP=null;LSD=null;lsdP=null;PTC={};[7,8,9,10,11,12].forEach(function(g){try{localStorage.removeItem(cntKey(g))}catch(e){}});renderQuiz();return}
  if(a==="sdel"){var L=selQ();if(!L.length)return;if(!confirm("លុបលំហាត់ "+kn(L.length)+" ដែលបានជ្រើស?\n\n⚠️ លុបហើយមិនអាចយកមកវិញបានទេ"))return;
    b.disabled=true;b.textContent="កំពុងលុប…";delMany(L).then(function(){SEL={};renderBank();notify("🗑️ បានលុប "+kn(L.length)+" លំហាត់")},function(){renderBank()});return}
  if(a==="ls"){fL=b.dataset.ls;fP=-1;qbShow=QB_PAGE;renderQuiz();window.scrollTo(0,0);return}
  if(a==="g"){fG=+b.dataset.g;fL="";renderQuiz();return}
  if(a==="more"){qbShow+=QB_PAGE;var y=window.scrollY;renderBank();window.scrollTo(0,y);return}
  if(a==="auto"){autoDlg();return}
  if(a==="goexam"){var sb=$("qzSeg").querySelector("[data-qv=exam]");if(sb)sb.click();return}
  if(a==="new"){if(!hasLs())alert("មិនទាន់មានមេរៀន (ប្រធាន/អនុប្រធានក្រុមជាអ្នកបញ្ចូល)");else qDialog()}
  else if(a==="tex"){if(!hasLs())alert("មិនទាន់មានមេរៀន (ប្រធាន/អនុប្រធានក្រុមជាអ្នកបញ្ចូល)");else texImport()}
  else if(a==="lsadd")lsDlg();
  else if(a==="lsren")lsRename();
  else if(a==="subren")subRename();
  else if(a==="shuffle"){mk.title=($("qmTi")||{}).value||mk.title;mk.dur=+(($("qmD")||{}).value)||mk.dur;doShuffle()}
  else if(a==="open")openTest();
  else if(a==="back"){curTest=null;watchSubs(null);loadTests().then(renderRes)}
  else if(a==="tmore"){TLIM+=60;$("qzBody").innerHTML="<p class=note>កំពុងផ្ទុក…</p>";loadTests(true).then(renderRes)}
  else if(a==="treload"){$("qzBody").innerHTML="<p class=note>កំពុងផ្ទុក…</p>";loadTests(true).then(renderRes)}
  else if(a==="link")showLink(t.id);
  else if(a==="toggle")setOpen(t,!t.open);
  else if(a==="cert")certPrint();
  else if(a==="csv")dlCSV(resRows(t),"តេស្ត-"+t.cls+"-"+locT(t.cr).slice(0,10)+".csv");
  else if(a==="drive"){(driveTok()?Promise.resolve():driveConnect(false)).then(function(){return driveSave(t,false)}).catch(function(e){if(e==="nocid")driveClick()})}
  else if(a==="del"){if(!confirm("លុបតេស្ត «"+t.title+"» និងលទ្ធផលទាំងអស់?"))return;
    var FB=window.FB,ks={};subs.forEach(function(s){ks[s.sid]=1});stl.forEach(function(s){ks[s.sid]=1});
    /* លុបចម្លើយ · ការចាប់ផ្ដើម · បង្កាន់ដៃ មុន (Rules ត្រូវការឯកសារតេស្ត) → រួចលុបតេស្ត */
    Promise.all(Object.keys(ks).map(function(sid){return resetSt(t,sid)}).concat((t.items||[]).filter(function(q){return q.im}).map(function(q){return FB.deleteDoc(FB.doc(window.db,"timg",t.id+"_"+q.id)).catch(function(){})})))
      .then(function(){return dGet("tkeys",t.id).then(function(d){var p=(d.data()||{}).pc;if(p)return FB.deleteDoc(FB.doc(window.db,"tq",t.id+"_"+p))}).catch(function(){})})
      .then(function(){return Promise.all([FB.deleteDoc(FB.doc(window.db,"tests",t.id)),FB.deleteDoc(FB.doc(window.db,"tkeys",t.id))])})
      .then(function(){tests=tests.filter(function(x){return x.id!==t.id});curTest=null;watchSubs(null);renderRes();notify("បានលុបតេស្ត")}).catch(function(){alert("មិនអាចលុបបានទេ")})}
});
})();
