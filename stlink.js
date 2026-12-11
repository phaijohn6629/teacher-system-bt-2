/* ========================================================================
   📲 តំណលទ្ធផលផ្ទាល់ខ្លួនរបស់សិស្ស (student.html#r=…) · គ្មាន Firestore · គ្មាន Login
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
  function setHash(h){try{root.history.replaceState(null,"",root.location.pathname+root.location.search+h)}catch(e){}}
  function gradeNow(){
    var c="";try{c=root.localStorage.getItem("rmp_stu_cls")||""}catch(e){}
    var m=/^\D*?(\d+)/.exec(c||(all[cur]&&all[cur].cls)||"");
    return m&&+m[1]>=7&&+m[1]<=12?+m[1]:0;
  }
  function tabs(on){
    [].forEach.call(doc.querySelectorAll(".stnav [data-tab]"),function(a){
      if(a.dataset.tab===on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
      if(a.dataset.tab==="prac"){var g=gradeNow();a.setAttribute("href","practice.html"+(g?"#g="+g:""))}
    });
  }
  function paint(){
    if(cur>=all.length)cur=0;
    var r=all[cur],many=all.some(function(x){return x.name!==all[0].name});
    var paste="<textarea id=stIn rows=3 placeholder='បិទភ្ជាប់តំណ ឬសារដែលគ្រូផ្ញើ នៅទីនេះ' autocomplete=off autocapitalize=off spellcheck=false></textarea><button type=button class=btn id=stOk>✅ បើកលទ្ធផល</button>";
    var h=msg?"<div class='card st-msg' role=alert>"+esc(msg)+"</div>":"";
    if(!r)h+="<div class=card><div class='msg' style='padding:6px 0 12px'><div class=big>📊</div><h2>មិនទាន់មានលទ្ធផលទេ</h2><p class=note>សុំតំណលទ្ធផលផ្ទាល់ខ្លួនពីគ្រូ រួចចុចតំណនោះ ឬចម្លងមកបិទភ្ជាប់ខាងក្រោម</p></div>"+paste+"</div>";
    else{
      if(all.length>1)h+="<div class=card><label class=st-sel>📅 ជ្រើសខែ<select id=stMo>"+all.map(function(x,i){return"<option value="+i+(i===cur?" selected":"")+">"+monthName(x.mo)+(many?" · "+esc(x.name):"")+"</option>"}).join("")+"</select></label></div>";
      h+=html(r)+"<details class=card><summary>📋 បិទភ្ជាប់តំណថ្មីពីគ្រូ</summary>"+paste+"</details>"+
        "<button type=button class='btn alt st-del' id=stDel>🗑️ លុបលទ្ធផលពីឧបករណ៍នេះ</button><p class=note style='text-align:center'>ប្រើទូរស័ព្ទរួមគ្នា? សូមលុបមុនប្រគល់ឱ្យអ្នកផ្សេង · លទ្ធផលនេះសម្រាប់ជួយរៀន មិនមែនព្រឹត្តិបត្រផ្លូវការទេ</p>";
    }
    box.innerHTML=h;
    if($("stMo"))$("stMo").onchange=function(){cur=+this.value;msg="";paint()};
    $("stOk").onclick=function(){var c=extract($("stIn").value);if(!c){msg="⚠️ រកមិនឃើញតំណលទ្ធផលក្នុងអត្ថបទនេះទេ · សូមចម្លងសារពីគ្រូទាំងមូល";paint();return}open(c)};
    if($("stDel"))$("stDel").onclick=function(){
      if(!root.confirm("លុបលទ្ធផលទាំងអស់ពីឧបករណ៍នេះ?"))return;
      try{root.localStorage.removeItem(KEY)}catch(e){}
      all=[];cur=0;msg="";paint();tabs("res");
    };
  }
  function show(on){
    var res=on==="res";
    doc.body.classList.toggle("vres",res);box.hidden=!res;exams.hidden=res;
    if(res)paint();tabs(on);
  }
  function open(code){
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
    var h=root.location.hash,m=/^#r=([A-Za-z0-9_-]*)/.exec(h);
    if(m){setHash("#results");return open(m[1])}   /* ដកទិន្នន័យចេញពីរបារអាសយដ្ឋាន និងប្រវត្តិ */
    msg="";show(h==="#results"?"res":"exam");
  }
  root.addEventListener("hashchange",route);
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

root.STL={clean:clean,pack:pack,unpack:unpack,plainCode:plainCode,extract:extract,message:message,merge:merge,html:html,monthName:monthName,app:app,practiceNav:practiceNav,MAX:MAX};
})(typeof window!=="undefined"?window:this);
