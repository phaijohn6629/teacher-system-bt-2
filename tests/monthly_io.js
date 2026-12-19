/* 🧪 ការការពារពិន្ទុប្រចាំខែ និងអត្តលេខសិស្ស ៖ stid.js + monthly.js (កូដពិត) · ដំណើរការ៖ jsc tests/monthly_io.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
var window=this;window.window=this;
load("stid.js");load("subject.js");
var els={};function $(i){return els[i]||(els[i]={addEventListener:function(){},style:{},dataset:{},querySelector:function(){return null},querySelectorAll:function(){return[]},innerHTML:""})}
var rs={mx:{7:100,8:100,9:100,10:150,11:125,12:125},c:{},ms:{}},who={id:"T1"},data=[{id:"T1",name:"x"}],M=["មករា","កុម្ភៈ","មីនា","មេសា","ឧសភា","មិថុនា","កក្កដា","សីហា","កញ្ញា","តុលា","វិច្ឆិកា","ធ្នូ"];
function isAdm(){return false}function esc(s){return String(s)}function kn(s){return String(s)}function savR(){}function notify(){}function alert(){}
var QUIZ={nmKey:eval("("+read("quiz.js").match(/function nmKey\(s\)\{[^\n]*\}/)[0]+")")};
els.msBody={LS:{},addEventListener:function(t,f){(this.LS[t]=this.LS[t]||[]).push(f)},querySelector:function(){return null},querySelectorAll:function(){return[]},style:{},dataset:{},innerHTML:""};
var src=read("monthly.js").replace("window.renderMs=renderMs;","window.TX={set:function(t,i,m){mT=t;mI=i;mM=m},moTxt:moTxt};window.renderMs=renderMs;");
eval(src);
var IO=window.MSIO;
function st(list){return list.map(function(x){return{id:x[0],n:x[1]}})}
function mkc(name,list){return{n:name,st:st(list)}}
function tst(id,nq,subs,names){var by={},bn={},d={};subs.forEach(function(s){by[s[0]]=s[2];var k=QUIZ.nmKey(s[1]);if(k in bn)d[k]=1;else bn[k]=s[0]});Object.keys(d).forEach(function(k){delete bn[k]});
  return{t:{id:id,title:id},n:nq,by:by,bn:bn,names:(names||subs).map(function(s){return{k:s[0],n:s[1]}})}}
function R0(){return{f:{},r:{}}}
function pts(c,R,i,k){return IO.calc(c,R.r[STID.key(c.st[i])]||{},R.f||{})[k]}

/* ---------- អត្តលេខ ---------- */
eq(STID.norm(" ០០១ "),"001","Khmer digits → Latin");
ok(STID.sid({id:"០០១"},0)!==STID.sid({id:"០០២"},1),"distinct Khmer-digit IDs stay distinct");
eq(STID.sid({id:"០០១"},0),STID.sid({id:"001"},0),"Khmer = Latin digits");
eq(STID.sid({id:"S-001"},0),"S-001","Latin ID unchanged (old tests)");
eq(STID.sid({id:"A.1"},0),"A_1","ASCII punctuation as before");
eq(STID.sid({},2),"n3","no ID → roll number");
ok(STID.sid({id:"ក1"},0)!==STID.sid({id:"ខ1"},0),"Khmer letters distinct");
ok(/^[A-Za-z0-9_-]{1,64}$/.test(STID.sid({id:"សិស្សលេខ០០១២៣៤៥៦"},0)),"sid is rules-safe");
eq(STID.dups(mkc("12A",[["001","a"],["០០១","b"],["2","c"]])),[[0,1]],"duplicates found across digit systems");
eq(STID.dups(mkc("12A",[["","a"],["","b"]])),[],"blank IDs are not duplicates");

/* ---------- ផ្គូផ្គងតេស្ត ---------- */
var base=[["S1","ដារា"],["S2","ស្រីពៅ"],["S3","វិបុល"]],subs=[["S1","ដារា",10],["S2","ស្រីពៅ",20],["S3","វិបុល",30]];
eq(IO.match(mkc("12A",[base[2],base[0],base[1]]),tst("q",30,subs)).s,{0:30,1:10,2:20},"reordered list matches by ID");
var m=IO.match(mkc("12A",[["S1","ផ្សេង"],["S9","ដារា"]]),tst("q",30,subs));
eq(m.s,{1:10},"reassigned ID: score follows the name, not the ID");eq(m.mis.length,1,"mismatch reported");
m=IO.match(mkc("12A",[["S1","ដារ៉ា"]]),tst("q",30,subs));eq(m.s,{},"ID with different name → not assigned");eq(m.mis[0].test,"ដារា","warning carries test name");
eq(IO.match({n:"12A",st:[{id:"S1",n:"ដារ៉ា",pn:["ដារា"]}]},tst("q",30,subs)).s,{0:10},"renamed student (old name remembered) matches");
eq(IO.match(mkc("12A",[["S1","ដារា"],["S1","ស្រីពៅ"]]),tst("q",30,[["S1","ដារា",10]])).s,{0:10},"duplicate ID: only the named student gets it");
eq(IO.match(mkc("12A",[["S1","x"],["S1","y"]]),tst("q",30,[["S1","z",10]])).s,{},"duplicate ID, unknown name: nobody");
eq(IO.match(mkc("12A",[["០០១","ក"],["០០២","ខ"]]),tst("q",30,[["___","ខ",9]],[["___","ក"],["___","ខ"]])).s,{1:9},"old '___' test: matched by name only");
eq(IO.match(mkc("12A",[["","ក"],["","ក"]]),tst("q",30,[["n1","ក",9]])).s,{},"same names without ID: nobody");

/* ---------- Sync មិនលុប (ករណី C) ---------- */
var c=mkc("12A",base),R=R0();IO.tests(c,R,{t1:tst("q1",30,subs),c:tst("qc",40,[["S1","ដារា",40]])});
eq(R.r["i:S1"].t1,10,"synced");var snap=JSON.stringify(R.r);
IO.tests(c,R,{});eq(JSON.stringify(R.r),snap,"test not found: scores kept");eq([R.f.t1,R.src.t1.gone,R.src.c.gone],[30,1,1],"marked missing, full kept");
IO.tests(c,R,{t1:tst("q1",30,subs),c:tst("qc",40,[["S1","ដារា",40]])});eq(R.src.t1.gone,undefined,"found again");
IO.tests(c,R,{t1:tst("q1",30,[])});eq(R.r["i:S2"].t1,20,"empty result set: scores kept");
IO.tests(c,R,{t1:tst("q1",30,[subs[0],subs[2]],subs)});eq(R.r["i:S2"],undefined,"attempt reset → score removed");eq(R.r["i:S3"].t1,30,"others stay");
IO.tests(c,R,{t1:tst("q2",20,[["S1","ដារា",5]])});eq([R.r["i:S1"].t1,R.r["i:S3"],R.f.t1],[5,undefined,20],"replaced test with submissions");
c=mkc("12A",base);R=R0();IO.tests(c,R,{t1:tst("q1",30,subs)});c.st[1].n="ឈ្មោះថ្មីសុទ្ធ";IO.tests(c,R,{t1:tst("q1",30,subs)});eq(R.r["i:S2"].t1,20,"name mismatch after sync: existing score kept");
c=mkc("12A",[["S1","ដារា"],["S1","ដារា២"]]);R={f:{},r:{"i:S1":{t1:7}},src:{t1:{id:"q1",n:30}}};IO.tests(c,R,{t1:tst("q1",30,[["S1","ដារា",10]])});eq(R.r["i:S1"].t1,7,"shared key never written");
c=mkc("12A",base);R={f:{t1:30},r:{"i:S1":{t1:10},"i:S2":{t1:20}},src:{t1:{id:"q1",n:30}}};IO.tests(c,R,{t1:tst("q1",30,[subs[0]],subs)});eq(R.r["i:S2"],undefined,"legacy record: reset still detected");

/* ---------- ករណី A និង B · ថ្នាក់ទី៧–១២ ---------- */
["7A","8A","9A","10A","11A","12A"].forEach(function(cn){
  var X=IO.maxes({n:cn}),g=parseInt(cn),T=rs.mx[g];
  eq([X.act,X.c,X.o].map(function(v){return Math.round(v*100)/100}),[T*0.6,T*0.2,T*0.2].map(function(v){return Math.round(v*100)/100}),cn+" 60/20/20");
  /* A៖ វាយតេស្តក្រដាសមុន (ពេញ = អតិបរមា) ហើយតេស្តអនឡាញមកក្រោយ */
  var c=mkc(cn,base),R=R0(),r=R.r["i:S2"]={},paper=Math.round(X.t*0.8*100)/100;
  IO.setScore(c,R,r,"t1",String(paper));var before=pts(c,R,1,"t");
  IO.tests(c,R,{t1:tst("q",30,[subs[0]],subs)});
  ok(Math.abs(pts(c,R,1,"t")-before)<1e-9,cn+" case A: paper score unchanged "+pts(c,R,1,"t")+" vs "+before);
  ok(Math.abs(pts(c,R,0,"t")-10/30*X.t)<1e-9,cn+" case A: online score scaled by 30");
  /* B៖ ពិន្ទុពេញដោយដៃ ១០០ + តេស្ត ៣០ លំហាត់ */
  c=mkc(cn,base);R=R0();IO.setFull(R,"t1","100");r=R.r["i:S2"]={};IO.setScore(c,R,r,"t1","50");
  IO.tests(c,R,{t1:tst("q",30,[["S3","វិបុល",30]],subs)});
  ok(Math.abs(pts(c,R,2,"t")-X.t)<1e-9,cn+" case B: 30/30 = full");ok(Math.abs(pts(c,R,1,"t")-X.t/2)<1e-9,cn+" case B: 50/100 = half");
  IO.setFull(R,"t1","200");ok(Math.abs(pts(c,R,1,"t")-X.t/4)<1e-9,cn+" manual full edit applies to paper scores");ok(Math.abs(pts(c,R,2,"t")-X.t)<1e-9,cn+" … not to online scores");
  /* ប្រឡងបិទ */
  c=mkc(cn,base);R=R0();IO.tests(c,R,{c:tst("qc",40,[["S1","ដារា",40],["S2","ស្រីពៅ",20]])});
  eq([R.r["i:S1"].c,R.r["i:S2"].c],[X.c,X.c/2],cn+" closed exam scaled");
});
/* ទិន្នន័យចាស់ដែលគ្មានពិន្ទុពេញតាមសិស្ស */
c=mkc("12A",base);R={f:{},r:{"i:S2":{t1:15,t1m:1}}};IO.tests(c,R,{t1:tst("q",30,[subs[0]],subs)});ok(Math.abs(pts(c,R,1,"t")-15)<1e-9,"legacy paper score pinned before full changes");

/* ---------- នាំចូល ---------- */
c=mkc("12A",[["001","សុខ ដារា"],["002","ចាន់ ពៅ"],["","លី ណា"],["004","ស្ទួន"],["005","ស្ទួន"]]);
var rows=[["អត្តលេខ","ឈ្មោះសិស្ស","សកម្មភាពក្នុងថ្នាក់","ប្រឡងបិទ","ប្រឡងបើក"],
  ["០០២","ចាន់ ពៅ",10,20,21],["001","សុខ ដារា",5,"",""],["","លី ណា",6,7,8],["001x","សុខ ដារា",1,1,1],["002","ផ្សេង",1,1,1],["","ស្ទួន",1,"",""],["","មិនស្គាល់",1,"",""],["005","ស្ទួន",99,26,"abc"]];
