/* 🧪 ថ្នាក់និទស្សន៍ (demorpt.js)៖ ថ្ងៃបុណ្យ · កាលវិភាគបង្រៀន · វិលជុំ · របាយការណ៍ដាច់ពីសង្កេតថ្នាក់ · Sync/Backup/Rules
   ដំណើរការពីថតគម្រោង៖ jsc tests/demo.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function grab(s,a,b){var i=s.indexOf(a);if(i<0)return"";var j=s.indexOf(b,i+a.length);return j<0?"":s.slice(i,j)}
var D=read("demorpt.js"),SC=read("script.js"),SH=read("sched.js"),RU=read("firestore.rules"),H=read("index.html"),ST=read("storeadm.js");
var C=eval("(function(){"+grab(D,"/*@CORE*/","/*@END*/")+";return{DEF_SKIP:DEF_SKIP,ymd:ymd,wd:wd,slotsOf:slotsOf,planRow:planRow,eligibleIds:eligibleIds,rotate:rotate,repId:repId,inYear:inYear}})()");
var HOL=eval("(function(){"+grab(SH,"function p2(","\n")+";"+grab(SH,"var FIXHOL=","\nfunction holLbl")+";return holOf})()");
var TM=eval(grab(SC,"var TM=[","function tmop").replace(/^var TM=/,"").replace(/;\s*$/,""));
ok(TM.length===11,"TM 11 periods");
/* --- slot ពីកាលវិភាគ --- */
var S=C.slotsOf([[0,1,"12NGS-B","F1",""],[2,5,"M-11NGS-C","F2","O"],[2,6,"ប្រចាំការ","","D"],[5,1,"10NGS-B","",""],[3,2,"","",""],[4,99,"9NGS-C","",""]],TM);
ok(S.length===2,"skip duty/Saturday/empty/bad period: "+S.length);
ok(S[0].sc==="M-12NGS-B"&&S[0].tm===TM[0]&&S[0].rm==="F1"&&S[1].sc==="M-11NGS-C"&&S[1].tm===TM[4],"slot → class/time/room");
function plan(o){var b={y:2026,m:11,pref:2,today:"2026-10-01",hol:HOL,slots:[],sc:"",tm:""};for(var k in o)b[k]=o[k];return C.planRow(b)}
function D_(s){var p=s.split("-");return new Date(+p[0],+p[1]-1,+p[2])}
/* --- ថ្ងៃបុណ្យ --- */
["2026-11-09","2026-11-23","2026-11-24","2026-11-25"].forEach(function(s){
  var r=plan({cur:D_(s)});ok(r&&r.dt&&r.dt!==s&&!HOL(2026,11,+r.dt.slice(8))&&C.wd(D_(r.dt))<5&&r.dt.slice(0,7)==="2026-11","holiday "+s+" moved → "+(r&&r.dt))});
