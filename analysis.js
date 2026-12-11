/* ========================================================================
   លទ្ធផលសិក្សា › 🔍 វិភាគការសិក្សា និងបំប៉នសិស្ស (p24) · គណនាក្នុងឧបករណ៍ទាំងអស់ (គ្មាន AI ខាងក្រៅ)
   - កម្រិតសិស្ស = ពិន្ទុសរុបប្រចាំខែ ÷ អតិបរមា (MSIO.calc ពី monthly.js · មិនប្ដូររូបមន្ត)
       < ៥០% ត្រូវបំប៉នបន្ទាន់ · ៥០–៧៩% ត្រូវពង្រឹងបន្ថែម · ≥ ៨០% ល្អ · ខ្វះផ្នែកណាមួយ (ហើយមិនទាន់ ≥ ៨០%) = មិនទាន់ពេញលេញ
   - តេស្តទី១ · ទី២ · ប្រឡងបិទ (t1/t2/c) វិភាគស្វ័យប្រវត្តិតាមសំណួរ (QUIZ.detail ក្នុង quiz.js) → មេរៀន/ចំណុចខ្សោយ · មិនរក្សាទុកអ្វីថ្មី
       ត្រូវ < ៥០% = ធ្លាក់ · ៥០–៧៩% = ត្រូវរំលឹក · មិនឆ្លើយ = ខុស · &p= (ptmap.js) បើកលំហាត់តែចំណុចនោះ
   - ពិន្ទុតាមរ៉ូម៉ាំង (តែប្រឡងបើកលើក្រដាស) = Firestore exsc/{ID វិញ្ញាសា} = {o, cls, mo, fmt, pg, t, secs:[{ls,pts,nm}], r:{គន្លឹះសិស្ស:{n,s:[ពិន្ទុ|null]}}, rv, u}
   - អាន exams/ តែប៉ុណ្ណោះ (មិនសរសេរ) · ពិន្ទុ «ប្រឡងបើក» ប្រចាំខែ (o) ប្ដូរតែពេលគ្រូចុច «Sync to o» ហើយបញ្ជាក់
   តេស្ត៖ tests/analysis.js
   ======================================================================== */
