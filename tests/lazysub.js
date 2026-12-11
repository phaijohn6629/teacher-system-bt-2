/* 🧪 Lazy Subscribe (v202)៖ ផ្ទាំងដែលគណនា/សរសេរពី collection ផ្សេង ត្រូវ subscribe ប្រភពទាំងនោះ ហើយមិនសរសេរមុនប្រភពមកដល់ពី Server
   (ធ្លាប់លុបខ្លឹមសារ Workplan · ជួរសម្រង់អត្ថបទ · កាលវិភាគក្នុង mc) · ដំណើរការ៖ jsc tests/lazysub.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var SC=read("script.js"),SH=read("sched.js"),EX=read("excerpt.js"),MO=read("monitor.js");
function grab(s,a,b){var i=s.indexOf(a);if(i<0)return"";var j=s.indexOf(b,i+a.length);return j<0?"":s.slice(i,j)}
/* ១) TAB_SUB */
eval(grab(SC,"var TAB_SUB=","function ensureSub"));
var NEED={p2:["sig"],p7:["sig"],p8:["mc","sched","cx"],p13:["sched","ts","sig","cx","wr"],p14:["cx","sched","sig"],p16:["mc","sched","cx"],p18:["sig"],p19:["sig"]};
Object.keys(NEED).forEach(function(p){NEED[p].forEach(function(k){ok((TAB_SUB[p]||[]).indexOf(k)>=0,p+" subscribes "+k)})});
Object.keys(TAB_SUB).forEach(function(p){if(TAB_SUB[p].indexOf("mc")>=0)ok(TAB_SUB[p].indexOf("sched")>=0&&TAB_SUB[p].indexOf("cx")>=0,p+": mc always with sched+cx")});
/* ២) inputsReady៖ ត្រូវការទាំង first និង Server */
var sy={first:{},srv:{},need:{rs:2}};
eval(grab(SC,"function srvOk(k)","\n")+"\n"+grab(SC,"function inputsReady","\n"));
ok(!inputsReady(["cx"]),"not subscribed → not ready");
sy.first.cx=1;ok(!inputsReady(["cx"]),"cache/snapshot only → not ready");
sy.srv.cx={0:1};ok(inputsReady(["cx"]),"server confirmed → ready");
sy.first.rs=1;sy.srv.rs={0:1};ok(!inputsReady(["rs"]),"1 of 2 server subs → not ready");
sy.srv.rs[1]=1;ok(inputsReady(["rs","cx"]),"all subs → ready");ok(!inputsReady(["rs","sched"]),"one missing key → not ready");
ok(/var was=srvOk\(k\);[\s\S]{0,300}onData\(k\);\s*if\(!was&&srvOk\(k\)\)srvReady\(k\)/.test(SC),"listener fires srvReady on first server confirmation");
/* ៣) wrSync / cxSyncFuture / tWrite ៖ ប្រភពមិនទាន់មក → គ្មានការអាន/សរសេរអ្វីទាំងអស់ */
var READY=false,touched=[],asked=[];inputsReady=function(k){asked=k;return READY};   /* ជំនួសអនុគមន៍ពិតដែល eval ខាងលើ */
function canEd(){return true}function wrCan(){return true}var wr={r:{}},tsT="T1",cxT="T1",who={id:"T1"};
eval(grab(SH,"function wrReadable(){","\n"));
function getRec(){touched.push("ts");throw "reached"}
function cxRec(){touched.push("cx");return null}
var tsMo="2026-12";function dim(){touched.push("dim");throw "reached"}
function reached(f){touched=[];try{f()}catch(e){}return touched.length>0}
eval(grab(SH,"function wrSync(){","\nfunction renderTS"));
READY=false;ok(!reached(wrSync),"wrSync blocked until ready");
ok(["ts","wr","cx","sched"].every(function(k){return asked.indexOf(k)>=0}),"wrSync waits for ts+wr+cx+sched");
READY=true;ok(reached(wrSync),"wrSync runs when ready");
eval(grab(EX,"function cxSyncFuture(){","\nfunction renderCx"));
READY=false;ok(!reached(cxSyncFuture),"cxSyncFuture blocked until ready");ok(asked.indexOf("sched")>=0&&asked.indexOf("cx")>=0,"cxSyncFuture waits for cx+sched");
READY=true;ok(reached(cxSyncFuture),"cxSyncFuture runs when ready");
ok(/if\(inputsReady\(\["cx","sched"\]\)&&\(!r0\|\|!r0\.auto\)/.test(EX),"auto-fill waits for cx+sched");
var FB={runTransaction:function(){}},window={FB:FB},mcd={r:{}};function isMon(){return false}
var Obj=Object;Object.defineProperty(mcd,"r",{get:function(){touched.push("mc");return{}}});
eval(grab(MO,"function tWrite(){","\nvar _push"));
READY=false;ok(!reached(tWrite),"tWrite blocked until ready");ok(["teachers","rs","mc","sched","cx"].every(function(k){return asked.indexOf(k)>=0}),"tWrite waits for all sources");
READY=true;ok(reached(tWrite),"tWrite runs when ready");
ok(/function teachApply\(\)\{\s*if\(isMon\(\)\|\|!who\|\|!inputsReady\(\["mc","rs","cx"\]\)\)return;/.test(MO),"teachApply waits for server data");
print("lazysub: checks "+n+" bad "+bad);
