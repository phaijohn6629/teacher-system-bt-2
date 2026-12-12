/* 📤 ការសរសេរមិនទាន់ផ្ញើ៖ សួរមុនចាកចេញ · សញ្ញា fsPend · គណនីទី២ មិនលុបជួរ
   ដំណើរការពីថតគម្រោង៖ jsc tests/pendwrite.js   (កូដស្រង់ពី script.js ពិត) */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var SC=read("script.js");
function grab(a,b){var i=SC.indexOf(a);if(i<0)throw"missing "+a;var j=SC.indexOf(b,i+a.length);if(j<0)throw"missing "+b;return SC.slice(i,j)}
var PEND=grab("/*@PEND*/","/*@PEND-END*/"),LOGOUT=grab("function doLogout(){","/* ⚡ ចូលលឿន"),OWNER=grab("function cacheOwner(uid){","function enterApp(");
LOGOUT=LOGOUT.slice(0,LOGOUT.indexOf("/*@PEND*/"));
function mkStore(){var s={};return{s:s,getItem:function(k){return k in s?s[k]:null},setItem:function(k,v){s[k]=String(v)},removeItem:function(k){delete s[k]},clear:function(){Object.keys(s).forEach(function(k){delete s[k]})},key:function(i){return Object.keys(s)[i]},get length(){return Object.keys(s).length}}}
function env(o){
  o=o||{};
  var E={T:[],tid:0,now:1e12,asks:[],flushed:[],signOut:0,cleared:0,reload:0,pgp:0,notes:[],waits:[],ls:o.ls||mkStore(),ss:o.ss||mkStore()};
  E.sy={dirty:{},busy:{},fail:{},t:{}};E.MAP={tasks:1,rs:1,obs:1};
  var F={auth:{currentUser:{uid:o.uid||"u1"}},
    waitForPendingWrites:function(){return new Promise(function(y,x){E.waits.push({y:y,x:x})})},
    signOut:function(){E.signOut++;return Promise.resolve()},terminate:function(){return Promise.resolve()},clearIndexedDbPersistence:function(){E.cleared++;return Promise.resolve()}};
  E.win={FB:F,db:{},FBIDB:o.idb!==false,PEND_MAX:72*36e5};
  E.ack=function(){E.waits.splice(0).forEach(function(w){w.y()});drainMicrotasks()};
  var st=function(f,ms){E.T.push({id:++E.tid,f:f,at:E.now+(ms||0)});return E.tid},ct=function(i){E.T=E.T.filter(function(t){return t.id!==i})};
  /* ដើរនាឡិកា ms មិល្លីវិនាទី */
  E.run=function(ms){var end=E.now+ms;for(var k=0;k<500;k++){drainMicrotasks();E.T.sort(function(a,b){return a.at-b.at||a.id-b.id});if(!E.T.length||E.T[0].at>end)break;var t=E.T.shift();E.now=t.at;t.f()}E.now=end;drainMicrotasks()};
  var names="window,localStorage,sessionStorage,setTimeout,clearTimeout,Date,console,sy,MAP,flush,notify,confirm,pgpLogoutOk,location,stopSync";
  var args=[E.win,E.ls,E.ss,st,ct,{now:function(){return E.now}},{warn:function(){}},E.sy,E.MAP,
    function(k){E.flushed.push(k);if(o.onFlush)o.onFlush(E,k)},function(m){E.notes.push(m)},
    function(m){E.asks.push(m);return !!o.yes},function(){E.pgp++;return o.pgp!==false},{reload:function(){E.reload++}},function(){}];
  E.api=Function.apply(null,[names,PEND+LOGOUT+OWNER+";return{ask:askLogout,mark:pendMark,watch:pendWatch,held:pendHeld,logout:doLogout,owner:cacheOwner}"]).apply(null,args);
  return E;
}
var out=function(E){return E.signOut===1};
/* ១) គ្មានអ្វីនៅសល់ → ចាកចេញភ្លាម មិនសួរ */
var E=env();E.api.ask();E.ack();E.run(100);ok(out(E)&&!E.asks.length&&E.pgp===1,"nothing pending: logs out, no question");
/* ២) ជួរ SDK មិនដែលចប់ → សួរក្រោយ ៤ វិនាទី */
E=env();E.api.ask();E.run(3500);ok(!E.asks.length&&!out(E),"queued write: waits first");E.run(1000);
ok(E.asks.length===1&&!out(E)&&E.pgp===0&&E.cleared===0,"queued write: asks; Cancel keeps the session and does not touch p23 drafts");
E.api.ask();E.run(5000);ok(E.asks.length===2,"can try again after Cancel");
E=env({yes:true});E.api.ask();E.run(5000);ok(E.asks.length===1&&out(E)&&E.pgp===1,"queued write: OK logs out");
/* ៣) ផ្ញើចប់ក្នុងពេលរង់ចាំ */
E=env();E.api.ask();E.run(1500);E.ack();E.run(100);ok(out(E)&&!E.asks.length,"queue drains while waiting: no question");
/* ៤) ចុចពីរដង ពេលកំពុងពិនិត្យ */
E=env();E.api.ask();E.api.ask();E.run(5000);ok(E.asks.length===1,"double click asks once");
/* ៥) dirty → flush · រួចស្អាត */
E=env({onFlush:function(e,k){delete e.sy.dirty[k]}});E.sy.dirty.tasks=1;E.api.ask();E.ack();E.run(100);
ok(E.flushed.join()==="tasks"&&out(E)&&!E.asks.length,"dirty key is saved before logout");
/* ៦) ការរក្សាទុកបរាជ័យ → សាកម្ដងទៀត · នៅបរាជ័យ → សួរ */
E=env();E.sy.fail.rs=true;E.api.ask();E.ack();E.run(5000);ok(E.flushed.indexOf("rs")>=0&&E.asks.length===1,"failed save: retried, then asks");
E=env({onFlush:function(e,k){delete e.sy.dirty[k];e.sy.fail[k]=false}});E.sy.fail.rs=true;E.api.ask();E.ack();E.run(100);ok(out(E)&&!E.asks.length,"failed save that succeeds on retry: no question");
/* ៧) busy ចប់ក្នុងពេលរង់ចាំ */
E=env();E.sy.busy.obs=1;E.api.ask();E.run(1000);ok(!out(E)&&!E.asks.length,"busy: waits");E.sy.busy.obs=0;E.run(300);E.ack();E.run(100);ok(out(E)&&!E.asks.length,"busy finishes: logs out");
/* ៨) ប្រធានថ្នាក់ · វិញ្ញាសា · ទម្រង់ (modules are reached as window.X and as globals, like in the browser) */
var G=this;
function withMod(name,obj,fn){var e=env();G[name]=obj;e.win[name]=obj;try{e.api.ask();fn(e)}finally{delete G[name]}}
var mf=0;withMod("MONUI",{pending:function(){return true},flush:function(){mf++}},function(e){e.ack();e.run(5000);ok(mf===1&&e.asks.length===1,"monitor edits not written: flushed, then asks")});
var mp=true;withMod("MONUI",{pending:function(){return mp},flush:function(){mp=false}},function(e){e.ack();e.run(100);ok(out(e)&&!e.asks.length,"monitor edits written on flush: no question")});
var xf=0;withMod("EXAM",{pending:function(){return true},flush:function(){xf++}},function(e){e.ack();e.run(5000);ok(xf===1&&e.asks.length===1,"unsaved exam: flushed, then asks")});
withMod("MTSAVE",{dirty:function(){return true}},function(e){e.ack();e.run(100);ok(e.asks.length===1,"open meeting form: asks without waiting")});
withMod("ANX",{dirty:function(){return true}},function(e){e.ack();e.run(100);ok(e.asks.length===1,"unsaved analysis scores: asks")});
/* ៩) សញ្ញា fsPend */
E=env();E.api.mark();var p=JSON.parse(E.ls.s.fsPend);ok(p.u==="u1"&&p.t===E.now,"write sets the marker");ok(E.api.held("u1")&&!E.api.held("u2"),"marker belongs to one account");
E.ack();ok(!("fsPend" in E.ls.s),"marker cleared when the queue drains");
E=env();E.api.mark();var first=E.waits.splice(0);E.api.mark();first.forEach(function(w){w.y()});drainMicrotasks();ok("fsPend" in E.ls.s,"an older acknowledgement does not clear a newer write");E.ack();ok(!("fsPend" in E.ls.s),"…the newer one does");
E=env({idb:false});E.api.mark();ok(!("fsPend" in E.ls.s),"memory cache: no marker");
E=env();E.win.FB.auth.currentUser=null;E.api.mark();ok(!("fsPend" in E.ls.s),"signed out (security alert): no marker");
E=env();E.api.mark();E.now+=73*36e5;ok(!E.api.held("u1"),"marker expires after 72 h");
E=env();E.ls.setItem("fsPend",JSON.stringify({u:"u2",t:E.now,n:1}));E.api.watch();ok(!E.waits.length,"another account's marker is never cleared by us");
/* ១០) doLogout ដកតែសញ្ញារបស់ខ្លួន */
E=env();E.api.mark();E.api.logout();E.run(100);ok(!("fsPend" in E.ls.s)&&E.win.LEAVING===1&&E.cleared===1,"confirmed logout drops own marker and clears the cache");
E=env({idb:false,uid:"u2"});E.ls.setItem("fsPend",JSON.stringify({u:"u1",t:E.now,n:1}));E.api.logout();E.run(100);ok("fsPend" in E.ls.s,"second account's logout keeps the first account's marker");
/* ១១) cacheOwner */
function ls(age){var s=mkStore();s.setItem("fsUid","u1");if(age!=null)s.setItem("fsPend",JSON.stringify({u:"u1",t:1e12-age*36e5,n:1}));return s}
E=env({uid:"u2",ls:ls(1)});ok(E.api.owner("u2")===true&&E.reload===1&&E.cleared===0&&E.ss.s.fsMem==="1"&&E.ls.s.fsUid==="u1"&&"fsPend" in E.ls.s,"other account while writes are unsent: memory cache, nothing cleared");
E=env({uid:"u2",ls:ls(null)});E.api.owner("u2");E.run(100);ok(E.cleared===1&&E.ls.s.fsUid==="u2"&&!E.ss.s.fsMem,"no unsent writes: cache cleared as before");
E=env({uid:"u2",ls:ls(73)});E.api.owner("u2");E.run(100);ok(E.cleared===1&&!("fsPend" in E.ls.s),"marker older than 72 h: cleared");
E=env({ls:ls(1)});ok(E.api.owner("u1")===false&&E.reload===0,"same account: nothing changes");
/* ១២) wrapper ក្នុង boot + beforeunload guard */
var marks=0,FS={setDoc:function(a){return"r:"+a},writeBatch:function(){return{v:5,commit:function(){return this.v}}}};
var mkSrc=grab("var mk = function (fn)","window.FB = {"),wb=grab("writeBatch: function (d)","getCountFromServer:").replace(/^writeBatch: /,"").replace(/,\s*$/,"");
var w=new Function("FS","pendMark",mkSrc+";return{mk:mk,wb:"+wb+"}")(FS,function(){marks++});
ok(w.mk(FS.setDoc)("x")==="r:x"&&marks===1,"setDoc wrapper passes through and marks");
var b=w.wb({});ok(marks===1&&b.commit()===5&&marks===2,"batch marks on commit only, keeps its this");
ok(/setDoc: mk\(FS\.setDoc\), updateDoc: mk\(FS\.updateDoc\), deleteDoc: mk\(FS\.deleteDoc\)/.test(SC)&&/addDoc: mk\(FS\.addDoc\)/.test(SC)&&/waitForPendingWrites: FS\.waitForPendingWrites/.test(SC),"all queued write kinds are wrapped");
ok(/if\(window\.LEAVING\)return;/.test(SC)&&/!window\.LEAVING&&isMon\(\)/.test(read("monitor.js"))&&/!window\.LEAVING&&\(sy\.dirty\.sched/.test(read("sched.js")),"no late «leave page» prompt after a confirmed logout");
ok(/MONUI=\{pending:function\(\)\{return isMon\(\)&&!!M&&\(Object\.keys\(M\.D\)\.length>0\|\|mBusy\)\}/.test(read("monitor.js"))&&/pending:function\(\)\{return!!\(X\.E&&X\.dirty\)\}/.test(read("exam.js")),"monitor and exam expose their unsaved state");
print("pendwrite: checks "+n+" bad "+bad);