(function(){
"use strict";

/* ===================== តក្កវិជ្ជាសុទ្ធ (មិនប៉ះ DOM) ===================== */
var FAIL=.5,GOOD=.8,CORE=.15;   /* CORE = ផ្នែកដែលមានទម្ងន់ ≥ ១៥% នៃវិញ្ញាសាបាក់ឌុប/ឌីប្លូម */
var RN=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];
function rn(i){return RN[i]||String(i+1)}
function num(v){return v===""||v==null||isNaN(+v)?null:+v}
function r2(x){return Math.round(x*100)/100}
/* o = លទ្ធផល MSIO.calc · W = ភាគរយផ្នែក · ពេញលេញ = គ្រប់ផ្នែកដែលមានភាគរយ > ០ មានពិន្ទុ */
function complete(o,W){
  return ["a","t","h","b","c","o"].every(function(k){return(W&&!(W[k]>0))||o[k]!=null});
}
/* → "fail" | "avg" | "good" | "inc" · បើពិន្ទុដល់ ៨០% ហើយ ផ្នែកដែលខ្វះមិនអាចទម្លាក់បាន → "good" */
function band(o,T,W){
  if(!o||o.tot==null||!(T>0))return"inc";
  var p=o.tot/T;
  if(p>=GOOD-1e-9)return"good";
  if(!complete(o,W))return"inc";
  return p<FAIL-1e-9?"fail":"avg";
}
/* ពិន្ទុផ្នែក → "fail" | "review" | "ok" | null (មិនទាន់បញ្ចូល) */
function secState(v,pts){
  var s=num(v);if(s==null||!(pts>0))return null;
  var p=s/pts;return p<FAIL-1e-9?"fail":p<GOOD-1e-9?"review":"ok";
}
function totalOf(secs){return(secs||[]).reduce(function(t,s){return t+(+s.pts||0)},0)}
function isCore(fmt,pts,total){return(fmt==="bac"||fmt==="dip")&&total>0&&pts/total>=CORE-1e-9}
function coreLabel(fmt){return fmt==="bac"?"🔥 មេរៀនគោលបាក់ឌុប":fmt==="dip"?"🔥 មេរៀនគោលឌីប្លូម":""}
function fmtKey(f){return f||"std"}
function examMonth(E){var m=String(E&&(E.mo||E.date)||"").slice(0,7);return/^\d{4}-\d{2}$/.test(m)?m:""}
/* គន្លឹះសិស្ស៖ គន្លឹះបច្ចុប្បន្ន → គន្លឹះចាស់ (s.pk ក្រោយកែ ID/ឈ្មោះ) ដែលគ្មានសិស្សផ្សេងកំពុងប្រើ */
function keyOf(s){return window.STID.key(s)}
function entryOf(c,s,r){
  r=r||{};var k=keyOf(s);if(r[k])return r[k];
  var held={};c.st.forEach(function(x){held[keyOf(x)]=1});
  var old=(s.pk||[]).filter(function(p){return!held[p]&&r[p]})[0];
  return old?r[old]:null;
}
function sharedKeys(c){var n={},o={};c.st.forEach(function(s){var k=keyOf(s);n[k]=(n[k]||0)+1});Object.keys(n).forEach(function(k){if(n[k]>1)o[k]=1});return o}
/* កម្រិតថ្នាក់ពីឈ្មោះថ្នាក់ · លេខខ្មែរ ឬលេខអារ៉ាប់ («៧ NGSB» · «7NGSB» · «ថ្នាក់ទី៧ C») → 7–12 · ផ្សេងៗ = 0 */
function gradeOf(name){
  var g=window.STID.grade(name);
  return g>=7&&g<=12?g:0;
}
function classesOfGrade(list,g){return(list||[]).filter(function(c){return gradeOf(c.n)===g})}
/* ថ្នាក់តែមួយ៖ រក្សាថ្នាក់ដែលកំពុងជ្រើស បើនៅក្នុងកម្រិតនេះ · បើមិនដូច្នោះ យកថ្នាក់ទី១ · គ្មានថ្នាក់ = null */
function pickClass(list,g,name){
  var L=classesOfGrade(list,g);
  return L.filter(function(c){return c.n===name})[0]||L[0]||null;
}
/* ឯកសារ exsc ដែលត្រូវនឹងតម្រង */
function pickDocs(docs,mo,fmt,classNames){
  return(docs||[]).filter(function(d){return d.mo===mo&&(fmt==="all"||fmtKey(d.fmt)===fmt)&&classNames.indexOf(d.cls)>=0});
}
/* ផ្នែកខ្សោយរបស់សិស្សម្នាក់ក្នុងវិញ្ញាសាមួយ → [{i,rn,ls,pts,v,state,core}] (ខ្សោយមុន · ទម្ងន់ធំមុន) */
function weakOf(d,e){
  var T=totalOf(d.secs),out=[];
  (d.secs||[]).forEach(function(z,i){
    var v=e&&e.s?e.s[i]:null,st=secState(v,+z.pts);
    if(st!=="fail"&&st!=="review")return;
    out.push({i:i,rn:rn(i),ls:z.ls,nm:z.nm||"",pts:+z.pts,v:+v,state:st,core:st==="fail"&&isCore(d.fmt,+z.pts,T)});
  });
  return out.sort(function(a,b){return(a.state===b.state?0:a.state==="fail"?-1:1)||(b.core-a.core)||(a.v/a.pts-b.v/b.pts)||(a.i-b.i)});
}
/* មេរៀនដែលសិស្សធ្លាក់ច្រើនជាងគេ (អត្រាធ្លាក់ · ស្មើគ្នា → ចំនួនអ្នកធ្លាក់ច្រើនជាង) · list = [{doc, entries:[…]}] */
function weakest(list){
  var m={};
  list.forEach(function(x){
    var d=x.doc;
    (d.secs||[]).forEach(function(z,i){
      var k=d.pg+"|"+z.ls;
      x.entries.forEach(function(e){
        var st=secState(e&&e.s?e.s[i]:null,+z.pts);if(!st)return;
        var a=m[k]||(m[k]={pg:d.pg,ls:z.ls,nm:z.nm||"",rns:[],n:0,fail:0});
        a.n++;if(st==="fail"){a.fail++;if(a.rns.indexOf(rn(i))<0)a.rns.push(rn(i))}
      });
    });
  });
  var L=Object.keys(m).map(function(k){var a=m[k];a.rate=a.fail/a.n;return a}).filter(function(a){return a.fail>0});
  L.sort(function(a,b){return(b.rate-a.rate)||(b.fail-a.fail)||(a.ls-b.ls)});
  return L[0]||null;
}
/* របាយការណ៍ពេញ · classes = ថ្នាក់ដែលជ្រើស (ផ្ទាំងបញ្ជូនតែមួយថ្នាក់) · calcOf(c,s) → {o,T,W} */
function report(classes,docs,mo,fmt,calcOf){
  var used=pickDocs(docs,mo,fmt,classes.map(function(c){return c.n}));
  var out={n:{fail:0,avg:0,good:0,inc:0},need:[],inc:[],exams:used,weakest:null},W=[];
  used.forEach(function(d){W.push({doc:d,entries:[]})});
  classes.forEach(function(c){
    c.st.forEach(function(s,si){
      var x=calcOf(c,s),b=band(x.o,x.T,x.W);
      var row={cls:c.n,si:si,key:keyOf(s),name:s.n,band:b,tot:x.o.tot,T:x.T,pct:x.o.tot==null?null:x.o.tot/x.T,exams:[]};
      used.forEach(function(d,j){
        if(d.cls!==c.n)return;
        var e=entryOf(c,s,d.r);if(!e)return;
        W[j].entries.push(e);
        if(e.s&&e.s.some(function(v){return num(v)!=null}))row.exams.push({doc:d,entry:e,weak:weakOf(d,e)});
      });
      out.n[b]++;
      if(b==="fail"||b==="avg")out.need.push(row);else if(b==="inc")out.inc.push(row);
    });
  });
  out.need.sort(function(a,b){return(a.band===b.band?0:a.band==="fail"?-1:1)||(a.pct-b.pct)||a.cls.localeCompare(b.cls)||(a.si-b.si)});
  out.weakest=weakest(W);
  return out;
}
/* តំណទៅម៉ាស៊ីនបង្កើតលំហាត់ចៃដន្យ · ធ្លាក់ → កម្រិត ១ (គន្លឹះ 1) · ត្រូវពង្រឹង → កម្រិត ២ (គន្លឹះ 5)
   pt = ចំណុចរង · ភ្ជាប់ &p= តែពេល ptmap.js មានទម្រង់លំហាត់សម្រាប់ចំណុចនោះ (បើគ្មាន → ទាំងមេរៀន) */
function hasPt(pg,ls,pt){return!!(pt&&window.PTMAP&&PTMAP.get(pg,ls,pt))}
function practiceUrl(pg,ls,state,pt){return"practice.html#g="+(+pg||0)+"&l="+(+ls||0)+"&v="+(state==="fail"?1:5)+(hasPt(pg,ls,pt)?"&p="+(+pt):"")}

/* ===================== 📝 វិភាគពីតេស្ត t1 · t2 · c ===================== */
/* តេស្តចាស់ដែលពិន្ទុប្រចាំខែនៅតែយោង (តេស្តថ្មីជំនួស តែសិស្សខ្លះមិនបានធ្វើម្ដងទៀត) → [{id,kind}] */
function testRefs(c,mo){
  var R=(c&&c.ms&&c.ms[mo]&&c.ms[mo].r)||{},seen={},out=[];
  Object.keys(R).sort().forEach(function(k){["t1","t2"].forEach(function(f){
    var id=String(R[k][f+"i"]||"").split("/")[0];if(id&&!seen[id]){seen[id]=1;out.push({id:id,kind:f})}})});
  return out;
}
/* → តាមលំដាប់សិស្ស [{kind,test,bits}] · match = MSIO.match (ផ្គូផ្គងដូចពិន្ទុប្រចាំខែ) */
function studentTests(c,mo,tests,match){
  var byId={},cur={},sh=sharedKeys(c),R=(c.ms&&c.ms[mo]&&c.ms[mo].r)||{};
  tests.forEach(function(t){byId[t.id]=t;if(t.cur)cur[t.kind]={t:t,from:match(c,t.x).from}});
  return c.st.map(function(s,i){
    var out=[];
    ["t1","t2","c"].forEach(function(k){
      var C=cur[k],sid=C?C.from[i]:null;
      if(sid!=null&&C.t.ans[sid]!=null){out.push({kind:k,test:C.t,bits:C.t.ans[sid]});return}
      if(k==="c"||sh[keyOf(s)])return;
      var e=entryOf(c,s,R),p=e&&e[k+"i"]?String(e[k+"i"]).split("/"):null,t=p&&byId[p[0]];
      if(t&&t.ans[p[1]]!=null)out.push({kind:k,test:t,bits:t.ans[p[1]]});
    });
    return out;
  });
}
/* រាប់ ត្រូវ/សរុប តាម ថ្នាក់|មេរៀន|ចំណុច · លំហាត់ដែលមិនដឹងមេរៀន មិនរាប់ */
function tally(list){
  var m={};
  list.forEach(function(a){a.test.qs.forEach(function(q,j){
    if(!q.ls)return;
    var k=a.test.g+"|"+q.ls+"|"+q.pt,x=m[k]||(m[k]={g:a.test.g,ls:q.ls,pt:q.pt,right:0,total:0});
    x.total++;if(a.bits.charAt(j)==="1")x.right++;
  })});
  return Object.keys(m).map(function(k){return m[k]});
}
function byLesson(T){
  var m={};
  T.forEach(function(t){var k=t.g+"|"+t.ls,x=m[k]||(m[k]={g:t.g,ls:t.ls,pt:0,right:0,total:0});x.right+=t.right;x.total+=t.total});
  return Object.keys(m).map(function(k){return m[k]});
}
function weakFirst(a,b){return(a.right/a.total-b.right/b.total)||((b.total-b.right)-(a.total-a.right))||(a.ls-b.ls)||(a.pt-b.pt)}
/* ចំណុចក្រោម ៨០% (ខ្សោយបំផុតមុន) */
function weakTopics(T){
  return T.map(function(t){return{g:t.g,ls:t.ls,pt:t.pt,right:t.right,total:t.total,state:secState(t.right,t.total)}})
    .filter(function(t){return t.state==="fail"||t.state==="review"}).sort(weakFirst);
}
function worst(T){return T.filter(function(t){return t.right<t.total}).sort(weakFirst)[0]||null}
function diagnose(c,mo,tests,match){
  var per=studentTests(c,mo,tests,match),all=[],took=0,used={},seen={},noPt=0,noLs=0;
  per.forEach(function(a){if(a.length)took++;a.forEach(function(z){all.push(z);used[z.test.id]=z.test})});
  Object.keys(used).forEach(function(id){used[id].qs.forEach(function(q){if(seen[q.id])return;seen[q.id]=1;if(!q.ls)noLs++;else if(!q.pt)noPt++})});
  var T=tally(all);
  return{
    per:per.map(function(a){return{
      tests:a.map(function(z){return{kind:z.kind,title:z.test.title,right:z.bits.split("1").length-1,total:z.test.qs.length}}),
      weak:weakTopics(tally(a))}}),
    used:tests.filter(function(t){return used[t.id]}),took:took,noPt:noPt,noLs:noLs,
    topic:worst(T.filter(function(t){return t.pt>0})),lesson:worst(byLesson(T))
  };
}
/* ផែនការបញ្ជូនពិន្ទុទៅជួរ «ប្រឡងបើក» ៖ តែសិស្សដែលមានពិន្ទុគ្រប់ផ្នែក · បំប្លែងសមាមាត្រទៅអតិបរមាជួរបើករបស់ថ្នាក់ */
function syncPlan(c,d,max,scale){
  var T=totalOf(d.secs),sh=sharedKeys(c),R=(c.ms&&c.ms[d.mo]&&c.ms[d.mo].r)||{},out={items:[],partial:[],shared:[],max:max,total:T};
  c.st.forEach(function(s){
    var e=entryOf(c,s,d.r);if(!e||!e.s)return;
    var vs=(d.secs||[]).map(function(z,i){return num(e.s[i])});
    if(!vs.some(function(v){return v!=null}))return;
    if(vs.some(function(v){return v==null})){out.partial.push(s.n);return}
    var k=keyOf(s);if(sh[k]){out.shared.push(s.n);return}
    var got=r2(vs.reduce(function(a,b){return a+b},0)),v=scale(got,T,max);if(v==null)return;
    var cur=R[k]?num(R[k].o):null;
    out.items.push({key:k,name:s.n,got:got,v:v,cur:cur,kind:cur==null?"new":Math.abs(cur-v)<1e-9?"same":"change"});
  });
  return out;
}
/* សរសេរតែ o ប៉ុណ្ណោះ → ចំនួនដែលបានប្ដូរ */
function applySync(c,mo,P){
  var todo=P.items.filter(function(x){return x.kind!=="same"});if(!todo.length)return 0;
  c.ms=c.ms||{};var R=c.ms[mo]||(c.ms[mo]={f:{},r:{}});R.r=R.r||{};
  todo.forEach(function(x){(R.r[x.key]||(R.r[x.key]={})).o=x.v});
  return todo.length;
}
/* ពិន្ទុវាយក្នុងប្រអប់ → {ok, v} · "" = លុប */
function readScore(raw,pts){
  var t=String(raw==null?"":raw).trim().replace(/[០-៩]/g,function(d){return"០១២៣៤៥៦៧៨៩".indexOf(d)}).replace(",",".");
  if(t==="")return{ok:true,v:null};
  if(!/^\d+(\.\d+)?$|^\.\d+$/.test(t)||+t>pts+1e-9)return{ok:false,v:null};
  return{ok:true,v:r2(+t)};
}
/* រចនាសម្ព័ន្ធវិញ្ញាសាបច្ចុប្បន្នធៀបនឹងពិន្ទុដែលបានរក្សាទុក → ពិន្ទុរក្សាបានតែផ្នែកដែលមេរៀន និងពិន្ទុពេញដូចដើម */
function reconcile(saved,secs){
  var old=saved.secs||[],same=old.length===secs.length&&secs.every(function(z,i){return+old[i].ls===+z.ls&&+old[i].pts===+z.pts});
  var r={},lost=0;
  Object.keys(saved.r||{}).forEach(function(k){
    var e=saved.r[k];
    r[k]={n:e.n||"",s:secs.map(function(z,i){var v=e.s?num(e.s[i]):null;if(v==null)return null;return old[i]&&+old[i].ls===+z.ls&&+old[i].pts===+z.pts?v:null})};
    (e.s||[]).forEach(function(v,i){if(num(v)!=null&&(!r[k].s||r[k].s[i]==null))lost++});
  });
  return{same:same,r:r,lost:lost};
}
window.ANX={testRefs:testRefs,studentTests:studentTests,tally:tally,weakTopics:weakTopics,diagnose:diagnose,gradeOf:gradeOf,classesOfGrade:classesOfGrade,pickClass:pickClass,complete:complete,band:band,secState:secState,isCore:isCore,coreLabel:coreLabel,examMonth:examMonth,entryOf:entryOf,pickDocs:pickDocs,weakOf:weakOf,weakest:weakest,report:report,practiceUrl:practiceUrl,syncPlan:syncPlan,applySync:applySync,readScore:readScore,reconcile:reconcile,totalOf:totalOf,rn:rn};

if(typeof document==="undefined"||!document.getElementById("anBody"))return;

/* ===================== ផ្ទាំង ===================== */
var FMTS=[["all","ទាំងអស់"],["std","ប្រឡងធម្មតា"],["dip","ទម្រង់ឌីប្លូម"],["bac","ទម្រង់បាក់ឌុប"],["cam","ទម្រង់ Cambridge"]];
var BAND={fail:"ត្រូវបំប៉នបន្ទាន់",avg:"ត្រូវពង្រឹងបន្ថែម",good:"លទ្ធផលល្អ",inc:"មិនទាន់ពេញលេញ"};
var S={tid:"",mo:(function(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)})(),g:0,cls:"",fmt:"all",view:"an",
  data:{},busy:{},tq:{},ex:"",drafts:{},opening:"",saving:false,focus:null,incOpen:null};
