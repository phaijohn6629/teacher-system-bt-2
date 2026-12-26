/* 🧪 ហ្វឹកហាត់៖ ជួរផ្ញើពានរង្វាន់ · ចូលថ្នាក់ឡើងវិញ · គ្មានអ៊ីនធឺណិត · ស្ដារពានរង្វាន់ចាស់ · ស្ថានភាព (practice.js ពិត)
   ដំណើរការ៖ jsc tests/pracsync.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
var H=function(){return P};var P=new Proxy(H,{get:function(t,k){if(k===Symbol.toPrimitive)return function(){return""};if(k==="length")return 0;return P},apply:function(){return P},construct:function(){return P}});
function store(){var s={};return{s:s,getItem:function(k){return k in s?s[k]:null},setItem:function(k,v){s[k]=String(v)},removeItem:function(k){delete s[k]},clear:function(){Object.keys(s).forEach(function(k){delete s[k]})},get length(){return Object.keys(s).length},key:function(i){return Object.keys(s)[i]||null}}}
var window=this,document=P,localStorage=store(),sessionStorage=store(),location={hash:"",search:""},navigator={},setInterval=function(){},addEventListener=function(){},console={log:print,error:function(){},warn:function(){}};
var timers=[];var setTimeout=function(f,ms){timers.push(f);return timers.length},clearTimeout=function(){};
var asked=[],answer=true;var confirm=function(m){asked.push(m);return answer},alert=function(){};
eval(read("practice.js"));
var TQ=window.PRACT.TQ,CL=TQ.CL;
function fresh(){localStorage.clear();sessionStorage.clear();CL.code="";CL.cls=null;CL.me=null;CL.off=false;CL.why="";asked.length=0;answer=true;timers.length=0;FLreset()}
function FLreset(){}
/* Firestore ក្លែង៖ setDoc រង់ចាំ (ដោះដោយ ack/fail) */
var W=[],mode="wait",docs={};
CL.F={doc:function(db,c,id){return{c:c,id:id}},serverTimestamp:function(){return"TS"},
  setDoc:function(ref,d,o){var rec={ref:ref,d:JSON.parse(JSON.stringify(d)),o:o};W.push(rec);
    if(mode==="ok")return Promise.resolve();if(mode==="deny")return Promise.reject({code:"permission-denied"});if(mode==="deny-rc")return d.rc?Promise.reject({code:"permission-denied"}):Promise.resolve();if(mode==="net")return Promise.reject({code:"unavailable"});
    return new Promise(function(y,r){rec.y=y;rec.r=r})},
  getDoc:function(ref){return docs[ref.id]?Promise.resolve({exists:function(){return true},data:function(){return JSON.parse(JSON.stringify(docs[ref.id]))}}):Promise.resolve({exists:function(){return false}})}};
CL.db={};
function login(code,k,nm,g){CL.code=code;CL.cls={cls:"12A",g:g||12,names:[{k:"S1",n:"ដារា"},{k:"S2",n:"ស្រីពៅ"}]};CL.me={k:k,n:nm};}

/* ១ ជួរចងនឹងសិស្ស+ថ្នាក់ពេលទទួលបាន · ឧបករណ៍ជាមួយ មិនលាយសិស្ស */
fresh();mode="ok";W.length=0;
login("CODE1","S1","ដារា");TQ.send(22,1);
login("CODE1","S2","ស្រីពៅ");TQ.send(22,2);
login("CODE2","S1","ដារា");TQ.send(31,1);
var q=TQ.qRead();eq(q.map(function(e){return[e.c,e.k,e.l+"-"+e.v]}),[["CODE1","S1","22-1"],["CODE1","S2","22-2"],["CODE2","S1","31-1"]],"each entry carries its class code and student key");
drainMicrotasks();
var sent=W.map(function(w){return[w.ref.id,Object.keys(w.d.t).join()]}).sort(function(a,b){return a[0]<b[0]?-1:1});
eq(sent,[["CODE1_S1","22-1"],["CODE1_S2","22-2"],["CODE2_S1","31-1"]],"each trophy lands under its own student after the name was switched");
ok(W.every(function(w){return w.o&&w.o.merge===true&&w.d.u==="TS"&&!w.d.rc}),"merge writes, no rc flag on normal trophies");
eq(TQ.qRead().length,0,"confirmed entries leave the queue");

