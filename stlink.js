/* ========================================================================
   📲 លទ្ធផលផ្ទាល់ខ្លួនរបស់សិស្ស (student.html) · គ្មាន Login
   ១) កូដសិស្ស (student.html#k=XXXXXXXXXX ឬវាយកូដ ១០ តួ)៖ អាន stres/{កូដ} តាម REST → ខែថ្មី/ដែលកែ ទាញស្វ័យប្រវត្តិ
      រក្សាកូដក្នុង localStorage rmp_stu_code · ខែដែលគ្រូដកចេញ ត្រូវលុបពីទូរស័ព្ទ · គ្មានអ៊ីនធឺណិត → បង្ហាញច្បាប់ដែលបានរក្សា
   ២) តំណបម្រុង (student.html#r=…) · ទិន្នន័យទាំងអស់នៅក្នុងតំណ មិនប្រើ Firestore
   - គ្រូ (analysis.js)៖ ទិន្នន័យសិស្សម្នាក់ → STL.pack() → ដាក់ក្រោយ # នៃតំណ (មិនផ្ញើទៅ Server)
   - សិស្ស (student.html)៖ បើកតំណ ឬបិទភ្ជាប់សារ → STL.unpack() → រក្សាក្នុង localStorage rmp_stu_res
   - practice.html៖ STL.practiceNav() លាក់របារផ្ទាំងពេលកំពុងប្រឡង ៦ កម្រិត
   កូដ = "z" + base64url(deflate-raw(JSON)) · ឧបករណ៍គ្រូគ្មាន CompressionStream → "j" + base64url(JSON)
   ❗ តំណអាចត្រូវកែក្លែង → អត្ថបទទាំងអស់ឆ្លងកាត់ clean() (កំណត់ប្រភេទ/ប្រវែង) និង esc() · តំណហ្វឹកហាត់ទទួលតែទម្រង់ g=&l=&v=[&p=]
   តេស្ត៖ tests/stlink.js
   ======================================================================== */
