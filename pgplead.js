/* ========================================================================
   🧭 គន្លងអាជីព (p23)៖ ផ្ទាំងសង្ខេប · ការដាក់ផែនការ/កំណត់ត្រា · ការប្រឹក្សា
   - ប្រធានក្រុម (T001) តែម្នាក់គត់ បញ្ចូល/កែ/លុបបាន
   - គ្រូផ្សេង (រួមទាំងអនុប្រធាន)៖ មើលតែប៉ុណ្ណោះ → កាតផ្ទាល់ខ្លួន + ចំនួនសរុបគ្មានឈ្មោះ + ប្រវត្តិប្រឹក្សារបស់ខ្លួន
   Firestore៖
   pgpsub/{ឆ្នាំ}_{ID គ្រូ}  = {y,t,j,r,u,ub,lg?}  · j = ផែនការ · lg = កំណត់ត្រាគន្លងអាជីព (field ដាច់ពី j ដើម្បីកុំឱ្យកំណែចាស់លុប)
   pgpsub/{ឆ្នាំ}_summary    = ចំនួនសរុបគ្មានឈ្មោះ (គ្រូទាំងអស់អានបាន)
   pgpcon/{id}              = {y,t,j,r,u,ub,o}
   - ❗ repo សាធារណៈ៖ ហាមសរសេរទិន្នន័យគ្រូក្នុងកូដ
   ======================================================================== */
