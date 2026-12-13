/* 🧪 កាត់ Firestore Reads (R2/R3)៖ អានម្ដង+TTL ជំនួស listener · ប្ដូរទៅ live ពេលបើកផ្ទាំងកែ · cache ៨ ម៉ោង + Tab ទី២
   ដំណើរការពីថតគម្រោង៖ jsc tests/reads.js   (កូដស្រង់ពីប្រភពពិត) */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var G=this,SC=read("script.js");
function grab(a,b){var i=SC.indexOf(a);if(i<0)throw"missing "+a;var j=SC.indexOf(b,i+a.length);if(j<0)throw"missing "+b;return SC.slice(i,j)}
function line(a){return grab(a,"\n")+"\n"}
var NOW=1e12;Date.now=function(){return NOW};
var T=[],tid=0;
G.setTimeout=function(f,ms){T.push({id:++tid,f:f,ms:ms||0});return tid};
G.clearTimeout=function(i){T=T.filter(function(t){return t.id!==i})};
function run(){for(var k=0;k<60;k++){drainMicrotasks();if(!T.length)break;T.sort(function(a,b){return a.ms-b.ms||a.id-b.id});var t=T.shift();if(t.ms<1000)t.f()}drainMicrotasks()}
function el(){return{hidden:true,style:{},dataset:{},innerHTML:"",addEventListener:function(){},querySelector:function(){return null},querySelectorAll:function(){return[]},classList:{add:function(){}},remove:function(){},appendChild:function(){},setAttribute:function(){}}}
var window=G,document={hidden:false,addEventListener:function(){},querySelector:function(){return null},querySelectorAll:function(){return[]},createElement:el,body:el(),activeElement:null};
G.addEventListener=function(){};
function mkStore(){var s={};return{s:s,getItem:function(k){return k in s?s[k]:null},setItem:function(k,v){s[k]=String(v)},removeItem:function(k){delete s[k]},key:function(i){return Object.keys(s)[i]},get length(){return Object.keys(s).length}}}
var localStorage=mkStore(),sessionStorage=mkStore();
var navigator={onLine:true},console={error:function(){},warn:function(){},info:function(){},log:function(){}};
var els={};function $(i){return els[i]||(els[i]=el())}
function esc(s){return String(s)}function kn(v){return String(v)}function notify(){}
/* ---------- Firestore ក្លែងក្លាយ (រាប់ការអានពី Server) ---------- */
var server=[],cached=[],listeners=[],SIZE={wr:3,ah:3,lib:4,exrows:12,obsrows:36,exrpt:2,profiles:9};
function qsnap(name){var a=[];for(var i=0;i<(SIZE[name]||0);i++)a.push({id:"d"+i,data:function(){return{o:"T001",u:"x"}}});
  return{size:a.length,empty:!a.length,forEach:function(f){a.forEach(f)},metadata:{fromCache:false}}}
function dsnap(){return{exists:function(){return true},data:function(){return{}},metadata:{fromCache:false}}}
var FB={doc:function(d,c,i){return{doc:c+"/"+i}},collection:function(d,c){return{c:c}},query:function(c){return c},where:function(){return{}},
  onSnapshot:function(ref){var L={name:ref.c||ref.doc,on:true};listeners.push(L);return function(){L.on=false}},
  getDocs:function(r){server.push(r.c);return Promise.resolve(qsnap(r.c))},getDoc:function(r){server.push(r.doc);return Promise.resolve(dsnap())},
  getDocsFromCache:function(r){cached.push(r.c);return Promise.resolve(qsnap(r.c))},getDocFromCache:function(r){cached.push(r.doc);return Promise.resolve(dsnap())},
  setDoc:function(){return Promise.resolve()},updateDoc:function(){return Promise.resolve()}};