var TK={t1:"តេស្តទី១",t2:"តេស្តទី២",c:"ប្រឡងបិទ"},TQ_TTL=300000;
function $(i){return document.getElementById(i)}
function box(){return $("anBody")}
function r2s(x){return x==null?"—":String(r2(x))}
function pctTx(p){return p==null?"—":kn(Math.floor(p*100+1e-6))+"%"}
function canEdit(tid){return!!(who&&(isAdm()||who.id===tid))}
function fmtName(f){var k=fmtKey(f);return(FMTS.filter(function(x){return x[0]===k})[0]||["",k])[1]}
function grOf(c){return gradeOf(c.n)}
function classesAll(){return(rs.c&&rs.c[S.tid])||[]}
/* ថ្នាក់ដែលជ្រើស (០ ឬ ១) · មិនដែលបញ្ចូលសិស្សពីថ្នាក់ផ្សេងគ្នារួមគ្នា */
function classes(){var c=pickClass(classesAll(),S.g,S.cls);return c?[c]:[]}
function noClass(){return"<p class=note>គ្រូនេះមិនមានថ្នាក់ទី"+kn(S.g)+"ទេ។ សូមជ្រើសកម្រិតថ្នាក់ផ្សេង។</p>"}
function lsName(pg,ls,saved){
  var G=window.PRACT&&PRACT.GR&&PRACT.GR[pg],t="";
  if(G)(G.les||[]).forEach(function(c){c[1].forEach(function(x){if(+x[0]===+ls)t=x[1]})});
  if(!t){var C=window.CUR&&CUR[pg];if(C&&C.LS&&C.LS[ls])t=C.LS[ls][0]}
  return t||saved||("មេរៀន "+kn(ls));
}
function calcOf(c,s){
  var R=(c.ms&&c.ms[S.mo])||{f:{},r:{}},e=entryOf(c,s,R.r)||{};
  return{o:MSIO.calc(c,e,R.f||{}),T:MSIO.maxes(c).T,W:weights(c)};
}
/* ភាគរយផ្នែកពីអតិបរមា (អតិបរមា 0 = Admin បិទផ្នែកនោះ) */
function weights(c){var X=MSIO.maxes(c);return{a:X.a,t:X.t,h:X.h,b:X.b,c:X.c,o:X.o}}

