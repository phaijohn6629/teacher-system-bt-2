/* 🧪 Backup/ស្ដារ របាយការណ៍ការងារ «របស់ខ្ញុំ» (p9) · ដំណើរការ៖ jsc tests/wrbackup.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
var S=read("script.js"),R=read("firestore.rules"),HTML=read("index.html");
function grab(s,a,b){var i=s.indexOf(a),j=s.indexOf(b,i+a.length);ok(i>=0&&j>i,"found block "+a);return s.slice(i,j)}
eval(grab(S,"/*@WRBK*/","/*@WRBKEND*/"));
function E(u,d,x){var e={u:u,d:d||"2026-12-03",a:"08:00",b:"09:30",c:"ការងារ "+u,p:"",r:""};for(var k in x)e[k]=x[k];return e}
function enc(id,l){return{o:id,j:JSON.stringify(l)}}

/* ១) Export */
var L1=[E("w1","2026-12-03"),E("w2","2026-11-20")],B=wrbBuild("T001","ឈ្មោះ",L1,"2026-12-12T00:00:00Z");
eq([B.type,B.v,B.ownerId,B.count,B.range.from,B.range.to],["rean-wr-backup",1,"T001",2,"2026-11-20","2026-12-03"],"export metadata");
ok(B.exportedAt==="2026-12-12T00:00:00Z","exportedAt");

/* ២) Round trip T001 · T002 */
["T001","T002"].forEach(function(me){
  var P=wrbParse(JSON.parse(JSON.stringify(wrbBuild(me,"x",L1,"t"))),me);
  ok(!P.err&&P.list.length===2&&P.dropped===0,"round trip "+me);eq(P.list,L1,"entries identical "+me);
});

/* ៣) Cross-user injection */
eq(wrbParse(wrbBuild("T001","x",L1,"t"),"T002").err,"owner","T002 imports T001 file → rejected");
eq(wrbParse(wrbBuild("T002","x",L1,"t"),"T001").err,"owner","T001 imports T002 file → rejected");
var forged=wrbBuild("T001","x",L1,"t");forged.ownerId="T002";eq(wrbParse(forged,"T001").err,"owner","forged ownerId rejected");
/* ឯកសារចាស់/ពេញលេញ៖ ទាញតែគន្លឹះខ្លួន */
var full={teachers:[],reports:{r:{T001:L1,T002:[E("z1")]}},cloud:{wr:{T001:enc("T001",L1),T002:enc("T002",[E("z2")])},ts:{"T003_2026-12":{}}}};
var Pa=wrbParse(full,"T001");eq(Pa.list.map(function(e){return e.u}),["w1","w2"],"legacy: only own reports");ok(Pa.other===2,"legacy: others counted, not read ("+Pa.other+")");
var Pb=wrbParse(full,"T002");eq(Pb.list.map(function(e){return e.u}),["z1"],"legacy T002 only own");
var onlyCloud={cloud:{wr:{T001:enc("T001",L1)}}};eq(wrbParse(onlyCloud,"T001").list.length,2,"full backup: cloud.wr own doc");
ok(wrbParse({cloud:{wr:{T001:{o:"T002",j:JSON.stringify(L1)}}}},"T001").list.length===0,"cloud.wr doc with foreign o → zero");
ok(wrbParse({reports:{r:{T002:L1}}},"T001").list.length===0,"zero-match fallback (only other owner)");
ok(wrbParse({teachers:[]},"T001").list.length===0,"zero-match fallback (no reports)");
ok(wrbParse({type:"other-backup"},"T001").err==="type","unknown backup type rejected");

/* ៤) JSON ខូច / ទម្រង់ខុស */
[null,undefined,5,"x",[],{type:"rean-wr-backup",ownerId:"T001"},{type:"rean-wr-backup",ownerId:"T001",entries:"x"}].forEach(function(o,i){ok(!!wrbParse(o,"T001").err,"malformed #"+i+" rejected")});
var bigl=[];for(var i=0;i<WRB_N+1;i++)bigl.push(E("u"+i));eq(wrbParse({type:WRB_T,ownerId:"T001",entries:bigl},"T001").err,"big","too many entries");

