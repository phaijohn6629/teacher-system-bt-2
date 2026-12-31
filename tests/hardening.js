/* 🔒 Phase 1 · pxpriv / testLive / v1 / prt+pcert roster / exv.lt / រយៈពេល Server */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var RU=read("firestore.rules"),Q=read("quiz.js"),TH=read("test.html");
function cut(s,a,b){var i=s.indexOf(a),j=s.indexOf(b,i+a.length);ok(i>=0&&j>i,"slice "+a);return s.slice(i,j)}
function block(path){var i=RU.indexOf("match "+path+" {"),d=0,j=RU.indexOf("{",i+6+path.length);for(var k=j;k<RU.length;k++){if(RU[k]==="{")d++;else if(RU[k]==="}"&&!--d)return RU.slice(j,k+1)}return""}
function fnSrc(s,name){var i=s.indexOf("function "+name+"("),d=0,j=s.indexOf("{",i);for(var k=j;k<s.length;k++){if(s[k]==="{")d++;else if(s[k]==="}"&&!--d)return s.slice(i,k+1)}return""}

/* ១. testLive · subInTime (គណនាកន្សោមពិតពី Rules) */
var NOW=0,TD={},ST={};
var request={time:{toMillis:function(){return NOW}}};
function tdoc(){return Object.assign({get:function(k,d){return k in TD?TD[k]:d}},TD)}
var live=cut(RU,"function testLive(t) {","function subInTime");
eval(live);
var sub=fnSrc(RU,"subInTime").replace("get(/databases/$(database)/documents/st/$(sid)).data.at","ST[sid]");
eval(sub);
var E=1e12,M=60000,D=86400000;
TD={v:2,dur:30,endMs:E};NOW=E+9*M;ok(testLive("t"),"timed: inside grace");NOW=E+11*M;ok(!testLive("t"),"timed: expired");
ST={s:{toMillis:function(){return E-M}}};ok(subInTime("s","t"),"late starter may still submit (stOk bounds it)");
ST={s:{toMillis:function(){return E+20*M}}};ok(!subInTime("s","t"),"start after expiry cannot submit");
TD={v:2,dur:0,endMs:E};NOW=E+6*D;ok(testLive("t"),"untimed: open 7 days");NOW=E+8*D;ok(!testLive("t")&&!subInTime("s","t"),"untimed: expired after 7 days");
TD={dur:30,endMs:E};NOW=E+11*M;ok(!subInTime("s","t"),"v1 expired");
TD={v:1,dur:30};ok(testLive("t")&&subInTime("s","t"),"legacy no endMs");
TD={v:1,dur:30,endMs:null};ok(testLive("t")&&subInTime("s","t"),"legacy null endMs");
var tq=block("/tq/{qid}"),su=block("/subs/{sid}"),stB=block("/st/{sid}");
ok(/active\(\) \|\| \(tdoc\(resource\.data\.t\)\.open == true && testLive\(resource\.data\.t\)\)/.test(tq),"tq get uses testLive, teacher keeps active()");
ok(stB.indexOf("testLive(request.resource.data.t)")>0,"st create uses testLive");
ok(su.indexOf("subInTime(sid, request.resource.data.t)")>0,"subs create uses subInTime");
ok(TH.indexOf("x.endMs+(x.dur?600000:604800000)")>0,"test.html reports expired test as closed");

/* ២. exv.lt មិនថយ */
ok(block("/exv/{id}").indexOf("request.resource.data.lt >= resource.data.lt")>0,"exv lt non-decreasing");

/* ៣. pxpriv · pin ចេញពី pcls */
var pv=block("/pxpriv/{code}");
ok(pv.length>0&&!/if true/.test(pv),"pxpriv has no public access");
ok(/allow list: if isAdmin\(\);/.test(pv),"pxpriv list = Admin");
ok(!/"ex\.pin":n\b/.test(Q)&&Q.indexOf('"ex.pin":null')>0,"pin never written to pcls");
ok(/"pxpriv"/.test(read("script.js"))&&/"pxpriv"/.test(read("storeadm.js")),"backup/storage list pxpriv");
var sync=cut(Q,"var PXPIN={}","function pcExSave");
ok(sync.indexOf('setDoc(FB.doc(db,"pxpriv"')<sync.indexOf('setDoc(FB.doc(db,"pxk"'),"pxpriv written before pxk/pexopen");

/* ៣ខ. pexSync ពិត ជាមួយ FB ក្លែង (Promise ដោះស្រាយក្រោយ drainMicrotasks) */
var log=[],deny={},db={},who={},XC={},alerts=[],renders=0,store={};
var FB={doc:function(_,c,i){return c+"/"+i},
  setDoc:function(r,d){if(deny[r.split("/")[0]])return Promise.reject({code:"permission-denied"});store[r]=d;log.push("set "+r);return Promise.resolve()},
  updateDoc:function(r,d){log.push("upd "+r);store[r]=Object.assign({},store[r],d);return Promise.resolve()},
  deleteDoc:function(r){delete store[r];log.push("del "+r);return Promise.resolve()}};
