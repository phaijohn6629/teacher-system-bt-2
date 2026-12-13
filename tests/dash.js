/* 🧪 ទំព័រដើម (dash.js)៖ ប្លង់តាមតួនាទី · គ្មានទិន្នន័យលេចធ្លាយ · wr តែ T001/T002 លើរបស់ខ្លួន · ការអានតឹងរ៉ឹង (២–៤) · ស្ថានភាពទទេ
   ប្រើកូដពិត៖ សិទ្ធិសង្កេត (script.js) · ttlGet · splitSlots (sched.js) · OBSAN.analyze · Cloud ក្លែងក្លាយអនុវត្ត rules
   ដំណើរការពីថតគម្រោង៖ jsc tests/dash.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" → "+JSON.stringify(a))}
load("subject.js");
var G=this,window=G,SC=read("script.js"),SH=read("sched.js"),DS=read("dash.js"),H=read("index.html"),SW=read("sw.js");
function grab(s,a,b){var i=s.indexOf(a);if(i<0)throw"missing "+a;var j=s.indexOf(b,i+a.length);if(j<0)throw"missing "+b;return s.slice(i,j)}
var console={warn:function(){},error:function(){},log:function(){}};
var REAL=Date.now(),NOW=REAL;Date.now=function(){return NOW};
var store={};var localStorage={getItem:function(k){return k in store?store[k]:null},setItem:function(k,v){store[k]=String(v)},removeItem:function(k){delete store[k]}};

/* ---------- កូដពិត ---------- */
var OC=[{items:["សូចនាករក","សូចនាករខ"]},{items:["សូចនាករគ","សូចនាករឃ"]}];
eval.call(G,read("obsan.js"));
var document={getElementById:function(){return null}};
eval.call(G,grab(SC,"var OBSUP=","/* ផ្នែកទី១ ដែលគ្រូត្រូវសង្កេត"));
eval.call(G,grab(SC,"var OBALIAS=","function obsName(v)"));
eval.call(G,grab(SC,"function wrCan(){","\n"));
eval.call(G,grab(SC,"var TTL_MS=","/* 👤 profiles (មានរូបថត"));
var NORM=18,EVE=9;
eval.call(G,grab(SH,"function splitSlots(","function sumSched("));
var PT=eval("("+grab(SH,"var PT=",";\n").slice(7)+")");
G.SCHX={PT:PT,NORM:NORM,splitSlots:splitSlots,holOf:function(){return""},holLbl:function(){return""},schOf:function(id){return liveSched[id]||[]}};
var liveSched={};

/* ---------- ជំនួយ ---------- */
function kn(v){return String(v)}function pad2(v){return(v<10?"0":"")+v}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
function khNorm(s){return s}
function syStart(){var d=new Date(),y=d.getMonth()+1>=10?d.getFullYear():d.getFullYear()-1;return y+"-10-01"}
function curMK(){return 1}
var Y=String(parseInt(syStart(),10));
function odt(i){var p=ob.r[i].dt.split("-");return new Date(+p[0],+p[1]-1,+p[2])}
function orid(r,i){return"r"+i}
function decO(d){try{return JSON.parse(d.j)}catch(e){return null}}
function isAdm(){return!!(who&&who.role==="admin")}
function allCls(ids){var o=[];ids.forEach(function(id){(rs.c[id]||[]).forEach(function(c){o.push({c:c,o:id})})});return o}
function cnt(c){return c.g||{A:0,B:0,C:0,D:0,E:0,F:0}}
function pxGroups(){return allCls(Object.keys(rs.c)).map(function(x){return{tot:x.c.st.length}})}
function stackBar(label){return"<div class=sbr>"+esc(label)+"</div>"}function lgd(){return""}
var BK=0;function bkLast(){return BK}
var els={};function $(i){return els[i]||(els[i]={_h:undefined,innerHTML:"",hidden:false,dataset:{},addEventListener:function(){}})}