/* ---------- អានពី Cloud (អានតែប៉ុណ្ណោះ) ---------- */
function load(force){
  var tid=S.tid,D=S.data[tid];
  if(!tid||S.busy[tid]||(!force&&D&&Date.now()-D.at<60000))return;
  var F=window.FB;if(!F||!window.db){if(window.FBREADY)window.FBREADY.then(function(){if(window.FB)render()});return}
  S.busy[tid]=1;
  var qs=F.getDocs(F.query(F.collection(window.db,"exsc"),F.where("o","==",tid))).then(function(sn){var a=[];sn.forEach(function(d){a.push(Object.assign({id:d.id},d.data()))});return{a:a,err:""}},
    function(e){console.warn("exsc:",e&&e.code);return{a:null,err:e&&e.code==="permission-denied"?"មិនទាន់អាចអាន/រក្សាទុកពិន្ទុតាមរ៉ូម៉ាំងបានទេ · សូម Admin Publish firestore.rules កំណែថ្មី (មាន exsc)":"មិនអាចទាញពិន្ទុតាមរ៉ូម៉ាំងពី Cloud បានទេ · សូមពិនិត្យអ៊ីនធឺណិត"}});
  var qe=F.getDocs(F.query(F.collection(window.db,"exams"),F.where("o","==",tid),F.where("k","==","s"))).then(function(sn){var a=[];sn.forEach(function(d){a.push(Object.assign({id:d.id},d.data()))});return{a:a,err:""}},
    function(e){console.warn("exams:",e&&e.code);return{a:null,err:e&&e.code==="permission-denied"?"គ្មានសិទ្ធិអានវិញ្ញាសារបស់គ្រូនេះ":"មិនអាចទាញបញ្ជីវិញ្ញាសាបានទេ"}});
  Promise.all([qs,qe]).then(function(r){
    delete S.busy[tid];
    var old=S.data[tid]||{sc:[],ex:[]};
    S.data[tid]={at:Date.now(),sc:r[0].a||old.sc,ex:r[1].a||old.ex,err:r[0].err||r[1].err};
    if(!$("p24").hidden)render();
  });
}

/* តេស្ត t1/t2/c នៃថ្នាក់ និងខែដែលជ្រើស (អានតែប៉ុណ្ណោះ · ចងចាំ ៥ នាទី) */
function tqKey(){return S.tid+"|"+S.cls+"|"+S.mo}
function loadTests(){
  var c=classes()[0];if(S.view!=="an"||!c||!window.QUIZ||!QUIZ.detail||!window.FB||!window.db)return;
  var k=tqKey(),Q=S.tq[k];
  if(Q&&(Q.busy||Date.now()-Q.at<TQ_TTL))return;
  var mine=S.tq[k]={busy:1,at:Date.now(),data:Q&&Q.data,err:""};
  function done(v){if(S.tq[k]!==mine)return;S.tq[k]=v;if(!$("p24").hidden)render()}
  QUIZ.detail(S.tid,c.n,S.mo,testRefs(c,S.mo)).then(function(d){
    done({at:d.failed||d.bankFailed?Date.now()-TQ_TTL+30000:Date.now(),data:d,
      err:d.failed?"អានលទ្ធផលតេស្ត "+kn(d.failed)+" មិនបាន · ចុច «🔄 ទាញទិន្នន័យថ្មី»":d.bankFailed?"មិនអាចអានធនាគារលំហាត់បានទេ · មេរៀន/ចំណុចខ្លះអាចខ្វះ":""});
  },function(e){
    console.warn("analysis tests:",e&&e.code||e);
    done({at:Date.now()-TQ_TTL+30000,data:Q&&Q.data,err:e&&e.code==="permission-denied"?"គ្មានសិទ្ធិអានតេស្តរបស់គ្រូនេះ":"មិនអាចទាញលទ្ធផលតេស្តបានទេ · សូមពិនិត្យអ៊ីនធឺណិត"});
  });
}

/* ---------- តម្រង ---------- */
function filters(){
  if(!who)return;
  if(!isAdm())S.tid=who.id;
  else if(!S.tid||!data.some(function(t){return t.id===S.tid}))S.tid=data.some(function(t){return t.id===who.id})?who.id:(data[0]&&data[0].id)||"";
  var have=classesAll().map(grOf);
  if(!S.g)S.g=[7,8,9,10,11,12].filter(function(g){return have.indexOf(g)>=0})[0]||12;
  var T=$("anT"),h=(isAdm()?data:data.filter(function(t){return t.id===who.id})).map(function(t){return"<option value='"+esc(t.id)+"'"+(t.id===S.tid?" selected":"")+">"+esc(t.name)+"</option>"}).join("");
  if(T._h!==h){T._h=h;T.innerHTML=h}
  T.value=S.tid;$("anTw").hidden=!isAdm();
  var G=$("anG"),gh=[7,8,9,10,11,12].map(function(g){return"<option value="+g+">ថ្នាក់ទី"+kn(g)+"</option>"}).join("");
  if(G._h!==gh){G._h=gh;G.innerHTML=gh}
  G.value=String(S.g);
  var L=classesOfGrade(classesAll(),S.g),cur=pickClass(L,S.g,S.cls),C=$("anC");
  S.cls=cur?cur.n:"";
  var ch=L.length?L.map(function(c){return"<option value='"+esc(c.n)+"'>"+esc(c.n)+"</option>"}).join(""):"<option value=''>មិនមានថ្នាក់ក្នុងកម្រិតនេះ</option>";
  if(C._h!==ch){C._h=ch;C.innerHTML=ch}
  C.value=S.cls;C.disabled=!L.length;
  var Fm=$("anF"),fh=FMTS.map(function(x){return"<option value="+x[0]+">"+x[1]+"</option>"}).join("");
  if(Fm._h!==fh){Fm._h=fh;Fm.innerHTML=fh}
  Fm.value=S.fmt;
  if($("anM").value!==S.mo)$("anM").value=S.mo;
  [].forEach.call(document.querySelectorAll("#anV button"),function(b){b.setAttribute("aria-selected",String(b.dataset.anv===S.view))});
}