/* ៥) Entry validation */
var P5=wrbParse({type:WRB_T,ownerId:"T001",entries:[E("ok1"),{u:"bad id!",d:"2026-12-03"},E("b2","2026-13"),E("b3","2026-12-03",{a:"8am"}),E("b4","2026-12-03",{c:new Array(5002).join("x")}),null,5,E("ok1"),E("ok2","2026-12-04",{a:"",b:""}),{u:"o",d:"2026-12-03",a:5}]},"T001");
eq(P5.list.map(function(e){return e.u}),["ok1","ok2"],"valid entries kept");ok(P5.dropped===8,"dropped "+P5.dropped);
var X=wrbParse({type:WRB_T,ownerId:"T001",entries:[{u:"k",d:"2026-12-03",evil:"<script>",o:"T002"}]},"T001").list[0];
ok(!("evil" in X)&&!("o" in X),"unknown fields stripped");

/* ៦) Merge */
var cur=[E("w1","2026-12-03",{c:"ចាស់"}),E("w9")],inc=[E("w1","2026-12-03",{c:"ថ្មី"}),E("w3"),E("w9")];
var M1=wrbMerge(cur,inc,false);eq([M1.add,M1.upd,M1.keep,M1.same,M1.list.length],[1,0,1,1,3],"merge default counts");ok(M1.list[0].c==="ចាស់","default keeps existing");
var M2=wrbMerge(cur,inc,true);eq([M2.add,M2.upd,M2.keep,M2.same,M2.list.length],[1,1,0,1,3],"merge replace counts");ok(M2.list[0].c==="ថ្មី","replace overwrites matching u");
ok(wrbMerge(cur,[],false).list.length===2,"merge never deletes");ok(cur[0].c==="ចាស់","merge does not mutate input");
ok(wrbMerge([],L1,false).add===2,"merge into empty");

/* ៧) 1 MiB guard */
ok(wrbBytes("ក")===3&&wrbBytes("a")===1,"utf8 byte count");
var lg=[];for(var q=0;q<350;q++)lg.push(E("l"+q,"2026-12-03",{c:new Array(1001).join("ក")}));
ok(wrbSize("T001",lg)>WRB_MAX,"large Khmer payload exceeds guard");ok(wrbSize("T001",L1)<WRB_MAX,"small payload passes");
ok(WRB_MAX<=900*1024&&WRB_MAX<1048576,"guard under 1 MiB");