(function(root){
"use strict";
/*@CORE*/
var TABS=[["sub","📥 ការដាក់ និងពិនិត្យ"],["con","💬 ការប្រឹក្សា ៣ គោលដៅ"]];
var ST1=[["","មិនទាន់ដាក់"],["rev","ពិនិត្យរួច-ស្នើកែសម្រួល"],["ok","សម្រេចឯកភាព"]];
var ST2=[["","មិនទាន់កែ"],["ok","កែសម្រួលរួច-ឯកភាព"]];
var LGS=[["","មិនទាន់ដាក់"],["more","បានដាក់-ត្រូវបំពេញបន្ថែម"],["ok","ឯកភាពរួច"]];
var FILTERS=[["","ទាំងអស់"],["noplan","មិនទាន់ដាក់ផែនការ"],["norec","មិនទាន់ដាក់កំណត់ត្រា"],["nocon","មិនទាន់ប្រឹក្សា"],["done","រួចរាល់ទាំង ៣"]];
var HEAD_ID="T001",SUMT="summary",LGMAX=99;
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
/* កំណត់ត្រាគន្លងអាជីព (lg)៖ ទទួល object ឬ JSON string · n = ចំនួនដងបានទទួល · d = ថ្ងៃទទួលចុងក្រោយ */
function cleanLg(o){
  if(typeof o==="string"){try{o=JSON.parse(o)}catch(e){o=null}}
  o=o&&typeof o==="object"?o:{};var n=Math.floor(+o.n);
  return{s:okSt(o.s,LGS),n:n>0?Math.min(n,LGMAX):0,d:okDate(o.d),note:str(o.note,MAX.note)};
}
/* ចំនួនដងប្រឹក្សា គិតពីកំណត់ត្រាប្រឹក្សាពិត · list = [{t,date}] → {ID:{n,last}} */
function conCounts(list){var m={};(list||[]).forEach(function(c){var x=m[c.t]||(m[c.t]={n:0,last:""});x.n++;if(okDate(c.date)>x.last)x.last=c.date});return m}
/* ជួរបង្ហាញ = បញ្ជីគ្រូ (តាមលំដាប់) + ឈ្មោះបន្ថែមដោយដៃ · recs = {ID:row} · lgs = {ID:lg} · cons = conCounts() */
function listRows(teachers,recs,lgs,cons){
  var seen={},out=[];recs=recs||{};lgs=lgs||{};cons=cons||{};
  function add(t,nm,man){var r=cleanRow(recs[t]);out.push({t:t,nm:nm||r.nm||t,man:man,row:r,lg:cleanLg(lgs[t]),con:cons[t]||{n:0,last:""}})}
  (teachers||[]).forEach(function(t){if(!t||!t.id||seen[t.id])return;seen[t.id]=1;add(t.id,t.name||t.id,false)});
  Object.keys(recs).filter(function(k){return!seen[k]&&k!==SUMT&&k!=="hidden"}).sort().forEach(function(k){add(k,"",true)});
  return out;
}
function agreed(r){return r.s1==="ok"||r.s2==="ok"}
function state(r){return agreed(r)?"ok":r.s1==="rev"?"rev":"none"}
function complete(x){return state(x.row)==="ok"&&x.lg.s==="ok"&&x.con.n>0}
function match(x,q,f){
  if(q&&x.nm.toLowerCase().indexOf(q.trim().toLowerCase())<0)return false;
  return f==="noplan"?state(x.row)==="none":f==="norec"?!x.lg.s:f==="nocon"?!x.con.n:f==="done"?complete(x):true;
}
/* ចំនួនសរុបគ្មានឈ្មោះ (រក្សាក្នុង {ឆ្នាំ}_summary) */
function stats(rows){
  var s={all:rows.length,plan:{ok:0,rev:0,none:0},rec:{ok:0,more:0,none:0},con:{done:0,times:0}};
  rows.forEach(function(x){s.plan[state(x.row)]++;s.rec[x.lg.s||"none"]++;if(x.con.n){s.con.done++;s.con.times+=x.con.n}});
  return s;
}
function cleanStats(o){
  if(typeof o==="string"){try{o=JSON.parse(o)}catch(e){return null}}
  if(!o||!o.plan||!o.rec||!o.con)return null;
  var n=function(v){v=Math.floor(+v);return v>0?Math.min(v,9999):0};
  return{all:n(o.all),plan:{ok:n(o.plan.ok),rev:n(o.plan.rev),none:n(o.plan.none)},rec:{ok:n(o.rec.ok),more:n(o.rec.more),none:n(o.rec.none)},con:{done:n(o.con.done),times:n(o.con.times)}};
}
/* ទិន្នន័យត្រូវសរសេរ៖ ឯកសារមានស្រាប់ → តែ field ដែលបានកែ (j · lg ផ្សេងទៀតនៅដដែល) · e = {row,lg,dj,dl} */
function patchDoc(exists,e,key,meta){
  var d={r:meta.r,u:meta.u,ub:meta.ub};
  if(!exists){d.y=key.y;d.t=key.t}
  if(!exists||e.dj)d.j=JSON.stringify(e.row);
  if(e.dl)d.lg=JSON.stringify(e.lg);
  return d;
}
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
function dd(s){return"<span class=pgl-dt>"+dmy(s)+"</span>"}
function rdCell(n,date,txt){return"<div class=pgl-rd><span>ទី "+n+"</span>"+(date?" "+dd(date):"")+"</div><div"+(txt.b?" class=pgl-b":"")+">"+txt.t+"</div>"}
/* កំណត់សម្គាល់៖ មានតែមួយ → បង្ហាញត្រង់ៗ · មានទាំងពីរ → ដាក់ស្លាក «ផែនការ៖» / «កំណត់ត្រា៖» */
function noteCell(pn,ln){
  if(pn&&ln)return"<div><b>ផែនការ៖</b> "+h(pn)+"</div><div><b>កំណត់ត្រា៖</b> "+h(ln)+"</div>";
  return pn||ln?"<div>"+h(pn||ln)+"</div>":"";
}
function recCell(g){
  if(!g.s&&!g.n&&!g.d)return"<div>"+stName("",LGS)+"</div>";
  return"<div"+(g.s==="ok"?" class=pgl-b":"")+">"+stName(g.s,LGS)+"</div>"+(g.n?"<div>"+kh(g.n)+" ដង</div>":"")+(g.d?"<div>"+dd(g.d)+"</div>":"");
}
function conCell(c){return c.n?"<div>"+kh(c.n)+" ដង</div>"+(c.last?"<div>"+dd(c.last)+"</div>":""):"<div>—</div>"}
function totalsHtml(rows){
  var s=stats(rows);
  return"<div class=pgl-tot><p class=pgl-sum>"+sumText(summary(rows))+"</p>"+
    "<p class=pgl-sum>កំណត់ត្រាគន្លងអាជីព៖ ឯកភាពរួច "+kh(s.rec.ok)+" នាក់ · ត្រូវបំពេញបន្ថែម "+kh(s.rec.more)+" នាក់ · មិនទាន់ដាក់ "+kh(s.rec.none)+" នាក់</p>"+
    "<p class=pgl-sum>ការប្រឹក្សា៖ បានប្រឹក្សា "+kh(s.con.done)+" នាក់ (សរុប "+kh(s.con.times)+" ដង) · មិនទាន់ប្រឹក្សា "+kh(s.all-s.con.done)+" នាក់</p></div>";
}
/* foot = ជើងហត្ថលេខាស្តង់ដារ (wpFoot) · ៦ ជួរឈរ A4 បញ្ឈរ (ត្រូវនឹងអេក្រង់ ១ ទល់ ១) */
function subHtml(rows,y,o,pg){
  pg=pg||{};var first=pg.first!==false,last=pg.last!==false,from=pg.from|0,all=pg.all||rows;
  var body=rows.map(function(x,i){var r=x.row,skip=r.s1==="ok"&&!r.s2&&!r.d2;   /* ឯកភាពតាំងពីលើកទី ១ → លើកទី ២ មិនចាំបាច់ */
    return"<tr><td>"+kh(from+i+1)+"</td><td class=pgl-l>"+h(x.nm)+"</td><td class=pgl-l>"+rdCell("១",r.d1,{t:stName(r.s1,ST1),b:r.s1==="ok"})+
      (skip?"<div class=pgl-rd><span>ទី ២</span></div><div>—</div>":rdCell("២",r.d2,{t:stName(r.s2,ST2),b:r.s2==="ok"}))+"</td><td>"+recCell(x.lg)+"</td><td>"+conCell(x.con)+"</td><td class=pgl-l>"+noteCell(r.note,x.lg.note)+"</td></tr>"}).join("");
  return"<div class='pg rpt pgl pgls'>"+(first?head(o.school,T_SUB,"ឆ្នាំសិក្សា "+yearLabel(y)):"")+
    "<table class='ct pgl-t'><colgroup><col style='width:5%'><col style='width:19%'><col style='width:21%'><col style='width:19%'><col style='width:15%'><col style='width:21%'></colgroup>"+
    "<thead><tr><th>ល.រ</th><th>ឈ្មោះលោកគ្រូ-អ្នកគ្រូ</th><th>ផែនការ</th><th>កំណត់ត្រាគន្លងអាជីព</th><th>ការប្រឹក្សា</th><th>កំណត់សម្គាល់</th></tr></thead><tbody>"+(body||"<tr><td colspan=6>—</td></tr>")+"</tbody></table>"+
    (last?"<div class=pgl-end>"+totalsHtml(all)+(o.foot||"")+"</div>":"")+"</div>";
}
/* បែងជាទំព័រច្បាស់លាស់ (Safari/WebKit មិនគោរព break-inside លើ <tr>)៖ h = កម្ពស់ជួរ · first = កម្ពស់មុនជួរទី ១ · th = កម្ពស់ក្បាលតារាង · end = កម្ពស់ចុងបញ្ចប់ (សរុប+ហត្ថលេខា) · page = កម្ពស់ទំព័រ */
function chunkRows(h,first,th,end,page){
  var out=[],i=0,n=h.length;
  while(i<n||!out.length){
    var used=out.length?th:first,j=i;
    while(j<n&&used+h[j]<=page){used+=h[j];j++}
    if(j===i&&i<n)j=i+1;   /* ជួរខ្ពស់ជាងទំព័រ → ទុកតែឯង */
    out.push([i,j]);i=j;
    if(i>=n){
      if(used+end>page&&j-out[out.length-1][0]>1){var l=out.pop();out.push([l[0],j-1]);out.push([j-1,j])}   /* ចុងបញ្ចប់មិនល្មម → ទាញជួរចុងក្រោយទៅទំព័រថ្មី */
      break;
    }
  }
  return out;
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
/* ---------- ផ្ទាំងសង្ខេប (Dynamic Look) ---------- */
function pc(a,b){return b?Math.round(a*100/b):0}
function ring(p,label){
  return"<svg class=cp-ring viewBox='0 0 120 120' role=img aria-label='"+h(label+" "+kh(p)+"%")+"'><circle class=cp-track cx=60 cy=60 r=48 />"+
    (p>0?"<circle class=cp-val cx=60 cy=60 r=48 pathLength=100 stroke-dasharray='"+Math.min(p,100)+" 100' transform='rotate(-90 60 60)' />":"")+
    "<text x=60 y=68>"+kh(p)+"%</text></svg>";
}
function kpi(cls,title,done,all,sub){return"<div class='an-card cp-kpi "+cls+"'><b class=cp-kt>"+title+"</b>"+ring(pc(done,all),title)+"<strong>"+kh(done)+" / "+kh(all)+" នាក់</strong><small>"+sub+"</small></div>"}
/* click = true (ប្រធាន)៖ ផ្នែករបារជាប៊ូតុងច្រោះបញ្ជី · false (គ្រូ)៖ មើលតែប៉ុណ្ណោះ */
function barRow(title,segs,all,click){
  return"<div class=cp-bar><b>"+title+"</b><div class=cp-stack>"+segs.filter(function(g){return g[1]}).map(function(g){return"<i class=cp-"+g[0]+" style='width:"+(g[1]*100/(all||1)).toFixed(2)+"%'></i>"}).join("")+"</div><div class=cp-leg>"+
    segs.map(function(g){var t="<i class=cp-"+g[0]+"></i>"+g[2]+" <b>"+kh(g[1])+"</b>";return click&&g[3]?"<button type=button data-la=filter data-f="+g[3]+">"+t+"</button>":"<span>"+t+"</span>"}).join("")+"</div></div>";
}
function dashHtml(s,click){
  return"<div class=cp-kpis><div class='an-card cp-kpi cp-n'><b class=cp-kt>លោកគ្រូ-អ្នកគ្រូ</b><span class=cp-big>"+kh(s.all)+"</span><small>នាក់ក្នុងបញ្ជី</small></div>"+
    kpi("cp-p","📥 ផែនការ",s.plan.ok+s.plan.rev,s.all,"ឯកភាពរួច "+kh(s.plan.ok)+" នាក់")+
    kpi("cp-r","📒 កំណត់ត្រា",s.rec.ok+s.rec.more,s.all,"ឯកភាពរួច "+kh(s.rec.ok)+" នាក់")+
    kpi("cp-c","💬 ការប្រឹក្សា",s.con.done,s.all,"សរុប "+kh(s.con.times)+" ដង")+"</div>"+
    "<div class='an-card cp-bars'>"+
    barRow("ផែនការគន្លងអាជីព",[["ok",s.plan.ok,"ឯកភាពរួច"],["mid",s.plan.rev,"រង់ចាំកែសម្រួល"],["no",s.plan.none,"មិនទាន់ដាក់","noplan"]],s.all,click)+
    barRow("កំណត់ត្រាគន្លងអាជីព",[["ok",s.rec.ok,"ឯកភាពរួច"],["mid",s.rec.more,"ត្រូវបំពេញបន្ថែម"],["no",s.rec.none,"មិនទាន់ដាក់","norec"]],s.all,click)+
    barRow("ការពិនិត្យ/ប្រឹក្សា",[["ok",s.con.done,"បានប្រឹក្សា"],["no",s.all-s.con.done,"មិនទាន់ប្រឹក្សា","nocon"]],s.all,click)+"</div>";
}
var TONE={ok:"ok",rev:"mid",more:"mid"};
function chip(tone,text){return"<span class='cp-chip cp-"+(tone||"no")+"'>"+text+"</span>"}
function chipsOf(x){
  var p=state(x.row);
  return chip(TONE[p],"ផែនការ៖ "+(p==="ok"?"ឯកភាពរួច":p==="rev"?"រង់ចាំកែសម្រួល":"មិនទាន់ដាក់"))+
    chip(TONE[x.lg.s],"កំណត់ត្រា៖ "+stName(x.lg.s,LGS))+
    chip(x.con.n?"ok":"","ប្រឹក្សា "+kh(x.con.n)+" ដង");
}
function line2(k,v){return v?"<div class=cp-ln><span>"+k+"</span><b>"+v+"</b></div>":""}
/* កាតផ្ទាល់ខ្លួន៖ x = {nm,row,lg,con} */
function myCard(x,y){
  var r=x.row,g=x.lg,p=state(r);
  return"<section class='an-card cp-me'><h3>🪪 "+h(x.nm)+" <small>ឆ្នាំសិក្សា "+yearLabel(y)+"</small></h3><div class=cp-mine>"+
    "<div class='cp-box cp-"+(TONE[p]||"no")+"'><b>📥 ផែនការគន្លងអាជីព</b><em>"+(p==="ok"?"✅ ឯកភាពរួច":p==="rev"?"🟡 រង់ចាំកែសម្រួល":"⚪ មិនទាន់ដាក់")+"</em>"+
      line2("លើកទី ១",(dmy(r.d1)?dmy(r.d1)+" · ":"")+(r.s1||r.d1?stName(r.s1,ST1):""))+line2("លើកទី ២",(dmy(r.d2)?dmy(r.d2)+" · ":"")+(r.s2||r.d2?stName(r.s2,ST2):""))+(r.note?"<p>"+h(r.note)+"</p>":"")+"</div>"+
    "<div class='cp-box cp-"+(TONE[g.s]||"no")+"'><b>📒 កំណត់ត្រាគន្លងអាជីព</b><em>"+(g.s==="ok"?"✅ ":g.s?"🟡 ":"⚪ ")+stName(g.s,LGS)+"</em>"+
      line2("បានទទួល",g.n?kh(g.n)+" ដង":"")+line2("ចុងក្រោយ",dmy(g.d))+(g.note?"<p>"+h(g.note)+"</p>":"")+"</div>"+
    "<div class='cp-box cp-"+(x.con.n?"ok":"no")+"'><b>💬 ការពិនិត្យ/ប្រឹក្សា</b><em>"+kh(x.con.n)+" ដង</em>"+line2("ចុងក្រោយ",dmy(x.con.last))+"</div></div></section>";
}
/* ប្រវត្តិប្រឹក្សារបស់ខ្លួន (មើលតែប៉ុណ្ណោះ) · list = [{j}] */
function historyRO(list){
  if(!list.length)return"<p class=note>មិនទាន់មានកំណត់ត្រាប្រឹក្សាក្នុងឆ្នាំសិក្សានេះទេ</p>";
  return list.map(function(x){var c=cleanCon(x.j);
    return"<details class=cp-con><summary><b>"+(dateTxt(c.date)||"—")+"</b> · លើកទី "+kh(c.rd)+"</summary>"+
      c.goals.map(function(g,i){return g.title||g.fb?"<div class=cp-goal><b>គោលដៅទី"+kh(i+1)+(g.title?" ៖ "+h(g.title):"")+"</b><p>"+h(g.fb)+"</p></div>":""}).join("")+
      (c.concl?"<div class=cp-goal><b>"+L_CONCL+"</b><p>"+h(c.concl)+"</p></div>":"")+"</details>"}).join("");
}
/* ផ្ទាំងរបស់គ្រូ (គ្មានប្រអប់បញ្ចូល គ្មានប៊ូតុងរក្សាទុក/លុប) · m = {nm,y,years,row,lg,cons,stats} · cons = កំណត់ត្រាប្រឹក្សារបស់ខ្លួន ឆ្នាំ y */
function staffHtml(m){
  var cc=conCounts(m.cons.map(function(x){return{t:"me",date:cleanCon(x.j).date}})).me||{n:0,last:""},s=cleanStats(m.stats);
  return"<div class=cp-years>"+m.years.map(function(y){return"<button type=button class=an-pill data-la=year data-y="+y+" aria-pressed="+(y===m.y)+">"+yearLabel(y)+"</button>"}).join("")+
      "<button type=button class=an-pill data-la=reloadme>↻ ទាញពី Cloud</button></div>"+
    "<p class=note>👁 មើលតែប៉ុណ្ណោះ · ការបញ្ចូល និងកែប្រែ ធ្វើដោយប្រធានក្រុមបច្ចេកទេស · បើឃើញខុស សូមប្រាប់ប្រធានក្រុម</p>"+
    myCard({nm:m.nm,row:cleanRow(m.row),lg:cleanLg(m.lg),con:cc},m.y)+
    "<h3 class=cp-h>📊 ស្ថានភាពរួមក្នុងក្រុម</h3>"+(s?dashHtml(s,false):"<p class=note>ប្រធានក្រុមមិនទាន់ធ្វើបច្ចុប្បន្នភាពចំនួនសរុបសម្រាប់ឆ្នាំនេះទេ</p>")+
    "<h3 class=cp-h>💬 ប្រវត្តិការប្រឹក្សារបស់ខ្ញុំ</h3>"+historyRO(m.cons);
}
/*@END*/

/* ======================== Browser ======================== */
var S={tab:"sub",box:null,y:"",saving:false,sig:"",hide:DEF_HIDE.slice(),hopen:false,hbusy:false,
  log:{y:"",st:"idle",err:"",cloud:{},cons:[],ed:{},open:{},q:"",f:""},
  me:{y:"",st:"idle",err:"",row:null,lg:null,stats:null,cons:[]},
  con:{t:"",st:"idle",err:"",list:[],cur:null},chips:{}};
function el(){return document.getElementById("p23")}
function member(){return!!(who&&who.role!=="monitor")}
function lead(){return member()&&who.id===HEAD_ID}   /* អ្នកកែបានតែម្នាក់ · ការការពារពិតនៅ firestore.rules */
function me(){return who.id}
function F(){return root.FB}
function nowY(){return String(typeof syStart==="function"?parseInt(syStart(),10):new Date().getFullYear())}
function today(){var d=new Date(),z=function(x){return("0"+x).slice(-2)};return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())}
function norm(s){return String(s||"").replace(/[​‌‍\s]/g,"")}
function teachers(){return(typeof data!=="undefined"&&data||[]).filter(function(t){return typeof sjKey!=="function"||!isHead()||sjKey(t.sj)==="math"||t.id===who.id}).map(function(t){var x=typeof tinfo==="function"?tinfo(t):t;return{id:String(t.id),name:x.name||t.name||t.id,rl:t.rl||""}})}
function tsig(){return teachers().map(function(t){return t.id+":"+t.name+":"+t.rl}).join("|")}
function say(m){if(typeof notify==="function")notify(m)}
/* saving = បរាជ័យពេលរក្សាទុក (មានសេចក្ដីព្រាងក្នុងឧបករណ៍) · «ឯកសារធំពេក» មិនមែនកូតាប្រចាំថ្ងៃ */
function errText(e,saving){
  var c=e&&e.code||"";
  if(/resource-exhausted/.test(c)&&!/too large|exceeds/i.test(String(e.message||"")))return"⏳ Cloud ពេញកូតាប្រចាំថ្ងៃ។ "+(saving?"ការកែរបស់អ្នកនៅរក្សាក្នុងឧបករណ៍នេះ។ សូមចុច «💾 រក្សាទុក» ម្ដងទៀត":"សូមសាកម្ដងទៀត")+"ក្រោយម៉ោង ១៥:០០ (រដូវក្តៅអាមេរិក៖ ១៤:០០)។ (resource-exhausted)";
  if(/permission-denied/.test(c))return"Cloud បដិសេធ (permission-denied)៖ Admin ត្រូវ Publish «firestore.rules» ថ្មីក្នុង Firebase Console";
  if(/unavailable|offline|network/.test(c))return"មិនអាចភ្ជាប់ Cloud បានទេ · សូមពិនិត្យអ៊ីនធឺណិត";
  return"កំហុស Cloud៖ "+(c||e&&e.message||e);
}
/* ---------- សេចក្ដីព្រាង (LSG.draft · ចាកចេញ = សួរមុនលុប · script.js) ---------- */
function dkey(){return"pgplDraft_"+me()}
var dT=null,restored=false,lastV=null;
function store(){return root.LSG&&root.LSG.draft}
function dirtyLog(){return Object.keys(S.log.ed).some(function(y){return Object.keys(S.log.ed[y]).length})}
function dirty(){return dirtyLog()||!!(S.con.cur&&S.con.cur.dirty)}
function draftSet(){
  clearTimeout(dT);dT=null;if(!who||!store())return;
  try{
    if(!dirty()){store().delIf(dkey(),lastV);return}
    var v=JSON.stringify({ed:S.log.ed,cur:S.con.cur&&S.con.cur.dirty?S.con.cur:null});
    store().set(dkey(),v);lastV=v;
  }catch(e){}
}
/* ចាកចេញដោយយល់ព្រមបោះបង់ → សម្អាតក្នុង memory ដែរ (កុំឱ្យ beforeunload សរសេរព្រាងឡើងវិញ) */
function discard(){clearTimeout(dT);dT=null;S.log.ed={};S.con.cur=null;lastV=null}
function draftSoon(){clearTimeout(dT);dT=setTimeout(draftSet,400)}
function draftLoad(){
  if(restored||!lead()||!store())return;restored=true;
  try{
    var raw=store().get(dkey()),o=JSON.parse(raw);if(!o)return;lastV=raw;
    Object.keys(o.ed||{}).forEach(function(y){if(!okYear(y))return;Object.keys(o.ed[y]).forEach(function(t){var e=o.ed[y][t];(S.log.ed[y]||(S.log.ed[y]={}))[t]={row:cleanRow(e.row),lg:cleanLg(e.lg),dj:e.dj!==false,dl:e.dl===true,base:e.base|0}})});
    if(o.cur&&o.cur.t&&okYear(o.cur.y)){S.con.cur={id:o.cur.id||"",t:String(o.cur.t),y:String(o.cur.y),r:o.cur.r|0,rec:cleanCon(o.cur.rec),dirty:true};S.con.t=S.con.cur.t}
  }catch(e){}
}
/* ---------- Cloud ---------- */
function query(col,k,v){var f=F();if(!f||!root.db)return Promise.reject({code:"offline"});return f.getDocs(f.query(f.collection(root.db,col),f.where(k,"==",v)))}
function parse(d){var v=d.data(),j;if(!v||!okYear(v.y))return null;try{j=JSON.parse(v.j)}catch(e){console.error("pgpl parse",d.id);return null}return{id:d.id,t:String(v.t),y:v.y,r:v.r|0,u:v.u||"",ub:v.ub||"",o:v.o||"",j:j}}
/* res = [pgpsub ឆ្នាំ y, pgpsub ការកំណត់, pgpcon ឆ្នាំ y] */
function readYear(y){return Promise.all([query("pgpsub","y",y),query("pgpsub","y",HY),query("pgpcon","y",y)])}
function unpack(res,y){
  var o={cloud:{},cons:[],hide:null,sum:null};
  res[0].forEach(function(d){var v=d.data();if(d.id===y+"_"+SUMT){o.sum=v&&v.j||null;return}var x=parse(d);if(x&&d.id!==HID)o.cloud[x.t]={r:x.r,row:cleanRow(x.j),lg:cleanLg(v.lg)}});
  var hc=null;res[1].forEach(function(d){if(d.id===HID){var x=parse(d);if(x)hc=x.j}});o.hide=cleanHide(hc);
  res[2].forEach(function(d){var x=parse(d);if(x)o.cons.push({id:x.id,t:x.t,date:cleanCon(x.j).date})});
  return o;
}
function loadLog(){
  var L=S.log,y=S.y;L.y=y;L.st="loading";L.err="";L.cloud={};L.cons=[];paint();
  return readYear(y).then(function(res){
    var o=unpack(res,y);
    if(L.y!==y)return;L.cloud=o.cloud;L.cons=o.cons;L.sum=o.sum;L.st="ready";applyHide(o.hide);paint();
    putSummary(y,o);
  },function(e){if(L.y!==y)return;console.error("pgpsub load",e&&e.code);L.err=errText(e);L.st="error";paint()});
}
/* ចំនួនសរុបគ្មានឈ្មោះ សម្រាប់គ្រូ · គិតពីទិន្នន័យក្នុង Cloud ប៉ុណ្ណោះ · សរសេរតែពេលប្ដូរ */
function teachersOk(){return(typeof sy==="undefined"||!!sy.teachersReady)&&teachers().length>0}
function putSummary(y,o){
  if(!lead()||!teachersOk())return Promise.resolve();
  var m={},g={};Object.keys(o.cloud).forEach(function(t){m[t]=o.cloud[t].row;g[t]=o.cloud[t].lg});
  var j=JSON.stringify(stats(active(listRows(teachers(),m,g,conCounts(o.cons)),o.hide)));
  if(j===o.sum||(!o.sum&&!Object.keys(o.cloud).length&&!o.cons.length))return Promise.resolve();
  var f=F(),ref=f.doc(root.db,"pgpsub",y+"_"+SUMT);
  return f.runTransaction(root.db,function(tx){
    return tx.get(ref).then(function(sn){
      if(sn.exists()&&sn.data().j===j)return;
      var doc={j:j,r:(sn.exists()?sn.data().r|0:0)+1,u:new Date().toISOString(),ub:me()};
      if(sn.exists())tx.update(ref,doc);else{doc.y=y;doc.t=SUMT;tx.set(ref,doc)}
    });
  }).then(function(){if(S.log.y===y)S.log.sum=j}).catch(function(e){console.error("pgpsub summary",e&&e.code);say("⚠️ មិនអាចធ្វើបច្ចុប្បន្នភាពចំនួនសរុបសម្រាប់គ្រូបានទេ")});
}
/* ឆ្នាំដែលកំពុងបើក → គណនាពី memory (មិនអាន ៣ query ម្ដងទៀត) · ឆ្នាំផ្សេង ឬ fresh (មានជម្លោះកំណែ) → អានពី Cloud */
function syncSummary(y,fresh){
  if(!lead())return Promise.resolve();
  var L=S.log;
  if(!fresh&&L.y===y&&L.st==="ready")return putSummary(y,{cloud:L.cloud,cons:L.cons,hide:S.hide,sum:L.sum});
  return readYear(y).then(function(res){var o=unpack(res,y);if(S.log.y===y&&S.log.st==="ready"){S.log.cons=o.cons;S.log.sum=o.sum}return putSummary(y,o)},function(e){console.error("pgpsub summary",e&&e.code)});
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
function write(col,id,fixed,j,base,force){   /* ប្រើសម្រាប់ pgpcon */
  var f=F();if(!f||!root.db)return Promise.reject({code:"offline"});
  var ref=f.doc(root.db,col,id);
  return f.runTransaction(root.db,function(tx){
    return tx.get(ref).then(function(sn){
      var cur=sn.exists()?sn.data().r|0:0;
      if(!force&&cur!==base)throw{pgplConflict:true,r:cur};
      var doc={j:j,r:cur+1,u:new Date().toISOString(),ub:me()};
      if(fixed.y)doc.y=fixed.y;
      if(sn.exists())tx.update(ref,doc);else{doc.t=fixed.t;doc.o=me();tx.set(ref,doc)}
      return{r:cur+1,u:doc.u};
    });
  });
}
function remove(col,id){var f=F();return f.deleteDoc(f.doc(root.db,col,id))}
/* ជួរ pgpsub៖ សរសេរតែ field ដែលបានកែ */
function writeRow(y,t,e,force){
  var f=F();if(!f||!root.db)return Promise.reject({code:"offline"});
  var ref=f.doc(root.db,"pgpsub",y+"_"+t),snap={row:cleanRow(e.row),lg:cleanLg(e.lg),dj:e.dj,dl:e.dl};
  return f.runTransaction(root.db,function(tx){
    return tx.get(ref).then(function(sn){
      var cur=sn.exists()?sn.data().r|0:0;
      if(!force&&cur!==e.base)throw{pgplConflict:true,r:cur};
      var doc=patchDoc(sn.exists(),snap,{y:y,t:t},{r:cur+1,u:new Date().toISOString(),ub:me()});
      if(sn.exists())tx.update(ref,doc);else tx.set(ref,doc);
      var old=sn.exists()?sn.data():{},oj=null;try{oj=JSON.parse(doc.j||old.j)}catch(x){}
      return{r:cur+1,row:cleanRow(oj),lg:cleanLg(doc.lg||old.lg)};
    });
  });
}

/* ---------- ការដាក់ និងពិនិត្យ ---------- */
function allRows(){
  var m={},g={},ed=S.log.ed[S.y]||{};
  Object.keys(S.log.cloud).forEach(function(t){m[t]=S.log.cloud[t].row;g[t]=S.log.cloud[t].lg});
  Object.keys(ed).forEach(function(t){m[t]=ed[t].row;g[t]=ed[t].lg});
  return listRows(teachers(),m,g,conCounts(S.log.cons));
}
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
  if(S.hbusy||!lead())return;
  var x=allRows().filter(function(r){return r.t===t})[0];
  if(on&&!confirm("ដក «"+(x?x.nm:t)+"» ចេញពីផែនការគន្លងអាជីព (គ្រប់ឆ្នាំសិក្សា)?\n\nបញ្ជីគ្រូ និងកំណត់ត្រាដែលបានរក្សាទុក មិនត្រូវបានលុបទេ · អាចស្ដារវិញបាននៅខាងក្រោមតារាង"))return;
  S.hbusy=true;
  writeHide(t,on).then(function(ids){S.hbusy=false;applyHide(ids);draftSet();paint();say(on?"បានដកចេញពីបញ្ជី":"↩ បានស្ដារវិញ");syncSummary(S.y)},
    function(e){S.hbusy=false;console.error("pgpsub hide",e&&e.code);alert("មិនអាចរក្សាទុកបានទេ\n\n"+errText(e))});
}
/* part = "row" (ផែនការ) ឬ "lg" (កំណត់ត្រាគន្លងអាជីព) */
function editRow(t,k,v,part){
  var all=S.log.ed[S.y]||(S.log.ed[S.y]={}),e=all[t];
  if(!e){var c=S.log.cloud[t];e=all[t]={row:cleanRow(c&&c.row),lg:cleanLg(c&&c.lg),dj:false,dl:false,base:c?c.r:0}}
  if(part==="lg"){e.lg[k]=k==="n"?Math.max(0,Math.min(LGMAX,Math.floor(+v)||0)):v;e.dl=true}else{e.row[k]=v;e.dj=true}
  draftSoon();paintStatus();
}
function addName(){
  var n=prompt("ឈ្មោះលោកគ្រូ-អ្នកគ្រូ (ដែលមិនទាន់មានក្នុងបញ្ជីគ្រូ)៖");if(n===null)return;
  n=n.trim().slice(0,MAX.nm);if(!n)return;
  var dup=allRows().filter(function(x){return x.nm===n})[0];
  if(dup){alert(S.hide.indexOf(dup.t)>=0?"ឈ្មោះនេះត្រូវបានដកចេញ · សូមស្ដារវិញនៅខាងក្រោមតារាង":"ឈ្មោះនេះមានក្នុងតារាងរួចហើយ");return}
  var t="x_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  S.log.q="";S.log.f="";S.log.open[t]=true;editRow(t,"nm",n);paint();
}
function delName(t){
  var c=S.log.cloud[t],y=S.y;
  if(!confirm("លុបជួរឈ្មោះនេះចេញពីឆ្នាំសិក្សា "+yearLabel(y)+"?"))return;
  var done=function(){delete S.log.cloud[t];if(S.log.ed[y])delete S.log.ed[y][t];draftSet();paint();if(c)syncSummary(y)};
  if(c)remove("pgpsub",y+"_"+t).then(done,function(e){alert("មិនអាចលុបបានទេ\n\n"+errText(e))});else done();
}
function stopSave(e){return/resource-exhausted|unavailable|offline|network|deadline-exceeded/.test(e&&e.code||"")}
/* ជួរដែលកែហើយត្រឡប់ដូចដើម (ឬដូចកំណែក្នុង Cloud ហើយលេខកំណែដដែល) → មិនសរសេរ · ឈ្មោះបន្ថែមថ្មី (x_) នៅតែសរសេរ */
function sameRow(t,e){
  var c=S.log.cloud[t];if(!c&&(e.base||/^x_/.test(t)))return false;
  if(c&&e.base!==c.r)return false;
  return JSON.stringify(e.row)===JSON.stringify(cleanRow(c&&c.row))&&JSON.stringify(e.lg)===JSON.stringify(cleanLg(c&&c.lg));
}
function saveLog(force){
  var y=S.y,ed=S.log.ed[y]||{},ids=Object.keys(ed);
  if(S.saving||!ids.length||!lead())return;
  if(!force&&S.log.y===y&&S.log.st==="ready"){
    ids=ids.filter(function(t){if(!sameRow(t,ed[t]))return true;delete ed[t];return false});
    if(!ids.length){draftSet();paint();say("គ្មានការកែប្រែ · មិនចាំបាច់រក្សាទុក");return}
  }
  S.saving=true;paintStatus();
  var conflicts=[],fail=null,done=0;
  ids.reduce(function(p,t){return p.then(function(){
    if(fail&&stopSave(fail))return;   /* កូតាពេញ/ដាច់បណ្ដាញ → ជួរបន្ទាប់ក៏បរាជ័យដែរ · នៅក្នុងសេចក្ដីព្រាង */
    var e=ed[t],sent=JSON.stringify(e);
    return writeRow(y,t,e,force).then(function(res){
      done++;if(S.log.y===y)S.log.cloud[t]=res;
      if(JSON.stringify(e)===sent)delete ed[t];else e.base=res.r;
    },function(x){if(x&&x.pgplConflict)conflicts.push(t);else fail=x});
  })},Promise.resolve()).then(function(){
    S.saving=false;draftSet();paint();
    if(done&&!(fail&&stopSave(fail)))syncSummary(y,conflicts.length>0);
    if(fail){alert("រក្សាទុកបាន "+kh(done)+"/"+kh(ids.length)+" ជួរ · សេចក្ដីព្រាងនៅដដែល\n\n"+errText(fail,true));return}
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
  var c=S.con.cur;if(S.saving||!c||!lead())return;
  if(!c.rec.date){alert("សូមបញ្ចូលកាលបរិច្ឆេទប្រឹក្សា");return}
  if(conEmpty(c.rec)){alert("សូមសរសេរមតិប្រឹក្សាយ៉ាងតិចមួយប្រអប់");return}
  c.rec.tnm=tName(c.t)||c.rec.tnm;
  var was=c.id&&S.con.list.filter(function(r){return r.id===c.id})[0];
  if(!force&&was&&was.r===c.r&&was.y===c.y&&JSON.stringify(cleanCon(was.j))===JSON.stringify(cleanCon(c.rec))){   /* ដូចកំណែក្នុង Cloud → មិនសរសេរ */
    c.dirty=false;draftSet();paintStatus();say("គ្មានការកែប្រែ · មិនចាំបាច់រក្សាទុក");return}
  var id=c.id||c.y+"_"+c.t+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),y=c.y,j=JSON.stringify(c.rec);
  S.saving=true;paintStatus();
  write("pgpcon",id,{y:y,t:c.t},j,c.r,force).then(function(res){
    S.saving=false;
    var old=S.con.list.filter(function(r){return r.id===id})[0];
    c.id=id;c.r=res.r;if(JSON.stringify(c.rec)===j&&c.y===y)c.dirty=false;
    if(S.con.t===c.t)S.con.list=sortCon(S.con.list.filter(function(r){return r.id!==id}).concat([{id:id,t:c.t,y:y,r:res.r,u:res.u,ub:me(),o:old?old.o:me(),j:cleanCon(JSON.parse(j))}]));
    S.log.cons=S.log.cons.filter(function(r){return r.id!==id});
    if(S.log.y===y)S.log.cons.push({id:id,t:c.t,date:cleanCon(JSON.parse(j)).date});
    draftSet();paintHistory();paintStatus();say("✅ បានរក្សាទុកកំណត់ត្រាប្រឹក្សា");
    syncSummary(y);if(old&&old.y!==y)syncSummary(old.y);
  },function(e){
    S.saving=false;paintStatus();draftSet();
    if(e&&e.pgplConflict){
      if(confirm("កំណត់ត្រានេះត្រូវបានកែ ឬលុបពីឧបករណ៍ ឬអ្នកផ្សេង។\n\nOK = សរសេរជាន់ដោយទិន្នន័យលើអេក្រង់\nCancel = កុំរក្សាទុក"))saveCon(true);
      return;
    }
    alert("មិនបានរក្សាទុកទេ (សេចក្ដីព្រាងនៅដដែល)\n\n"+errText(e,true));
  });
}
function canDelRec(){return lead()}
function delRec(id){
  var x=S.con.list.filter(function(r){return r.id===id})[0];if(!x||!canDelRec())return;
  if(!confirm("លុបកំណត់ត្រាប្រឹក្សា "+(dateTxt(x.j.date)||"")+" (លើកទី "+kh(x.j.rd)+") ជាអចិន្ត្រៃយ៍?"))return;
  remove("pgpcon",id).then(function(){
    S.con.list=S.con.list.filter(function(r){return r.id!==id});
    S.log.cons=S.log.cons.filter(function(r){return r.id!==id});
    if(S.con.cur&&S.con.cur.id===id)S.con.cur=blankCur(S.con.t);
    draftSet();paint();say("🗑️ បានលុប");syncSummary(x.y);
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
function subPaged(list,y,o){
  var p=document.getElementById("prt");
  if(!p||typeof khSeg!=="function"||!list.length)return subHtml(list,y,o);
  if(typeof prtNow==="function")prtNow();
  p.style.cssText="display:block;position:absolute;left:-10000px;top:0;width:"+SUM_W+"mm";   /* ចង្អៀតជាង 180mm បន្តិច៖ iOS Safari មានរឹមធំជាង → ជួរខ្ពស់ជាង */
  p.innerHTML=khSeg(subHtml(list,y,o))+"<div style='height:"+SUM_MM+"mm'></div>";
  var pg=p.firstElementChild,page=p.lastElementChild.getBoundingClientRect().height,r0=pg.getBoundingClientRect(),
    hs=[].map.call(pg.querySelectorAll("tbody tr"),function(r){return r.getBoundingClientRect().height}),
    th=pg.querySelector("thead").getBoundingClientRect().height,tb=pg.querySelector("table").getBoundingClientRect(),
    end=pg.querySelector(".pgl-end").getBoundingClientRect().height;
  p.style.cssText="";p.innerHTML="";
  if(!page||hs.length!==list.length)return subHtml(list,y,o);
  var ch=chunkRows(hs,tb.top-r0.top+th,th,end+8,page);   /* +8px៖ padding ក្រោមទំព័រ */
  return ch.map(function(c,i){return subHtml(list.slice(c[0],c[1]),y,o,{first:i===0,last:i===ch.length-1,from:c[0],all:list})}).join("");
}
function printLog(){
  if(S.log.st!=="ready")return;
  var list=rows();if(!list.length){alert("មិនទាន់មានគ្រូក្នុងបញ្ជីទេ");return}
  if(Object.keys(S.log.ed[S.y]||{}).length&&!confirm("មានការកែដែលមិនទាន់រក្សាទុក · បោះពុម្ពតាមទិន្នន័យលើអេក្រង់?"))return;
  ready(function(){doPrint(subPaged(list,S.y,{school:school(),foot:wpFoot(isHead()?me():"",who.name,L_HEAD)}))});
}
/* ១ ទំព័រ A4៖ វាស់ក្នុង #prt ក្រៅអេក្រង់ (ទទឹង 180mm) ហើយបន្ថយអក្សរម្ដងបន្តិច · ផ្ទៃកម្ពស់ 258mm តូចជាងទំព័រ (Safari/PDF) */
/* ១) រក្សាបន្ទាត់ដូចវាយ · ២) បើមិនល្ម → តម្រៀបឃ្លាជាកថាខណ្ឌ (compact) */
var TRIES=[[11],[10.5],[10],[9.5],[9],[8.5],[10,1],[9.5,1],[9,1],[8.5,1],[8,1],[7.5,1]],PAGE_MM=258,SUM_MM=214,SUM_W=160;   /* SUM_MM៖ កម្ពស់អតិបរមា/ទំព័រតារាងសង្ខេប — សល់ ~33mm សម្រាប់រឹម iOS Safari + ភាពខុសគ្នាអក្សរខ្មែរ */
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
function fieldE(label,html){return"<label class=pgp-f><span>"+label+"</span>"+html+"</label>"}
function editE(x){
  var r=x.row,g=x.lg,k=function(n){return"data-lr='"+h(x.t)+"' data-lk="+n},q=function(n){return"data-gr='"+h(x.t)+"' data-gk="+n};
  var sel=function(attr,list,v){return"<select "+attr+">"+opts(list,v)+"</select>"};
  return"<div class=cp-edit><fieldset><legend>📥 ផែនការ · លើកទី ១</legend>"+fieldE("ថ្ងៃដាក់","<input type=date "+k("d1")+" value='"+r.d1+"'>")+fieldE("ស្ថានភាព",sel(k("s1"),ST1,r.s1))+"</fieldset>"+
    "<fieldset><legend>📥 ផែនការ · លើកទី ២</legend>"+fieldE("ថ្ងៃកែ","<input type=date "+k("d2")+" value='"+r.d2+"'>")+fieldE("ស្ថានភាព",sel(k("s2"),ST2,r.s2))+"</fieldset>"+
    fieldE("កំណត់សម្គាល់ផែនការ (គ្រូអានឃើញ)","<textarea "+k("note")+" rows=2 maxlength="+MAX.note+">"+h(r.note)+"</textarea>")+
    "<fieldset class=cp-lg><legend>📒 កំណត់ត្រាគន្លងអាជីព</legend>"+fieldE("ស្ថានភាព",sel(q("s"),LGS,g.s))+fieldE("ចំនួនដងបានទទួល","<input type=number min=0 max="+LGMAX+" inputmode=numeric "+q("n")+" value='"+g.n+"'>")+fieldE("ថ្ងៃទទួលចុងក្រោយ","<input type=date "+q("d")+" value='"+g.d+"'>")+"</fieldset>"+
    fieldE("កំណត់សម្គាល់កំណត់ត្រា (គ្រូអានឃើញ)","<textarea "+q("note")+" rows=2 maxlength="+MAX.note+">"+h(g.note)+"</textarea>")+"</div>";
}
function rowE(x,i){
  var open=!!S.log.open[x.t],id="data-id='"+h(x.t)+"'";
  return"<article class='an-card cp-t"+(complete(x)?" cp-full":"")+"' data-row='"+h(x.t)+"'"+(match(x,S.log.q,S.log.f)?"":" hidden")+"><div class=cp-th><span class=cp-idx>"+kh(i+1)+"</span><b>"+h(x.nm)+"</b>"+
    (x.man?"<button type=button class='danger sm-btn' data-la=delname "+id+" aria-label='លុបជួរ'>🗑️</button>":"")+
    "<button type=button class=pgl-x data-la=hide "+id+" title='ដកចេញពីបញ្ជី' aria-label='ដក "+h(x.nm)+" ចេញពីបញ្ជី'>×</button></div>"+
    "<div class=cp-chips data-chips>"+chipsOf(x)+"</div>"+(x.con.last?"<small>ប្រឹក្សាចុងក្រោយ "+dmy(x.con.last)+"</small>":"")+
    "<div class=cp-acts><button type=button data-la=edit "+id+" aria-expanded="+open+">"+(open?"▲ បិទ":"✏️ កែ")+"</button><button type=button data-la=consult "+id+">💬 ប្រឹក្សា</button></div>"+
    (open?editE(x):"")+"</article>";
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
  var list=rows(),mine=allRows().filter(function(x){return x.t===me()})[0];
  return bar+"<button type=button class=primary data-la=savelog>💾 រក្សាទុក</button><button type=button data-la=printlog>🖨️ របាយការណ៍សង្ខេប</button><button type=button data-la=reloadlog>↻ ទាញពី Cloud</button><span class=pgp-status data-lst></span></div>"+
    (mine?myCard(mine,S.y):"")+"<div data-dash>"+dashHtml(stats(list),true)+"</div>"+
    "<div class='pgp-tools cp-find'><input type=search data-lq placeholder='🔎 ស្វែងរកឈ្មោះ' value='"+h(L.q)+"'><button type=button data-la=addname>＋ បន្ថែមឈ្មោះ</button></div>"+
    "<div class=an-pills>"+FILTERS.map(function(f){return"<button type=button class=an-pill data-la=filter data-f='"+f[0]+"' aria-pressed="+(L.f===f[0])+">"+f[1]+" <span>"+kh(list.filter(function(x){return match(x,"",f[0])}).length)+"</span></button>"}).join("")+"</div>"+
    "<div class=cp-list>"+list.map(rowE).join("")+"</div>"+
    (list.length?"":"<p class=note>មិនទាន់មានគ្រូក្នុងបញ្ជីទេ</p>")+hiddenE()+"<p class=note>របាយការណ៍បោះពុម្ពរាប់បញ្ចូលគ្រូទាំងអស់ក្នុងបញ្ជី (មិនគិតការស្វែងរក/ត្រង · មិនរាប់អ្នកដែលបានដកចេញ)</p>";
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
    return"<li"+(on?" class=on":"")+"><span><b>"+(dateTxt(x.j.date)||"—")+"</b><small>លើកទី "+kh(x.j.rd)+" · ឆ្នាំ "+yearLabel(x.y)+"</small></span><span class=pgl-hb><button type=button data-la=open data-id='"+h(x.id)+"'>✏️ បើក</button><button type=button data-la=printrec data-id='"+h(x.id)+"' aria-label='បោះពុម្ព'>🖨️</button>"+(canDelRec()?"<button type=button class=danger data-la=delrec data-id='"+h(x.id)+"' aria-label='លុប'>🗑️</button>":"")+"</span></li>"}).join("")+"</ul>";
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
  var b=S.box;if(!b||!lead())return;var s=status();
  [].forEach.call(b.querySelectorAll("[data-lst]"),function(e){e.textContent=s[0];e.className="pgp-status"+(s[1]?" dirty":"")});
  [].forEach.call(b.querySelectorAll("[data-la^=save]"),function(e){e.disabled=S.saving});
}
function paintHistory(){var e=S.box&&S.box.querySelector("[data-lhis]");if(e)e.innerHTML=historyE()}
function paint(){
  var b=S.box;if(!b||!lead())return;
  var y=root.scrollY;
  S.sig=tsig();
  b.innerHTML="<p class=note>🛡️ អ្នកតែម្នាក់គត់ដែលកែបាន · គ្រូម្នាក់ៗមើលបានតែទិន្នន័យរបស់ខ្លួន និងចំនួនសរុបគ្មានឈ្មោះ</p>"+(S.tab==="sub"?subE():conE());
  root.scrollTo(0,y);
  paintStatus();
}

/* ---------- ផ្ទាំងរបស់គ្រូ (មើលតែប៉ុណ្ណោះ) ---------- */
function read1(id){var f=F();if(!f||!root.db)return Promise.reject({code:"offline"});return f.getDoc(f.doc(root.db,"pgpsub",id)).then(function(sn){return sn.exists()?sn.data():null})}
function loadMe(){
  var M=S.me,y=S.y,id=me();M.y=y;M.who=id;M.st="loading";M.err="";paintMe();
  /* អានតែ៖ ឯកសាររបស់ខ្លួន · ចំនួនសរុប · ការប្រឹក្សារបស់ខ្លួន */
  return Promise.all([read1(y+"_"+id),read1(y+"_"+SUMT),query("pgpcon","t",id)]).then(function(res){
    if(M.y!==y||M.who!==id)return;
    var row=null;if(res[0])try{row=JSON.parse(res[0].j)}catch(e){}
    var cons=[];res[2].forEach(function(d){var x=parse(d);if(x&&x.t===id){x.j=cleanCon(x.j);cons.push(x)}});
    M.row=row;M.lg=res[0]&&res[0].lg||null;M.stats=res[1]&&res[1].j||null;M.cons=sortCon(cons);M.st="ready";paintMe();
  },function(e){if(M.y!==y)return;console.error("pgp me",e&&e.code);M.err=errText(e);M.st="error";paintMe()});
}
function paintMe(){
  var b=S.box,M=S.me;if(!b||lead()||!member())return;
  var c=+nowY(),ys={};[c-1,c,M.y].concat(M.cons.map(function(x){return x.y})).forEach(function(y){if(okYear(y))ys[y]=1});
  b.innerHTML=M.st==="ready"?staffHtml({nm:who.name||who.id,y:M.y,years:Object.keys(ys).sort(),row:M.row,lg:M.lg,stats:M.stats,cons:M.cons.filter(function(x){return x.y===M.y})}):
    M.st==="error"?errBox(M.err,"reloadme"):"<p class=note>⏳ កំពុងផ្ទុក…</p>";
}

/* ---------- ព្រឹត្តិការណ៍ ---------- */
function refilter(){
  var list=rows(),b=S.box;
  list.forEach(function(x){var c=b.querySelector("[data-row='"+x.t+"']");if(c)c.hidden=!match(x,S.log.q,S.log.f)});
}
/* ក្រោយកែ៖ ធ្វើបច្ចុប្បន្នភាពស្លាក និងក្រាហ្វ ដោយមិនគូរប្រអប់ឡើងវិញ (មិនបាត់ cursor) */
function repaintStats(t){
  var list=rows(),b=S.box,x=list.filter(function(r){return r.t===t})[0];
  var c=x&&b.querySelector("[data-row='"+t+"'] [data-chips]");if(c)c.innerHTML=chipsOf(x);
  var d=b.querySelector("[data-dash]");if(d)d.innerHTML=dashHtml(stats(list),true);
}
function onInput(e){
  var t=e.target,d=t.dataset,c=S.con.cur;
  if(!lead())return;
  if(t.hasAttribute("data-lq")){S.log.q=t.value;refilter();return}
  if(d.lr){editRow(d.lr,d.lk,t.value);if(t.tagName==="SELECT")repaintStats(d.lr);return}
  if(d.gr){editRow(d.gr,d.gk,t.value,"lg");if(t.tagName==="SELECT")repaintStats(d.gr);return}
  if(!c)return;
  if(d.lg!==undefined){c.rec.goals[+d.lg][d.lk]=t.value;conTouch();return}
  if(d.lm){if(d.lm==="y"){if(okYear(t.value))c.y=t.value}else c.rec[d.lm]=t.value;conTouch()}
}
function onChange(e){
  var t=e.target;
  if(!lead())return;
  if(t.hasAttribute("data-ly")){S.y=t.value;loadLog();return}
  if(t.hasAttribute("data-lt")){pickTeacher(t.value);return}
  if(t.dataset.lr||t.dataset.gr||t.dataset.lm||t.dataset.lg!==undefined)onInput(e);
}
function onClick(e){
  var s=e.target.closest("summary");
  if(s){var det=s.parentNode;if(det.className==="pgl-hidden")S.hopen=!det.open;if(det.dataset.lc!==undefined)S.chips[det.dataset.lc]=!det.open;return}
  var b=e.target.closest("button[data-la]");if(!b)return;
  var id=b.dataset.id,c=S.con.cur;
  if(!lead()){   /* គ្រូ៖ ប្ដូរឆ្នាំ និងទាញឡើងវិញ ប៉ុណ្ណោះ */
    if(b.dataset.la==="year"){S.y=b.dataset.y;loadMe()}else if(b.dataset.la==="reloadme")loadMe();
    return;
  }
  switch(b.dataset.la){
    case"edit":S.log.open[id]=!S.log.open[id];paint();break;
    case"filter":S.log.f=b.dataset.f;paint();break;
    case"consult":toConsult(id);break;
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
function listen(box){
  if(S.box===box)return;
  S.box=box;box.addEventListener("input",onInput);box.addEventListener("change",onChange);box.addEventListener("click",onClick);
}
/* បើកផ្ទាំង tab ក្នុង box (pgp.js ឬស៊ុមខាងក្រោម) · សម្រាប់ប្រធានក្រុមប៉ុណ្ណោះ */
function mount(box,tab){
  if(!lead()){box.innerHTML="";return}
  draftLoad();
  if(!S.y)S.y=nowY();
  S.tab=tab==="con"?"con":"sub";
  listen(box);
  if(S.log.y!==S.y||S.log.st==="idle"||S.log.st==="error")loadLog();   /* ផ្ទាំងប្រឹក្សាក៏ត្រូវការឈ្មោះដែលបន្ថែមដោយដៃ */
  else paint();
  if(S.tab==="con"&&S.con.t&&(S.con.st==="idle"||S.con.st==="error"))loadCon();
}
/* បញ្ជីគ្រូប្ដូរពី Cloud → គូរឡើងវិញ (តែពេលប្ដូរ ដើម្បីកុំបិទ select ដែលកំពុងបើក) */
function sync(){if(lead()&&S.box&&S.box.isConnected&&S.sig!==tsig()){paint();if(S.log.st==="ready")syncSummary(S.log.y)}}
/* «💬 ប្រឹក្សា» លើកាតគ្រូ → ផ្ទាំងប្រឹក្សា */
function toConsult(t){
  var tab=(el()||S.box).querySelector("[data-ltab=con],[data-tab=con]");
  if(tab)tab.click();
  if(S.con.t!==t)pickTeacher(t);
}
/* ស៊ុមផ្ទាំង (ពេលមិនផ្ទុក pgp.js) · គ្រូ = មើលតែប៉ុណ្ណោះ · ប្រធានក្រុម = ផ្ទាំងក្រុម */
var own="sub";
function shell(){
  var b=el();if(!b)return;
  if(!member()){b.innerHTML="";S.box=null;return}
  var kind=who.id+(lead()?":head":":view");
  if(S.box&&b.contains(S.box)&&b.firstChild.getAttribute("data-kind")===kind){sync();return}
  S.box=null;
  b.innerHTML="<div class=pgp-ui data-kind='"+h(kind)+"'><h2>🧭 ផែនការ និងកំណត់ត្រាគន្លងអាជីព</h2>"+(lead()?"<div class=pgp-tabs role=tablist>"+TABS.map(function(x){return"<button type=button role=tab data-ltab="+x[0]+" aria-selected="+(own===x[0])+">"+x[1]+"</button>"}).join("")+"</div>":"")+"<div></div></div>";
  var ui=b.firstChild;
  if(!lead()){listen(ui.lastChild);if(!S.y)S.y=nowY();loadMe();return}
  ui.querySelector(".pgp-tabs").addEventListener("click",function(e){var t=e.target.closest("button[data-ltab]");if(!t)return;own=t.dataset.ltab;
    [].forEach.call(this.children,function(x){x.setAttribute("aria-selected",x===t)});mount(ui.lastChild,own)});
  mount(ui.lastChild,own);
}
if(root.document&&root.addEventListener){
  root.document.addEventListener("visibilitychange",function(){if(root.document.visibilityState==="hidden"&&dT)draftSet()});
  root.addEventListener("beforeunload",function(e){if(who&&dirty()){draftSet();e.preventDefault();e.returnValue=""}});
  if(!root.renderPgp)root.renderPgp=shell;
}
root.PGPL={dirty:dirty,discard:discard,tabs:TABS,mount:mount,sync:sync,shell:shell,save:saveLog,_state:S,_fit:fitCon,_edit:editRow};
})(typeof window!=="undefined"?window:this);
