/* 🧪 គណនីប្រធានថ្នាក់៖ Login (startSync របស់ monitor.js + subscribe ពិត) → ផ្ទុក mc → កែអវត្តមាន → រក្សាទុក (transaction) + ប្រវត្តិ
   ធ្លាប់គាំង «Cannot set properties of undefined (setting 'mc')» ព្រោះ sy.subd/E/srv មិនបានកំណត់ → Login មិនបាន
   ដំណើរការពីថតគម្រោង៖ jsc tests/leader.js   (កូដស្រង់ពីប្រភពពិត) */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var G=this,SC=read("script.js"),MO=read("monitor.js");
function grab(a,b){var i=SC.indexOf(a);if(i<0)throw"missing "+a;var j=SC.indexOf(b,i+a.length);if(j<0)throw"missing "+b;return SC.slice(i,j)}
function line(a){return grab(a,"\n")+"\n"}
/* ---------- ម៉ោង · DOM · storage ក្លែងក្លាយ ---------- */
var T=[],tid=0;
G.setTimeout=function(f,ms){T.push({id:++tid,f:f,ms:ms||0});return tid};
G.clearTimeout=function(i){T=T.filter(function(t){return t.id!==i})};
function run(){for(var k=0;k<60;k++){drainMicrotasks();if(!T.length)break;T.sort(function(a,b){return a.ms-b.ms||a.id-b.id});var t=T.shift();if(t.ms<20000)t.f()}drainMicrotasks()}
function el(){return{hidden:true,style:{},dataset:{},innerHTML:"",addEventListener:function(){},querySelector:function(){return null},querySelectorAll:function(){return[]},classList:{add:function(){}},remove:function(){},appendChild:function(){}}}
var window=G,document={hidden:false,addEventListener:function(){},querySelector:function(){return null},querySelectorAll:function(){return[]},createElement:el,body:el(),activeElement:null};
G.addEventListener=function(){};
var store={},localStorage={getItem:function(k){return k in store?store[k]:null},setItem:function(k,v){store[k]=String(v)},removeItem:function(k){delete store[k]}},sessionStorage=localStorage;
var navigator={onLine:true},console={error:function(){},warn:function(){},info:function(){},log:function(){}};
var els={};function $(i){return els[i]||(els[i]=el())}
function esc(s){return String(s)}function kn(v){return String(v)}function notify(m){G.NOTE=m}
var MK=["តុលា","វិច្ឆិកា","ធ្នូ","មករា","កុម្ភៈ"];
/* ---------- Firestore ក្លែងក្លាយ ---------- */
var DB={},LOG=[],listeners=[],FAIL=false;
function cp(x){return JSON.parse(JSON.stringify(x))}
function dsnap(p){return{exists:function(){return p in DB},data:function(){return cp(DB[p])},metadata:{fromCache:false}}}
var FB={doc:function(d,c,i){return{p:c+"/"+i}},collection:function(d,c){return{c:c}},query:function(c){return c},where:function(){return{}},
  onSnapshot:function(ref,o,next){listeners.push({ref:ref,next:next});return function(){}},
  runTransaction:function(d,fn){if(FAIL)return Promise.reject(new Error("offline"));var ops=[];
    return fn({get:function(r){return Promise.resolve(dsnap(r.p))},update:function(r,x){ops.push(["update",r.p,x])},set:function(r,x){ops.push(["set",r.p,x])}})
      .then(function(){ops.forEach(function(o){if(o[0]==="set")DB[o[1]]=cp(o[2]);else Object.keys(o[2]).forEach(function(k){DB[o[1]][k]=o[2][k]});LOG.push(o)})})},
  addDoc:function(c,x){LOG.push(["add",c.c,x]);return Promise.resolve()},serverTimestamp:function(){return"TS"},
  setDoc:function(r){LOG.push(["setDoc",r.p]);return Promise.resolve()},updateDoc:function(r){LOG.push(["updateDoc",r.p]);return Promise.resolve()}};