(function(root){
"use strict";
var KEY="rmp_stu_res",KEEP=12,MAXCODE=12000,MAXJSON=100000;
var MAX={tests:6,lessons:12,weak:8,paper:3,items:8};
var MONTHS=["មករា","កុម្ភៈ","មីនា","មេសា","ឧសភា","មិថុនា","កក្កដា","សីហា","កញ្ញា","តុលា","វិច្ឆិកា","ធ្នូ"];
var GO=/^g=\d{1,3}&l=\d{1,3}&v=[1-6](&p=\d{1,2})?$/;
/* 🔑 កូដសិស្ស៖ ៣២ តួ គ្មាន O/0 និង I/1 */
var LKEY="rmp_stu_code",ALPHA="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",CODE=/^[A-HJ-NP-Z2-9]{10}$/,MONTH=/^\d{4}-(0[1-9]|1[0-2])$/;
var REST="https://firestore.googleapis.com/v1/projects/math-teacher-system-bt/databases/(default)/documents/stres/";
var APIKEY="AIzaSyAtfudfLGNHCFYUwGxLM8_lfSZ-jYWQ6J8",WAIT=12000,AGAIN=60000;

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function kn(n){return String(n).replace(/\d/g,function(d){return"០១២៣៤៥៦៧៨៩"[d]})}
function monthName(mo){return"ខែ"+MONTHS[+mo.slice(5)-1]+" ឆ្នាំ"+kn(mo.slice(0,4))}

/* ---------- ពិនិត្យ/សម្អាតទិន្នន័យ ---------- */
function str(v,n){return typeof v==="string"?v.slice(0,n||120):""}
function int(v,max){v=Math.floor(+v);return v>=0&&v<=(max||1000)?v:0}
function pct(v){return typeof v==="number"&&v>=0&&v<=100?Math.floor(v):null}
function list(v,n){return(Array.isArray(v)?v:[]).slice(0,n).filter(function(x){return x&&typeof x==="object"})}
function go(v){return typeof v==="string"&&GO.test(v)?v:""}
function state(v){return v==="fail"?"fail":v==="review"?"review":"ok"}
/* → កំណត់ត្រាត្រឹមត្រូវ ឬ null */
function clean(o){
  if(!o||typeof o!=="object"||o.v!==1)return null;
  var name=str(o.name,80),mo=str(o.mo,7);
  if(!name||!/^\d{4}-(0[1-9]|1[0-2])$/.test(mo))return null;
  return{v:1,name:name,cls:str(o.cls,40),mo:mo,teacher:str(o.teacher,80),
    band:["fail","avg","good","inc"].indexOf(o.band)>=0?o.band:"inc",status:str(o.status,60),pct:pct(o.pct),score:str(o.score,30),
    tests:list(o.tests,MAX.tests).map(function(t){return{kind:str(t.kind,30),title:str(t.title,100),right:int(t.right),total:int(t.total)}}),
    lessons:list(o.lessons,MAX.lessons).map(function(x){return{lesson:str(x.lesson),right:int(x.right),total:int(x.total),rate:pct(x.rate),avg:pct(x.avg)}}),
    weak:list(o.weak,MAX.weak).map(function(w){return{lesson:str(w.lesson),point:str(w.point),right:int(w.right),total:int(w.total),state:state(w.state),go:go(w.go)}}),
    paper:list(o.paper,MAX.paper).map(function(p){return{title:str(p.title,100),items:list(p.items,MAX.items).map(function(w){return{rn:str(w.rn,6),lesson:str(w.lesson),score:str(w.score,20),state:state(w.state),go:go(w.go)}})}})};
}

/* ---------- UTF-8 + base64url (មិនពឹង TextEncoder/btoa) ---------- */
var B64="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function utf8(s){
  var e=encodeURIComponent(String(s).replace(/[\ud800-\udbff](?![\udc00-\udfff])|([^\ud800-\udbff]|^)[\udc00-\udfff]/g,"$1�")),b=[];
  for(var i=0;i<e.length;i++){if(e[i]==="%"){b.push(parseInt(e.substr(i+1,2),16));i+=2}else b.push(e.charCodeAt(i))}
  return new Uint8Array(b);
}
function utf8Str(b){var e="";for(var i=0;i<b.length;i++)e+="%"+(b[i]<16?"0":"")+b[i].toString(16);return decodeURIComponent(e)}
function b64(b){
  var s="";
  for(var i=0;i<b.length;i+=3){
    var n=(b[i]<<16)|((b[i+1]||0)<<8)|(b[i+2]||0),k=Math.min(4,b.length-i+1);
    for(var j=0;j<k;j++)s+=B64[(n>>(18-6*j))&63];
  }
  return s;
}
function unb64(s){
  var out=[],n=0,bits=0;
  for(var i=0;i<s.length;i++){
    var v=B64.indexOf(s[i]);if(v<0)throw new Error("bad");
    n=((n<<6)|v)&0xffffff;bits+=6;
    if(bits>=8){bits-=8;out.push((n>>bits)&255)}
  }
  return new Uint8Array(out);
}
function plainCode(rec){return"j"+b64(utf8(JSON.stringify(rec)))}
function parseJson(s){var r=clean(JSON.parse(s));if(!r)throw new Error("bad");return r}
/* អានលទ្ធផល stream ដោយកំណត់ទំហំ (ការពារតំណដែលពន្លាចេញធំខុសធម្មតា) */
function drain(stream){
  var rd=stream.getReader(),parts=[],len=0;
  function step(){return rd.read().then(function(x){
    if(x.done){var all=new Uint8Array(len),at=0;parts.forEach(function(p){all.set(p,at);at+=p.length});return all}
    len+=x.value.length;if(len>MAXJSON){rd.cancel();throw new Error("big")}
    parts.push(x.value);return step();
  })}
  return step();
}
function pipe(bytes,T){return drain(new Blob([bytes]).stream().pipeThrough(new T("deflate-raw")))}
/* → Promise<កូដ> */
function pack(o){
  var rec=clean(o);if(!rec)return Promise.reject(new Error("bad"));
  if(typeof CompressionStream!=="function")return Promise.resolve(plainCode(rec));
  return pipe(utf8(JSON.stringify(rec)),CompressionStream).then(function(z){return"z"+b64(z)});
}
/* → Promise<កំណត់ត្រា> · error.message = "old" (Browser ចាស់) | "bad" (តំណមិនពេញ/ខូច) */
function unpack(code){
  return new Promise(function(ok,no){
    try{
      if(typeof code!=="string"||code.length<2||code.length>MAXCODE)throw new Error("bad");
      var kind=code[0],bytes=unb64(code.slice(1));
      if(kind==="j")return ok(parseJson(utf8Str(bytes)));
      if(kind!=="z")throw new Error("bad");
      if(typeof DecompressionStream!=="function")return no(new Error("old"));
      pipe(bytes,DecompressionStream).then(function(b){ok(parseJson(utf8Str(b)))}).catch(function(){no(new Error("bad"))});
    }catch(e){no(new Error("bad"))}
  });
}
/* សារទាំងមូល · តំណ · ឬកូដសុទ្ធ → កូដ */
function extract(text){
  var s=String(text||"").trim(),m=/[#&]r=([A-Za-z0-9_-]+)/.exec(s);
  if(m)return m[1];
  return/^[jz][A-Za-z0-9_-]{20,}$/.test(s)?s:"";
}
/* សារសម្រាប់ផ្ញើតាម Telegram */
function message(o,url){
  return["សួស្ដី "+o.name+" 👋","នេះជាលទ្ធផលសិក្សា "+monthName(o.mo)+" (ថ្នាក់ "+o.cls+") របស់អ្នក។",
    "","👉 ចុចតំណនេះ ដើម្បីមើលលទ្ធផល និងហ្វឹកហាត់បំប៉ន៖",url,
    "","📱 បើប្រើ App «Rian Math សិស្ស»៖ ចម្លងសារនេះទាំងមូល → បើក App → «📊 លទ្ធផល & បំប៉ន» → បិទភ្ជាប់",
    "🔒 តំណនេះសម្រាប់អ្នកតែម្នាក់ · សូមកុំផ្ញើបន្ត"].join("\n");
}

/* ---------- 🔑 កូដសិស្ស ---------- */
function normCode(s){var c=String(s==null?"":s).toUpperCase().replace(/[\s\u200b-]+/g,"");return CODE.test(c)?c:""}
function fmtCode(c){return c.slice(0,5)+"-"+c.slice(5)}
/* អត្ថបទ → កូដ ៖ តំណ #k= · កូដសុទ្ធ · ឬ «XXXXX-XXXXX» ក្នុងសារ */
function extractKey(text){
  var s=String(text||"").trim(),m=/[#&]k=([A-Za-z0-9-]+)/.exec(s);
  if(m)return normCode(m[1]);
  if(s.length<=20&&normCode(s))return normCode(s);
  m=/(?:^|[^A-Za-z0-9_-])([A-HJ-NP-Za-hj-np-z2-9]{5}-[A-HJ-NP-Za-hj-np-z2-9]{5})(?![A-Za-z0-9_-])/.exec(s);
  return m?normCode(m[1]):"";
}
function codeMessage(name,cls,code,base){
  return["សួស្ដី "+name+" 👋","នេះជាកូដផ្ទាល់ខ្លួនសម្រាប់មើលលទ្ធផលសិក្សា (ថ្នាក់ "+cls+")៖","","🔑 "+fmtCode(code),
    "","👉 ចុចតំណនេះ៖",base+"#k="+code,
    "","📱 បើប្រើ App «Rian Math សិស្ស»៖ បើក App → «📊 លទ្ធផល & បំប៉ន» → វាយកូដខាងលើ (ធ្វើតែម្ដង)",
    "🔒 កូដនេះដូចលេខសម្ងាត់ · សូមកុំផ្ញើបន្ត"].join("\n");
}
/* ឯកសារ Firestore REST → object ធម្មតា (តែ string និង map ដែល stres ប្រើ) */
function restVal(v){return!v?null:"stringValue"in v?v.stringValue:"mapValue"in v?restObj(v.mapValue.fields):null}
function restObj(f){var o={};Object.keys(f||{}).forEach(function(k){o[k]=restVal(f[k])});return o}
function headOf(d){
  if(!d||!str(d.name,80))return null;
  var m={};Object.keys(d.months||{}).forEach(function(k){if(MONTH.test(k)&&typeof d.months[k]==="string")m[k]=d.months[k]});
  return{name:str(d.name,80),cls:str(d.cls,40),months:m};
}
function monthRec(d,mo){
  if(!d||typeof d.j!=="string"||d.j.length>MAXJSON)return null;
  try{var r=clean(JSON.parse(d.j));return r&&r.mo===mo?r:null}catch(e){return null}
}
/* → Promise<object|null (គ្មានឯកសារ)> · error.message = "denied" | "busy" | "net" */
function cloudGet(id){
  var ac=typeof AbortController==="function"?new AbortController():null,t;
  var limit=new Promise(function(ok,no){t=root.setTimeout(function(){if(ac)ac.abort();no(new Error("net"))},WAIT)});
  var req=root.fetch(REST+encodeURIComponent(id)+"?key="+APIKEY,{cache:"no-store",signal:ac?ac.signal:undefined}).then(function(r){
    if(r.status===404)return null;
    if(!r.ok)throw new Error(r.status===403?"denied":r.status===429?"busy":"net");
    return r.json().then(function(j){return restObj(j.fields)});
  }).catch(function(e){throw new Error(e&&(e.message==="denied"||e.message==="busy")?e.message:"net")});
  return Promise.race([req,limit]).then(function(x){root.clearTimeout(t);return x},function(e){root.clearTimeout(t);throw e});
}
function netMsg(e){
  return e&&e.message==="denied"?"⚠️ ប្រព័ន្ធមិនទាន់អនុញ្ញាតឱ្យមើលតាមកូដ · សូមប្រាប់គ្រូ":
    e&&e.message==="busy"?"⚠️ ប្រព័ន្ធរវល់ពេក · សូមសាកម្ដងទៀតពេលក្រោយ":"📶 មិនអាចពិនិត្យលទ្ធផលថ្មីបានទេ · សូមពិនិត្យអ៊ីនធឺណិត";
}
/* ត្រូវទាញខែណា និងលុបខែណា · link = {c,n,cls,m:{ខែ:{u,id}}} */
function syncPlan(link,head,recs){
  var have={};recs.forEach(function(r){have[idOf(r)]=1});
  return{
    fetch:Object.keys(head.months).sort().reverse().slice(0,KEEP).filter(function(mo){var x=link.m[mo];return!x||x.u!==head.months[mo]||!have[x.id]}),
    drop:Object.keys(link.m).filter(function(mo){return!(mo in head.months)})
  };
}
/* កំណត់ត្រាដែលបានមកពីកូដ */
function without(recs,link,months){
  var ids={};(months||Object.keys(link.m)).forEach(function(mo){if(link.m[mo])ids[link.m[mo].id]=1});
  return recs.filter(function(r){return!ids[idOf(r)]});
}
/* got = [{mo,rec|null}] · → {recs,link} (មិនកែ input) */
function applySync(recs,link,head,got,drop){
  var m=Object.assign({},link.m),out=without(recs,link,drop);
  drop.forEach(function(mo){delete m[mo]});
  got.forEach(function(g){
    out=without(out,{m:m},[g.mo]);
    if(g.rec){out=merge(out,g.rec);m[g.mo]={u:head.months[g.mo],id:idOf(g.rec)}}
    else delete m[g.mo];
  });
  return{recs:out,link:{c:link.c,n:head.name,cls:head.cls,m:m}};
}
function readLink(){
  try{
    var o=JSON.parse(root.localStorage.getItem(LKEY)||"null"),c=o&&normCode(o.c),m={};
    if(!c)return null;
    Object.keys(o.m||{}).forEach(function(k){var x=o.m[k];if(MONTH.test(k)&&x&&typeof x.id==="string")m[k]={u:String(x.u||""),id:x.id}});
    return{c:c,n:str(o.n,80),cls:str(o.cls,40),m:m};
  }catch(e){return null}
}
function writeLink(l){try{if(l)root.localStorage.setItem(LKEY,JSON.stringify(l));else root.localStorage.removeItem(LKEY);return true}catch(e){return false}}

/* ---------- ការរក្សាទុកក្នុងឧបករណ៍ ---------- */
function idOf(r){return r.name+"|"+r.cls+"|"+r.mo}
/* កំណត់ត្រាថ្មីជំនួសកំណត់ត្រាចាស់ (សិស្ស+ថ្នាក់+ខែ ដូចគ្នា) · ខែថ្មីមុន */
function merge(all,rec){
  return[rec].concat((all||[]).filter(function(r){return idOf(r)!==idOf(rec)}))
    .sort(function(a,b){return b.mo.localeCompare(a.mo)}).slice(0,KEEP);
}
function read(){try{var a=JSON.parse(root.localStorage.getItem(KEY)||"[]");return(Array.isArray(a)?a:[]).map(clean).filter(Boolean)}catch(e){return[]}}
function write(a){try{root.localStorage.setItem(KEY,JSON.stringify(a));return true}catch(e){return false}}

/* ---------- ការបង្ហាញ (HTML សុទ្ធ) ---------- */
function bar(label,p,cls){return"<div class=st-cl><span>"+label+"</span><span class='st-m "+cls+"' aria-hidden=true><i style='width:"+(p||0)+"%'></i></span><b>"+(p==null?"—":kn(p)+"%")+"</b></div>"}
function stateWord(s){return s==="fail"?"ត្រូវរៀនឡើងវិញ":s==="review"?"ត្រូវរំលឹក":"ល្អ"}
function goBtn(g){
  if(!g)return"";
  return"<a class=st-go href='practice.html#"+esc(g)+"'>🎯 ហ្វឹកហាត់<small>"+(/&p=/.test(g)?"តែចំណុចនេះ":"ទាំងមេរៀន")+"</small></a>";
}
function html(r){
  var h="<div class='card st-top "+r.band+"'><div class=st-who><h2>"+esc(r.name)+"</h2><p class=note>ថ្នាក់ "+esc(r.cls)+" · "+monthName(r.mo)+(r.teacher?" · គ្រូ "+esc(r.teacher):"")+"</p></div>"+
    "<div class=st-score><b>"+(r.pct==null?"—":kn(r.pct)+"%")+"</b><span class='st-b "+r.band+"'>"+esc(r.status)+"</span>"+(r.score?"<small>ពិន្ទុ "+esc(r.score)+"</small>":"")+"</div>"+
    (r.tests.length?"<div class=st-tests>"+r.tests.map(function(t){return"<span class=st-t title='"+esc(t.title)+"'>"+esc(t.kind)+" <b>"+kn(t.right)+"/"+kn(t.total)+"</b></span>"}).join("")+"</div>":"")+"</div>";
  if(r.weak.length)h+="<div class=card><h3 class=st-h>🎯 ចំណុចត្រូវហ្វឹកហាត់បន្ថែម</h3>"+r.weak.map(function(w){
    return"<div class='st-w "+w.state+"'><div><b>"+esc(w.point||w.lesson)+"</b><span>"+(w.point?esc(w.lesson)+" · ":"")+"ត្រូវ "+kn(w.right)+"/"+kn(w.total)+" · "+stateWord(w.state)+"</span></div>"+goBtn(w.go)+"</div>"}).join("")+"</div>";
  else if(r.tests.length)h+="<div class=card><p style='margin:0'>🌟 គ្មានចំណុចណាក្រោម ៨០% ក្នុងតេស្តខែនេះទេ។</p></div>";
  if(r.lessons.length)h+="<div class=card><h3 class=st-h>📈 ប្រៀបធៀបនឹងមធ្យមថ្នាក់</h3>"+r.lessons.map(function(x){
    return"<div class=st-cmp><div class=st-ln>"+esc(x.lesson)+" <small>(ត្រូវ "+kn(x.right)+"/"+kn(x.total)+")</small></div>"+bar("អ្នក",x.rate,x.rate==null?"":x.rate<50?"fail":x.rate<80?"review":"ok")+(x.avg==null?"":bar("មធ្យមថ្នាក់",x.avg,"avgm"))+"</div>"}).join("")+"</div>";
  if(r.paper.length)h+="<div class=card><h3 class=st-h>📄 ប្រឡងលើក្រដាស</h3>"+r.paper.map(function(p){
    return"<p class=st-pt>"+esc(p.title)+"</p>"+(p.items.length?p.items.map(function(w){
      return"<div class='st-w "+w.state+"'><div><b>ផ្នែក "+esc(w.rn)+" · "+esc(w.lesson)+"</b><span>ពិន្ទុ "+esc(w.score)+" · "+stateWord(w.state)+"</span></div>"+goBtn(w.go)+"</div>"}).join(""):"<p class=note>គ្មានផ្នែកណាក្រោម ៨០% ទេ។</p>")}).join("")+"</div>";
  if(!r.tests.length&&!r.paper.length)h+="<div class=card><p class=note style='margin:0'>ខែនេះមិនទាន់មានលទ្ធផលតេស្តលម្អិតទេ។</p></div>";
  return h;
}

/* ---------- student.html៖ ផ្ទាំង ប្រឡង · ហ្វឹកហាត់ · លទ្ធផល ---------- */
function app(){
  var doc=root.document,$=function(i){return doc.getElementById(i)};
  var box=$("res"),exams=$("app"),all=read(),cur=0,msg="";
  /* link = កូដដែលបានភ្ជាប់ · ask = រង់ចាំសិស្សបញ្ជាក់ឈ្មោះ · busy = កំពុងពិនិត្យ · checked = ពិនិត្យចុងក្រោយ · note = បញ្ហាបណ្ដាញ */
  var link=readLink(),ask=null,busy="",checked=0,note="";
  function setHash(h){try{root.history.replaceState(null,"",root.location.pathname+root.location.search+h)}catch(e){}}
  function shown(){return!box.hidden}
  function gradeNow(){
    var c="";try{c=root.localStorage.getItem("rmp_stu_cls")||""}catch(e){}
    var m=/^\D*?(\d+)/.exec(c||(link&&link.cls)||(all[cur]&&all[cur].cls)||"");
    return m&&+m[1]>=7&&+m[1]<=12?+m[1]:0;
  }
  function tabs(on){
    [].forEach.call(doc.querySelectorAll(".stnav [data-tab]"),function(a){
      if(a.dataset.tab===on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
      if(a.dataset.tab==="prac"){var g=gradeNow();a.setAttribute("href","practice.html"+(g?"#g="+g:""))}
    });
  }
  function linkCard(){
    return"<div class='card st-key'><div><b>🔑 "+esc(link.n)+"</b><span class=note>ថ្នាក់ "+esc(link.cls)+" · កូដ ••••• "+esc(link.c.slice(5))+"</span></div>"+
      "<button type=button class='btn alt' id=stSync"+(busy?" disabled":"")+">"+(busy?"⏳ កំពុងពិនិត្យ…":"🔄 ពិនិត្យលទ្ធផលថ្មី")+"</button>"+
      (note&&!busy?"<p class=note role=status>"+esc(note)+"</p>":"")+"</div>";
  }
  function paint(){
    if(cur>=all.length)cur=0;
    var old=$("stIn"),typed=old?old.value:"",focused=old&&doc.activeElement===old,det=box.querySelector("details"),opened=det&&det.open;
    var r=all[cur],many=all.some(function(x){return x.name!==all[0].name});
    var paste="<textarea id=stIn rows=2 aria-label='កូដ ឬតំណពីគ្រូ' placeholder='វាយកូដ ១០ តួ ឬបិទភ្ជាប់សារពីគ្រូ' autocomplete=off autocapitalize=characters spellcheck=false></textarea><button type=button class=btn id=stOk>✅ បើកលទ្ធផល</button>";
    var h=msg?"<div class='card st-msg' role=alert>"+esc(msg)+"</div>":"";
    if(ask)h+="<div class='card st-ask'><div class=big>👤</div><p class=note>តើនេះជាអ្នកមែនទេ?</p><h2>"+esc(ask.head.name)+"</h2><p class=note>ថ្នាក់ "+esc(ask.head.cls)+"</p>"+
      "<button type=button class=btn id=stYes>✅ មែន ជាខ្ញុំ</button><button type=button class='btn alt' id=stNo>❌ មិនមែនខ្ញុំទេ</button></div>";
    else{
      if(busy==="find")h+="<div class='card msg'><div class=big>⏳</div>កំពុងស្វែងរកកូដ…</div>";
      if(link)h+=linkCard();
      if(!r){
        if(link)h+="<div class=card><p style='margin:0'>"+(busy?"⏳ កំពុងទាញលទ្ធផល…":"📭 គ្រូមិនទាន់បង្ហោះលទ្ធផលទេ · កូដរបស់អ្នកភ្ជាប់រួចហើយ ពេលគ្រូបង្ហោះ វានឹងចេញនៅទីនេះ")+"</p></div><details class=card><summary>🔑 ប្ដូរកូដ ឬបិទភ្ជាប់តំណពីគ្រូ</summary>"+paste+"</details>";
        else h+="<div class=card><div class='msg' style='padding:6px 0 12px'><div class=big>📊</div><h2>មើលលទ្ធផលរបស់អ្នក</h2><p class=note>វាយកូដផ្ទាល់ខ្លួនដែលគ្រូឱ្យ (ធ្វើតែម្ដង) ឬបិទភ្ជាប់សារពីគ្រូ</p></div>"+paste+"</div>";
      }else{
        if(all.length>1)h+="<div class=card><label class=st-sel>📅 ជ្រើសខែ<select id=stMo>"+all.map(function(x,i){return"<option value="+i+(i===cur?" selected":"")+">"+monthName(x.mo)+(many?" · "+esc(x.name):"")+"</option>"}).join("")+"</select></label></div>";
        h+=html(r)+"<details class=card><summary>"+(link?"🔑 ប្ដូរកូដ ឬបិទភ្ជាប់តំណពីគ្រូ":"🔑 វាយកូដ ឬបិទភ្ជាប់តំណថ្មីពីគ្រូ")+"</summary>"+paste+"</details>";
      }
      if(r||link)h+="<button type=button class='btn alt st-del' id=stDel>🗑️ លុបលទ្ធផល"+(link?" និងកូដ":"")+"ពីឧបករណ៍នេះ</button><p class=note style='text-align:center'>ប្រើទូរស័ព្ទរួមគ្នា? សូមលុបមុនប្រគល់ឱ្យអ្នកផ្សេង · លទ្ធផលនេះសម្រាប់ជួយរៀន មិនមែនព្រឹត្តិបត្រផ្លូវការទេ</p>";
    }
    box.innerHTML=h;
    var inp=$("stIn");
    if(opened&&box.querySelector("details"))box.querySelector("details").open=true;
    if(inp&&typed){inp.value=typed;if(focused)inp.focus()}
    if($("stMo"))$("stMo").onchange=function(){cur=+this.value;msg="";paint()};
    if($("stOk"))$("stOk").onclick=submit;
    if($("stSync"))$("stSync").onclick=function(){msg="";sync()};
    if($("stYes"))$("stYes").onclick=accept;
    if($("stNo"))$("stNo").onclick=function(){ask=null;msg="មិនបានភ្ជាប់ទេ · សូមពិនិត្យកូដ ឬសួរគ្រូ";paint()};
    if($("stDel"))$("stDel").onclick=function(){
      if(!root.confirm("លុបលទ្ធផលទាំងអស់"+(link?" និងកូដ":"")+"ពីឧបករណ៍នេះ?"))return;
      try{root.localStorage.removeItem(KEY)}catch(e){}
      writeLink(null);link=null;ask=null;busy="";note="";all=[];cur=0;msg="";paint();tabs("res");
    };
  }
  function submit(){
    var v=$("stIn").value,c=extract(v),k=c?"":extractKey(v);
    $("stIn").value="";
    if(c)open(c);
    else if(k)useCode(k);
    else{msg="⚠️ កូដមិនត្រឹមត្រូវ · កូដមាន ១០ តួ (ឧ. ABCDE-23456) ឬចម្លងសារពីគ្រូទាំងមូល";paint();$("stIn")&&($("stIn").value=v)}
  }
  /* កូដថ្មី → រកឈ្មោះ រួចសួរបញ្ជាក់មុនរក្សាទុក */
  function useCode(code){
    msg="";ask=null;
    if(link&&link.c===code){paint();return sync()}
    busy="find";paint();
    return cloudGet(code).then(function(d){
      var head=headOf(d);busy="";
      if(!head)msg="⚠️ រកកូដ "+fmtCode(code)+" មិនឃើញ · សូមពិនិត្យតួអក្សរ ឬសុំកូដថ្មីពីគ្រូ";
      else ask={code:code,head:head};
      paint();
    },function(e){busy="";msg=netMsg(e);paint()});
  }
  function accept(){
    if(!ask)return;
    if(link)all=without(all,link);   /* កូដមុន (សិស្សផ្សេង) → ដកលទ្ធផលរបស់កូដនោះចេញ */
    link={c:ask.code,n:ask.head.name,cls:ask.head.cls,m:{}};
    ask=null;cur=0;
    msg=writeLink(link)&&write(all)?"":"⚠️ ឧបករណ៍នេះមិនអាចរក្សាទុកបានទេ · បិទទំព័រ ត្រូវវាយកូដម្ដងទៀត";
    tabs("res");sync();
  }
  function sync(){
    if(!link||busy)return;
    var code=link.c,newest="";
    function still(){return link&&link.c===code}
    busy="sync";note="";paint();
    return cloudGet(code).then(function(d){
      if(!still())return;
      var head=headOf(d);
      if(!head){
        all=without(all,link);write(all);writeLink(null);link=null;cur=0;
        msg="⚠️ កូដនេះលែងប្រើបានទៀតហើយ · សូមសុំកូដថ្មីពីគ្រូ";return;
      }
      var P=syncPlan(link,head,all);
      return Promise.all(P.fetch.map(function(mo){return cloudGet(code+"_"+mo).then(function(x){return{mo:mo,rec:monthRec(x,mo)}})})).then(function(got){
        if(!still())return;
        var was=all[cur]?idOf(all[cur]):"",had=Object.keys(link.m),R=applySync(all,link,head,got,P.drop);
        got.some(function(g){if(g.rec&&had.indexOf(g.mo)<0){newest=idOf(g.rec);return true}return false});   /* got = ខែថ្មីមុន */
        all=R.recs;link=R.link;write(all);writeLink(link);
        /* ខែថ្មីមកដល់ → បង្ហាញខែថ្មី · បើមិនមាន → នៅខែដែលកំពុងមើល */
        var want=newest||was;cur=0;
        all.some(function(r,i){if(idOf(r)===want){cur=i;return true}return false});
      });
    }).catch(function(e){if(still())note=netMsg(e)}).then(function(){busy="";checked=Date.now();if(shown())paint();tabs(shown()?"res":"exam")});
  }
  function show(on,noSync){
    var res=on==="res";
    doc.body.classList.toggle("vres",res);box.hidden=!res;exams.hidden=res;
    if(res){paint();if(link&&!noSync&&!ask&&Date.now()-checked>AGAIN)sync()}
    tabs(on);
  }
  function open(code){
    ask=null;
    return unpack(code).then(function(r){
      all=merge(read().length?read():all,r);
      msg=write(all)?"":"⚠️ ឧបករណ៍នេះមិនអាចរក្សាទុកបានទេ · បិទទំព័រ លទ្ធផលនឹងបាត់";
      cur=all.indexOf(r);if(cur<0)cur=0;
      show("res");root.scrollTo(0,0);
    },function(e){
      msg=e.message==="old"?"⚠️ កម្មវិធីរុករកនេះចាស់ពេក · សូមធ្វើបច្ចុប្បន្នភាពទូរស័ព្ទ ឬបើកតំណក្នុង Chrome/Safari ថ្មី":"⚠️ តំណមិនពេញលេញ ឬខូច · សូមសុំគ្រូផ្ញើម្ដងទៀត";
      show("res");
    });
  }
  function route(){
    var h=root.location.hash,m=/^#r=([A-Za-z0-9_-]*)/.exec(h),k=/^#k=([A-Za-z0-9-]*)/.exec(h);
    if(m){setHash("#results");return open(m[1])}   /* ដកទិន្នន័យចេញពីរបារអាសយដ្ឋាន និងប្រវត្តិ */
    if(k){
      setHash("#results");var code=normCode(k[1]);msg="";
      if(code&&link&&link.c===code){show("res");return}
      show("res",true);
      if(code)return useCode(code);
      msg="⚠️ តំណកូដមិនពេញលេញ · សូមវាយកូដដោយដៃ";return paint();
    }
    msg="";show(h==="#results"?"res":"exam");
  }
  root.addEventListener("hashchange",route);
  doc.addEventListener("visibilitychange",function(){if(!doc.hidden&&shown()&&link&&!ask&&Date.now()-checked>AGAIN)sync()});
  root.addEventListener("online",function(){if(shown()&&link&&!ask&&note)sync()});
  route();
}

/* ---------- practice.html៖ លាក់ផ្ទាំងពេលកំពុងប្រឡង ៦ កម្រិត (កុំឱ្យចុចចាកចេញ) ---------- */
function practiceNav(){
  var doc=root.document,nav=doc.getElementById("stnav"),ap=doc.getElementById("app");
  if(!nav||!ap)return;
  function sync(){nav.hidden=/[#&]px=1/.test(root.location.hash)||!!ap.dataset.pexv}
  root.addEventListener("hashchange",sync);
  new MutationObserver(sync).observe(ap,{childList:true,attributes:true,attributeFilter:["data-pexv"]});
  sync();
}

root.STL={ALPHA:ALPHA,normCode:normCode,fmtCode:fmtCode,extractKey:extractKey,codeMessage:codeMessage,restObj:restObj,headOf:headOf,monthRec:monthRec,syncPlan:syncPlan,applySync:applySync,without:without,cloudGet:cloudGet,clean:clean,pack:pack,unpack:unpack,plainCode:plainCode,extract:extract,message:message,merge:merge,html:html,monthName:monthName,app:app,practiceNav:practiceNav,MAX:MAX};
})(typeof window!=="undefined"?window:this);
