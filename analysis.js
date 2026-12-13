/* ========================================================================
   លទ្ធផលសិក្សា › 🔍 វិភាគការសិក្សា និងបំប៉នសិស្ស (p24) · គណនាក្នុងឧបករណ៍ទាំងអស់ (គ្មាន AI ខាងក្រៅ)
   - កម្រិតសិស្ស = ពិន្ទុសរុបប្រចាំខែ ÷ អតិបរមា (MSIO.calc ពី monthly.js · មិនប្ដូររូបមន្ត)
       < ៥០% ត្រូវបំប៉នបន្ទាន់ · ៥០–៧៩% ត្រូវពង្រឹងបន្ថែម · ≥ ៨០% ល្អ · ខ្វះផ្នែកណាមួយ (ហើយមិនទាន់ ≥ ៨០%) = មិនទាន់ពេញលេញ
   - តេស្តទី១ · ទី២ · ប្រឡងបិទ (t1/t2/c) វិភាគស្វ័យប្រវត្តិតាមសំណួរ (QUIZ.detail ក្នុង quiz.js) → មេរៀន/ចំណុចខ្សោយ · មិនរក្សាទុកអ្វីថ្មី
       ត្រូវ < ៥០% = ធ្លាក់ · ៥០–៧៩% = ត្រូវរំលឹក · មិនឆ្លើយ = ខុស · &p= (ptmap.js) បើកលំហាត់តែចំណុចនោះ
   - ពិន្ទុតាមរ៉ូម៉ាំង (តែប្រឡងបើកលើក្រដាស) = Firestore exsc/{ID វិញ្ញាសា} = {o, cls, mo, fmt, pg, t, secs:[{ls,pts,nm}], r:{គន្លឹះសិស្ស:{n,s:[ពិន្ទុ|null]}}, rv, u}
   - អាន exams/ តែប៉ុណ្ណោះ (មិនសរសេរ) · ពិន្ទុ «ប្រឡងបើក» ប្រចាំខែ (o) ប្ដូរតែពេលគ្រូចុច «Sync to o» ហើយបញ្ជាក់
   - 🖨️ របាយការណ៍ផ្លូវការ A4 ពីរ (ថ្នាក់ · សិស្សម្នាក់) → doPrint (PDF ឬបោះពុម្ព) · ស្ទីល .pg.anr ក្នុង style.css
   - ☁️ បង្ហោះលទ្ធផលទៅ App សិស្ស (ថ្នាក់ + ខែ · គ្រប់សិស្ស · គ្រប់ទម្រង់ប្រឡង) និង 🔑 កូដសិស្ស → stcloud.js (stkey · stres)
   - 📲 តំណបម្រុងសម្រាប់ App សិស្ស → stlink.js (ទិន្នន័យនៅក្នុងតំណ · គ្មានការសរសេរ Cloud)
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
  var out={n:{fail:0,avg:0,good:0,inc:0},need:[],inc:[],good:[],exams:used,weakest:null},W=[];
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
      if(b==="fail"||b==="avg")out.need.push(row);else if(b==="inc")out.inc.push(row);else out.good.push(row);   /* good = ប្រើពេលបង្ហោះទៅ App */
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
      weak:weakTopics(tally(a)),all:tally(a)}}),
    used:tests.filter(function(t){return used[t.id]}),took:took,noPt:noPt,noLs:noLs,
    topic:worst(T.filter(function(t){return t.pt>0})),lesson:worst(byLesson(T)),topics:T
  };
}
/* ===================== ទិន្នន័យសម្រាប់ក្រាហ្វិក · តម្រង · មតិកែលម្អ ===================== */
function topicKey(t){return t.g+"|"+t.ls+"|"+t.pt}
/* របារតាមចំណុច (ខ្សោយមុន) · weakN = ចំនួនសិស្សដែលក្រោម ៨០% លើចំណុចនោះ */
function topicBars(G){
  if(!G)return[];
  return G.topics.slice().sort(weakFirst).map(function(t){
    var k=topicKey(t);
    return{key:k,g:t.g,ls:t.ls,pt:t.pt,right:t.right,total:t.total,rate:t.right/t.total,state:secState(t.right,t.total),
      weakN:G.per.filter(function(p){return p.weak.some(function(w){return topicKey(w)===k})}).length};
  });
}
/* សិស្សធៀបមធ្យមថ្នាក់ តាមមេរៀន (តែមេរៀនដែលសិស្សបានធ្វើ) */
function lessonCompare(mine,cls){
  var avg={};byLesson(cls||[]).forEach(function(t){avg[t.g+"|"+t.ls]=t.right/t.total});
  return byLesson(mine||[]).map(function(t){var k=t.g+"|"+t.ls;return{g:t.g,ls:t.ls,right:t.right,total:t.total,rate:t.right/t.total,avg:k in avg?avg[k]:null}})
    .sort(function(a,b){return(a.rate-b.rate)||(a.ls-b.ls)});
}
/* ចំណែកក្នុងរង្វង់ → [{k,n,pct (0–100),off}] */
function donutSegs(n){
  var K=["fail","avg","good","inc"],T=K.reduce(function(a,k){return a+(n[k]||0)},0),off=0;
  return K.map(function(k){var p=T?(n[k]||0)/T*100:0,x={k:k,n:n[k]||0,pct:p,off:off};off+=p;return x});
}
function nameKey(s){return String(s||"").replace(/[\s\u200b]+/g,"").toLowerCase()}
/* row = {band,name,topics:[គន្លឹះចំណុចខ្សោយ]} · f = {pill:"all"|"fail"|"avg", q, topic} */
function matchRow(row,f){
  if(f.pill&&f.pill!=="all"&&row.band!==f.pill)return false;
  if(nameKey(f.q)&&nameKey(row.name).indexOf(nameKey(f.q))<0)return false;
  return!f.topic||row.topics.indexOf(f.topic)>=0;
}
/* អត្ថបទសម្រាប់ចម្លងផ្ញើសិស្ស · o = {name,cls,month,score,status,tests:[…],weak:[{label,url}]} */
function feedbackText(o){
  var L=["សួស្ដី "+o.name,"លទ្ធផលសិក្សា "+o.month+" · ថ្នាក់ "+o.cls,o.score?"ពិន្ទុប្រចាំខែ៖ "+o.score+" · "+o.status:"ពិន្ទុប្រចាំខែ៖ "+o.status];
  if(o.tests.length)L.push("លទ្ធផលតេស្ត៖ "+o.tests.join(" · "));
  if(o.weak.length){
    L.push("","ចំណុចដែលត្រូវហ្វឹកហាត់បន្ថែម៖");
    o.weak.forEach(function(w){L.push("• "+w.label,"  លំហាត់៖ "+w.url)});
    L.push("","សូមខិតខំហ្វឹកហាត់បន្ថែម។ អ្នកធ្វើបាន! 💪");
  }else L.push("","សូមបន្តខិតខំរៀនសូត្រ។ 💪");
  return L.join("\n");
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
/* ===================== 🖨️ របាយការណ៍ផ្លូវការ A4 (ថ្នាក់ · សិស្សម្នាក់) =====================
   បង្កើតតែ HTML (មិនប៉ះ DOM) → doPrint() · អត្ថបទគ្រប់កន្លែងឆ្លងកាត់ esc() · ក្រុមជួរ = tbody មួយជួរ ដើម្បីឱ្យ PDF កាត់ទំព័រត្រង់ចន្លោះជួរ */
var RPT_TOPICS=10,RPT_WEAK=8;
function rptTable(cls,widths,head,rows){
  return"<table class='ct anr-t "+cls+"'><colgroup>"+widths.map(function(w){return"<col style='width:"+w+"%'>"}).join("")+"</colgroup><thead><tr>"+head.map(function(h){return"<th>"+h+"</th>"}).join("")+"</tr></thead>"+
    rows.map(function(r){return"<tbody><tr>"+r.join("")+"</tr></tbody>"}).join("")+"</table>";
}
function td(v,cls){return"<td"+(cls?" class="+cls:"")+">"+v+"</td>"}
function rptHead(o,title){
  return"<div class=hd><div class=moul>ព្រះរាជាណាចក្រកម្ពុជា</div><div class=moul style='font-size:11pt'>ជាតិ សាសនា ព្រះមហាក្សត្រ</div></div>"+
    "<div class=hl><div class=anr-sch>"+(o.logo?"<img src='"+esc(o.logo)+"' class=logo alt=''>":"")+"<div><b>"+esc(o.school)+"</b><br>កម្មវិធីសាលារៀនជំនាន់ថ្មី</div></div><div class=anr-yr>ឆ្នាំសិក្សា៖ <b>"+esc(o.year)+"</b></div></div>"+
    "<h2 class=moul>"+title+"</h2>";
}
/* ជើងហត្ថលេខា៖ ឆ្វេង = គណៈគ្រប់គ្រង · ស្ដាំ = ថ្ងៃខែ + គ្រូបង្រៀនមុខវិជ្ជា + ហត្ថលេខា + ឈ្មោះ */
function rptFoot(f){
  var img=f.sig?safeSrc(f.sig):"";
  return"<div class='cxf anr-f'><div class=moul>បានឃើញ និងឯកភាព<br>ជ.គណៈគ្រប់គ្រងសាលារៀនជំនាន់ថ្មី</div>"+
    "<div class=cxr>"+(f.lunar?"<div class=lu>"+esc(f.lunar)+"</div>":"")+"<div class=gd>រាជធានីភ្នំពេញ "+esc(f.date)+"</div><div class=sn>គ្រូបង្រៀនមុខវិជ្ជា</div>"+
    "<div class=sb>"+(img?"<img src='"+img+"' class=sgi alt=''>":"")+"</div><div class='moul anr-tn'>"+esc(f.teacher)+"</div></div></div>";
}
function stateWord(st){return st==="fail"?"ធ្លាក់":st==="review"?"ត្រូវរំលឹក":"ល្អ"}
function classReportHtml(o){
  var h="<div class='pg anr'>"+rptHead(o,"របាយការណ៍វិភាគការសិក្សា និងបំប៉នសិស្ស")+
    "<p class=anr-sub>ថ្នាក់ <b>"+esc(o.cls)+"</b> · មុខវិជ្ជា <b>"+esc(o.subject)+"</b> · "+esc(o.month)+" · គ្រូ៖ <b>"+esc(o.teacher)+"</b></p>";
  h+="<h3 class=moul>១. សង្ខេបកម្រិតសិស្ស</h3>"+rptTable("anr-sum",[55,22,23],["កម្រិត","ចំនួនសិស្ស","ភាគរយ"],
    o.counts.map(function(c){return[td(esc(c.label),"l"),td(kn(c.n)+" នាក់"),td(esc(c.pct))]}).concat([[td("<b>សរុប</b>","l"),td("<b>"+kn(o.total)+" នាក់</b>"),td("")]]));
  h+="<h3 class=moul>២. មេរៀន/ចំណុចដែលថ្នាក់ត្រូវពង្រឹង</h3>";
  if(o.sources.length)h+="<p class=anr-src>ប្រភព៖ "+o.sources.map(esc).join(" · ")+"</p>";
  var T=o.topics.slice(0,RPT_TOPICS);
  h+=T.length?rptTable("anr-top",[7,33,32,15,13],["ល.រ","មេរៀន","ចំណុច","ឆ្លើយត្រូវ","សិស្សក្រោម ៨០%"],
    T.map(function(t,i){return[td(kn(i+1)),td(esc(t.lesson),"l"),td(esc(t.point),"l"),td(esc(t.rate)+"<br><small>("+kn(t.right)+"/"+kn(t.total)+")</small>"),td(kn(t.weakN)+" នាក់")]}))
    :"<p>"+(o.hasTests?"គ្មានចំណុចណាក្រោម ៨០% ក្នុងតេស្តទាំងនេះ។":"មិនទាន់មានលទ្ធផលតេស្តសម្រាប់ថ្នាក់ និងខែនេះ។")+"</p>";
  if(o.topics.length>T.length)h+="<p class=anr-src>បង្ហាញតែចំណុចខ្សោយជាងគេ "+kn(T.length)+" ក្នុងចំណោម "+kn(o.topics.length)+"។</p>";
  if(o.paper)h+="<p>ប្រឡងទម្រង់បើក (ក្រដាស) · ផ្នែកខ្សោយជាងគេ៖ <b>"+esc(o.paper)+"</b></p>";
  /* បញ្ជីសិស្សចាប់ផ្ដើមទំព័រថ្មី (.pg ទី២) → ក្បាលតារាងមិនដាច់ពីជួរនៅចុងទំព័រ ទាំង PDF និងបោះពុម្ព */
  if(o.need.length)h+="</div><div class='pg anr'><p class=anr-sub>ថ្នាក់ <b>"+esc(o.cls)+"</b> · "+esc(o.month)+" · គ្រូ៖ <b>"+esc(o.teacher)+"</b></p>";
  h+="<h3 class=moul>៣. បញ្ជីសិស្សត្រូវបំប៉ន ("+kn(o.need.length)+" នាក់)</h3>";
  /* ដាក់មុនតារាង → ជើងហត្ថលេខានៅជាប់ជួរសិស្ស មិននៅតែឯង */
  if(o.inc.length)h+="<p class=anr-inc><b>សិស្សមានពិន្ទុមិនទាន់ពេញលេញ ("+kn(o.inc.length)+" នាក់)៖</b> "+o.inc.map(esc).join(" · ")+"</p>";
  h+=o.need.length?rptTable("anr-need",[7,22,10,17,44],["ល.រ","ឈ្មោះសិស្ស","ពិន្ទុ","ស្ថានភាព","ចំណុចត្រូវបំប៉ន"],
    o.need.map(function(s,i){return[td(kn(i+1)),td(esc(s.name),"l"),td(esc(s.score)),td(esc(s.status)),td(s.weak.length?s.weak.map(function(w){return"<div>- "+esc(w)+"</div>"}).join(""):"—","l")]}))
    :"<p>មិនមានសិស្សក្រោម ៨០% ដែលមានពិន្ទុពេញលេញក្នុងខែនេះទេ។</p>";
  return h+rptFoot(o.foot)+"</div>";
}
function studentReportHtml(o){
  var h="<div class='pg anr anr-st'>"+rptHead(o,"របាយការណ៍លទ្ធផលសិក្សារបស់សិស្ស")+
    "<p class=anr-sub>ឈ្មោះ <b>"+esc(o.name)+"</b>"+(o.id?" · អត្តលេខ <b>"+esc(o.id)+"</b>":"")+" · ថ្នាក់ <b>"+esc(o.cls)+"</b><br>មុខវិជ្ជា <b>"+esc(o.subject)+"</b> · "+esc(o.month)+" · គ្រូ៖ <b>"+esc(o.teacher)+"</b></p>"+
    "<p class=anr-score>ពិន្ទុប្រចាំខែ៖ <b>"+esc(o.score)+"</b> · ស្ថានភាព៖ <b>"+esc(o.status)+"</b></p>";
  var n=0;function sec(t){return"<h3 class=moul>"+kn(++n)+". "+t+"</h3>"}
  h+=sec("លទ្ធផលតេស្ត");
  h+=o.tests.length?rptTable("anr-tst",[22,58,20],["ប្រភេទ","ចំណងជើង","ចំនួនត្រូវ"],o.tests.map(function(t){return[td(esc(t.kind)),td(esc(t.title),"l"),td(kn(t.right)+"/"+kn(t.total))]}))
    :"<p>គ្មានលទ្ធផលតេស្ត (ទី១ · ទី២ · ប្រឡងបិទ) ក្នុងខែនេះ។</p>";
  if(o.lessons.length)h+=sec("ប្រៀបធៀបនឹងមធ្យមថ្នាក់ តាមមេរៀន")+rptTable("anr-cmp",[54,14,16,16],["មេរៀន","ចំនួនត្រូវ","សិស្ស","មធ្យមថ្នាក់"],
    o.lessons.map(function(x){return[td(esc(x.lesson),"l"),td(kn(x.right)+"/"+kn(x.total)),td(esc(x.rate)),td(esc(x.avg))]}));
  var W=o.weak.slice(0,RPT_WEAK);
  if(W.length){
    h+=sec("ចំណុចត្រូវហ្វឹកហាត់បន្ថែម")+rptTable("anr-wk",[37,37,12,14],["មេរៀន","ចំណុច","ចំនួនត្រូវ","កម្រិត"],
      W.map(function(w){return[td(esc(w.lesson),"l"),td(esc(w.point),"l"),td(kn(w.right)+"/"+kn(w.total)),td(stateWord(w.state))]}));
    if(o.weak.length>W.length)h+="<p class=anr-src>បង្ហាញតែចំណុចខ្សោយជាងគេ "+kn(W.length)+" ក្នុងចំណោម "+kn(o.weak.length)+"។</p>";
  }else if(o.tests.length)h+="<p>គ្មានចំណុចណាក្រោម ៨០% ក្នុងតេស្ត។</p>";
  if(o.paper.length){
    h+=sec("ប្រឡងទម្រង់បើក (ក្រដាស)");
    o.paper.forEach(function(x){
      h+="<p class=anr-src><b>"+esc(x.title)+"</b></p>"+(x.items.length?rptTable("anr-pp",[12,58,14,16],["ផ្នែក","មេរៀន","ពិន្ទុ","កម្រិត"],
        x.items.map(function(w){return[td(esc(w.rn)),td(esc(w.lesson),"l"),td(esc(w.score)),td(stateWord(w.state))]})):"<p>គ្មានផ្នែកក្រោម ៨០%។</p>");
    });
  }
  h+="<div class=anr-cm><p><b>មតិយោបល់របស់គ្រូ៖</b></p><p class=anr-ln></p><p class=anr-ln></p></div>";
  return h+rptFoot(o.foot)+"</div>";
}
window.ANX={stale:stale,dirty:unsaved,classReportHtml:classReportHtml,studentReportHtml:studentReportHtml,topicBars:topicBars,lessonCompare:lessonCompare,donutSegs:donutSegs,matchRow:matchRow,feedbackText:feedbackText,testRefs:testRefs,studentTests:studentTests,tally:tally,weakTopics:weakTopics,diagnose:diagnose,gradeOf:gradeOf,classesOfGrade:classesOfGrade,pickClass:pickClass,complete:complete,band:band,secState:secState,isCore:isCore,coreLabel:coreLabel,examMonth:examMonth,entryOf:entryOf,pickDocs:pickDocs,weakOf:weakOf,weakest:weakest,report:report,practiceUrl:practiceUrl,syncPlan:syncPlan,applySync:applySync,readScore:readScore,reconcile:reconcile,totalOf:totalOf,rn:rn};

if(typeof document==="undefined"||!document.getElementById("anBody"))return;

/* ===================== ផ្ទាំង ===================== */
var FMTS=[["all","ទាំងអស់"],["std","ប្រឡងធម្មតា"],["dip","ទម្រង់ឌីប្លូម"],["bac","ទម្រង់បាក់ឌុប"],["cam","ទម្រង់ Cambridge"]];
var BAND={fail:"ត្រូវបំប៉នបន្ទាន់",avg:"ត្រូវពង្រឹងបន្ថែម",good:"លទ្ធផលល្អ",inc:"មិនទាន់ពេញលេញ"};
var S={tid:"",mo:(function(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)})(),g:0,cls:"",fmt:"all",view:"an",
  data:{},busy:{},tq:{},ex:"",drafts:{},opening:"",saving:false,focus:null,incOpen:null,
  pill:"all",q:"",topic:"",allBars:false,ctx:null,open:null,anim:"",keys:{},pub:"",codes:null};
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
/* cache ១០ នាទី (កំហុស = ១ នាទី) · វិញ្ញាសារក្សាទុក/លុបក្នុង Tab នេះ → stale() · ប្ដូរគ្រូ/ខែ → aged() */
var DATA_TTL=600000,RETRY=60000,gen=0;
function stale(){gen++;Object.keys(S.data).forEach(function(t){S.data[t].at=0})}
function aged(){var D=S.data[S.tid];if(D&&Date.now()-D.at>=RETRY)D.at=0}
function unsaved(){return Object.keys(S.drafts).some(function(k){return S.drafts[k]&&S.drafts[k].dirty})}
function load(force){
  var tid=S.tid,D=S.data[tid];
  if(!tid||S.busy[tid]||(!force&&D&&Date.now()-D.at<(D.err?RETRY:DATA_TTL)))return;
  var g0=gen;
  var F=window.FB;if(!F||!window.db){if(window.FBREADY)window.FBREADY.then(function(){if(window.FB)render()});return}
  S.busy[tid]=1;
  var qs=F.getDocs(F.query(F.collection(window.db,"exsc"),F.where("o","==",tid))).then(function(sn){var a=[];sn.forEach(function(d){a.push(Object.assign({id:d.id},d.data()))});return{a:a,err:""}},
    function(e){console.warn("exsc:",e&&e.code);return{a:null,err:e&&e.code==="permission-denied"?"មិនទាន់អាចអាន/រក្សាទុកពិន្ទុតាមរ៉ូម៉ាំងបានទេ · សូម Admin Publish firestore.rules កំណែថ្មី (មាន exsc)":"មិនអាចទាញពិន្ទុតាមរ៉ូម៉ាំងពី Cloud បានទេ · សូមពិនិត្យអ៊ីនធឺណិត"}});
  var qe=F.getDocs(F.query(F.collection(window.db,"exams"),F.where("o","==",tid),F.where("k","==","s"))).then(function(sn){var a=[];sn.forEach(function(d){a.push(Object.assign({id:d.id},d.data()))});return{a:a,err:""}},
    function(e){console.warn("exams:",e&&e.code);return{a:null,err:e&&e.code==="permission-denied"?"គ្មានសិទ្ធិអានវិញ្ញាសារបស់គ្រូនេះ":"មិនអាចទាញបញ្ជីវិញ្ញាសាបានទេ"}});
  Promise.all([qs,qe]).then(function(r){
    delete S.busy[tid];
    var old=S.data[tid]||{sc:[],ex:[]};
    S.data[tid]={at:g0===gen?Date.now():0,sc:r[0].a||old.sc,ex:r[1].a||old.ex,err:r[0].err||r[1].err};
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
  else{var M=sjPeers("math"),has=function(i){return M.some(function(t){return t.id===i})};   /* p24 = គណិតវិទ្យាប៉ុណ្ណោះ */
    if(!has(S.tid))S.tid=has(who.id)?who.id:(M[0]&&M[0].id)||""}
  var have=classesAll().map(grOf);
  if(!S.g)S.g=[7,8,9,10,11,12].filter(function(g){return have.indexOf(g)>=0})[0]||12;
  var T=$("anT"),h=(isAdm()?sjPeers("math"):data.filter(function(t){return t.id===who.id})).map(function(t){return"<option value='"+esc(t.id)+"'"+(t.id===S.tid?" selected":"")+">"+esc(t.name)+"</option>"}).join("");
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
/* របារភាគរយ · p = 0–1 */
function meter(p,cls){return"<span class='an-meter "+cls+"' aria-hidden=true><i style='width:"+(p>0?Math.min(100,p*100).toFixed(1):0)+"%'></i></span>"}
function kpi(cls,icon,title,val,sub,share){return"<div class='an-kpi "+cls+"'><i class=an-ic aria-hidden=true>"+icon+"</i><span class=an-kt>"+title+"</span><b>"+val+"</b>"+(share==null?"":meter(share,cls))+"<small>"+sub+"</small></div>"}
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
function initial(name){return esc(String(name||"").trim().charAt(0)||"?")}
function scoreHtml(row){
  return"<div class=an-sc><b>"+pctTx(row.pct)+"</b><small>"+(row.tot==null?"គ្មានពិន្ទុ":r2s(row.tot)+"/"+r2s(row.T))+"</small></div>"+meter(row.pct||0,row.band);
}
function miniHtml(row){
  var d=row.diag,h="";
  if(!d||!d.tests.length)h="<span class=an-none-t>"+(row.loading?"⏳ កំពុងទាញលទ្ធផលតេស្ត…":"គ្មានលទ្ធផលតេស្តក្នុងខែនេះ")+"</span>";
  else if(!d.weak.length)h="<span class=an-none-t>គ្មានចំណុចណាក្រោម ៨០% ក្នុងតេស្ត</span>";
  else h=d.weak.slice(0,2).map(function(w){return"<span class='an-rn "+w.state+"'>"+esc(w.pt?ptLabel(w.g,w.ls,w.pt):lsName(w.g,w.ls,""))+"</span>"}).join("")+(d.weak.length>2?"<span class=an-rn>+"+kn(d.weak.length-2)+"</span>":"");
  if(row.exams.length)h+="<span class=an-rn>📄 ប្រឡងលើក្រដាស "+kn(row.exams.length)+"</span>";
  return h;
}
function rowHtml(row,i){
  var foc=S.focus&&S.focus.cls===row.cls&&S.focus.si===row.si;
  var topics=row.diag?row.diag.weak.map(function(w){return w.g+"|"+w.ls+"|"+w.pt}):[];
  return"<article class='an-r "+row.band+(foc?" an-focus":"")+"'"+(foc?" data-anfocus":"")+" data-anst="+row.si+" data-band="+row.band+" data-name='"+esc(row.name)+"' data-topics='"+esc(topics.join(" "))+"' style='--i:"+Math.min(i,12)+"'>"+
    "<div class=an-rh><i class=an-av aria-hidden=true>"+initial(row.name)+"</i><div class=an-nm><button type=button class=an-open data-anopen="+row.si+" aria-haspopup=dialog>"+esc(row.name)+"</button><small>"+esc(row.cls)+"</small></div><span class='an-b "+row.band+"'>"+BAND[row.band]+"</span></div>"+
    scoreHtml(row)+"<div class=an-mini>"+miniHtml(row)+"</div><span class=an-see aria-hidden=true>មើលលម្អិត ›</span></article>";
}
function listHtml(rows){return"<div class=an-list>"+rows.map(rowHtml).join("")+"</div>"}
function weakCard(G,loading){
  var t=G&&G.topic,l=G&&G.lesson,x=t||l,title="មេរៀន/ចំណុចខ្សោយជាងគេ (ពីតេស្ត)";
  if(!x)return kpi("weak","📌",title,"—",loading?"⏳ កំពុងទាញលទ្ធផលតេស្ត…":G&&G.took?"គ្មានសំណួរណាដែលឆ្លើយខុស ឬដឹងមេរៀន":"មិនទាន់មានលទ្ធផលតេស្តខែនេះ");
  function rate(z){return"ត្រូវ "+pctTx(z.right/z.total)+" ("+kn(z.right)+"/"+kn(z.total)+")"}
  return kpi("weak","📌",title,esc(t?ptLabel(t.g,t.ls,t.pt):lsName(l.g,l.ls,"")),
    (t?esc(lsName(t.g,t.ls,""))+" · "+rate(t):rate(l))+(t&&l?"<br>មេរៀនខ្សោយជាងគេ៖ "+esc(lsName(l.g,l.ls,""))+" · "+rate(l):""),x.right/x.total);
}
/* ---------- ក្រាហ្វិករង្វង់ ---------- */
function donutHtml(R){
  var segs=donutSegs(R.n),total=segs.reduce(function(a,s){return a+s.n},0),head="<div class='an-card an-donut'><h3 class=an-ct>ការបែងចែកកម្រិតសិស្ស</h3>";
  if(!total)return head+"<p class=note>ថ្នាក់នេះមិនទាន់មានសិស្សទេ។</p></div>";
  function tip(s){return BAND[s.k]+"\n"+kn(s.n)+" នាក់ · "+pctTx(s.pct/100)+" នៃថ្នាក់"}
  var many=segs.filter(function(s){return s.n}).length>1;
  var arcs=segs.filter(function(s){return s.n}).map(function(s){
    var len=Math.max(.5,s.pct-(many?.7:0));
    return"<circle class='an-seg "+s.k+"' cx=70 cy=70 r=54 pathLength=100 stroke-dasharray='"+len.toFixed(2)+" "+(100-len).toFixed(2)+"' stroke-dashoffset='"+(-s.off).toFixed(2)+"' transform='rotate(-90 70 70)' data-tip='"+esc(tip(s))+"'"+(s.k==="fail"||s.k==="avg"?" data-anpill="+s.k:"")+"></circle>";
  }).join("");
  var good=segs[2];
  var leg=segs.map(function(s){
    var link=(s.k==="fail"||s.k==="avg")&&s.n,tag=link?"button":"div";
    return"<"+tag+(link?" type=button data-anpill="+s.k:"")+" class='an-lg "+s.k+"' data-tip='"+esc(tip(s))+"'><i aria-hidden=true></i><span>"+BAND[s.k]+"</span><b>"+kn(s.n)+" នាក់</b></"+tag+">";
  }).join("");
  return head+"<div class=an-dwrap><svg viewBox='0 0 140 140' class=an-ring role=img aria-label='"+esc(segs.map(function(s){return BAND[s.k]+" "+kn(s.n)+" នាក់"}).join(" · "))+"'><circle class=an-track cx=70 cy=70 r=54></circle>"+arcs+
    "<text x=70 y=70 class=an-dn>"+pctTx(good.pct/100)+"</text><text x=70 y=90 class=an-dl>លទ្ធផលល្អ</text></svg><div class=an-lgs>"+leg+"</div></div></div>";
}
/* ---------- ក្រាហ្វិករបារតាមមេរៀន/ចំណុច ---------- */
var BARS=8;
function barsHtml(G,loading){
  var B=topicBars(G),head="<div class='an-card an-chart'><h3 class=an-ct>លទ្ធផលថ្នាក់តាមមេរៀន/ចំណុច <small>(តេស្តទី១ · ទី២ · ប្រឡងបិទ)</small></h3>";
  if(!B.length)return head+"<p class=note>"+(loading&&!G?"⏳ កំពុងទាញលទ្ធផលតេស្ត…":"មិនទាន់មានទិន្នន័យតេស្តសម្រាប់ថ្នាក់ និងខែនេះ")+"</p></div>";
  var show=S.allBars?B:B.slice(0,BARS);
  var h=show.map(function(b,i){
    var les=lsName(b.g,b.ls,""),pt=ptLabel(b.g,b.ls,b.pt);
    return"<button type=button class='an-hb "+b.state+"' data-antopic='"+esc(b.key)+"' aria-pressed=false style='--i:"+Math.min(i,12)+"' data-tip='"+esc(les+"\n"+pt+"\nត្រូវ "+kn(b.right)+"/"+kn(b.total)+" ("+pctTx(b.rate)+") · សិស្សក្រោម ៨០% "+kn(b.weakN)+" នាក់")+"'>"+
      "<span class=an-hl><b>"+esc(les)+"</b><small>"+esc(pt)+"</small></span>"+meter(b.rate,b.state)+"<span class=an-hv>"+pctTx(b.rate)+"</span></button>";
  }).join("");
  if(B.length>BARS)h+="<button type=button class=an-allbars data-anallbars>"+(S.allBars?"បង្ហាញតិចវិញ":"បង្ហាញទាំងអស់ ("+kn(B.length)+")")+"</button>";
  return head+"<p class=an-key><span class=fail>ក្រោម ៥០%</span><span class=review>៥០–៧៩%</span><span class=ok>៨០% ឡើង</span><span>ចុចលើរបារ ដើម្បីច្រោះសិស្ស</span></p><div class=an-hbs>"+h+"</div></div>";
}
/* ---------- ប៊ូតុងតម្រង + ស្វែងរកឈ្មោះ ---------- */
function toolsHtml(R){
  function pill(k,t,n){return"<button type=button class=an-pill data-anpill="+k+" aria-pressed=false>"+t+" <span>"+kn(n)+"</span></button>"}
  return"<div class=an-tools><div class=an-pills role=group aria-label='ច្រោះតាមស្ថានភាព'>"+pill("all","ទាំងអស់",R.need.length+R.inc.length)+pill("fail","🔴 បន្ទាន់",R.n.fail)+pill("avg","🟡 ពង្រឹងបន្ថែម",R.n.avg)+"</div>"+
    "<input type=search id=anQ placeholder='🔎 ស្វែងរកឈ្មោះសិស្ស' aria-label='ស្វែងរកឈ្មោះសិស្ស' autocomplete=off>"+
    "<button type=button class=an-chip data-anclear hidden></button></div>";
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
  S.ctx=null;
  if(!cl.length)return noClass();
  var R=report(cl,D?D.sc:[],S.mo,S.fmt,calcOf),w=R.weakest,Q=S.tq[tqKey()],loading=!Q||!!Q.busy;
  var G=Q&&Q.data?diagnose(cl[0],S.mo,Q.data.tests,MSIO.match):null;
  var rows={};
  R.need.concat(R.inc).forEach(function(x){x.diag=G?G.per[x.si]:null;x.loading=loading&&!G;rows[x.si]=x});
  S.ctx={rows:rows,G:G,R:R,cls:cl[0].n,total:cl[0].st.length};
  if(G&&S.topic&&!topicBars(G).some(function(b){return b.key===S.topic}))S.topic="";
  var total=R.n.fail+R.n.avg+R.n.good+R.n.inc;
  function share(n){return total?n/total:0}
  var h=pubBarHtml()+"<div class=an-kpis>"+
    kpi("fail","🔴","ត្រូវបំប៉នបន្ទាន់",kn(R.n.fail)+" នាក់","ពិន្ទុក្រោម ៥០%",share(R.n.fail))+
    kpi("avg","🟡","ត្រូវពង្រឹងបន្ថែម",kn(R.n.avg)+" នាក់","ពិន្ទុ ៥០% – ៧៩%",share(R.n.avg))+
    kpi("good","🟢","លទ្ធផលល្អ",kn(R.n.good)+" នាក់","ពិន្ទុ ៨០% ឡើង",share(R.n.good))+
    weakCard(G,loading)+"</div>";
  h+="<div class=an-viz>"+donutHtml(R)+barsHtml(G,loading)+"</div>";
  h+=testNote(G,Q);
  if(D&&D.err)h+="<p class=cxwarn>⚠️ "+esc(D.err)+"</p>";
  if(w)h+="<p class=note>📄 ប្រឡងទម្រង់បើក (លើក្រដាស) · ផ្នែកខ្សោយជាងគេ៖ <b>"+esc("រ៉ូម៉ាំង "+w.rns.join(", ")+" · "+lsName(w.pg,w.ls,w.nm))+"</b> · ធ្លាក់ "+kn(w.fail)+"/"+kn(w.n)+" ("+pctTx(w.rate)+")</p>";
  if(R.n.good)h+="<p class=an-good>✅ សិស្ស "+kn(R.n.good)+" នាក់ទទួលបានលទ្ធផលល្អ (៨០% ឡើង) មិនចាំបាច់បំប៉នទេ។</p>";
  if(R.need.length||R.inc.length)h+=toolsHtml(R)+"<p class=note data-annone hidden>រកមិនឃើញសិស្សដែលត្រូវនឹងតម្រងនេះទេ។</p>";
  h+=R.need.length?"<div data-anneed><h3 class=an-h>សិស្សត្រូវបំប៉ន ("+kn(R.need.length)+" នាក់) · ករណីបន្ទាន់នៅខាងលើ</h3>"+listHtml(R.need)+"</div>"
    :"<p class=note>មិនមានសិស្សក្រោម ៨០% ដែលមានពិន្ទុពេញលេញក្នុងខែនេះទេ។</p>";
  if(R.inc.length){
    /* មុនប្រឡងចប់ សិស្សភាគច្រើននៅ «មិនទាន់ពេញលេញ» → បើកបញ្ជីនេះ បើគ្មានបញ្ជីខាងលើ តែមានលទ្ធផលតេស្ត */
    var open=(S.incOpen==null?!R.need.length&&!!(G&&G.took):S.incOpen)||(S.focus&&R.inc.some(function(x){return x.cls===S.focus.cls&&x.si===S.focus.si}));
    h+="<details class=an-inc"+(open?" open":"")+"><summary>⏳ មិនទាន់ពេញលេញ ("+kn(R.inc.length)+" នាក់) — ពិន្ទុប្រចាំខែខ្វះផ្នែកខ្លះ ដូច្នេះមិនទាន់ដាក់ក្រុម</summary>"+listHtml(R.inc)+"</details>";
  }
  return h;
}
/* តម្រងធ្វើលើ DOM ផ្ទាល់ (មិនគូរឡើងវិញ → ប្រអប់ស្វែងរកមិនបាត់ focus) */
function applyFilter(){
  var el=box(),q=el.querySelector("#anQ");if(!q)return;
  if(q.value!==S.q)q.value=S.q;
  var f={pill:S.pill,q:S.q,topic:S.topic},need=0,inc=0,on=S.pill!=="all"||!!S.q.trim()||!!S.topic;
  [].forEach.call(el.querySelectorAll(".an-r[data-anst]"),function(a){
    var ok=matchRow({band:a.dataset.band,name:a.dataset.name,topics:a.dataset.topics?a.dataset.topics.split(" "):[]},f);
    a.hidden=!ok;if(ok){if(a.closest(".an-inc"))inc++;else need++}
  });
  [].forEach.call(el.querySelectorAll(".an-pill"),function(b){b.setAttribute("aria-pressed",String(b.dataset.anpill===S.pill))});
  var label="";
  [].forEach.call(el.querySelectorAll(".an-hb"),function(b){var sel=b.dataset.antopic===S.topic;b.setAttribute("aria-pressed",String(sel));if(sel)label=b.querySelector(".an-hl small").textContent+" · "+b.querySelector(".an-hl b").textContent});
  var chip=el.querySelector("[data-anclear]");
  chip.hidden=!S.topic;
  if(S.topic){var p=S.topic.split("|");chip.textContent="✕ "+(label||ptLabel(+p[0],+p[1],+p[2])+" · "+lsName(+p[0],+p[1],""))}
  var sec=el.querySelector("[data-anneed]"),det=el.querySelector(".an-inc");
  if(sec)sec.hidden=on&&!need;
  if(det){det.hidden=on&&!inc;if(on&&!need&&inc&&!det.open)det.open=true}
  el.querySelector("[data-annone]").hidden=!on||need+inc>0;
}

/* ---------- ផ្ទាំងអណ្តែតព័ត៌មានសិស្ស ---------- */
function monthName(mo){return"ខែ"+M[+mo.slice(5)-1]+" ឆ្នាំ"+kn(mo.slice(0,4))}
function compareHtml(row){
  var G=S.ctx.G,L=lessonCompare(row.diag&&row.diag.all,G&&G.topics);
  if(!L.length)return"<p class=note style='margin:0'>"+(row.loading?"⏳ កំពុងទាញលទ្ធផលតេស្ត…":"មិនទាន់មានលទ្ធផលតេស្ត ដើម្បីប្រៀបធៀបទេ")+"</p>";
  function line(t,p,cls){return"<div class=an-cl><span>"+t+"</span>"+meter(p,cls)+"<b>"+pctTx(p)+"</b></div>"}
  return L.map(function(x){return"<div class=an-cmp><div class=an-cn>"+esc(lsName(x.g,x.ls,""))+" <small>(ត្រូវ "+kn(x.right)+"/"+kn(x.total)+")</small></div>"+line("សិស្ស",x.rate,secState(x.right,x.total))+(x.avg==null?"":line("មធ្យមថ្នាក់",x.avg,"cls"))+"</div>"}).join("");
}
function modalHtml(row){
  return"<div class='an-mh "+row.band+"'><i class=an-av aria-hidden=true>"+initial(row.name)+"</i><div class=an-mt><h3 id=anDlgT>"+esc(row.name)+"</h3><small>"+esc(row.cls)+" · "+esc(monthName(S.mo))+"</small></div><button type=button class=an-x data-anclose aria-label='បិទ'>✕</button></div>"+
    "<div class=an-mb><div class=an-ms>"+scoreHtml(row)+"<span class='an-b "+row.band+"'>"+BAND[row.band]+"</span></div>"+
    "<h4>ប្រៀបធៀបនឹងមធ្យមថ្នាក់ តាមមេរៀន</h4>"+compareHtml(row)+
    "<h4>តេស្ត និងចំណុចត្រូវបំប៉ន</h4>"+testHtml(row.diag,row.loading)+
    (row.exams.length?"<h4>📄 ប្រឡងទម្រង់បើក (លើក្រដាស)</h4>"+row.exams.map(weakHtml).join(""):"")+"</div>"+
    "<div class=an-mf><button type=button class=primary data-ancopy>📋 ចម្លងមតិកែលម្អ</button>"+keyButtons(row)+"<button type=button data-anlink title='តំណបម្រុង៖ លទ្ធផលនៅក្នុងតំណផ្ទាល់ (មិនបាច់បង្ហោះ)'>📲 ចម្លងតំណ (មិនបាច់បង្ហោះ)</button><button type=button data-anprint>🖨️ របាយការណ៍សិស្ស (A4)</button><button type=button data-anclose>បិទ</button></div>";
}
function feedbackOf(row){
  var d=row.diag,weak=[];
  function link(pg,ls,state,pt){return new URL(practiceUrl(pg,ls,state,pt),location.href).href}
  ((d&&d.weak)||[]).slice(0,5).forEach(function(w){weak.push({label:lsName(w.g,w.ls,"")+(w.pt?" — "+ptLabel(w.g,w.ls,w.pt):"")+" (ត្រូវ "+kn(w.right)+"/"+kn(w.total)+")",url:link(w.g,w.ls,w.state,w.pt)})});
  row.exams.forEach(function(x){x.weak.slice(0,3).forEach(function(w){weak.push({label:"ប្រឡងលើក្រដាស រ៉ូម៉ាំង "+w.rn+" · "+lsName(x.doc.pg,w.ls,w.nm)+" ("+r2s(w.v)+"/"+r2s(w.pts)+")",url:link(x.doc.pg,w.ls,w.state,0)})})});
  return feedbackText({name:row.name,cls:row.cls,month:monthName(S.mo),
    score:row.band==="inc"||row.pct==null?"":pctTx(row.pct)+" ("+r2s(row.tot)+"/"+r2s(row.T)+")",status:BAND[row.band],
    tests:((d&&d.tests)||[]).map(function(t){return TK[t.kind]+" "+kn(t.right)+"/"+kn(t.total)}),weak:weak});
}
/* ---------- 🖨️ របាយការណ៍ផ្លូវការ A4 ---------- */
function teacherName(){var t=data.filter(function(x){return x.id===S.tid})[0];return t?t.name:(who&&who.name)||""}
function rptBase(){
  var I=inf(),d=new Date();
  return{school:I.school,year:I.year,logo:typeof LOGOBT==="function"?LOGOBT():"",subject:"គណិតវិទ្យា",teacher:teacherName(),cls:S.ctx.cls,month:monthName(S.mo),
    foot:{teacher:teacherName(),sig:window.SCHX?SCHX.getSig(S.tid):"",lunar:window.KhCal?KhCal.fmt(d.getFullYear(),d.getMonth()+1,d.getDate()):"",
      date:"ថ្ងៃទី "+kn(d.getDate())+" ខែ "+M[d.getMonth()]+" ឆ្នាំ"+kn(d.getFullYear())}};
}
function scoreText(row){return row.pct==null?"—":pctTx(row.pct)+(row.band==="inc"?" (បណ្ដោះអាសន្ន)":"")}
function weakLabels(row){
  var L=((row.diag&&row.diag.weak)||[]).slice(0,3).map(function(w){return lsName(w.g,w.ls,"")+(w.pt?" — "+ptLabel(w.g,w.ls,w.pt):"")});
  row.exams.forEach(function(x){x.weak.slice(0,2).forEach(function(w){L.push("ក្រដាស "+w.rn+" · "+lsName(x.doc.pg,w.ls,w.nm))})});
  return L;
}
function classData(){
  var X=S.ctx,R=X.R,G=X.G,total=R.n.fail+R.n.avg+R.n.good+R.n.inc,w=R.weakest;
  return Object.assign(rptBase(),{total:total,
    counts:["fail","avg","good","inc"].map(function(k){return{label:BAND[k],n:R.n[k],pct:pctTx(total?R.n[k]/total:0)}}),
    sources:((G&&G.used)||[]).map(function(t){return TK[t.kind]+" «"+t.title+"»"}),hasTests:!!(G&&G.took),
    topics:topicBars(G).filter(function(b){return b.state!=="ok"}).map(function(b){return{lesson:lsName(b.g,b.ls,""),point:ptLabel(b.g,b.ls,b.pt),right:b.right,total:b.total,rate:pctTx(b.rate),weakN:b.weakN}}),
    paper:w?"រ៉ូម៉ាំង "+w.rns.join(", ")+" · "+lsName(w.pg,w.ls,w.nm)+" · ធ្លាក់ "+kn(w.fail)+"/"+kn(w.n):"",
    need:R.need.map(function(r){return{name:r.name,score:scoreText(r),status:BAND[r.band],weak:weakLabels(r)}}),
    inc:R.inc.map(function(r){return r.name})});
}
function studentData(row){
  var c=classes()[0],s=c&&c.st[row.si],d=row.diag;
  return Object.assign(rptBase(),{name:row.name,id:(s&&s.id)||"",status:BAND[row.band],
    score:row.pct==null?"មិនទាន់មានពិន្ទុ":scoreText(row)+" · "+r2s(row.tot)+"/"+r2s(row.T),
    tests:((d&&d.tests)||[]).map(function(t){return{kind:TK[t.kind],title:t.title,right:t.right,total:t.total}}),
    lessons:lessonCompare(d&&d.all,S.ctx.G&&S.ctx.G.topics).map(function(x){return{lesson:lsName(x.g,x.ls,""),right:x.right,total:x.total,rate:pctTx(x.rate),avg:pctTx(x.avg)}}),
    weak:((d&&d.weak)||[]).map(function(w){return{lesson:lsName(w.g,w.ls,""),point:ptLabel(w.g,w.ls,w.pt),right:w.right,total:w.total,state:w.state}}),
    paper:row.exams.map(function(x){return{title:x.doc.t||"វិញ្ញាសា",items:x.weak.map(function(w){return{rn:w.rn,lesson:lsName(x.doc.pg,w.ls,w.nm),score:r2s(w.v)+"/"+r2s(w.pts),state:w.state}})}})});
}
/* លទ្ធផលតេស្ត/ពិន្ទុក្រដាសមិនទាន់មកដល់ ឬអានមិនបាន → កុំបោះពុម្ពរបាយការណ៍ខ្វះដោយស្ងាត់ */
function rptReady(ask){
  var Q=S.tq[tqKey()],D=S.data[S.tid];
  if(!D||!Q||(Q.busy&&!Q.data)){alert("កំពុងទាញទិន្នន័យ… សូមរង់ចាំបន្តិច រួចចុចម្ដងទៀត។");return false}
  var err=Q.err||D.err;
  return!err||confirm("⚠️ "+err+"\n\n"+(ask||"របាយការណ៍អាចខ្វះទិន្នន័យ។ បន្តបោះពុម្ពទេ?"));
}
/* ---------- 📲 តំណលទ្ធផលសម្រាប់ App សិស្ស ---------- */
/* ទិន្នន័យតែរបស់សិស្សម្នាក់នេះ (គ្មានអត្តលេខ · គ្មានហត្ថលេខា) · go = ផ្នែកក្រោយ # នៃ practiceUrl */
function linkData(row,G){
  var d=row.diag,inc=row.band==="inc";
  function p(x){return x==null?null:Math.floor(x*100+1e-6)}
  function go(g,ls,state,pt){return practiceUrl(g,ls,state,pt).split("#")[1]}
  return{v:1,name:row.name,cls:row.cls,mo:S.mo,teacher:teacherName(),band:row.band,status:BAND[row.band],
    pct:inc?null:p(row.pct),score:inc||row.pct==null?"":r2s(row.tot)+"/"+r2s(row.T),
    tests:((d&&d.tests)||[]).map(function(t){return{kind:TK[t.kind],title:t.title,right:t.right,total:t.total}}),
    lessons:lessonCompare(d&&d.all,G&&G.topics).map(function(x){return{lesson:lsName(x.g,x.ls,""),right:x.right,total:x.total,rate:p(x.rate),avg:p(x.avg)}}),
    weak:((d&&d.weak)||[]).map(function(w){return{lesson:lsName(w.g,w.ls,""),point:w.pt?ptLabel(w.g,w.ls,w.pt):"",right:w.right,total:w.total,state:w.state,go:go(w.g,w.ls,w.state,w.pt)}}),
    paper:row.exams.map(function(x){return{title:x.doc.t||"វិញ្ញាសា",items:x.weak.map(function(w){return{rn:w.rn,lesson:lsName(x.doc.pg,w.ls,w.nm),score:r2s(w.v)+"/"+r2s(w.pts),state:w.state,go:go(x.doc.pg,w.ls,w.state,0)}})}})};
}
/* Safari អនុញ្ញាតចម្លងតែក្នុងពេលចុច → ប្រគល់ Promise ទៅ ClipboardItem ភ្លាម (មិនរង់ចាំការបង្រួមជាមុន) */
function copyLater(textP){
  var cb=navigator.clipboard;
  if(cb&&cb.write&&window.ClipboardItem){
    try{return cb.write([new ClipboardItem({"text/plain":textP.then(function(t){return new Blob([t],{type:"text/plain"})})})])}catch(e){}
  }
  return textP.then(function(t){if(!cb)throw new Error("noclip");return cb.writeText(t)});
}
function sendLink(btn){
  var row=openRow();if(!row||!rptReady("តំណអាចខ្វះទិន្នន័យ។ បន្តចម្លងទេ?"))return;
  if(!window.STL){alert("មិនអាចផ្ទុកឯកសារបង្កើតតំណបានទេ · សូម Refresh ទំព័រ");return}
  var o=linkData(row,S.ctx.G),base=appUrl();
  var textP=STL.pack(o).then(function(code){return STL.message(o,base+"#r="+code)});
  copyLater(textP).then(function(){btn.textContent="✅ បានចម្លង · បិទភ្ជាប់ក្នុង Telegram"},function(){
    textP.then(function(t){window.prompt("ចម្លងអត្ថបទនេះ ផ្ញើទៅសិស្ស៖",t)},function(){alert("មិនអាចបង្កើតតំណបានទេ")});
  });
}
/* ===================== ☁️ បង្ហោះទៅ App សិស្ស · 🔑 កូដ (stcloud.js) ===================== */
function appUrl(){return new URL("student.html",location.href).href.split(/[?#]/)[0]}
function loadKeys(){
  var tid=S.tid;if(S.view!=="an"||!tid||!window.STC||!window.FB||!window.db||!canEdit(tid))return;
  var k=S.keys[tid];if(k&&(k.busy||Date.now()-k.at<(k.err?30000:300000)))return;
  var mine=S.keys[tid]={busy:1,at:Date.now(),K:k&&k.K,err:""};
  function done(v){if(S.keys[tid]!==mine)return;S.keys[tid]=v;if(!$("p24").hidden)render()}
  STC.load(tid).then(function(K){done({at:Date.now(),K:K,err:""})},function(e){console.warn("stkey:",e&&e.code||e);done({at:Date.now(),K:null,err:STC.errText(e)})});
}
function setKeys(tid,K){S.keys[tid]={at:Date.now(),K:K,err:""}}
/* បញ្ជីសិស្សសម្រាប់ផ្គូផ្គងកូដ · គ្មានឈ្មោះ ឬ ID/ឈ្មោះជាន់គ្នា → មិនមានកូដ */
function rosterOf(c){
  var sh=sharedKeys(c);
  return c.st.filter(function(s){return String(s.n||"").trim()&&!sh[keyOf(s)]}).map(function(s){return{key:keyOf(s),name:String(s.n).trim(),pk:(s.pk||[]).slice()}});
}
function rostersAll(){
  var out={};classesAll().forEach(function(c){var m=out[c.n]={};c.st.forEach(function(s){m[keyOf(s)]=s.n})});return out;
}
function matchCodes(K,c){return STC.assign(STC.copy(K),{cls:c.n,roster:rosterOf(c),rosters:rostersAll(),make:false}).codes}
/* លទ្ធផលរបស់សិស្សគ្រប់រូបក្នុងថ្នាក់ (គ្រប់ទម្រង់ប្រឡង ទោះតម្រងកំពុងជ្រើសអ្វីក៏ដោយ)
   → {wait} | {err} | {items:[{key,rec,inc}], dup, noname} */
function pubData(){
  var c=classes()[0],D=S.data[S.tid],Q=S.tq[tqKey()];
  if(!c||!D||!Q||(!Q.data&&(Q.busy||!Q.err)))return{wait:true};
  if(D.err||Q.err||!Q.data)return{err:D.err||Q.err||"មិនអាចទាញលទ្ធផលតេស្តបានទេ"};
  var R=report([c],D.sc,S.mo,"all",calcOf),G=diagnose(c,S.mo,Q.data.tests,MSIO.match),sh=sharedKeys(c),out={items:[],dup:0,noname:0};
  R.need.concat(R.inc,R.good).sort(function(a,b){return a.si-b.si}).forEach(function(x){
    if(!String(x.name||"").trim()){out.noname++;return}
    if(sh[x.key]){out.dup++;return}
    x.diag=G.per[x.si];x.name=String(x.name).trim();
    var rec=STL.clean(linkData(x,G));
    if(rec)out.items.push({key:x.key,rec:rec,inc:x.band==="inc"});
  });
  return out;
}
function dateTx(iso){var d=new Date(iso);return isNaN(d)?"":kn(d.getDate())+" "+M[d.getMonth()]+" ម៉ោង "+kn(d.getHours()+":"+("0"+d.getMinutes()).slice(-2))}
function pubBarHtml(){
  var c=classes()[0];
  if(!window.STC||!window.STL||!c||!c.st.length||!canEdit(S.tid))return"";
  var k=S.keys[S.tid],st=null,line,cls="",P=null;
  if(S.pub)line="⏳ "+esc(S.pub);
  else if(k&&k.err){line="⚠️ "+esc(k.err);cls="warn"}
  else if(!k||!k.K)line="⏳ កំពុងពិនិត្យស្ថានភាព…";
  else{
    if(k.K.p[STC.pubKey(c.n,S.mo)])P=pubData();
    var items=P&&P.items;
    st=STC.status(k.K,c.n,S.mo,items||null,items?matchCodes(k.K,c):{});
    if(st.state==="none")line="មិនទាន់បង្ហោះលទ្ធផលខែនេះទេ";
    else if(st.state==="partial"){line="⚠️ ការបង្ហោះលើកមុនមិនទាន់ចប់ · សូមចុចបង្ហោះម្ដងទៀត";cls="warn"}
    else if(st.state==="changed"){line="⚠️ ពិន្ទុបានប្ដូរក្រោយពេលបង្ហោះ ("+kn(st.diff)+" នាក់) · សិស្សនៅឃើញលទ្ធផលចាស់ · សូមបង្ហោះម្ដងទៀត";cls="warn"}
    else{line="✅ បានបង្ហោះ "+kn(st.n)+" នាក់ · "+esc(dateTx(st.at))+(items?"":P&&P.err?" · មិនអាចផ្ទៀងផ្ទាត់ពិន្ទុបានទេ":" · កំពុងផ្ទៀងផ្ទាត់…");cls=items?"ok":""}
  }
  var dis=S.pub?" disabled":"",has=st&&st.state!=="none";
  return"<div class='an-card an-pub "+cls+"'><div class=an-pubs><h3 class=an-ct>📲 App សិស្ស <small>"+esc(c.n)+" · "+esc(monthName(S.mo))+"</small></h3><p class=an-pubst role=status>"+line+"</p></div>"+
    "<div class=an-pubb><button type=button class=primary data-anpub=go"+dis+">☁️ "+(has?"បង្ហោះម្ដងទៀត":"បង្ហោះលទ្ធផលទៅ App សិស្ស")+"</button><button type=button data-anpub=codes"+dis+">🔑 កូដសិស្ស</button>"+
    (has?"<button type=button data-anpub=del"+dis+">ដកការបង្ហោះ</button>":"")+"</div></div>";
}
/* ID ដដែល តែឈ្មោះផ្សេងពីកូដដែលមានស្រាប់ → សួរគ្រូម្នាក់ម្ដងៗ */
function askConflicts(K,cls,roster,rosters){
  var ans={};
  STC.assign(STC.copy(K),{cls:cls,roster:roster,rosters:rosters,make:false}).conflicts.forEach(function(x){
    ans[x.key]=confirm("⚠️ "+(x.key.indexOf("i:")===0?"អត្តលេខ "+x.key.slice(2):"សិស្ស")+" ថ្នាក់ "+cls+"\n\nកូដចាស់ជារបស់៖ "+x.old+"\nឥឡូវឈ្មោះ៖ "+x.name+"\n\n"+
      "OK = មនុស្សតែមួយ (គ្រាន់តែកែឈ្មោះ) → ប្រើកូដដដែល\nCancel = សិស្សផ្សេង → បង្កើតកូដថ្មី");
  });
  return ans;
}
function busyPub(t){S.pub=t;render()}
function pubFail(tid,e){console.warn("publish:",e&&e.code||e);delete S.keys[tid];S.pub="";render();alert("⚠️ "+STC.errText(e))}
/* អាន stkey ថ្មី រួចសួរអំពីឈ្មោះដែលមិនត្រូវគ្នា → {tid,cls,roster,rosters,answers} */
function prepare(){
  var c=classes()[0],a={tid:S.tid,cls:c.n,mo:S.mo,roster:rosterOf(c),rosters:rostersAll()};
  return STC.load(a.tid).then(function(K){a.K=K;return a});
}
function publish(){
  var c=classes()[0];if(!c||S.pub||!canEdit(S.tid))return;
  var P=pubData();
  if(P.wait){alert("កំពុងទាញទិន្នន័យ… សូមរង់ចាំបន្តិច រួចចុចម្ដងទៀត។");return}
  if(P.err){alert("⚠️ "+P.err+"\n\nមិនបានបង្ហោះទេ ព្រោះទិន្នន័យមិនពេញលេញ។ ចុច «🔄 ទាញទិន្នន័យថ្មី» រួចសាកម្ដងទៀត។");return}
  if(!P.items.length){alert("គ្មានសិស្សដែលអាចបង្ហោះបានទេ (ត្រូវមានឈ្មោះ និងអត្តលេខមិនជាន់គ្នា)។");return}
  var tid=S.tid,mo=S.mo,inc=P.items.filter(function(i){return i.inc}).length;
  busyPub("កំពុងពិនិត្យកូដ…");
  prepare().then(function(a){
    a.answers=askConflicts(a.K,a.cls,a.roster,a.rosters);a.mo=mo;a.items=P.items;
    if(!confirm("បង្ហោះលទ្ធផល "+monthName(mo)+" ថ្នាក់ "+a.cls+" ទៅ App សិស្ស?\n\n• សិស្ស "+kn(P.items.length)+" នាក់ (ម្នាក់ឃើញតែលទ្ធផលខ្លួនឯង)"+
      (inc?"\n• ក្នុងនោះ "+kn(inc)+" នាក់ពិន្ទុមិនទាន់ពេញលេញ":"")+
      (P.dup?"\n• រំលង "+kn(P.dup)+" នាក់ (អត្តលេខ/ឈ្មោះជាន់គ្នា)":"")+
      (P.noname?"\n• រំលង "+kn(P.noname)+" នាក់ (គ្មានឈ្មោះ)":""))){S.pub="";render();return}
    busyPub("កំពុងបង្ហោះ…");
    return STC.publish(a,function(n,all){busyPub("កំពុងបង្ហោះ "+kn(n)+"/"+kn(all))}).then(function(n){
      delete S.keys[tid];S.pub="";render();notify("បានបង្ហោះលទ្ធផល "+kn(n)+" នាក់");
    });
  }).catch(function(e){pubFail(tid,e)});
}
function unpublish(){
  var c=classes()[0];if(!c||S.pub||!canEdit(S.tid))return;
  var tid=S.tid,mo=S.mo,cls=c.n;
  if(!confirm("ដកលទ្ធផល "+monthName(mo)+" ថ្នាក់ "+cls+" ចេញពី App សិស្ស?\n\nទូរស័ព្ទដែលបានទាញរួចហើយ នៅតែឃើញ រហូតដល់វាភ្ជាប់អ៊ីនធឺណិតម្ដងទៀត។"))return;
  busyPub("កំពុងដកចេញ…");
  STC.unpublish(tid,cls,mo).then(function(){delete S.keys[tid];S.pub="";render();notify("បានដកការបង្ហោះ")}).catch(function(e){pubFail(tid,e)});
}
/* ---------- 🔑 ផ្ទាំងកូដសិស្ស ---------- */
var KD=null;
function codeList(){
  var X=S.codes,k=X&&S.keys[X.tid];if(!k||!k.K)return[];
  var c=classOf(X.tid,X.cls);if(!c)return[];
  var codes=STC.assign(STC.copy(k.K),{cls:X.cls,roster:rosterOf(c),rosters:rostersAll(),make:false}).codes;
  return rosterOf(c).filter(function(s){return codes[s.key]}).map(function(s){return{key:s.key,name:s.name,code:codes[s.key]}});
}
function qrFor(list){
  return Promise.all(list.map(function(x){
    return(typeof lpQData==="function"?lpQData(appUrl()+"#k="+x.code):Promise.resolve("")).then(function(q){x.qr=q;return x});
  }));
}
function paintCodes(){
  var X=S.codes,L=codeList(),c=classOf(X.tid,X.cls),skip=c?c.st.length-L.length:0;
  KD.innerHTML="<div class=an-mh><div class=an-mt><h3 id=anKeysT>🔑 កូដសិស្ស · "+esc(X.cls)+"</h3><small>កូដអចិន្ត្រៃយ៍ · សិស្សវាយម្ដងគត់ · ចែកម្នាក់មួយ</small></div><button type=button class=an-x data-anclose aria-label='បិទ'>✕</button></div>"+
    "<div class=an-mb>"+(skip?"<p class=cxwarn>⚠️ សិស្ស "+kn(skip)+" នាក់គ្មានកូដ (គ្មានឈ្មោះ ឬអត្តលេខ/ឈ្មោះជាន់គ្នា)</p>":"")+
    "<ol class=an-codes>"+L.map(function(x){return"<li><span class=an-cnm>"+esc(x.name)+"</span><code>"+STL.fmtCode(x.code)+"</code><span class=an-cbt><button type=button data-kcopy='"+x.code+"' title='ចម្លងសារសម្រាប់ផ្ញើសិស្ស' aria-label='"+esc("ចម្លងកូដ "+x.name)+"'>📋</button><button type=button data-knew='"+x.code+"' title='ចេញកូដថ្មី (កូដចាស់ឈប់ប្រើ)' aria-label='"+esc("កូដថ្មី "+x.name)+"'>♻️</button></span></li>"}).join("")+"</ol></div>"+
    "<div class=an-mf><button type=button class=primary data-kprint>🖨️ បោះពុម្ពក្រដាសកូដ (A4)</button><button type=button data-anclose>បិទ</button></div>";
}
function codesDialog(){
  if(KD)return KD;
  KD=document.createElement("dialog");KD.id="anKeys";KD.setAttribute("aria-labelledby","anKeysT");document.body.appendChild(KD);
  KD.addEventListener("click",function(e){
    if(e.target===KD||e.target.closest("[data-anclose]")){KD.close();return}
    var b=e.target.closest("[data-kcopy]");
    if(b){var x=codeList().filter(function(z){return z.code===b.dataset.kcopy})[0];if(x)copyCode(b,x.name,S.codes.cls,x.code,"✅");return}
    b=e.target.closest("[data-knew]");
    if(b){var y=codeList().filter(function(z){return z.code===b.dataset.knew})[0];if(y)newCodeFor(S.codes.tid,y.name,y.code);return}
    if(e.target.closest("[data-kprint]"))printSlips();
  });
  return KD;
}
function openCodes(){
  var c=classes()[0];if(!c||S.pub||!canEdit(S.tid))return;
  if(!rosterOf(c).length){alert("គ្មានសិស្សដែលអាចចេញកូដបានទេ។");return}
  var tid=S.tid;
  busyPub("កំពុងរៀបចំកូដ…");
  prepare().then(function(a){
    a.answers=askConflicts(a.K,a.cls,a.roster,a.rosters);
    return STC.ensure(a).then(function(x){
      setKeys(tid,x.K);S.pub="";S.codes={tid:tid,cls:a.cls};render();
      codesDialog();paintCodes();if(!KD.open)KD.showModal();
      qrFor(codeList());   /* រៀបចំ QR ជាមុន */
    });
  }).catch(function(e){pubFail(tid,e)});
}
function printSlips(){
  var L=codeList(),cls=S.codes.cls;if(!L.length)return;
  qrFor(L).then(function(list){
    if(list.some(function(x){return!x.qr})&&!confirm("មិនអាចបង្កើត QR បានទេ (ត្រូវការអ៊ីនធឺណិត)។ បោះពុម្ពដោយគ្មាន QR?"))return;
    var h=STC.slipsHtml({school:inf().school,cls:cls,url:appUrl(),list:list});
    KD.close();printDoc(h);
  });
}
function copyCode(btn,name,cls,code,done){
  var t=STL.codeMessage(name,cls,code,appUrl());
  copyLater(Promise.resolve(t)).then(function(){btn.textContent=done},function(){window.prompt("ចម្លងអត្ថបទនេះ ផ្ញើទៅសិស្ស៖",t)});
}
function newCodeFor(tid,name,code){
  if(S.pub||!canEdit(tid))return;
  if(!confirm("ចេញកូដថ្មីសម្រាប់ "+name+"?\n\nកូដចាស់ និងក្រដាសកូដចាស់ នឹងឈប់ប្រើបាន។ សិស្សត្រូវវាយកូដថ្មី។"))return;
  busyPub("កំពុងចេញកូដថ្មី…");
  STC.reissue(tid,code).then(function(r){
    return STC.load(tid).then(function(K){
      setKeys(tid,K);S.pub="";render();
      if(KD&&KD.open)paintCodes();
      if(!r.oldGone)alert("⚠️ បានចេញកូដថ្មី "+STL.fmtCode(r.code)+" ប៉ុន្តែមិនទាន់លុបកូដចាស់បានទេ · សូមពិនិត្យអ៊ីនធឺណិត រួចចុច «🔑 កូដសិស្ស» ម្ដងទៀត");
      else if(!r.copied)alert("បានចេញកូដថ្មី "+STL.fmtCode(r.code)+" · សូមចុច «☁️ បង្ហោះម្ដងទៀត» ដើម្បីដាក់លទ្ធផលទៅកូដថ្មី");
      else notify("កូដថ្មី៖ "+STL.fmtCode(r.code));
    });
  }).catch(function(e){pubFail(tid,e)});
}
function rowCode(row){
  var k=S.keys[S.tid],c=classes()[0];
  return window.STC&&k&&k.K&&c?matchCodes(k.K,c)[row.key]||"":"";
}
function keyButtons(row){
  if(!window.STC||!window.STL||!canEdit(S.tid))return"";
  if(!rowCode(row))return"";
  return"<button type=button data-ancode>🔑 ចម្លងកូដសិស្ស</button><button type=button data-annewcode>♻️ កូដថ្មី</button>";
}
/* ហ្វុងរួចរាល់ → ហៅភ្លាមក្នុង click (Safari) · មិនទាន់ → រង់ចាំហ្វុង */
function printDoc(h){
  hideTip();
  if(typeof FONTS_READY!=="undefined"&&FONTS_READY||!window.SCHX)doPrint(h);
  else SCHX.fontsOk().then(function(){doPrint(h)});
}
function printClass(){
  if(!S.ctx||S.view!=="an"){alert("សូមជ្រើសថ្នាក់ដែលមានសិស្សជាមុន។");return}
  if(!S.ctx.total){alert("ថ្នាក់នេះមិនទាន់មានសិស្សទេ។");return}
  if(rptReady())printDoc(classReportHtml(classData()));
}
function printStudent(){
  var row=openRow();if(!row||!rptReady())return;
  var h=studentReportHtml(studentData(row));
  DLG.close();   /* <dialog> modal នៅស្រទាប់លើបង្អស់ → បាំងផ្ទាំងជ្រើស PDF/បោះពុម្ព */
  printDoc(h);
}
var DLG=null;
function openRow(){var o=S.open;return o&&S.ctx&&S.ctx.cls===o.cls?S.ctx.rows[o.si]||null:null}
function dialog(){
  if(DLG)return DLG;
  DLG=document.createElement("dialog");DLG.id="anDlg";DLG.setAttribute("aria-labelledby","anDlgT");document.body.appendChild(DLG);
  DLG.addEventListener("click",function(e){
    if(e.target===DLG||e.target.closest("[data-anclose]")){DLG.close();return}
    if(e.target.closest("[data-anprint]")){printStudent();return}
    var l=e.target.closest("[data-anlink]");if(l){sendLink(l);return}
    var kc=e.target.closest("[data-ancode]"),kr=openRow();
    if(kc){if(kr&&rowCode(kr))copyCode(kc,kr.name,kr.cls,rowCode(kr),"✅ បានចម្លងកូដ");return}
    if(e.target.closest("[data-annewcode]")){if(kr&&rowCode(kr))newCodeFor(S.tid,kr.name,rowCode(kr));return}
    var b=e.target.closest("[data-ancopy]"),row=b&&openRow();if(!row)return;
    var t=feedbackOf(row);
    function done(){b.textContent="✅ បានចម្លងរួច"}
    function manual(){window.prompt("ចម្លងអត្ថបទនេះ៖",t)}
    if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,manual);else manual();
  });
  DLG.addEventListener("close",function(){S.open=null});
  return DLG;
}
function openStudent(si){
  if(!S.ctx||!S.ctx.rows[si])return;
  S.open={cls:S.ctx.cls,si:si};hideTip();
  var d=dialog(),h=modalHtml(S.ctx.rows[si]);d._h=h;d.innerHTML=h;
  if(!d.open)d.showModal();
}
/* ទិន្នន័យ Cloud ប្ដូរពេលផ្ទាំងកំពុងបើក → ធ្វើបច្ចុប្បន្នភាព (មិនប្ដូរ = មិនប៉ះ) */
function syncModal(){
  if(!DLG||!DLG.open)return;
  var row=openRow();if(!row){DLG.close();return}
  var h=modalHtml(row);if(DLG._h===h)return;
  var b=DLG.querySelector(".an-mb"),top=b?b.scrollTop:0;
  DLG._h=h;DLG.innerHTML=h;
  b=DLG.querySelector(".an-mb");if(b)b.scrollTop=top;
}
/* ---------- ព័ត៌មានពេលដាក់ cursor លើក្រាហ្វិក ---------- */
var TIP=null;
function hideTip(){if(TIP)TIP.hidden=true}
function showTip(t,x,y){
  if(!TIP){TIP=document.createElement("div");TIP.id="anTip";TIP.setAttribute("role","tooltip");document.body.appendChild(TIP)}
  TIP.textContent=t.getAttribute("data-tip");TIP.hidden=false;
  var w=TIP.offsetWidth,h=TIP.offsetHeight,vw=document.documentElement.clientWidth;
  TIP.style.left=Math.max(8,Math.min(x-w/2,vw-w-8))+"px";
  TIP.style.top=(y-h-14<8?y+18:y-h-14)+"px";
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
  filters();load(false);loadTests();loadKeys();
  $("anPr").hidden=S.view!=="an"||!classes().length;
  var el=box(),h=html();
  if(el._h===h){syncModal();return}
  var w=el.querySelector(".an-wrap"),sl=w?w.scrollLeft:0;
  var a=document.activeElement,typing=a&&a.id==="anQ",pos=typing?a.selectionStart:0;
  hideTip();
  el._h=h;el.innerHTML=h;
  w=el.querySelector(".an-wrap");if(w)w.scrollLeft=sl;
  applyFilter();
  if(typing){var q=el.querySelector("#anQ");if(q){q.focus();try{q.setSelectionRange(pos,pos)}catch(e){}}}
  animate(el);syncModal();
  var f=el.querySelector("[data-anfocus]");
  if(f&&S.focus&&!S.focus.shown){S.focus.shown=true;setTimeout(function(){if(f.scrollIntoView)f.scrollIntoView({block:"center"})},60)}
}
/* ចលនាចូលតែពេលប្ដូរតម្រង (ឬទិន្នន័យតេស្តមកដល់) · Sync ពី Cloud មិនលេងម្ដងទៀត */
var animT=0;
function animate(el){
  var k=[S.view,S.tid,S.cls,S.mo,S.fmt,S.ctx&&S.ctx.G?1:0].join("|");
  if(k===S.anim){el.classList.remove("an-in");return}
  S.anim=k;el.classList.add("an-in");
  clearTimeout(animT);animT=setTimeout(function(){el.classList.remove("an-in")},1400);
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
function resetFilter(){S.pill="all";S.q="";S.topic="";S.allBars=false;S.incOpen=null}
$("anT").onchange=function(){S.tid=this.value;S.ex="";S.g=0;S.cls="";S.focus=null;aged();resetFilter();render()};
$("anM").onchange=function(){S.mo=this.value||S.mo;S.focus=null;aged();resetFilter();render()};
$("anG").onchange=function(){S.g=+this.value;S.cls="";S.ex="";S.focus=null;resetFilter();render()};
$("anC").onchange=function(){S.cls=this.value;S.ex="";S.focus=null;resetFilter();render()};
$("anF").onchange=function(){S.fmt=this.value;S.ex="";render()};
$("anPr").onclick=printClass;
$("anR").onclick=function(){delete S.data[S.tid];delete S.keys[S.tid];S.tq={};render()};
$("anV").onclick=function(e){var b=e.target.closest("button[data-anv]");if(b){S.view=b.dataset.anv;render()}};
box().addEventListener("change",function(e){
  var t=e.target;
  if(t.id==="anEx"){if(t.value)openExam(t.value);else{S.ex="";render()}return}
  if(t.id==="anSm"){var d=S.drafts[S.ex];if(d&&t.value){d.mo=t.value;d.dirty=true;render()}}
});
box().addEventListener("input",function(e){
  var t=e.target;if(t.id==="anQ"){S.q=t.value;applyFilter();return}
  if(!t.dataset||t.dataset.ansc==null)return;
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
  var x;
  if((x=e.target.closest("[data-anpub]"))){var a=x.dataset.anpub;if(a==="go")publish();else if(a==="codes")openCodes();else unpublish()}
  else if(e.target.closest("[data-ansave]"))save();
  else if(e.target.closest("[data-ansync]"))sync();
  else if((x=e.target.closest("[data-anpill]"))){
    S.pill=x.getAttribute("data-anpill");applyFilter();
    if(!x.classList.contains("an-pill"))toList();
  }
  else if((x=e.target.closest("[data-antopic]"))){
    var k=x.getAttribute("data-antopic");S.topic=S.topic===k?"":k;applyFilter();
    if(S.topic)toList();
  }
  else if(e.target.closest("[data-anclear]")){S.topic="";applyFilter()}
  else if(e.target.closest("[data-anallbars]")){S.allBars=!S.allBars;render()}
  /* ចុចកន្លែងណាក៏ដោយលើកាតសិស្ស */
  else if((x=e.target.closest(".an-r[data-anst]")))openStudent(+x.dataset.anst);
});
function toList(){var t=box().querySelector(".an-tools");if(t&&t.scrollIntoView)t.scrollIntoView({behavior:"smooth",block:"start"})}
box().addEventListener("pointermove",function(e){var t=e.target.closest&&e.target.closest("[data-tip]");if(t&&e.pointerType!=="touch")showTip(t,e.clientX,e.clientY);else hideTip()});
box().addEventListener("pointerleave",hideTip);
box().addEventListener("focusin",function(e){var t=e.target;if(t.matches&&t.matches("[data-tip]:focus-visible")){var r=t.getBoundingClientRect();showTip(t,r.left+r.width/2,r.top)}});
box().addEventListener("focusout",hideTip);
window.addEventListener("scroll",hideTip,true);
box().addEventListener("toggle",function(e){if(e.target.classList&&e.target.classList.contains("an-inc"))S.incOpen=e.target.open},true);
window.addEventListener("beforeunload",function(e){
  if(window.LEAVING)return;
  if(Object.keys(S.drafts).some(function(k){return S.drafts[k].dirty&&Object.keys(S.drafts[k].r).length})){e.preventDefault();e.returnValue=""}
});
/* ពីតារាងពិន្ទុប្រចាំខែ (ប៊ូតុង «🔍 វិភាគ») */
window.ANALYSIS={open:function(tid,cls,si,mo){
  resetFilter();
  S.tid=tid;S.mo=mo;S.g=gradeOf(cls);S.cls=cls;S.ex="";S.fmt="all";S.view="an";S.focus={cls:cls,si:si};box()._h="";
  show("p24");
}};
})();