ok(plan({cur:D_("2026-11-04")})===null,"normal weekday kept");
var r=plan({cur:D_("2026-11-25")});ok(r.dt==="2026-11-26","same week, nearest day: "+r.dt);
r=plan({cur:D_("2026-11-07")});ok(r&&C.wd(D_(r.dt))<5,"Saturday moved to Mon–Fri: "+(r&&r.dt));
/* --- តាមកាលវិភាគ --- */
var mon=C.slotsOf([[0,3,"12NGS-B","F1",""]],TM);
r=plan({cur:D_("2026-11-04"),slots:mon});ok(r.dt==="2026-11-02"&&r.sc==="M-12NGS-B"&&r.tm===TM[2],"moves to taught weekday in same week: "+JSON.stringify(r));
ok(plan({cur:D_("2026-11-02"),slots:mon,sc:"M-12NGS-B",tm:TM[2]})===null,"valid row untouched (idempotent)");
r=plan({cur:D_("2026-11-02"),slots:mon,sc:"M-7NGS-B",tm:TM[0]});ok(r.dt==="2026-11-02"&&r.sc==="M-12NGS-B"&&r.tm===TM[2],"old class replaced by new schedule");
r=plan({cur:D_("2026-11-09"),slots:mon});ok(r.dt==="2026-11-16","holiday Monday → next week Monday: "+r.dt);
r=plan({cur:D_("2026-11-30"),slots:mon,today:"2026-11-29"});ok(r&&r.dt==="2026-11-30","future only");
r=plan({cur:D_("2026-11-02"),slots:mon,today:"2026-11-29"});ok(r.dt==="2026-11-30","never picks past date: "+r.dt);
r=plan({cur:D_("2026-11-02"),slots:mon,today:"2026-11-30"});ok(r&&r.warn==="nodate","no date left → warn, no loop");
r=plan({cur:D_("2026-11-02"),slots:mon,hol:function(){return"NHD"}});ok(r.warn==="nodate","all holidays → warn");
r=plan({cur:D_("2026-11-09")});ok(r&&r.sc===undefined&&r.tm===undefined,"no schedule: date only, class/time kept");
/* ពិនិត្យគ្រប់ខែ × ថ្ងៃកាលវិភាគ៖ លទ្ធផលតែងត្រឹមត្រូវ ហើយអនុវត្តម្ដងទៀតមិនប្ដូរ */
[11,12,1,2,3,4,5,6,7,8,9,10].forEach(function(m){[0,1,2,3,4].forEach(function(d){
  var y=m>=11?2026:2027,sl=C.slotsOf([[d,2,"9NGS-C1","",""]],TM),a=plan({y:y,m:m,cur:new Date(y,m-1,1),slots:sl});
  ok(a&&a.dt&&C.wd(D_(a.dt))===d&&!HOL(y,m,+a.dt.slice(8))&&+a.dt.slice(5,7)===m,"month "+m+" day "+d);
  ok(plan({y:y,m:m,cur:D_(a.dt),slots:sl,sc:a.sc,tm:a.tm})===null,"stable "+m+"/"+d)})});
