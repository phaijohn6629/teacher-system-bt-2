/* ========================================================================
   លទ្ធផលសិក្សា › 🗓️ ពិន្ទុប្រចាំខែ (តាមគំរូ «ប្រព័ន្ធដាក់ពិន្ទុប្រចាំខែ.xlsx»)
   - ពិន្ទុអតិបរមាសរុបតាមថ្នាក់ = rs.mx (ដូចផ្ទាំងលទ្ធផលសិក្សា)
   - ភាគរយ និងកម្រិតនិទ្ទេស = rs.ms (Admin កែ · cfg/rs)
   - នាំចេញ/នាំចូល Excel ទម្រង់ ៦០/២០/២០ (សន្លឹកលាក់ _RMP) — មើលផ្នែក «ដំណាក់កាល ៣» ខាងក្រោម
   - នាំចេញទម្រង់ App សាលា (៧ ជួរឈរ · គ្មាន _RMP) — មើលផ្នែក «🏫 ទម្រង់ App សាលា»
   - ពិន្ទុរបស់ថ្នាក់ = c.ms["YYYY-MM"] = {f:{ពិន្ទុពេញ}, r:{គន្លឹះសិស្ស:{a,t1,t2,h,b,c,o}}} (rs/{ID គ្រូ})
   - តេស្តលើកទី១/ទី២ យកពីផ្នែក «📝 តេស្ត» (ប្រភេទ លើកទី១/ទី២ និងខែ) ដោយស្វ័យប្រវត្តិ · តេស្តទូទៅមិនរាប់
   - គ្រូអាចវាយ/កែពិន្ទុតេស្តដោយដៃ (តេស្តលើក្រដាស)៖ r.t1m/r.t2m = 1 (ពិន្ទុពេញ៖ R.fm.t1/t2) → ស្វ័យប្រវត្តិមិនជាន់ · លុបទទេ → ត្រឡប់ទៅស្វ័យប្រវត្តិ
   - 📥 នាំចូលតាមផ្នែក (សកម្មភាព/ស្រាវជ្រាវ/សៀវភៅ) ៖ r.a + r.af (ពិន្ទុពេញពីឯកសារ) + r.ax = 1 · វាយដោយដៃ → លុប af/ax
   - 🏆 ពីការហ្វឹកហាត់ ៖ ពានរង្វាន់ (prt) → a/h/b · ដើម = ចំនួនពានរង្វាន់ · ពេញ = មេរៀន × កម្រិត · ប្រភពកត់ក្នុង R.src.pr[ជួរ]
   ពិន្ទុដើម × មេគុណ (អតិបរមា ÷ ពិន្ទុពេញ) → ពិន្ទុសកម្មភាព · តេស្ត = មធ្យមនៃតេស្តដែលបានបញ្ចូល
   ======================================================================== */
