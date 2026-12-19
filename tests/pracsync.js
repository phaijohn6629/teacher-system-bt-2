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
print("pracsync: checks "+n+" bad "+bad);