/* ---------- ផ្ទាំងវិភាគ ---------- */
function kpi(cls,title,val,sub){return"<div class='an-kpi "+cls+"'><span>"+title+"</span><b>"+val+"</b><small>"+sub+"</small></div>"}
/* ប៊ូតុងប្រាប់ច្បាស់ថាបើកតែចំណុចនោះ ឬទាំងមេរៀន */
function goBtn(pg,ls,state,pt){
  var one=hasPt(pg,ls,pt);
  return"<a class='an-go"+(one?" one":"")+"' href='"+esc(practiceUrl(pg,ls,state,pt))+"' target=_blank rel=noopener>បង្កើតលំហាត់បំប៉ន<small>"+(one?"🎯 តែចំណុចនេះ":"📘 បើកទាំងមេរៀន")+"</small></a>";
}
function ptLabel(g,ls,pt){
  if(!pt)return"មិនទាន់កំណត់ចំណុច";
  return(window.QUIZ&&QUIZ.ptName&&QUIZ.ptName(g,ls,pt))||("ចំណុចទី"+kn(pt));
}
function topicLi(w){
  return"<li class='an-w "+w.state+"'><span><b>"+esc(lsName(w.g,w.ls,""))+"</b><span class=an-pt>"+esc(ptLabel(w.g,w.ls,w.pt))+"</span> <small>(ត្រូវ "+kn(w.right)+"/"+kn(w.total)+" · "+(w.state==="fail"?"ធ្លាក់":"ត្រូវរំលឹក")+")</small></span>"+goBtn(w.g,w.ls,w.state,w.pt)+"</li>";
}
var SHOW=4;
function testHtml(d,loading){
  if(!d||!d.tests.length)return"<small class=note style='margin:0'>"+(loading?"⏳ កំពុងទាញលទ្ធផលតេស្ត…":"គ្មានលទ្ធផលតេស្ត (ទី១ · ទី២ · ប្រឡងបិទ) ក្នុងខែនេះ")+"</small>";
  var h="<div class=an-rns>"+d.tests.map(function(t){var st=secState(t.right,t.total);return"<span class='an-rn "+(st||"none")+"' title='"+esc(t.title)+"'>"+TK[t.kind]+" "+kn(t.right)+"/"+kn(t.total)+"</span>"}).join("")+"</div>";
  if(!d.weak.length)return h+"<small class=note style='margin:0'>គ្មានចំណុចណាក្រោម ៨០% ក្នុងតេស្តទាំងនេះ</small>";
  h+="<ul class=an-wl>"+d.weak.slice(0,SHOW).map(topicLi).join("")+"</ul>";
  if(d.weak.length>SHOW)h+="<details class=an-more><summary>ចំណុចខ្សោយផ្សេងទៀត ("+kn(d.weak.length-SHOW)+")</summary><ul class=an-wl>"+d.weak.slice(SHOW).map(topicLi).join("")+"</ul></details>";
  return h;
}
function weakHtml(x){
  var d=x.doc,head="<div class=an-ex><b>"+esc(d.t||"វិញ្ញាសា")+"</b> <span class=an-tag>"+esc(fmtName(d.fmt))+"</span></div>";
  var all="<div class=an-rns>"+(d.secs||[]).map(function(z,i){var v=x.entry.s?x.entry.s[i]:null,st=secState(v,+z.pts);
    return"<span class='an-rn "+(st||"none")+"' title='"+esc(lsName(d.pg,z.ls,z.nm))+"'>"+rn(i)+" "+(st?r2s(+v):"—")+"/"+r2s(+z.pts)+"</span>"}).join("")+"</div>";
  if(!x.weak.length)return head+all+"<small class=note style='margin:0'>គ្មានផ្នែកក្រោម ៨០% ក្នុងពិន្ទុដែលបានបញ្ចូល</small>";
  var items=x.weak.map(function(w){
    return"<li class='an-w "+w.state+"'><span><b>រ៉ូម៉ាំង "+w.rn+"</b> · "+esc(lsName(d.pg,w.ls,w.nm))+" <small>("+r2s(w.v)+"/"+r2s(w.pts)+" · "+(w.state==="fail"?"ធ្លាក់":"ត្រូវរំលឹក")+")</small>"+
      (w.core?" <em class=an-core>"+coreLabel(d.fmt)+"</em>":"")+"</span>"+
      goBtn(d.pg,w.ls,w.state,0)+"</li>"}).join("");
  var warn=x.weak.some(function(w){return w.core})?"<p class=an-warn>⚠️ ការធ្លាក់ផ្នែកគោលទាំងនេះ ប៉ះពាល់ខ្លាំងដល់ការប្រឡងជាប់ និងចំណាត់ថ្នាក់។</p>":"";
  return head+all+"<ul class=an-wl>"+items+"</ul>"+warn;
}
function rowHtml(row,i){
  var foc=S.focus&&S.focus.cls===row.cls&&S.focus.si===row.si;
  return"<tr class='an-r "+row.band+(foc?" an-focus":"")+"'"+(foc?" data-anfocus":"")+"><td>"+kn(i+1)+"</td><td class=an-nm><b>"+esc(row.name)+"</b><small>"+esc(row.cls)+"</small></td>"+
    "<td class=an-sc><b>"+pctTx(row.pct)+"</b><small>"+(row.tot==null?"គ្មានពិន្ទុ":r2s(row.tot)+"/"+r2s(row.T))+"</small></td>"+
    "<td><span class='an-b "+row.band+"'>"+BAND[row.band]+"</span></td>"+
    "<td class=an-det>"+testHtml(row.diag,row.loading)+
    (row.exams.length?"<div class=an-paper><div class=an-src>📄 ប្រឡងទម្រង់បើក (លើក្រដាស)</div>"+row.exams.map(weakHtml).join("")+"</div>":"")+"</td></tr>";
}
function tableHtml(rows){return"<div class='wrap an-wrap'><table class=an-tb><thead><tr><th>ល.រ</th><th>សិស្ស</th><th>ពិន្ទុប្រចាំខែ</th><th>ស្ថានភាព</th><th>មេរៀន/ចំណុចត្រូវបំប៉ន</th></tr></thead><tbody>"+rows.map(rowHtml).join("")+"</tbody></table></div>"}
function weakCard(G,loading){
  var t=G&&G.topic,l=G&&G.lesson,x=t||l;
  if(!x)return kpi("weak","📌 មេរៀន/ចំណុចខ្សោយជាងគេ (ពីតេស្ត)","—",loading?"⏳ កំពុងទាញលទ្ធផលតេស្ត…":G&&G.took?"គ្មានសំណួរណាដែលឆ្លើយខុស ឬដឹងមេរៀន":"មិនទាន់មានលទ្ធផលតេស្តខែនេះ");
  function rate(z){return"ត្រូវ "+pctTx(z.right/z.total)+" ("+kn(z.right)+"/"+kn(z.total)+")"}
  return kpi("weak","📌 មេរៀន/ចំណុចខ្សោយជាងគេ (ពីតេស្ត)",esc(t?ptLabel(t.g,t.ls,t.pt):lsName(l.g,l.ls,"")),
    (t?esc(lsName(t.g,t.ls,""))+" · "+rate(t):rate(l))+(t&&l?"<br>មេរៀនខ្សោយជាងគេ៖ "+esc(lsName(l.g,l.ls,""))+" · "+rate(l):""));
}
function testNote(G,Q){
  if(Q&&Q.err)return"<p class=cxwarn>⚠️ "+esc(Q.err)+"</p>"+(G?testNote(G,null):"");
  if(!G)return Q&&!Q.busy?"":"<p class=note>⏳ កំពុងទាញលទ្ធផលតេស្ត…</p>";
  if(!G.used.length)return"<p class=an-info>ℹ️ មិនទាន់មានសិស្សធ្វើ តេស្តទី១ · តេស្តទី២ · ប្រឡងបិទ សម្រាប់ថ្នាក់ និងខែដែលជ្រើសទេ។ បង្កើតនៅផ្ទាំង «📝 តេស្ត» ហើយជ្រើសប្រភេទ និងខែ — ការវិភាគនឹងចេញដោយស្វ័យប្រវត្តិ។</p>";
  return"<p class=an-info>📝 វិភាគដោយស្វ័យប្រវត្តិពី៖ "+G.used.map(function(t){return TK[t.kind]+" «"+esc(t.title)+"»"}).join(" · ")+" · សិស្សបានធ្វើ "+kn(G.took)+" នាក់"+
    (G.noPt?"<br>⚠️ "+kn(G.noPt)+" សំណួរមិនទាន់កំណត់ចំណុចរង (វិភាគបានត្រឹមមេរៀន) · កំណត់នៅ «📝 តេស្ត › ធនាគារលំហាត់» រួចចុច «🔄 ទាញទិន្នន័យថ្មី»":"")+
    (G.noLs?"<br>⚠️ "+kn(G.noLs)+" សំណួររកមេរៀនមិនឃើញ (ត្រូវបានលុបពីធនាគារ) · មិនបានរាប់":"")+"</p>";
}
function analysisHtml(){
  var cl=classes(),D=S.data[S.tid];
  if(!cl.length)return noClass();
  var R=report(cl,D?D.sc:[],S.mo,S.fmt,calcOf),w=R.weakest,Q=S.tq[tqKey()],loading=!Q||!!Q.busy;
  var G=Q&&Q.data?diagnose(cl[0],S.mo,Q.data.tests,MSIO.match):null;
  R.need.concat(R.inc).forEach(function(x){x.diag=G?G.per[x.si]:null;x.loading=loading&&!G});
  var h="<div class=an-kpis>"+
    kpi("fail","🔴 ត្រូវបំប៉នបន្ទាន់",kn(R.n.fail)+" នាក់","ពិន្ទុក្រោម ៥០%")+
    kpi("avg","🟡 ត្រូវពង្រឹងបន្ថែម",kn(R.n.avg)+" នាក់","ពិន្ទុ ៥០% – ៧៩%")+
    kpi("good","🟢 លទ្ធផលល្អ",kn(R.n.good)+" នាក់","ពិន្ទុ ៨០% ឡើង")+
    weakCard(G,loading)+"</div>";
  h+=testNote(G,Q);
  if(D&&D.err)h+="<p class=cxwarn>⚠️ "+esc(D.err)+"</p>";
  if(w)h+="<p class=note>📄 ប្រឡងទម្រង់បើក (លើក្រដាស) · ផ្នែកខ្សោយជាងគេ៖ <b>"+esc("រ៉ូម៉ាំង "+w.rns.join(", ")+" · "+lsName(w.pg,w.ls,w.nm))+"</b> · ធ្លាក់ "+kn(w.fail)+"/"+kn(w.n)+" ("+pctTx(w.rate)+")</p>";
  if(R.n.good)h+="<p class=an-good>✅ សិស្ស "+kn(R.n.good)+" នាក់ទទួលបានលទ្ធផលល្អ (៨០% ឡើង) មិនចាំបាច់បំប៉នទេ។</p>";
  h+=R.need.length?"<h3 class=an-h>សិស្សត្រូវបំប៉ន ("+kn(R.need.length)+" នាក់) · ករណីបន្ទាន់នៅខាងលើ</h3>"+tableHtml(R.need)
    :"<p class=note>មិនមានសិស្សក្រោម ៨០% ដែលមានពិន្ទុពេញលេញក្នុងខែនេះទេ។</p>";
  if(R.inc.length){
    /* មុនប្រឡងចប់ សិស្សភាគច្រើននៅ «មិនទាន់ពេញលេញ» → បើកបញ្ជីនេះ បើគ្មានបញ្ជីខាងលើ តែមានលទ្ធផលតេស្ត */
    var open=(S.incOpen==null?!R.need.length&&!!(G&&G.took):S.incOpen)||(S.focus&&R.inc.some(function(x){return x.cls===S.focus.cls&&x.si===S.focus.si}));
    h+="<details class=an-inc"+(open?" open":"")+"><summary>⏳ មិនទាន់ពេញលេញ ("+kn(R.inc.length)+" នាក់) — ពិន្ទុប្រចាំខែខ្វះផ្នែកខ្លះ ដូច្នេះមិនទាន់ដាក់ក្រុម</summary>"+tableHtml(R.inc)+"</details>";
  }
  return h;
}