/* ២ ការផ្ញើជាន់គ្នា មិនបាត់ធាតុដែលមិនទាន់បញ្ជាក់ */
fresh();mode="wait";W.length=0;login("CODE1","S1","ដារា");
TQ.send(22,1);TQ.send(22,2);drainMicrotasks();
eq(W.length,1,"one in-flight write while the first send is unconfirmed");
TQ.send(22,3);TQ.send(22,4);drainMicrotasks();eq(W.length,1,"overlapping flushes wait instead of racing");
eq(TQ.qRead().length,4,"nothing removed before the cloud confirms");
W[0].y();drainMicrotasks();drainMicrotasks();
eq(TQ.qRead().map(function(e){return e.l+"-"+e.v}),["22-3","22-4"],"only the confirmed entries were removed; entries queued meanwhile survive");
eq(W.length,2,"a follow-up send carries the entries that arrived during the first");
eq(Object.keys(W[1].d.t).sort(),["22-3","22-4"],"follow-up has exactly the new trophies");
W[1].y();drainMicrotasks();drainMicrotasks();eq(TQ.qRead().length,0,"queue empty after both confirmations");

/* ៣ បរាជ័យ → រក្សាជួរ · permission-denied + rc → ព្យាយាមម្ដងទៀតគ្មាន rc */
fresh();mode="net";W.length=0;login("CODE1","S1","ដារា");TQ.send(22,1);drainMicrotasks();drainMicrotasks();
eq(TQ.qRead().length,1,"network failure keeps the entry");
mode="deny";TQ.flush();drainMicrotasks();drainMicrotasks();eq(TQ.qRead().length,1,"closed link keeps the entry");
ok(/បិទ/.test(CL.why),"closed link is explained");
var st=TQ.statusOf({code:"CODE1",cls:CL.cls,me:CL.me,pending:TQ.qRead().length,off:false,why:CL.why});ok(/កំពុងរង់ចាំបញ្ជូន/.test(st.b)&&st.cls==="wait","status says waiting: "+st.b);
fresh();mode="deny-rc";W.length=0;login("CODE1","S1","ដារា");answer=true;
localStorage.setItem("prac12",JSON.stringify({"22":{"1":1}}));TQ.offer();drainMicrotasks();drainMicrotasks();
eq(W.map(function(w){return!!w.d.rc}),[true,false],"rules without rc: retried without the flag, trophy still delivered");eq(TQ.qRead().length,0,"delivered");

/* ៤ ស្ថានភាព */
var S0=TQ.statusOf({code:"",cls:null,me:null,pending:0});ok(/មិនទាន់ភ្ជាប់ថ្នាក់/.test(S0.a)&&S0.cls==="off","not connected");
var S1=TQ.statusOf({code:"C",cls:{cls:"12A"},me:{n:"ដារា"},pending:0});ok(/បានភ្ជាប់ជាមួយ៖ ដារា/.test(S1.a)&&/បានបញ្ជូនរួច/.test(S1.b)&&S1.cls==="ok","connected and synced");
var S2=TQ.statusOf({code:"C",cls:{cls:"12A"},me:{n:"ដារា"},pending:2});ok(/កំពុងរង់ចាំបញ្ជូន/.test(S2.b)&&!/បានបញ្ជូនរួច/.test(S2.b),"queued");
var S3=TQ.statusOf({code:"C",cls:{cls:"12A"},me:null,pending:0});ok(/មិនទាន់ជ្រើសឈ្មោះ/.test(S3.b),"no name picked");
ok(/គ្មានអ៊ីនធឺណិត/.test(TQ.statusOf({code:"C",cls:{cls:"x"},me:{n:"ក"},pending:1,off:true}).b),"offline wording");