function dGet(c,i){var v=store[c+"/"+i];return deny.read?Promise.reject({code:"unavailable"}):Promise.resolve({exists:function(){return!!v},data:function(){return v}})}
function pcExOf(p){return p.ex||{}}
function renderPrac(){renders++}
function pexPin(){return"654321"}
function uid(){return"abcdefabcdefabcd"}
var alert=function(m){alerts.push(m)};var console={error:function(){},warn:function(){}};
eval(sync);
function run(p){pexSync(p);drainMicrotasks()}
var p={id:"C1",o:"T1",open:true,ex:{on:true,oid:"OID",pin:"111111"}};
run(p);ok(store["pxpriv/C1"].pin==="111111"&&p.ex.pin===null&&store["pxk/OID_111111"]&&pexPinShow(p)==="111111","legacy pin migrated, same code");
log=[];run(p);ok(log.indexOf("set pxpriv/C1")<0&&store["pxk/OID_111111"],"second sync keeps the pin");
p={id:"C2",o:"T1",open:true,ex:{on:true,oid:"OID2",pin:"222222"}};deny={pxpriv:1};alerts=[];
run(p);ok(p.ex.pin==="222222"&&store["pxk/OID2_222222"]&&!alerts.length,"old rules: pin kept, no alert");
p={id:"C3",o:"T1",open:true,ex:{on:true}};alerts=[];run(p);ok(alerts.length===1&&!store["pxk/abcdefabcdef_654321"],"old rules + new exam: stops with alert");
deny={};PXQ={};run(p);ok(store["pxpriv/C3"].pin==="654321"&&p.ex.pin===null&&p.ex.oid,"new exam: pin only in pxpriv");
PXPIN={};PXQ={};deny={read:1};log=[];run(p);ok(!log.length,"read failure: no new pin");
deny={};PXQ={};p.ex.on=false;run(p);ok(!store["pxpriv/C3"]&&!store["pxk/"+"abcdefabcdef_654321"]&&p.ex.oid===null,"closing removes pxk + pxpriv");

/* ៤. គ្មាន v1 ស្ងាត់ៗ */
var op=fnSrc(Q,"openTest2");
ok(/if\(!openTest2\.v2\)\{alert\(/.test(op),"abort when rules v2 unavailable");
ok(op.indexOf("T.v=2")>0&&op.indexOf("v2?pc")<0&&op.indexOf("else notify")<0,"no v1 branch");
ok(op.indexOf("if(!openTest2.v2)")<op.indexOf('"tests"'),"abort before any write");

/* ៥. prt / pcert roster */
var oc=fnSrc(RU,"onClsRoster").replace("return !('keys' in p) || k in p.keys || {'k': k, 'n': n} in p.get('names', []);",
  "return !('keys' in p) || p.keys.indexOf(k)>=0 || (p.names||[]).some(function(x){return x.k===k&&x.n===n});");
eval(oc);
var P={keys:["A1","A2"],names:[{k:"A2",n:"ខ"},{k:"A9",n:"គ"}]};
ok(onClsRoster(P,"A1","ឈ្មោះចាស់"),"removed/renamed key still accepted");
ok(onClsRoster(P,"A9","គ"),"added by cached app (names only)");
ok(!onClsRoster(P,"ZZ","ក"),"outsider rejected");
ok(onClsRoster({names:[]},"ZZ","ក"),"legacy link without keys");
var pr=block("/prt/{id}");
ok(pr.indexOf("allow create: if prtOk() && prtRoster();")>0&&pr.split("prtRoster()").length===3,"roster checked on create only");
ok(pr.indexOf("k.matches('g_[0-9a-f]{12}')")>0,"prt guest path");
ok(fnSrc(RU,"pcertOpen").indexOf("d.k.matches('xX[0-9]{2,3}')")>0,"pcert ext path");
ok(/^x?X\d{2,3}$/.test("xX01"),"ext key shape");
eval(fnSrc(Q,"pcKeys"));
ok(pcKeys({keys:["a"],names:[{k:"b"}]},[{k:"c"},{k:"a"}]).join()==="a,b,c","keys only grow");
ok(Q.indexOf("doc.keys=pcKeys(null,doc.names)")>0&&Q.indexOf("{names:nm,keys:ks}")>0,"keys written on create/update");

/* ៦. រយៈពេល Server */
eval("var DUR_GAP=30,DUR_FAST=5;"+fnSrc(Q,"tsMs")+fnSrc(Q,"srvDur")+fnSrc(Q,"durCheck"));
var ts=function(ms){return{toMillis:function(){return ms}}};
ok(srvDur(ts(1000),ts(601000))===600,"server duration");
ok(srvDur({seconds:10},{seconds:70})===60,"seconds form");
ok(srvDur(null,ts(1))===null&&srvDur(ts(1),undefined)===null&&srvDur(ts(5000),ts(1000))===null,"missing/negative");
ok(!durCheck(600,590,20).gap&&durCheck(600,120,20).gap,"mismatch > 30s");
ok(durCheck(40,40,20).fast&&!durCheck(600,590,20).fast,"too fast");
ok(!durCheck(null,5,20).gap&&!durCheck(null,5,20).fast,"v1: no flags");
ok(/FB\.collection\(window\.db,"rcpt"\),FB\.where\("t","==",t\.id\)/.test(Q)&&Q.indexOf("rcpUn();rcpUn=null")>0,"rcpt queried by test, unsubscribed");

print("hardening: checks "+n+" bad "+bad);