var D=IO.detect([{sn:"s",rows:rows}],c,"ខែធ្នូ ឆ្នាំ2026");eq([D.ok,D.type,D.hr],[true,"table",0],"header table recognised");
R={f:{},r:{"i:001":{c:22}}};var snapR=JSON.stringify(R),P=IO.plan(c,R,rows,D.hr,D.map,D.type);
eq(JSON.stringify(R),snapR,"plan writes nothing");
eq(P.items.map(function(x){return[x.key,x.by]}),[["i:002","id"],["i:001","id"],["n:លី ណា","name"]],"ID first, then unique name");
ok(P.errs.length>=6,"unknown ID, mismatched name, ambiguous, unknown, over max, non-number reported: "+P.errs.length);
IO.apply(c,R,P);eq(R.r["i:002"],{a:10,c:20,o:21},"written to the ID owner");eq(R.r["i:001"],{c:22,a:5},"blank cell keeps old score");
eq(c.st.length,5,"import never creates students");ok(!R.r["i:005"],"row with only invalid values writes nothing");
var dupRows=[rows[0],["001","",1,"",""],["001","",2,"",""]];eq(IO.plan(c,R0(),dupRows,0,D.map,"table").items.length,0,"same student twice → skipped");
ok(!IO.detect([{sn:"s",rows:[["a","b"],[1,2]]}],c,"x").ok,"unknown format rejected");
ok(!IO.detect([{sn:"s",rows:[["ពិន្ទុប្រចាំខែ · មុខវិជ្ជា គណិតវិទ្យា · ថ្នាក់ 11A · ខែធ្នូ ឆ្នាំ2026 · x"],[],["ឈ្មោះសិស្ស","ប្រឡងបិទ/25"]]}],c,"ខែធ្នូ ឆ្នាំ2026").ok,"export of another class rejected");
ok(!IO.detect([{sn:"s",rows:[["ឈ្មោះសិស្ស","ប្រឡងបិទ/30"],["a",1]]}],c,"x").ok,"wrong maximum rejected");
function tpl(g){var A=[[],["","",g],[],["","","","",20,"","",20,20],[],[],[]];A.push([1,"សុខ","ដារា","ប",10,"","",15,18,"","","","","",20,21]);return A}
ok(!IO.detect([{sn:"x",rows:tpl(9)}],c,"x").ok,"template of another grade rejected");
D=IO.detect([{sn:"x",rows:tpl(12)}],c,"x");eq(D.type,"tpl","template recognised");
c=mkc("12A",[["1","សុខ ដារា"],["2","ចាន់ ពៅ"]]);R={f:{a:10},r:{"i:2":{a:5}}};
var old=pts(c,R,1,"a");IO.apply(c,R,IO.plan(c,R,tpl(12),D.hr,D.map,"tpl"));
eq([R.r["i:1"].a,R.f.a],[10,20],"template scores + full");ok(Math.abs(pts(c,R,1,"a")-old)<1e-9,"students not in the file keep their value");
/* ឯកសារនាំចេញចាស់ (ដំណាក់កាល ២ · គ្មាន _RMP) — ត្រូវនាំចូលបានដដែល */
function stage2(c,R){var X=IO.maxes(c),F=R.f||{},out=[["ល.រ","ឈ្មោះសិស្ស","ភេទ","សកម្មភាព(ដើម)","តេស្ត១(ដើម)","តេស្ត២(ដើម)","ស្រាវជ្រាវ(ដើម)","សៀវភៅ(ដើម)","សកម្មភាព/"+X.a,"តេស្ត/"+X.t,"ស្រាវជ្រាវ/"+X.h,"សៀវភៅ/"+X.b,"សរុបសកម្មភាព/"+X.act,"ប្រឡងបិទ/"+Math.round(X.c*100)/100,"ប្រឡងបើក/"+Math.round(X.o*100)/100,"សរុប/"+X.T,"និទ្ទេស"]];
  c.st.forEach(function(s,i){var r=R.r[STID.key(s)]||{},o=IO.calc(c,r,F),v=function(x){return x==null?"":Math.round(x*100)/100};
    out.push([i+1,s.n,s.g||"",v(r.a),v(r.t1),v(r.t2),v(r.h),v(r.b),v(o.a),v(o.t),v(o.h),v(o.b),v(o.act),v(o.c),v(o.o),v(o.tot),o.g])});
  return out}
/* Export → Import ត្រឡប់ (គ្រប់ថ្នាក់) */
["7A","10A","12A"].forEach(function(cn){
  var c=mkc(cn,base),X=IO.maxes({n:cn});c.st.forEach(function(s){s.g="ប្រុស"});c.ms={"2026-12":{f:{},r:{"i:S1":{a:1,h:2,b:3,c:4,o:5,t1:6},"i:S3":{a:7,o:X.o}}}};
  rs.c={T1:[c]};TX.set("T1",0,"2026-12");
  var A=[["ពិន្ទុប្រចាំខែ · មុខវិជ្ជា គណិតវិទ្យា · ថ្នាក់ "+cn+" · "+TX.moTxt()+" · x"],[]].concat(stage2(c,c.ms["2026-12"]));
  var shuffled=A.slice(0,3).concat(A.slice(3).reverse());
  var D=IO.detect([{sn:cn,rows:shuffled}],c,TX.moTxt());eq([D.ok,D.hr],[true,2],cn+" own export recognised");
  var R=R0(),P=IO.plan(c,R,shuffled,D.hr,D.map,D.type);IO.apply(c,R,P);
  eq(R.r["i:S1"],{a:1,h:2,b:3,c:4,o:5},cn+" round trip S1");eq(R.r["i:S3"],{a:7,o:X.o},cn+" round trip S3");ok(!R.r["i:S2"],cn+" empty student untouched");eq(P.errs.filter(function(x){return!/_RMP/.test(x)}),[],cn+" no errors");eq(P.errs.length,1,cn+" Stage 2 export: tests skipped with one notice");
});

