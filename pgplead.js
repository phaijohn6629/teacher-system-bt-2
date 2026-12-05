/* ========================================================================
   📥💬 គន្លងអាជីព៖ ផ្ទាំងរបស់ក្រុមបច្ចេកទេស (p23) — Admin · ប្រធាន · អនុប្រធាន
   ១. កំណត់ត្រាការដាក់ និងពិនិត្យផែនការ (លើកទី ១/២)  · Firestore pgpsub/{ឆ្នាំ}_{ID គ្រូ} = {y,t,j,r,u,ub}
   ២. កំណត់ត្រាការប្រឹក្សាលើគោលដៅ ៣                · Firestore pgpcon/{id} = {y,t,j,r,u,ub,o}
   - Admin៖ ផ្ទាំងទាំង ២ ស្ថិតក្នុង pgp.js (ផែនការផ្ទាល់ខ្លួននៅតែឯកជន) · ប្រធាន/អនុប្រធាន៖ ផ្ទុកតែឯកសារនេះ
   - ❗ repo សាធារណៈ៖ ហាមសរសេរទិន្នន័យគ្រូក្នុងកូដ
   ======================================================================== */
(function(root){
"use strict";
/*@CORE*/
var TABS=[["sub","📥 ការដាក់ និងពិនិត្យ"],["con","💬 ការប្រឹក្សា ៣ គោលដៅ"]];
var ST1=[["","មិនទាន់ដាក់"],["rev","ពិនិត្យរួច-ស្នើកែសម្រួល"],["ok","សម្រេចឯកភាព"]];
var ST2=[["","មិនទាន់កែ"],["ok","កែសម្រួលរួច-ឯកភាព"]];
var FILTERS=[["","ទាំងអស់"],["none","មិនទាន់ដាក់"],["rev","រង់ចាំកែសម្រួល"],["ok","ឯកភាពរួច"]];
var CHIPS=[
  ["str","ចំណុចខ្លាំង",["គោលដៅមានភាពច្បាស់លាស់ និងឆ្លើយតបនឹងតម្រូវការជាក់ស្ដែងក្នុងថ្នាក់រៀន។","សកម្មភាពអនុវត្តមានលំដាប់លំដោយ និងអាចអនុវត្តបានជាក់ស្ដែង។"]],
  ["imp","អនុសាសន៍កែលម្អ (SMART)",["គួរបញ្ជាក់សូចនាករវាស់វែង (ជាភាគរយ ឬចំនួនសិស្ស) ឱ្យកាន់តែច្បាស់លាស់។","គួរកំណត់ពេលវេលាសម្រេចគោលដៅ (កាលបរិច្ឆេទចាប់ផ្ដើម និងបញ្ចប់) ឱ្យជាក់លាក់។","គួរបន្ថែមភស្តុតាងគាំទ្រ (កិច្ចតែងការ រូបភាពសកម្មភាព ឬលទ្ធផលតេស្តសិស្ស)។","គួរភ្ជាប់គោលដៅទៅនឹងការប្រើប្រាស់វិធីសាស្ត្របង្រៀនសកម្ម ឬបច្ចេកវិទ្យា (ICT)។"]],
  ["sup","ការគាំទ្រពីប្រធានក្រុម",["ប្រធានក្រុមនឹងចុះសង្កេតថ្នាក់រៀន និងផ្ដល់មតិត្រឡប់ក្នុងខែបន្ទាប់។","ស្នើចូលរួមចែករំលែកបទពិសោធន៍ក្នុងកិច្ចប្រជុំក្រុមបច្ចេកទេស។"]]
];
var MAX={note:300,title:200,fb:900,concl:600,nm:100};
var T_SUB="កំណត់ត្រាការដាក់ និងពិនិត្យផែនការគន្លងអាជីពគ្រូបង្រៀន",T_CON="កំណត់ត្រាការប្រឹក្សាលើផែនការគន្លងអាជីពគ្រូបង្រៀន",
  GROUP="ក្រុមបច្ចេកទេសគណិតវិទ្យា",L_HEAD="ប្រធានក្រុមបច្ចេកទេស",L_TEACHER="គ្រូអ្នកទទួលប្រឹក្សា",L_AGREE="បានឃើញ និងឯកភាព",L_MGMT="ជ.គណៈគ្រប់គ្រងសាលារៀនជំនាន់ថ្មី",L_CONCL="សន្និដ្ឋានរួម / ការព្រមព្រៀងបន្ទាប់";
var MON=["មករា","កុម្ភៈ","មីនា","មេសា","ឧសភា","មិថុនា","កក្កដា","សីហា","កញ្ញា","តុលា","វិច្ឆិកា","ធ្នូ"];
function h(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function kh(n){return String(n).replace(/\d/g,function(d){return"០១២៣៤៥៦៧៨៩"[d]})}
function okYear(y){return/^20\d\d$/.test(String(y))}
function yearLabel(y){return kh(+y)+" - "+kh(+y+1)}
function str(v,n){return typeof v==="string"?v.slice(0,n):""}
function okDate(s){return/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(s||"")?s:""}
function dateTxt(s){var a=okDate(s)?s.split("-").map(Number):null;return a?"ថ្ងៃទី"+kh(a[2])+" ខែ"+MON[a[1]-1]+" ឆ្នាំ"+kh(a[0]):""}
function dmy(s){return okDate(s)?kh(s.split("-").reverse().join("/")):""}
function okSt(v,list){return list.some(function(x){return x[0]===v})?v:""}
function stName(v,list){return list.filter(function(x){return x[0]===okSt(v,list)})[0][1]}
function manual(t){return/^x_[a-z0-9]{4,20}$/.test(t)}
/* ---------- ការដាក់ និងពិនិត្យ ---------- */
function cleanRow(o){o=o&&typeof o==="object"?o:{};return{nm:str(o.nm,MAX.nm),d1:okDate(o.d1),s1:okSt(o.s1,ST1),d2:okDate(o.d2),s2:okSt(o.s2,ST2),note:str(o.note,MAX.note)}}
/* ជួរបង្ហាញ = បញ្ជីគ្រូ (តាមលំដាប់) + ឈ្មោះបន្ថែមដោយដៃ · recs = {ID:row} */
function listRows(teachers,recs){
  var seen={},out=[];
  (teachers||[]).forEach(function(t){if(!t||!t.id||seen[t.id])return;seen[t.id]=1;out.push({t:t.id,nm:t.name||t.id,man:false,row:cleanRow(recs[t.id])})});
  Object.keys(recs||{}).filter(function(k){return!seen[k]}).sort().forEach(function(k){var r=cleanRow(recs[k]);out.push({t:k,nm:r.nm||k,man:true,row:r})});
  return out;
}
function agreed(r){return r.s1==="ok"||r.s2==="ok"}
function state(r){return agreed(r)?"ok":r.s1==="rev"?"rev":"none"}
function match(x,q,f){return(!q||x.nm.toLowerCase().indexOf(q.trim().toLowerCase())>=0)&&(!f||state(x.row)===f)}
/* គ្រូដែលដកចេញពីគន្លងអាជីព (បញ្ជីគ្រូមេ និងកំណត់ត្រាចាស់ មិនត្រូវបានលុប) · ids = បញ្ជីក្នុង Cloud (គ្មាន → លំនាំដើម) */
var DEF_HIDE=["T009","T011"],HY="2000",HT="hidden",HID=HY+"_"+HT;   /* pgpsub/2000_hidden = ការកំណត់រួមគ្រប់ឆ្នាំ (ស្ថិតក្នុង rules ស្រាប់) */
function cleanHide(o){
  if(!o||!Array.isArray(o.ids))return DEF_HIDE.slice();
  return o.ids.filter(function(x,i,a){return typeof x==="string"&&x&&x.length<=40&&a.indexOf(x)===i}).slice(0,200);
}
function setHide(ids,t,on){var a=ids.filter(function(x){return x!==t});if(on)a.push(t);return a}
function active(rows,ids){return rows.filter(function(x){return ids.indexOf(x.t)<0})}
function summary(rows){var s={all:rows.length,ok:0,rev:0,none:0};rows.forEach(function(x){s[state(x.row)]++});return s}
function sumText(s){return"សរុប "+kh(s.all)+" នាក់ · ឯកភាពរួច "+kh(s.ok)+" នាក់ · រង់ចាំកែសម្រួល "+kh(s.rev)+" នាក់ · មិនទាន់ដាក់ "+kh(s.none)+" នាក់"}
/* ---------- ការប្រឹក្សា ---------- */
function cleanCon(o){
  o=o&&typeof o==="object"?o:{};
  var g=Array.isArray(o.goals)?o.goals:[];
  return{tnm:str(o.tnm,MAX.nm),date:okDate(o.date),rd:o.rd==="2"?"2":"1",goals:[0,1,2].map(function(i){var x=g[i]||{};return{title:str(x.title,MAX.title),fb:str(x.fb,MAX.fb)}}),concl:str(o.concl,MAX.concl)};
}
function conEmpty(c){return!c.concl&&c.goals.every(function(g){return!g.title&&!g.fb})}
/* បន្ថែមពាក្យប្រឹក្សា៖ មួយឃ្លាមួយបន្ទាត់ · មិនបញ្ចូលស្ទួន · មិនលើសប្រវែងកំណត់ */
function addPhrase(text,p,max){
  text=String(text||"");
  if(text.indexOf(p)>=0)return{v:text,s:"dup"};
  var base=text.replace(/\s+$/,""),v=base?base+"\n"+p:p;
  return v.length>max?{v:text,s:"full"}:{v:v,s:"ok"};
}
/* ---------- ឯកសារបោះពុម្ព ---------- */
function head(school,title,sub){
  return"<div class=hd><div class=moul>ព្រះរាជាណាចក្រកម្ពុជា</div><div class=moul style='font-size:11pt'>ជាតិ សាសនា ព្រះមហាក្សត្រ</div></div>"+
    "<div class=pgl-sch><div class=moul>"+h(school)+"</div><div class=moul>កម្មវិធីសាលារៀនជំនាន់ថ្មី</div><div>"+GROUP+"</div></div>"+
    "<h2 class=moul>"+title+"</h2><div class=pgl-sub>"+sub+"</div>";
}
function stCell(date,s,list){return(date?"<div>"+dmy(date)+"</div>":"")+"<div"+(s==="ok"?" class=pgl-b":"")+">"+stName(s,list)+"</div>"}
/* foot = ជើងហត្ថលេខាស្តង់ដារ (wpFoot) */
function subHtml(rows,y,o){
  var body=rows.map(function(x,i){var r=x.row,skip=r.s1==="ok"&&!r.s2&&!r.d2;   /* ឯកភាពតាំងពីលើកទី ១ → លើកទី ២ មិនចាំបាច់ */
    return"<tr><td>"+kh(i+1)+"</td><td class=pgl-l>"+h(x.nm)+"</td><td>"+stCell(r.d1,r.s1,ST1)+"</td><td>"+(skip?"—":stCell(r.d2,r.s2,ST2))+"</td><td class=pgl-l>"+h(r.note)+"</td></tr>"}).join("");
  return"<div class='pg rpt pgl pgls'>"+head(o.school,T_SUB,"ឆ្នាំសិក្សា "+yearLabel(y))+
    "<table class='ct pgl-t'><colgroup><col style='width:7%'><col style='width:24%'><col style='width:23%'><col style='width:22%'><col style='width:24%'></colgroup>"+
    "<thead><tr><th>ល.រ</th><th>ឈ្មោះលោកគ្រូ-អ្នកគ្រូ</th><th>លើកទី ១</th><th>លើកទី ២</th><th>កំណត់សម្គាល់</th></tr></thead><tbody>"+(body||"<tr><td colspan=5>—</td></tr>")+"</tbody></table>"+
    "<p class=pgl-sum>"+sumText(summary(rows))+"</p>"+(o.foot||"")+"</div>";
}
/* ជើងហត្ថលេខា ៣ ជួរ (ស្តង់ដារ .rsg)៖ ឆ្វេង គណៈគ្រប់គ្រង · កណ្ដាល គ្រូ · ស្ដាំ ប្រធានក្រុម + កាលបរិច្ឆេទ */
function sgCol(n,top,title,img,name){return"<div class='rc rc"+n+"'>"+top+"<div class='rb moul'>"+title+"</div><div class=rs>"+img+"</div>"+(name===null?"":"<div class=rn>"+(h(name)||"&nbsp;")+"</div>")+"</div>"}
function conFoot(c,o){
  var sig=o.sig?"<img src='"+h(o.sig)+"' class=sgi alt=''>":"";
  return"<div class='cxf rsg pgl-sg'>"+sgCol(1,"<div class=rt>"+L_AGREE+"</div>",L_MGMT,"",null)+sgCol(2,"",L_TEACHER,"",c.tnm)+
    sgCol(3,(o.lunar?"<div class=rt>"+h(o.lunar)+"</div>":"")+"<div class=rt>រាជធានីភ្នំពេញ, "+h(o.day||"ថ្ងៃទី....... ខែ........... ឆ្នាំ...........")+"</div>",L_HEAD,sig,o.headName||"")+"</div>";
}
function textBox(v,compact){if(compact)v=v.replace(/\s*\n+\s*/g," ");return v?"<div class=pgl-box>"+h(v)+"</div>":"<div class='pgl-box pgl-empty'><i></i><i></i><i></i></div>"}
function conHtml(c,y,o){
  c=cleanCon(c);
  return"<div class='pg rpt pgl pglc'"+(o.fs?" style='--pgl-fs:"+(+o.fs)+"pt'":"")+">"+head(o.school,T_CON,"ឆ្នាំសិក្សា "+yearLabel(y)+" · លើកទី "+kh(c.rd))+
    "<div class=pgl-info><span>ឈ្មោះលោកគ្រូ-អ្នកគ្រូ៖ <b>"+h(c.tnm)+"</b></span><span>កាលបរិច្ឆេទប្រឹក្សា៖ <b>"+(dateTxt(c.date)||"................................")+"</b></span></div>"+
    c.goals.map(function(g,i){return"<div class=pgl-goal><div class=pgl-gh><span class=moul>គោលដៅទី"+kh(i+1)+"</span>"+(g.title?" ៖ <b>"+h(g.title)+"</b>":"")+"</div>"+textBox(g.fb,o.compact)+"</div>"}).join("")+
    "<div class=pgl-goal><div class=pgl-gh><span class=moul>"+L_CONCL+"</span></div>"+textBox(c.concl,o.compact)+"</div>"+conFoot(c,o)+"</div>";
}
/*@END*/

/* ======================== Browser ======================== */
var S={tab:"sub",box:null,y:"",saving:false,sig:"",hide:DEF_HIDE.slice(),hopen:false,hbusy:false,
  log:{y:"",st:"idle",err:"",cloud:{},ed:{},q:"",f:""},
  con:{t:"",st:"idle",err:"",list:[],cur:null},chips:{}};
function el(){return document.getElementById("p23")}
function lead(){return typeof canK==="function"&&canK()}
function me(){return who.id}
function F(){return root.FB}
function nowY(){return String(typeof syStart==="function"?parseInt(syStart(),10):new Date().getFullYear())}
function today(){var d=new Date(),z=function(x){return("0"+x).slice(-2)};return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())}
function norm(s){return String(s||"").replace(/[​‌‍\s]/g,"")}
function teachers(){return(typeof data!=="undefined"&&data||[]).map(function(t){var x=typeof tinfo==="function"?tinfo(t):t;return{id:String(t.id),name:x.name||t.name||t.id,rl:t.rl||""}})}
function tsig(){return teachers().map(function(t){return t.id+":"+t.name+":"+t.rl}).join("|")}
function say(m){if(typeof notify==="function")notify(m)}
function errText(e){
  var c=e&&e.code||"";
  if(/permission-denied/.test(c))return"Cloud បដិសេធ (permission-denied)៖ Admin ត្រូវ Publish «firestore.rules» ថ្មីក្នុង Firebase Console ហើយបើកកម្មវិធីម្ដង (ដើម្បីកត់បញ្ជីប្រធាន/អនុប្រធាន)";
  if(/unavailable|offline|network/.test(c))return"មិនអាចភ្ជាប់ Cloud បានទេ · សូមពិនិត្យអ៊ីនធឺណិត";
  return"កំហុស Cloud៖ "+(c||e&&e.message||e);
}
/* ---------- សេចក្ដីព្រាង (sessionStorage · លុបពេលចាកចេញ) ---------- */
function dkey(){return"pgplDraft_"+me()}
var dT=null,restored=false;
function dirtyLog(){return Object.keys(S.log.ed).some(function(y){return Object.keys(S.log.ed[y]).length})}
function dirty(){return dirtyLog()||!!(S.con.cur&&S.con.cur.dirty)}
function draftSet(){
  clearTimeout(dT);dT=null;if(!who)return;
  try{
    if(!dirty()){sessionStorage.removeItem(dkey());return}
    var v=JSON.stringify({ed:S.log.ed,cur:S.con.cur&&S.con.cur.dirty?S.con.cur:null});
    if(root.LSG)LSG.set(sessionStorage,dkey(),v);else sessionStorage.setItem(dkey(),v);
  }catch(e){}
}
function draftSoon(){clearTimeout(dT);dT=setTimeout(draftSet,400)}
function draftLoad(){
  if(restored)return;restored=true;
  try{
    var o=JSON.parse(sessionStorage.getItem(dkey()));if(!o)return;
    Object.keys(o.ed||{}).forEach(function(y){if(!okYear(y))return;Object.keys(o.ed[y]).forEach(function(t){var e=o.ed[y][t];(S.log.ed[y]||(S.log.ed[y]={}))[t]={row:cleanRow(e.row),base:e.base|0}})});
    if(o.cur&&o.cur.t&&okYear(o.cur.y)){S.con.cur={id:o.cur.id||"",t:String(o.cur.t),y:String(o.cur.y),r:o.cur.r|0,rec:cleanCon(o.cur.rec),dirty:true};S.con.t=S.con.cur.t}
  }catch(e){}
}
/* ---------- Cloud ---------- */
function query(col,k,v){var f=F();if(!f||!root.db)return Promise.reject({code:"offline"});return f.getDocs(f.query(f.collection(root.db,col),f.where(k,"==",v)))}
function parse(d){var v=d.data(),j;if(!v||!okYear(v.y))return null;try{j=JSON.parse(v.j)}catch(e){console.error("pgpl parse",d.id);return null}return{id:d.id,t:String(v.t),y:v.y,r:v.r|0,u:v.u||"",ub:v.ub||"",o:v.o||"",j:j}}
function loadLog(){
  var L=S.log,y=S.y;L.y=y;L.st="loading";L.err="";L.cloud={};paint();
  return Promise.all([query("pgpsub","y",y),query("pgpsub","y",HY)]).then(function(res){
    var m={},hc=null;res[0].forEach(function(d){var x=parse(d);if(x&&d.id!==HID)m[x.t]={r:x.r,row:cleanRow(x.j)}});
    res[1].forEach(function(d){if(d.id===HID){var x=parse(d);if(x)hc=x.j}});
    if(L.y!==y)return;L.cloud=m;L.st="ready";applyHide(cleanHide(hc));paint();
  },function(e){if(L.y!==y)return;console.error("pgpsub load",e&&e.code);L.err=errText(e);L.st="error";paint()});
}
function loadCon(){
  var C=S.con,t=C.t;if(!t)return;C.st="loading";C.err="";C.list=[];paint();
  return query("pgpcon","t",t).then(function(sn){
    var a=[];sn.forEach(function(d){var x=parse(d);if(x){x.j=cleanCon(x.j);a.push(x)}});
    if(C.t!==t)return;C.list=sortCon(a);C.st="ready";paint();
  },function(e){if(C.t!==t)return;console.error("pgpcon load",e&&e.code);C.err=errText(e);C.st="error";paint()});
}
function sortCon(a){return a.sort(function(p,q){return(q.j.date||"").localeCompare(p.j.date||"")||q.u.localeCompare(p.u)})}
/* សរសេរក្នុង transaction ដែលពិនិត្យលេខកំណែ (r) · ឯកសារមានស្រាប់ → tx.update */
function write(col,id,fixed,j,base,force){
  var f=F();if(!f||!root.db)return Promise.reject({code:"offline"});
  var ref=f.doc(root.db,col,id);
  return f.runTransaction(root.db,function(tx){
    return tx.get(ref).then(function(sn){
      var cur=sn.exists()?sn.data().r|0:0;
      if(!force&&cur!==base)throw{pgplConflict:true,r:cur};
      var doc={j:j,r:cur+1,u:new Date().toISOString(),ub:me()};
      if(fixed.y)doc.y=fixed.y;
      if(sn.exists())tx.update(ref,doc);else{doc.t=fixed.t;if(col==="pgpcon")doc.o=me();tx.set(ref,doc)}
      return{r:cur+1,u:doc.u};
    });
  });
}
function remove(col,id){var f=F();return f.deleteDoc(f.doc(root.db,col,id))}

/* ---------- ការដាក់ និងពិនិត្យ ---------- */
function recs(){
  var m={},ed=S.log.ed[S.y]||{};
  Object.keys(S.log.cloud).forEach(function(t){m[t]=S.log.cloud[t].row});
  Object.keys(ed).forEach(function(t){m[t]=ed[t].row});
  return m;
}
function allRows(){return listRows(teachers(),recs())}
function rows(){return active(allRows(),S.hide)}
/* ដកចេញ / ស្ដារវិញ */
function applyHide(ids){
  S.hide=ids;var C=S.con;
  if(C.t&&ids.indexOf(C.t)>=0&&!(C.cur&&C.cur.dirty)){C.t="";C.cur=null;C.list=[];C.st="idle"}
}
function writeHide(t,on){
  var f=F();if(!f||!root.db)return Promise.reject({code:"offline"});
  var ref=f.doc(root.db,"pgpsub",HID);
  return f.runTransaction(root.db,function(tx){
    return tx.get(ref).then(function(sn){
      var old=null;if(sn.exists())try{old=JSON.parse(sn.data().j)}catch(e){}
      var ids=setHide(cleanHide(old),t,on),doc={j:JSON.stringify({ids:ids}),r:(sn.exists()?sn.data().r|0:0)+1,u:new Date().toISOString(),ub:me()};
      if(sn.exists())tx.update(ref,doc);else{doc.y=HY;doc.t=HT;tx.set(ref,doc)}
      return ids;
    });
  });
}
function hideTeacher(t,on){
  if(S.hbusy)return;
  var x=allRows().filter(function(r){return r.t===t})[0];
  if(on&&!confirm("ដក «"+(x?x.nm:t)+"» ចេញពីផែនការគន្លងអាជីព (គ្រប់ឆ្នាំសិក្សា)?\n\nបញ្ជីគ្រូ និងកំណត់ត្រាដែលបានរក្សាទុក មិនត្រូវបានលុបទេ · អាចស្ដារវិញបាននៅខាងក្រោមតារាង"))return;
  S.hbusy=true;
  writeHide(t,on).then(function(ids){S.hbusy=false;applyHide(ids);draftSet();paint();say(on?"បានដកចេញពីបញ្ជី":"↩ បានស្ដារវិញ")},
    function(e){S.hbusy=false;console.error("pgpsub hide",e&&e.code);alert("មិនអាចរក្សាទុកបានទេ\n\n"+errText(e))});
}
function editRow(t,k,v){
  var all=S.log.ed[S.y]||(S.log.ed[S.y]={}),e=all[t];
  if(!e){var c=S.log.cloud[t];e=all[t]={row:cleanRow(c&&c.row),base:c?c.r:0}}
  e.row[k]=v;draftSoon();paintStatus();
}
function addName(){
  var n=prompt("ឈ្មោះលោកគ្រូ-អ្នកគ្រូ (ដែលមិនទាន់មានក្នុងបញ្ជីគ្រូ)៖");if(n===null)return;
  n=n.trim().slice(0,MAX.nm);if(!n)return;
  var dup=allRows().filter(function(x){return x.nm===n})[0];
  if(dup){alert(S.hide.indexOf(dup.t)>=0?"ឈ្មោះនេះត្រូវបានដកចេញ · សូមស្ដារវិញនៅខាងក្រោមតារាង":"ឈ្មោះនេះមានក្នុងតារាងរួចហើយ");return}
  var t="x_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  S.log.q="";S.log.f="";editRow(t,"nm",n);paint();
}
function delName(t){
  var c=S.log.cloud[t],y=S.y;
  if(!confirm("លុបជួរឈ្មោះនេះចេញពីឆ្នាំសិក្សា "+yearLabel(y)+"?"))return;
  var done=function(){delete S.log.cloud[t];if(S.log.ed[y])delete S.log.ed[y][t];draftSet();paint()};
  if(c)remove("pgpsub",y+"_"+t).then(done,function(e){alert("មិនអាចលុបបានទេ\n\n"+errText(e))});else done();
}
function saveLog(force){
  var y=S.y,ed=S.log.ed[y]||{},ids=Object.keys(ed);
  if(S.saving||!ids.length)return;
  S.saving=true;paintStatus();
  var conflicts=[],fail=null,done=0;
  ids.reduce(function(p,t){return p.then(function(){
    var e=ed[t],j=JSON.stringify(e.row);
    return write("pgpsub",y+"_"+t,{y:y,t:t},j,e.base,force).then(function(res){
      done++;if(S.log.y===y)S.log.cloud[t]={r:res.r,row:cleanRow(JSON.parse(j))};
      if(JSON.stringify(e.row)===j)delete ed[t];else e.base=res.r;
    },function(x){if(x&&x.pgplConflict)conflicts.push(t);else fail=x});
  })},Promise.resolve()).then(function(){
    S.saving=false;draftSet();paintStatus();
    if(fail){alert("រក្សាទុកបាន "+kh(done)+"/"+kh(ids.length)+" ជួរ · សេចក្ដីព្រាងនៅដដែល\n\n"+errText(fail));return}
    if(conflicts.length){
      var names=allRows().filter(function(x){return conflicts.indexOf(x.t)>=0}).map(function(x){return"• "+x.nm}).join("\n");
      if(confirm("ជួរខាងក្រោមត្រូវបានកែពីឧបករណ៍ ឬអ្នកផ្សេង៖\n"+names+"\n\nOK = សរសេរជាន់ដោយទិន្នន័យលើអេក្រង់\nCancel = កុំរក្សាទុក (ចុច «↻ ទាញពី Cloud» ដើម្បីមើលកំណែថ្មី)"))saveLog(true);
      return;
    }
    say("✅ បានរក្សាទុក "+kh(done)+" ជួរ");
  });
}
function reloadLog(){
  if(Object.keys(S.log.ed[S.y]||{}).length&&!confirm("បោះបង់ការកែដែលមិនទាន់រក្សាទុក ហើយទាញពី Cloud?"))return;
  delete S.log.ed[S.y];draftSet();loadLog();
}

/* ---------- ការប្រឹក្សា ---------- */
function tName(t){var x=allRows().filter(function(r){return r.t===t})[0];if(x)return x.nm;var c=S.con.list[0];return c&&c.t===t&&c.j.tnm||t}
function blankCur(t){return{id:"",t:t,y:S.y,r:0,rec:cleanCon({tnm:tName(t),date:today()}),dirty:false}}
function keep(){return!(S.con.cur&&S.con.cur.dirty)||confirm("បោះបង់ការកែកំណត់ត្រាប្រឹក្សាដែលមិនទាន់រក្សាទុក?")}
function pickTeacher(t){
  if(!keep()){paint();return}
  S.con.t=t;S.con.cur=t?blankCur(t):null;S.con.list=[];S.con.st="idle";draftSet();
  if(t)loadCon();else paint();
}
function openRec(id){
  var x=S.con.list.filter(function(r){return r.id===id})[0];if(!x||!keep())return;
  S.con.cur={id:x.id,t:x.t,y:x.y,r:x.r,rec:cleanCon(x.j),dirty:false};draftSet();paint();
  var f=S.box&&S.box.querySelector("#pglForm");if(f)f.scrollIntoView({block:"start"});
}
function newRec(){if(!keep())return;S.con.cur=blankCur(S.con.t);draftSet();paint()}
function conTouch(){var c=S.con.cur;c.dirty=true;draftSoon();paintStatus()}
function saveCon(force){
  var c=S.con.cur;if(S.saving||!c)return;
  if(!c.rec.date){alert("សូមបញ្ចូលកាលបរិច្ឆេទប្រឹក្សា");return}
  if(conEmpty(c.rec)){alert("សូមសរសេរមតិប្រឹក្សាយ៉ាងតិចមួយប្រអប់");return}
  c.rec.tnm=tName(c.t)||c.rec.tnm;
  var id=c.id||c.y+"_"+c.t+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),y=c.y,j=JSON.stringify(c.rec);
  S.saving=true;paintStatus();
  write("pgpcon",id,{y:y,t:c.t},j,c.r,force).then(function(res){
    S.saving=false;
    var old=S.con.list.filter(function(r){return r.id===id})[0];
    c.id=id;c.r=res.r;if(JSON.stringify(c.rec)===j&&c.y===y)c.dirty=false;
    if(S.con.t===c.t)S.con.list=sortCon(S.con.list.filter(function(r){return r.id!==id}).concat([{id:id,t:c.t,y:y,r:res.r,u:res.u,ub:me(),o:old?old.o:me(),j:cleanCon(JSON.parse(j))}]));
    draftSet();paintHistory();paintStatus();say("✅ បានរក្សាទុកកំណត់ត្រាប្រឹក្សា");
  },function(e){
    S.saving=false;paintStatus();draftSet();
    if(e&&e.pgplConflict){
      if(confirm("កំណត់ត្រានេះត្រូវបានកែ ឬលុបពីឧបករណ៍ ឬអ្នកផ្សេង។\n\nOK = សរសេរជាន់ដោយទិន្នន័យលើអេក្រង់\nCancel = កុំរក្សាទុក"))saveCon(true);
      return;
    }
    alert("មិនបានរក្សាទុកទេ (សេចក្ដីព្រាងនៅដដែល)\n\n"+errText(e));
  });
}
function canDelRec(x){return(typeof isAdm==="function"&&isAdm())||x.o===me()}
function delRec(id){
  var x=S.con.list.filter(function(r){return r.id===id})[0];if(!x||!canDelRec(x))return;
  if(!confirm("លុបកំណត់ត្រាប្រឹក្សា "+(dateTxt(x.j.date)||"")+" (លើកទី "+kh(x.j.rd)+") ជាអចិន្ត្រៃយ៍?"))return;
  remove("pgpcon",id).then(function(){
    S.con.list=S.con.list.filter(function(r){return r.id!==id});
    if(S.con.cur&&S.con.cur.id===id)S.con.cur=blankCur(S.con.t);
    draftSet();paint();say("🗑️ បានលុប");
  },function(e){alert("មិនអាចលុបបានទេ\n\n"+errText(e))});
}

/* ---------- បោះពុម្ព ---------- */
function school(){return typeof inf==="function"?inf().school:"វិទ្យាល័យបឹងត្របែក"}
/* រូបហត្ថលេខាដាក់តែពេលអ្នកបោះពុម្ពជាប្រធានក្រុមផ្ទាល់ (កុំដាក់ហត្ថលេខាអ្នកផ្សេងក្រោមតួនាទីប្រធាន) */
function isHead(){return norm(who&&who.rl)==="ប្រធាន"}
function headName(){var t=teachers().filter(function(x){return norm(x.rl)==="ប្រធាន"})[0];return t?t.name:""}
function ready(fn){
  if(root.SCHX&&!(typeof FONTS_READY!=="undefined"&&FONTS_READY))SCHX.fontsOk().then(fn);else fn();   /* Safari៖ ហ្វុងរួចរាល់ → បោះពុម្ពភ្លាមក្នុង click */
}
function printLog(){
  if(S.log.st!=="ready")return;
  var list=rows();if(!list.length){alert("មិនទាន់មានគ្រូក្នុងបញ្ជីទេ");return}
  if(Object.keys(S.log.ed[S.y]||{}).length&&!confirm("មានការកែដែលមិនទាន់រក្សាទុក · បោះពុម្ពតាមទិន្នន័យលើអេក្រង់?"))return;
  ready(function(){doPrint(subHtml(list,S.y,{school:school(),foot:wpFoot(isHead()?me():"",who.name,L_HEAD)}))});
}
/* ១ ទំព័រ A4៖ វាស់ក្នុង #prt ក្រៅអេក្រង់ (ទទឹង 180mm) ហើយបន្ថយអក្សរម្ដងបន្តិច · ផ្ទៃកម្ពស់ 258mm តូចជាងទំព័រ (Safari/PDF) */
/* ១) រក្សាបន្ទាត់ដូចវាយ · ២) បើមិនល្ម → តម្រៀបឃ្លាជាកថាខណ្ឌ (compact) */
var TRIES=[[11],[10.5],[10],[9.5],[9],[8.5],[10,1],[9.5,1],[9,1],[8.5,1],[8,1],[7.5,1]],PAGE_MM=258;
function fitCon(rec,y){
  var d=rec.date?rec.date.split("-").map(Number):null;
  var o={school:school(),headName:headName(),day:dateTxt(rec.date),lunar:d&&root.KhCal?KhCal.fmt(d[0],d[1],d[2]):"",sig:isHead()&&root.SCHX?safeSrc(SCHX.getSig(me())):""};
  if(typeof prtNow==="function")prtNow();
  var p=document.getElementById("prt"),html="",fits=false;
  p.style.cssText="display:block;position:absolute;left:-10000px;top:0;width:180mm";
  for(var i=0;i<TRIES.length&&!fits;i++){
    o.fs=TRIES[i][0];o.compact=!!TRIES[i][1];html=conHtml(rec,y,o);
    p.innerHTML=(typeof khSeg==="function"?khSeg(html):html)+"<div style='height:"+PAGE_MM+"mm'></div>";
    fits=p.firstElementChild.getBoundingClientRect().height<=p.lastElementChild.getBoundingClientRect().height;
  }
  p.style.cssText="";p.innerHTML="";
  return{html:html,fits:fits};
}
function printCon(rec,y){
  ready(function(){
    var r=fitCon(cleanCon(rec),y);
    if(!r.fits&&!confirm("⚠️ អត្ថបទវែងពេក មិនល្ម ១ ទំព័រ A4 ទេ (អាចហូរទៅទំព័រទី ២)\n\nOK = បោះពុម្ពទោះយ៉ាងណា"))return;
    doPrint(r.html);
  });
}

/* ---------- HTML ផ្ទាំង ---------- */
function opts(list,v){return list.map(function(x){return"<option value='"+h(x[0])+"'"+(x[0]===v?" selected":"")+">"+h(x[1])+"</option>"}).join("")}
function years(){var m={},c=+nowY();[c-1,c,c+1,S.y,S.log.y,S.con.cur&&S.con.cur.y].concat(Object.keys(S.log.ed),S.con.list.map(function(x){return x.y})).forEach(function(y){if(okYear(y))m[y]=1});return Object.keys(m).sort()}
function yearOpts(v){return opts(years().map(function(y){return[y,yearLabel(y)]}),v)}
function errBox(e,btn){return"<div class=pgp-err role=alert>⚠️ "+h(e)+"</div><button type=button data-la="+btn+">↻ ព្យាយាមម្ដងទៀត</button>"}
function rowE(x,i){
  var r=x.row,k=function(n){return"data-lr='"+h(x.t)+"' data-lk="+n},hide=match(x,S.log.q,S.log.f)?"":" hidden";
  var st=function(n,list,v,label){return"<select "+k(n)+" data-s='"+v+"' aria-label='"+label+"'>"+opts(list,v)+"</select>"};
  return"<tr data-row='"+h(x.t)+"'"+hide+"><td class=pgl-no>"+kh(i+1)+"</td><td class=pgl-nm>"+h(x.nm)+(x.man?" <button type=button class='danger sm-btn' data-la=delname data-id='"+h(x.t)+"' aria-label='លុបជួរ'>🗑️</button>":"")+
    " <button type=button class=pgl-x data-la=hide data-id='"+h(x.t)+"' title='ដកចេញពីបញ្ជី' aria-label='ដក "+h(x.nm)+" ចេញពីបញ្ជី'>×</button></td>"+
    "<td data-h='លើកទី ១'><input type=date "+k("d1")+" value='"+r.d1+"' aria-label='កាលបរិច្ឆេទដាក់ លើកទី ១'>"+st("s1",ST1,r.s1,"ស្ថានភាព លើកទី ១")+"</td>"+
    "<td data-h='លើកទី ២'><input type=date "+k("d2")+" value='"+r.d2+"' aria-label='កាលបរិច្ឆេទកែ លើកទី ២'>"+st("s2",ST2,r.s2,"ស្ថានភាព លើកទី ២")+"</td>"+
    "<td data-h='កំណត់សម្គាល់'><textarea "+k("note")+" rows=2 maxlength="+MAX.note+" aria-label='កំណត់សម្គាល់'>"+h(r.note)+"</textarea></td></tr>";
}
function hiddenE(){
  var a=allRows().filter(function(x){return S.hide.indexOf(x.t)>=0});
  if(!a.length)return"";
  return"<details class=pgl-hidden"+(S.hopen?" open":"")+"><summary>👁 បានដកចេញពីបញ្ជី "+kh(a.length)+" នាក់</summary><ul>"+a.map(function(x){
    return"<li><span>"+h(x.nm)+"</span><button type=button data-la=unhide data-id='"+h(x.t)+"'>↩ ស្ដារវិញ</button></li>"}).join("")+"</ul></details>";
}
function subE(){
  var L=S.log;
  var bar="<div class=pgp-tools><label>ឆ្នាំសិក្សា <select data-ly>"+yearOpts(S.y)+"</select></label>";
  if(L.st!=="ready")return bar+"</div>"+(L.st==="error"?errBox(L.err,"reloadlog"):"<p class=note>⏳ កំពុងផ្ទុក…</p>");
  var list=rows();
  return bar+"<button type=button class=primary data-la=savelog>💾 រក្សាទុក</button><button type=button data-la=printlog>🖨️ របាយការណ៍សង្ខេប</button><button type=button data-la=reloadlog>↻ ទាញពី Cloud</button><span class=pgp-status data-lst></span></div>"+
    "<div class=pgp-tools><input type=search data-lq placeholder='🔎 ស្វែងរកឈ្មោះ' value='"+h(L.q)+"'><select data-lf aria-label='ត្រងតាមស្ថានភាព'>"+opts(FILTERS,L.f)+"</select><button type=button data-la=addname>＋ បន្ថែមឈ្មោះ</button></div>"+
    "<p class=note data-lsum>"+sumText(summary(list))+"</p>"+
    "<table class=pgl-tbl><thead><tr><th>ល.រ</th><th>ឈ្មោះលោកគ្រូ-អ្នកគ្រូ</th><th>លើកទី ១</th><th>លើកទី ២</th><th>កំណត់សម្គាល់</th></tr></thead><tbody>"+list.map(rowE).join("")+"</tbody></table>"+
    (list.length?"":"<p class=note>មិនទាន់មានគ្រូក្នុងបញ្ជីទេ</p>")+hiddenE()+"<p class=note>របាយការណ៍បោះពុម្ពរាប់បញ្ចូលគ្រូទាំងអស់ក្នុងតារាង (មិនគិតការស្វែងរក/ត្រង · មិនរាប់អ្នកដែលបានដកចេញ)</p>";
}
function chipsE(i){
  var open=S.chips[i]===undefined?!(root.matchMedia&&root.matchMedia("(max-width:700px)").matches):S.chips[i];
  var fb=S.con.cur.rec.goals[i].fb;
  return"<details class=pgl-chips data-lc="+i+(open?" open":"")+"><summary>💬 ពាក្យពេចន៍ប្រឹក្សាស្រាប់</summary>"+CHIPS.map(function(c,n){
    return"<div class='pgl-cat "+c[0]+"'><b>"+c[1]+"</b><div>"+c[2].map(function(p,m){return"<button type=button data-la=chip data-g="+i+" data-p="+n+"."+m+(fb.indexOf(p)>=0?" class=on":"")+">"+h(p)+"</button>"}).join("")+"</div></div>"}).join("")+"</details>";
}
function formE(){
  var c=S.con.cur,r=c.rec;
  return"<section class=pgp-card id=pglForm><h3>"+(c.id?"កែកំណត់ត្រាដែលបានរក្សាទុក":"កំណត់ត្រាប្រឹក្សាថ្មី")+"</h3><div class=pgp-grid>"+
    "<label class=pgp-f><span>ឆ្នាំសិក្សា</span><select data-lm=y>"+yearOpts(c.y)+"</select></label>"+
    "<label class=pgp-f><span>កាលបរិច្ឆេទប្រឹក្សា</span><input type=date data-lm=date value='"+r.date+"'></label>"+
    "<label class=pgp-f><span>លើកទី</span><select data-lm=rd>"+opts([["1","លើកទី ១"],["2","លើកទី ២"]],r.rd)+"</select></label></div></section>"+
    r.goals.map(function(g,i){return"<section class=pgp-card><h3>គោលដៅទី"+kh(i+1)+"</h3><label class=pgp-f><span>ចំណងជើងគោលដៅ (មិនចាំបាច់)</span><input data-lg="+i+" data-lk=title maxlength="+MAX.title+" value='"+h(g.title)+"'></label>"+
      chipsE(i)+"<label class=pgp-f><span>មតិប្រឹក្សា</span><textarea data-lg="+i+" data-lk=fb rows=5 maxlength="+MAX.fb+">"+h(g.fb)+"</textarea></label></section>"}).join("")+
    "<section class=pgp-card><h3>"+L_CONCL+"</h3><textarea data-lm=concl rows=4 maxlength="+MAX.concl+" aria-label='"+L_CONCL+"'>"+h(r.concl)+"</textarea></section>"+
    "<div class='pgp-tools pgl-bar'><button type=button class=primary data-la=savecon>💾 រក្សាទុក</button><button type=button data-la=printcon>🖨️ បោះពុម្ព</button><button type=button data-la=newrec>＋ កំណត់ត្រាថ្មី</button><span class=pgp-status data-lst></span></div>";
}
function historyE(){
  var C=S.con;
  if(C.st==="loading")return"<p class=note>⏳ កំពុងផ្ទុកប្រវត្តិ…</p>";
  if(C.st==="error")return errBox(C.err,"reloadcon");
  if(!C.list.length)return"<p class=note>មិនទាន់មានកំណត់ត្រាប្រឹក្សាដែលបានរក្សាទុកទេ</p>";
  return"<ul class=pgl-his>"+C.list.map(function(x){var on=C.cur&&C.cur.id===x.id;
    return"<li"+(on?" class=on":"")+"><span><b>"+(dateTxt(x.j.date)||"—")+"</b><small>លើកទី "+kh(x.j.rd)+" · ឆ្នាំ "+yearLabel(x.y)+"</small></span><span class=pgl-hb><button type=button data-la=open data-id='"+h(x.id)+"'>✏️ បើក</button><button type=button data-la=printrec data-id='"+h(x.id)+"' aria-label='បោះពុម្ព'>🖨️</button>"+(canDelRec(x)?"<button type=button class=danger data-la=delrec data-id='"+h(x.id)+"' aria-label='លុប'>🗑️</button>":"")+"</span></li>"}).join("")+"</ul>";
}
function conE(){
  var C=S.con,L=rows();
  if(C.t&&!L.some(function(x){return x.t===C.t}))L.push({t:C.t,nm:C.cur&&C.cur.rec.tnm||C.t});
  return"<div class=pgp-tools><label>លោកគ្រូ-អ្នកគ្រូ <select data-lt>"+opts([["","— ជ្រើសរើសគ្រូ —"]].concat(L.map(function(x){return[x.t,x.nm]})),C.t)+"</select></label></div>"+
    (!C.t?"<p class=note>សូមជ្រើសរើសគ្រូ ដើម្បីសរសេរ ឬមើលកំណត់ត្រាប្រឹក្សា</p>":
    "<section class=pgp-card><h3>ប្រវត្តិការប្រឹក្សា</h3><div data-lhis>"+historyE()+"</div></section>"+(C.cur?formE():""));
}
function status(){
  if(S.saving)return["⏳ កំពុងរក្សាទុក…",true];
  if(S.tab==="sub"){var n=Object.keys(S.log.ed[S.y]||{}).length;return n?["● មិនទាន់រក្សាទុក ("+kh(n)+" ជួរ)",true]:["✅ ទិន្នន័យត្រូវនឹង Cloud",false]}
  var c=S.con.cur;if(!c)return["",false];
  return c.dirty?["● មិនទាន់រក្សាទុក",true]:c.id?["✅ បានរក្សាទុកក្នុង Cloud",false]:["ថ្មី (មិនទាន់មានក្នុង Cloud)",false];
}
function paintStatus(){
  var b=S.box;if(!b)return;var s=status();
  [].forEach.call(b.querySelectorAll("[data-lst]"),function(e){e.textContent=s[0];e.className="pgp-status"+(s[1]?" dirty":"")});
  [].forEach.call(b.querySelectorAll("[data-la^=save]"),function(e){e.disabled=S.saving});
}
function paintHistory(){var e=S.box&&S.box.querySelector("[data-lhis]");if(e)e.innerHTML=historyE()}
function paint(){
  var b=S.box;if(!b||!lead())return;
  var y=root.scrollY;
  S.sig=tsig();
  b.innerHTML="<p class=note>👥 ចែករំលែករវាង Admin · ប្រធាន · អនុប្រធានក្រុមបច្ចេកទេស · គ្រូផ្សេងមើលមិនឃើញ</p>"+(S.tab==="sub"?subE():conE());
  root.scrollTo(0,y);
  paintStatus();
}

/* ---------- ព្រឹត្តិការណ៍ ---------- */
function refilter(){
  var list=rows(),b=S.box;
  list.forEach(function(x){var tr=b.querySelector("[data-row='"+x.t+"']");if(tr)tr.hidden=!match(x,S.log.q,S.log.f)});
}
function onInput(e){
  var t=e.target,d=t.dataset,c=S.con.cur;
  if(t.hasAttribute("data-lq")){S.log.q=t.value;refilter();return}
  if(d.lr){editRow(d.lr,d.lk,t.value);if(t.tagName==="SELECT"){t.dataset.s=t.value;var s=S.box.querySelector("[data-lsum]");if(s)s.textContent=sumText(summary(rows()))}return}
  if(!c)return;
  if(d.lg!==undefined){c.rec.goals[+d.lg][d.lk]=t.value;conTouch();return}
  if(d.lm){if(d.lm==="y"){if(okYear(t.value))c.y=t.value}else c.rec[d.lm]=t.value;conTouch()}
}
function onChange(e){
  var t=e.target;
  if(t.hasAttribute("data-ly")){S.y=t.value;loadLog();return}
  if(t.hasAttribute("data-lf")){S.log.f=t.value;refilter();return}
  if(t.hasAttribute("data-lt")){pickTeacher(t.value);return}
  if(t.dataset.lr||t.dataset.lm||t.dataset.lg!==undefined)onInput(e);
}
function onClick(e){
  var s=e.target.closest("summary");
  if(s){var det=s.parentNode;if(det.className==="pgl-hidden")S.hopen=!det.open;if(det.dataset.lc!==undefined)S.chips[det.dataset.lc]=!det.open;return}
  var b=e.target.closest("button[data-la]");if(!b)return;
  var id=b.dataset.id,c=S.con.cur;
  switch(b.dataset.la){
    case"savelog":saveLog();break;
    case"printlog":printLog();break;
    case"reloadlog":reloadLog();break;
    case"addname":addName();break;
    case"delname":delName(id);break;
    case"hide":hideTeacher(id,true);break;
    case"unhide":hideTeacher(id,false);break;
    case"chip":
      var i=+b.dataset.g,p=b.dataset.p.split("."),r=addPhrase(c.rec.goals[i].fb,CHIPS[+p[0]][2][+p[1]],MAX.fb);
      if(r.s==="dup"){say("ឃ្លានេះមានក្នុងប្រអប់រួចហើយ");return}
      if(r.s==="full"){say("ប្រអប់ពេញហើយ (អតិបរមា "+kh(MAX.fb)+" តួអក្សរ)");return}
      c.rec.goals[i].fb=r.v;var ta=S.box.querySelector("textarea[data-lg='"+i+"']");ta.value=r.v;ta.scrollTop=ta.scrollHeight;b.classList.add("on");conTouch();break;
    case"savecon":saveCon();break;
    case"printcon":printCon(c.rec,c.y);break;
    case"newrec":newRec();break;
    case"open":openRec(id);break;
    case"printrec":var x=S.con.list.filter(function(r){return r.id===id})[0];if(x)printCon(x.j,x.y);break;
    case"delrec":delRec(id);break;
    case"reloadcon":loadCon();break;
  }
}
/* បើកផ្ទាំង tab ក្នុង box (pgp.js ឬស៊ុមខាងក្រោម) */
function mount(box,tab){
  if(!lead()){box.innerHTML="";return}
  draftLoad();
  if(!S.y)S.y=nowY();
  S.tab=tab==="con"?"con":"sub";
  if(S.box!==box){S.box=box;box.addEventListener("input",onInput);box.addEventListener("change",onChange);box.addEventListener("click",onClick)}
  if(S.log.y!==S.y||S.log.st==="idle"||S.log.st==="error")loadLog();   /* ផ្ទាំងប្រឹក្សាក៏ត្រូវការឈ្មោះដែលបន្ថែមដោយដៃ */
  else paint();
  if(S.tab==="con"&&S.con.t&&(S.con.st==="idle"||S.con.st==="error"))loadCon();
}
/* បញ្ជីគ្រូប្ដូរពី Cloud → គូរឡើងវិញ (តែពេលប្ដូរ ដើម្បីកុំបិទ select ដែលកំពុងបើក) */
function sync(){if(S.box&&S.box.isConnected&&S.sig!==tsig())paint()}
/* ស៊ុមផ្ទាំងសម្រាប់ប្រធាន/អនុប្រធាន (មិនមែន Admin → មិនផ្ទុក pgp.js) */
var own="sub";
function shell(){
  var b=el();if(!b)return;
  if(!lead()){b.innerHTML="";S.box=null;return}
  if(S.box&&b.contains(S.box)){sync();return}
  b.innerHTML="<div class=pgp-ui><h2>🧭 ផែនការគន្លងអាជីព · ក្រុមបច្ចេកទេស</h2><div class=pgp-tabs role=tablist>"+TABS.map(function(x){return"<button type=button role=tab data-ltab="+x[0]+" aria-selected="+(own===x[0])+">"+x[1]+"</button>"}).join("")+"</div><div></div></div>";
  var ui=b.firstChild;
  ui.querySelector(".pgp-tabs").addEventListener("click",function(e){var t=e.target.closest("button[data-ltab]");if(!t)return;own=t.dataset.ltab;
    [].forEach.call(this.children,function(x){x.setAttribute("aria-selected",x===t)});mount(ui.lastChild,own)});
  mount(ui.lastChild,own);
}
if(root.document&&root.addEventListener){
  root.document.addEventListener("visibilitychange",function(){if(root.document.visibilityState==="hidden"&&dT)draftSet()});
  root.addEventListener("beforeunload",function(e){if(who&&dirty()){draftSet();e.preventDefault();e.returnValue=""}});
  if(!root.renderPgp)root.renderPgp=shell;
}
root.PGPL={tabs:TABS,mount:mount,sync:sync,_state:S,_fit:fitCon};
})(typeof window!=="undefined"?window:this);