/* ៥ ជួរចាស់ pracQ_{កូដ} → ជួរថ្មី ចងនឹងឈ្មោះដែលចងចាំ */
fresh();localStorage.setItem("pracQ_CODE9",JSON.stringify([[22,1,111],[22,2,222]]));localStorage.setItem("pracMe_CODE9",JSON.stringify({k:"S9",n:"វិបុល"}));localStorage.setItem("pracCls_CODE9",JSON.stringify({cls:"12B",g:12}));
eq(TQ.qMigrate(),2,"two legacy entries migrated");eq(TQ.qRead().map(function(e){return[e.c,e.k,e.n,e.g,e.l,e.v,e.ts]}),[["CODE9","S9","វិបុល",12,22,1,111],["CODE9","S9","វិបុល",12,22,2,222]],"bound to the remembered student, original times kept");
ok(localStorage.getItem("pracQ_CODE9")===null,"legacy key removed only after migration");
fresh();localStorage.setItem("pracQ_CODE8",JSON.stringify([[22,1,1]]));TQ.qMigrate();ok(localStorage.getItem("pracQ_CODE8")!==null&&TQ.qRead().length===0,"unknown student: legacy queue left untouched (never guessed)");

/* ៦ ចងចាំថ្នាក់ + ចូលស្វ័យប្រវត្តិ (គ្មាន #c=) */
fresh();docs.CODE1={cls:"12A",g:12,open:true,names:[{k:"S1",n:"ដារា"},{k:"S2",n:"ស្រីពៅ"}]};mode="ok";
localStorage.setItem("pracMe_CODE1",JSON.stringify({k:"S2",n:"ស្រីពៅ"}));
location.hash="#c=CODE1";TQ.route();drainMicrotasks();drainMicrotasks();drainMicrotasks();
eq([CL.code,CL.me&&CL.me.k,CL.off],["CODE1","S2",false],"class and remembered name restored from the link");
eq(TQ.lastGet().code,"CODE1","class remembered for next time");
CL.code="";CL.cls=null;CL.me=null;location.hash="";   /* ផ្ទាំងសិស្ស / QR / App៖ គ្មានកូដ */
TQ.route();drainMicrotasks();drainMicrotasks();drainMicrotasks();
eq([CL.code,CL.me&&CL.me.k],["CODE1","S2"],"no code in the hash: rejoined automatically");
CL.code="";CL.cls=null;CL.me=null;location.hash="#g=9&l=3&v=1";TQ.route();drainMicrotasks();drainMicrotasks();eq(CL.code,"","a remedial link for another grade is not forced into the class");
location.hash="#g=12&l=22&v=1";TQ.route();drainMicrotasks();drainMicrotasks();drainMicrotasks();eq(CL.code,"CODE1","a remedial link for the class grade keeps the class");
/* ចាកចេញ → មិនចូលម្ដងទៀតដោយខ្លួនឯង */
CL.me=CL.me;TQ.leave();CL.code="";location.hash="";TQ.route();drainMicrotasks();drainMicrotasks();eq(CL.code,"","after «leave» nothing rejoins by itself");
ok(TQ.lastGet()===null,"leave forgets the class");
/* តំណមិនស្គាល់ពេលចូលស្វ័យប្រវត្តិ → ហាត់ម្នាក់ឯង (មិនបង្ហាញទំព័រកំហុស) · តំណបិទ → ទុកកូដ */
fresh();localStorage.setItem("pracLast",JSON.stringify({code:"GONE1",g:12,cls:"12A",t:Date.now()}));location.hash="";TQ.route();drainMicrotasks();drainMicrotasks();drainMicrotasks();
eq(CL.code,"","unknown remembered class → practise alone");ok(TQ.lastGet()===null,"an unknown class is forgotten");
fresh();docs.SHUT={cls:"12A",g:12,open:false,names:[]};localStorage.setItem("pracLast",JSON.stringify({code:"SHUT",g:12,cls:"12A",t:Date.now()}));TQ.route();drainMicrotasks();drainMicrotasks();drainMicrotasks();
eq(CL.code,"","closed class → practise alone");ok(TQ.lastGet()&&TQ.lastGet().code==="SHUT","a closed link stays remembered (teacher may reopen)");ok(/បិទ/.test(CL.why),"reason kept for the status bar");
fresh();localStorage.setItem("pracLast",JSON.stringify({code:"OLD11",g:12,cls:"12A",t:Date.now()-400*864e5}));ok(TQ.lastGet()===null,"a very old remembered class expires");