var db={};G.FB=FB;G.db=db;
/* ---------- ស្រទាប់ Sync ពិតពី script.js ---------- */
var data=[],tasks={},rs={c:{}},ex={r:[]},ob={r:[]},wr={r:{}},ah={r:{}},lib={i:[]},rt="",rc=0,unsubs=[],usersById={};
var prof={uid:"u1",id:"T001-10NGS-A-H",role:"monitor"},who={id:"T001",name:"ក",role:"monitor",rl:"ប្រធានថ្នាក់",mk:"T001_10NGS-A",mc:"10NGS-A",mr:"h",msn:"ក"};
$("appSection").hidden=false;
function isAdm(){return false}function obsLead(){return false}function obsAll(){return false}function obsOwnList(){return[]}function canK(){return false}function render(){}function updateUserInfo(){}function show(){}function bkRemind(){}
eval.call(G,grab("var sy={","/* Admin ម្នាក់ដំបូង")+line("function lsGet("));
var shown=0;refreshView=function(){shown++};
eval.call(G,MO);
/* ---------- ១) Login ---------- */
DB["mc/T001_10NGS-A"]={o:"T001",acc:{h:{id:prof.id,uid:"u1",en:true,sn:"ក"}},
  j:JSON.stringify({by:"t",at:0,ack:0,tn:"គ្រូ",cn:"10NGS-A",st:[{id:"S1",n:"សិស្ស ១"},{id:"S2",n:"សិស្ស ២",ab:{1:[1,0,0]}}],org:null,seat:null,sch:[[0,1,"10NGS-A","",""]],sca:[],cxr:[],cx:{}})};
var err="";try{startSync();run()}catch(e){err=String(e)}
ok(!err,"leader startSync does not throw: "+err);
ok(sy.subd&&sy.subd.mc===1&&Object.keys(sy.subd).join()==="mc","subscribes mc only");
ok(listeners.length===1&&listeners[0].ref.p==="mc/T001_10NGS-A","listens to own class doc");
try{listeners[0].next(dsnap("mc/T001_10NGS-A"));run()}catch(e){err=String(e)}
ok(!err,"first snapshot handled: "+err);
ok(rs.c.T001&&rs.c.T001[0].n==="10NGS-A"&&rs.c.T001[0].st.length===2,"class data loaded for leader");
ok(sy.first.mc===1&&srvOk("mc"),"mc marked server-confirmed");
ok(LOG.length===0,"login writes nothing: "+JSON.stringify(LOG));
/* ---------- ២) កែអវត្តមាន → រក្សាទុក ---------- */
rs.c.T001[0].st[0].ab={2:[2,1,0]};push("rs");run();
var up=LOG.filter(function(o){return o[0]==="update"&&o[1]==="mc/T001_10NGS-A"});
ok(up.length===1&&Object.keys(up[0][2]).join()==="j","one transaction, only field j");
var j=JSON.parse(DB["mc/T001_10NGS-A"].j);
ok(j.by==="m"&&j.at>j.ack,"marked as leader edit (by=m, at>ack)");
ok(JSON.stringify(j.st[0].ab)==='{"2":[2,1,0]}',"absence saved: "+JSON.stringify(j.st[0].ab));
ok(JSON.stringify(j.st[1].ab)==='{"1":[1,0,0]}'&&j.sch.length===1,"other student and timetable untouched");
ok(DB["mc/T001_10NGS-A"].acc.h.id===prof.id,"accounts untouched");
var lg=LOG.filter(function(o){return o[0]==="add"&&o[1]==="mclog"});
ok(lg.length===1&&lg[0][2].by===prof.id&&lg[0][2].o==="T001"&&lg[0][2].a.length===2,"activity log written: "+JSON.stringify(lg));
ok(!LOG.some(function(o){return/Doc$/.test(o[0])||/^(rs|cx)\//.test(o[1])}),"no write to teacher collections");
/* ---------- ៣) ដាច់បណ្ដាញ → រក្សាការកែ ហើយព្យាយាមម្ដងទៀត ---------- */
LOG.length=0;FAIL=true;rs.c.T001[0].st[1].ab={1:[1,0,0],2:[0,0,3]};push("rs");
(function(){drainMicrotasks();var t=T.filter(function(t){return t.ms===1200})[0];T.splice(T.indexOf(t),1);t.f();drainMicrotasks()})();
ok(LOG.length===0&&T.some(function(t){return t.ms===5000}),"failed save is kept and retry scheduled");
FAIL=false;run();
ok(JSON.stringify(JSON.parse(DB["mc/T001_10NGS-A"].j).st[1].ab)==='{"1":[1,0,0],"2":[0,0,3]}',"retry saves the edit");
print("leader: checks "+n+" bad "+bad);