/* ---------- ផ្ទាំងបញ្ចូលពិន្ទុតាមរ៉ូម៉ាំង ---------- */
/* បញ្ជីវិញ្ញាសា៖ ថ្នាក់ + ទម្រង់ដែលជ្រើស · ថ្នាក់ផ្លូវការតែប៉ុណ្ណោះ · រួមពិន្ទុដែលវិញ្ញាសាដើមត្រូវបានលុប */
function examChoices(){
  var D=S.data[S.tid];if(!D)return[];
  var names=classes().map(function(c){return c.n}),by={},out=[];
  D.sc.forEach(function(d){by[d.id]=d});
  D.ex.forEach(function(x){
    var d=by[x.id],f=d?d.fmt:x.fmt;
    if(names.indexOf(x.cls)<0||(S.fmt!=="all"&&fmtKey(f)!==S.fmt))return;
    out.push({id:x.id,t:x.t||"វិញ្ញាសា",cls:x.cls,u:x.u||"",saved:d||null,gone:false});
  });
  D.sc.forEach(function(d){
    if(D.ex.some(function(x){return x.id===d.id})||names.indexOf(d.cls)<0||(S.fmt!=="all"&&fmtKey(d.fmt)!==S.fmt))return;
    out.push({id:d.id,t:d.t||"វិញ្ញាសា",cls:d.cls,u:d.u||"",saved:d,gone:true});
  });
  return out.sort(function(a,b){
    var am=a.saved&&a.saved.mo===S.mo?0:1,bm=b.saved&&b.saved.mo===S.mo?0:1;
    return(am-bm)||String(b.u).localeCompare(String(a.u));
  });
}
function clone(o){return JSON.parse(JSON.stringify(o))}
function openExam(id){
  S.ex=id;
  var x=examChoices().filter(function(z){return z.id===id})[0];
  if(!x||S.drafts[id]){render();return}
  var tid=S.tid,saved=x.saved;
  function fromSaved(note){
    S.drafts[id]={o:saved.o,cls:saved.cls,mo:saved.mo,fmt:saved.fmt||"",pg:saved.pg,t:saved.t||"",secs:clone(saved.secs||[]),r:clone(saved.r||{}),rv:saved.rv||0,dirty:false,note:note||""};
  }
  if(x.gone){fromSaved("វិញ្ញាសាដើមត្រូវបានលុប · កំពុងបង្ហាញពិន្ទុដែលបានរក្សាទុក");render();return}
  var F=window.FB;S.opening=id;render();
  F.getDoc(F.doc(window.db,"exams",id+"__c")).then(function(d){
    var v=d.exists()?d.data():null;if(!v||!v.j)throw{code:"nf"};
    var E=JSON.parse(v.j),cam=E.fmt==="cam",pg=cam?(+E.camg||110):grOf({n:E.cls||x.cls});
    var gen=cam&&window.EXAM&&EXAM.gen?EXAM.gen().catch(function(){}):Promise.resolve();
    return gen.then(function(){
      var secs=(E.secs||[]).slice(0,15).map(function(z){return{ls:+z.ls||0,pts:+z.pts||0,nm:String(lsName(pg,z.ls,"")).slice(0,120)}});
      var base={o:tid,cls:E.cls||x.cls,mo:(saved&&saved.mo)||examMonth(E)||S.mo,fmt:E.fmt||"",pg:pg,t:String(x.t).slice(0,200),secs:secs,r:{},rv:0,dirty:false,note:""};
      if(saved){
        var m=reconcile(saved,secs);base.r=m.r;base.rv=saved.rv||0;
        if(!m.same){base.dirty=true;base.note="វិញ្ញាសាត្រូវបានកែក្រោយពេលបញ្ចូលពិន្ទុ"+(m.lost?" · ពិន្ទុ "+kn(m.lost)+" ក្រឡានៃផ្នែកដែលប្ដូរ មិនបានយកមក":"")+" · សូមពិនិត្យមុនរក្សាទុក"}
      }
      S.drafts[id]=base;
    });
  }).catch(function(e){
    console.warn("analysis exam:",e);
    if(saved)fromSaved("មិនអាចទាញវិញ្ញាសាពី Cloud បានទេ · កំពុងបង្ហាញពិន្ទុដែលបានរក្សាទុក");
    else notify("⚠️ មិនអាចបើកវិញ្ញាសានេះបានទេ");
  }).then(function(){if(S.opening===id)S.opening="";render()});
}
function classOf(tid,name){return((rs.c&&rs.c[tid])||[]).filter(function(c){return c.n===name})[0]||null}
function rowSum(d,e){
  var vs=(d.secs||[]).map(function(z,i){return e&&e.s?num(e.s[i]):null}).filter(function(v){return v!=null});
  return vs.length?r2s(vs.reduce(function(a,b){return a+b},0))+(vs.length<d.secs.length?" *":""):"—";
}
function gridHtml(d){
  var c=classOf(d.o,d.cls),ed=canEdit(d.o),T=totalOf(d.secs);
  if(!c)return"<p class=cxwarn>⚠️ រកថ្នាក់ «"+esc(d.cls)+"» មិនឃើញក្នុងបញ្ជីថ្នាក់ទេ។</p>";
  if(!d.secs.length)return"<p class=note>វិញ្ញាសានេះមិនមានផ្នែកណាទេ។</p>";
  var h=(d.note?"<p class=cxwarn>⚠️ "+esc(d.note)+"</p>":"")+
    "<div class=bar><label for=anSm>ពិន្ទុសម្រាប់ខែ៖</label><input type=month id=anSm value='"+esc(d.mo)+"' style='flex:0 0 160px;width:160px'"+(ed?"":" disabled")+"><span class=note style='margin:0'>"+esc(fmtName(d.fmt))+" · ពិន្ទុសរុប "+r2s(T)+"</span></div>"+
    "<div class='wrap an-wrap'><table class=an-grid><thead><tr><th>ល.រ</th><th>ឈ្មោះសិស្ស</th>"+d.secs.map(function(z,i){var n=lsName(d.pg,z.ls,z.nm);
      return"<th title='"+esc(n)+"'>"+rn(i)+" <small>/"+r2s(+z.pts)+"</small>"+(isCore(d.fmt,+z.pts,T)?" 🔥":"")+"<span class=an-les>"+esc(n)+"</span></th>"}).join("")+"<th>សរុប<br><small>/"+r2s(T)+"</small></th></tr></thead><tbody>"+
    c.st.map(function(s,si){var e=entryOf(c,s,d.r);
      return"<tr data-ansi="+si+"><td>"+kn(si+1)+"</td><td class=an-nm>"+esc(s.n)+"</td>"+d.secs.map(function(z,i){var v=e&&e.s?num(e.s[i]):null;
        return"<td><input data-ansc='"+si+"_"+i+"' inputmode=decimal value='"+(v==null?"":v)+"' aria-label='"+esc(s.n+" · "+rn(i))+"'"+(ed?"":" readonly")+"></td>"}).join("")+"<td data-antot>"+rowSum(d,e)+"</td></tr>"}).join("")+
    "</tbody></table></div><p class=note>* = បញ្ចូលមិនទាន់គ្រប់ផ្នែក · ទុកប្រអប់ទទេ បើសិស្សមិនបានប្រឡង (0 = បានប្រឡង តែមិនបានពិន្ទុ)</p>";
  if(ed)h+="<div class=bar><button type=button class=primary data-ansave>💾 រក្សាទុកពិន្ទុ</button><button type=button data-ansync>📤 បញ្ជូនពិន្ទុសរុបទៅតារាងប្រចាំខែ (Sync to o)</button><span class=note style='margin:0' id=anSt>"+stateText(d)+"</span></div>";
  return h;
}
function stateText(d){return S.saving?"⏳ កំពុងរក្សាទុក…":d.dirty?"✏️ មានការកែមិនទាន់រក្សាទុក":d.rv?"✅ បានរក្សាទុក":""}
var PAPER="<p class=an-info>✍️ ផ្ទាំងនេះសម្រាប់ <b>ប្រឡងទម្រង់បើក (លើក្រដាស)</b> ប៉ុណ្ណោះ (ជួរ «ប្រឡងបើក») · តេស្តទី១ · តេស្តទី២ · ប្រឡងបិទ វិភាគដោយស្វ័យប្រវត្តិ មិនបាច់បញ្ចូលពិន្ទុទេ។</p>";
function entryViewHtml(){
  var D=S.data[S.tid];
  if(!classes().length)return noClass();
  if(!D)return"<p class=note>⏳ កំពុងទាញបញ្ជីវិញ្ញាសា…</p>";
  var L=examChoices();
  if(S.ex&&!L.some(function(x){return x.id===S.ex}))S.ex="";
  var h=D.err?"<p class=cxwarn>⚠️ "+esc(D.err)+"</p>":"";
  if(!L.length)return h+"<p class=note>មិនមានវិញ្ញាសា «ប្រឡងទម្រង់បើក» សម្រាប់ថ្នាក់ «"+esc(S.cls)+"» និងទម្រង់ដែលជ្រើសទេ។ សូមបង្កើតនៅផ្ទាំង «📝 តេស្ត › ប្រឡងទម្រង់បើក» ជាមុន។</p>";
  h+="<div class=bar><label for=anEx>វិញ្ញាសា៖</label><select id=anEx style='flex:1;min-width:220px'><option value=''>— ជ្រើសវិញ្ញាសា —</option>"+
    L.map(function(x){return"<option value='"+esc(x.id)+"'"+(x.id===S.ex?" selected":"")+">"+esc(x.cls+" · "+x.t+(x.saved?" · ✅ មានពិន្ទុ ("+x.saved.mo+")":" · "+String(x.u).slice(0,10))+(x.gone?" · វិញ្ញាសាត្រូវបានលុប":""))+"</option>"}).join("")+"</select></div>";
  if(S.opening&&S.opening===S.ex)return h+"<p class=note>⏳ កំពុងបើកវិញ្ញាសា…</p>";
  var d=S.ex&&S.drafts[S.ex];
  return h+(d?gridHtml(d):"<p class=note>ជ្រើសវិញ្ញាសា រួចបញ្ចូលពិន្ទុរបស់សិស្សម្នាក់ៗតាមរ៉ូម៉ាំង។</p>");
}