/* ៧ គ្មានអ៊ីនធឺណិតពេលបើក → ហាត់បន្ត · ពានរង្វាន់ចូលជួរ · ផ្ញើពេលត្រឡប់មកវិញ */
fresh();localStorage.setItem("pracMe_CODE1",JSON.stringify({k:"S1",n:"ដារា"}));localStorage.setItem("pracCls_CODE1",JSON.stringify({cls:"12A",g:12}));
var okFail=TQ.fail("CODE1",false,{code:"unavailable"});CL.code="CODE1";
ok(okFail===true&&CL.off===true&&CL.me&&CL.me.k==="S1"&&CL.cls.cls==="12A","offline start with a remembered class and name continues");
mode="net";W.length=0;TQ.setProg(22,1);drainMicrotasks();drainMicrotasks();
eq(TQ.qRead().map(function(e){return[e.c,e.k,e.l+"-"+e.v]}),[["CODE1","S1","22-1"]],"trophy earned offline is queued for the right student");
ok(/កំពុងរង់ចាំបញ្ជូន/.test(TQ.statusOf({code:CL.code,cls:CL.cls,me:CL.me,pending:1,off:CL.off}).b),"status shows it is waiting");
mode="ok";CL.off=false;TQ.flush();drainMicrotasks();drainMicrotasks();eq(TQ.qRead().length,0,"sent once the connection is back");
fresh();ok(TQ.fail("NEVER",false,{code:"unavailable"})===false,"no remembered class and no network → the error page");

/* ៨ ពានរង្វាន់ចាស់ក្នុងឧបករណ៍ → សុំបញ្ជាក់ឈ្មោះ មុនបញ្ជូន · ស្លាក rc */
fresh();mode="wait";W.length=0;login("CODE1","S1","ដារា");
localStorage.setItem("prac12",JSON.stringify({"22":{"1":1,"2":1},"31":{"1":1}}));
eq(TQ.recList(12).length,3,"three device-only trophies found");
answer=false;TQ.offer();ok(asked.length===1&&/ដារា/.test(asked[0]),"asks with the student's name");eq(TQ.qRead().length,0,"declined: nothing queued");
asked.length=0;TQ.offer();eq(asked.length,0,"declined set is not asked again");
localStorage.setItem("prac12",JSON.stringify({"22":{"1":1,"2":1},"31":{"1":1},"41":{"1":1}}));TQ.offer();eq(asked.length,1,"a new device-only trophy asks again");
sessionStorage.clear();answer=true;asked.length=0;TQ.offer();ok(asked.length===1,"a new visit asks again (a wrong tap is not permanent)");
eq(TQ.qRead().length,4,"confirmed: queued");ok(TQ.qRead().every(function(e){return e.rc===true&&e.k==="S1"&&e.c==="CODE1"}),"every recovered entry is flagged and bound to the confirmed student");
drainMicrotasks();eq(Object.keys(W[0].d.rc).sort(),["22-1","22-2","31-1","41-1"],"rc map reaches the cloud");
W[0].y();drainMicrotasks();drainMicrotasks();eq(TQ.recList(12).length,0,"already queued trophies are not offered again");
/* ពានរង្វាន់ដែលទទួលបានពេលភ្ជាប់ មិនត្រូវបានស្នើជា «ស្ដារឡើងវិញ» */
fresh();mode="ok";login("CODE1","S1","ដារា");TQ.setProg(22,1);drainMicrotasks();eq(TQ.recList(12).length,0,"trophy earned while connected is not offered for recovery");
/* ឈ្មោះផ្សេងនៅឧបករណ៍ដដែល៖ ពានរង្វាន់របស់អ្នកមុន មិនស្នើទៅអ្នកថ្មី */
login("CODE1","S2","ស្រីពៅ");eq(TQ.recList(12).length,0,"a second student on the same device is not offered the first student's trophies");

