/* 🧪 របាយការណ៍ការងារ (p9 · wr)៖ តែ T001/T002 ម្នាក់ៗលើរបស់ខ្លួន · គ្មាន Admin override · Timesheet (ts) នៅបើកសម្រាប់គ្រូទាំងអស់
   ដំណើរការពីថតគម្រោង៖ jsc tests/wraccess.js   (កូដ និង rules ស្រង់ពីប្រភពពិត) */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
var G=this,S=read("script.js"),R=read("firestore.rules"),H=read("sched.js"),A=read("storeadm.js"),CSS=read("style.css"),HTML=read("index.html");
function grab(s,a,b){var i=s.indexOf(a),j=s.indexOf(b,i+a.length);ok(i>=0&&j>i,"found block "+a);return s.slice(i,j)}

/* ---------- ១) firestore.rules ៖ វាយតម្លៃកន្សោមពិត ---------- */
function body(path){var i=R.indexOf("match "+path+" {");ok(i>=0,"rules has "+path);var d=0;for(var j=R.indexOf("{",i+6+path.length);j<R.length;j++){if(R[j]==="{")d++;else if(R[j]==="}"&&!--d)return R.slice(i,j)}return""}
function allows(blk){var o=[],re=/allow ([a-z, ]+): if ([\s\S]*?);/g,m;while((m=re.exec(blk)))o.push({ops:m[1].split(/,\s*/),x:m[2]});return o}
var fnSrc=/function wrOwner\(tid\) \{ return ([^;]+); \}/.exec(R)[1].replace(/tid in (\[[^\]]*\])/,"$1.indexOf(tid)>=0");
function can(acct,op,col,id,newO){
  var env={active:function(){return!!acct&&acct.role!=="monitor"},myId:function(){return acct.id},isAdmin:function(){return env.active()&&acct.role==="admin"},
    isOwner:function(o){return env.active()&&o===acct.id},request:{resource:{data:{o:newO!==undefined?newO:id.split("_")[0]}}},resource:{data:{o:id.split("_")[0]}}};
  env.wrOwner=function(tid){return new Function("active","myId","tid","return "+fnSrc)(env.active,env.myId,tid)};
  var vars={tid:id,key:id};
  return allows(body("/"+col+"/{"+(col==="ts"?"key":"tid")+"}")).some(function(a){
    var ops=a.ops.reduce(function(l,o){return l.concat(o==="read"?["get","list"]:o==="write"?["create","update","delete"]:[o])},[]);
    if(ops.indexOf(op)<0)return false;
    var k=Object.keys(env).concat(Object.keys(vars));
    return Function.apply(null,k.concat("return "+a.x)).apply(null,Object.keys(env).map(function(x){return env[x]}).concat(Object.keys(vars).map(function(x){return vars[x]})));
  });
}
var T1={id:"T001",role:"admin"},T2={id:"T002",role:"member"},T3={id:"T003",role:"member"},ADM={id:"T009",role:"admin"},MON={id:"T001",role:"monitor"};
var OPS=["get","list","create","update","delete"];
[["T001 admin",T1],["T002",T2],["T003",T3],["other admin",ADM],["monitor of T001",MON],["signed out",null]].forEach(function(u){
  ["T001","T002","T003","T009"].forEach(function(d){
    var a=u[1],want=!!a&&a.role!=="monitor"&&a.id===d&&(d==="T001"||d==="T002");
    OPS.forEach(function(op){eq(can(a,op,"wr",d),want,"rules wr/"+d+" "+op+" by "+u[0])});
  });
});
ok(!can(T1,"create","wr","T001","T002")&&!can(T2,"update","wr","T002","T001"),"owner field must equal the document id");
ok(!/isAdmin/.test(body("/wr/{tid}")),"no Admin override in the wr block");
ok((R.match(/match \/wr\//g)||[]).length===1&&/match \/\{document=\*\*\} \{\s*allow read, write: if false;/.test(R),"one wr block · default deny");
var leg=allows(body("/app/{legacy}"));
ok(leg.every(function(a){return a.ops.indexOf("read")<0&&a.ops.indexOf("list")<0})&&/allow get: if isAdmin\(\) && legacy != 'wr';/.test(R),"legacy app/wr copy is closed too");
/* ts មិនប្ដូរ */
[T1,T2,T3].forEach(function(a){var k=a.id+"_2026-12";ok(can(a,"get","ts",k)&&can(a,"create","ts",k)&&can(a,"update","ts",k),"ts own read/write open: "+a.id)});
ok(can(ADM,"get","ts","T003_2026-12")&&!can(T3,"get","ts","T002_2026-12"),"ts: Admin override unchanged · others blocked");

/* ---------- ២) ស្រទាប់ Sync ពិត ---------- */
var who=null,wr={r:{}},sy={synced:{}};
function isAdm(){return!!who&&who.role==="admin"}function obsAll(){return false}function obsLead(){return false}function obsMine(){return false}function obsOwnList(){return[]}function canK(){return false}
eval(grab(S,"function subsFor(k)","function push(k)"));
function as(a){who=a?{id:a.id,role:a.role,name:"ឈ្មោះ "+a.id}:null}
[T1,T2].forEach(function(a){as(a);ok(wrCan(),"wrCan "+a.id);eq(subsFor("wr"),[{doc:"wr/"+a.id}],"reads only own document "+a.id);
  ok(canWrite("wr/"+a.id,{},false)&&canWrite("wr/"+a.id,{},true),"writes own "+a.id);
  ["T001","T002","T003"].forEach(function(d){if(d!==a.id)ok(!canWrite("wr/"+d,{},false),a.id+" never writes wr/"+d);ok(!canDel("wr/"+d,{o:d}),a.id+" app never deletes wr/"+d)})});
[T3,ADM,MON].forEach(function(a){as(a);ok(!wrCan(),"no wrCan "+a.id+" "+a.role);eq(subsFor("wr"),[],"no wr query "+a.id);ok(!canWrite("wr/"+a.id,{},true),"no wr write "+a.id)});
as(T3);ok(canWrite("ts/T003_2026-12",{},true),"ts write still allowed for a regular teacher");
/* subscribe/push មិនបញ្ជូនសំណើ */
var asked=[];sy={live:null,subd:{}};var window={FB:{auth:{currentUser:{}},onSnapshot:function(){asked.push(1)}},db:{}};
function fetchOnce(){asked.push(1)}var ONCE_TABS={wr:["p9","p13"]};
eval(grab(S,"function subscribe(k){","\n  sy.subd[k]=1")+"\n  asked.push(k)}");
as(T3);subscribe("wr");eq(asked,[],"subscribe(wr) does nothing without access");
eval(grab(S,"function push(k){","\n  sy.dirty[k]=1")+"\n  asked.push(k)}");
push("wr");eq(asked,[],"push(wr) does nothing without access");
as(T2);push("wr");eq(asked,["wr"],"push(wr) works for T002");
/* MAP.wr ៖ memory/Cloud មានតែរបស់ខ្លួន */
function encO(id,v){return{o:id,j:JSON.stringify(v)}}function decO(d){try{return JSON.parse(d.j)}catch(e){return null}}
var M=eval("({"+grab(S,"\n  wr:{\n","\n  ah:{\n").replace(/,\s*$/,"")+"})").wr;
var cloud={"wr/T001":encO("T001",[{u:"a"}]),"wr/T002":encO("T002",[{u:"b"}]),"wr/T005":encO("T005",[{u:"c"}])};
as(T2);M.load(cloud);eq(Object.keys(wr.r),["T002"],"load keeps own only");
wr={r:{T001:[1],T002:[2],T005:[3]}};eq(Object.keys(M.docs()),["wr/T002"],"save sends own only");
as(ADM);eq(Object.keys(M.docs()),[],"another Admin sends nothing");

/* ---------- ៣) UI ---------- */
var els={};function $(i){return els[i]||(els[i]={innerHTML:"",value:"",style:{},dataset:{}})}
var store={},localStorage={getItem:function(k){return k in store?store[k]:null},setItem:function(k,v){store[k]=String(v)}};
var data=[{id:"T001",name:"គ្រូ ក",rl:"ប្រធាន"},{id:"T002",name:"គ្រូ ខ",rl:"អនុប្រធាន"},{id:"T003",name:"គ្រូ គ"}];
function teacherOf(i){return data.filter(function(t){return t.id===i})[0]}
function esc(s){return String(s)}function kn(v){return String(v)}function dur(){return""}function tmSel(){return""}var wimg={},wmo="2026-12",wt="";
document={activeElement:null};
eval(read("subject.js"));isAdm=function(){return!!who&&who.role==="admin"};
data.push({id:"T004",name:"គ្រូ ឃ",sj:"khmer",rl:"ប្រធាន"},{id:"T005",name:"គ្រូ ង",sj:"khmer"});
eval(grab(S,"function wArr(){","\nfunction tmSel("));eval(grab(S,"var WRL=[",'$("wt").onchange='));
function options(h){return(h.match(/<option[^>]*>[^<]*</g)||[]).map(function(x){return x.replace(/<option[^>]*>/,"").slice(0,-1)})}
as(T1);wr={r:{}};store.wrMeta=JSON.stringify({n:"គ្រូ ខ",k:"អ្នកផ្សេង"});renderW();
eq(options($("wt").innerHTML),["គ្រូ ក","គ្រូ ខ","គ្រូ គ"],"«អ្នករៀបចំ» = teachers of the subject");
eq(options($("wnm").innerHTML),["គ្រូ ក","គ្រូ ខ","គ្រូ គ"],"«ឈ្មោះក្នុងរបាយការណ៍» = same list");
eq([$("wt").value,$("wrl").value],["T001",WRL[0]],"defaults to own name and role");
eq($("wkm").value,"គីម មិថុនា","T001 does not inherit another account's old device preference");
wmSet("s","រូបវិទ្យា");wmSet("k","ក១");
as(T2);wt="";els={};renderW();
eq($("wnm").value,"T002","T002 defaults to own name");
eq([$("wsb").value,$("wkm").value],["គណិតវិទ្យា","អ្នកផ្សេង"],"preferences are per account (old device value adopted only by its owner)");
wmSet("k","ខ១");as(T1);wt="";els={};renderW();eq([$("wsb").value,$("wkm").value],["រូបវិទ្យា","ក១"],"T001 preference untouched by T002");
ok(store.wrMeta.indexOf("អ្នកផ្សេង")>0,"old device preference is not deleted");
/* Admin ប្ដូរមុខវិជ្ជា */
sjPick="khmer";els={};wr={r:{T001:[{u:"m",d:"2026-12-01"},{u:"k",d:"2026-12-02",t:"T005",sj:"khmer"},{u:"h",d:"2026-12-03",t:"T004",sj:"khmer"}]}};renderW();
eq(options($("wt").innerHTML),["គ្រូ ឃ","គ្រូ ង"],"only Khmer teachers");
eq([wt,$("wsb").value,$("wrl").value,$("wkm").value],["T004","ភាសាខ្មែរ",WRL[0],""],"first teacher · subject · role · no other head → blank");
eq(wlist().map(function(e){return e.u}),["h"],"entries of that teacher only");
wt="T005";renderW();eq([$("wrl").value,$("wkm").value],[WRL[2],"គ្រូ ឃ"],"teacher role · subject head signs left");
wmSet("k","ស");sjPick="";els={};renderW();
eq([wt,$("wkm").value,$("wsb").value],["T001","ក១","រូបវិទ្យា"],"back to math: own report and signer unchanged");
eq(wlist().map(function(e){return e.u}),["m"],"math list excludes on-behalf entries");
as(T3);els={};renderW();ok(!els.wt&&!els.wtb,"renderW does nothing without access");
ok(S.indexOf('if(p==="p9"&&!wrCan())p="p0";')>0,"show(p9) redirects");
ok(CSS.indexOf('body:not(.wr-ok) [data-p="p9"],body:not(.wr-ok) [data-go="p9"]{display:none!important}')>=0,"menus and tab buttons hidden by default");
ok((HTML.match(/data-go="p9"/g)||[]).length>=4&&/data-p="p9"/.test(HTML),"every static entry uses data-p/data-go");
ok(/classList\.toggle\("wr-ok",wrCan\(\)\)/.test(S)&&/classList\.remove\("wr-ok"\)/.test(S)&&/\n    wrScope\(\);\n/.test(S),"class set at login, cleared at logout");
var D=grab(S,"function renderDash(","/* ប៊ូតុង 🔔");
ok(!/noRep/.test(S),"no list of other teachers' missing reports");
var DJ=read("dash.js");
ok(/rep=wrOk\?\(wr\.r\[me\]/.test(D),"notification count = own, only with access");
ok((DJ.match(/wr\.r\b/g)||[]).length===1&&/function reportCount\(\)\{[^\n]*wr\.r\[who\.id\]/.test(DJ),"dash.js reads only the own report");
ok(/if\(wrCan\(\)\)\{var rep=reportCount\(\)/.test(DJ)&&/role==="head"&&wrCan\(\)\)\{\s*var r=reportCount\(\)/.test(DJ)&&(DJ.match(/reportCount\(\)/g)||[]).length===3,"dashboard cards built only with access");
ok(/if\(!wrOk\)qa=qa\.filter\(function\(x\)\{return x\[0\]!=="p9"\}\)/.test(D),"quick button removed");
ok((D.match(/"p9"\]\)/g)||[]).length===1&&/if\(wrOk&&!rep\)nt\.push/.test(D),"only one reminder: your own");

/* ---------- ៤) Backup · Restore · ទំហំផ្ទុក ---------- */
var calls=[],failCol=null,cacheCol=null;
var FB={collection:function(d,c){return{c:c}},query:function(c){return c},where:function(){return{}},doc:function(d,c,i){return{p:c+"/"+i}},
  getDocsFromServer:function(r){calls.push("list "+r.c);if(r.c===failCol)return Promise.reject({code:"unavailable"});return Promise.resolve({metadata:{fromCache:r.c===cacheCol},forEach:function(){}})},
  getDocFromServer:function(r){calls.push("get "+r.p);if(r.p===failCol)return Promise.reject({code:"unavailable"});return Promise.resolve({metadata:{fromCache:r.p===cacheCol},exists:function(){return true},data:function(){return{p:r.p}}})}};
window={FB:FB,db:{}};
eval(grab(S,"var BKC=[","function bkPlans("));
function backup(a){as(a);calls=[];var out;bkCloud(false).then(function(r){out=r});drainMicrotasks();return out}
var b=backup(ADM);
ok(!calls.some(function(c){return/ wr($|\/)/.test(c)}),"another Admin never touches wr");eq(b.err,[],"no permission errors");ok(!b.cloud.wr,"no wr in that backup");
b=backup(T1);
eq(calls.filter(function(c){return/ wr($|\/)/.test(c)}),["get wr/T001"],"T001 backup reads own report only");
ok(calls.indexOf("list app")<0&&calls.indexOf("get app/teachers")>=0&&calls.indexOf("get app/wr")<0,"app read document by document, never app/wr");
ok(Object.keys(b.cloud.wr).join()==="T001","own report is in the backup");
failCol="cx";b=backup(ADM);failCol=null;ok(b.err.indexOf("cx: unavailable")>=0&&!("cx"in b.cloud),"server unavailable recorded, not stored as empty");
cacheCol="ts";b=backup(ADM);cacheCol=null;ok(b.err.indexOf("ts: fromCache")>=0&&!("ts"in b.cloud),"fromCache rejected, not stored as empty");
failCol="app/tasks";b=backup(ADM);failCol=null;ok(b.err.indexOf("app/tasks: unavailable")>=0&&(!b.cloud.app||!("tasks"in b.cloud.app)),"app doc unavailable recorded");
var flakies={sig:1},origList=FB.getDocsFromServer;FB.getDocsFromServer=function(r){if(flakies[r.c]>0){flakies[r.c]--;calls.push("list "+r.c);return Promise.reject({code:"unavailable"})}return origList(r)};
b=backup(ADM);FB.getDocsFromServer=origList;ok(b.err.length===0&&("sig"in b.cloud),"transient unavailable retries and succeeds");
ok(/reports:wrOwn\(\),/.test(S),"payload.reports = own only");
ok(/all=BKC\.concat\(BKB\)\.filter\(function\(c\)\{return c!=="app"\}\)/.test(S),"document count skips app");
var cols=JSON.parse(/var COLS=(\[[\s\S]*?\]);/.exec(A)[1]);ok(cols.indexOf("wr")<0&&cols.indexOf("app")<0&&cols.indexOf("ts")>=0,"storage panel does not count wr/app");
var rst=grab(S,"var wMine=","if(obj.achievements)");
function restore(a,file){as(a);var obj=file;eval(rst);return wMine}
var file={reports:{r:{T001:[{u:"f1"}],T002:[{u:"f2"}],T005:[{u:"f5"}]}}};
wr={r:{T001:[{u:"now"}]}};ok(!!restore(T1,file),"T001 restores");eq(wr,{r:{T001:[{u:"f1"}]}},"only own entry restored");
wr={r:{}};ok(!restore(ADM,file),"another Admin restores no report");eq(wr,{r:{}},"memory untouched");
wr={r:{T001:[{u:"now"}]}};ok(!restore(T1,{reports:{r:{}}}),"file without own report");eq(wr.r.T001,[{u:"now"}],"current report kept");
ok(/if\(wMine\)savW\(\);/.test(S),"save only when something was restored");

/* ---------- ៥) Timesheet ពេលអានរបាយការណ៍មិនបាន ---------- */
var tsT="T003",tsMo="2026-12",REC,saved=0,ready=[],CX={};
window={CXDAYS:function(){return CX}};
function canEd(){return true}function inputsReady(k){ready=k;return true}function getRec(c){if(!REC&&c)REC={days:{}};return REC}function saveT(){saved++}
function defDay(){return{st:"បង្រៀន",h:{b:4,i:0,o:0,l:0,v:0,u:0},w:"",ha:1}}function num(v){return+v||0}
eval(grab(H,"function wrReadable(){","\nfunction renderTS"));
function old(){return{days:{
  1:{st:"បង្រៀន",h:{b:5,i:1,l:4,v:0},la:4,xb:1,xs:1,w:"មេរៀន ក\nប្រជុំក្រុម",wa:"មេរៀន ក\nប្រជុំក្រុម"},
  2:{st:"បង្រៀន",h:{b:4,l:2},la:2,w:"របាយការណ៍តែប៉ុណ្ណោះ",wa:"របាយការណ៍តែប៉ុណ្ណោះ"},
  3:{st:"បង្រៀន",h:{b:4},w:"វាយដោយដៃ",wa:"ចាស់"}}}}
as(T3);REC=old();CX={};saved=0;wr={r:{}};wrSync();
eq(REC,old(),"empty report in memory erases nothing");eq(saved,0,"and saves nothing");
CX={1:["មេរៀន ក"],3:["មេរៀន គ"],4:["មេរៀន ឃ"]};wrSync();
eq(ready,["ts","cx","sched"],"never waits for wr");
eq(REC.days[1].h,old().days[1].h,"hours unchanged");eq([REC.days[1].la,REC.days[1].xb,REC.days[1].xs],[4,1,1],"report markers unchanged");
eq(REC.days[1].w,"មេរៀន ក\nប្រជុំក្រុម","report line kept");
eq(REC.days[2],old().days[2],"report-only day untouched");eq(REC.days[3].w,"វាយដោយដៃ","hand-typed Workplan untouched");
eq(REC.days[4].w,"មេរៀន ឃ","excerpt still fills the Workplan");
var s1=saved;wrSync();eq(saved,s1,"second run writes nothing");
CX={1:["មេរៀន ក២"],4:["មេរៀន ង"]};wrSync();
eq(REC.days[4].w,"មេរៀន ង","edited excerpt replaces its own line");eq(REC.days[1].w,"មេរៀន ក២\nប្រជុំក្រុម","report line still kept");
/* Admin មើល Timesheet របស់ T002 ក៏ដូចគ្នា */
as(T1);tsT="T002";REC=old();CX={};wrSync();eq(REC,old(),"T001 viewing T002's timesheet changes nothing");
ok(!wrReadable(),"not readable for another teacher");tsT="T001";ok(wrReadable(),"readable for own");
/* ⚡ បំពេញម៉ោង */
var els2={tsFill:{}};
function confirm(){return true}function alert(){}function schOf(){return[1]}function dim(){return 31}function renderTS(){}function notify(){}
(function(){var $=function(i){return els2[i]||(els2[i]={})};eval(grab(H,"function wrKeep(",'\n\n\n/* បោះពុម្ព'));
  as(T3);tsT="T003";REC=old();REC.days[5]={st:"បង្រៀន",h:{b:4,v:2},va:2,w:""};$("tsFill").onclick();})();
eq([REC.days[1].h.l,REC.days[1].la,REC.days[1].h.b,REC.days[1].h.i],[4,4,4,1],"fill keeps report hours (b = 4 + 1 − 1, i = 1)");
eq([REC.days[2].h.l,REC.days[2].w],[2,"របាយការណ៍តែប៉ុណ្ណោះ"],"fill keeps hours and text");
eq([REC.days[5]&&REC.days[5].h.v,REC.days[5]&&REC.days[5].va],[2,2],"a day with report hours but no text is kept");
print("wraccess: checks "+n+" bad "+bad);