/* ---------- ទិន្នន័យសន្មត ---------- */
var NAMES={T001:"គ្រូអាល់ហ្វា",T002:"គ្រូបេតា",T003:"គ្រូហ្គាម៉ា",T004:"គ្រូដែលតា",T005:"គ្រូអេបស៊ីឡុន"};
var data=Object.keys(NAMES).map(function(id){return{id:id,name:NAMES[id],stt:"កំពុងបម្រើការងារ",rl:""}});
function mkClass(name,k){var st=[];for(var i=0;i<k;i++)st.push({});return{n:name,st:st,g:{A:1,B:0,C:0,D:0,E:0,F:0}}}
var rs={c:{T001:[mkClass("ថ្នាក់-១",11)],T002:[mkClass("ថ្នាក់-២",22)],T003:[mkClass("ថ្នាក់-៣",33)],T004:[mkClass("ថ្នាក់-៤",44)]}};
var tasks={T001:{w:{1:[[2,0,0,0]]}},T003:{w:{1:[[7,0,0,0]]}},T004:{w:{1:[[0,0,0,0]]}}};
var ah={r:{}};
var today=new Date(),DT=today.getFullYear()+"-"+pad2(today.getMonth()+1)+"-"+pad2(today.getDate());
function row(t,o,v,st,dt){return{t:t,o:o,sc:[v,v,v,v],dt:dt||DT,status:st||""}}
var ALL_OB=[row("T003","T001",5),row("T004","T002",2,"pending_consultation"),row("T005","ម៉េត បញ្ញារិទ្ធ",2),row("T002","T001",4),
  row("T003","T002",3),row("T004","T001",1,"","2019-01-01"),{t:"T005",o:"T001",sc:[null,null,null,null],dt:DT},{hid:1}];
var ob={r:ALL_OB};
var WR_TOUCH=0,WRDATA={r:{}};
function entries(k){var a=[];for(var i=0;i<k;i++)a.push({d:DT});return a}
WRDATA.r.T001=entries(3);WRDATA.r.T002=entries(8);
Object.defineProperty(G,"wr",{get:function(){WR_TOUCH++;return WRDATA},configurable:true});
function slot(d,p,c){return[d,p,c,"B1",""]}
var SCHED={};Object.keys(NAMES).forEach(function(id){var s=[];for(var d=0;d<6;d++)s.push(slot(d,1,"C-"+id),slot(d,2,"C-"+id));SCHED[id]=s});
var SUM={all:5,plan:{ok:2,rev:1,none:2},rec:{ok:1,more:1,none:3},con:{done:2,times:4}};

/* ---------- Cloud ក្លែងក្លាយ (អនុវត្ត rules ៖ អានអ្វីដែលគ្មានសិទ្ធិ → permission-denied) ---------- */
var docs={},cons=[],reads=[],denied=[],cache={},FAILALL=false,HOLD=null;
function resetDocs(){
  docs={};docs["pgpsub/"+Y+"_summary"]={j:JSON.stringify(SUM),u:Y+"-12-01T00:00:00"};
  Object.keys(NAMES).forEach(function(id){
    docs["sched/"+id]={o:id,j:JSON.stringify({s:SCHED[id]})};
    docs["pgpsub/"+Y+"_"+id]={j:JSON.stringify({nm:NAMES[id],s1:"ok",note:"កំណត់សម្គាល់-"+id}),lg:JSON.stringify({s:"more",note:"lg-"+id})};
  });
  cons=Object.keys(NAMES).map(function(id){return{y:Y,t:id,j:"{}"}});
}
function allowed(ref){
  var me=who.id;
  if(ref.q)return ref.q==="pgpcon"&&ref.f==="t"&&ref.v===me;
  return ref.p==="sched/"+me||ref.p==="pgpsub/"+Y+"_summary"||ref.p==="pgpsub/"+Y+"_"+me;
}
function name(ref){return ref.q?ref.q+"?"+ref.f+"="+ref.v:ref.p}
function snap(ref,fromCache){
  if(ref.q){var a=cons.filter(function(c){return c[ref.f]===ref.v});return{size:a.length,metadata:{fromCache:fromCache},forEach:function(f){a.forEach(function(x){f({data:function(){return x}})})}}}
  var d=docs[ref.p];return{exists:function(){return!!d},data:function(){return d},metadata:{fromCache:fromCache}};
}
function server(ref){
  reads.push(name(ref));
  if(FAILALL)return Promise.reject({code:"unavailable"});
  if(!allowed(ref)){denied.push(name(ref));return Promise.reject({code:"permission-denied"})}
  var s=snap(ref,false);cache[name(ref)]=s;
  return HOLD?new Promise(function(res){HOLD.push(function(){res(s)})}):Promise.resolve(s);
}
function cached(ref){return cache[name(ref)]?Promise.resolve(cache[name(ref)]):Promise.reject({code:"unavailable"})}
var WRITES=0;function nowrite(){WRITES++;return Promise.resolve()}
G.FB={doc:function(d,c,i){return{p:c+"/"+i}},collection:function(d,c){return{c:c}},where:function(f,o,v){return{f:f,v:v}},query:function(c,w){return{q:c.c,f:w.f,v:w.v}},
  getDoc:server,getDocs:server,getDocFromCache:cached,getDocsFromCache:cached,setDoc:nowrite,updateDoc:nowrite,deleteDoc:nowrite,runTransaction:nowrite,onSnapshot:nowrite};