(function(){
"use strict";
var DEF={w:{a:.15,t:.15,h:.15,b:.15,c:.2,o:.2},gr:[.9,.8,.7,.6,.5]};
/* ស្តង់ដារតែមួយ (ថ្នាក់ទី៧–១២) ៖ A ≥90% · B ≥80% · C ≥70% · D ≥60% · E ≥50% · F ក្រោមនេះ · តម្លៃលំនាំដើមចាស់ .904… (ដែលធ្វើឱ្យ 90.27% បាន B) ត្រូវជំនួសស្វ័យប្រវត្តិ */
var OLDGR=[.904,.804,.704,.604,.504];
function isOldGr(g){return g.length===5&&g.every(function(x,i){return Math.abs(x-OLDGR[i])<1e-9})}
var COL=[["a","សកម្មភាព\nក្នុងថ្នាក់"],["t1","តេស្ត\nលើកទី១"],["t2","តេស្ត\nលើកទី២"],["h","ស្រាវជ្រាវ"],["b","សៀវភៅ\nកត់ត្រា"]];
function subjTx(){return typeof sjName==="function"?sjName(viewSj()):"គណិតវិទ្យា"}   /* មុខវិជ្ជាដែលកំពុងមើល (មិនប៉ះការគណនា) */
var mT="",mI=0,mM=(function(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)})();
/* មុខវិជ្ជារបស់ថ្នាក់ = មុខវិជ្ជារបស់គ្រូម្ចាស់ថ្នាក់ (មិនអាស្រ័យលើមុខវិជ្ជាដែលកំពុងមើល) */
function clsSj(c){
  if(typeof subjOf!=="function")return"math";
  var C=rs.c||{},t;for(t in C)if((C[t]||[]).indexOf(c)>=0)return subjOf(t);
  return viewSj();
}
/* គណិតវិទ្យា = rs.ms ដូចដើម · មុខវិជ្ជាផ្សេង = DEF ← subjectConfig ← cfg/subjects (មិនអាន/សរសេរ rs.ms) */
function cfg(sj){
  if(sj===undefined)sj=typeof viewSj==="function"?viewSj():"math";
  var S=typeof scoreCfg==="function"?scoreCfg(sj):null,m=(S?(SCFG[sj]||{}).ms:rs.ms)||{};S=S||{};
  return{w:Object.assign({},DEF.w,S.w||{},m.w||{}),gr:(m.gr&&m.gr.length===5&&!isOldGr(m.gr))?m.gr:S.gr||DEF.gr};
}
function cls(){var cl=rs.c[mT]||[];if(mI>=cl.length)mI=0;return cl[mI]}
function canE(){return !!(who&&(isAdm()||who.id===mT))}
function key(s){return STID.key(s)}
function rec(c,create){c.ms=c.ms||{};var r=c.ms[mM];if(!r&&create)r=c.ms[mM]={f:{},r:{}};return r||{f:{},r:{}}}
function num(v){return v===""||v==null||isNaN(+v)?null:+v}
function r2(x){return Math.round(x*100)/100}
function fmt(x){return x==null?"":String(r2(x))}
/* អតិបរមានៃផ្នែកនីមួយៗ */
function maxes(c){
  var sj=clsSj(c),W=cfg(sj).w,T=(typeof sjMx==="function"&&sjMx(STID.grade(c.n),sj))||rs.mx[STID.grade(c.n)]||100;
  return{T:T,a:T*W.a,t:T*W.t,h:T*W.h,b:T*W.b,c:T*W.c,o:T*W.o,act:T*(W.a+W.t+W.h+W.b)};
}
/* 📐 បំប្លែងសមាមាត្រ «ប្រឡងបិទ» ៖ ពិន្ទុចូលតារាង = (ពិន្ទុសិស្ស ÷ ពិន្ទុពេញនៃតេស្ត) × ពិន្ទុអតិបរមាជួរបិទតាមថ្នាក់ (maxes(c).c = rs.mx[ថ្នាក់] × W.c · ថ្នាក់ពី STID.grade("12NGS-B" ឬ "១២ B") = 12)
   ពិន្ទុពេញតេស្ត = ចំនួនលំហាត់ (១ លំហាត់ = ១ ពិន្ទុ · ៤០/៤៥/៥០…) · ពេញ ≤ 0 ឬមិនមែនលេខ → null (មិនបញ្ចូល · គ្មាន ÷0) · កំណត់ក្នុង 0…អតិបរមា · បង្គត់ ២ ខ្ទង់ */
function scaleC(got,full,max){
  var g=num(got),f=num(full),m=num(max);
  if(g==null||f==null||m==null||!(f>0)||!(m>=0)||!isFinite(g)||!isFinite(f))return null;
  return r2(Math.min(m,Math.max(0,g/f*m)));
}
function factor(M,full){var f=num(full);return f?M/f:1}
/* ពិន្ទុពេញរបស់កំណត់ត្រា៖ R[k+"f"] (ពិន្ទុពេញពេលបញ្ចូល/ពីតេស្ត) មានអាទិភាពលើពិន្ទុពេញរួមនៃជួរ F[k] */
function fullOf(R,F,k){return num(R[k+"f"])||num(F[k])||null}
function calc(c,R,F){
  var S=typeof scoreCfg==="function"?scoreCfg(clsSj(c)):null;
  return S&&S.calc?S.calc(c,R,F,calcStd):calcStd(c,R,F);
}
function calcStd(c,R,F){
  var X=maxes(c),o={};
  o.a=num(R.a)==null?null:Math.min(X.a,R.a*factor(X.a,fullOf(R,F,"a")));
  var ts=["t1","t2"].filter(function(k){return num(R[k])!=null}).map(function(k){return Math.min(X.t,R[k]*factor(X.t,fullOf(R,F,k)))});
  o.t=ts.length?Math.min(X.t,ts.reduce(function(s,x){return s+x},0)/ts.length):null;
  o.h=num(R.h)==null?null:Math.min(X.h,R.h*factor(X.h,fullOf(R,F,"h")));
  o.b=num(R.b)==null?null:Math.min(X.b,R.b*factor(X.b,fullOf(R,F,"b")));
  var parts=[o.a,o.t,o.h,o.b].filter(function(x){return x!=null});
  o.act=parts.length?parts.reduce(function(s,x){return s+x},0):null;
  o.c=num(R.c)==null?null:Math.min(X.c,+R.c);o.o=num(R.o)==null?null:Math.min(X.o,+R.o);
  var all=[o.act,o.c,o.o].filter(function(x){return x!=null});
  o.tot=all.length?all.reduce(function(s,x){return s+x},0):null;
  o.g=o.tot==null?"":grade(o.tot/X.T,cfg(clsSj(c)).gr);
  return o;
}
function grade(p,G){G=G||cfg().gr;return p>=G[0]-1e-9?"A":p>=G[1]-1e-9?"B":p>=G[2]-1e-9?"C":p>=G[3]-1e-9?"D":p>=G[4]-1e-9?"E":"F"}
function gbadge(g){return g?"<span class='gr-badge gr-"+g+"'>"+g+"</span>":""}

/* ---------- ផ្ទាំង ---------- */
function renderMs(){
  if(!who)return;
  var P=peers();
  if(!mT||!P.some(function(t){return t.id===mT}))mT=P.some(function(t){return t.id===who.id})?who.id:(P[0]&&P[0].id)||"";
  $("msT").innerHTML=P.map(function(t){return"<option value='"+esc(t.id)+"'"+(t.id===mT?" selected":"")+">"+esc(t.name)+"</option>"}).join("");
  var cl=rs.c[mT]||[],c=cls(),ed=canE();
  $("msC").innerHTML=cl.length?cl.map(function(x,i){return"<option value="+i+(i===mI?" selected":"")+">"+esc(x.n)+" ("+x.st.length+" នាក់)</option>"}).join(""):"<option>— មិនទាន់មានថ្នាក់ —</option>";
  $("msM").value=mM;
  $("msImp").style.display=ed?"":"none";
  if(!c){$("msBody").innerHTML="<p class=note>គ្រូនេះមិនទាន់មានថ្នាក់ទេ។ សូមបង្កើតថ្នាក់ និងបញ្ចូលសិស្សនៅផ្ទាំង «លទ្ធផលសិក្សា» ជាមុន។</p>";return}
  var h=msHtml(c,ed),B=$("msBody");
  /* ⚡ មិនបង្កើតតារាងឡើងវិញ បើមិនប្ដូរ (ការ Sync ពី Cloud ក្រោយវាយពិន្ទុ) · បើត្រូវបង្កើត៖ រក្សា scroll · cursor · ប្រអប់ដែលកំពុងវាយ */
  if(B._h!==h){
    var w0=B.querySelector(".ms-wrap"),sl=w0?w0.scrollLeft:0,st=w0?w0.scrollTop:0,so=B.querySelector(".ms-set"),sopen=!!(so&&so.open),
        a=document.activeElement,fo=null;
    if(a&&B.contains(a)&&a.tagName==="INPUT"){var tr0=a.closest("tr[data-mi]");fo={r:tr0?tr0.dataset.mi:null,k:a.dataset.mk,f:a.dataset.mf,v:a.value,ss:a.selectionStart,se:a.selectionEnd}}
    rebuilding=true;B.innerHTML=h;B._h=h;
    var w1=B.querySelector(".ms-wrap");if(w1){w1.scrollLeft=sl;w1.scrollTop=st}
    if(sopen){var s1=B.querySelector(".ms-set");if(s1)s1.open=true}
    if(fo){var q=fo.k?"tr[data-mi='"+fo.r+"'] input[data-mk='"+fo.k+"']":"input[data-mf='"+fo.f+"']",n=B.querySelector(q);
      if(n){if(n.value!==fo.v&&!n.readOnly)n.value=fo.v;n.focus({preventScroll:true});try{n.setSelectionRange(fo.ss,fo.se)}catch(e){}if(w1){w1.scrollLeft=sl;w1.scrollTop=st}}}
    rebuilding=false;
  }
  if(ed)syncTests(c);
}
/* HTML តារាងពិន្ទុប្រចាំខែ (ប្រៀបធៀបជាមួយ #msBody._h ដើម្បីដឹងថាប្ដូរឬអត់) */
function msHtml(c,ed){
  var X=maxes(c),R=rec(c,false),F=R.f||{},W=cfg().w,pc=function(x){return Math.round(x*100)+"%"};
  var h="<div class='wrap ms-wrap'><table class=ms-tb><thead>"+
    "<tr><th rowspan=2>ល.រ</th><th rowspan=2>ឈ្មោះសិស្ស</th><th rowspan=2>ភេទ</th><th colspan=5 class=ms-in>ពិន្ទុដើមដែលបញ្ចូល</th><th colspan=5 class=ms-auto>ពិន្ទុសកម្មភាព "+pc(W.a+W.t+W.h+W.b)+" (ស្វ័យប្រវត្តិ)</th><th colspan=2 class=ms-in>ប្រឡង "+pc(W.c+W.o)+"</th><th rowspan=2>សរុប<br><small>/"+fmt(X.T)+"</small></th><th rowspan=2>និទ្ទេស</th><th rowspan=2 class=ms-an>វិភាគ</th></tr>"+
    "<tr>"+COL.map(function(x){var q=x[0]==="t1"||x[0]==="t2";return"<th class="+(q?"ms-tqh":"ms-in")+">"+x[1].replace("\n","<br>")+(q?"<br><small>📝 ពីតេស្ត</small>":"")+"</th>"}).join("")+
      "<th class=ms-auto>សកម្មភាព<br><small>/"+fmt(X.a)+"</small></th><th class=ms-auto>តេស្ត (មធ្យម)<br><small>/"+fmt(X.t)+"</small></th><th class=ms-auto>ស្រាវជ្រាវ<br><small>/"+fmt(X.h)+"</small></th><th class=ms-auto>សៀវភៅ<br><small>/"+fmt(X.b)+"</small></th><th class=ms-auto>សរុបសកម្មភាព<br><small>/"+fmt(X.act)+"</small></th>"+
      "<th class=ms-in>បិទ<br><small>/"+fmt(X.c)+"</small></th><th class=ms-in>បើក<br><small>/"+fmt(X.o)+"</small></th></tr>"+
    "<tr class=ms-full><td colspan=3>ពិន្ទុពេញ <small>(ទុកទទេ = អតិបរមា)</small></td>"+COL.map(function(x){var M=x[0][0]==="t"?X.t:X[x[0]];
      if(x[0]==="t1"||x[0]==="t2"){var fm=R.fm&&R.fm[x[0]];return"<td class=ms-tq><input data-mf="+x[0]+" value='"+esc(F[x[0]]==null?"":F[x[0]])+"' placeholder='"+fmt(M)+"' inputmode=decimal "+(ed?"":"readonly")+tqAttr(fm,R.src&&R.src[x[0]])+"></td>"}return"<td><input data-mf="+x[0]+" value='"+esc(F[x[0]]==null?"":F[x[0]])+"' placeholder='"+fmt(M)+"' inputmode=decimal "+(ed?"":"readonly")+"><small data-fnote="+x[0]+" style='display:block;font-size:.68rem;color:#b45309'>"+fullNote(F,x[0],M)+"</small></td>"}).join("")+"<td colspan=10></td></tr>"+
    "</thead><tbody>"+c.st.map(function(s,i){
      var r=(R.r||{})[key(s)]||{},o=calc(c,r,F);
      return"<tr data-mi="+i+"><td>"+kn(i+1)+"</td><td class=nm>"+esc(s.n)+"</td><td>"+esc((s.g||"").slice(0,1))+"</td>"+
        COL.map(function(x){if(x[0]==="t1"||x[0]==="t2")return"<td class=ms-tq><input data-r="+i+" data-mk="+x[0]+" value='"+esc(r[x[0]]==null?"":r[x[0]])+"'"+(r[x[0]]==null&&R.src&&R.src[x[0]]?" placeholder='—'":"")+" inputmode=decimal "+(ed?"":"readonly")+tqAttr(r[x[0]+"m"],r[x[0]]!=null&&R.src&&R.src[x[0]])+">"+ofTx(r,F,x[0],X.t)+"</td>";
          return"<td class=ms-in><input data-r="+i+" data-mk="+x[0]+" value='"+esc(r[x[0]]==null?"":r[x[0]])+"' inputmode=decimal "+(ed?"":"readonly")+">"+ofTx(r,F,x[0],X[x[0]])+"</td>"}).join("")+
        "<td class=ms-auto data-o=a>"+fmt(o.a)+"</td><td class=ms-auto data-o=t>"+fmt(o.t)+"</td><td class=ms-auto data-o=h>"+fmt(o.h)+"</td><td class=ms-auto data-o=b>"+fmt(o.b)+"</td><td class='ms-auto ms-b' data-o=act>"+fmt(o.act)+"</td>"+
        "<td class=ms-in><input data-r="+i+" data-mk=c value='"+esc(r.c==null?"":r.c)+"' inputmode=decimal "+(ed?"":"readonly")+(r.cs!=null&&r.c!=null&&+r.c===+r.cs?" class=ms-auto-in title='📝 ពីប្រឡងទម្រង់បិទ (កែបាន)'":"")+"></td><td class=ms-in><input data-r="+i+" data-mk=o value='"+esc(r.o==null?"":r.o)+"' inputmode=decimal "+(ed?"":"readonly")+"></td>"+
        "<td class=ms-b data-o=tot>"+fmt(o.tot)+"</td><td data-o=g>"+gbadge(o.g)+"</td><td class=ms-an data-an>"+anBtn(c,o,i)+"</td></tr>"}).join("")+"</tbody></table></div>";
  return "<div class=ms-subj><b>📘 មុខវិជ្ជា៖ "+esc(subjTx())+"</b> · ថ្នាក់ "+esc(c.n)+" · "+moTxt()+"</div>"+dupInfo(c)+testInfo(R,c)+h+summary(c)+settingsHtml();
}
/* 🔍 តំណទៅផ្ទាំងវិភាគ (analysis.js) · តែសិស្សធ្លាក់ ឬមធ្យម (ក្រោម ៨០% ហើយពិន្ទុពេញលេញ) */
function anBtn(c,o,i){
  if(!window.ANX||(typeof viewSj==="function"&&viewSj()!=="math"))return"";var X=maxes(c),b=ANX.band(o,X.T,X);
  return b==="fail"||b==="avg"?"<button type=button class='ms-anb "+b+"' data-man="+i+" title='វិភាគការសិក្សា និងបំប៉នសិស្ស'>🔍 វិភាគ</button>":"";
}
function msMark(c){$("msBody")._h=msHtml(c,canE())}   /* បន្ទាប់ពីកែក្នុងកន្លែង (in-place) → កត់ត្រា HTML ថ្មី ដូច្នេះ Sync ពី Cloud មិនបង្កើតតារាងឡើងវិញ */
/* ប្រអប់តេស្ត៖ ✏️ ដោយដៃ (ស្វ័យប្រវត្តិមិនជាន់) · 📝 ពីតេស្ត (ស្វ័យប្រវត្តិ · កែបាន) */
function tqAttr(man,auto){return man?" class=ms-man title='✏️ បញ្ចូលដោយដៃ — ស្វ័យប្រវត្តិមិនជាន់ · លុបទទេ ដើម្បីត្រឡប់ទៅពិន្ទុពីតេស្ត'":auto?" class=ms-tauto title='📝 ពីតេស្ត (ស្វ័យប្រវត្តិ) — វាយកែបាន'":" title='វាយពិន្ទុបាន (តេស្តលើក្រដាស)'"}
/* ពិន្ទុពេញរបស់ប្រអប់ ខុសពីពិន្ទុពេញរួមនៃជួរ → បង្ហាញ «/ពេញ» ក្រោមប្រអប់ */
function ofTx(r,F,k,M){var own=num(r[k+"f"]),col=num(F[k])||M;
  if(r[k]!=null&&r[k+"x"]&&own)return"<small class=ms-of title='📥 ពិន្ទុនាំចូល · ពិន្ទុពេញពីឯកសារ (វាយកែ → ក្លាយជាពិន្ទុដោយដៃ)' style='display:block;font-size:.7rem;color:#2563eb'>📥 /"+fmt(own)+"</small>";
  return r[k]!=null&&own&&Math.abs(own-col)>1e-9?"<small class=ms-of title='ពិន្ទុពេញរបស់ពិន្ទុនេះ' style='display:block;font-size:.7rem;color:#64748b'>/"+fmt(own)+"</small>":""}
/* ជួរ «ពិន្ទុពេញ» (សកម្មភាព/ស្រាវជ្រាវ/សៀវភៅ) ដែលខុសពីអតិបរមា → រំលឹកថាការវាយដោយដៃគិតលើពិន្ទុនោះ */
function fullNote(F,k,M){var v=num(F[k]);return v&&Math.abs(v-M)>1e-9?"វាយដោយដៃគិតលើ /"+fmt(v):""}
function dupInfo(c){var t=STID.dupText(c);return t?"<p class=cxwarn>⚠️ មាន ID ជាន់គ្នា — ពិន្ទុតេស្ត និងការនាំចូលរបស់សិស្សទាំងនេះត្រូវបានផ្អាក រហូតកែ ID នៅផ្ទាំង «សិស្ស និងអវត្តមាន»៖<br>"+esc(t).replace(/\n/g,"<br>")+"</p>":""}
/* តេស្តលើកទី១/ទី២ ពីផ្នែកតេស្ត */
var MW={};   /* ការព្រមាន ID ត្រូវតែឈ្មោះខុស (ក្នុង Session) */
var MP={};   /* តេស្តថ្មីដែលរង់ចាំគ្រូជ្រើសរបៀបបញ្ចូល (ក្នុង Session) */
function wKey(c){return mT+"|"+c.n+"|"+mM}
function testInfo(R,c){
  var S=R.src||{},warns=MW[wKey(c)]||[],pend=MP[wKey(c)]||{};
  return"<div class=ms-tests>"+["t1","t2","c"].map(function(k){var x=S[k],L=k==="t1"?"តេស្តលើកទី១":k==="t2"?"តេស្តលើកទី២":"ប្រឡងទម្រង់បិទ";
    /* សិស្សដែលគ្មានពិន្ទុ (មិនបានផ្ញើ ឬរកមិនឃើញក្នុងតេស្ត) */
    var miss=x?c.st.filter(function(s){var r=(R.r||{})[key(s)];return!r||r[k]==null}).map(function(s){return esc(s.n)}):[];
    return"<div class='ms-tc"+(x?" on":"")+"'><b>📝 "+L+"</b>"+(x?"<span>«"+esc(x.title)+"» · "+kn(x.n)+" លំហាត់"+(k==="c"?" (ពេញ "+kn(x.n)+" → /"+kn(fmt(maxes(c).c))+")":"")+" · មានពិន្ទុ "+kn(c.st.length-miss.length)+"/"+kn(c.st.length)+" នាក់</span>"+
      (x.gone?"<small style='display:block;color:#b45309'>⚠️ រកតេស្តនេះមិនឃើញឥឡូវនេះ (ប្ដូរឈ្មោះថ្នាក់ · ប្ដូរប្រភេទ/ខែ · លុប ឬបណ្ដាញ) — ពិន្ទុដែលមានត្រូវបានរក្សាទុក។ បើចង់ដក សូមលុបក្នុងប្រអប់ពិន្ទុ។</small>":"")+
      (miss.length?"<small style='display:block;color:#b45309'>⚠️ គ្មានពិន្ទុ ("+kn(miss.length)+")៖ "+miss.join(" · ")+"<br>(មិនទាន់ផ្ញើចម្លើយ · ពិនិត្យនៅ «📝 តេស្ត → 📊 លទ្ធផលតេស្ត»)</small>":"")+
      (S[k]&&S[k].mode==="merge"?"<small style='display:block'>➕ របៀបបញ្ចូលបន្ថែម៖ សិស្សមិនបានប្រឡង រក្សាពិន្ទុដដែល</small>":"")+
      (pend[k]?"<small style='display:block;color:#b91c1c'><b>⚠️ មានតេស្តថ្មី «"+esc(pend[k].title)+"» (បានផ្ញើ "+kn(pend[k].cnt)+" នាក់) — ពិន្ទុមិនទាន់ប្ដូរ។ សូមជ្រើសរបៀបបញ្ចូល។</b></small>":"")+
      (canE()?"<button type=button data-mmerge="+k+(pend[k]?" class=primary":"")+">📥 បញ្ចូលពិន្ទុ…</button>":""):"<span class=note style='margin:0'>មិនទាន់មានតេស្ត «"+L+"» សម្រាប់ខែនេះ — បង្កើតនៅ «📝 តេស្ត → 🧪 បង្កើតតេស្ត» ដោយជ្រើសប្រភេទ «"+L+"»</span>")+"</div>"}).join("")+
    "<button type=button data-msync>🔄 ធ្វើបច្ចុប្បន្នភាព</button></div>"+
    (warns.length?"<div class=cxwarn><b>⚠️ ID ត្រូវគ្នា តែឈ្មោះខុស — មិនទាន់ដាក់ពិន្ទុ៖</b>"+warns.map(function(w){var s=c.st[w.i];return"<div style='margin-top:4px'>ID «"+esc(w.sid)+"» ៖ ក្នុងថ្នាក់ «"+esc(s?s.n:"")+"» · ក្នុងតេស្ត «"+esc(w.test)+"»"+
      (w.other?" (ឈ្មោះនេះជាសិស្សផ្សេងក្នុងថ្នាក់)":canE()?" <button type=button data-msame='"+w.i+"|"+esc(w.test)+"'>✔ ជាមនុស្សតែមួយ</button>":"")+"</div>"}).join("")+"</div>":"");
}
/* ទាញពិន្ទុរាល់ពេលបើកផ្ទាំង (មិនមែនម្ដងក្នុងមួយ Session) · ការពារការទាញញឹកពេក ២០ វិនាទី · ប្ដូរថ្នាក់/ខែពេលកំពុងទាញ → ទាញម្ដងទៀតក្រោយ */
var syncing=false,lastSync={},syncAgain=false;
/* ផ្គូផ្គងសិស្សថ្នាក់ ↔ ចម្លើយតេស្ត៖ ១) អត្តលេខ (ឈ្មោះក្នុងតេស្តត្រូវគ្នា · គ្មាន ID៖ ឈ្មោះត្រូវគ្នា) ២) ឈ្មោះ ឬឈ្មោះចាស់ (មិនជាន់)
   ID ជាន់គ្នាក្នុងថ្នាក់ → មិនផ្គូផ្គងតាម ID · ឈ្មោះជាន់គ្នាក្នុងថ្នាក់ → មិនផ្គូផ្គងតាមឈ្មោះ */
function matchFull(c,x){
  var nk2=QUIZ.nmKey,out={},from={},used={},tn={},cnt={},ncnt={},mis=[];
  (x.names||[]).forEach(function(e){tn[e.k]=e.n});
  var sids=c.st.map(function(s,i){return sidOf(s,i)});
  sids.forEach(function(k){var l=k.toLowerCase();cnt[l]=(cnt[l]||0)+1});
  c.st.forEach(function(s){var k=nk2(s.n);ncnt[k]=(ncnt[k]||0)+1});
  var acnt={};c.st.forEach(function(s){(s.pn||[]).forEach(function(n){var k=nk2(n);acnt[k]=(acnt[k]||0)+1})});
  function count(m,k){return m[k]||0}
  /* ឈ្មោះចាស់ប្រើបានតែពេលគ្មានសិស្សផ្សេងកំពុងប្រើ ហើយជារបស់សិស្សតែម្នាក់ */
  function oldOk(s,k){return !!k&&(s.pn||[]).map(nk2).indexOf(k)>=0&&count(acnt,k)===1&&(!count(ncnt,k)||k===nk2(s.n))}
  function take(i,k){out[i]=x.by[k];from[i]=k;used[k]=1}
  c.st.forEach(function(s,i){
    var k=sids[i];if(cnt[k.toLowerCase()]>1||x.by[k]==null)return;
    var t=tn[k];
    if(s.id){if(t===undefined||nk2(t)===nk2(s.n)||oldOk(s,nk2(t)))take(i,k);else mis.push({i:i,sid:k,test:t,other:count(ncnt,nk2(t))>0})}
    else if(t!==undefined&&nk2(t)===nk2(s.n)&&count(ncnt,nk2(t))===1)take(i,k);
  });
  [0,1].forEach(function(pass){c.st.forEach(function(s,i){
    if(out[i]!=null)return;
    (pass?(s.pn||[]):[s.n]).some(function(n){
      var k=nk2(n);if(!k||(pass?!oldOk(s,k):count(ncnt,k)!==1))return false;
      var q=x.bn&&x.bn[k];if(q&&!used[q]&&x.by[q]!=null){take(i,q);return true}return false});
  })});
  return{s:out,from:from,used:used,mis:mis.filter(function(w){return out[w.i]==null}),tn:tn,sids:sids};
}
function matchScores(c,x){return matchFull(c,x).s}
/* គន្លឹះដែលសិស្សច្រើននាក់ប្រើរួម → ការ Sync មិនសរសេរ/មិនលុប */
function sharedKeys(c){var n={},o={};c.st.forEach(function(s){var k=key(s);n[k]=(n[k]||0)+1});Object.keys(n).forEach(function(k){if(n[k]>1)o[k]=1});return o}
/* មុនពិន្ទុពេញរួមនៃជួរប្ដូរ៖ ដាក់ពិន្ទុពេញដែលកំពុងប្រើ លើកំណត់ត្រានីមួយៗ ដើម្បីកុំឱ្យពិន្ទុដែលបានបញ្ចូលរួចប្ដូរតម្លៃ */
function pinFull(R,k,max,prevN){
  var F=R.f||{},man=R.fm&&R.fm[k];
  Object.keys(R.r||{}).forEach(function(kk){var r=R.r[kk];if(r[k]==null||r[k+"f"]!=null)return;
    if(r[k+"m"]){if(!man)r[k+"f"]=num(F[k])||max}else r[k+"f"]=prevN||num(F[k])||max});
}
/* បញ្ចូលពិន្ទុតេស្ត O = {t1,t2,c} ទៅថ្នាក់ · មិនលុបពិន្ទុ ពេលរកតេស្តមិនឃើញ ឬតេស្តគ្មានចម្លើយ */
/* opt៖ mode:{t1:"all"|"merge"} · hold:{t1:1} = រង់ចាំគ្រូជ្រើសរបៀប (មិនប៉ះជួរនោះ) · only:"t1" = អនុវត្តតែជួរនេះ */
function applyTests(c,R,O,opt){
  opt=opt||{};
  function skip(k){return(opt.only&&opt.only!==k)||!!(opt.hold&&opt.hold[k])}
  R.src=R.src||{};R.f=R.f||{};R.r=R.r||{};
  var sh=sharedKeys(c),warn={};
  function note(M){M.mis.forEach(function(w){warn[w.i+"|"+w.test]=w})}
  ["t1","t2"].forEach(function(k){
    if(skip(k))return;
    var x=O[k],prev=R.src[k];
    if(!x){if(prev)R.src[k]=Object.assign({},prev,{gone:1});return}
    var M=matchFull(c,x),nsub=Object.keys(x.by).length;note(M);
    var mode=(opt.mode&&opt.mode[k])||(prev&&prev.id===x.t.id?prev.mode:""),merge=mode==="merge";
    pinFull(R,k,maxes(c).t,prev&&prev.n);
    c.st.forEach(function(s,i){var kk=key(s);if(sh[kk])return;var r=R.r[kk],v=M.s[i];
      if(r&&r[k+"m"])return;   /* ✏️ គ្រូវាយដោយដៃ → អាទិភាព មិនជាន់ */
      if(v!=null){r=R.r[kk]=r||{};r[k]=v;r[k+"f"]=x.n;r[k+"i"]=x.t.id+"/"+M.from[i];return}
      if(merge||!r||r[k]==null||!nsub)return;   /* បញ្ចូលបន្ថែម → សិស្សមិនបានប្រឡង មិនប៉ះ */
      /* លុបតែពេលដឹងច្បាស់៖ តេស្តត្រូវបានជំនួស · ចម្លើយត្រូវបានលុប (អនុញ្ញាតធ្វើម្ដងទៀត) · ចម្លើយនោះជារបស់សិស្សផ្សេង */
      var p=r[k+"i"]?String(r[k+"i"]).split("/"):null,tid=p?p[0]:prev&&prev.id,q=p?p[1]:null;
      if(!q&&M.tn[M.sids[i]]!==undefined&&QUIZ.nmKey(M.tn[M.sids[i]])===QUIZ.nmKey(s.n))q=M.sids[i];
      if((tid&&tid!==x.t.id)||(tid&&q&&(x.by[q]==null||M.used[q]))){delete r[k];delete r[k+"f"];delete r[k+"i"];if(!Object.keys(r).length)delete R.r[kk]}
    });
    if(!(R.fm&&R.fm[k])&&(!merge||R.f[k]==null))R.f[k]=x.n;
    R.src[k]={id:x.t.id,title:x.t.title,n:x.n,cnt:nsub};if(mode)R.src[k].mode=mode;
  });
  /* 📝 ប្រឡងទម្រង់បិទ → «ប្រឡងបិទ» (r.c)៖ ពិន្ទុត្រូវ/ចំនួនលំហាត់ × ពិន្ទុអតិបរមាប្រឡងបិទ
     r.cs = តម្លៃដែលដាក់ស្វ័យប្រវត្តិលើកមុន · គ្រូកែដោយដៃ (r.c ≠ r.cs) → មិនជំនួស · សិស្សមិនបានធ្វើ → មិនប៉ះ */
  var xc=O.c;
  if(skip("c")){}
  else if(xc){
    var Mc0=matchFull(c,xc),Mc=maxes(c).c;note(Mc0);
    c.st.forEach(function(s,i){var v=Mc0.s[i],kk=key(s);if(v==null||sh[kk])return;
      var val=scaleC(v,xc.n,Mc);if(val==null)return;var r=R.r[kk]=R.r[kk]||{};
      if(r.c==null||(r.cs!=null&&+r.c===+r.cs)){r.c=val;r.cs=val}});
    R.src.c={id:xc.t.id,title:xc.t.title,n:xc.n,cnt:Object.keys(xc.by).length};
  }else if(R.src.c)R.src.c=Object.assign({},R.src.c,{gone:1});
  return Object.keys(warn).map(function(k){return warn[k]});
}
/* 🧩 តេស្តសង/ប្រឡងម្ដងទៀត៖ «បញ្ចូលបន្ថែម» = សរសេរតែសិស្សបានផ្ញើ · «ជំនួសទាំងអស់» = ដូចមុន */
/* ពិន្ទុតេស្តដែល «ជំនួសទាំងអស់» នឹងលុប៖ មកពីតេស្តផ្សេង ហើយសិស្សមិនមានក្នុងតេស្តថ្មី */
function lostBy(c,R,k,x){
  var prev=(R.src||{})[k],M=matchFull(c,x),sh=sharedKeys(c),out=[];
  c.st.forEach(function(s,i){var kk=key(s),r=(R.r||{})[kk];if(sh[kk]||M.s[i]!=null||!r||r[k]==null||r[k+"m"])return;
    var tid=r[k+"i"]?String(r[k+"i"]).split("/")[0]:prev&&prev.id;
    if(tid&&tid!==x.t.id)out.push({key:kk,name:s.n,old:r[k]})});
  return out;
}
function needsChoice(c,R,k,x){var p=(R.src||{})[k];if(p&&p.id===x.t.id&&p.mode)return false;return lostBy(c,R,k,x).length>0}
/* ផែនការ «បញ្ចូលបន្ថែម»៖ fill = ប្រអប់ទទេ · replace = ជំនួសពិន្ទុចាស់ · same = ដដែល · rest = មិនបានប្រឡង (មិនប៉ះ) */
function mergePlan(c,R,k,x){
  var M=matchFull(c,x),sh=sharedKeys(c),F=R.f||{},P={k:k,id:x.t.id,fill:[],replace:[],same:[],rest:[]};
  c.st.forEach(function(s,i){
    var kk=key(s),got=M.s[i],v=got==null||sh[kk]?null:k==="c"?scaleC(got,x.n,maxes(c).c):got;
    if(v==null){P.rest.push({key:kk,name:s.n});return}
    var r=(R.r||{})[kk]||{},e={key:kk,name:s.n,v:v,from:M.from[i]};
    if(r[k]==null){P.fill.push(e);return}
    e.old=r[k];e.man=k==="c"?!(r.cs!=null&&+r.c===+r.cs):!!r[k+"m"];
    if(k!=="c")e.oldFull=fullOf(r,F,k)||maxes(c).t;
    (+r[k]===v&&(k==="c"||e.oldFull===x.n)?P.same:P.replace).push(e);
  });
  return P;
}
function applyMerge(c,R,x,P){
  var k=P.k,tq=k!=="c";R.src=R.src||{};R.f=R.f||{};R.r=R.r||{};
  if(tq)pinFull(R,k,maxes(c).t,R.src[k]&&R.src[k].n);   /* ពិន្ទុចាស់រក្សាពិន្ទុពេញរបស់វា */
  var L=P.fill.concat(P.replace,P.same);
  L.forEach(function(e){var r=R.r[e.key]=R.r[e.key]||{};r[k]=e.v;
    if(!tq){r.cs=e.v;return}
    r[k+"f"]=x.n;r[k+"i"]=x.t.id+"/"+e.from;delete r[k+"m"];delete r[k+"x"]});
  if(tq&&R.f[k]==null)R.f[k]=x.n;
  R.src[k]={id:x.t.id,title:x.t.title,n:x.n,cnt:Object.keys(x.by).length};
  if(tq)R.src[k].mode="merge";
  return P.fill.length+P.replace.length;
}
/* លទ្ធផល «ជំនួសទាំងអស់» (សាកលើច្បាប់ចម្លង · មិនសរសេរ) */
function allPlan(c,R,k,x){
  var T=JSON.parse(JSON.stringify(R)),O={},P={k:k,id:x.t.id,fill:[],replace:[],remove:[]};O[k]=x;
  var m={};m[k]="all";applyTests(c,T,O,{only:k,mode:m});
  c.st.forEach(function(s){var kk=key(s),a=((R.r||{})[kk]||{})[k],b=((T.r||{})[kk]||{})[k],e={key:kk,name:s.n,old:a,v:b};
    if(a==null&&b!=null)P.fill.push(e);else if(a!=null&&b==null)P.remove.push(e);else if(a!=null&&+a!==+b)P.replace.push(e)});
  return P;
}
var MT={t1:"តេស្តលើកទី១",t2:"តេស្តលើកទី២",c:"ប្រឡងទម្រង់បិទ"};
function mergeBody(c,R,k,x,mode){
  var cnt=Object.keys(x.by).length,P=mode==="merge"?mergePlan(c,R,k,x):allPlan(c,R,k,x);
  function names(L,f){return L.length?"<div style='max-height:130px;overflow:auto;margin:2px 0 6px;font-size:.9rem'>"+L.map(f||function(e){return esc(e.name)}).join(" · ")+"</div>":""}
  function chg(e){return esc(e.name)+" ("+fmt(+e.old)+(e.oldFull&&e.oldFull!==x.n?"/"+fmt(e.oldFull):"")+" → "+fmt(+e.v)+(k!=="c"&&e.oldFull&&e.oldFull!==x.n?"/"+fmt(x.n):"")+(e.man?" ✏️":"")+")"}
  function radio(v,t,d){return"<label style='display:block;margin:0 0 6px'><input type=radio name=mmode data-mm="+v+(mode===v?" checked":"")+"> <b>"+t+"</b><small style='display:block;margin-left:22px'>"+d+"</small></label>"}
  var h=radio("merge","បញ្ចូលបន្ថែម / ជំនួសតែសិស្សបានប្រឡង","សម្រាប់តេស្តសង ឬប្រឡងម្ដងទៀត · សិស្សផ្សេងរក្សាពិន្ទុដដែល")+
    radio("all","ជំនួសទាំងអស់","សម្រាប់តេស្តទាំងថ្នាក់"+(k==="c"?" · ពិន្ទុវាយដោយដៃ មិនត្រូវជំនួស":" · ពិន្ទុពីតេស្តចាស់របស់អ្នកមិនបានប្រឡង នឹងត្រូវលុប · ពិន្ទុវាយដោយដៃ នៅដដែល"))+"<hr>";
  if(!cnt)h+="<p class=cxwarn>⚠️ មិនទាន់មានសិស្សផ្ញើចម្លើយក្នុងតេស្តនេះទេ — ពិន្ទុនៅដដែល។</p>";
  h+="<p style='margin:4px 0'>✅ បំពេញប្រអប់ទទេ៖ <b>"+kn(P.fill.length)+"</b> នាក់</p>"+names(P.fill)+
    "<p style='margin:4px 0'>🔁 ជំនួសពិន្ទុចាស់៖ <b>"+kn(P.replace.length)+"</b> នាក់</p>"+names(P.replace,chg);
  if(mode==="merge")h+="<p style='margin:4px 0'>⏸ រក្សាដដែល (មិនប៉ះ)៖ <b>"+kn(P.rest.length+P.same.length)+"</b> នាក់</p>"+(P.replace.some(function(e){return e.man})?"<p class=note style='margin:4px 0'>✏️ = ពិន្ទុវាយដោយដៃ ដែលនឹងត្រូវជំនួស</p>":"");
  else h+="<p style='margin:4px 0"+(P.remove.length?";color:#b91c1c":"")+"'>🗑️ លុបពិន្ទុចាស់៖ <b>"+kn(P.remove.length)+"</b> នាក់</p>"+names(P.remove);
  return{html:h,plan:P,ok:cnt>0};
}
function mergeShow(c,k,x,mode){
  var ct=mT,cn=c.n,cmo=mM,d=dlg3("dlgMsMerge"),B;
  function draw(){B=mergeBody(c,rec(c,false),k,x,mode);
    d.innerHTML="<form method=dialog class='dlgb cm-form'><h2 style='margin:0 0 6px'>📥 បញ្ចូលពិន្ទុ ៖ "+MT[k]+"</h2><p style='margin:0 0 8px'>ថ្នាក់ <b>"+esc(cn)+"</b> · "+moTxt()+" · «"+esc(x.t.title)+"» · បានផ្ញើ "+kn(Object.keys(x.by).length)+" នាក់</p>"+B.html+
      "<div class=bar style='justify-content:flex-end;margin-top:8px'><button type=button data-x=cancel>បោះបង់</button><button type=button class=primary data-x=ok"+(B.ok?"":" disabled")+">បញ្ជាក់</button></div></form>"}
  d.onchange=function(e){var v=e.target.dataset.mm;if(v){mode=v;draw()}};
  d.onclick=function(e){
    var b=e.target.closest("[data-x]");if(!b)return;d.close();if(b.dataset.x!=="ok"||!B.ok)return;
    var cc=cls();if(!cc||!canE()||mT!==ct||cc.n!==cn||mM!==cmo){alert("ថ្នាក់ ឬខែបានប្ដូរ — មិនបាននាំចូលទេ។ សូមសាកម្ដងទៀត។");return}
    var now=mergeBody(cc,rec(cc,false),k,x,mode);
    if(JSON.stringify(now.plan)!==JSON.stringify(B.plan)){alert("ពិន្ទុ ឬបញ្ជីសិស្សបានប្ដូរពេលកំពុងមើល — សូមពិនិត្យម្ដងទៀត។");mergeShow(cc,k,x,mode);return}
    var R=rec(cc,true);
    if(mode==="merge")applyMerge(cc,R,x,now.plan);else{var O={},m={};O[k]=x;m[k]="all";applyTests(cc,R,O,{only:k,mode:m})}
    var sk=wKey(cc);if(MP[sk])delete MP[sk][k];
    savR();renderMs();notify("✅ បានបញ្ចូលពិន្ទុ «"+MT[k]+"»");
  };
  draw();if(!d.open)d.showModal();
}
/* អានតេស្តថ្មីពី Server មុនបង្ហាញ */
function mergeDlg(k){
  var c=cls();if(!c||!canE()||!window.QUIZ)return;var ct=mT,cn=c.n,cmo=mM;
  QUIZ.forMonth(ct,cn,cmo).then(function(O){
    var cc=cls();if(!cc||mT!==ct||cc.n!==cn||mM!==cmo)return;
    if(!O[k]){alert("រកតេស្តនេះមិនឃើញទេ");return}
    mergeShow(cc,k,O[k],"merge");
  }).catch(function(e){console.error("ms merge:",e);alert("មិនអាចយកពិន្ទុតេស្តបានទេ")});
}
function syncTests(c,manual){
  if(!window.QUIZ||!window.FB)return;
  if(syncing){syncAgain=true;return}
  var sk=mT+"|"+c.n+"|"+mM;if(!manual&&lastSync[sk]&&Date.now()-lastSync[sk]<20000)return;lastSync[sk]=Date.now();syncing=true;
  var cmo=mM,ct=mT;
  QUIZ.forMonth(mT,c.n,mM).then(function(O){
    var cc=cls();if(cmo!==mM||ct!==mT||!cc||cc.n!==c.n)return;c=cc;   /* ប្រើកំណែថ្នាក់បច្ចុប្បន្ន (អាចបានផ្ទុកពី Cloud ឡើងវិញ) */
    var had=!!(c.ms&&c.ms[mM]),R=rec(c,true),before=JSON.stringify([R.f,R.r,R.src||{}]),wb=JSON.stringify(MW[sk]||[]);
    var hold={},wp=JSON.stringify(MP[sk]||{});
    ["t1","t2"].forEach(function(k){var x=O[k];if(x&&needsChoice(c,R,k,x))hold[k]={title:x.t.title,cnt:Object.keys(x.by).length,lost:lostBy(c,R,k,x).length}});
    MP[sk]=hold;
    MW[sk]=applyTests(c,R,O,{hold:hold});
    var changed=JSON.stringify([R.f,R.r,R.src])!==before&&(had||Object.keys(O).length>0);
    if(!had&&!changed)delete c.ms[mM];
    if(changed)savR();
    if(changed||JSON.stringify(MW[sk])!==wb||JSON.stringify(hold)!==wp)renderMs();else if(manual&&!Object.keys(hold).length)notify("ពិន្ទុតេស្តត្រឹមត្រូវហើយ");
  }).catch(function(e){console.error("ms sync:",e);if(manual)alert("មិនអាចយកពិន្ទុតេស្តបានទេ")}).then(function(){
    syncing=false;if(syncAgain){syncAgain=false;var c2=cls();if(c2&&canE())syncTests(c2)}});
}
window.renderMs=renderMs;
window.MSCALE={scaleC:scaleC,maxC:function(cn,mx,w){return(mx[STID.grade(cn)]||100)*(w==null?DEF.w.c:w)}};
function summary(c){
  var R=rec(c,false),F=R.f||{},cnt={A:0,B:0,C:0,D:0,E:0,F:0},n=0;
  c.st.forEach(function(s){var o=calc(c,(R.r||{})[key(s)]||{},F);if(o.g){cnt[o.g]++;n++}});
  return"<div class=ms-sum><b>និទ្ទេស៖</b> "+"ABCDEF".split("").map(function(g){return gbadge(g)+" "+kn(cnt[g])}).join(" · ")+" · <span class=note style='margin:0'>មានពិន្ទុ "+kn(n)+"/"+kn(c.st.length)+" នាក់ · អត្រាជាប់ (A–E) "+(n?((n-cnt.F)/n*100).toFixed(1)+"%":"—")+"</span></div>";
}
function settingsHtml(){
  var C=cfg(),adm=isAdm(),W=C.w,L=[["a","សកម្មភាពក្នុងថ្នាក់"],["t","ពិន្ទុតេស្ត (២ដង/ខែ)"],["h","កិច្ចការស្រាវជ្រាវ"],["b","ពិនិត្យសៀវភៅកត់ត្រា"],["c","ប្រឡងបិទ"],["o","ប្រឡងបើក"]];
  var sum=Object.keys(W).reduce(function(s,k){return s+(+W[k]||0)},0);
  return"<details class=ms-set><summary>⚙️ ការកំណត់ភាគរយ និងនិទ្ទេស"+(adm?"":" (កែបានតែ Admin)")+"</summary><div class=ms-sg>"+
    "<div><b>ភាគរយនៃពិន្ទុអតិបរមា</b>"+L.map(function(x){return"<label class=ms-l><span>"+x[1]+"</span><input type=number step=1 min=0 max=100 data-mw="+x[0]+" value="+Math.round(W[x[0]]*1000)/10+" "+(adm?"":"disabled")+"> %</label>"}).join("")+
      "<p class="+(Math.abs(sum-1)<1e-6?"ms-ok":"qz-warn")+">ផលបូក "+Math.round(sum*1000)/10+"% "+(Math.abs(sum-1)<1e-6?"✔ ត្រឹមត្រូវ":"✘ ត្រូវស្មើ ១០០%")+"</p></div>"+
    "<div><b>កម្រិតនិទ្ទេស (% នៃពិន្ទុអតិបរមាសរុប)</b>"+"ABCDE".split("").map(function(g,i){return"<label class=ms-l><span>"+gbadge(g)+" ចាប់ពី</span><input type=number step=0.1 min=0 max=100 data-mg="+i+" value="+Math.round(C.gr[i]*1000)/10+" "+(adm?"":"disabled")+"> %</label>"}).join("")+
      "<p class=note>F = ក្រោម E · ពិន្ទុអតិបរមាសរុបតាមថ្នាក់ កំណត់នៅផ្ទាំង «លទ្ធផលសិក្សា» → ⚙️ (ថ្នាក់ទី"+[7,8,9,10,11,12].map(function(g){return kn(g)+"="+kn((typeof sjMx==="function"&&sjMx(g))||rs.mx[g]||100)}).join(" · ")+")</p></div></div></details>";
}
/* គ្រូកំណត់ពិន្ទុពេញរួមនៃជួរ (v="" = ទុកទទេ)៖ ពិន្ទុវាយដោយដៃ (តេស្ត) និងពិន្ទុផ្សេង ប្រើតាមពិន្ទុពេញរួមថ្មី · ពិន្ទុពីតេស្ត រក្សាចំនួនលំហាត់របស់វា */
function setFull(R,k,v){
  var tq=k==="t1"||k==="t2";R.f=R.f||{};
  if(tq){R.fm=R.fm||{};if(v==="")delete R.fm[k];else R.fm[k]=1;if(!Object.keys(R.fm).length)delete R.fm}
  if(v===""){delete R.f[k];return}
  R.f[k]=+v;
  Object.keys(R.r||{}).forEach(function(kk){var r=R.r[kk];if(tq?r[k+"m"]:!r[k+"x"])delete r[k+"f"]});   /* ពិន្ទុនាំចូល (x) រក្សាពិន្ទុពេញរបស់ឯកសារ */
}
/* គ្រូវាយពិន្ទុសិស្ស៖ តេស្ត → ចងចាំពិន្ទុពេញដែលកំពុងបង្ហាញ (តេស្តអនឡាញដែលបង្កើតក្រោយ មិនប្ដូរតម្លៃ) */
function setScore(c,R,r,k,v){
  var tq=k==="t1"||k==="t2";
  if(v==="")delete r[k];else r[k]=+v;
  delete r[k+"f"];delete r[k+"i"];delete r[k+"x"];
  if(!tq)return;
  if(v===""){delete r[k+"m"];return}
  r[k+"m"]=1;if(!(R.fm&&R.fm[k]))r[k+"f"]=num((R.f||{})[k])||maxes(c).t;
}
/* ✍️ ការការពារការវាយដោយដៃ (សកម្មភាព/ស្រាវជ្រាវ/សៀវភៅ)៖ ចងចាំក្រឡាពេលចូល → តម្លៃមិនត្រឹមត្រូវ ឬ Esc ស្ដារវិញ (រួមទាំងពិន្ទុនាំចូល) */
var rebuilding=false,cellWas=null;
function isSec(k){return k==="a"||k==="h"||k==="b"}
function manualMax(c,F,k){return num((F||{})[k])||maxes(c)[k]}
function snapCell(r,k){var o={};[k,k+"f",k+"x"].forEach(function(f){if(r&&r[f]!=null)o[f]=r[f]});return o}
function putCell(R,kk,k,snap){
  var r=R.r[kk]=R.r[kk]||{};[k,k+"f",k+"x"].forEach(function(f){if(snap[f]!=null)r[f]=snap[f];else delete r[f]});
  if(!Object.keys(r).length)delete R.r[kk];return r;
}
function cellCtx(el){
  var k=el.dataset&&el.dataset.mk,c=cls();if(!isSec(k)||!c||!canE())return null;
  var tr=el.closest("tr"),s=tr&&c.st[+tr.dataset.mi];if(!s)return null;
  return{c:c,k:k,tr:tr,kk:key(s),id:[mT,c.n,mM,key(s),k].join("|")};
}
/* ស្ដារកំណត់ត្រាក្រឡា ហើយគូរជួរឡើងវិញ (មិនប៉ះអក្សរក្នុងប្រអប់) */
function restoreCell(x,el){
  var R=rec(x.c,false),cur=(R.r||{})[x.kk];
  if(JSON.stringify(snapCell(cur,x.k))!==JSON.stringify(cellWas.snap)){R=rec(x.c,true);putCell(R,x.kk,x.k,cellWas.snap);savR()}
  paintCell(x,el);
}
function paintCell(x,el){
  var R=rec(x.c,false),F=R.f||{},r=(R.r||{})[x.kk]||{},of=el.parentNode.querySelector(".ms-of");if(of)of.remove();
  var h=ofTx(r,F,x.k,maxes(x.c)[x.k]);if(h)el.insertAdjacentHTML("afterend",h);
  refreshRow(x.c,x.tr,r,F);var sm=$("msBody").querySelector(".ms-sum");if(sm)sm.outerHTML=summary(x.c);msMark(x.c);
}
function cellText(x){var R=rec(x.c,false),r=(R.r||{})[x.kk]||{};return r[x.k]==null?"":String(r[x.k])}
$("msBody").addEventListener("focusin",function(e){
  var x=cellCtx(e.target);if(!x||(rebuilding&&cellWas&&cellWas.id===x.id))return;
  cellWas={id:x.id,snap:snapCell((rec(x.c,false).r||{})[x.kk],x.k)};
});
$("msBody").addEventListener("focusout",function(e){
  if(rebuilding)return;var el=e.target,x=cellCtx(el);if(!x||!cellWas||cellWas.id!==x.id)return;
  if(el.classList.contains("bad")){el.classList.remove("bad");el.value=cellText(x);notify("តម្លៃមិនត្រឹមត្រូវ — បានរក្សាពិន្ទុដើម (អតិបរមាវាយដោយដៃ /"+fmt(manualMax(x.c,rec(x.c,false).f,x.k))+")")}
  cellWas=null;
});
$("msBody").addEventListener("keydown",function(e){
  if(e.key!=="Escape")return;var el=e.target,x=cellCtx(el);if(!x||!cellWas||cellWas.id!==x.id)return;
  e.preventDefault();el.classList.remove("bad");restoreCell(x,el);el.value=cellText(x);
});
/* លុបពិន្ទុពេញដោយដៃ៖ ពិន្ទុដែលវាយក្រោមពិន្ទុពេញចាស់ រក្សាពិន្ទុពេញនោះ */
var fullWas=null;
$("msBody").addEventListener("focusin",function(e){var f=e.target.dataset&&e.target.dataset.mf;if(!f)return;var c=cls(),R=c&&rec(c,false);fullWas=R&&R.fm&&R.fm[f]?{k:f,v:num(R.f[f])}:null});
/* បញ្ចូលពិន្ទុ៖ គណនាជួរនោះភ្លាម (មិន render ឡើងវិញ ដើម្បីកុំបាត់ cursor) */
$("msBody").addEventListener("input",function(e){
  var el=e.target,c=cls();if(!c||!canE())return;
  if(el.dataset.mk||el.dataset.mf){
    var v=el.value.trim().replace(/[០-៩]/g,function(d){return"០១២៣៤៥៦៧៨៩".indexOf(d)}).replace(",",".");
    var x=cellCtx(el),over=!!x&&v!==""&&+v>manualMax(c,rec(c,false).f,x.k)+1e-9;
    if(over||(v!==""&&(isNaN(+v)||+v<0))){el.classList.add("bad");if(x&&cellWas&&cellWas.id===x.id)restoreCell(x,el);return}el.classList.remove("bad");
    var R=rec(c,true);
    var tq=el.dataset.mk==="t1"||el.dataset.mk==="t2"||el.dataset.mf==="t1"||el.dataset.mf==="t2";
    if(el.dataset.mf){var fk=el.dataset.mf;
      setFull(R,fk,v);if(tq)el.className=v===""?"":"ms-man";
      var fnote=$("msBody").querySelector("[data-fnote="+fk+"]");if(fnote)fnote.textContent=fullNote(R.f,fk,maxes(c)[fk]);
      savR();refreshAll(c);msMark(c);return}
    var tr=el.closest("tr"),s=c.st[+tr.dataset.mi],k=key(s),r=R.r[k]=R.r[k]||{},mk=el.dataset.mk;
    setScore(c,R,r,mk,v);
    if(tq)el.className=v===""?"":"ms-man";
    var of=el.parentNode.querySelector(".ms-of");if(of)of.remove();
    if(!Object.keys(r).length)delete R.r[k];
    savR();refreshRow(c,tr,r,R.f);
    var sm=$("msBody").querySelector(".ms-sum");if(sm)sm.outerHTML=summary(c);
    if(mk==="t1"||mk==="t2"||mk==="c"){var ti=$("msBody").querySelector(".ms-tests");if(ti)ti.outerHTML=testInfo(R,c)}
    msMark(c);
  }
});
function refreshRow(c,tr,r,F){var o=calc(c,r,F);["a","t","h","b","act","tot"].forEach(function(k){var td=tr.querySelector("[data-o="+k+"]");if(td)td.textContent=fmt(o[k])});tr.querySelector("[data-o=g]").innerHTML=gbadge(o.g);var an=tr.querySelector("[data-an]");if(an)an.innerHTML=anBtn(c,o,+tr.dataset.mi)}
function refreshAll(c){var R=rec(c,false);[].forEach.call($("msBody").querySelectorAll("tr[data-mi]"),function(tr){refreshRow(c,tr,(R.r||{})[key(c.st[+tr.dataset.mi])]||{},R.f||{})});var sm=$("msBody").querySelector(".ms-sum");if(sm)sm.outerHTML=summary(c)}
$("msBody").addEventListener("change",function(e){
  var el=e.target,tk=el.dataset.mk||el.dataset.mf;
  if((tk==="t1"||tk==="t2")&&el.value.trim()===""){var c0=cls();if(c0&&canE()){
    if(el.dataset.mf&&fullWas&&fullWas.k===tk&&fullWas.v){var R0=rec(c0,true);Object.keys(R0.r||{}).forEach(function(kk){var r=R0.r[kk];if(r[tk+"m"]&&r[tk+"f"]==null)r[tk+"f"]=fullWas.v});fullWas=null;savR()}
    syncTests(c0,true)}return}
  if(!isAdm()||!(el.dataset.mw||el.dataset.mg))return;
  var C=cfg(),p={};
  if(el.dataset.mw){C.w[el.dataset.mw]=Math.max(0,+el.value||0)/100;p.w=C.w}
  else{var g=C.gr.slice();g[+el.dataset.mg]=Math.max(0,+el.value||0)/100;p.gr=g}
  if(typeof viewSj==="function"&&viewSj()!=="math"){if(!sjSetCfg("ms",0,p)){renderMs();return}}   /* មិនប៉ះ rs.ms របស់គណិតវិទ្យា */
  else{rs.ms=Object.assign(rs.ms||{},p);savR()}
  renderMs();notify("បានរក្សាទុកការកំណត់");
});
$("msBody").addEventListener("click",function(e){
  var ab=e.target.closest("[data-man]");if(ab){var ac=cls();if(ac&&window.ANALYSIS)ANALYSIS.open(mT,ac.n,+ab.dataset.man,mM);return}
  if(e.target.closest("[data-msync]")){var c=cls();if(c&&canE())syncTests(c,true);return}
  var mb=e.target.closest("[data-mmerge]");if(mb){mergeDlg(mb.dataset.mmerge);return}
  var b=e.target.closest("[data-msame]");if(!b)return;
  var c2=cls();if(!c2||!canE())return;var p=b.dataset.msame.split("|"),s=c2.st[+p[0]],t=p.slice(1).join("|");if(!s)return;
  if(!confirm("បញ្ជាក់ថា «"+t+"» ក្នុងតេស្ត និង «"+s.n+"» ក្នុងថ្នាក់ ជាសិស្សតែមួយ?"))return;
  s.pn=(s.pn||[]).filter(function(x){return x!==t}).concat([t]).slice(-5);savR();syncTests(c2,true);
});
/* ចុច Enter → ចុះក្រោម */
$("msBody").addEventListener("keydown",function(e){
  if(e.key!=="Enter"||!e.target.dataset.mk)return;e.preventDefault();
  var tr=e.target.closest("tr").nextElementSibling,k=e.target.dataset.mk;if(tr){var n=tr.querySelector("[data-mk="+k+"]");if(n){n.focus();n.select()}}
});
$("msT").onchange=function(){mT=this.value;mI=0;renderMs()};
$("msC").onchange=function(){mI=+this.value||0;renderMs()};
$("msM").onchange=function(){mM=this.value||mM;renderMs()};

/* លេខសម្គាល់សិស្សក្នុងតេស្ត (ដូច quiz.js) */
function sidOf(s,i){return STID.sid(s,i)}

/* ---------- 📥 នាំចូលពិន្ទុពី Excel ----------
   ទទួលតែ ២ ទម្រង់៖ ១) គំរូ «ប្រព័ន្ធដាក់ពិន្ទុប្រចាំខែ.xlsx» (C2 = ថ្នាក់ទី · ជួរ ៤ ពិន្ទុពេញ · ជួរ ៨ ឡើង)
   ២) តារាងមានក្បាល (ID/ឈ្មោះ + ជួរពិន្ទុ) រួមទាំងឯកសារដែលនាំចេញពីផ្ទាំងនេះ
   ផ្គូផ្គងសិស្ស៖ អត្តលេខមុន → ឈ្មោះ · មិនបង្កើតសិស្សថ្មី · បង្ហាញសង្ខេបមុនសរសេរ · តេស្តលើកទី១/ទី២ មិននាំចូល */
var IMPK=["a","h","b","c","o"],IMPL={a:"សកម្មភាពក្នុងថ្នាក់",h:"ស្រាវជ្រាវ",b:"សៀវភៅកត់ត្រា",c:"ប្រឡងបិទ",o:"ប្រឡងបើក"};
var IMPF=[{k:"id",l:"អត្តលេខ (ID)",re:/^(id|studentid|stuid|លេខសម្គាល់|លេខសម្កាល់|លេខសំគាល់|អត្តលេខ)/},
  {k:"n",l:"ឈ្មោះ (ឬគោត្តនាម)",re:/^(name|studentname|fullname|ឈ្មោះ|គោត្តនាម)/},{k:"fn",l:"នាម (បើដាច់ជួរ)",re:/^(នាម|firstname)$/},
  {k:"a",l:IMPL.a,re:/^(សកម្មភាព\(ដើម\)|សកម្មភាព\(ពេញ\/\d+\)|សកម្មភាពក្នុងថ្នាក់|activity)$/},{k:"h",l:IMPL.h,re:/^(ស្រាវជ្រាវ(\(ដើម\)|\(ពេញ\/\d+\))?|កិច្ចការស្រាវជ្រាវ|research)$/},
  {k:"b",l:IMPL.b,re:/^(សៀវភៅ(\(ដើម\)|\(ពេញ\/\d+\))?|សៀវភៅកត់ត្រា|notebook)$/},{k:"c",l:IMPL.c,re:/^(ប្រឡងបិទ(\/[\d]+)?|ប្រឡងទម្រង់បិទ|បិទ|closed)$/},
  {k:"o",l:IMPL.o,re:/^(ប្រឡងបើក(\/[\d]+)?|ប្រឡងទម្រង់បើក|បើក|open)$/}];
function nk(s){return String(s||"").replace(/[\s\u200b-\u200d]/g,"")}
function hdr(v){return String(v==null?"":v).toLowerCase().replace(/[\s.]/g,"")}
/* ស្គាល់ទម្រង់៖ sheets = [{sn,rows}] → {ok:true,type,sn,hr,map} | {ok:false,error} */
function detect(sheets,c,title){
  var g=STID.grade(c.n),X=maxes(c),i,j;
  for(i=0;i<sheets.length;i++){var A=sheets[i].rows,t=String(A[0]&&A[0][0]||"");
    if(t.indexOf("ពិន្ទុប្រចាំខែ ·")===0){
      if(t.indexOf("ថ្នាក់ "+c.n+" · ")<0||t.indexOf(title)<0)return{ok:false,error:"ឯកសារនេះមិនមែនសម្រាប់ថ្នាក់/ខែដែលកំពុងបើកទេ៖\n«"+t+"»\n\nកំពុងបើក៖ ថ្នាក់ "+c.n+" · "+title};
    }}
  var tpl=sheets.filter(function(s){var v=s.rows[1]&&s.rows[1][2];return!(s.rows[0]||[]).some(function(h){return IMPF[0].re.test(hdr(h))||IMPF[1].re.test(hdr(h))})&&/^(7|8|9|10|11|12)$/.test(String(v))&&s.rows.slice(7).some(function(r){return nk(String(r[1]||"")+String(r[2]||""))})});
  if(tpl.length){
    var mine=tpl.filter(function(s){return String(s.rows[1][2])===String(g)})[0];
    if(!mine)return{ok:false,error:"ឯកសារគំរូនេះសម្រាប់ថ្នាក់ទី "+tpl.map(function(s){return s.rows[1][2]}).join(", ")+" មិនមែនថ្នាក់ទី "+g+" ទេ។"};
    return{ok:true,type:"tpl",sn:mine.sn,hr:6,map:{n:1,fn:2,a:4,h:7,b:8,c:14,o:15}};
  }
  for(i=0;i<sheets.length;i++){var R=sheets[i].rows;
    for(j=0;j<Math.min(10,R.length);j++){
      var m={};(R[j]||[]).forEach(function(h,ci){var x=hdr(h);if(x)IMPF.some(function(f){if(m[f.k]==null&&f.re.test(x)){m[f.k]=ci;return true}return false})});
      if((m.id!=null||m.n!=null)&&IMPK.some(function(k){return m[k]!=null})){
        var bad=["c","o"].filter(function(k){if(m[k]==null)return false;var q=/\/\s*([\d.]+)\s*$/.exec(String(R[j][m[k]]));return q&&Math.abs(+q[1]-X[k])>0.01});
        if(bad.length)return{ok:false,error:"ពិន្ទុអតិបរមាក្នុងក្បាលតារាង («"+R[j][m[bad[0]]]+"») មិនត្រូវនឹងថ្នាក់ "+c.n+" (/"+fmt(X[bad[0]])+") ទេ។"};
        return{ok:true,type:"table",sn:sheets[i].sn,hr:j,map:m};
      }}}
  return{ok:false,error:"មិនស្គាល់ទម្រង់ឯកសារនេះទេ។\n\nទទួលតែ៖\n• គំរូ «ប្រព័ន្ធដាក់ពិន្ទុប្រចាំខែ.xlsx» (ប្រឡោះ C2 = ថ្នាក់ទី)\n• តារាងដែលមានក្បាល «អត្តលេខ» ឬ «ឈ្មោះសិស្ស» និងជួរពិន្ទុ (ឧ. «ប្រឡងបិទ» «ប្រឡងបើក»)"};
}
/* ផែនការនាំចូល (មិនសរសេរអ្វីទេ)៖ → {items:[{key,name,by,vals,full}], errs:[], over, blank} */
function planImport(c,R,rows,hr,map,type){
  var X=maxes(c),F=R.f||{},sh=sharedKeys(c),out={items:[],errs:[],over:0,byId:0,byName:0},seen={},clash={};
  if(map.id==null&&map.n==null){out.errs.push("មិនបានជ្រើសជួរអត្តលេខ ឬឈ្មោះ");return out}
  var own={};if(type!=="tpl")["a","h","b"].forEach(function(k){if(map[k]==null)return;var v=rawFull((rows[hr]||[])[map[k]]);if(v)own[k]=v});
  var tests=(rows[hr]||[]).some(function(h,ci){return/^តេស្ត[១២]\(/.test(hdr(h))&&rows.slice(hr+1).some(function(r){return String(r[ci]==null?"":r[ci])!==""})});
  if(tests)out.errs.push("ពិន្ទុតេស្តលើកទី១/ទី២ មិននាំចូលទេ ព្រោះឯកសារគ្មានសន្លឹក «"+META+"» (ទិន្នន័យពេលនាំចេញ)");
  var full={};if(type==="tpl")["a","h","b"].forEach(function(k){if(map[k]==null)return;var v=impNum((rows[3]||[])[map[k]]);if(v>0)full[k]=v});
  for(var r=hr+1;r<rows.length;r++){
    var row=rows[r]||[],txt=function(k){return map[k]==null?"":String(row[map[k]]==null?"":row[map[k]]).trim()};
    var id=STID.norm(txt("id")),name=(txt("n")+(map.fn!=null?" "+txt("fn"):"")).trim();
    if(!id&&!name)continue;
    var L="ជួរទី "+(r+1)+"៖ "+(name||"")+(id?" ("+id+")":""),hit=[],i=-1,by="";
    if(id){
      c.st.forEach(function(s,k){if(STID.sameId(s.id,id))hit.push(k)});
      if(hit.length>1){out.errs.push(L+" · ID ជាន់គ្នាក្នុងថ្នាក់ — រំលង");continue}
      if(hit.length){i=hit[0];by="id";var s0=c.st[i];
        if(name&&[s0.n].concat(s0.pn||[]).map(nk).indexOf(nk(name))<0){out.errs.push(L+" · ID នេះជារបស់ «"+s0.n+"» — ឈ្មោះមិនត្រូវគ្នា · រំលង");continue}}
    }
    if(i<0){
      hit=[];if(name)c.st.forEach(function(s,k){if(nk(s.n)===nk(name))hit.push(k)});
      if(id)hit=hit.filter(function(k){return!c.st[k].id});
      if(!hit.length){out.errs.push(L+(id?" · រកអត្តលេខនេះក្នុងថ្នាក់មិនឃើញ":" · រកឈ្មោះនេះក្នុងថ្នាក់មិនឃើញ")+" — រំលង");continue}
      if(hit.length>1){out.errs.push(L+" · ឈ្មោះដូចគ្នាច្រើននាក់ — ត្រូវមានអត្តលេខ · រំលង");continue}
      i=hit[0];by="name";
    }
    var kk=STID.key(c.st[i]);
    if(sh[kk]){out.errs.push(L+" · សិស្សច្រើននាក់ប្រើគន្លឹះទិន្នន័យតែមួយ (ID/ឈ្មោះជាន់) — រំលង");continue}
    if(seen[kk]){clash[kk]=1;out.errs.push(L+" · សិស្ស «"+c.st[i].n+"» មានច្រើនជួរក្នុងឯកសារ — រំលងទាំងអស់");continue}
    seen[kk]=1;
    var vals={},any=false;
    IMPK.forEach(function(k){
      var raw=txt(k);if(raw==="")return;var v=impNum(row[map[k]]),mx=k==="c"||k==="o"?X[k]:full[k]||own[k]||num(F[k])||X[k];
      if(isNaN(v)||v<0){out.errs.push(L+" · "+IMPL[k]+" «"+raw+"» មិនមែនជាលេខត្រឹមត្រូវ");return}
      if(v>mx+1e-9){out.errs.push(L+" · "+IMPL[k]+" "+v+" លើសពិន្ទុពេញ "+fmt(mx));return}
      vals[k]=v;any=true;
    });
    if(any)out.items.push({key:kk,name:c.st[i].n,by:by,vals:vals,full:full,own:own});
  }
  out.items=out.items.filter(function(x){return!clash[x.key]});
  out.items.forEach(function(x){if(x.by==="id")out.byId++;else out.byName++;
    var o=(R.r||{})[x.key]||{};Object.keys(x.vals).forEach(function(k){if(o[k]!=null&&+o[k]!==x.vals[k])out.over++})});
  return out;
}
function impNum(v){
  if(typeof v==="number")return v;
  var t=String(v==null?"":v).trim().replace(/[០-៩]/g,function(d){return"០១២៣៤៥៦៧៨៩".indexOf(d)});
  if(/^\d+,\d+$/.test(t))t=t.replace(",",".");
  return/^-?\d+(\.\d+)?$/.test(t)?+t:NaN;
}
/* អនុវត្តផែនការ · ពិន្ទុពេញពីគំរូ៖ ពិន្ទុសិស្សដែលមិននៅក្នុងឯកសារ រក្សាតម្លៃដដែល */
function applyImport(c,R,P){
  var X=maxes(c),done={};R.f=R.f||{};R.r=R.r||{};
  P.items.forEach(function(x){
    Object.keys(x.vals).forEach(function(k){
      var f=x.full[k];
      if(f&&!done[k]){done[k]=1;if(num(R.f[k])!==f){Object.keys(R.r).forEach(function(kk){var r=R.r[kk];if(r[k]!=null&&r[k+"f"]==null)r[k+"f"]=num(R.f[k])||X[k]});R.f[k]=f}}
      var o=R.r[x.key]=R.r[x.key]||{};
      var changed=o[k]==null||+o[k]!==x.vals[k],h=x.own&&x.own[k];
      if(f||changed){delete o[k+"f"];delete o[k+"x"]}
      if(!f&&changed&&h&&h!==(num(R.f[k])||X[k]))o[k+"f"]=h;
      o[k]=x.vals[k];
    });
  });
  return P.items.length;
}
/* ---------- 📊 ទម្រង់ ៦០ / ២០ / ២០ (ដំណាក់កាល ៣) ៖ នាំចេញ ↔ នាំចូល ----------
   សន្លឹកតែមួយ ៖ ចំណងជើង · ក្បាលក្រុម · ក្បាលជួរ · សិស្ស  +  សន្លឹកលាក់ «_RMP» = តម្លៃពេលនាំចេញ
   នាំចូល ៖ ប្រៀបធៀប ៣ ផ្លូវ (ពេលនាំចេញ ↔ ឯកសារ ↔ ប្រព័ន្ធ) → គ្រូកែ = សរសេរ · ប្រព័ន្ធប្ដូរក្រោយ = រក្សា · ទាំងពីរ = គ្រូជ្រើស
   មិនប៉ះការគណនា (calc · maxes · scaleC) */
var META="_RMP",STG=[["act","ពិន្ទុសកម្មភាព",["a","t1","t2","h","b"]],["c","ពិន្ទុប្រឡង (ទម្រង់បិទ)",["c"]],["o","ពិន្ទុប្រឡង (ទម្រង់បើក)",["o"]]];
var XL={a:"សកម្មភាព",t1:"តេស្ត១",t2:"តេស្ត២",h:"ស្រាវជ្រាវ",b:"សៀវភៅ",c:"ប្រឡងបិទ",o:"ប្រឡងបើក"};
var XRE={id:/^អត្តលេខ$/,n:/^ឈ្មោះសិស្ស$/,a:/^សកម្មភាព\(ពេញ\/\d+\)$/,t1:/^តេស្ត១\(ពេញ\/\d+\)$/,t2:/^តេស្ត២\(ពេញ\/\d+\)$/,h:/^ស្រាវជ្រាវ\(ពេញ\/\d+\)$/,b:/^សៀវភៅ\(ពេញ\/\d+\)$/,
  c:/^ប្រឡងបិទ\/\d+$/,o:/^ប្រឡងបើក\/\d+$/,act:/^សរុបសកម្មភាព\/\d+$/,tot:/^សរុប\/\d+$/,g:/^និទ្ទេស$/};
function isTq(k){return k==="t1"||k==="t2"}
function stageOf(k){return k==="c"||k==="o"?k:"act"}
function rawFull(h){var q=/\/\s*([\d.]+)\s*\)?\s*$/.exec(String(h==null?"":h));return q&&+q[1]>0?+q[1]:null}
function colFull(c,F,k){var X=maxes(c);return k==="c"||k==="o"?X[k]:num(F[k])||X[isTq(k)?"t":k]}
function stagePct(s){var W=cfg().w;return Math.round((s==="act"?W.a+W.t+W.h+W.b:W[s])*1000)/10}
/* → {aoa, merges, notes:[{r,c,t}], idCol, meta:[[…]]} (មិនប៉ះ DOM/XLSX) */
function buildExport(c,stages){
  var R=rec(c,false),F=R.f||{},X=maxes(c),sh=sharedKeys(c),all=STG.every(function(s){return stages[s[0]]});
  var head=["ល.រ","អត្តលេខ","ឈ្មោះសិស្ស","ភេទ"],grp=["","","",""],cols=[null,null,null,null],merges=[],notes=[];
  STG.forEach(function(S){
    if(!stages[S[0]])return;var from=head.length;
    S[2].forEach(function(k){head.push(k==="c"||k==="o"?XL[k]+"/"+fmt(X[k]):XL[k]+" (ពេញ/"+fmt(colFull(c,F,k))+")");cols.push(k)});
    if(S[0]==="act"){head.push("សរុបសកម្មភាព/"+fmt(X.act));cols.push("act")}
    S[2].concat(S[0]==="act"?[0]:[]).forEach(function(_,i){grp.push(i?"":S[1]+" ("+stagePct(S[0])+"%)")});
    if(head.length-from>1)merges.push({s:{r:1,c:from},e:{r:1,c:head.length-1}});
  });
  if(all){merges.push({s:{r:1,c:head.length},e:{r:1,c:head.length+1}});grp.push("លទ្ធផល (គណនាស្វ័យប្រវត្តិ)","");head.push("សរុប/"+fmt(X.T),"និទ្ទេស");cols.push("tot","g")}
  var title="ពិន្ទុប្រចាំខែ · មុខវិជ្ជា "+subjTx()+" · ថ្នាក់ "+c.n+" · "+moTxt()+" · "+tn(mT);
  var aoa=[[title],grp,head],meta=[["RMP",1],["class",c.n],["month",mM],["teacher",mT],["T",X.T]];
  c.st.forEach(function(s,i){
    var kk=key(s),r=(R.r||{})[kk]||{},o=calc(c,r,F),snap={v:{},calc:{}},row=[];
    cols.forEach(function(k,ci){
      if(k===null){row.push([i+1,String(s.id||""),s.n,s.g||""][ci]);return}
      if(k==="g"){row.push(o.g);snap.calc.g=o.g;return}
      if(k==="act"||k==="tot"){var cv=o[k]==null?"":r2(o[k]);row.push(cv);snap.calc[k]=cv;return}
      var v=num(r[k]);row.push(v==null?"":r2(v));if(v==null)return;
      var f=k==="c"||k==="o"?X[k]:fullOf(r,F,k)||colFull(c,F,k);
      var auto=k==="c"?r.cs!=null&&+r.c===+r.cs:isTq(k)&&!r[k+"m"];
      snap.v[k]=[r2(v),f,auto?1:0];if(r[k+"x"])snap.v[k].push(1);   /* ទី ៤ = ពិន្ទុនាំចូលតាមផ្នែក */
      if(Math.abs(f-colFull(c,F,k))>1e-9)notes.push({r:aoa.length,c:ci,t:"ពិន្ទុពេញរបស់ក្រឡានេះ៖ /"+fmt(f)+" (បើកែ ពិន្ទុថ្មីគិតតាមពិន្ទុពេញក្នុងក្បាលជួរ)"});
    });
    aoa.push(row);
    if(!sh[kk])meta.push(["row",kk,JSON.stringify(snap)]);
  });
  return{aoa:aoa,merges:merges,notes:notes,idCol:1,meta:meta};
}
/* sheets = [{sn,rows}] → ទិន្នន័យពេលនាំចេញ ឬ null (គ្មាន/ខូច) */
function readMeta(sheets){
  var s=sheets.filter(function(x){return x.sn===META})[0];if(!s||!s.rows[0]||s.rows[0][0]!=="RMP"||+s.rows[0][1]!==1)return null;
  var m={rows:{}};
  try{s.rows.slice(1).forEach(function(r){if(r[0]==="row")m.rows[r[1]]=JSON.parse(r[2]);else m[r[0]]=r[1]})}catch(e){return null}
  return m;
}
function findTable(sheets){
  for(var i=0;i<sheets.length;i++){if(sheets[i].sn===META)continue;var A=sheets[i].rows;
    for(var j=0;j<Math.min(10,A.length);j++){
      var m={};(A[j]||[]).forEach(function(h,ci){var x=hdr(h);if(x)Object.keys(XRE).some(function(k){if(m[k]==null&&XRE[k].test(x)){m[k]=ci;return true}return false})});
      if(m.id!=null&&m.n!=null&&Object.keys(XL).some(function(k){return m[k]!=null}))return{sn:sheets[i].sn,rows:A,hr:j,map:m};
    }}
  return null;
}
function bare(id){return/^\d+$/.test(id)?id.replace(/^0+(?=\d)/,""):""}
/* ផ្គូផ្គងជួរ ↔ សិស្ស ៖ ID → ID ចាស់ (s.pk) → ID ដែល Excel លុបសូន្យខាងមុខ → ឈ្មោះ (សិស្សគ្មាន ID) */
function findStu(c,id,name){
  function named(s){return!!name&&[s.n].concat(s.pn||[]).map(nk).indexOf(nk(name))>=0}
  function pick(f){var a=[];c.st.forEach(function(s,i){if(f(s))a.push(i)});return a}
  var h;
  if(id){
    h=pick(function(s){return STID.sameId(s.id,id)});
    if(h.length>1)return{error:"ID ជាន់គ្នាក្នុងថ្នាក់"};
    if(h.length){var s=c.st[h[0]];return!name||named(s)?{i:h[0],by:"id"}:{error:"ID នេះជារបស់ «"+s.n+"» — ឈ្មោះមិនត្រូវគ្នា"}}
    h=pick(function(s){return named(s)&&(s.pk||[]).some(function(k){return k.indexOf("i:")===0&&STID.sameId(k.slice(2),id)})});
    if(h.length===1)return{i:h[0],by:"oldid"};
    var z=bare(id);
    h=z?pick(function(s){return bare(STID.norm(s.id))===z&&named(s)}):[];
    if(h.length===1)return{i:h[0],by:"zero"};
    if(h.length>1)return{error:"ID ច្រើនត្រូវគ្នា បន្ទាប់ពី Excel លុបសូន្យខាងមុខ"};
    return{error:"រកអត្តលេខនេះក្នុងថ្នាក់មិនឃើញ"};
  }
  h=pick(function(s){return!!name&&nk(s.n)===nk(name)&&!s.id});
  if(!h.length)h=pick(function(s){return!!name&&nk(s.n)===nk(name)&&(s.pk||[]).indexOf("n:"+s.n)>=0});
  if(h.length===1)return{i:h[0],by:"name"};
  return{error:h.length?"ឈ្មោះដូចគ្នាច្រើននាក់ — ត្រូវមានអត្តលេខ":"រកសិស្សគ្មាន ID ឈ្មោះនេះមិនឃើញ"};
}
/* ផែនការ (មិនសរសេរអ្វីទេ) → {ok,error} | {ok:true,sn,present,items:[{key,name,by,cells:[{k,kind,v,cur,full}]}],errs,warns}
   kind ៖ edit · restore · conflict · stale (ប្រព័ន្ធថ្មីជាង → រក្សា) · autoskip (ពិន្ទុតេស្តស្វ័យប្រវត្តិដែលប្រព័ន្ធបានដក) */
function planStages(c,R,sheets){
  var m=readMeta(sheets),T=findTable(sheets);
  if(!m)return{ok:false,error:"គ្មានទិន្នន័យពេលនាំចេញ"};
  if(!T)return{ok:false,error:"រកក្បាលតារាង (អត្តលេខ · ឈ្មោះសិស្ស · ជួរពិន្ទុ) មិនឃើញ — សូមកុំប្ដូរឈ្មោះជួរក្នុងឯកសារ"};
  var X=maxes(c),F=R.f||{},sh=sharedKeys(c),out={ok:true,sn:T.sn,present:{},items:[],errs:[],warns:[]};
  if(String(m["class"])!==String(c.n)||String(m.month)!==mM)return{ok:false,error:"ឯកសារនេះសម្រាប់ថ្នាក់ "+m["class"]+" ខែ "+m.month+" មិនមែនថ្នាក់ "+c.n+" "+moTxt()+" ទេ។"};
  if(Math.abs(+m.T-X.T)>1e-9)return{ok:false,error:"ពិន្ទុអតិបរមារបស់ថ្នាក់បានប្ដូរ (ឯកសារ /"+m.T+" · ប្រព័ន្ធ /"+fmt(X.T)+")។ សូមនាំចេញឯកសារថ្មី។"};
  var same=String(m.teacher)===mT;
  if(!same)out.warns.push("ឯកសារនេះនាំចេញពីថ្នាក់របស់គ្រូផ្សេង — ពិន្ទុដែលខុសពីប្រព័ន្ធ ត្រូវបានចាត់ជា «ជាន់គ្នា»");
  var H=T.rows[T.hr],bad=["c","o"].filter(function(k){return T.map[k]!=null&&Math.abs(rawFull(H[T.map[k]])-X[k])>0.01});
  if(bad.length)return{ok:false,error:"ពិន្ទុអតិបរមាក្នុងក្បាលតារាង («"+H[T.map[bad[0]]]+"») មិនត្រូវនឹងថ្នាក់ "+c.n+" (/"+fmt(X[bad[0]])+") ទេ។"};
  var keys=Object.keys(XL).filter(function(k){return T.map[k]!=null});
  keys.forEach(function(k){out.present[stageOf(k)]=1});
  var seen={},clash={},calcEdit=0;
  for(var r=T.hr+1;r<T.rows.length;r++){
    var row=T.rows[r]||[],txt=function(k){return T.map[k]==null?"":String(row[T.map[k]]==null?"":row[T.map[k]]).trim()};
    var id=STID.norm(txt("id")),name=txt("n");if(!id&&!name)continue;
    var L="ជួរទី "+(r+1)+"៖ "+name+(id?" ("+id+")":""),f=findStu(c,id,name);
    if(f.error){out.errs.push(L+" · "+f.error+" — រំលង");continue}
    var s=c.st[f.i],kk=key(s);
    if(sh[kk]){out.errs.push(L+" · សិស្សច្រើននាក់ប្រើគន្លឹះទិន្នន័យតែមួយ (ID/ឈ្មោះជាន់) — រំលង");continue}
    if(seen[kk]){clash[kk]=1;out.errs.push(L+" · សិស្ស «"+s.n+"» មានច្រើនជួរក្នុងឯកសារ — រំលងទាំងអស់");continue}
    seen[kk]=1;
    if(f.by==="zero")out.warns.push("«"+s.n+"» ៖ ID ក្នុងឯកសារ «"+id+"» ផ្គូផ្គងនឹង «"+s.id+"» (Excel លុបសូន្យខាងមុខ)");
    var snap=null;
    if(same)[id?"i:"+id:"n:"+name,kk].concat(s.pk||[]).some(function(k){snap=m.rows[k]||null;return!!snap});
    var cur=(R.r||{})[kk]||{},cells=[];
    if(snap)["act","tot","g"].forEach(function(k){if(T.map[k]==null||snap.calc[k]===undefined)return;var a=txt(k),b=String(snap.calc[k]);if(k==="g"?a!==b:a===""?b!=="":Math.abs(impNum(a)-+b)>0.006||b==="")calcEdit++});
    keys.forEach(function(k){
      var raw=txt(k);if(raw==="")return;
      var v=impNum(row[T.map[k]]);
      if(isNaN(v)||v<0){out.errs.push(L+" · "+XL[k]+" «"+raw+"» មិនមែនជាលេខត្រឹមត្រូវ");return}
      var now=num(cur[k]),b=snap&&snap.v[k]||null,hf=rawFull(H[T.map[k]]),cell={k:k,v:v,cur:now,full:hf};
      if(now!=null&&r2(now)===r2(v))return;
      if(snap&&b&&r2(v)===r2(+b[0])){   /* គ្រូមិនបានកែក្រឡានេះ */
        if(now!=null)cell.kind="stale";else if(b[2])cell.kind="autoskip";else{cell.kind="restore";cell.full=+b[1]||hf;if(b[3])cell.imp=1}
      }else if(snap)cell.kind=(b?now!=null&&r2(now)===r2(+b[0]):now==null)?"edit":"conflict";
      else cell.kind=now==null?"edit":"conflict";
      if(cell.kind!=="stale"&&cell.kind!=="autoskip"&&v>cell.full+1e-9){out.errs.push(L+" · "+XL[k]+" "+v+" លើសពិន្ទុពេញ "+fmt(cell.full));return}
      cells.push(cell);
    });
    if(cells.length)out.items.push({key:kk,name:s.n,by:f.by,cells:cells});
  }
  out.items=out.items.filter(function(x){return!clash[x.key]});
  if(calcEdit)out.warns.push("ជួរគណនាស្វ័យប្រវត្តិ (សរុប · និទ្ទេស) ត្រូវបានកែ "+calcEdit+" ក្រឡា — មិននាំចូលទេ");
  return out;
}
/* ក្រឡាដែលនឹងសរសេរ ៖ edit · restore · conflict ដែលគ្រូធីក use["គន្លឹះ|ជួរ"] · តែក្នុងដំណាក់កាលដែលជ្រើស */
function writes(P,stages,use){
  var a=[];P.items.forEach(function(x){x.cells.forEach(function(q){
    if(stages[stageOf(q.k)]&&(q.kind==="edit"||q.kind==="restore"||(q.kind==="conflict"&&use&&use[x.key+"|"+q.k])))a.push({key:x.key,q:q})})});
  return a;
}
function applyStages(c,R,P,stages,use){
  var W=writes(P,stages,use),who_={};if(!W.length)return{cells:0,students:0};
  R.f=R.f||{};R.r=R.r||{};
  W.forEach(function(w){
    var q=w.q,k=q.k,o=R.r[w.key]=R.r[w.key]||{};who_[w.key]=1;
    o[k]=q.v;
    if(k==="c"||k==="o")return;
    delete o[k+"f"];delete o[k+"i"];delete o[k+"x"];
    if(q.imp){o[k+"f"]=q.full;o[k+"x"]=1;return}
    var differs=Math.abs(q.full-colFull(c,R.f,k))>1e-9;
    if(isTq(k)){o[k+"m"]=1;if(differs||!(R.fm&&R.fm[k]))o[k+"f"]=q.full}else if(differs)o[k+"f"]=q.full;
  });
  return{cells:W.length,students:Object.keys(who_).length};
}
function importPreview(c,P,type,sn){
  var ct=mT,cn=c.n,cmo=mM;
  var html="<p style='margin:0 0 6px'>ថ្នាក់ <b>"+esc(cn)+"</b> · "+moTxt()+" · សន្លឹក «"+esc(sn)+"» ("+(type==="tpl"?"គំរូពិន្ទុប្រចាំខែ":"តារាងមានក្បាល")+")</p><ul><li>សិស្សនឹងទទួលពិន្ទុ៖ <b>"+kn(P.items.length)+"</b> នាក់ (ផ្គូផ្គងតាមអត្តលេខ "+kn(P.byId)+" · តាមឈ្មោះ "+kn(P.byName)+")</li>"+
    "<li>ពិន្ទុចាស់ដែលនឹងត្រូវជំនួស៖ <b>"+kn(P.over)+"</b></li><li>ប្រអប់ទទេក្នុងឯកសារ មិនលុបពិន្ទុដែលមាន · មិនបង្កើតសិស្សថ្មី</li></ul>"+
    (P.items.length?"<div class=wrap style='max-height:240px;overflow:auto'><table class=cm-pv><thead><tr><th>សិស្ស</th><th>ផ្គូផ្គង</th>"+IMPK.map(function(k){return"<th>"+IMPL[k]+"</th>"}).join("")+"</tr></thead><tbody>"+P.items.map(function(x){return"<tr><td class=nm>"+esc(x.name)+"</td><td>"+(x.by==="id"?"ID":"ឈ្មោះ")+"</td>"+IMPK.map(function(k){return"<td>"+(x.vals[k]==null?"":x.vals[k])+"</td>"}).join("")+"</tr>"}).join("")+"</tbody></table></div>":"");
  COLMAP.report({title:"📥 សង្ខេបមុននាំចូលពិន្ទុ",html:html,errs:P.errs,ok:P.items.length>0,okText:"សរសេរពិន្ទុ "+P.items.length+" នាក់",onOk:function(){
    var cc=cls();if(!cc||!canE()||mT!==ct||cc.n!==cn||mM!==cmo){alert("ថ្នាក់ ឬខែបានប្ដូរ — មិនបាននាំចូលទេ។ សូមសាកម្ដងទៀត។");return}
    var have={};cc.st.forEach(function(s){have[STID.key(s)]=1});
    if(P.items.some(function(x){return!have[x.key]})){alert("បញ្ជីសិស្សបានប្ដូរ — មិនបាននាំចូលទេ។ សូមសាកម្ដងទៀត។");return}
    var n=applyImport(cc,rec(cc,true),P);savR();renderMs();notify("បាននាំចូលពិន្ទុ "+n+" នាក់");
  }});
}
function dlg3(id){var d=document.getElementById(id);if(!d){d=document.createElement("dialog");d.id=id;d.className="wide";document.body.appendChild(d)}return d}
function stageBoxes(on,avail){return"<div class=cm-sheets>"+STG.filter(function(S){return!avail||avail[S[0]]}).map(function(S){return"<label><input type=checkbox data-stg="+S[0]+(on[S[0]]?" checked":"")+"> "+S[1]+" ("+stagePct(S[0])+"%)</label>"}).join("")+"</div>"}
/* មើលជាមុននាំចូលទម្រង់ ៦០/២០/២០ ៖ ជ្រើសដំណាក់កាល · ធីក «យកពីឯកសារ» សម្រាប់ពិន្ទុជាន់គ្នា · មិនសរសេរមុនចុចបញ្ជាក់ */
function stagePreview(c,sheets,P){
  var ct=mT,cn=c.n,cmo=mM,on=Object.assign({},P.present),use={},d=dlg3("dlgMsImp");
  var KL={edit:"គ្រូកែ",restore:"ស្ដារ"},BY={id:"ID",oldid:"ID ចាស់",zero:"ID (សូន្យ)",name:"ឈ្មោះ"};
  function list(kind){var a=[];P.items.forEach(function(x){x.cells.forEach(function(q){if(on[stageOf(q.k)]&&(!kind||q.kind===kind))a.push({x:x,q:q})})});return a}
  function val(v){return v==null?"—":fmt(v)}
  function table(rows,head,cell){return"<div class=wrap style='max-height:230px;overflow:auto'><table class=cm-pv style='min-width:0;width:100%'><thead><tr>"+head.map(function(h){return"<th>"+h+"</th>"}).join("")+"</tr></thead><tbody>"+rows.map(cell).join("")+"</tbody></table></div>"}
  function draw(){
    var W=writes(P,on,use),C=list("conflict"),ch=list("edit").concat(list("restore")),st=list("stale").length,au=list("autoskip").length,top=d.scrollTop;
    var notes=P.warns.concat(P.errs);
    d.innerHTML="<form method=dialog class='dlgb cm-form'><h2 style='margin:0 0 6px'>📥 មើលជាមុននាំចូលពិន្ទុ</h2><p style='margin:0 0 6px'>ថ្នាក់ <b>"+esc(cn)+"</b> · "+moTxt()+" · សន្លឹក «"+esc(P.sn)+"»</p>"+
      "<b>នាំចូលដំណាក់កាល៖</b>"+stageBoxes(on,P.present)+
      "<ul><li>គ្រូកែក្នុងឯកសារ៖ <b>"+kn(list("edit").length)+"</b> · ស្ដារពិន្ទុដែលបាត់៖ <b>"+kn(list("restore").length)+"</b> · ជាន់គ្នា៖ <b>"+kn(C.length)+"</b></li>"+
      (st?"<li>ប្រព័ន្ធមានពិន្ទុថ្មីជាងឯកសារ (រក្សាក្នុងប្រព័ន្ធ)៖ <b>"+kn(st)+"</b></li>":"")+(au?"<li>ពិន្ទុតេស្តស្វ័យប្រវត្តិដែលប្រព័ន្ធបានដក (មិនស្ដារ)៖ <b>"+kn(au)+"</b></li>":"")+
      "<li>ប្រអប់ទទេក្នុងឯកសារ មិនលុបពិន្ទុ · មិនបង្កើតសិស្សថ្មី</li></ul>"+
      (C.length?"<h4 style='margin:8px 0 4px'>⚠️ ពិន្ទុជាន់គ្នា (លំនាំដើម៖ រក្សាក្នុងប្រព័ន្ធ)</h4>"+table(C,["<span style='display:block'>យកពីឯកសារ</span><input type=checkbox data-useall aria-label='យកពីឯកសារទាំងអស់' style='width:auto'"+(C.every(function(e){return use[e.x.key+"|"+e.q.k]})?" checked":"")+">","សិស្ស","ជួរ","ក្នុងប្រព័ន្ធ","ក្នុងឯកសារ"],function(e){var id=e.x.key+"|"+e.q.k;return"<tr><td><input type=checkbox data-use='"+esc(id)+"' aria-label='យកពីឯកសារ' style='width:auto'"+(use[id]?" checked":"")+"></td><td class=nm>"+esc(e.x.name)+"</td><td>"+XL[e.q.k]+"</td><td>"+val(e.q.cur)+"</td><td>"+val(e.q.v)+" /"+fmt(e.q.full)+"</td></tr>"}):"")+
      (ch.length?"<h4 style='margin:8px 0 4px'>ពិន្ទុដែលនឹងសរសេរ</h4>"+table(ch,["សិស្ស","ផ្គូផ្គង","ជួរ","ចាស់","ថ្មី","ប្រភេទ"],function(e){return"<tr><td class=nm>"+esc(e.x.name)+"</td><td>"+BY[e.x.by]+"</td><td>"+XL[e.q.k]+"</td><td>"+val(e.q.cur)+"</td><td>"+val(e.q.v)+" /"+fmt(e.q.full)+"</td><td>"+KL[e.q.kind]+"</td></tr>"}):"")+
      (notes.length?"<details class=cm-err open><summary>⚠️ ចំណុចត្រូវពិនិត្យ ("+kn(notes.length)+")</summary><ol>"+notes.slice(0,300).map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+"</ol></details>":"")+
      "<div class=dlgf><button type=button data-x=cancel>បោះបង់</button>"+(W.length?"<button type=button class=primary data-x=ok>សរសេរពិន្ទុ "+kn(W.length)+" ក្រឡា</button>":"<span class=note>គ្មានពិន្ទុត្រូវសរសេរទេ</span>")+"</div></form>";
    d.scrollTop=top;
  }
  d.onchange=function(e){var t=e.target;
    if(t.dataset.stg)on[t.dataset.stg]=t.checked;
    else if(t.dataset.use!=null)use[t.dataset.use]=t.checked;
    else if(t.dataset.useall!=null)list("conflict").forEach(function(q){use[q.x.key+"|"+q.q.k]=t.checked});
    else return;draw()};
  d.onclick=function(e){
    var b=e.target.closest("[data-x]");if(!b)return;d.close();if(b.dataset.x!=="ok")return;
    var cc=cls();if(!cc||!canE()||mT!==ct||cc.n!==cn||mM!==cmo){alert("ថ្នាក់ ឬខែបានប្ដូរ — មិនបាននាំចូលទេ។ សូមសាកម្ដងទៀត។");return}
    var Q=planStages(cc,rec(cc,false),sheets);
    if(!Q.ok||JSON.stringify(Q.items)!==JSON.stringify(P.items)){alert("ពិន្ទុ ឬបញ្ជីសិស្សបានប្ដូរពេលកំពុងមើល — សូមពិនិត្យម្ដងទៀត។");if(Q.ok)stagePreview(cc,sheets,Q);else alert(Q.error);return}
    var res=applyStages(cc,rec(cc,true),Q,on,use);savR();renderMs();notify("បាននាំចូលពិន្ទុ "+res.cells+" ក្រឡា ("+res.students+" នាក់)");
  };
  draw();if(!d.open)d.showModal();
}
/* ---------- 📥 នាំចូលពិន្ទុតាមផ្នែក (សកម្មភាព · ស្រាវជ្រាវ · សៀវភៅ) ----------
   ឯកសារ Excel/CSV (ឧ. CSV លទ្ធផលតេស្ត) → ផ្នែកដែលជ្រើសតែមួយ ៖ r[k] = ពិន្ទុដើម · r[k+"f"] = ពិន្ទុពេញ · r[k+"x"] = 1
   ពិន្ទុបំប្លែង = calc() · មិនសរសេរ R.f (ជួរ «ពិន្ទុពេញ») · មិនបង្កើតសិស្ស · ពិន្ទុវាយដោយដៃ មិនធីកស្រាប់ */
var SECT={a:"សកម្មភាពក្នុងថ្នាក់",h:"ស្រាវជ្រាវ",b:"សៀវភៅកត់ត្រា"};
var SECOWN={a:/^(សកម្មភាព(ក្នុងថ្នាក់)?|activity)(\(ដើម\)|\(ពេញ\/[\d.]+\)|\/[\d.]+)?$/,h:/^((កិច្ចការ)?ស្រាវជ្រាវ|research)(\(ដើម\)|\(ពេញ\/[\d.]+\)|\/[\d.]+)?$/,b:/^(សៀវភៅ(កត់ត្រា)?|notebook)(\(ដើម\)|\(ពេញ\/[\d.]+\)|\/[\d.]+)?$/};
var SECGEN=/^(ពិន្ទុ|ពិន្ទុដើម|score|marks?)(\(ពេញ\/[\d.]+\)|\/[\d.]+)?$/,SECFULL=/^(ពិន្ទុពេញ|ពិន្ទុពេញសរុប|full|fullmark|outof|maxscore|max)$/,FULLMAX=1000;
function secFields(k){
  var own=SECOWN[k];
  return[IMPF[0],IMPF[1],IMPF[2],{k:"s",l:"ពិន្ទុ → "+SECT[k],req:true,re:{test:function(h){return own.test(h)||SECGEN.test(h)}}},{k:"full",l:"ពិន្ទុពេញសរុប (បើមានជួរ)",re:SECFULL}];
}
function khNum(v){return String(v==null?"":v).replace(/[០-៩]/g,function(d){return"០១២៣៤៥៦៧៨៩".indexOf(d)})}
/* ក្បាលតារាង → {sn,hr,map} ឬ null · «សរុប» ជាពិន្ទុពេញតែពេលជួរពិន្ទុឈ្មោះ «ពិន្ទុ» (CSV លទ្ធផលតេស្ត) · «Total»/«សរុប/100» មិនយក */
function detectSec(sheets,k){
  for(var i=0;i<sheets.length;i++){if(sheets[i].sn===META)continue;var A=sheets[i].rows;
    for(var j=0;j<Math.min(10,A.length);j++){
      var H=(A[j]||[]).map(function(h){return hdr(khNum(h))}),m={},find=function(re){for(var q=0;q<H.length;q++)if(H[q]&&re.test(H[q]))return q;return null};
      [["id",IMPF[0].re],["n",IMPF[1].re],["fn",IMPF[2].re]].forEach(function(f){var q=find(f[1]);if(q!=null)m[f[0]]=q});
      var s=find(SECOWN[k]);if(s==null)s=find(SECGEN);
      if((m.id==null&&m.n==null)||s==null)continue;
      m.s=s;var fl=find(SECFULL);if(fl==null&&/^ពិន្ទុ$/.test(H[s]))fl=find(/^សរុប$/);if(fl!=null)m.full=fl;
      return{sn:sheets[i].sn,hr:j,map:m};
    }}
  return null;
}
/* ក្រឡាពិន្ទុ → null (ទទេ) | {v,f?} | {error} */
function cellScore(raw){
  if(typeof raw==="number")return raw>=0?{v:raw}:{error:"ពិន្ទុអវិជ្ជមាន"};
  var t=khNum(raw).trim();if(!t)return null;
  var q=/^([^\/]+)\/([^\/]+)$/.exec(t),v=impNum(q?q[1]:t),f=q?impNum(q[2]):null;
  if(isNaN(v)||v<0||(q&&isNaN(f)))return{error:"«"+t+"» មិនមែនជាពិន្ទុត្រឹមត្រូវ"};
  return q?{v:v,f:f}:{v:v};
}
function goodFull(f){return typeof f==="number"&&f>0&&f<=FULLMAX}
/* ផែនការ (មិនសរសេរអ្វីទេ) · defFull = ពិន្ទុពេញដែលគ្រូវាយ (ប្រើតែជួរដែលឯកសារគ្មាន)
   → {items:[{key,sid,name,by,v,full,from,kind,cur,curFull,old,pts}], errs, needFull} · kind ៖ new · imp · manual · same */
function planSection(c,R,rows,hr,map,k,defFull){
  var X=maxes(c),F=R.f||{},sh=sharedKeys(c),out={k:k,items:[],errs:[],needFull:0},seen={},clash={},def=goodFull(defFull)?defFull:null;
  var cell=function(row,f){return map[f]==null?"":String(row[map[f]]==null?"":row[map[f]]).trim()};
  var isFullRow=function(row){return[row[0],cell(row,"id"),cell(row,"n")].some(function(v){return/^ពិន្ទុពេញ(សរុប)?[:៖]?$/.test(nk(v))})};
  var headF=rawFull(khNum((rows[hr]||[])[map.s])),rowF=null;
  rows.slice(hr+1).forEach(function(row){if(row&&isFullRow(row)){var v=impNum(row[map.s]);if(!isNaN(v))rowF=v}});
  for(var r=hr+1;r<rows.length;r++){
    var row=rows[r]||[];if(isFullRow(row))continue;
    var id=STID.norm(cell(row,"id")),name=(cell(row,"n")+(map.fn!=null?" "+cell(row,"fn"):"")).trim();
    if(!id&&!name)continue;
    var L="ជួរទី "+(r+1)+"៖ "+name+(id?" ("+id+")":""),got=cellScore(row[map.s]);
    if(!got)continue;
    if(got.error){out.errs.push(L+" · "+got.error+" — រំលង");continue}
    var st;
    if(/^n\d+$/i.test(id)&&!c.st.some(function(s){return STID.sameId(s.id,id)})){   /* CSV តេស្ត ៖ n3 = លេខលំដាប់របស់សិស្សគ្មាន ID → ផ្គូផ្គងតាមឈ្មោះ */
      var hit=[];c.st.forEach(function(s,i){if(name&&[s.n].concat(s.pn||[]).map(nk).indexOf(nk(name))>=0)hit.push(i)});
      st=hit.length===1?{i:hit[0],by:"name"}:{error:hit.length?"ឈ្មោះដូចគ្នាច្រើននាក់ — ត្រូវមានអត្តលេខ":"រកឈ្មោះនេះក្នុងថ្នាក់មិនឃើញ"};
    }else st=findStu(c,id,name);
    if(st.error){out.errs.push(L+" · "+st.error+" — រំលង");continue}
    var s=c.st[st.i],kk=key(s);
    if(sh[kk]){out.errs.push(L+" · សិស្សច្រើននាក់ប្រើគន្លឹះទិន្នន័យតែមួយ (ID/ឈ្មោះជាន់) — រំលង");continue}
    if(seen[kk]){clash[kk]=1;out.errs.push(L+" · សិស្ស «"+s.n+"» មានច្រើនជួរក្នុងឯកសារ — រំលងទាំងអស់");continue}
    seen[kk]=1;
    var src=[];if(got.f!=null)src.push(got.f);
    var fc=cell(row,"full");if(fc!=="")src.push(impNum(row[map.full]));
    if(headF!=null)src.push(headF);if(rowF!=null)src.push(rowF);
    if(src.some(function(f){return!goodFull(f)})){out.errs.push(L+" · ពិន្ទុពេញមិនត្រឹមត្រូវ (ត្រូវធំជាង ០ និងមិនលើស "+FULLMAX+") — រំលង");continue}
    if(src.some(function(f){return Math.abs(f-src[0])>1e-9})){out.errs.push(L+" · ពិន្ទុពេញក្នុងឯកសារផ្ទុយគ្នា ("+src.map(fmt).join(" ≠ ")+") — រំលង");continue}
    var full=src.length?src[0]:def,from=src.length?"file":"teacher";
    if(!src.length)out.needFull++;
    if(full!=null&&got.v>full+1e-9){out.errs.push(L+" · ពិន្ទុ "+fmt(got.v)+" លើសពិន្ទុពេញ "+fmt(full)+" — រំលង");continue}
    var cur=(R.r||{})[kk]||{},cv=num(cur[k]),cf=cv==null?null:fullOf(cur,F,k)||X[k],tmp={};
    tmp[k]=got.v;tmp[k+"f"]=full;
    var kind=cv==null?"new":full!=null&&cv===got.v&&Math.abs(cf-full)<1e-9?"same":cur[k+"x"]?"imp":"manual";
    out.items.push({key:kk,sid:String(s.id||""),name:s.n,by:st.by,v:got.v,full:full,from:from,kind:kind,cur:cv,curFull:cf,old:calc(c,cur,F)[k],pts:full==null?null:calc(c,tmp,{})[k]});
  }
  out.items=out.items.filter(function(x){return!clash[x.key]});
  return out;
}
/* ធីកលំនាំដើម ៖ ពិន្ទុថ្មី និងពិន្ទុនាំចូលពីមុន · ពិន្ទុវាយដោយដៃ ត្រូវធីកដោយគ្រូ */
function secOn(x,use){return x.kind!=="same"&&x.full!=null&&(use&&use[x.key]!=null?!!use[x.key]:!secOptIn(x))}
/* មិនធីកស្រាប់ ៖ ឯកសារ = ពិន្ទុវាយដោយដៃ · 🏆 = តាម x.def (prDefaults) */
function secOptIn(x){return x.kind!=="same"&&(x.def!=null?!x.def:x.kind==="manual")}
function secReady(P){return P.items.every(function(x){return x.full!=null})}
function applySection(c,R,P,use){
  if(!SECT[P.k]||!secReady(P))return 0;
  var k=P.k,W=P.items.filter(function(x){return secOn(x,use)});if(!W.length)return 0;
  R.f=R.f||{};R.r=R.r||{};
  W.forEach(function(x){var o=R.r[x.key]=R.r[x.key]||{};o[k]=x.v;o[k+"f"]=x.full;o[k+"x"]=1});
  return W.length;
}
function secBody(c,P,use){
  var BY={id:"ID",oldid:"ID ចាស់",zero:"ID (សូន្យ)",name:"ឈ្មោះ"},KD={"new":"ថ្មី",imp:"ជំនួសពិន្ទុនាំចូល",manual:"✏️ ជាន់ពិន្ទុដោយដៃ",same:"ដដែល"};
  var ready=secReady(P),n=ready?P.items.filter(function(x){return secOn(x,use)}).length:0,man=P.items.filter(secOptIn),M=maxes(c)[P.k],W=P.words||{};
  var warns=P.items.filter(function(x){return x.by==="zero"}).map(function(x){return"«"+x.name+"» ៖ ផ្គូផ្គងនឹង ID «"+x.sid+"» (Excel លុបសូន្យខាងមុខ)"});
  var notes=warns.concat(P.errs);
  return(P.head||"")+"<ul><li>"+(W.found||"សិស្សក្នុងឯកសារដែលផ្គូផ្គងបាន")+"៖ <b>"+kn(P.items.length)+"</b> នាក់</li>"+(man.length?"<li>"+(W.optin||"✏️ មានពិន្ទុវាយដោយដៃរួច")+"៖ <b>"+kn(man.length)+"</b> (មិនធីកស្រាប់ — ធីកបើចង់ជំនួស)</li>":"")+"<li>"+(W.keep||"ក្រឡាពិន្ទុទទេមិនលុបពិន្ទុ · មិនបង្កើតសិស្សថ្មី · ផ្នែកផ្សេងមិនប៉ះ")+"</li></ul>"+
    (P.items.length?"<div class=wrap style='max-height:260px;overflow:auto'><table class=cm-pv style='min-width:0;width:100%'><thead><tr><th>"+(man.length?"<input type=checkbox data-secall aria-label='ជំនួសពិន្ទុដោយដៃទាំងអស់' style='width:auto'"+(man.every(function(x){return secOn(x,use)})?" checked":"")+(ready?"":" disabled")+">":"✓")+"</th><th>ID</th><th>ឈ្មោះ</th><th>ផ្គូផ្គង</th><th>ដើម/ពេញ → /"+fmt(M)+"</th><th>ចាស់ → ថ្មី</th><th>ប្រភេទ</th></tr></thead><tbody>"+
      P.items.map(function(x){return"<tr><td><input type=checkbox data-secu='"+esc(x.key)+"' aria-label='សរសេរ' style='width:auto'"+(secOn(x,use)?" checked":"")+(x.kind==="same"||x.full==null?" disabled":"")+"></td><td>"+esc(x.sid)+"</td><td class=nm>"+esc(x.name)+"</td><td>"+BY[x.by]+"</td><td>"+fmt(x.v)+"/"+(x.full==null?"?":fmt(x.full))+" → <b>"+(x.pts==null?"?":fmt(x.pts))+"</b></td><td>"+(x.old==null?"—":fmt(x.old)+" <small>("+fmt(x.cur)+"/"+fmt(x.curFull)+")</small>")+" → "+(x.pts==null?"?":"<b>"+fmt(x.pts)+"</b>")+"</td><td>"+(x.tag||KD[x.kind])+"</td></tr>"}).join("")+"</tbody></table></div>":"")+
    (notes.length?"<details class=cm-err open><summary>⚠️ ចំណុចត្រូវពិនិត្យ ("+kn(notes.length)+")</summary><ol>"+notes.slice(0,300).map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+"</ol></details>":"")+
    (ready?"":"<p class=cxwarn>⚠️ សូមវាយ «ពិន្ទុពេញសរុប» ខាងលើជាមុន ទើបអាចនាំចូលបាន។</p>")+
    "<div class=dlgf><button type=button data-x=cancel>បោះបង់</button><button type=button class=primary data-x=ok"+(n?"":" disabled")+">សរសេរពិន្ទុ "+kn(n)+" នាក់</button></div>";
}
/* src = {sn,rows,hr,map,file} · st = {full,use} (រក្សាពេលបើកឡើងវិញ)
   hooks ស្រេចចិត្ត (🏆 ហ្វឹកហាត់) ៖ st.rows(c) = ជួរគណនាពីបញ្ជីថ្នាក់បច្ចុប្បន្ន · st.dflt(c,P) = ធីកលំនាំដើម · st.after(c,R,P) = កត់ប្រភព (មុនរក្សាទុក) */
function secPreview(c,k,src,st){
  var ct=mT,cn=c.n,cmo=mM,d=dlg3("dlgMsSec");st=st||{full:"",use:{}};
  function plan(cc){var s=st.rows?st.rows(cc):src,Q=planSection(cc,rec(cc,false),s.rows,s.hr,s.map,k,impNum(st.full));if(st.dflt)st.dflt(cc,Q);return Q}
  var P=plan(c),q=/^តេស្ត-(.+)-\d{4}-\d{2}-\d{2}/.exec(src.file||""),other=q&&nk(q[1])!==nk(c.n)?q[1]:"";
  d.innerHTML="<form method=dialog class='dlgb cm-form'><h2 style='margin:0 0 6px'>📥 មើលជាមុន ៖ "+SECT[k]+"</h2><p style='margin:0 0 6px'>ថ្នាក់ <b>"+esc(cn)+"</b> · "+moTxt()+" · "+esc(src.file||src.sn)+"</p>"+
    (other?"<p class=cxwarn>⚠️ ឈ្មោះឯកសារបង្ហាញថ្នាក់ «"+esc(other)+"» តែកំពុងបើកថ្នាក់ «"+esc(cn)+"» — សូមពិនិត្យ។</p>":"")+
    (P.needFull?"<label style='display:block;margin:0 0 6px'><b>ពិន្ទុពេញសរុប *</b> <small>(ឯកសារគ្មានសម្រាប់ "+kn(P.needFull)+" ជួរ)</small> <input data-secfull inputmode=decimal style='width:7em' placeholder='ឧ. 50' value='"+esc(st.full)+"'></label>":"")+
    "<div data-secbody>"+secBody(c,P,st.use)+"</div></form>";
  function paint(){var b=d.querySelector("[data-secbody]");if(b)b.innerHTML=secBody(c,P,st.use)}
  d.oninput=function(e){if(e.target.dataset.secfull==null)return;st.full=e.target.value.trim();P=plan(c);paint()};
  d.onkeydown=function(e){if(e.key==="Enter"&&e.target.tagName==="INPUT")e.preventDefault()};
  d.onchange=function(e){var t=e.target;
    if(t.dataset.secu!=null)st.use[t.dataset.secu]=t.checked;
    else if(t.dataset.secall!=null)P.items.forEach(function(x){if(secOptIn(x))st.use[x.key]=t.checked});
    else return;paint()};
  d.onclick=function(e){
    var b=e.target.closest("[data-x]");if(!b)return;d.close();if(b.dataset.x!=="ok")return;
    var cc=cls();if(!cc||!canE()||mT!==ct||cc.n!==cn||mM!==cmo){alert("ថ្នាក់ ឬខែបានប្ដូរ — មិនបាននាំចូលទេ។ សូមសាកម្ដងទៀត។");return}
    var Q=plan(cc);
    if(JSON.stringify(Q.items)!==JSON.stringify(P.items)){alert("ពិន្ទុ ឬបញ្ជីសិស្សបានប្ដូរពេលកំពុងមើល — សូមពិនិត្យម្ដងទៀត។");secPreview(cc,k,src,st);return}
    if(!secReady(Q)||!Q.items.some(function(x){return secOn(x,st.use)}))return;
    var R=rec(cc,true),n=applySection(cc,R,Q,st.use);if(st.after)st.after(cc,R,Q,st.use);savR();renderMs();notify("បាននាំចូល «"+SECT[k]+"» "+n+" នាក់");
  };
  if(!d.open)d.showModal();
}
function importSection(c,k,wb,file){
  var sheets=sheetsOf(wb);
  if(readMeta(sheets)){alert("ឯកសារនេះមានសន្លឹក «"+META+"» (ទម្រង់ពេញ)។\nសូមចុចនាំចូលម្ដងទៀត ហើយជ្រើស «ទម្រង់ពេញ»។");return}
  var D=detectSec(sheets,k);
  COLMAP.open({title:"📥 នាំចូល «"+SECT[k]+"» — ផ្ទៀងផ្ទាត់ជួរឈរ",wb:wb,fields:secFields(k),preset:D,note:"ត្រូវមានអត្តលេខ ឬឈ្មោះ និងជួរពិន្ទុ។",onOk:function(res){
    var sh=res.sheets[0];
    if(sh.map.s==null||(sh.map.id==null&&sh.map.n==null)){alert("សូមជ្រើសជួរអត្តលេខ ឬឈ្មោះ និងជួរពិន្ទុ");return}
    secPreview(c,k,{sn:sh.sn,rows:sh.rows,hr:sh.hr,map:sh.map,file:file});
  }});
}
/* ---------- 🏆 ពីការហ្វឹកហាត់ → សកម្មភាព · ស្រាវជ្រាវ · សៀវភៅ ----------
   ប្រភព prt/{កូដ}_{k} = {c,k,n,g,t:{"មេរៀន-កម្រិត":ms}} (ពានរង្វាន់ប៉ុណ្ណោះ) · ដើម = ពានរង្វាន់ក្នុងជម្រើស (រាប់ម្ដង ទោះច្រើនតំណ/គន្លឹះ) · ពេញ = មេរៀន × កម្រិត
   គណនាឡើងវិញពីប្រភពរាល់ដង (មិនបូកបន្ថែមលើក្រឡា) · គ្មានពានរង្វាន់ → មិនសរសេរ ០ · មិនត្រងតាមថ្ងៃ (ធ្វើកម្រិតម្ដងទៀត ជាន់ពេលចាស់)
   R.src.pr[ជួរ] = {sig:"31,41|1,5,2,6,3", v:{គន្លឹះសិស្ស:"ដើម/ពេញ"}} → ដឹងថាក្រឡាណាមកពីការហ្វឹកហាត់ ហើយមិនទាន់ត្រូវបានកែ */
var PLV=[[1,"កម្រិត ១"],[5,"កម្រិត ២"],[2,"កម្រិត ៣"],[6,"កម្រិត ៤"],[3,"កម្រិត ៥"],[4,"🌐 PISA"]],PLDEF=[1,5,2,6,3];   /* PISA = បន្ថែម (មិនធីកស្រាប់) */
function prSig(ls,lv){return ls.map(Number).sort(function(a,b){return a-b}).join(",")+"|"+PLV.map(function(x){return x[0]}).filter(function(v){return lv.map(Number).indexOf(v)>=0}).join(",")}
function prParse(sig){var p=String(sig||"").split("|"),f=function(s){return s?s.split(",").map(Number):[]};return{ls:f(p[0]),lv:f(p[1])}}
function prCovers(sel,old){var a=prParse(sel),b=prParse(old),has=function(x,y){return y.every(function(v){return x.indexOf(v)>=0})};return has(a.ls,b.ls)&&has(a.lv,b.lv)}
/* គន្លឹះទិន្នន័យចាស់របស់សិស្ស (s.pk) ដែលគ្មានសិស្សផ្សេងកំពុងប្រើ */
function oldKeys(c,s){var held={};c.st.forEach(function(q){held[key(q)]=1});return(s.pk||[]).filter(function(k){return!held[k]})}
/* → {error} | {rows,hr,map,notes,full} (មិនសរសេរអ្វីទេ) · data = {links:[{id,names}],docs:[prt]} */
function practiceRows(c,data,lessons,levels){
  if(STID.dups(c).length)return{error:"មាន ID សិស្សជាន់គ្នាក្នុងថ្នាក់ — សូមកែ ID ជាមុន៖\n"+STID.dupText(c)};
  if(!lessons.length||!levels.length)return{error:"សូមជ្រើសមេរៀន និងកម្រិត"};
  var g=STID.grade(c.n),docs=data.docs||[],used=[],full=lessons.length*levels.length,rows=[["ID","Name","score","full"]];
  var cur=c.st.map(function(s,i){return STID.sid(s,i)}),listed={},none=[],zero=[],fresh=[],bad=[],wrongG=0,legacy=[],rcSt=[],badN={};
  (data.links||[]).forEach(function(l){(l.names||[]).forEach(function(e){listed[e.k]=1})});
  /* គន្លឹះទាំងអស់របស់សិស្សម្នាក់ៗ (បច្ចុប្បន្ន + ចាស់ពី s.pk) · ឈ្មោះ (បច្ចុប្បន្ន + ចាស់ពី s.pn) */
  var skeys=c.st.map(function(s,i){var ks=[cur[i]];oldKeys(c,s).forEach(function(k){if(k.indexOf("i:")!==0)return;var q=STID.sid({id:k.slice(2)},i);if(cur.indexOf(q)<0&&ks.indexOf(q)<0)ks.push(q)});return ks});
  var snames=c.st.map(function(s,i){return[s.n||("សិស្ស "+(i+1))].concat(s.pn||[]).map(nk)}),byKey={},byName={};
  skeys.forEach(function(ks,i){ks.forEach(function(k){(byKey[k]=byKey[k]||[]).push(i)})});
  snames.forEach(function(ns,i){ns.forEach(function(n){if(!n)return;var a=byName[n]=byName[n]||[];if(a.indexOf(i)<0)a.push(i)})});
  /* ម្ចាស់នៃកំណត់ត្រានីមួយៗ៖ គន្លឹះ + ឈ្មោះត្រូវគ្នា → ធម្មតា · បើមិនដូច្នោះ (គន្លឹះចាស់ n១ n២… ឬ ID ប្ដូរ) → ឈ្មោះតែមួយគត់ក្នុងថ្នាក់ · ភ្ញៀវ/ឈ្មោះជាន់គ្នា → មិនយក */
  var owner=docs.map(function(d,j){
    var ks=byKey[d.k]||[],nm=nk(d.n);
    if(ks.length===1&&snames[ks[0]].indexOf(nm)>=0)return{i:ks[0],how:"key"};
    if(!/^g_/.test(d.k)){var nn=byName[nm]||[];if(nm&&nn.length===1){return{i:nn[0],how:"name"}}}
    if(ks.length===1){bad.push({j:j,t:"«"+(c.st[ks[0]].n||"")+"» ៖ លេខសម្គាល់ "+d.k+" ក្នុងទិន្នន័យហ្វឹកហាត់ជាឈ្មោះ «"+d.n+"» — មិនយក"});used[j]="bad";badN[ks[0]]=(badN[ks[0]]||0)+1}
    return null});
  c.st.forEach(function(s,i){
    var nm=s.n||("សិស្ស "+(i+1)),got={},rcq={},seen=badN[i]||0,okDoc=0,lg=0;
    docs.forEach(function(d,j){
      var o=owner[j];if(!o||o.i!==i)return;
      used[j]="ok";seen++;
      if(+d.g!==g){wrongG++;return}
      okDoc++;if(o.how==="name")lg++;
      lessons.forEach(function(l){levels.forEach(function(v){var q=l+"-"+v;if(d.t&&d.t[q]){got[q]=1;if(d.rc&&d.rc[q]===true)rcq[q]=(rcq[q]==null||rcq[q])?true:false;else rcq[q]=false}})});
    });
    if(!skeys[i].some(function(k){return listed[k]}))fresh.push(nm);
    if(lg)legacy.push(nm);
    var n=Object.keys(got).length,rn=Object.keys(rcq).filter(function(q){return rcq[q]&&got[q]}).length;
    if(rn)rcSt.push(nm+" ("+kn(rn)+")");
    if(n)rows.push([String(s.id||""),s.n||"",n,full]);else if(okDoc)zero.push(nm);else if(!seen)none.push(nm);
  });
  var notes=bad.filter(function(b){return used[b.j]!=="ok"}).map(function(b){return b.t}),gone=[],guest=0;
  docs.forEach(function(d,j){if(used[j])return;if(/^g_/.test(d.k))guest++;else gone.push(d.n||d.k)});
  if(wrongG)notes.push("ទិន្នន័យហ្វឹកហាត់ "+kn(wrongG)+" ជាកម្រិតថ្នាក់ផ្សេងពីថ្នាក់ទី"+kn(g)+" — មិនយក");
  if(legacy.length)notes.push("ផ្គូផ្គងតាមឈ្មោះ (គន្លឹះចាស់ n១ n២… ឬ ID ប្ដូរ) ("+kn(legacy.length)+")៖ "+legacy.join(" · "));
  if(rcSt.length)notes.push("ក្នុងនោះមានពានរង្វាន់ «ស្ដារឡើងវិញ» ពីឧបករណ៍ចាស់ (សិស្សបញ្ជាក់ឈ្មោះខ្លួនឯង · មិនទាន់ផ្ទៀងផ្ទាត់) ("+kn(rcSt.length)+" នាក់)៖ "+rcSt.join(" · ")+" — នៅតែរាប់ក្នុងពិន្ទុ");
  if(fresh.length)notes.push("មិនមានក្នុងបញ្ជីឈ្មោះរបស់តំណ ("+kn(fresh.length)+")៖ "+fresh.join(" · ")+" — ចុច «🔄 ធ្វើបច្ចុប្បន្នភាពបញ្ជីឈ្មោះ» នៅ «📝 តេស្ត → 🏆 តារាងហាត់ថ្នាក់»");
  if(none.length)notes.push("មិនទាន់ប្រើតំណ ("+kn(none.length)+") · មិនសរសេរ ០៖ "+none.join(" · "));
  if(zero.length)notes.push("គ្មានពានរង្វាន់ក្នុងមេរៀន/កម្រិតដែលជ្រើស ("+kn(zero.length)+") · ពិន្ទុដែលមាននៅដដែល៖ "+zero.join(" · "));
  if(gone.length)notes.push("មិនមានក្នុងបញ្ជីថ្នាក់បច្ចុប្បន្ន ("+kn(gone.length)+") · មិននាំចូល៖ "+gone.join(" · "));
  if(guest)notes.push("ភ្ញៀវ (Guest) "+kn(guest)+" នាក់ — មិននាំចូល");
  return{rows:rows,hr:0,map:{id:0,n:1,s:2,full:3},notes:notes,full:full};
}
/* ធីកលំនាំដើម ៖ ក្រឡាទទេ ✔ · ក្រឡាពីការហ្វឹកហាត់ដែលមិនទាន់កែ ✔ បើជម្រើសថ្មីមានមេរៀន/កម្រិតចាស់ទាំងអស់ ហើយភាគរយមិនថយ · ក្រៅពីនេះ (វាយដៃ · Excel · មិនដឹងប្រភព) ✘ */
function practiceDefaults(c,R,P,sig){
  var rc=R.src&&R.src.pr&&R.src.pr[P.k],k=P.k,by={};c.st.forEach(function(s){by[key(s)]=s});
  P.items.forEach(function(x){
    if(x.kind==="same")return;
    if(x.kind==="new"){x.def=true;return}
    var cur=(R.r||{})[x.key]||{},was=null;
    if(rc)[x.key].concat(by[x.key]?oldKeys(c,by[x.key]):[]).some(function(q){if(rc.v&&rc.v[q]!=null){was=rc.v[q];return true}return false});
    if(was==null||!cur[k+"x"]||was!==cur[k]+"/"+cur[k+"f"]){x.def=false;x.tag="✏️ ពិន្ទុមានស្រាប់ (ដោយដៃ/Excel/មិនដឹងប្រភព)";return}
    var cov=prCovers(sig,rc.sig),up=x.v/x.full>=x.cur/x.curFull-1e-9;
    x.def=cov&&up;x.tag=x.def?"🏆 ធ្វើបច្ចុប្បន្នភាព":!cov?"⚠️ ដកមេរៀន/កម្រិតដែលបានរាប់ពីមុន":"⚠️ ភាគរយថយ";
  });
  return P;
}
/* កត់ប្រភពក្រឡាដែលទើបសរសេរ · ជម្រើសដដែល → រក្សាកំណត់ត្រាផ្សេង · ជម្រើសថ្មី → មានតែក្រឡាដែលសរសេរក្រោមជម្រើសនេះ (ក្រឡាផ្សេង → មិនធីកស្រាប់) */
function practiceRecord(c,R,P,use,sig){
  var W=P.items.filter(function(x){return secOn(x,use)});if(!W.length)return;
  R.src=R.src||{};R.src.pr=R.src.pr||{};
  var old=R.src.pr[P.k],v=old&&old.sig===sig?Object.assign({},old.v):{};
  W.forEach(function(x){c.st.forEach(function(s){if(key(s)===x.key)oldKeys(c,s).forEach(function(q){delete v[q]})});v[x.key]=x.v+"/"+x.full});
  R.src.pr[P.k]={sig:sig,v:v};
}
var PRNOTE="<p class=cxwarn>ℹ️ ពិន្ទុនេះជា<b>ពិន្ទុលើកទឹកចិត្តការចូលរួម</b> មិនមែនការវាយតម្លៃសមត្ថភាពទេ៖ អ្នកដែលមានតំណថ្នាក់អាចជ្រើសឈ្មោះសិស្សផ្សេងបាន · ទិន្នន័យផ្ញើពីឧបករណ៍សិស្ស · ដំណោះស្រាយអាចមើលបានក្រោយសាកល្បង និងផុតម៉ោង។</p>";
function practicePreview(c,k,data,lessons,levels){
  var sig=prSig(lessons,levels),last=null;
  var lvTx=PLV.filter(function(x){return levels.indexOf(x[0])>=0}).map(function(x){return x[1]}).join(" · ");
  secPreview(c,k,{sn:"",file:"🏆 ពីការហ្វឹកហាត់ · មេរៀន "+kn(lessons.length)+" · "+lvTx},{full:"",use:{},
    rows:function(cc){last=practiceRows(cc,data,lessons,levels);return last.error?{rows:[["ID","Name","score","full"]],hr:0,map:{id:0,n:1,s:2,full:3}}:last},
    dflt:function(cc,P){practiceDefaults(cc,rec(cc,false),P,sig);P.errs=P.errs.concat(last.error?[last.error]:last.notes);
      P.head=PRNOTE;P.words={found:"សិស្សមានពានរង្វាន់ក្នុងជម្រើស (ពិន្ទុពេញ "+kn(lessons.length*levels.length)+" = មេរៀន × កម្រិត)",optin:"⚠️ មានពិន្ទុត្រូវសម្រេច",keep:"គ្មានពានរង្វាន់ → មិនសរសេរ ០ · ផ្នែកផ្សេងមិនប៉ះ"}},
    after:function(cc,R,P,use){practiceRecord(cc,R,P,use,sig)}});
}
function prLesson(l,n){return l[3]?"ជំពូកទី"+kn(l[3])+" · មេរៀនទី"+kn(l[5])+" "+l[0]:"មេរៀនទី"+kn(n)+" "+l[0]}
/* ជ្រើសជួរ → ប្រើជម្រើសដែលបានកត់ក្នុងជួរនោះ (ដើម្បីបន្ថែមមេរៀន) · st = {k,ls,lv,auto} */
function prChoose(R,st,k){
  var rc=R.src&&R.src.pr&&R.src.pr[k];st.k=k;
  if(rc){var p=prParse(rc.sig);st.ls=p.ls;st.lv=p.lv;st.auto=true}
  else if(st.auto){st.ls=[];st.lv=PLDEF.slice();st.auto=false}
  return st;
}
function prPickHtml(c,R,st,LS){
  var X=maxes(c),ids=Object.keys(LS).map(Number).sort(function(a,b){return a-b}),ready=st.k&&st.ls.length&&st.lv.length;
  var box=function(attr,v,on,tx){return"<label><input type=checkbox "+attr+"="+v+(on?" checked":"")+"> "+tx+"</label>"};
  return"<form method=dialog class='dlgb cm-form'><h2 style='margin:0 0 6px'>🏆 ពិន្ទុពីការហ្វឹកហាត់</h2><p style='margin:0 0 8px'>ថ្នាក់ <b>"+esc(c.n)+"</b> · "+moTxt()+"</p>"+
    "<b>១. ជួរគោលដៅ</b><div class=cm-sheets>"+["a","h","b"].map(function(k){return"<label><input type=radio name=prk data-prk="+k+(st.k===k?" checked":"")+"> "+SECT[k]+" (/"+fmt(X[k])+")"+(R.src&&R.src.pr&&R.src.pr[k]?" 🏆":"")+"</label>"}).join("")+"</div>"+
    "<b>២. មេរៀន ("+kn(st.ls.length)+")</b><div class='cm-sheets ms-prls'>"+ids.map(function(n){return box("data-prl",n,st.ls.indexOf(n)>=0,esc(prLesson(LS[n],n)))}).join("")+"</div>"+
    "<b>៣. កម្រិត</b><div class=cm-sheets>"+PLV.map(function(x){return box("data-prv",x[0],st.lv.indexOf(x[0])>=0,x[1])}).join("")+"</div>"+
    "<p class=note style='margin:0 0 8px'>ពិន្ទុដើម = ចំនួនពានរង្វាន់ 🏆 · ពិន្ទុពេញ = មេរៀន "+kn(st.ls.length)+" × កម្រិត "+kn(st.lv.length)+" = <b>"+kn(st.ls.length*st.lv.length)+"</b> · 🌐 PISA ជាជម្រើសបន្ថែម</p>"+
    "<div class=dlgf><button type=button data-x=cancel>បោះបង់</button><button type=button class=primary data-x=ok"+(ready?"":" disabled")+">មើលជាមុន</button></div></form>";
}
var prBusy=false;
function pickPractice(c){
  var g=STID.grade(c.n),ct=mT,cn=c.n,cmo=mM;
  function here(){var cc=cls();if(cc&&canE()&&mT===ct&&cc.n===cn&&mM===cmo)return cc;alert("ថ្នាក់ ឬខែបានប្ដូរ — មិនបាននាំចូលទេ។ សូមសាកម្ដងទៀត។");return null}
  if(STID.dups(c).length){alert(practiceRows(c,{},[1],[1]).error);return}
  function open(){
    var cc=here();if(!cc)return;
    var C=window.CUR&&window.CUR[g];if(!C||!C.LS){alert("ថ្នាក់ «"+cn+"» គ្មានបញ្ជីមេរៀនហ្វឹកហាត់ (ថ្នាក់ទី៧–១២)");return}
    var d=dlg3("dlgMsPr"),st={k:"",ls:[],lv:PLDEF.slice(),auto:false};
    function draw(){var q=d.querySelector(".ms-prls"),y=q?q.scrollTop:0;d.innerHTML=prPickHtml(cc,rec(cc,false),st,C.LS);q=d.querySelector(".ms-prls");if(q)q.scrollTop=y}
    d.oninput=null;d.onkeydown=null;
    d.onchange=function(e){var t=e.target,a,v;
      if(t.dataset.prk)prChoose(rec(cc,false),st,t.dataset.prk);
      else{a=t.dataset.prl!=null?st.ls:t.dataset.prv!=null?st.lv:null;if(!a)return;v=+(t.dataset.prl!=null?t.dataset.prl:t.dataset.prv);var i=a.indexOf(v);if(t.checked&&i<0)a.push(v);else if(!t.checked&&i>=0)a.splice(i,1);st.auto=false}
      draw()};
    d.onclick=function(e){
      var b=e.target.closest("[data-x]");if(!b)return;
      if(b.dataset.x!=="ok"){d.close();return}
      if(!st.k||!st.ls.length||!st.lv.length||prBusy)return;
      d.close();if(!here())return;
      if(!window.QUIZ||!window.FB){alert("មិនទាន់ភ្ជាប់ Cloud — សូមសាកម្ដងទៀត");return}
      prBusy=true;notify("⏳ កំពុងទាញពានរង្វាន់ពីការហ្វឹកហាត់…");
      QUIZ.practice(ct,cn).then(function(data){
        var now=here();if(!now)return;
        if(!data.links.length){alert("ថ្នាក់ «"+cn+"» មិនទាន់មានតំណហ្វឹកហាត់ — បង្កើតនៅ «📝 តេស្ត → 🏆 តារាងហាត់ថ្នាក់»");return}
        if(!data.docs.length){alert("មិនទាន់មានសិស្សណាផ្ញើពានរង្វាន់ពីតំណរបស់ថ្នាក់ «"+cn+"» ទេ — មិនបានសរសេរអ្វី");return}
        var P=practiceRows(now,data,st.ls,st.lv);if(P.error){alert(P.error);return}
        practicePreview(now,st.k,data,st.ls,st.lv);
      },function(e){console.error("practice:",e);alert(e&&e.code==="permission-denied"?"គ្មានសិទ្ធិអានទិន្នន័យហ្វឹកហាត់ (pcls/prt)":"មិនអាចទាញទិន្នន័យហ្វឹកហាត់បានទេ — សូមពិនិត្យអ៊ីនធឺណិត · មិនបានសរសេរអ្វី")}).then(function(){prBusy=false},function(x){prBusy=false;console.error(x)});
    };
    draw();if(!d.open)d.showModal();
  }
  if(window.CUR&&window.CUR[g])open();else lazy("cur").then(open,function(){alert("មិនអាចទាញបញ្ជីមេរៀនបានទេ")});
}
/* CSV ៖ UTF-8 · raw (រក្សា 001 និង «30/50» កុំឱ្យក្លាយជាលេខ/កាលបរិច្ឆេទ) */
function readOpt(name){return/\.csv$/i.test(name)?{type:"array",codepage:65001,raw:true}:{type:"array"}}
function targetHtml(c){
  var X=maxes(c);
  return"<form method=dialog class='dlgb cm-form'><h2 style='margin:0 0 6px'>📥 នាំចូលពិន្ទុ — ជ្រើសផ្នែកគោលដៅ</h2><p style='margin:0 0 8px'>ថ្នាក់ <b>"+esc(c.n)+"</b> · "+moTxt()+"</p><div class=ms-exm>"+
    ["a","h","b"].map(function(k){return"<button type=button data-tgt="+k+"><b>📥 "+SECT[k]+" (/"+fmt(X[k])+")</b><small>Excel ឬ CSV (ឧ. លទ្ធផលតេស្ត) · ពិន្ទុដើម ÷ ពិន្ទុពេញ × "+fmt(X[k])+" · សរសេរតែផ្នែកនេះ</small></button>"}).join("")+
    (typeof viewSj==="function"&&viewSj()!=="math"?"":"<button type=button data-tgt=prac><b>🏆 ពីការហ្វឹកហាត់</b><small>ពានរង្វាន់ពីតំណហ្វឹកហាត់ថ្នាក់ → សកម្មភាព · ស្រាវជ្រាវ · ឬសៀវភៅ · ពិន្ទុលើកទឹកចិត្តការចូលរួម</small></button>")+
    "<button type=button data-tgt=full><b>📄 ទម្រង់ពេញ</b><small>ឯកសារ Excel ដែលនាំចេញពីផ្ទាំងនេះ ឬគំរូពិន្ទុប្រចាំខែ</small></button></div>"+
    "<div class=dlgf><button type=button data-x=cancel>បិទ</button></div></form>";
}
$("msImp").onclick=function(){
  var c=cls();if(!c||!canE())return;
  var d=dlg3("dlgMsTgt"),ct=mT,cn=c.n,cmo=mM;d.innerHTML=targetHtml(c);d.onchange=null;
  d.onclick=function(e){
    if(e.target.closest("[data-x]")){d.close();return}
    var b=e.target.closest("[data-tgt]");if(!b)return;d.close();
    var cc=cls();if(!cc||!canE()||mT!==ct||cc.n!==cn||mM!==cmo){alert("ថ្នាក់ ឬខែបានប្ដូរ — សូមសាកម្ដងទៀត។");return}
    if(b.dataset.tgt==="full")pickFull(cc);else if(b.dataset.tgt==="prac")pickPractice(cc);else pickSection(cc,b.dataset.tgt);
  };
  d.showModal();
};
function pickSection(c,k){
  var f=document.createElement("input");f.type="file";f.accept=".xlsx,.xls,.csv";
  f.onchange=function(){var file=f.files[0];if(!file)return;loadXL(function(){var r=new FileReader();r.onload=function(ev){
    var wb;try{wb=XLSX.read(ev.target.result,readOpt(file.name))}catch(x){alert("មិនអាចអានឯកសារនេះបានទេ");return}
    importSection(c,k,wb,file.name);
  };r.readAsArrayBuffer(file)})};
  f.click();
}
function pickFull(c){
  var f=document.createElement("input");f.type="file";f.accept=".xlsx,.xls";
  f.onchange=function(){var file=f.files[0];if(!file)return;loadXL(function(){var r=new FileReader();r.onload=function(ev){
    var wb;try{wb=XLSX.read(ev.target.result,{type:"array"})}catch(x){alert("មិនអាចអានឯកសារនេះបានទេ");return}
    var sheets=wb.SheetNames.map(function(n){return{sn:n,rows:XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,defval:"",raw:true})}});
    if(readMeta(sheets)){var P=planStages(c,rec(c,false),sheets);if(!P.ok){alert(P.error);return}stagePreview(c,sheets,P);return}
    sheets=sheets.filter(function(s){return s.sn!==META});
    var D=detect(sheets,c,moTxt());if(!D.ok){alert(D.error);return}
    COLMAP.open({title:"📥 នាំចូលពិន្ទុប្រចាំខែ — ផ្ទៀងផ្ទាត់ជួរឈរ",wb:{SheetNames:sheets.map(function(s){return s.sn}),Sheets:wb.Sheets},fields:IMPF,preset:{sn:D.sn,hr:D.hr,map:D.map},note:"ត្រូវមានអត្តលេខ ឬឈ្មោះ និងជួរពិន្ទុយ៉ាងតិចមួយ។",onOk:function(res){
      var sh=res.sheets[0];
      if((sh.map.id==null&&sh.map.n==null)||!IMPK.some(function(k){return sh.map[k]!=null})){alert("សូមជ្រើសជួរអត្តលេខ ឬឈ្មោះ និងជួរពិន្ទុយ៉ាងតិចមួយ");return}
      var type=D.type==="tpl"&&sh.sn===D.sn?"tpl":"table";
      importPreview(c,planImport(c,rec(c,false),sh.rows,sh.hr,sh.map,type),type,sh.sn);
    }});
  };r.readAsArrayBuffer(file)})};
  f.click();
}
window.MSSEC={target:targetHtml,detect:detectSec,fields:secFields,score:cellScore,plan:planSection,apply:applySection,on:secOn,ready:secReady,body:secBody,preview:secPreview,run:importSection,readOpt:readOpt};
window.MSPR={rows:practiceRows,defaults:practiceDefaults,record:practiceRecord,sig:prSig,choose:prChoose,html:prPickHtml,preview:practicePreview,pick:pickPractice};
window.MSIO={needsChoice:needsChoice,mergePlan:mergePlan,applyMerge:applyMerge,mergeBody:mergeBody,build:buildExport,workbook:workbook,sheets:sheetsOf,meta:readMeta,planS:planStages,applyS:applyStages,writes:writes,detect:detect,plan:planImport,apply:applyImport,tests:applyTests,match:matchFull,calc:calc,maxes:maxes,setScore:setScore,setFull:setFull};