/* ៩ ក្បួនសុវត្ថិភាព + ការភ្ជាប់ UI */
var rules=read("firestore.rules"),pr=rules.slice(rules.indexOf("match /prt/{id}"),rules.indexOf("match /pcert"));
ok(/hasOnly\(\['c','k','n','g','t','u','rc'\]\)/.test(pr)&&/rc is map/.test(pr),"rules accept the optional rc map");
var src=read("practice.js");
ok(/id=clst|"clst"/.test(src)&&/data-leave/.test(src),"status bar present");
ok(/PX\.start\(\)/.test(read("practice.html")),"practice.html starts the app");
ok(!/CL\.q\b/.test(src),"old shared queue gone");

/* ១០ គន្លឹះស្ថិរភាពសិស្សគ្មាន ID (STID.sids) · ត្រូវតែមិនអាស្រ័យលេខលំដាប់ */
var SD=read("stid.js");
var ST={};(new Function("root",SD.replace(/\}\)\(this\);\s*$/,"})(root);")))(ST);var S=ST.STID;
var C0={st:[{id:"",n:"ដារា"},{id:"A1",n:"ចាន់"},{id:"",n:"ស្រីពៅ"},{id:"",n:"វិបុល"}]};
var K0=S.sids(C0);
ok(K0[1]==="A1"&&/^h[0-9a-f]{16}$/.test(K0[0])&&K0[0]!==K0[2],"ID kept; no-ID students get h+hash keys");
ok(/^[A-Za-z0-9_-]{1,64}$/.test(K0[0])&&!/^g_/.test(K0[0]),"key is rules-safe and never looks like a guest");
/* ចូល + រៀបលំដាប់ឡើងវិញ → គន្លឹះដដែលតាមឈ្មោះ */
var C1={st:[{id:"",n:"វិបុល"},{id:"",n:"កែវ"},{id:"",n:"ដារា"},{id:"A1",n:"ចាន់"},{id:"",n:"ស្រីពៅ"}]};var K1=S.sids(C1);
eq([K1[0],K1[2],K1[4]],[K0[3],K0[0],K0[2]],"insertion and reordering never change a student's key");
ok(S.sid({n:"ដារា"},0)==="n1"&&S.sid({n:"ដារា"},2)==="n3","legacy sid(s,i) still positional (old records stay readable)");
eq(S.sids({st:[{id:"",n:" ដារា  "},{id:"",n:"ដារា"}]}).map(function(k){return k.replace(/^h[0-9a-f]{16}/,"H")}),["H","H-2"],"identical names get -2 by order; spaces ignored");
eq(S.sids({st:[{id:"",n:""},{id:"",n:"ក"},{id:"",n:""}]}).map(function(k){return/^h/.test(k)?"h":k}),["n1","h","n3"],"nameless student falls back to the legacy roll key");
ok(S.sids({st:[{id:"១២៣",n:"ក"}]})[0]==="123","Khmer-digit ID normalised as before");
/* ឈ្មោះចាស់ + លេខលំដាប់ចាស់ = aliases */
var C2={st:[{id:"",n:"កែវ"},{id:"",n:"ដារ៉ា",pn:["ដារា"]}]};
eq(S.keyAliases(C2,1),[S.nameSid("ដារា"),"n2"],"renamed student: old-name hash + old roll key are aliases");
eq(S.keyAliases({st:[{id:"X1",n:"ក"}]},0),[],"students with an ID have no aliases");
/* ID លេខបាត់ «0» នាំមុខ → alias (ឈ្មោះត្រូវតែត្រូវគ្នា ដោយអ្នកហៅ) */
var CZ={st:[{id:"0109305",n:"ក"},{id:"0110070",n:"ខ"},{id:"110070x",n:"គ"},{id:"2001",n:"ឃ"},{id:"02001",n:"ង"}]};
eq(S.keyAliases(CZ,0),["109305"],"leading-zero ID gets the stripped alias");
eq(S.keyAliases(CZ,3),[],"ID without leading zero: no alias");
eq(S.keyAliases(CZ,2),[],"non-numeric ID: no alias");
eq(S.keyAliases(CZ,4),[],"alias skipped when it equals another student's real ID");
var ZI={classes:[{o:"T1",n:"9B",st:CZ.st.slice(0,2).concat([{id:"",n:"ច"},{id:"",n:"ឆ"}])}],pcls:[{id:"Z",o:"T1",cls:"9B",g:9,names:[]}],prt:[
 {id:"Z_109305",c:"Z",k:"109305",n:"ក",g:9,t:{"1-1":1}},
 {id:"Z_110070",c:"Z",k:"110070",n:"ណ",g:9,t:{"1-1":1}},
 {id:"Z_999",c:"Z",k:"999",n:"ក",g:9,t:{"1-1":1}}]};