function html(){return S.view==="in"?PAPER+entryViewHtml():analysisHtml()}
/* idempotent៖ refreshView ពេល Cloud sync មិនគូរឡើងវិញ បើគ្មានអ្វីប្ដូរ */
function render(){
  if(!who||who.role==="monitor")return;
  filters();load(false);loadTests();
  var el=box(),h=html();
  if(el._h===h)return;
  var w=el.querySelector(".an-wrap"),sl=w?w.scrollLeft:0;
  el._h=h;el.innerHTML=h;
  w=el.querySelector(".an-wrap");if(w)w.scrollLeft=sl;
  var f=el.querySelector("[data-anfocus]");
  if(f&&S.focus&&!S.focus.shown){S.focus.shown=true;setTimeout(function(){if(f.scrollIntoView)f.scrollIntoView({block:"center"})},60)}
}
window.renderAn=render;

/* ---------- រក្សាទុក (exsc/{id} · transaction + លេខកំណែ rv) ---------- */
function save(){
  var id=S.ex,d=S.drafts[id];if(!d||S.saving||!canEdit(d.o))return;
  if(box().querySelector("input.bad")){alert("មានពិន្ទុមិនត្រឹមត្រូវ (ប្រអប់ពណ៌ក្រហម)។ សូមកែជាមុន។");return}
  if(!/^\d{4}-\d{2}$/.test(d.mo)){alert("សូមជ្រើសខែ");return}
  var F=window.FB,ref=F.doc(window.db,"exsc",id),sent=JSON.stringify([d.mo,d.r]);
  var body={o:d.o,cls:d.cls,mo:d.mo,fmt:d.fmt,pg:d.pg,t:d.t,secs:d.secs,r:clone(d.r),rv:d.rv+1,u:new Date().toISOString()};
  S.saving=true;render();
  F.runTransaction(window.db,function(tx){return tx.get(ref).then(function(s){
    var cur=s.exists()?(s.data().rv||0):0;
    if(cur!==d.rv)throw{code:"conflict"};
    if(s.exists())tx.update(ref,body);else tx.set(ref,body);
  })}).then(function(){
    S.saving=false;d.rv=body.rv;d.dirty=JSON.stringify([d.mo,d.r])!==sent;d.note="";
    var D=S.data[S.tid];if(D){D.sc=D.sc.filter(function(x){return x.id!==id});D.sc.push(Object.assign({id:id},body))}
    notify("បានរក្សាទុកពិន្ទុតាមរ៉ូម៉ាំង");render();
  },function(e){
    S.saving=false;console.error("exsc save:",e);
    if(e&&e.code==="conflict"){
      if(confirm("ពិន្ទុនេះត្រូវបានកែពីឧបករណ៍ផ្សេង។ ផ្ទុកកំណែថ្មីពី Cloud? (ការកែដែលមិនទាន់រក្សាទុកនឹងបាត់)")){delete S.drafts[id];S.ex="";delete S.data[S.tid]}
    }else alert(e&&e.code==="permission-denied"?"គ្មានសិទ្ធិ · សូម Admin Publish firestore.rules កំណែថ្មី (មាន exsc)":"មិនអាចរក្សាទុកបានទេ · សូមពិនិត្យអ៊ីនធឺណិត");
    render();
  });
}
/* ---------- 📤 បញ្ជូនទៅជួរ «ប្រឡងបើក» (ដោយដៃ · មានការបញ្ជាក់) ---------- */
function sync(){
  var d=S.drafts[S.ex];if(!d||!canEdit(d.o))return;
  if(d.dirty||!d.rv){alert("សូមចុច «💾 រក្សាទុកពិន្ទុ» ជាមុនសិន។");return}
  var c=classOf(d.o,d.cls);if(!c){alert("រកថ្នាក់មិនឃើញ");return}
  var max=MSIO.maxes(c).o,P=syncPlan(c,d,max,MSCALE.scaleC),todo=P.items.filter(function(x){return x.kind!=="same"});
  if(!todo.length){alert(P.items.length?"ពិន្ទុ «ប្រឡងបើក» ក្នុងតារាងប្រចាំខែដូចគ្នារួចហើយ។":"មិនមានសិស្សណាដែលមានពិន្ទុគ្រប់ផ្នែកទេ។");return}
  var over=todo.filter(function(x){return x.kind==="change"});
  var msg="បញ្ជូនទៅតារាងពិន្ទុប្រចាំខែ "+d.mo+" · ថ្នាក់ "+d.cls+" · ជួរ «ប្រឡងបើក» (/"+r2s(max)+")\n"+
    "ពិន្ទុវិញ្ញាសា /"+r2s(P.total)+" ត្រូវបំប្លែងទៅ /"+r2s(max)+"\n\n"+
    "• សិស្សថ្មី៖ "+kn(todo.length-over.length)+" នាក់\n• ជំនួសពិន្ទុចាស់៖ "+kn(over.length)+" នាក់"+
    (over.length?"\n"+over.slice(0,12).map(function(x){return"   "+x.name+" ៖ "+r2s(x.cur)+" → "+r2s(x.v)}).join("\n")+(over.length>12?"\n   …":""):"")+
    (P.partial.length?"\n\nរំលង (ពិន្ទុមិនគ្រប់ផ្នែក) ៖ "+kn(P.partial.length)+" នាក់":"")+
    (P.shared.length?"\nរំលង (ID/ឈ្មោះជាន់គ្នា) ៖ "+kn(P.shared.length)+" នាក់":"")+"\n\nបន្តទេ?";
  if(!confirm(msg))return;
  var cc=classOf(d.o,d.cls);if(!cc)return;
  var n=applySync(cc,d.mo,syncPlan(cc,d,MSIO.maxes(cc).o,MSCALE.scaleC));
  if(n){savR();notify("បានបញ្ជូនពិន្ទុ "+kn(n)+" នាក់ ទៅតារាងប្រចាំខែ")}
  render();
}