/* --- វិលជុំ --- */
ok(C.DEF_SKIP.join()==="T009,T011","default skip T009 + T011");
var T=[];for(var i=1;i<=13;i++)T.push({id:"T0"+(i<10?"0":"")+i,en:i!==4});
var el=C.eligibleIds(T,C.DEF_SKIP);
ok(el.length===10&&el.indexOf("T009")<0&&el.indexOf("T011")<0&&el.indexOf("T004")<0,"eligible excludes skip + disabled: "+el.length);
var cur=["T001","T002","T003","T004","T005","T006","T007","T008","T001","T002","T009","T011"],order=cur.map(function(_,i){return i});
var lk=cur.map(function(_,i){return i<2});
var nw=C.rotate(cur,lk,order,el);
ok(nw[0]==="T001"&&nw[1]==="T002","locked rows unchanged");
ok(el.every(function(id){return nw.indexOf(id)>=0}),"every eligible teacher has a turn");
ok(nw.slice(2).every(function(id){return el.indexOf(id)>=0}),"no excluded/disabled teacher in open rows");
ok(C.rotate(nw,lk,order,el).join()===nw.join(),"rotation idempotent");
ok(C.rotate(cur,cur.map(function(){return true}),order,el).join()===cur.join(),"all locked → unchanged (history kept)");
ok(C.rotate(cur,lk,order,[]).join()===cur.join(),"empty list safe");
ok(C.repId("2026-11","T001")==="2026-11_T001"&&C.inYear("2026-11",2026)&&C.inYear("2027-10",2026)&&!C.inYear("2026-10",2026)&&!C.inYear("2027-11",2026),"report id + school year");
/* --- ទិន្នន័យដាច់ដោយឡែក --- */
var body=D.replace(/\/\*[\s\S]*?\*\//g,"");
ok(!/saveO\(|\bob\.|push\("obs"\)|obsrows/.test(body),"demorpt.js never touches observation data");
/* normR + MAP.exrpt */
var data=[],XM=[11,12,1,2,3,4,5,6,7,8,9,10];eval(grab(SC,"function defO()","function loadO()"));
function jcl(x){return JSON.parse(JSON.stringify(x))}function pick(c,pre){var o={};Object.keys(c).forEach(function(p){if(p.indexOf(pre)===0)o[p.slice(pre.length)]=c[p]});return o}
var MAP={},rpt={r:{},th:[90,75,50]};eval(grab(D,"function normR(","function saveR()"));
MAP.exrpt.load({"exrpt/2026-11_T001":{t:"T001",o:"T002"}});
var row=rpt.r["2026-11_T001"];
ok(row&&row.sc.length===33&&row.cm.length===33&&row.g.length===6&&row.m==="2026-11"&&!("x" in row),"report row normalised");
var docs=MAP.exrpt.docs();ok(Object.keys(docs).sort().join()==="cfg/exrpt,exrpt/2026-11_T001","docs only exrpt + cfg/exrpt");
ok(JSON.stringify(docs).indexOf("undefined")<0,"no undefined");
MAP.exrpt.load({});ok(Object.keys(rpt.r).length===0,"empty cloud clears memory");
/* --- សិទ្ធិសរសេរ --- */
var who={id:"T5",role:"member"},ADM=false,LEAD=false;function isAdm(){return ADM}function canK(){return ADM||LEAD}
eval(grab(SC,"function canWrite(p,d,isNew)","function push(k)"));
var d={t:"T5",o:"T6"};
ok(canWrite("exrpt/x",d,false)&&canWrite("exrpt/x",{t:"T1",o:"T5"},false)&&!canWrite("exrpt/x",{t:"T1",o:"T2"},false)&&!canWrite("exrpt/x",d,true),"member: own rows update only");
ok(!canDel("exrpt/x",d)&&!canWrite("cfg/exrpt",{},false),"member: no delete / no cfg");
LEAD=true;ok(canWrite("exrpt/x",d,true)&&canDel("exrpt/x",d),"lead: create + delete");
ok(/\^exrpt\\\/\/\.test\(op\.p\)&&subMode\("exrpt"\)==="own"[\s\S]{0,200}updateDoc\(ref,px\)/.test(SC),"member writes use field patch (updateDoc) for exrpt");
/* --- subscribe · backup · rules · UI --- */
eval(grab(SC,"var TAB_SUB=","function ensureSub"));
ok(["ex","exrpt","sched","sig"].every(function(k){return TAB_SUB.p4.indexOf(k)>=0}),"p4 subscribes ex+exrpt+sched+sig");
ok(/DASH_SUB=\["ex","exrpt"/.test(SC)&&/k==="sched"\|\|k==="exrpt"\)\{sy\.seeded/.test(SC),"dashboard sub + never seeded");
ok(/if\(has\|\|k==="exrpt"\)/.test(SC),"applyCloud clears empty exrpt");
ok(/inputsReady\(\["teachers","ex","sched","exrpt"\]\)/.test(D),"auto update waits for server data");
ok(/"exrows","exrpt","obsrows"/.test(SC)&&/"exrows","exrpt","obsrows"/.test(ST),"BKC + storage panel include exrpt");
ok(/demoReports:window\.DEMO\?DEMO\.payload\(\)/.test(SC)&&/"demo","demoReports"/.test(SC)&&/DEMO\.restore\(obj\.demoReports\)/.test(SC),"backup/validate/restore");
ok(/cfg\/ex"\]\.skip=ex\.skip/.test(SC)&&/if\(sk\)ex\.skip=sk/.test(SC),"cfg/ex.skip synced");
var blk=grab(RU,"match /exrpt/{id}","// =====================");
ok(/allow read: if isAdmin\(\) \|\| isObsLead\(\)[\s\S]*resource\.data\.t[\s\S]*resource\.data\.o/.test(blk),"rules read private");
ok(/allow delete: if isAdmin\(\) \|\| isObsLead\(\)/.test(blk)&&/teacherNotesOnly\(\)/.test(blk)&&blk.indexOf("'dt'")<0&&blk.indexOf("'sc'")>0,"rules write limits");
ok(/match \/obsrows\/\{id\}/.test(RU),"obsrows rules still present");
["xseg","xv1","xv2","xv3","xrl","xrn","xi","xpv","xnx","xpr","xdel","xf","xyf","x3pr","x3t","x3h","xth","xt","xs","xd","xw","xy"].forEach(function(id){ok(H.indexOf('id="'+id+'"')>0,"html #"+id)});
ok(H.indexOf('src="demorpt.js?v=')>H.indexOf('src="sched.js?v='),"demorpt loads after sched");
print("demo: checks "+n+" bad "+bad);