var ZR=(function(){(new Function(read("tools/check_prt_recovery.js")))();return window.PRTCHECK})().analyse(S,ZI);
eq([ZR.summary.legacyUnique,ZR.summary.orphan],[2,1],"zero-stripped key + same name recovers; wrong name for that key is not forced");
eq(ZR.plan.map(function(x){return x.from+">"+x.to}).sort(),["109305>0109305","999>0109305"],"plan maps stripped key to real ID");
ok(S.isAnon("n12")&&S.isAnon(K0[0])&&S.isAnon(K0[0]+"-2")&&!S.isAnon("A1")&&!S.isAnon("g_0123456789ab"),"isAnon recognises legacy and new anonymous keys only");
/* ត្រូវគ្នាជាមួយ monthly.practiceRows: n1/n2 ចាស់ ផ្គូផ្គងដោយឈ្មោះ · hash ថ្មី ផ្គូផ្គងដោយគន្លឹះ */
var MS=read("monthly.js");
ok(/STID\.keyAliases\(c,i\)/.test(MS)&&/STID\.sids\(c\)/.test(MS)&&!/STID\.sid\(s,i\)/.test(MS),"monthly.js uses sids + aliases, no positional sid left");
var QS=read("quiz.js"),XS=read("exam.js");
ok(!/STID\.sid\(s,i\)/.test(QS)&&!/STID\.sid\(s,i\)/.test(XS)&&/STID\.sids\(c\)/.test(QS)&&/STID\.sids\(c\)/.test(XS),"quiz.js and exam.js issue keys through sids");