/* ៨) Role lockout + wiring (source) */
var h=grab(S,'$("wbk").onclick','function wrbDialog'),dg=grab(S,"function wrbDialog","\n\n\n/* ===== ផ្ទាំងទី ៩");
ok(/\$\("wbk"\)\.onclick=function\(\)\{\s*if\(!wrCan\(\)\)return;/.test(h),"backup handler gated by wrCan");
ok(/\$\("wrs"\)\.onclick=function\(\)\{\s*if\(!wrCan\(\)\)return;/.test(h),"restore button gated by wrCan");
ok(/onchange=function\(e\)\{[^]*?if\(!file\|\|!wrCan\(\)\)return/.test(h),"file handler gated by wrCan");
ok(/inp\.value=""/.test(h),"file input reset immediately");
ok(/มិនមានទិន្នន័យរបាយការណ៍របស់អ្នកក្នុងឯកសារនេះទេ/.test(h.replace(/ម/g,"ម"))||h.indexOf("មិនមានទិន្នន័យរបាយការណ៍របស់អ្នកក្នុងឯកសារនេះទេ")>=0,"zero-match Khmer message");
var wrbSrc=S.slice(S.indexOf("function wrbDl"),S.indexOf("function wrbDialog")+2200);
ok(!/push\("(?!wr)/.test(wrbSrc)&&!/(setDoc|updateDoc|writeBatch|runTransaction|deleteDoc)/.test(wrbSrc),"restore writes nothing but savW()");
ok(/savW\(\)/.test(dg)&&/wr\.r\[me\]=m\.list/.test(dg),"restore uses savW on own key only");
ok(/wrbSize\(me,m\.list\)>WRB_MAX/.test(dg)&&dg.indexOf("wrbSize")<dg.indexOf("savW()"),"size guard before savW");
ok(/try\{wrbDl\([^]*?catch\(x\)/.test(dg)&&/if\(before\.length\)/.test(dg)&&dg.indexOf("before.length")<dg.indexOf("savW()"),"pre-restore backup: try/catch, skipped when empty, before write");
ok(/inputsReady\(\["wr"\]\)/.test(h)&&/inputsReady\(\["wr"\]\)/.test(dg),"restore waits for server-confirmed wr");
ok(!/ts\b|getRec|saveT|ts\//.test(wrbSrc.replace(/tsc|rest|its|lists|ents/g,"")),"restore never touches Timesheet");
var ST=grab(S,"function wrCan()","\n");ok(/id==="T001"\|\|who\.id==="T002"/.test(ST)&&/!=="monitor"/.test(ST),"wrCan unchanged: T001/T002, no monitor");
/* គ្រូធម្មតា · Admin ផ្សេង · monitor៖ wrCan=false → គ្មាន action */
var who;eval(ST);
[[{id:"T003",role:"member"}],[{id:"T009",role:"admin"}],[{id:"T001",role:"monitor"}],[null]].forEach(function(a){who=a[0];ok(!wrCan(),"lockout "+JSON.stringify(a[0]))});
[{id:"T001",role:"admin"},{id:"T002",role:"member"}].forEach(function(a){who=a;ok(wrCan(),"allowed "+a.id)});
ok(/id="wbk"/.test(HTML)&&/id="wrs"/.test(HTML)&&/id="wrfile"[^>]*hidden/.test(HTML),"buttons + hidden file input in index.html");
ok(HTML.indexOf('id="wbk"')>HTML.indexOf('<section id="p9"')&&HTML.indexOf('id="wbk"')<HTML.indexOf('<section id="p10"'),"buttons live inside #p9");

/* ៩) Empty cloud doc → sy.first.wr still flips (មិនជាប់សោរ) */
var sy={first:{},cache:{wr:{}},synced:{},srv:{wr:{0:1}},need:{wr:1}},MAP={wr:{load:function(){}}},fired=[];
function sameAsSynced(){return false}function snapSave(){}function firstDone(k){fired.push(k)}function syncDiag(){}function afterTeachers(){}function isAdm(){return false}function migrateRs(){}function trySeed(){}function refreshSoon(){}
function sj(x){return JSON.stringify(x)}function $(){return null}
eval(grab(S,"function applyCloud(k){","\n}\n/* ⚡")+"\n}");
who={id:"T001",role:"admin"};
function srvOk(k){return Object.keys((sy.srv||{})[k]||{}).length>=(sy.need[k]||1)}
eval(grab(S,"function inputsReady(keys){","\n"));
ok(!inputsReady(["wr"]),"before first load: not ready");applyCloud("wr");
ok(sy.first.wr===1&&fired.indexOf("wr")>=0,"empty server doc → sy.first.wr = 1");ok(inputsReady(["wr"]),"empty cloud: restore not locked out");

/* ១០) firestore.rules មិនប្ដូរ */
ok(/function wrOwner\(tid\) \{ return active\(\) && myId\(\) == tid && tid in \['T001', 'T002'\]; \}\s*match \/wr\/\{tid\} \{\s*allow read, delete: if wrOwner\(tid\);\s*allow create, update: if wrOwner\(tid\) && request\.resource\.data\.o == tid;\s*\}/.test(R),"wr rules block identical to the approved one");
ok(!/isAdmin/.test(R.slice(R.indexOf("match /wr/{tid}"),R.indexOf("match /wr/{tid}")+250)),"no Admin override added");
print("wrbackup: "+n+" checks, bad "+bad);