G.db={};
var who=null,prof=null,sy={started:true,gen:1,first:{}};
eval.call(G,DS);
function ready(){sy.first={rs:1,tasks:1,obs:1,wr:1}}
function login(id,role){
  DASH.stop();els={};store={};cache={};reads=[];denied=[];WR_TOUCH=0;NOW=REAL;
  who={id:id,name:NAMES[id],role:role||"member",rl:""};prof={uid:"u-"+id};sy.gen++;ready();resetDocs();
  ob={r:ALL_OB.map(function(r){   /* ដូច query ពិត៖ ជួរដែលគ្មានសិទ្ធិ = {hid:1} */
    if(id==="T001")return r;
    if(id==="T002")return r.t===id||OBSALT.T002.indexOf(r.o)>=0?r:{hid:1};
    return r.t===id?r:{hid:1}})};
}
function go(){DASH.render();drainMicrotasks()}
function html(){return["dKpi","dStats","dViz","dTools"].map(function(i){return $(i).innerHTML}).join("")}
function cardOf(id){var h=$("dViz").innerHTML,i=h.indexOf("data-card="+id);if(i<0)return"";var j=h.indexOf("data-card=",i+10);return h.slice(i,j<0?h.length:j)}
function kpis(){return $("dKpi").innerHTML.split("<div class='an-card dh-kpi").slice(1)}
function kpiBy(t){return kpis().filter(function(k){return k.indexOf(t)>=0})[0]||""}
function bigIs(t,v){var k=kpiBy(t);return k.indexOf("data-v="+v+" ")>0&&k.indexOf("<span class=dh-fill>"+v+"</span>")>0}
function cards(){return($("dViz").innerHTML.match(/data-card=\w+/g)||[]).map(function(x){return x.slice(10)})}
function clean(who_){var h=html();ok(!/NaN|undefined|Infinity|\[object/.test(h),who_+": no NaN/undefined")}
var SUMID="pgpsub/"+Y+"_summary";

/* ===== T001 ===== */
login("T001","admin");go();
eq(reads.slice().sort(),["pgpsub/"+Y+"_summary","sched/T001"],"T001 reads exactly 2 docs");
eq(denied,[],"T001 no permission errors");
eq($("p0").dataset.role,"head","T001 role");
eq(kpis().length,4,"T001 has 4 KPI cards");
eq(cards(),["grade","career","obs","day","report"],"T001 cards");
ok(/data-go=p8/.test(kpiBy("សិស្ស និងថ្នាក់"))&&kpiBy("សិស្ស និងថ្នាក់").indexOf("110")>0,"students total 110 → p8");
ok(/data-go=p23/.test(kpiBy("ផែនការគន្លងអាជីព"))&&kpiBy("ផែនការគន្លងអាជីព").indexOf("60%")>0,"career plan ring 3/5 = 60%");
ok(kpiBy("កិច្ចតែងការ").indexOf("40%")>0,"lesson plans 2 of 5 teachers = 40%");
ok(cardOf("obs").indexOf("data-go=p6")>0&&cardOf("obs").indexOf("ការសង្កេតមានពិន្ទុ 5 ដង")>0,"school observations: 5 scored this year (old + unscored excluded)");
ok(cardOf("obs").indexOf("រង់ចាំពិគ្រោះ 1")>0,"pending count");
ok(cardOf("report").indexOf("ខែនេះមាន 3 សកម្មភាព")>0&&html().indexOf("8 សកម្មភាព")<0,"T001 sees own work report (3), never T002's (8)");
ok(cardOf("day").indexOf("C-T001")>0||today.getDay()===0,"today's classes are own");
ok(cardOf("day").indexOf("12 / 18")>0,"weekly hours from schedule");
ok(!/C-T00[2-5]/.test(html()),"no other teacher's schedule");
ok(!/កំណត់សម្គាល់-T|lg-T/.test(html()),"no personal career text");
Object.keys(NAMES).forEach(function(id){ok(cardOf("career").indexOf(NAMES[id])<0,"career card is names-free: "+id)});
ok($("dTools").innerHTML.indexOf("data-dh=backup")>0&&$("dTools").innerHTML.indexOf("data-dh=drive")>0,"admin backup tools");
ok($("dTools").innerHTML.indexOf("មិនទាន់ធ្លាប់ Backup")>0,"never backed up warning");
BK=NOW-9*864e5;go();ok($("dTools").innerHTML.indexOf("9 ថ្ងៃមុន")>0,"days since backup");BK=0;
clean("T001");

/* ===== លេខធំ ===== */
login("T001","admin");rs.c.T005=[mkClass("ថ្នាក់-ធំ",1444)];go();
ok(kpiBy("សិស្ស និងថ្នាក់").indexOf("data-v=1554 data-final='1,554'")>0,"thousands separator on the student total");
ok(kpiBy("ផែនការគន្លងអាជីព").indexOf("data-v=60 ")>0&&kpiBy("ផែនការគន្លងអាជីព").indexOf("url(#dhg-violet)")>0,"ring carries its target and its own gradient");
ok(html().indexOf("dh-gid")<0,"every gradient id is made unique per card");
ok((cardOf("day").match(/data-v=|linearGradient/g)||[]).length===0,"small ring in the day card is not animated");
delete rs.c.T005;login("T001","admin");go();

/* ===== TTL ===== */
reads=[];go();go();eq(reads,[],"repeat renders read nothing");
NOW+=31*60000;go();eq(reads.slice().sort(),[SUMID,"sched/T001"],"after TTL → 2 reads again");
reads=[];DASH.refresh();drainMicrotasks();eq(reads.slice().sort(),[SUMID,"sched/T001"],"manual refresh forces 2 reads");
/* Reload ក្នុង TTL (មាន cache) → ០ */
DASH.stop();els={};sy.gen++;reads=[];go();eq(reads,[],"reload within TTL is served from cache");
/* កាលវិភាគផ្ទុករួច → មិនអាន */
login("T001","admin");sy.first.sched=1;liveSched={T001:SCHED.T001};go();eq(reads,[SUMID],"schedule already loaded → 1 read");liveSched={};

/* ===== T002 ===== */
login("T002");go();
eq(reads.slice().sort(),["pgpcon?t=T002","pgpsub/"+Y+"_T002",SUMID,"sched/T002"],"T002 reads exactly 4");
eq(denied,[],"T002 no permission errors");
eq($("p0").dataset.role,"deputy","T002 role");
eq(cards(),["obs","mycareer","obsme","career","day","grade"],"T002 cards");
eq(kpis().length,4,"T002 has 4 KPI cards");
ok(bigIs("ដែលខ្ញុំបានធ្វើ",3),"T002 conducted 3 (own o incl. name spelling)");
ok(cardOf("obs").indexOf("ការសង្កេតមានពិន្ទុ 3 ដង")>0&&cardOf("obsme").indexOf("ការសង្កេតមានពិន្ទុ 1 ដង")>0,"conducted and observed-of-me are separate");
ok(kpiBy("មធ្យមពិន្ទុ").indexOf("46%")>0,"average of own conducted = 2.33/5");
ok(bigIs("របាយការណ៍ការងារ",8),"T002 sees own report count");
ok(html().indexOf("3 សកម្មភាព")<0,"T002 never sees T001's report count");
ok(cardOf("mycareer").indexOf("ផែនការ៖ ឯកភាពរួច")>0&&cardOf("mycareer").indexOf("ត្រូវបំពេញបន្ថែម")>0&&cardOf("mycareer").indexOf("ប្រឹក្សា 1 ដង")>0,"own career status");
ok(cardOf("grade").indexOf("ថ្នាក់-២")>0&&cardOf("grade").indexOf("ថ្នាក់-៣")<0,"own classes only");
ok($("dTools").innerHTML==="","non-admin T002 has no admin tools");
clean("T002");
login("T002","admin");go();ok($("dTools").innerHTML.indexOf("data-dh=backup")>0&&$("dStats").innerHTML.indexOf("គ្រូសរុប")>0&&$("p0").dataset.role==="deputy","T002 as Admin: deputy layout + admin tools");
ok(cardOf("obs").indexOf("ការសង្កេតមានពិន្ទុ 3 ដង")>0,"admin role does not widen observations");

/* ===== គ្រូធម្មតា ===== */
login("T003");go();
eq(reads.slice().sort(),["pgpcon?t=T003","pgpsub/"+Y+"_T003",SUMID,"sched/T003"],"teacher reads exactly 4");
eq(denied,[],"teacher no permission errors");
eq($("p0").dataset.role,"staff","teacher role");
eq(cards(),["day","mycareer","grade","obsme","career"],"teacher cards");
eq(WR_TOUCH,0,"teacher: wr is never even accessed");
ok(!/p9\b|របាយការណ៍|data-card=report/.test(html()),"teacher: no work report element at all");
ok(reads.join().indexOf("wr/")<0,"teacher: no wr query");
ok(cardOf("obsme").indexOf("ការសង្កេតមានពិន្ទុ 2 ដង")>0,"only observations of me");
Object.keys(NAMES).filter(function(i){return i!=="T003"}).forEach(function(id){ok(html().indexOf(NAMES[id])<0&&html().indexOf("C-"+id)<0,"teacher sees nothing of "+id)});
ok(bigIs("សិស្សរបស់ខ្ញុំ",33)&&bigIs("កិច្ចតែងការ",7),"own students and lesson plans");
ok($("dTools").innerHTML===""&&$("dStats").innerHTML.indexOf("data-go=p1 ")<0&&!/data-go=p1>/.test($("dStats").innerHTML),"no admin tools or teacher stats");
clean("teacher");
login("T005","admin");go();
ok($("p0").dataset.role==="staff"&&$("dTools").innerHTML!==""&&WR_TOUCH===0&&!/p9\b/.test(html()),"other Admin: personal layout + tools, no wr");
ok(cardOf("obsme").indexOf("ការសង្កេតមានពិន្ទុ 1 ដង")>0&&denied.length===0,"other Admin: only own observations");

/* ===== ប្ដូរគណនី ===== */
login("T001","admin");HOLD=[];go();var held=HOLD;HOLD=null;
DASH.stop();ok(html()==="","stop() clears the dashboard");
who={id:"T003",name:NAMES.T003,role:"member"};prof={uid:"u-T003"};sy.gen++;ob={r:[]};
held.forEach(function(f){f()});drainMicrotasks();go();
ok(html().indexOf("C-T001")<0&&$("p0").dataset.role==="staff","late response of previous account is dropped");
who={id:"T001",role:"monitor"};DASH.stop();els={};reads=[];go();ok(html()===""&&!reads.length,"class monitor: nothing rendered or read");

/* ===== ស្ថានភាពទទេ ===== */
login("T001","admin");delete docs[SUMID];go();
ok(cardOf("career").indexOf("dh-empty")>0&&cardOf("career").indexOf("data-go=p23")>0&&cardOf("career").indexOf("ចុចទីនេះ")>0,"T001: missing summary → clickable hint to p23");
ok(kpiBy("ផែនការគន្លងអាជីព").indexOf("—")>0&&kpiBy("ផែនការគន្លងអាជីព").indexOf("ចុចដើម្បីបង្កើត")>0,"T001: empty gauge shows —");
clean("T001 no summary");
login("T003");delete docs[SUMID];delete docs["pgpsub/"+Y+"_T003"];delete docs["sched/T003"];cons=[];go();
ok(cardOf("career").indexOf("dh-empty")>0&&cardOf("career").indexOf("ចុចទីនេះ")<0,"teacher: passive empty state");
ok(cardOf("mycareer").indexOf("មិនទាន់ដាក់")>0&&cardOf("day").indexOf("មិនទាន់មានកាលវិភាគ")>0,"teacher with no records");
clean("teacher empty");
ok(DASH.cleanSum({j:"{broken"})===null&&DASH.cleanSum(null)===null&&DASH.cleanSum({j:JSON.stringify({all:0,plan:{},rec:{},con:{}})})===null,"broken/zero summary → empty");
eq(DASH.pc(1,0),null,"no division by zero");
/* គ្មានទិន្នន័យអ្វីសោះ */
["T001","T002","T003"].forEach(function(id){
  var k=[data,rs,tasks,WRDATA.r];login(id,id==="T001"?"admin":"member");
  data=[];rs={c:{}};tasks={};WRDATA={r:{}};ob={r:[]};docs={};cons=[];go();clean(id+" with no data");
  data=k[0];rs=k[1];tasks=k[2];WRDATA={r:k[3]};
});
/* មុនទិន្នន័យមកដល់ */
login("T001","admin");sy.first={};go();clean("before data arrives");ok(cardOf("obs").indexOf("កំពុងផ្ទុក")>0,"loading state");
/* Cloud បរាជ័យ */
login("T003");FAILALL=true;go();
ok(cardOf("career").indexOf("data-dh=retry")>0&&cardOf("career").indexOf("data-go=")<0,"error → retry button, card not clickable");
clean("offline");reads=[];go();eq(reads,[],"no retry storm");
FAILALL=false;DASH.refresh();drainMicrotasks();ok(cardOf("career").indexOf("dh-stack")>0,"retry recovers");

/* ===== ពិនិត្យកូដ ===== */
eq(WRITES,0,"dashboard never writes or listens");
ok(!/setDoc|updateDoc|deleteDoc|runTransaction|onSnapshot|addDoc/.test(DS),"dash.js has no write/listener calls");
ok((DS.match(/F\.collection\(/g)||[]).length===1,"only one collection query (pgpcon, filtered)");
ok(H.indexOf("dash.js?v=")>H.indexOf("obsan.js?v=")&&H.indexOf("obsan.js?v=")>0,"index.html loads dash.js after script.js and obsan.js");
["dKpi","dStats","dViz","dTools","dUp","dAch","dLib","dSec","dAdm","dQa","gLink","ntBell","ntPanel"].forEach(function(i){ok(H.indexOf('id="'+i+'"')>0,"index has #"+i)});
ok(/if\(window\.DASH\)DASH\.render\(\)/.test(SC)&&/DASH\.refresh\(\)/.test(SC)&&/DASH\.stop\(\)/.test(SC),"script.js hooks render/refresh/stop");
ok(SC.indexOf("data-refresh")>0&&SC.indexOf("secRender(adm)")>0&&SC.indexOf("bkRemind()")>0,"refresh button, security alerts and backup reminder kept");
ok(/ngs-app-v(289|29\d|[3-9]\d\d)/.test(SW),"sw cache bumped");
print("dash: checks "+n+" bad "+bad);