/* ១១ ឧបករណ៍ពិនិត្យ prt (អានតែប៉ុណ្ណោះ) */
(new Function(read("tools/check_prt_recovery.js")))();var CKX=window.PRTCHECK;
var CKsrc=read("tools/check_prt_recovery.js");
ok(!/setDoc|updateDoc|deleteDoc|writeBatch|runTransaction|\.set\(|\.update\(|\.delete\(/.test(CKsrc.replace(/\/\*[\s\S]*?\*\//,"")),"recovery tool contains no write call");
var RC={st:[{id:"A1",n:"ចាន់"},{id:"",n:"ដារា"},{id:"",n:"ស្រីពៅ"},{id:"",n:"វិបុល"},{id:"",n:"សុខ"},{id:"",n:"សុខ"}]};
var RK=S.sids(RC);
var inp={classes:[{o:"T1",n:"12A",st:RC.st}],pcls:[{id:"C1",o:"T1",cls:"12A",g:12,names:[]}],prt:[
 {id:"C1_"+RK[1],c:"C1",k:RK[1],n:"ដារា",g:12,t:{"22-1":1}},
 {id:"C1_n3",c:"C1",k:"n3",n:"ស្រីពៅ",g:12,t:{"22-1":1,"22-5":1},rc:{"22-5":true}},
 {id:"C1_n9",c:"C1",k:"n9",n:"សុខ",g:12,t:{"31-1":1}},
 {id:"C1_n7",c:"C1",k:"n7",n:"អតីត",g:12,t:{"31-1":1},rc:{"31-1":true}},
 {id:"C1_g_abc",c:"C1",k:"g_abc",n:"ភ្ញៀវ",g:12,t:{"31-1":1}},
 {id:"C1_A1",c:"C1",k:"A1",n:"ចាន់",g:12,t:{"31-1":1}},
 {id:"C1_n2",c:"C1",k:"n2",n:"ដារា",g:12,t:{"31-2":1}}]};
var snap=JSON.stringify(inp);
var RP=CKX.analyse(S,inp),SM=RP.summary;
eq([SM.scanned,SM.matched,SM.legacyUnique,SM.legacyAmbiguous,SM.orphan,SM.guests],[7,2,2,1,1,1],"counts: matched / legacy-unique / ambiguous / orphan / guest");
eq([SM.rcDocs,SM.rcTrophies,SM.rcInOrphan],[2,2,1],"rc trophies counted, with those in orphan records");
eq(RP.plan.map(function(x){return x.from+">"+x.student}).sort(),["n2>ដារា","n3>ស្រីពៅ"],"repair plan lists only unique-name matches");
ok(JSON.stringify(inp)===snap,"analysis never mutates its input");
ok(/គ្មានសិស្ស/.test(RP.classes[0].items.filter(function(i){return i.k==="n7"})[0].why)&&/ឈ្មោះដូចគ្នា 2/.test(RP.classes[0].items.filter(function(i){return i.k==="n9"})[0].why),"reasons are reported");
ok(/សរសេរ|មិនសរសេរ/.test(CKX.report(RP))&&/orphan/.test(CKX.report(RP)),"report text produced");
/* 🛡️ prt update៖ គ្មានគន្លឹះ t បាត់ · កែបានតែវាលដែលអនុញ្ញាត · security_alerts៖ id កំណត់ + create តែមួយ */
ok(/allow create: if prtOk\(\)/.test(pr)&&/allow update: if prtOk\(\)/.test(pr),"prt create and update both use the shape check");
ok(/affectedKeys\(\)\.hasOnly\(\['n','g','t','u','rc'\]\)/.test(pr),"prt update limited to n/g/t/u/rc");
ok(/t\.keys\(\)\.hasAll\(resource\.data\.get\('t', \{\}\)\.keys\(\)\)/.test(pr),"prt update never drops a t key");
ok(!/allow create, update/.test(pr),"prt no longer shares one rule for create and update");
var sa=rules.slice(rules.indexOf("match /security_alerts/{aid}"),rules.indexOf("pgp.js"));
ok(/aid\.matches\('\[a-z0-9\]\{8,16\}_20\[0-9\]\{6\}_\[wl\]'\)/.test(sa)&&/allow update: if isAdmin\(\) && changedOnly\(\['rd'\]\)/.test(sa),"security_alerts: fixed id format, update Admin-only rd");
var sj=read("script.js"),m=/function secDev\(\)[\s\S]*?function secAlert\(type,id,n,kind\)\{[\s\S]*?\.catch/.exec(sj);
ok(!!m&&/secDev\(\)\+"_"\+new Date\(\)\.toISOString\(\)\.slice\(0,10\)/.test(m[0])&&!/Math\.random\(\)\.toString\(36\)\.slice\(2,8\)\);\s*return window\.FB\.setDoc/.test(m[0]),"secAlert builds device_day_kind id");
ok(/,"w"\);/.test(sj)&&/,"l"\);o\.n=0/.test(sj),"both secAlert callers pass a kind");
var ids=["abcd1234wxyz_20261226_w","abcd1234_20261226_l"],bads=["a_20261226_w","abcd1234_2026122_w","abcd1234_20261226_x","ABCD1234_20261226_w","abcd1234_20261226_w/x"];
var rx=/^[a-z0-9]{8,16}_20[0-9]{6}_[wl]$/;ok(ids.every(function(x){return rx.test(x)})&&bads.every(function(x){return !rx.test(x)}),"id pattern accepts good and rejects bad samples");
print("pracsync: checks "+n+" bad "+bad);