var db={};G.FB=FB;G.db=db;G.FBIDB=true;
var data=[],tasks={},rs={c:{}},ex={r:[]},ob={r:[]},wr={r:{}},ah={r:{}},lib={i:[]},rt="",rc=0,unsubs=[],usersById={},profs={};
var prof={uid:"u1",id:"T001"},who={id:"T001",name:"ក",role:"admin",rl:""};
$("appSection").hidden=false;
function isAdm(){return true}function obsLead(){return true}function obsAll(){return true}function obsOwnList(){return[]}function canK(){return true}function render(){}function renderDash(){}function updateUserInfo(){}function bkRemind(){}
var PAGE="p0";function curPage(){return PAGE}function applyProfNames(){}
var AUTOCLOSE={sweep:function(){}};
eval.call(G,grab("var TTL_MS=","/* ឈ្មោះដែលគ្រូកែខ្លួនឯង (profiles.nm)"));
eval.call(G,grab("var sy={","/* Admin ម្នាក់ដំបូង")+line("function lsGet("));
refreshView=function(){};FB.auth={currentUser:{}};MAP.exrpt={};
var applied=[];MAP.teachers.load=function(){};Object.keys(MAP).forEach(function(k){MAP[k].load=function(){applied.push(k)};MAP[k].docs=function(){return{}}});
afterTeachers=function(){};migrateRs=function(){};
function live(){return listeners.filter(function(l){return l.on}).map(function(l){return l.name}).sort()}
function has(a,x){return a.indexOf(x)>=0}
var ONCE_COLS=["exrows","cfg/ex","obsrows","cfg/obs","exrpt","cfg/exrpt","wr/T001","ah","lib","profiles"];
/* ១) បើក Dashboard លើកដំបូង */
startSync();phase2();run();
ok(live().join()==="app/teachers,cfg/rs,rs,tasks","dashboard keeps only 4 listeners: "+live());
ok(ONCE_COLS.every(function(c){return has(server,c)}),"once collections fetched from server first time: "+server);
ok(["ex","obs","exrpt","wr","ah","lib"].every(function(k){return sy.first[k]&&has(applied,k)}),"once data applied");
ok(!srvOk("ex")&&!inputsReady(["ex"]),"once data never counts as server-confirmed (no auto writes)");
/* ២) Reload ក្នុង TTL → ០ read */
NOW+=10*60000;server=[];cached=[];listeners=[];startSync();phase2();run();
ok(server.length===0,"reload within TTL reads nothing from server: "+server);
ok(ONCE_COLS.every(function(c){return has(cached,c)}),"served from cache");
/* ៣) ក្នុង TTL មិនអានម្ដងទៀត · ហួស TTL អាន */
refreshOnce(false);run();ok(server.length===0,"refresh within TTL is free");
NOW+=31*60000;refreshOnce(false);run();
ok(ONCE_COLS.every(function(c){return has(server,c)}),"expired → refetched: "+server);
server=[];refreshOnce(true);run();ok(ONCE_COLS.every(function(c){return has(server,c)}),"manual refresh forces server");
/* ៤) cache ខ្វះ (ត្រូវបានលុប) → ទាញពី Server */
NOW+=60000;server=[];SIZE.lib=1;localStorage.setItem("ttl_u1_lib?",JSON.stringify({t:NOW,n:4}));fetchOnce("lib",false);run();
ok(has(server,"lib"),"partial cache falls back to server");SIZE.lib=4;
/* ៥) បើកផ្ទាំងកែ → live */
liveFor("p9");run();ok(has(live(),"wr/T001")&&!has(live(),"ah"),"p9 makes wr live only");
liveFor("p9");ok(live().filter(function(x){return x==="wr/T001"}).length===1,"no duplicate listener");
liveFor("p4");ok(has(live(),"exrows")&&has(live(),"exrpt"),"p4 makes ex+exrpt live");
/* ៦) សរសេរលើទិន្នន័យអានម្ដង → ប្ដូរទៅ live មុន ហើយរង់ចាំ Server */
push("ah");ok(has(live(),"ah"),"push() upgrades to live");ok(!srvOk("ah")&&sy.liveT.ah===NOW,"write waits for server confirmation");
server=[];NOW+=31*60000;refreshOnce(false);run();ok(!has(server,"wr/T001")&&!has(server,"ah"),"live keys are not polled");
ok(has(server,"lib")&&has(server,"obsrows"),"non-live keys still refresh");
/* ៧) ចាកចេញ/ចាប់ផ្ដើមឡើងវិញ → live កំណត់ឡើងវិញ */
listeners=[];startSync();phase2();run();ok(live().length===4,"restart returns to 4 listeners");
/* ៨) TAB ដែលកែទិន្នន័យ ត្រូវមានក្នុង ONCE_TABS ហើយ TAB_SUB ដដែល */
Object.keys(ONCE_TABS).forEach(function(k){ONCE_TABS[k].forEach(function(p){ok(has(TAB_SUB[p]||[],k),p+" subscribes "+k)})});
ok(/liveFor\(p\);[\s\S]{0,200}phase2\(\)/.test(SC),"show() upgrades before phase2");
ok(/orderBy\("ts","desc"\),F\.limit\(SEC_MAX\)/.test(SC),"security alerts listener is bounded");
ok((SC.match(/onSnapshot\(/g)||[]).length===2,"script.js has only 2 onSnapshot call sites");
/* ៩) R3 ៖ ការសម្រេចចិត្តរក្សា/លុប cache ពេលចាប់ផ្ដើម */
var boot=new Function("rem","localStorage","sessionStorage","window","indexedDB",grab("var IDLE_WIPE","var wipe = function")+";return{persist:persist,fresh:fresh}");
function B(rem,ls,ss){var a=mkStore(),b=mkStore();Object.keys(ls||{}).forEach(function(k){a.setItem(k,ls[k])});Object.keys(ss||{}).forEach(function(k){b.setItem(k,ss[k])});var idb={databases:1};return boot(rem,a,b,{indexedDB:idb},idb)}
var r=B(false,{fsLive:NOW-5000});ok(r.persist&&!r.fresh,"second tab shares persistence");
r=B(false,{fsLive:NOW-3*36e5});ok(r.persist&&!r.fresh,"3 h idle keeps cache");
r=B(false,{fsLive:NOW-9*36e5});ok(r.persist&&r.fresh,"9 h idle wipes");
r=B(false,{fsWipe:"1"});ok(r.fresh,"after logout wipes");
r=B(false,{fsWipe:"1",fsLive:NOW-5000});ok(r.persist&&!r.fresh,"never wipes while another tab is alive");
r=B(false,{fsLive:NOW-9*36e5},{fsSess:"1"});ok(r.persist&&!r.fresh,"same-tab reload keeps cache");
r=B(false,{},{fsMem:"1"});ok(!r.persist&&!r.fresh,"other account with shared cache locked → memory");
r=B(true,{});ok(r.persist&&!r.fresh,"remember-me always persistent");
/* ១០) meetings.js ៖ ការគូរឡើងវិញពេលកំពុងផ្ទុក មិន query ស្ទួន */
var MJ=read("meetings.js"),mi=MJ.indexOf("function load(){"),mj=MJ.indexOf("function fetchAll(){");
var calls=0,release;
var mk=new Function("fetchAll","console","var loading=null;"+MJ.slice(mi,mj)+";return load")(function(){calls++;return new Promise(function(r){release=r})},console);
var p1=mk(),p2=mk();ok(calls===1&&p1===p2,"meetings: one load while in flight");
release();drainMicrotasks();mk();ok(calls===2,"meetings: loads again after the previous one finished");
/* ១១) ការលុប cache ពេលទំនេរ ត្រូវពន្យារ បើមានទិន្នន័យមិនទាន់ផ្ញើ (≤ ៧២ ម៉ោង) */
var pm=function(h){return JSON.stringify({u:"a",t:NOW-h*36e5,n:1})};
r=B(false,{fsLive:NOW-9*36e5,fsPend:pm(9)});ok(r.persist&&!r.fresh,"unsent writes postpone the 8 h wipe");
r=B(false,{fsWipe:"1",fsPend:pm(1)});ok(r.persist&&!r.fresh,"unsent writes of another account survive a logout flag");
r=B(false,{fsLive:NOW-73*36e5,fsPend:pm(73)});ok(r.fresh,"after 72 h the cache is wiped");
r=B(false,{fsLive:NOW-9*36e5,fsPend:"{bad"});ok(r.fresh,"a broken marker does not block the wipe");
/* ១២) Admin users៖ query តែគណនី admin/member */
var q=null,realC=FB.collection,realG=FB.getDocs,realW=FB.where,realQ=FB.query;
FB.collection=function(d,c){return{c:c}};FB.where=function(k,o,v){return[k,o,v]};FB.query=function(c,w){return{c:c.c,w:w}};
FB.getDocs=function(x){q=x;return Promise.resolve({forEach:function(f){f({id:"u9",data:function(){return{id:"t009",role:"member",enabled:true,name:"n"}}})}})};
eval.call(G,grab("function loadUsers(){","/* Popup «ចូលប្រព័ន្ធជោគជ័យ»"));loadUsers();drainMicrotasks();
ok(q&&q.c==="users"&&q.w[0]==="role"&&q.w[1]==="in"&&q.w[2].join()==="admin,member","users: filtered query, monitor accounts not read");
ok(usersById.T009&&usersById.T009.enabled===true,"users: teacher accounts still indexed");
/* ១៣) សម្រង់អត្ថបទ៖ cache វត្តមាន ១០ នាទី */
var EJ=read("excerpt.js"),reads=0,fail=false;
var attApi=new Function("FB","db","notify","console",EJ.slice(EJ.indexOf("var attC={}"),EJ.indexOf("function attOfCls("))+";return{load:attLoad,clear:attClear,aged:attAged}")(
  {query:function(){return{}},collection:function(){return{}},where:function(){return{}},getDocs:function(){reads++;return fail?Promise.reject({code:"unavailable"}):Promise.resolve({forEach:function(){}})}},{},function(){},console);
function att(){attApi.load("2026-11");drainMicrotasks();return reads}
ok(att()===1,"att: first load");NOW+=9*60000;ok(att()===1,"att: cached for 9 min");NOW+=2*60000;ok(att()===2,"att: refetched after 10 min");
NOW+=30000;attApi.aged();ok(att()===2,"att: teacher/month change within 60 s keeps cache");NOW+=31000;attApi.aged();ok(att()===3,"att: teacher/month change after 60 s refetches");
attApi.clear("2026-11");ok(att()===4,"att: cleared after a save in this tab");attApi.clear();ok(att()===5,"att: manual refresh");
fail=true;NOW+=11*60000;ok(att()===6,"att: error");NOW+=30000;ok(att()===6,"att: no retry within 60 s of an error");NOW+=31000;ok(att()===7,"att: retry after 60 s");
ok(/CXATT\.clear\(mo\)/.test(read("att.js"))&&/CXATT\.clear\(\)/.test(read("att.js")),"att.js clears the excerpt cache after save and migrate");
ok(/\$\("cxRef"\)\.onclick=function\(\)\{attClear\(\)/.test(EJ)&&/id="cxRef"/.test(read("index.html")),"p14 has a refresh button");
/* ១៤) វិភាគ៖ cache ១០ នាទី · stale ពេលវិញ្ញាសាប្ដូរ */
var AJ=read("analysis.js"),an=0,anErr=false;
var anApi=new Function("window","$","render","console","S",AJ.slice(AJ.indexOf("var DATA_TTL="),AJ.indexOf("/* តេស្ត t1/t2/c"))+";return{load:load,stale:stale,aged:aged,unsaved:unsaved}");
var AS={tid:"T001",data:{},busy:{},drafts:{}};
var anx=anApi({db:{},FB:{query:function(){return{}},collection:function(){return{}},where:function(){return{}},getDocs:function(){an++;return anErr?Promise.reject({code:"x"}):Promise.resolve({forEach:function(){}})}}},function(){return{hidden:true}},function(){},console,AS);
function al(){anx.load();drainMicrotasks();return an/2}
ok(al()===1,"analysis: first load");NOW+=9*60000;ok(al()===1,"analysis: cached 9 min");NOW+=2*60000;ok(al()===2,"analysis: refetched after 10 min");
anx.stale();ok(al()===3,"analysis: exam saved/deleted → refetch");
NOW+=30000;anx.aged();ok(al()===3,"analysis: change within 60 s keeps cache");NOW+=31000;anx.aged();ok(al()===4,"analysis: change after 60 s refetches");
anx.load(true);drainMicrotasks();ok(an/2===5,"analysis: 🔄 forces");
anx.load(true);anx.stale();drainMicrotasks();ok(AS.data.T001.at===0,"analysis: a save during a load is not hidden by the older result");
anErr=true;al();NOW+=30000;var was=al();NOW+=31000;ok(al()===was+1,"analysis: error retries after 60 s");
AS.drafts={x:{dirty:false}};ok(!anx.unsaved(),"analysis: clean drafts");AS.drafts.x.dirty=true;ok(anx.unsaved(),"analysis: unsaved scores reported");
ok(/ANX\.stale\(\)[\s\S]*ANX\.stale\(\)/.test(read("exam.js")),"exam save and delete mark analysis stale");
/* ១៥) អានម្ដង៖ ភ្ជាប់មិនបាន → សាកម្ដងទៀត ១វិ · ២វិ មុនកត់កំហុស */
var realGet=FB.getDocs,failN=0,tries=0;FB.getDocs=function(r){tries++;return failN-->0?Promise.reject({code:"unavailable"}):Promise.resolve(qsnap(r.c))};
FB.getDocsFromCache=null;
function once(fails,code){startSync();run();T=[];sy.err={};delete sy.first.lib;failN=fails;tries=0;
  FB.getDocs=function(r){tries++;return failN-->0?Promise.reject({code:code||"unavailable"}):Promise.resolve(qsnap(r.c))};
  var waits=[];fetchOnce("lib",false);drainMicrotasks();
  while(T.some(function(t){return t.ms===1000||t.ms===2000})){var t=T.filter(function(x){return x.ms===1000||x.ms===2000})[0];T.splice(T.indexOf(t),1);
    ok(!sy.err.lib,"retry: no error shown while retrying");waits.push(t.ms);t.f();drainMicrotasks()}
  return waits.join()}
ok(once(1)==="1000"&&tries===2&&sy.first.lib&&!sy.err.lib,"retry: succeeds on 2nd attempt");
ok(once(2)==="1000,2000"&&tries===3&&sy.first.lib&&!sy.err.lib,"retry: succeeds on 3rd attempt");
ok(once(9)==="1000,2000"&&tries===3&&sy.err.lib==="unavailable"&&!sy.first.lib,"retry: error after 3 attempts");
failN=0;fetchOnce("lib",false);drainMicrotasks();ok(sy.first.lib&&!sy.err.lib,"retry: a later success clears the error");
ok(once(9,"permission-denied")===""&&tries===1&&sy.err.lib==="permission-denied","retry: not for permission errors");
print("reads: checks "+n+" bad "+bad);