/* ---------- ⬇️ នាំចេញ Excel · 🖨️ បោះពុម្ព ---------- */
function moTxt(){var p=mM.split("-");return"ខែ"+M[+p[1]-1]+" ឆ្នាំ"+kn(p[0])}
/* XLSX workbook ពី buildExport ៖ ក្បាលក្រុមបញ្ចូលគ្នា · ID ជាអក្សរ (រក្សាសូន្យ) · កំណត់ចំណាំពិន្ទុពេញ · សន្លឹកលាក់ _RMP */
function workbook(c,stages){
  var E=buildExport(c,stages),ws=XLSX.utils.aoa_to_sheet(E.aoa);
  ws["!merges"]=E.merges;ws["!cols"]=E.aoa[2].map(function(h,i){return{wch:i===0?5:i===2?22:i===3?6:i===E.idCol?12:15}});
  E.aoa.forEach(function(row,r){if(r<3)return;var x=ws[XLSX.utils.encode_cell({r:r,c:E.idCol})];if(x){x.t="s";x.z="@"}});
  E.notes.forEach(function(n){var x=ws[XLSX.utils.encode_cell({r:n.r,c:n.c})];if(x){x.c=[{a:"RMP",t:n.t}];x.c.hidden=true}});
  var wb=XLSX.utils.book_new(),sn=c.n.replace(/[\\\/?*\[\]:]/g,"-").slice(0,30)||"scores";
  XLSX.utils.book_append_sheet(wb,ws,sn===META?"scores":sn);
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(E.meta),META);
  wb.Workbook={Sheets:[{Hidden:0},{Hidden:1}]};
  return wb;
}
function sheetsOf(wb){return wb.SheetNames.map(function(n){return{sn:n,rows:XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,defval:"",raw:true})}})}
/* ជម្រើសនាំចេញដាច់ដោយឡែក (បញ្ចូលប្រព័ន្ធសាលា) ៖ [គន្លឹះ, ដំណាក់កាល, ចំណងជើង, ជួរពិន្ទុ] · គ្រប់ជម្រើសមាន អត្តលេខ + ឈ្មោះ + _RMP */
var EXM=[["act",{act:1},"ពិន្ទុសកម្មភាព","សកម្មភាព · តេស្ត១ · តេស្ត២ · ស្រាវជ្រាវ · សៀវភៅ · សរុបសកម្មភាព"],["c",{c:1},"ពិន្ទុប្រឡង (ទម្រង់បិទ)","ប្រឡងបិទ"],["o",{o:1},"ពិន្ទុប្រឡង (ទម្រង់បើក)","ប្រឡងបើក"],["all",{act:1,c:1,o:1},"ទាំង ៣ ផ្នែក","ពិន្ទុទាំងអស់ · សរុប · និទ្ទេស"]];
var EXFN={act:"សកម្មភាព",c:"ប្រឡងបិទ",o:"ប្រឡងបើក"};
function exportName(c,stages){
  var part=STG.every(function(S){return stages[S[0]]})?"":STG.filter(function(S){return stages[S[0]]}).map(function(S){return"-"+EXFN[S[0]]+stagePct(S[0])}).join("");
  return"ពិន្ទុប្រចាំខែ-"+subjTx()+"-"+String(c.n).replace(/[\\\/:*?"<>|]/g,"-")+"-"+mM+part+".xlsx";
}
/* ---------- 🏫 ទម្រង់ App សាលា (studentGrade-*.xlsx) ----------
   សន្លឹកតែមួយ «Sheet1» · ក្បាលនៅជួរទី ១ · ៧ ជួរឈរថេរ · គ្មាន _RMP / ចំណងជើង · ពិន្ទុ = calc() (មិននាំចូលត្រឡប់ទេ)
   ⚠️ App សាលាអានតែជួរពិន្ទុទី ១ (C) ៖ ទាញផ្នែកតែមួយ (សកម្មភាព/បិទ/បើក) → ដាក់ក្នុង C ជានិច្ច · D–G ទទេ · «ទាំងអស់» → C/D/E/F/G
   ⚠️ ក្បាល D/E មានតួ U+200B ៥ តួ ដូចឯកសាររបស់ App សាលា — កុំលុប */
var SCHH=["Student ID","Name","ពិន្ទុសកម្មភាព (60%)","ពិន្ទុប្រឡង ​​​​​(ទម្រង់បិទ) (20%)","ពិន្ទុប្រឡង ​​​​​(ទម្រង់បើក) (20%)","Total","Grade"];
var SCHM=[["act",{act:1},"ពិន្ទុសកម្មភាព (60%)","សកម្មភាព60"],["c",{c:1},"ពិន្ទុប្រឡង (ទម្រង់បិទ) (20%)","ប្រឡងបិទ20"],["o",{o:1},"ពិន្ទុប្រឡង (ទម្រង់បើក) (20%)","ប្រឡងបើក20"],["all",{act:1,c:1,o:1},"ទាំងអស់ (60/20/20 + Total + Grade)","ទាំងអស់"]];
/* → aoa · ផ្នែកតែមួយ → C · ជួរដែលមិនប្រើ ឬគ្មានពិន្ទុ = null (ក្រឡាទទេ) · D/E/Total/Grade តែពេលជ្រើសទាំង ៣ · គន្លឹះទិន្នន័យជាន់ → ទុកទទេ */
function buildSchool(c,stages){
  var R=rec(c,false),F=R.f||{},sh=sharedKeys(c),all=STG.every(function(S){return stages[S[0]]});
  var colC=all?"act":STG.filter(function(S){return stages[S[0]]})[0][0];
  return[SCHH.slice()].concat(c.st.map(function(s){
    var kk=key(s),o=calc(c,sh[kk]?{}:(R.r||{})[kk]||{},F);
    function v(on,x){return on&&x!=null?r2(x):null}
    return[STID.norm(s.id),String(s.n||"").trim(),v(true,o[colC]),v(all,o.c),v(all,o.o),v(all,o.tot),all&&o.g?o.g:null];
  }));
}
function schoolWorkbook(c,stages){
  var A=buildSchool(c,stages),ws=XLSX.utils.aoa_to_sheet(A);
  ws["!cols"]=[12,24,22,30,30,9,7].map(function(w){return{wch:w}});
  A.forEach(function(row,r){if(!r)return;var x=ws[XLSX.utils.encode_cell({r:r,c:0})];if(x){x.t="s";x.z="@"}});
  var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Sheet1");
  return wb;
}
function schoolName(c,stages){
  var m=SCHM.filter(function(x){return STG.every(function(S){return!x[1][S[0]]===!stages[S[0]]})})[0];
  return"studentGrade-"+String(c.n).replace(/[\\\/:*?"<>|]/g,"-")+"-"+mM+"-"+m[3]+".xlsx";
}
function schoolHtml(c){
  var W=cfg().w,X=maxes(c),R=rec(c,false),F=R.f||{};
  var std=[["act",60],["c",20],["o",20]].every(function(x){return stagePct(x[0])===x[1]});
  var part=c.st.filter(function(s){var o=calc(c,(R.r||{})[key(s)]||{},F);return o.tot!=null&&(o.act==null||o.c==null||o.o==null)}).length;
  return"<h4 style='margin:8px 0 4px'>🏫 ទម្រង់ App សាលា (សម្រាប់បញ្ចូលប្រព័ន្ធសាលា)</h4><div class=ms-exm>"+
    SCHM.map(function(m){return"<button type=button data-sch="+m[0]+"><b>🏫 "+m[2]+"</b><small>Student ID · Name · "+(m[0]==="all"?"ពិន្ទុ · Total · Grade":"ពិន្ទុក្នុងជួរ C «"+SCHH[2]+"» (ជួរផ្សេងទុកទទេ)")+"</small></button>"}).join("")+"</div>"+
    "<p class=note>ពិន្ទុពេញតាមថ្នាក់ "+esc(c.n)+"៖ សកម្មភាព /"+fmt(X.act)+" · បិទ /"+fmt(X.c)+" · បើក /"+fmt(X.o)+" · Total /"+fmt(X.T)+"</p>"+
    (std?"":"<p class=cxwarn>⚠️ ភាគរយដែល Admin កំណត់ គឺ "+stagePct("act")+"/"+stagePct("c")+"/"+stagePct("o")+" ប៉ុន្តែក្បាលតារាងរបស់ App សាលាសរសេរ 60/20/20 ជានិច្ច — សូមពិនិត្យមុនបញ្ចូល។</p>")+
    (part?"<p class=cxwarn>⚠️ សិស្ស "+kn(part)+" នាក់ មានពិន្ទុមិនទាន់គ្រប់ ៣ ផ្នែក — Total និង Grade គិតតែពិន្ទុដែលមាន។</p>":"");
}
function exportHtml(c){
  var noId=c.st.filter(function(s){return!STID.norm(s.id)}).length,dup=STID.dupText(c);
  return"<form method=dialog class='dlgb cm-form'><h2 style='margin:0 0 6px'>⬇️ នាំចេញ Excel</h2><p style='margin:0 0 8px'>ថ្នាក់ <b>"+esc(c.n)+"</b> · "+moTxt()+" · ជ្រើសឯកសារដែលត្រូវទាញចេញ៖</p>"+schoolHtml(c)+"<h4 style='margin:12px 0 4px'>✏️ ទម្រង់ Rean Math Prime (កែ ហើយនាំចូលត្រឡប់វិញ)</h4><div class=ms-exm>"+
    EXM.map(function(m){var pct=m[0]==="all"?STG.map(function(S){return stagePct(S[0])}).join("/"):stagePct(m[0])+"%";
      return"<button type=button data-exm="+m[0]+"><b>⬇️ "+m[2]+" ("+pct+")</b><small>អត្តលេខ · ឈ្មោះសិស្ស · "+m[3]+"</small></button>"}).join("")+"</div>"+
    (noId?"<p class=cxwarn>⚠️ សិស្ស "+kn(noId)+" នាក់ មិនទាន់មានអត្តលេខ — ប្រអប់អត្តលេខនឹងទទេក្នុងឯកសារ។ សូមបញ្ចូលនៅផ្ទាំង «សិស្ស និងអវត្តមាន» មុននាំចូលប្រព័ន្ធសាលា។</p>":"")+
    (dup?"<p class=cxwarn>⚠️ មាន ID ជាន់គ្នា — សូមកែមុននាំចេញ (ទម្រង់ App សាលាត្រូវបានផ្អាក)។</p>":"")+
    "<p class=note>ឯកសារទម្រង់ Rean Math Prime កែ ហើយនាំចូលវិញបាន (ផ្គូផ្គងតាមអត្តលេខ) — កុំលុបសន្លឹកលាក់ «"+META+"»។ ជួរសរុបរួម និងនិទ្ទេស មានតែក្នុង «ទាំង ៣ ផ្នែក»។</p>"+
    "<div class=dlgf><button type=button data-x=cancel>បិទ</button></div></form>";
}
$("msXl").onclick=function(){
  var c=cls();if(!c)return;var d=dlg3("dlgMsExp"),ct=mT,cn=c.n,cmo=mM;
  d.innerHTML=exportHtml(c);d.onchange=null;
  d.onclick=function(e){
    if(e.target.closest("[data-x]")){d.close();return}
    var sb=e.target.closest("[data-sch]"),b=sb||e.target.closest("[data-exm]");if(!b)return;
    var m=(sb?SCHM:EXM).filter(function(x){return x[0]===(sb?b.dataset.sch:b.dataset.exm)})[0];if(!m)return;
    loadXL(function(){
      var cc=cls();if(!cc||mT!==ct||cc.n!==cn||mM!==cmo){d.close();alert("ថ្នាក់ ឬខែបានប្ដូរ — សូមសាកម្ដងទៀត។");return}
      if(sb&&STID.dups(cc).length){alert("មាន ID ជាន់គ្នា — សូមកែមុននាំចេញទម្រង់ App សាលា៖\n"+STID.dupText(cc));return}
      var fn=(sb?schoolName:exportName)(cc,m[1]);XLSX.writeFile((sb?schoolWorkbook:workbook)(cc,m[1]),fn);notify("បានទាញចេញ៖ "+fn);   /* ប្រអប់នៅបើក → ទាញឯកសារបន្តបាន */
    });
  };
  d.showModal();
};
/* 🖨️ ឯកសារបោះពុម្ព / PDF ៖ A4 បញ្ឈរ · មិនបង្ហាញ «ពិន្ទុដើមដែលបញ្ចូល» (មានតែលើអេក្រង់កែពិន្ទុ) · ការគណនាដដែល (calc) */
var PRW=[5,11,19.5,4.5,7,7,7,7,7.5,6.5,6.5,6.5,5];   /* ទទឹងជួរឈរ (%) · ផលបូក ១០០ */
function printTable(c){
  var R=rec(c,false),F=R.f||{},X=maxes(c),act=stagePct("act");
  var max=function(v){return"<small>/"+fmt(v)+"</small>"},th2=function(h,v){return"<th rowspan=2>"+h+"<br>"+max(v)+"</th>"};
  return"<table class='ct mspt'><colgroup>"+PRW.map(function(w){return"<col style='width:"+w+"%'>"}).join("")+"</colgroup><thead>"+
    "<tr><th rowspan=2>ល.រ</th><th rowspan=2>អត្តលេខ</th><th rowspan=2>ឈ្មោះសិស្ស</th><th rowspan=2>ភេទ</th><th colspan=5>ពិន្ទុសកម្មភាព "+act+"%</th>"+
    th2("ប្រឡង<br>បិទ "+stagePct("c")+"%",X.c)+th2("ប្រឡង<br>បើក "+stagePct("o")+"%",X.o)+th2("សរុប",X.T)+"<th rowspan=2>និទ្ទេស</th></tr>"+
    "<tr>"+[["សកម្ម<br>ភាព",X.a],["តេស្ត",X.t],["ស្រាវ<br>ជ្រាវ",X.h],["សៀវភៅ",X.b],["សរុប",X.act]].map(function(x){return"<th>"+x[0]+"<br>"+max(x[1])+"</th>"}).join("")+"</tr></thead>"+
    c.st.map(function(s,i){var o=calc(c,(R.r||{})[key(s)]||{},F),v=function(k){return"<td>"+fmt(o[k])+"</td>"};
      return"<tbody><tr><td>"+(i+1)+"</td><td class=mid>"+esc(s.id||"")+"</td><td class=mn>"+esc(s.n)+"</td><td>"+esc((s.g||"").slice(0,1))+"</td>"+v("a")+v("t")+v("h")+v("b")+"<td><b>"+fmt(o.act)+"</b></td>"+v("c")+v("o")+"<td><b>"+fmt(o.tot)+"</b></td><td><b>"+esc(o.g)+"</b></td></tr></tbody>"}).join("")+"</table>";
}
function printHtml(c){
  var I=inf();
  return"<div class='pg msp'><div class=hd><div class=moul>ព្រះរាជាណាចក្រកម្ពុជា</div><div class=moul style='font-size:11pt'>ជាតិ សាសនា ព្រះមហាក្សត្រ</div></div>"+
   "<div class=hl><div style='display:flex;align-items:center;gap:10px'><img src='"+LOGOBT()+"' class=logo style='border-radius:50%' alt=''><div><b>"+esc(I.school)+"</b><br>កម្មវិធីសាលារៀនជំនាន់ថ្មី</div></div><div style='text-align:right'>ឆ្នាំសិក្សា៖ <b>"+esc(I.year)+"</b></div></div>"+
   "<h2 class=moul style='text-align:center;font-size:13pt;margin:4px 0 2px'>តារាងពិន្ទុប្រចាំខែ</h2><p style='text-align:center;margin:0 0 6px'>ថ្នាក់ <b>"+esc(c.n)+"</b> · មុខវិជ្ជា <b>"+esc(subjTx())+"</b> · "+moTxt()+" · គ្រូ៖ <b>"+esc(tn(mT))+"</b></p>"+
   printTable(c)+wpFoot(mT,tn(mT),"គ្រូបង្រៀន",true)+"</div>";
}
$("msPr").onclick=function(){
  var c=cls();if(!c)return;var h=printHtml(c);
  window.SCHX.fontsOk().then(function(){doPrint(h)});
};
/* ⌘P / Ctrl+P ពេលផ្ទាំង p18 កំពុងបើក → បោះពុម្ពឯកសារដដែល (មិនមែនតារាងកែពិន្ទុ) · prtClean (script.js) សម្អាតក្រោយ */
function autoPrint(){
  var B=document.body;if(B.classList.contains("pm")||B.classList.contains("lpp")||$("p18").hidden)return;
  var c=cls();if(!c)return;$("prt").innerHTML=khSeg(printHtml(c));B.classList.add("pm");
}
if(window.addEventListener)window.addEventListener("beforeprint",autoPrint);
window.MSCFG=cfg;
window.MSPRINT={html:printHtml,screen:msHtml,auto:autoPrint,widths:PRW};
window.MSEXP={modes:EXM,name:exportName,html:exportHtml};
window.MSSCH={head:SCHH,modes:SCHM,build:buildSchool,workbook:schoolWorkbook,name:schoolName};
})();