/* ---------- ព្រឹត្តិការណ៍ ---------- */
$("anT").onchange=function(){S.tid=this.value;S.ex="";S.g=0;S.cls="";S.focus=null;render()};
$("anM").onchange=function(){S.mo=this.value||S.mo;S.focus=null;render()};
$("anG").onchange=function(){S.g=+this.value;S.cls="";S.ex="";S.focus=null;render()};
$("anC").onchange=function(){S.cls=this.value;S.ex="";S.focus=null;render()};
$("anF").onchange=function(){S.fmt=this.value;S.ex="";render()};
$("anR").onclick=function(){delete S.data[S.tid];S.tq={};render()};
$("anV").onclick=function(e){var b=e.target.closest("button[data-anv]");if(b){S.view=b.dataset.anv;render()}};
box().addEventListener("change",function(e){
  var t=e.target;
  if(t.id==="anEx"){if(t.value)openExam(t.value);else{S.ex="";render()}return}
  if(t.id==="anSm"){var d=S.drafts[S.ex];if(d&&t.value){d.mo=t.value;d.dirty=true;render()}}
});
box().addEventListener("input",function(e){
  var t=e.target;if(!t.dataset||t.dataset.ansc==null)return;
  var d=S.drafts[S.ex];if(!d||!canEdit(d.o))return;
  var p=t.dataset.ansc.split("_"),c=classOf(d.o,d.cls);if(!c)return;
  var s=c.st[+p[0]],i=+p[1],got=readScore(t.value,+d.secs[i].pts);
  t.classList.toggle("bad",!got.ok);if(!got.ok)return;
  var k=keyOf(s),e0=entryOf(c,s,d.r);
  if(!d.r[k])d.r[k]={n:s.n,s:d.secs.map(function(z,j){return e0&&e0.s?num(e0.s[j]):null})};
  d.r[k].n=s.n;d.r[k].s[i]=got.v;d.dirty=true;
  var tr=t.closest("tr");tr.querySelector("[data-antot]").textContent=rowSum(d,d.r[k]);
  var st=$("anSt");if(st)st.textContent=stateText(d);
  box()._h=html();   /* កត់ត្រា HTML ថ្មី → Sync ពី Cloud មិនបង្កើតតារាងឡើងវិញពេលកំពុងវាយ */
});
box().addEventListener("keydown",function(e){
  var t=e.target;if(e.key!=="Enter"||!t.dataset||t.dataset.ansc==null)return;e.preventDefault();
  var p=t.dataset.ansc.split("_"),n=box().querySelector("[data-ansc='"+(+p[0]+1)+"_"+p[1]+"']");if(n){n.focus();n.select()}
});
box().addEventListener("click",function(e){
  if(e.target.closest("[data-ansave]"))save();
  else if(e.target.closest("[data-ansync]"))sync();
});
box().addEventListener("toggle",function(e){if(e.target.classList&&e.target.classList.contains("an-inc"))S.incOpen=e.target.open},true);
window.addEventListener("beforeunload",function(e){
  if(Object.keys(S.drafts).some(function(k){return S.drafts[k].dirty&&Object.keys(S.drafts[k].r).length})){e.preventDefault();e.returnValue=""}
});
/* ពីតារាងពិន្ទុប្រចាំខែ (ប៊ូតុង «🔍 វិភាគ») */
window.ANALYSIS={open:function(tid,cls,si,mo){
  S.tid=tid;S.mo=mo;S.g=gradeOf(cls);S.cls=cls;S.ex="";S.fmt="all";S.view="an";S.focus={cls:cls,si:si};box()._h="";
  show("p24");
}};
})();