/* ---------- ដំណាក់កាល ៣ ៖ ទម្រង់ ៦០ / ២០ / ២០ ---------- */
var tn=function(){return"គ្រូ"};
var ALL={act:1,c:1,o:1},MO="2026-12";
function clone(x){return JSON.parse(JSON.stringify(x))}
function setup(cn,list){
  var c=mkc(cn,list||[["001","ដារា"],["002","ស្រីពៅ"],["","លី"]]),X=IO.maxes(c);
  c.st.forEach(function(s){s.g="ប្រុស"});
  c.ms={};c.ms[MO]={f:{t1:30,a:20},src:{t1:{id:"q",n:30},c:{id:"qc",n:40}},r:{
    "i:001":{a:15,t1:21,t1f:30,t1i:"q/001",t2:8,t2m:1,t2f:10,h:3,b:4,c:X.c/2,cs:X.c/2,o:5},
    "i:002":{a:50,af:100,t1:12,t1m:1,t1f:30,c:7},
    "n:លី":{o:X.o,h:2}}};
  rs.c={T1:[c]};TX.set("T1",0,MO);return c;
}
function file(c,stages){var E=IO.build(c,stages||ALL);return[{sn:c.n,rows:clone(E.aoa)},{sn:"_RMP",rows:clone(E.meta)}]}
function col(f,re){var H=f[0].rows[2];for(var i=0;i<H.length;i++)if(re.test(H[i]))return i;return-1}
var RX={id:/^អត្តលេខ/,n:/^ឈ្មោះ/,a:/^សកម្មភាព \(/,t1:/^តេស្ត១/,t2:/^តេស្ត២/,h:/^ស្រាវ/,b:/^សៀវភៅ/,c:/^ប្រឡងបិទ/,o:/^ប្រឡងបើក/,act:/^សរុបសកម្មភាព/,tot:/^សរុប\//,g:/^និទ្ទេស/};
function cell(f,row,k,v){var r=f[0].rows[3+row],i=col(f,RX[k]);if(v===undefined)return r[i];r[i]=v}
function MR(c){return c.ms[MO]}
function plan(c,f){return IO.planS(c,MR(c),f)}
function kinds(P){var a=[];P.items.forEach(function(x){x.cells.forEach(function(q){a.push(x.key+" "+q.k+" "+q.kind)})});return a}
function run(c,f,stages,use){var P=plan(c,f);ok(P.ok,"plan ok "+P.error);return IO.applyS(c,MR(c),P,stages||ALL,use)}

["7A","8A","9A","10A","11A","12A"].forEach(function(cn){
  var c=setup(cn),f=file(c),before=JSON.stringify(c);
  var P=plan(c,f);eq([P.ok,P.items.length,P.errs,P.warns],[true,0,[],[]],cn+" untouched round trip has nothing to write");
  run(c,f);eq(JSON.stringify(c),before,cn+" data identical (flags and own fulls kept)");
  var X=IO.maxes(c);
  eq(f[0].rows[2],["ល.រ","អត្តលេខ","ឈ្មោះសិស្ស","ភេទ","សកម្មភាព (ពេញ/20)","តេស្ត១ (ពេញ/30)","តេស្ត២ (ពេញ/"+Math.round(X.t*100)/100+")","ស្រាវជ្រាវ (ពេញ/"+Math.round(X.h*100)/100+")","សៀវភៅ (ពេញ/"+Math.round(X.b*100)/100+")","សរុបសកម្មភាព/"+Math.round(X.act*100)/100,"ប្រឡងបិទ/"+Math.round(X.c*100)/100,"ប្រឡងបើក/"+Math.round(X.o*100)/100,"សរុប/"+X.T,"និទ្ទេស"],cn+" columns");
  eq(f[0].rows[1].filter(function(x){return x}),["ពិន្ទុសកម្មភាព (60%)","ពិន្ទុប្រឡង (ទម្រង់បិទ) (20%)","ពិន្ទុប្រឡង (ទម្រង់បើក) (20%)","លទ្ធផល (គណនាស្វ័យប្រវត្តិ)"],cn+" group headings");
  /* គ្រូកែក្នុងឯកសារ */
  cell(f,0,"h",1);cell(f,2,"c",X.c);run(c,f);eq([MR(c).r["i:001"].h,MR(c).r["n:លី"].c],[1,X.c],cn+" edits written");
});

/* ដំណាក់កាលនីមួយៗ */
[["act",["a","t1","t2","h","b","act"]],["c",["c"]],["o",["o"]]].forEach(function(S){
  var only={};only[S[0]]=1;var c=setup("12A"),f=file(c,only);
  eq([f[0].rows[2].length,col(f,RX.tot),col(f,RX.g)],[4+S[1].length,-1,-1],S[0]+" alone: own columns, no result columns");
  var P=plan(c,f);eq([Object.keys(P.present),P.items.length],[[S[0]],0],S[0]+" alone round trip");
});
var c=setup("12A"),f=file(c);cell(f,0,"a",11);cell(f,0,"c",9);cell(f,0,"o",8);var keep=clone(MR(c).r["i:001"]);
run(c,f,{c:1});keep.c=9;eq(MR(c).r["i:001"],keep,"only the selected stage is written");

/* ការបញ្ចូលគ្នា ៣ ផ្លូវ */
c=setup("12A");f=file(c);cell(f,0,"a","");run(c,f);eq(MR(c).r["i:001"].a,15,"blank keeps");
c=setup("12A");f=file(c);cell(f,0,"b",0);run(c,f);eq(MR(c).r["i:001"].b,0,"typed zero is written");
c=setup("12A");f=file(c);MR(c).r["i:001"].h=9;eq(kinds(plan(c,f)),["i:001 h stale"],"system newer");run(c,f);eq(MR(c).r["i:001"].h,9,"stale file does not overwrite");
c=setup("12A");f=file(c);cell(f,0,"h",7);MR(c).r["i:001"].h=9;var P=plan(c,f);eq(kinds(P),["i:001 h conflict"],"both changed");
eq(IO.applyS(c,MR(c),P,ALL,{}).cells,0,"conflict keeps system by default");eq(MR(c).r["i:001"].h,9,"kept");IO.applyS(c,MR(c),P,ALL,{"i:001|h":1});eq(MR(c).r["i:001"].h,7,"ticked: file value");
c=setup("12A");f=file(c);cell(f,0,"h",7);MR(c).r["i:001"].h=7;eq(kinds(plan(c,f)),[],"same value on both sides is not a conflict");
c=setup("12A");f=file(c);delete MR(c).r["i:002"];P=plan(c,f);eq(kinds(P),["i:002 a restore","i:002 t1 restore","i:002 c restore"],"manual scores restored");
c=setup("12A");var t0=IO.calc(c,MR(c).r["i:002"],MR(c).f);f=file(c);delete MR(c).r["i:002"];run(c,f);eq(IO.calc(c,MR(c).r["i:002"],MR(c).f),t0,"restore gives the same result (own fulls)");eq([MR(c).r["i:002"].af,MR(c).r["i:002"].t1m],[100,1],"own full and manual flag restored");
c=setup("12A");f=file(c);delete MR(c).r["i:001"].t1;delete MR(c).r["i:001"].c;eq(kinds(plan(c,f)),["i:001 t1 autoskip","i:001 c autoskip"],"removed auto scores are not resurrected");run(c,f);eq([MR(c).r["i:001"].t1,MR(c).r["i:001"].c],[undefined,undefined],"stay removed");
c=setup("12A");f=file(c);cell(f,0,"t1",25);run(c,f);eq([MR(c).r["i:001"].t1,MR(c).r["i:001"].t1m,MR(c).r["i:001"].t1f,MR(c).r["i:001"].t1i],[25,1,30,undefined],"edited auto test → manual");
IO.tests(c,MR(c),{t1:tst("q",30,[["001","ដារា",3]])});eq(MR(c).r["i:001"].t1,25,"sync does not overwrite it");
c=setup("12A");f=file(c);cell(f,0,"c",20);run(c,f);IO.tests(c,MR(c),{c:tst("qc",40,[["001","ដារា",40]])});eq(MR(c).r["i:001"].c,20,"edited closed exam survives sync");
c=setup("12A");f=file(c);cell(f,0,"t1",25);MR(c).f.t1=40;run(c,f);eq(MR(c).r["i:001"].t1f,30,"edit keeps the full shown in the file header");

/* ពិន្ទុពេញតាមក្រឡា */
c=setup("12A");var E=IO.build(c,ALL);ok(E.notes.some(function(n){return n.r===4&&/\/100/.test(n.t)}),"cell with its own full is annotated");
f=file(c);eq(cell(f,1,"a"),50,"raw value above the column full is exported");eq(plan(c,f).errs,[],"and re-imports without error");
cell(f,1,"a",60);ok(plan(c,f).errs.length===1,"edited value is checked against the header full");
cell(f,1,"a",18);run(c,f);eq([MR(c).r["i:002"].a,MR(c).r["i:002"].af],[18,undefined],"edited value uses the header full");

/* ការផ្គូផ្គង */
c=setup("12A");f=file(c);var rr=f[0].rows;f[0].rows=rr.slice(0,3).concat(rr.slice(3).reverse());f[0].rows[3][col(f,RX.b)]=1;run(c,f);eq(MR(c).r["n:លី"].b,1,"shuffled rows");eq(MR(c).r["i:001"].b,4,"others untouched");
c=setup("12A");f=file(c);cell(f,0,"id","០០១");cell(f,0,"h",6);run(c,f);eq(MR(c).r["i:001"].h,6,"Khmer digits");
c=setup("12A");f=file(c);cell(f,0,"id",1);cell(f,0,"h",6);P=plan(c,f);eq([P.items[0].by,P.warns.length],["zero",1],"stripped zeros matched and flagged");eq(kinds(P),["i:001 h edit"],"baseline still found");
c=setup("12A",[["001","ដារា"],["01","ដារា"],["","លី"]]);f=file(c);cell(f,0,"id",1);cell(f,0,"h",6);P=plan(c,f);ok(!P.items.some(function(x){return x.cells.some(function(q){return q.k==="h"&&q.v===6})}),"ambiguous stripped zeros skipped");
c=setup("12A");f=file(c);cell(f,0,"n","ផ្សេង");cell(f,0,"h",6);P=plan(c,f);eq([P.items.length,P.errs.length],[0,1],"ID with another name skipped");
c=setup("12A");f=file(c);c.st[1].id="001";cell(f,0,"h",6);P=plan(c,f);ok(P.items.every(function(x){return x.key!=="i:001"})&&P.errs.length>0,"duplicate ID skipped");
c=setup("12A");f=file(c);f[0].rows.push(clone(f[0].rows[3]));cell(f,0,"h",6);eq(plan(c,f).items.length,0,"repeated row skipped");
c=setup("12A");f=file(c);STID.edit(c,0,"id","900");cell(f,0,"h",6);P=plan(c,f);eq(kinds(P),["i:900 h edit"],"ID changed after export");eq(P.items[0].by,"oldid","via old key");
c=setup("12A");f=file(c);STID.edit(c,2,"id","003");cell(f,2,"h",6);eq(kinds(plan(c,f)),["i:003 h edit"],"ID added after export");
c=setup("12A");f=file(c);var n0=c.st.length;f[0].rows.push([4,"999","ថ្មី","",1]);P=plan(c,f);eq([P.items.length,P.errs.length,c.st.length],[0,1,n0],"unknown student never created");

/* ការបដិសេធ */
c=setup("12A");f=file(c);TX.set("T1",0,"2026-11");ok(!IO.planS(c,{},f).ok,"wrong month");TX.set("T1",0,MO);
c=setup("12A");f=file(c);c.n="11A";ok(!plan(c,f).ok,"wrong class");
c=setup("12A");f=file(c);rs.mx[12]=100;ok(!plan(c,f).ok,"maximum changed");rs.mx[12]=125;
c=setup("12A");f=file(c);f[0].rows[2][col(f,RX.c)]="ប្រឡងបិទ/30";ok(!plan(c,f).ok,"wrong header maximum");
c=setup("12A");f=file(c);cell(f,0,"c",26);cell(f,0,"o",-1);cell(f,0,"h","abc");P=plan(c,f);eq([P.items.length,P.errs.length],[0,3],"over maximum, negative, text");
c=setup("12A");f=file(c);cell(f,0,"tot",999);cell(f,0,"g","A");P=plan(c,f);eq([P.items.length,P.warns.length],[0,1],"edited calculated columns ignored with a warning");
c=setup("12A");f=file(c);f[1].rows[3]=["teacher","T9"];cell(f,0,"h",6);eq(kinds(plan(c,f)),["i:001 h conflict"],"another teacher's file: differences need a tick");

/* ភាពត្រូវគ្នា */
c=setup("12A");f=[file(c)[0]];eq(IO.meta(f),null,"no _RMP");
var D=IO.detect(f,c,TX.moTxt());eq([D.ok,D.type],[true,"table"],"new sheet without _RMP uses the table import");
delete c.ms[MO].r["i:002"];P=IO.plan(c,MR(c),f[0].rows,D.hr,D.map,D.type);ok(P.errs.some(function(x){return/តេស្ត/.test(x)}),"tests skipped with a notice");
IO.apply(c,MR(c),P);eq([MR(c).r["i:002"].a,MR(c).r["i:002"].t1,MR(c).r["i:002"].c],[undefined,undefined,7],"values imported; tests not; value above the header full needs _RMP");
c=setup("12A");f=[file(c)[0]];c.ms[MO]={f:{a:40},r:{}};D=IO.detect(f,c,TX.moTxt());IO.apply(c,MR(c),IO.plan(c,MR(c),f[0].rows,D.hr,D.map,D.type));
eq([MR(c).r["i:001"].a,MR(c).r["i:001"].af,MR(c).f.a],[15,20,40],"fallback keeps the full shown in the header");
eq(IO.meta([{sn:"_RMP",rows:[["RMP",1],["row","k","{bad"]]}]),null,"corrupt _RMP ignored");

/* គោលការណ៍ពិន្ទុ */
c=mkc("12A",base);var X=IO.maxes(c),one=IO.calc(c,{t2:X.t},{}),none=IO.calc(c,{a:X.a},{});
eq([one.t,none.t],[X.t,null],"one test missing → average of the rest; both missing → none");
ok(none.tot===X.a&&none.g==="F","incomplete student still shows total and grade");

/* ---------- នាំចេញដាច់ដោយឡែក ៦០ / ២០ បិទ / ២០ បើក (ចុចប៊ូតុងពិត → workbook → នាំចូលវិញ) ---------- */
var files=[],noted=[],dlg={showModal:function(){this.open=true},close:function(){this.open=false}};
window.document={getElementById:function(){return dlg},activeElement:null};
function loadXL(cb){cb()}
notify=function(m){noted.push(m)};
var XLSX={utils:{
  aoa_to_sheet:function(a){var ws={_aoa:clone(a)};a.forEach(function(r,i){r.forEach(function(v,j){ws[i+","+j]={v:v,t:typeof v==="number"?"n":"s"}})});return ws},
  encode_cell:function(x){return x.r+","+x.c},book_new:function(){return{SheetNames:[],Sheets:{}}},
  book_append_sheet:function(wb,ws,n){wb.SheetNames.push(n);wb.Sheets[n]=ws},
  sheet_to_json:function(ws){return clone(ws._aoa)}},
  writeFile:function(wb,fn){files.push({wb:wb,fn:fn})}};
function click(attr,val){var b={dataset:{},disabled:false};b.dataset[attr]=val;dlg.onclick({target:{closest:function(q){return q==="[data-"+attr+"]"?b:null}}})}
c=setup("12A",[["001","ដារា"],["002","ស្រីពៅ"],["","លី"]]);
els.msXl.onclick();
["act","c","o","all"].forEach(function(m){ok(dlg.innerHTML.indexOf("data-exm="+m+">")>0,"dialog offers "+m)});
ok(/សកម្មភាព \(60%\)/.test(dlg.innerHTML)&&/ទម្រង់បិទ\) \(20%\)/.test(dlg.innerHTML)&&/ទម្រង់បើក\) \(20%\)/.test(dlg.innerHTML)&&/\(60\/20\/20\)/.test(dlg.innerHTML),"labels with percentages");
ok(/សិស្ស 1 នាក់ មិនទាន់មានអត្តលេខ/.test(dlg.innerHTML),"missing ID warned");
var keepData=JSON.stringify(c);
["act","c","o","all"].forEach(function(m){click("exm",m)});
eq(files.length,4,"one file per click");ok(dlg.open,"dialog stays open for the next file");eq(JSON.stringify(c),keepData,"export never writes data");
eq(files.map(function(f){return f.fn.replace("ពិន្ទុប្រចាំខែ-គណិតវិទ្យា-12A-2026-12","")}),["-សកម្មភាព60.xlsx","-ប្រឡងបិទ20.xlsx","-ប្រឡងបើក20.xlsx",".xlsx"],"distinct file names");
var WANT={0:["សកម្មភាព","តេស្ត១","តេស្ត២","ស្រាវជ្រាវ","សៀវភៅ","សរុបសកម្មភាព"],1:["ប្រឡងបិទ"],2:["ប្រឡងបើក"]};
[0,1,2].forEach(function(i){
  var wb=files[i].wb,ws=wb.Sheets[wb.SheetNames[0]],H=ws._aoa[2];
  eq(H.slice(0,4),["ល.រ","អត្តលេខ","ឈ្មោះសិស្ស","ភេទ"],i+" ID and name columns");
  eq(H.slice(4).map(function(h){return h.replace(/ \(.*|\/.*/,"")}),WANT[i],i+" only its own score columns");
  eq([3,4,5].map(function(r){return[ws[r+",1"].v,ws[r+",1"].t,ws[r+",1"].z,ws[r+",2"].v]}),[["001","s","@","ដារា"],["002","s","@","ស្រីពៅ"],["","s","@","លី"]],i+" ID kept as text (leading zeros)");
  eq(wb.SheetNames[1],"_RMP",i+" metadata sheet");eq(wb.Workbook.Sheets[1].Hidden,1,i+" metadata hidden");
});
/* បញ្ចូលឯកសារទាំង ៣ វិញ ម្ដងមួយ (ជួរច្រឡំលំដាប់) ៖ ផ្គូផ្គងតាម ID · មិនប៉ះផ្នែកផ្សេង */
[["h",1,0],["c",9,1],["o",8,2]].forEach(function(q){
  var sh=IO.sheets(files[q[2]].wb),A=sh[0].rows,ci=-1;A[2].forEach(function(h,j){if(RX[q[0]].test(h))ci=j});
  A[3][ci]=q[1];sh[0].rows=A.slice(0,3).concat(A.slice(3).reverse());
  var before=clone(MR(c).r),P=plan(c,sh);eq(kinds(P),["i:001 "+q[0]+" edit"],q[0]+" file: one edit");eq(P.items[0].by,"id",q[0]+" matched by ID");
  IO.applyS(c,MR(c),P,{act:1,c:1,o:1},{});before["i:001"][q[0]]=q[1];if(q[0]==="c")before["i:001"].cs=MR(c).r["i:001"].cs;
  eq(MR(c).r,before,q[0]+" file touches only its own score");
});
click("x","cancel");ok(!dlg.open,"close button");
TX.set("T1",0,"2026-12");els.msXl.onclick();TX.set("T1",0,"2026-11");var nf=files.length,said="";alert=function(m){said=m};click("exm","c");
ok(files.length===nf&&said,"month changed while the dialog is open → nothing exported");alert=function(){};TX.set("T1",0,"2026-12");

/* ---------- 🏫 នាំចេញទម្រង់ App សាលា (studentGrade-*.xlsx) ---------- */
var SH=window.MSSCH,Z="​​​​​";
var HEAD=["Student ID","Name","ពិន្ទុសកម្មភាព (60%)","ពិន្ទុប្រឡង "+Z+"(ទម្រង់បិទ) (20%)","ពិន្ទុប្រឡង "+Z+"(ទម្រង់បើក) (20%)","Total","Grade"];
function r2_(x){return x==null?null:Math.round(x*100)/100}
function want(c,i,m){var o=IO.calc(c,MR(c).r[STID.key(c.st[i])]||{},MR(c).f),all=m==="all";
  return[STID.norm(c.st[i].id),c.st[i].n,r2_(o[all?"act":m]),all?r2_(o.c):null,all?r2_(o.o):null,all?r2_(o.tot):null,all&&o.g?o.g:null]}
TX.set("T1",0,MO);
["7A","8A","9A","10A","11A","12A"].forEach(function(cn){
  var c=setup(cn,[["0110108","ដារា"],["០១០៩៨៣៥","ស្រីពៅ"],[" 0111248 ","លី"],["0111249","គ្មានពិន្ទុ"]]),keep=JSON.stringify(c),X=IO.maxes(c);
  c.ms[MO].r={"i:0110108":{a:15,t1:21,t1f:30,h:3,b:4,c:X.c/2,o:X.o},"i:០១០៩៨៣៥":{c:7},"i: 0111248 ":{o:3,h:2}};keep=JSON.stringify(c);
  SH.modes.forEach(function(m){
    var wb=SH.workbook(c,m[1]),ws=wb.Sheets.Sheet1,A=ws._aoa,L=cn+" school "+m[0];
    eq(wb.SheetNames,["Sheet1"],L+": one sheet, no _RMP");ok(!wb.Workbook,L+": nothing hidden");
    eq(A[0],HEAD,L+": 7 headers on row 1");eq(A.length,5,L+": header + one row per student");
    eq(A.slice(1),[0,1,2,3].map(function(i){return want(c,i,m[0])}),L+": values = calc(), single part in column C, other columns empty");
    eq([1,2,3,4].map(function(r){return[ws[r+",0"].v,ws[r+",0"].t,ws[r+",0"].z]}),["0110108","0109835","0111248","0111249"].map(function(v){return[v,"s","@"]}),L+": ID is text, Latin digits, leading zero kept");
  });
  /* App សាលាស្គាល់តែជួរ C ៖ បិទ/បើក ត្រូវនៅ C ហើយ D–G គ្មានក្រឡា (ពិនិត្យលើសន្លឹកពិត) */
  [["act",X.act],["c",X.c/2],["o",X.o]].forEach(function(p){
    var m=SH.modes.filter(function(x){return x[0]===p[0]})[0],ws=SH.workbook(c,m[1]).Sheets.Sheet1,L=cn+" "+p[0]+" only";
    var o=IO.calc(c,MR(c).r["i:0110108"],MR(c).f);
    eq(ws["1,2"]&&ws["1,2"].v,r2_(o[p[0]]),L+": score written in column C");
    if(p[0]!=="act")eq(ws["1,2"].v,r2_(p[1]),L+": column C on the class scale");
    ok([1,2,3,4].every(function(r){return[3,4,5,6].every(function(k){var x=ws[r+","+k];return!x||x.v==null||x.v===""})}),L+": D/E/F/G empty");
  });
  var al=SH.workbook(c,ALL).Sheets.Sheet1,ao=IO.calc(c,MR(c).r["i:0110108"],MR(c).f);
  eq([2,3,4,5,6].map(function(k){return al["1,"+k]&&al["1,"+k].v}),[r2_(ao.act),r2_(ao.c),r2_(ao.o),r2_(ao.tot),ao.g],cn+" all: C/D/E/F/G filled as before");
  var full=SH.build(c,ALL)[1];
  eq([full[3],full[4]],[r2_(X.c/2),r2_(X.o)],cn+" exam points on the class scale");
  eq(full[5],r2_(full[2]+full[3]+full[4]),cn+" total = 60 + 20 + 20");
  eq(SH.build(c,ALL)[4].slice(2),[null,null,null,null,null],cn+" student without scores stays blank");
  /* លំដាប់ជួរបញ្ជី ៖ ពិន្ទុតាម ID */
  var rows=SH.build(c,ALL).slice(1);c.st.reverse();eq(SH.build(c,ALL).slice(1),rows.reverse(),cn+" reordered roster: scores follow the ID");c.st.reverse();
  eq(JSON.stringify(c),keep,cn+" school export never writes data");
});
/* ការកំណត់របស់ Admin ៖ ពិន្ទុអតិបរមា និងភាគរយ */
c=setup("12A",[["001","ដារា"]]);c.ms[MO].r={"i:001":{a:200,af:200,t1:30,t1f:30,h:999,b:999,c:999,o:999}};rs.mx[12]=200;
eq(SH.build(c,ALL)[1].slice(2),[120,40,40,200,"A"],"Admin maximum 200");
rs.ms={w:{a:.1,t:.1,h:.2,b:.1,c:.25,o:.25}};eq(SH.build(c,ALL)[1].slice(2),[100,50,50,200,"A"],"Admin weights drive the values");
eq(SH.build(c,ALL)[0],HEAD,"school headers stay fixed");els.msXl.onclick();ok(/50\/25\/25/.test(dlg.innerHTML),"non-60/20/20 weights are warned");
delete rs.ms;rs.mx[12]=125;
/* គន្លឹះជាន់ (គ្មាន ID ឈ្មោះដូចគ្នា) → ទុកទទេ */
c=setup("12A",[["","លី"],["","លី"]]);eq(SH.build(c,ALL).slice(1).map(function(r){return r.slice(2)}),[[null,null,null,null,null],[null,null,null,null,null]],"shared key: no score copied to either student");
/* ប៊ូតុងពិត · ឈ្មោះឯកសារ */
c=setup("12A",[["001","ដារា"],["002","ស្រីពៅ"]]);keepData=JSON.stringify(c);files=[];els.msXl.onclick();
["act","c","o","all"].forEach(function(m){ok(dlg.innerHTML.indexOf("data-sch="+m+">")>0,"dialog offers school "+m);click("sch",m)});
eq(files.map(function(f){return f.fn}),["សកម្មភាព60","ប្រឡងបិទ20","ប្រឡងបើក20","ទាំងអស់"].map(function(p){return"studentGrade-12A-2026-12-"+p+".xlsx"}),"school file names: class, month, part");
eq(files.map(function(f){return f.wb.SheetNames.join()}),["Sheet1","Sheet1","Sheet1","Sheet1"],"every school file is single sheet");
eq(JSON.stringify(c),keepData,"school buttons never write data");
c.st[1].id="០០១";files=[];said="";alert=function(m){said=m};els.msXl.onclick();click("sch","all");
ok(!files.length&&/ID ជាន់/.test(said),"duplicate IDs block the school export");alert=function(){};
c=setup("12A",[["001","ដារា"]]);els.msXl.onclick();TX.set("T1",0,"2026-11");files=[];click("sch","all");eq(files.length,0,"month changed → no school file");TX.set("T1",0,MO);

/* ---------- 📥 នាំចូលតាមផ្នែក (សកម្មភាព · ស្រាវជ្រាវ · សៀវភៅ) ---------- */
(function(){
var S=window.MSSEC,N=[["001","ដារា"],["002","ស្រីពៅ"],["003","វិបុល"],["004","សុខា"],["","លី"]];
function fresh(cn){var c=mkc(cn||"9A",N);c.ms={};c.ms[MO]={f:{},r:{}};TX.set("T1",0,MO);rs.c.T1=[c];return c}
function sec(c,rows,k,def){var D=S.detect([{sn:"s",rows:rows}],k);if(!D)return null;return S.plan(c,MR(c),rows,D.hr,D.map,k,def)}
function put(c,rows,k,def,use){var P=sec(c,rows,k,def);return S.apply(c,MR(c),P,use||{})}
function r2(x){return Math.round(x*100)/100}
function val(c,i,k){return r2(IO.calc(c,MR(c).r[STID.key(c.st[i])]||{},MR(c).f)[k])}
var HQ=["អត្តលេខ","ឈ្មោះសិស្ស","ពិន្ទុ","សរុប"];
/* បំប្លែង ៖ ថ្នាក់ទី៩ អតិបរមា ១៥ */
var c=fresh();eq(put(c,[HQ,["001","ដារា",50,50],["002","ស្រីពៅ",40,50],["003","វិបុល",25,50],["004","សុខា",20,40],["","លី",30,40]],"a"),5,"five written");
eq([0,1,2,3,4].map(function(i){return val(c,i,"a")}),[15,12,7.5,7.5,11.25],"grade 9: /50 and /40 → /15");
eq(MR(c).r["i:002"],{a:40,af:50,ax:1},"raw + full + mark stored");
eq(MR(c).f,{},"column full row is never written");
["7A","8A","9A","10A","11A","12A"].forEach(function(cn){["a","h","b"].forEach(function(k){
  var c=fresh(cn);put(c,[HQ,["001","ដារា",40,50]],k);eq(val(c,0,k),r2(40/50*IO.maxes(c)[k]),cn+" "+k+" scaled by class maximum");
  eq(Object.keys(MR(c).r["i:001"]).sort(),[k,k+"f",k+"x"],cn+" "+k+" only the chosen section");
})});
/* ផ្នែកផ្សេង និងពិន្ទុផ្សេង មិនប៉ះ */
c=fresh();MR(c).f={a:20,t1:30};MR(c).r["i:001"]={a:9,b:7,t1:21,t1f:30,t1i:"q/001",c:11,cs:11,o:5};var keep=clone(MR(c));
put(c,[HQ,["001","ដារា",40,50]],"h");keep.r["i:001"].h=40;keep.r["i:001"].hf=50;keep.r["i:001"].hx=1;eq(MR(c),keep,"importing research leaves everything else");
/* ប្រភពពិន្ទុពេញ */
c=fresh();
eq(sec(c,[["អត្តលេខ","ឈ្មោះ","ពិន្ទុ"],["001","ដារា","30/50"]],"a").items[0].full,50,"cell 30/50");
eq(sec(c,[["អត្តលេខ","ឈ្មោះ","ពិន្ទុ"],["001","ដារា","៣០ / ៥០"]],"a").items[0].v,30,"Khmer digits 30/50");
eq(sec(c,[["អត្តលេខ","ឈ្មោះ","ស្រាវជ្រាវ (ពេញ/40)"],["001","ដារា",20]],"h").items[0].full,40,"header (ពេញ/40)");
eq(sec(c,[["អត្តលេខ","ឈ្មោះ","ពិន្ទុ/30"],["001","ដារា",20]],"b").items[0].full,30,"header /30");
eq(sec(c,[["អត្តលេខ","ឈ្មោះ","ពិន្ទុ","ពិន្ទុពេញ"],["001","ដារា",20,25]],"a").items[0].full,25,"full column");
var P=sec(c,[["អត្តលេខ","ឈ្មោះ","ពិន្ទុ"],["","ពិន្ទុពេញ",60],["001","ដារា",20]],"a");eq([P.items.length,P.items[0].full,P.errs.length],[1,60,0],"full row under the header, not a student");
var NF=[["អត្តលេខ","ឈ្មោះ","ពិន្ទុ"],["001","ដារា",20],["002","ស្រីពៅ",45]];
P=sec(c,NF,"a");eq([P.needFull,P.items[0].full,P.items[0].pts,S.ready(P)],[2,null,null,false],"no full → teacher must supply it");
eq(S.apply(c,MR(c),P,{}),0,"nothing written without a full mark");eq(MR(c).r,{},"still empty");
ok(/data-x=ok disabled/.test(S.body(c,P,{})),"confirm button disabled");
P=sec(c,NF,"a",50);eq([S.ready(P),P.items[1].pts],[true,13.5],"teacher full applied");ok(!/data-x=ok disabled/.test(S.body(c,P,{})),"confirm enabled");
P=sec(c,NF,"a",40);eq([P.items.length,P.errs.length,P.needFull],[1,1,2],"over the teacher's full → rejected");
[0,-5,NaN,5000].forEach(function(f){ok(!S.ready(sec(c,NF,"a",f)),"invalid teacher full "+f)});
eq(sec(c,[HQ,["001","ដារា",20,50]],"a",10).items[0].full,50,"teacher full never overrides the file");
P=sec(c,[["អត្តលេខ","ឈ្មោះ","ពិន្ទុ/40"],["001","ដារា","20/50"]],"a");eq([P.items.length,P.errs.length],[0,1],"conflicting fulls rejected");
P=sec(c,[HQ,["001","ដារា",51,50],["002","ស្រីពៅ",-1,50],["003","វិបុល","80%",50],["004","សុខា",5,0],["","លី","abc",50]],"a");eq([P.items.length,P.errs.length],[0,5],"over, negative, percent, zero full, text");
P=sec(c,[HQ,["001","ដារា","",50],["002","ស្រីពៅ",0,50]],"a");eq([P.items.length,P.items[0].v,P.errs.length],[1,0,0],"blank skipped, zero kept");
eq(sec(c,[["Student ID","Name","Score","Total"],["001","ដារា",5,12]],"a").items[0].full,null,"«Total» is never taken as the full mark");
eq(sec(c,[["អត្តលេខ","ឈ្មោះ","សកម្មភាព","សរុប"],["001","ដារា",5,12]],"a").items[0].full,null,"«សរុប» ignored unless the score column is «ពិន្ទុ»");
eq(S.detect([{sn:"s",rows:[["អត្តលេខ","ឈ្មោះ","សរុប/100"],["001","ដារា",5]]}],"a"),null,"a monthly total is not a score column");
eq(S.detect([{sn:"s",rows:[["ឈ្មោះ","ពិន្ទុ","ស្រាវជ្រាវ"],["ដារា",1,2]]}],"h").map.s,2,"the section's own column wins");
/* CSV លទ្ធផលតេស្ត ៖ ក្បាលពិត ពី quiz.js resRows */
var QH=eval(read("quiz.js").match(/function resRows\(t\)\{var R=grade\(t\);return\[(\[[^\]]*\])\]/)[1]);
c=fresh();c.st.push({id:"ក7",n:"ចាន់"});
function row(i,n,sid,sc){return[i,n,sid,sc,40,(sc/40*100).toFixed(1)+"%","",0,0,0,""]}
var csv=[QH,row(1,"ដារា","001",20),row(2,"ចាន់",STID.sid({id:"ក7"},0),30),row(3,"លី","n5",40),row(4,"ស្រីពៅ","002",10)];
P=sec(c,csv,"a");eq([P.errs,P.items.map(function(x){return[x.key,x.full,x.by]})],[[],[["i:001",40,"id"],["i:ក7",40,"id"],["n:លី",40,"name"],["i:002",40,"id"]]],"quiz CSV: leading zeros, Khmer ID, n5 matched by name");
eq(P.items[0].pts,7.5,"20/40 → 7.5");
P=sec(c,[QH,row(1,"គ្មានទេ","n9",4)],"a");eq([P.items.length,P.errs.length],[0,1],"n9 with unknown name skipped");
eq(S.readOpt("a.CSV"),{type:"array",codepage:65001,raw:true},"CSV read as UTF-8 text");eq(S.readOpt("a.xlsx"),{type:"array"},"xlsx unchanged");
/* សុវត្ថិភាពការផ្គូផ្គង */
c=fresh();var n0=c.st.length;
P=sec(c,[HQ,["001","ផ្សេង",1,50],["999","ថ្មី",1,50]],"a");eq([P.items.length,P.errs.length,c.st.length],[0,2,n0],"wrong name and unknown ID skipped, no new student");
P=sec(c,[HQ,["001","ដារា",1,50],["001","ដារា",2,50]],"a");eq(P.items.length,0,"repeated student skipped");
c.st[1].id="001";P=sec(c,[HQ,["001","ដារា",1,50]],"a");eq([P.items.length,P.errs.length],[0,1],"duplicate ID skipped");
c=fresh();P=sec(c,[HQ,["០០១","ដារា",1,50]],"a");eq(P.items[0].key,"i:001","Khmer digit ID");
P=sec(c,[HQ,[1,"ដារា",1,50]],"a");eq(P.items[0].by,"zero","stripped zeros matched with the name");ok(/Excel លុបសូន្យ/.test(S.body(c,P,{})),"and flagged");
/* ពិន្ទុចាស់ → ថ្មី · ពិន្ទុវាយដោយដៃមិនធីក */
c=fresh();MR(c).r["i:001"]={a:13};MR(c).r["i:002"]={a:10,af:20,ax:1};MR(c).r["i:003"]={a:40,af:50,ax:1};
var F3=[HQ,["001","ដារា",25,50],["002","ស្រីពៅ",40,50],["003","វិបុល",40,50],["004","សុខា",10,50]];
P=sec(c,F3,"a");eq(P.items.map(function(x){return[x.kind,S.on(x,{}),x.old,x.pts]}),[["manual",false,13,7.5],["imp",true,7.5,12],["same",false,12,12],["new",true,null,3]],"kinds, default ticks, old → new");
eq(S.apply(c,MR(c),P,{}),2,"only new and previously imported");eq(MR(c).r["i:001"],{a:13},"manual score kept");
P=sec(c,F3,"a");eq(P.items.filter(function(x){return S.on(x,{})}).length,0,"re-import changes nothing");
S.apply(c,MR(c),P,{"i:001":true});eq(MR(c).r["i:001"],{a:25,af:50,ax:1},"ticked manual score replaced");
put(c,[HQ,["001","ដារា",30,30]],"a");eq([MR(c).r["i:001"],val(c,0,"a")],[{a:30,af:30,ax:1},15],"a later file replaces, never averages");
/* ចងចាំពិន្ទុពេញ */
c=fresh();put(c,[HQ,["001","ដារា",40,50],["002","ស្រីពៅ",15,15]],"a");MR(c).r["i:003"]={a:12};
var again=clone(c);eq(val(again,0,"a"),12,"survives a JSON round trip");
IO.setFull(MR(c),"a","20");eq([MR(c).r["i:001"].af,MR(c).r["i:002"].af,val(c,0,"a"),val(c,2,"a")],[50,15,12,9],"column full change keeps imported fulls, applies to typed scores");
IO.setFull(MR(c),"a","");eq([val(c,0,"a"),val(c,2,"a")],[12,12],"clearing it too");
IO.tests(c,MR(c),{t1:tst("q",30,[["001","ដារា",3]])});eq(MR(c).r["i:001"].af,50,"test sync leaves it");
var e=STID.edit(c,0,"id","900");eq([e.ok,MR(c).r["i:900"].af,MR(c).r["i:900"].ax],[true,50,1],"ID change moves full and mark");
c=fresh();MR(c).r["i:001"]={h:4};MR(c).r["i:OLD"]={a:40,af:50,ax:1};STID.edit(c,0,"id","OLD",{merge:true});eq(MR(c).r["i:OLD"],{a:40,af:50,ax:1,h:4},"merge keeps the mark");
/* វាយដោយដៃ */
c=fresh();put(c,[HQ,["001","ដារា",40,50],["002","ស្រីពៅ",25,50]],"a");
var r=MR(c).r["i:001"];IO.setScore(c,MR(c),r,"a","12");eq([r,val(c,0,"a"),MR(c).r["i:002"].af],[{a:12},12,50],"typing 12 gives 12 · classmates keep /50");
/* _RMP ៖ នាំចេញ → ស្ដារ */
c=fresh();put(c,[HQ,["001","ដារា",40,50],["002","ស្រីពៅ",15,15]],"a");var t0=[val(c,0,"a"),val(c,1,"a")],file1=file(c);
eq(plan(c,file1).items,[],"unchanged export re-imports nothing");
delete MR(c).r["i:001"];delete MR(c).r["i:002"];run(c,file1);
eq([MR(c).r["i:001"],MR(c).r["i:002"],[val(c,0,"a"),val(c,1,"a")]],[{a:40,af:50,ax:1},{a:15,af:15,ax:1},t0],"restore brings back full and mark (even full = maximum)");
cell(file1,0,"a",9);run(c,file1);eq([MR(c).r["i:001"],val(c,0,"a")],[{a:9},9],"edited in the file → ordinary score");
/* ទម្រង់តារាងចាស់ ដកសញ្ញា ពេលតម្លៃប្ដូរ */
c=fresh();put(c,[HQ,["001","ដារា",40,50]],"a");var L=[["អត្តលេខ","ឈ្មោះសិស្ស","សកម្មភាពក្នុងថ្នាក់"],["001","ដារា",10]];
var D=IO.detect([{sn:"s",rows:L}],c,TX.moTxt());IO.apply(c,MR(c),IO.plan(c,MR(c),L,D.hr,D.map,D.type));eq(MR(c).r["i:001"],{a:10},"old table import drops full and mark");
/* App សាលា */
c=fresh();put(c,[HQ,["001","ដារា",40,50]],"a");eq(window.MSSCH.build(c,{act:1})[1][2],12,"school export shows the converted score");
/* ក្រឡាវាយដោយដៃ ៖ បាញ់ event ពិត */
c=fresh();put(c,[HQ,["001","ដារា",40,50]],"a");
function El(v){var cl={};var el={value:v,dataset:{mk:"a"},classList:{add:function(x){cl[x]=1},remove:function(x){delete cl[x]},contains:function(x){return!!cl[x]}},parentNode:{querySelector:function(){return null}},insertAdjacentHTML:function(){}};
  var tr={dataset:{mi:"0"},querySelector:function(){return{}}};el.closest=function(){return tr};return el}
function fire(t,el,extra){var ev=Object.assign({target:el,preventDefault:function(){}},extra||{});els.msBody.LS[t].forEach(function(f){f(ev)})}
function type(el,v){el.value=v;fire("input",el)}
var orig={a:40,af:50,ax:1},el=El("40");
fire("focusin",el);type(el,"4");eq(MR(c).r["i:001"],{a:4},"typing replaces the imported score");
type(el,"44");eq([MR(c).r["i:001"],el.classList.contains("bad")],[orig,true],"over the maximum → rejected, imported score back");
fire("focusout",el);eq([el.value,el.classList.contains("bad"),MR(c).r["i:001"]],["40",false,orig],"box shows the kept score");
fire("focusin",el);type(el,"1");fire("keydown",el,{key:"Escape"});eq([el.value,MR(c).r["i:001"]],["40",orig],"Esc restores");fire("focusout",el);
fire("focusin",el);type(el,"abc");fire("focusout",el);eq(MR(c).r["i:001"],orig,"text rejected");
fire("focusin",el);type(el,"១៤");fire("focusout",el);eq([MR(c).r["i:001"],val(c,0,"a")],[{a:14},14],"typed 14 is 14");
fire("focusin",el);type(el,"");fire("focusout",el);eq(MR(c).r["i:001"],undefined,"clearing deletes");
MR(c).f={a:20};fire("focusin",el);type(el,"18");fire("focusout",el);eq([MR(c).r["i:001"],val(c,0,"a")],[{a:18},13.5],"with a column full /20 typed scores are out of 20");
ok(/វាយដោយដៃគិតលើ \/20/.test(window.MSPRINT.screen(c,true)),"screen reminds about the column full");
MR(c).f={};put(c,[HQ,["001","ដារា",40,50]],"a",undefined,{"i:001":true});ok(/📥 \/50/.test(window.MSPRINT.screen(c,true)),"imported cell is marked");
/* ផ្ទាំងពិត ៖ ជ្រើសគោលដៅ · Preview · បញ្ជាក់ */
var h=S.target(c);["a","h","b","full"].forEach(function(k){ok(h.indexOf("data-tgt="+k+">")>0,"target dialog offers "+k)});
c=fresh();var oldDoc=window.document,body={innerHTML:""},d={showModal:function(){this.open=true},close:function(){this.open=false},querySelector:function(){return body}};
window.document={getElementById:function(){return d},activeElement:null};
S.preview(c,"b",{sn:"s",rows:NF,hr:0,map:{id:0,n:1,s:2},file:"តេស្ត-8B-2026-12-01.csv"});
ok(/data-secfull/.test(d.innerHTML)&&/8B/.test(d.innerHTML),"asks for the full mark and warns about another class");
function tap(){d.onclick({target:{closest:function(){return{dataset:{x:"ok"}}}}})}
d.open=true;tap();eq(MR(c).r,{},"confirm without a full writes nothing");
d.open=false;S.preview(c,"b",{sn:"s",rows:NF,hr:0,map:{id:0,n:1,s:2},file:"x.csv"});
d.oninput({target:{dataset:{secfull:""},value:"៥០"}});eq(MR(c).r,{},"preview never writes");tap();
eq(MR(c).r["i:002"],{b:45,bf:50,bx:1},"confirmed import written");
c=fresh();S.preview(c,"b",{sn:"s",rows:[HQ,["001","ដារា",1,50]],hr:0,map:{id:0,n:1,s:2,full:3},file:"x.csv"});TX.set("T1",0,"2026-11");tap();eq(MR(c).r,{},"month changed during preview → nothing written");TX.set("T1",0,MO);
window.document=oldDoc;
})();

/* ---------- បោះពុម្ព / PDF ៖ A4 បញ្ឈរ ដោយគ្មាន «ពិន្ទុដើមដែលបញ្ចូល» ---------- */
function inf(){return{school:"សាលា",year:"2026-2027"}}function LOGOBT(){return"logo.jpg"}function wpFoot(){return"<div class=cxf></div>"}function tn(){return"គ្រូ"}
var printed="";function doPrint(h){printed=h}function khSeg(h){return h}
window.SCHX={fontsOk:function(){return{then:function(f){f()}}}};
c=setup("12A",[["001","ដារា"],["002","ស្រីពៅ"],["","លី"]]);keepData=JSON.stringify(c);
els.msPr.onclick();var h=printed;
ok(/^<div class='pg msp'>/.test(h)&&!/\b(osum|land)\b/.test(h),"portrait page (no landscape class)");
ok(!/ពិន្ទុដើម|\(ដើម\)|ms-in|<input/.test(h),"raw input group is not printed");
ok(/ពិន្ទុសកម្មភាព 60%/.test(h)&&/បិទ 20%/.test(h)&&/បើក 20%/.test(h),"60 / 20 / 20 headings");
var rows=h.split("</thead>")[1].split("</table>")[0].split("<tr>").slice(1),cells=rows.map(function(r){return r.split(/<td[^>]*>/).slice(1).map(function(x){return x.replace(/<\/?(td|tr|b|tbody)>/g,"")})});
eq(cells.map(function(r){return r.length}),[13,13,13],"13 columns");eq((h.match(/<col /g)||[]).length,13,"one width per column");
eq(Math.round(window.MSPRINT.widths.reduce(function(s,x){return s+x},0)*10)/10,100,"widths add to 100%");
eq(cells.map(function(r){return r[1]}),["001","002",""],"ID column printed");
var o=IO.calc(c,MR(c).r["i:001"],MR(c).f),f2=function(x){return x==null?"":String(Math.round(x*100)/100)};
eq(cells[0].slice(4),[o.a,o.t,o.h,o.b,o.act,o.c,o.o,o.tot].map(f2).concat([o.g]),"printed numbers = calc()");
eq(JSON.stringify(c),keepData,"printing never writes data");
var scr=window.MSPRINT.screen(c,true);
ok(/ពិន្ទុដើមដែលបញ្ចូល/.test(scr)&&["a","t1","t2","h","b"].every(function(k){return scr.indexOf("data-mk="+k+" ")>0}),"edit screen keeps the raw input group");
var css=read("style.css");
ok(/@page mspg\{size:A4 portrait;margin:10mm\}/.test(css)&&/\.pg\.msp\{page:mspg/.test(css),"named A4 portrait page");
ok(/\.pg\.msp table\.ct\.mspt\{table-layout:fixed;width:100%;min-width:0/.test(css),"fixed layout, global min-width removed");
ok((h.match(/<tbody>/g)||[]).length===3,"one tbody per student (PDF page breaks row by row)");
ok(/\.pdfw \.pg\.msp[^{]*\{word-break:normal!important;overflow-wrap:normal!important/.test(css),"html2canvas keeps Khmer shaping");
/* Ctrl+P */
var cls_=[],prt=$("prt");document.body={classList:{contains:function(x){return cls_.indexOf(x)>=0},add:function(x){cls_.push(x)}}};
$("p18").hidden=true;window.MSPRINT.auto();eq(cls_,[],"Ctrl+P elsewhere is left alone");
$("p18").hidden=false;window.MSPRINT.auto();ok(cls_[0]==="pm"&&/pg msp/.test(prt.innerHTML),"Ctrl+P on p18 prints the same document");

/* ---------- កែ ID / ឈ្មោះ ---------- */
function full(){return{n:"12A",st:st([["S1","ដារា"],["S2","ស្រីពៅ"],["","លី"]]),ms:{"2026-11":{f:{},r:{"i:S1":{c:20},"n:លី":{a:3}}},"2026-12":{f:{},r:{"i:S1":{t1:5,t1f:30}}}},org:{n:6,r:{"i:S1":{g:2,ro:"h"}},ph:{"i:S1":"data:x"}},seat:{lay:"d2",s:["i:S2","i:S1"],abMap:{"i:S1":"ខ","i:S2":"ក"}}}}
c=full();var e=STID.edit(c,0,"id","១០០");
eq([e.ok,c.st[0].id,e.moved],[true,"100",["i:S1","i:100"]],"ID normalised and moved");
eq([c.ms["2026-11"].r["i:100"].c,c.ms["2026-12"].r["i:100"].t1f,c.org.r["i:100"].ro,c.org.ph["i:100"],c.seat.s[1],c.seat.abMap["i:100"]],[20,30,"h","data:x","i:100","ខ"],"scores, group, photo, seat moved");
ok(!c.ms["2026-11"].r["i:S1"]&&!c.org.r["i:S1"],"old key empty");eq(STID.aliasMap(c),{"i:S1":"i:100"},"alias for monitor data");eq(c.km.length,1,"attendance migration queued");
c=full();e=STID.edit(c,1,"id","S1");ok(!e.ok&&e.error&&c.st[1].id==="S2","duplicate ID blocked");
c=full();c.st[0].id="001";ok(!STID.edit(c,1,"id","០០១").ok,"duplicate blocked across digit systems");
c=full();e=STID.edit(c,2,"id","S3");eq([e.ok,c.ms["2026-11"].r["i:S3"].a],[true,3],"adding an ID keeps the name-keyed scores");
c=full();e=STID.edit(c,2,"n","លី ណា");eq([c.ms["2026-11"].r["n:លី ណា"].a,c.st[2].pn],[3,["លី"]],"renaming a student without ID moves scores");
c=full();e=STID.edit(c,0,"n","ដារ៉ា");eq([e.moved,c.ms["2026-11"].r["i:S1"].c],[null,20],"renaming a student with ID keeps the key");
c=full();c.ms["2026-11"].r["i:OLD"]={c:9,o:8};e=STID.edit(c,0,"id","OLD");ok(!e.ok&&e.confirm&&c.st[0].id==="S1","leftover data needs confirmation");
e=STID.edit(c,0,"id","OLD",{merge:true});eq(c.ms["2026-11"].r["i:OLD"],{c:20,o:8},"merge: student's own value wins");
c=full();c.st.push({id:"",n:"កែវ"});ok(!STID.edit(c,3,"n","លី").ok,"renaming onto another no-ID student with data is blocked");
c=full();ok(!STID.edit(c,2,"n","").ok,"cannot blank the only identifier of a student with data");
c=full();c.st[1].id="S1";c.st[1].n="ស្ទួន";e=STID.edit(c,1,"id","S7");eq([e.ok,!!e.warn,c.ms["2026-11"].r["i:S1"].c,e.moved],[true,true,20,null],"fixing a duplicate leaves shared data with the remaining holder");

/* ---------- នាំចូលបញ្ជីសិស្ស ---------- */
c={n:"12A",st:st([["","ដារា"],["","ស្រីពៅ"]]),ms:{"2026-12":{f:{},r:{"n:ដារា":{c:11}}}}};
var list=[{id:"០០១",n:"ដារា",row:2},{id:"002",n:"ស្រីពៅ",row:3},{id:"003",n:"ថ្មី",row:4}];
P=STID.rosterPlan(c,list);eq([P.upd.length,P.add.length,P.errs.length],[2,1,0],"adding IDs matches existing students");
STID.rosterApply(c,P,function(o){return{id:o.id,n:o.n}});eq([c.st.length,c.st[0].id,c.ms["2026-12"].r["i:001"].c],[3,"001",11],"no duplicates, scores follow the new ID");
P=STID.rosterPlan(c,list);eq([P.upd.length,P.add.length],[3,0],"re-import is idempotent");
P=STID.rosterPlan(c,[{id:"001",n:"ផ្សេង"}],{strictName:true});eq([P.upd.length,P.errs.length],[0,1],"strict: ID with another name rejected");
P=STID.rosterPlan(c,[{id:"001",n:"ផ្សេង"}]);eq([P.upd.length,P.warns.length],[1,1],"roster: name change is warned");
P=STID.rosterPlan(c,[{id:"900",n:"ដារា"}]);eq([P.upd.length,P.add.length,P.errs.length],[0,0,1],"same name with another ID is not duplicated");
c=mkc("12A",[["1","សុខ"],["","សុខ"]]);P=STID.rosterPlan(c,[{id:"1",n:"សុខ"},{id:"2",n:"សុខ"}]);eq([P.upd.map(function(u){return u.i}),P.add.length],[[0,1],0],"namesakes resolved by ID first");
c=mkc("12A",[["","សុខ"],["","សុខ"]]);P=STID.rosterPlan(c,[{id:"5",n:"សុខ"}]);eq([P.upd.length,P.add.length,P.errs.length],[0,0,1],"ambiguous namesakes rejected");
eq(STID.rosterPlan({st:[]},[{id:"1",n:"a"},{id:"១",n:"b"}]).add.length,1,"duplicate ID inside a file");

/* ---------- វត្តមានតាមម៉ោង ---------- */
var att={"01":{"1":{r:{"i:S1":"U","i:S2":"L"},tx:"",at:100}},"09":{"2":{r:{"i:S1":"E"},at:900}}};
ok(STID.renameAtt(att,[["i:S1","i:100",500]],st([["100","ដារា"],["S2","ស្រីពៅ"],["S1","អ្នកថ្មី"]])),"attendance changed");
eq([att["01"]["1"].r["i:100"],att["01"]["1"].r["i:S1"],att["09"]["2"].r["i:S1"]],["U",undefined,"E"],"history moves; later records of the new holder stay");
eq(att["01"]["1"].tx,"ដារា(A), ស្រីពៅ(L)","excerpt text rebuilt");

/* ---------- ការភ្ជាប់ក្នុងកូដ ---------- */
var q=read("quiz.js"),sj=read("script.js"),ix=read("index.html");
ok(/function openTest2\(\)\{[\s\S]{0,1500}STID\.dups\(c\)/.test(q),"test creation blocks duplicate IDs");
ok(/STID\.sids\(c\)/.test(q)&&/STID\.sids\(c\)/.test(read("exam.js")),"quiz and exam issue keys through the shared sids");
ok(/stuBind\("rtb","r"\);stuBind\("ptb","p"\)/.test(sj)&&!/s\.id=e\.target\.value/.test(sj),"IDs are committed, not saved per keystroke");
ok(ix.indexOf("stid.js")>0&&ix.indexOf("stid.js")<ix.indexOf('"script.js'),"stid.js loads before script.js");
/* ---------- 🏆 ពីការហ្វឹកហាត់ ---------- */
(function(){
var P_=window.MSPR,S=window.MSSEC,MO2="2026-12",ALL=[1,5,2,6,3];
function fresh(list){var c=mkc("12A",list||[["001","ដារា"],["002","ស្រីពៅ"],["","លី"],["004","សុខា"]]);c.ms={};c.ms[MO2]={f:{},r:{}};TX.set("T1",0,MO2);rs.c.T1=[c];return c}
function R(c){return c.ms[MO2]}
function tr(keys){var t={};keys.forEach(function(k,i){t[k]=1000+i});return t}
function doc(k,n,keys,g){return{c:"x",k:k,n:n,g:g||12,t:tr(keys)}}
function data(docs,names){return{links:[{id:"L1",names:(names||["001","002","n3","004"]).map(function(k){return{k:k,n:""}})}],docs:docs}}
function plan(c,d,ls,lv,k){var X=P_.rows(c,d,ls,lv);var P=S.plan(c,R(c),X.rows,X.hr,X.map,k||"a");P_.defaults(c,R(c),P,P_.sig(ls,lv));P.notes=X.notes;return P}
function run(c,d,ls,lv,k,use){var P=plan(c,d,ls,lv,k);var n=S.apply(c,R(c),P,use||{});P_.record(c,R(c),P,use||{},P_.sig(ls,lv));return n}
function on(P,use){return P.items.filter(function(x){return S.on(x,use||{})}).map(function(x){return x.key})}
function noted(P,re){return P.notes.some(function(x){return re.test(x)})}

/* ១ មេរៀន/កម្រិតដែលជ្រើសប៉ុណ្ណោះ · ២ ច្រើនតំណ + គន្លឹះចាស់ មិនរាប់ពីរដង */
var c=fresh(),d=data([doc("001","ដារា",["1-1","1-5","11-1","11-2","1-4","31-1"])]);
var X=P_.rows(c,d,[1],ALL);eq(X.rows[1],["001","ដារា",2,5],"only selected lesson and levels; lesson 1 is not lesson 11; PISA not counted");
eq(P_.rows(c,d,[1,31],[1,5,2,6,3,4]).rows[1],["001","ដារា",4,12],"PISA counted only when ticked");
c.st[0].pk=["i:900"];d=data([doc("001","ដារា",["1-1","1-5"]),doc("001","ដារា",["1-1","1-2"]),doc("900","ដារា",["1-5","1-6"])]);
eq(P_.rows(c,d,[1],ALL).rows[1][2],4,"two links + old key: union of trophies");
eq(P_.sig([31,1],[3,4,1]),"1,31|1,3,4","signature is order-independent");

/* ៣ នាំពីរដង មិនប្ដូរអ្វី */
c=fresh();d=data([doc("001","ដារា",["31-1","31-5"]),doc("002","ស្រីពៅ",["31-1"]),doc("n3","លី",["31-1","31-5","31-2"])]);
eq(run(c,d,[31],ALL),3,"three written");eq([R(c).r["i:001"],R(c).r["n:លី"]],[{a:2,af:5,ax:1},{a:3,af:5,ax:1}],"raw = trophies, full = lessons × levels");
eq(R(c).src.pr.a,{sig:"31|1,5,2,6,3",v:{"i:001":"2/5","i:002":"1/5","n:លី":"3/5"}},"origin recorded");
eq(R(c).r["i:004"],undefined,"never used the link: no zero");
var snap=JSON.stringify(c.ms);eq(run(c,d,[31],ALL),0,"nothing to write again");eq(JSON.stringify(c.ms),snap,"second export leaves data byte-identical");

/* ៤ វាយដោយដៃ និង Excel មិនធីកស្រាប់ */
IO.setScore(c,R(c),R(c).r["i:001"],"a","9");R(c).r["i:002"]={a:7,af:10,ax:1};R(c).r["i:004"]={a:2,af:5,ax:1};
d.docs.push(doc("004","សុខា",["31-1","31-5","31-2"]));
var P=plan(c,d,[31],ALL);eq(on(P),[],"typed, imported and unknown-origin cells are unticked");
eq(P.items.filter(function(x){return x.def===false}).map(function(x){return x.key}),["i:001","i:002","i:004"],"all three need a tick");
eq(on(P,{"i:002":true}),["i:002"],"teacher may tick one");
var h=S.body(c,P,{});ok(/data-secall/.test(h)&&/មិនដឹងប្រភព/.test(h),"select-all covers the unticked group");

/* ៥ បន្ថែមមេរៀន → គណនាឡើងវិញ មិនបូក */
c=fresh();d=data([doc("001","ដារា",["31-1","31-5","41-1","41-5","41-2"]),doc("002","ស្រីពៅ",["31-1","31-5","31-2","31-6","31-3"])]);
run(c,d,[31],ALL);var st=P_.choose(R(c),{k:"",ls:[],lv:[1],auto:false},"a");eq([st.ls,st.lv],[[31],ALL],"dialog preselects the earlier lessons");
eq(P_.choose(R(c),st,"h").ls,[],"another column starts empty");
P=plan(c,d,[31,41],ALL);eq(P.items.map(function(x){return[x.v,x.full,x.def]}),[[5,10,true],[5,10,false]],"recalculated; falling percentage unticked");
ok(/ភាគរយថយ/.test(P.items[1].tag),"warning for the fall");
run(c,d,[31,41],ALL);eq([R(c).r["i:001"].a,R(c).r["i:001"].af,R(c).r["i:002"].af],[5,10,5],"not summed; unticked cell kept");
eq(R(c).src.pr.a,{sig:"31,41|1,5,2,6,3",v:{"i:001":"5/10"}},"new selection keeps only cells written under it");
eq(on(plan(c,d,[31,41],ALL)),[],"cell left behind now needs a tick");
P=plan(c,d,[41],ALL);ok(P.items.every(function(x){return x.def===false}),"dropping a lesson is unticked");
ok(/ដកមេរៀន/.test(P.items[0].tag),"warning for the dropped lesson");
d.docs[0].t["41-6"]=1;eq(on(plan(c,d,[31,41],ALL)),["i:001"],"new trophy under the same selection is ticked");
IO.setScore(c,R(c),R(c).r["i:001"],"a","4");eq([R(c).r["i:001"],on(plan(c,d,[31,41],ALL))],[{a:4},[]],"typed over later → manual");

/* ៦ គ្មានទិន្នន័យ / គ្មានពានរង្វាន់ → មិនសរសេរ */
c=fresh();R(c).r["i:001"]={a:8};d=data([doc("001","ដារា",["41-1"])]);P=plan(c,d,[31],ALL);
eq(P.items,[],"no trophy in scope: nothing planned");ok(noted(P,/គ្មានពានរង្វាន់.*ដារា/)&&noted(P,/មិនទាន់ប្រើតំណ.*ស្រីពៅ/),"both lists reported");
eq(run(c,d,[31],ALL),0,"nothing written");eq([R(c).r,R(c).src],[{"i:001":{a:8}},undefined],"existing score stays, no record");

/* ៧ ការបដិសេធ */
c=fresh([["001","ដារា"],["០០១","ពៅ"]]);ok(/ID/.test(P_.rows(c,data([]),[31],ALL).error),"duplicate ID blocks");
c=fresh();P=plan(c,data([doc("n3","ផ្សេង",["31-1"]),doc("001","ដារា",["31-1"],11),doc("777","អតីត",["31-1"]),doc("g_abc","ភ្ញៀវ",["31-1"])],["001","n3"]),[31],ALL);
eq(P.items,[],"wrong name, wrong grade, removed, guest: nothing");
ok(noted(P,/«ផ្សេង» — មិនយក/)&&noted(P,/កម្រិតថ្នាក់ផ្សេង/)&&noted(P,/អតីត/)&&noted(P,/ភ្ញៀវ/)&&noted(P,/បញ្ជីឈ្មោះរបស់តំណ.*ស្រីពៅ/),"each case reported");
c=fresh();c.st[2].pn=["លីចាស់"];eq(P_.rows(c,data([doc("n3","លីចាស់",["31-1"])]),[31],ALL).rows[1],["","លី",1,5],"remembered old name matches");
/* 🔁 គន្លឹះចាស់ (n១ n២… ឬ ID ប្ដូរ) → ផ្គូផ្គងតាមឈ្មោះតែមួយគត់ + ស្លាក «ស្ដារឡើងវិញ» */
c=fresh([["001","ដារា"],["002","ស្រីពៅ"],["","លី"],["004","សុខា"]]);
P=P_.rows(c,data([doc("n1","ដារា",["31-1"]),doc("n9","សុខា",["31-1","31-5"])],["001","002","n3","004"]),[31],ALL);
eq(P.rows.slice(1),[["001","ដារា",1,5],["004","សុខា",2,5]],"legacy n1 / unknown key matched by unique name");
ok(noted(P,/ផ្គូផ្គងតាមឈ្មោះ.*ដារា.*សុខា/),"legacy matches are listed");
P=P_.rows(c,data([doc("n3","ដារា",["31-1"])]),[31],ALL);eq(P.rows.slice(1),[["001","ដារា",1,5]],"roll-number key now held by another student → follows the name");
/* 🔑 គន្លឹះស្ថិរភាព (STID.sids)៖ ចូល/រៀបបញ្ជីឡើងវិញ មិនបំបែកកំណត់ត្រា · n១ n២… ចាស់នៅតែផ្គូផ្គង */
c=fresh([["001","ដារា"],["002","ស្រីពៅ"],["","លី"],["","វិបុល"]]);var K=STID.sids(c);
c.st.splice(0,0,{id:"",n:"សិស្សថ្មី"});c.st.splice(3,0,{id:"",n:"កែវ"});   /* ចូលសិស្ស ២ នាក់ → លេខលំដាប់ក្រោយៗប្ដូរ */
var K2=STID.sids(c);
P=P_.rows(c,data([doc(K[2],"លី",["31-1","31-5"]),doc(K[3],"វិបុល",["31-1"])],[K[2],K[3]]),[31],ALL);
eq(P.rows.slice(1),[["","លី",2,5],["","វិបុល",1,5]],"new keys follow the student after roster insertions");ok(!noted(P,/ផ្គូផ្គងតាមឈ្មោះ/),"…by key, not by name guessing");
P=P_.rows(c,data([doc("n3","លី",["31-1"]),doc("n4","វិបុល",["31-1","31-5"])],["001","002","n3","n4"]),[31],ALL);
eq(P.rows.slice(1),[["","លី",1,5],["","វិបុល",2,5]],"legacy n3/n4 records still reach the right student although positions moved");
P=P_.rows(c,data([doc("n3","វិបុល",["31-1"])]),[31],ALL);   /* n3 ឥឡូវជាគន្លឹះលំដាប់របស់ «កែវ»? ឈ្មោះមិនត្រូវ → ទៅតាមឈ្មោះតែមួយគត់ */
eq(P.rows.slice(1),[["","វិបុល",1,5]],"a legacy key now sitting on another student follows the name");
c=fresh([["001","ដារា"],["002","ស្រីពៅ"],["","លី"],["004","សុខា"]]);c.st[2].n="លី ណា";c.st[2].pn=["លី"];
P=P_.rows(c,data([doc(STID.nameSid("លី"),"លី",["31-1"])],[]),[31],ALL);eq(P.rows.slice(1),[["","លី ណា",1,5]],"renamed no-ID student: record under the old-name hash follows via the remembered old name");
/* test ចាស់ (n១ n២…) និងថ្មី (h…) ក្នុង matchFull */
c=mkc("12A",[["","ដារា"],["","ស្រីពៅ"],["","កែវ"]]);var KK=STID.sids(c);
eq(IO.match(c,tst("q",30,[[KK[1],"ស្រីពៅ",9],[KK[2],"កែវ",7]])).s,{1:9,2:7},"new-key test matches by key");
c.st.unshift({id:"",n:"ថ្មី"});
eq(IO.match(c,tst("q",30,[[KK[1],"ស្រីពៅ",9],[KK[2],"កែវ",7]])).s,{2:9,3:7},"…and still after a student is inserted at the top");
eq(IO.match(c,tst("q",30,[["n1","ដារា",5],["n2","ស្រីពៅ",9]])).s,{1:5,2:9},"old n1/n2 test after insertion: matched by unique name, never by position");
eq(IO.match(mkc("12A",[["","ក"],["","ក"]]),tst("q",30,[["n1","ក",9]])).s,{},"duplicate names, legacy key: nobody (unchanged)");
ok(STID.isAnon("n7")&&STID.isAnon(KK[0])&&!STID.isAnon("001"),"CSV import treats both key shapes as anonymous");
c=fresh([["001","ដារា"],["002","ដារា"],["004","សុខា"]]);
P=P_.rows(c,data([doc("n7","ដារា",["31-1"])],["001","002","004"]),[31],ALL);eq(P.rows.length,1,"same name twice in the class → not guessed");ok(noted(P,/មិននាំចូល.*ដារា/),"…and reported");
c=fresh();P=P_.rows(c,data([doc("g_abcdef123456","ដារា",["31-1"])]),[31],ALL);eq(P.rows.length,1,"guest key never matched by name");
c=fresh();d=data([doc("001","ដារា",["31-1","31-5"]),doc("004","សុខា",["31-1"])]);d.docs[0].rc={"31-1":true};d.docs[1].rc={"31-1":true};
P=P_.rows(c,d,[31],ALL);eq(P.rows.slice(1),[["001","ដារា",2,5],["004","សុខា",1,5]],"recovered trophies still count");
ok(noted(P,/ស្ដារឡើងវិញ.*ដារា \(១\).*សុខា \(១\)|ស្ដារឡើងវិញ.*ដារា \(1\).*សុខា \(1\)/),"recovered trophies are flagged per student: "+JSON.stringify(P.notes));
/* ❗ ព្រំដែនកំណត់ត្រាហ្វឹកហាត់៖ កំណត់ត្រាស្ដារឡើងវិញ + ធម្មតាក្នុងគន្លឹះតែមួយ → មិនរាប់ជាស្ដារឡើងវិញ */
c=fresh();d=data([doc("001","ដារា",["31-1"]),doc("001","ដារា",["31-1"])]);d.docs[0].rc={"31-1":true};P=P_.rows(c,d,[31],ALL);ok(!noted(P,/ស្ដារឡើងវិញ/),"a trophy also earned normally is not marked recovered");
/* STID.pracSplit / pracMerge (តារាងគ្រូ) */
var sp=STID.pracSplit([{k:"001",n:"ដារា"},{k:"n2",n:"ស្រីពៅ"}],[{k:"001",n:"ដារា",t:{"1-1":5}},{k:"n1",n:"ដារា",t:{"1-2":6}},{k:"g_x",n:"ភ្ញៀវ",t:{}},{k:"n9",n:"មិនស្គាល់",t:{}}]);
eq([Object.keys(sp.rows),sp.guests.length,sp.loose.length],[["001"],1,2],"split: matched / guest / loose");
eq([sp.loose[0].hint&&sp.loose[0].hint.k,sp.loose[1].hint],["001",null],"loose record gets a hint only for a unique name");
eq(STID.pracMerge([{n:"ក",t:{"1-1":5,"1-2":9},rc:{"1-2":true}},{n:"ក",t:{"1-1":8,"1-2":3}}]),{n:"ក",t:{"1-1":8,"1-2":9},rc:{}},"merge keeps newest time; recovered only if every copy says so");
eq(STID.pracMerge([{n:"ក",t:{"1-1":5},rc:{"1-1":true}},{n:"ក",t:{"1-2":3}}]).rc,{"1-1":true},"merge: recovered stays where no other copy exists");
eq(STID.pracMerge([]),{n:"",t:{},rc:{}},"merge of nothing");
c=fresh([["001","ដារា"],["900","ស្រីពៅ"]]);c.st[0].pk=["i:900"];eq(P_.rows(c,data([doc("900","ស្រីពៅ",["31-1"])]),[31],ALL).rows.length,2,"old ID now held by another student is theirs only");

/* ID ប្ដូរក្រោយនាំ */
c=fresh();d=data([doc("001","ដារា",["31-1"])]);run(c,d,[31],ALL);STID.edit(c,0,"id","100");d.docs.push(doc("100","ដារា",["31-5"]));
P=plan(c,d,[31],ALL);eq([P.items[0].key,P.items[0].v,P.items[0].def],["i:100",2,true],"changed ID: origin found through pk");
run(c,d,[31],ALL);eq(R(c).src.pr.a.v,{"i:100":"2/5"},"record follows the new key");

/* ៨ ផ្នែកផ្សេង ខែផ្សេង មិនប៉ះ · ៩ src.pr រស់ក្រោយ Sync តេស្ត */
c=fresh();c.ms["2026-11"]={f:{a:20},r:{"i:001":{a:3}}};R(c).f={a:20,t1:30};R(c).r["i:001"]={b:7,t1:21,t1f:30,c:11,cs:11,o:5};R(c).src={t1:{id:"q",n:30},c:{id:"qc",n:40}};
var keep=JSON.parse(JSON.stringify(c.ms));run(c,data([doc("001","ដារា",["31-1","31-5"])]),[31],ALL,"h");
keep[MO2].r["i:001"].h=2;keep[MO2].r["i:001"].hf=5;keep[MO2].r["i:001"].hx=1;keep[MO2].src.pr={h:{sig:"31|1,5,2,6,3",v:{"i:001":"2/5"}}};
eq(c.ms,keep,"only the chosen column and its record change");
ok(Math.abs(IO.calc(c,R(c).r["i:001"],R(c).f).h-2/5*IO.maxes(c).h)<1e-9,"converted by the class maximum");
IO.tests(c,R(c),{t1:tst("q",30,[["001","ដារា",12]])});eq(R(c).src.pr,keep[MO2].src.pr,"test sync keeps the practice record");

/* ផ្ទាំងជ្រើស + មើលជាមុន + បញ្ជាក់ */
ok(S.target(c).indexOf("data-tgt=prac>")>0,"target dialog offers practice");
var LS={31:["ដេរីវេ",1,"",3,"x",1],41:["អនុគមន៍",1,"",4,"y",1]};
h=P_.html(c,R0(),{k:"",ls:[],lv:ALL.slice(),auto:false},LS);
ok(["a","h","b"].every(function(k){return h.indexOf("data-prk="+k+">")>0})&&!/data-prk=(t1|t2|c|o)\b/.test(h),"only a / h / b, none preselected");
ok(/data-prv=4> /.test(h)&&/data-prv=1 checked/.test(h)&&/data-x=ok disabled/.test(h),"PISA unchecked, preview disabled until chosen");
c=fresh();var oldDoc=window.document,el={showModal:function(){this.open=true},close:function(){this.open=false},querySelector:function(){return null}};
window.document={getElementById:function(){return el},activeElement:null};
d=data([doc("001","ដារា",["31-1"])]);P_.preview(c,"a",d,[31],ALL);
ok(/ពិន្ទុលើកទឹកចិត្តការចូលរួម/.test(el.innerHTML),"preview carries the participation note");eq(R(c).r,{},"preview writes nothing");
function tap(x){el.onclick({target:{closest:function(){return{dataset:{x:x}}}}})}
tap("cancel");eq([R(c).r,R(c).src],[{},undefined],"cancel writes nothing");
el.open=false;P_.preview(c,"a",d,[31],ALL);tap("ok");eq([R(c).r["i:001"],R(c).src.pr.a.v],[{a:1,af:5,ax:1},{"i:001":"1/5"}],"confirm writes score and record");
c=fresh();el.open=false;P_.preview(c,"a",d,[31],ALL);TX.set("T1",0,"2026-11");tap("ok");eq(R(c).r,{},"month changed during preview → nothing");TX.set("T1",0,MO2);
c=fresh();el.open=false;P_.preview(c,"a",d,[31],ALL);R(c).r["i:001"]={a:9};tap("ok");eq([R(c).r["i:001"],R(c).src],[{a:9},undefined],"score changed during preview → not overwritten");
window.document=oldDoc;
ok(/practice:function\(tid,cls\)/.test(read("quiz.js")),"QUIZ.practice exported");
})();

/* ---------- 🧩 តេស្តសង៖ បញ្ចូលបន្ថែម / ជំនួសទាំងអស់ ---------- */
(function(){
  var c=mkc("12A",base),R=R0();IO.tests(c,R,{t1:tst("q1",30,[subs[0],subs[1]],subs)});
  var mk=tst("q2",20,[["S2","ស្រីពៅ",18],["S3","វិបុល",15]],subs),before=JSON.stringify(R);
  ok(IO.needsChoice(c,R,"t1",mk),"makeup test would wipe → ask first");
  ok(IO.needsChoice(c,R,"t1",tst("q2",20,[],subs)),"new test with no submissions yet is held too");
  IO.tests(c,R,{t1:mk},{hold:{t1:1}});eq(JSON.stringify(R),before,"held column: nothing changes");
  var P=IO.mergePlan(c,R,"t1",mk),nm=function(L){return L.map(function(e){return e.key})};
  eq([nm(P.fill),nm(P.replace),nm(P.rest)],[["i:S3"],["i:S2"],["i:S1"]],"plan: fill / replace / untouched");
  eq(JSON.stringify(R),before,"planning writes nothing");
  var was=pts(c,R,0,"t");
  IO.applyMerge(c,R,mk,P);
  eq([R.r["i:S1"].t1,R.r["i:S2"].t1,R.r["i:S3"].t1],[10,18,15],"merge: only submitters change");
  ok(Math.abs(pts(c,R,0,"t")-was)<1e-9,"untouched student keeps the same points");
  ok(!IO.needsChoice(c,R,"t1",mk),"choice remembered");
  IO.tests(c,R,{t1:mk});eq([R.r["i:S1"].t1,R.src.t1.mode],[10,"merge"],"later sync keeps non-submitters");
  IO.tests(c,R,{t1:tst("q2",20,[["S3","វិបុល",15]],subs)});eq(R.r["i:S2"].t1,18,"merge: reset attempt keeps old score until resubmitted");
  IO.tests(c,R,{t1:tst("q2",20,[["S2","ស្រីពៅ",20],["S3","វិបុល",15]],subs)});eq(R.r["i:S2"].t1,20,"merge: resubmission updates");
  /* ពិន្ទុវាយដោយដៃ */
  c=mkc("12A",base);R=R0();var r=R.r["i:S2"]={};IO.setScore(c,R,r,"t1","0");r=R.r["i:S1"]={};IO.setScore(c,R,r,"t1","40");
  P=IO.mergePlan(c,R,"t1",mk);ok(P.replace[0].man,"manual score flagged in the summary");
  var full=pts(c,R,0,"t");IO.applyMerge(c,R,mk,P);
  eq([R.r["i:S2"].t1,R.r["i:S2"].t1m],[18,undefined],"confirmed merge replaces a typed score");
  ok(Math.abs(pts(c,R,0,"t")-full)<1e-9,"other typed score unchanged");
  /* ជំនួសទាំងអស់ */
  c=mkc("12A",base);R=R0();IO.tests(c,R,{t1:tst("q1",30,subs)});
  var B=IO.mergeBody(c,R,"t1",mk,"all");eq(nm(B.plan.remove),["i:S1"],"overwrite summary lists removals");
  IO.tests(c,R,{t1:mk,c:tst("qc",40,[["S1","ដារា",40]])},{only:"t1",mode:{t1:"all"}});
  eq([R.r["i:S1"],R.r["i:S2"].t1,R.src.c],[undefined,18,undefined],"overwrite all = old behaviour, one column only");
  ok(!IO.needsChoice(c,R,"t1",mk),"overwrite choice remembered");
  /* ប្រឡងបិទ */
  c=mkc("12A",base);R=R0();IO.tests(c,R,{c:tst("qc",40,[["S1","ដារា",40],["S2","ស្រីពៅ",20]])});
  var m2=tst("qc2",40,[["S3","វិបុល",30]],subs);P=IO.mergePlan(c,R,"c",m2);IO.applyMerge(c,R,m2,P);
  eq([R.r["i:S1"].c,R.r["i:S2"].c,R.r["i:S3"].c],[25,12.5,18.75],"closed exam merge");
  ok(!IO.mergeBody(c,R,"c",tst("qc3",40,[],subs),"merge").ok,"nothing to confirm without submissions");
})();

print("monthly_io: checks "+n+" bad "+bad);
