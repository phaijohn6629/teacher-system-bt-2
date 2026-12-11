/* 🧪 obsan.js ៖ មធ្យមតែសូចនាករដែលបានដាក់ពិន្ទុ · កម្រិត ៣.០/៤.០ · ឯកជនភាព · របាយការណ៍សាលាអនាមិក · ការភ្ជាប់ក្នុងកម្មវិធី
   ដំណើរការ៖ jsc tests/obsan.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
var F=read("obsan.js"),S=read("script.js"),H=read("index.html"),TMS=read("teachmethods.js"),CSS=read("style.css");
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function kn(v){return String(v).replace(/\d/g,function(d){return"០១២៣៤៥៦៧៨៩"[d]})}
function safeSrc(u){return/^(data:image\/|https:\/\/)/.test(u)?u:""}
load("stid.js");var STID=this.STID;
var OC=eval(S.slice(S.indexOf("OC=[{")+3,S.indexOf("],OL=[")+1)),sizes=OC.map(function(g){return g.items.length}),texts=[];
OC.forEach(function(g){g.items.forEach(function(q){texts.push(q)})});
eval(F.slice(F.indexOf("/*@CORE*/"),F.indexOf("/*@END*/")));
eq(sizes,[4,13,5,5,3,3],"rubric = 33 indicators in 6 groups");
ok(GN.length===sizes.length,"a short name for every group");
ok(HELP.length===33&&HELP.every(function(h){return h[0]&&Array.isArray(h[1])}),"a tip for every indicator");

/* ---------- កម្រិត ---------- */
eq([band(0),band(2.99),band(3),band(3.99),band(4),band(5),band(null)],["weak","weak","mid","mid","good","good","none"],"thresholds 3.0 / 4.0");
eq([sc1(2.96),sc1(3),sc1(3.9999999999),pct(2.96),sc1(null)],["២.៩","៣.០","៤.០","៥៩%","—"],"shown number never rounds up across a threshold");

/* ---------- មធ្យមតែពិន្ទុដែលបានដាក់ ---------- */
function row(id,t,d,sc,more){var a=new Array(33).fill(null);Object.keys(sc).forEach(function(k){a[+k]=sc[k]});
  return Object.assign({id:id,t:t,o:"T9",d:d,cl:"10A",sc:a,cm:new Array(33).fill(""),g:["","","","","",""]},more||{})}
var half=row("r1","T1","2026-11-05",{0:5,1:5,4:0});
var st=rowStat(half,sizes);
ok(st.n===3&&Math.abs(st.avg-10/3)<1e-9&&st.g[0]===5&&st.g[1]===0&&st.g[2]===null,"unscored indicators are not zero");
eq(usable([half,row("r2","T1","2026-11-06",{}),row("r3","","2026-11-06",{0:3}),null]).map(function(r){return r.id}),["r1"],"rows without scores or teacher are ignored");
var junk=row("j","T1","2026-11-05",{0:9,1:-1,2:"x",3:"4"});eq([rowStat(junk,sizes).n,rowStat(junk,sizes).avg],[1,4],"out-of-range values ignored, string digits accepted");

/* ---------- តម្រង ---------- */
var rows=[
  row("a","T1","2026-10-02",{4:2,6:2,10:4,27:5},{cl:"១០ A",cm:(function(){var c=new Array(33).fill("");c[4]="មតិចាស់ $x$";return c})(),g:["","","","","","ផែនការចាស់"]}),
  row("b","T1","2027-03-10",{4:3,6:2,10:5,27:4},{cl:"12B",cm:(function(){var c=new Array(33).fill("");c[4]="មតិថ្មី";return c})(),g:["","","","","","ផែនការថ្មី"],status:"pending_consultation"}),
  row("c","T2","2026-11-20",{4:5,6:1,10:3,27:4},{cl:"7A"}),
  row("d","T3","2026-09-15",{4:1})   /* ឆ្នាំសិក្សាមុន */
];
eq([schoolYear("2026-10-01"),schoolYear("2026-09-30"),schoolYear("2027-07-01")],[2026,2025,2026],"school year starts in October");
function ids(f){return filterRows(rows,f,STID.grade).map(function(r){return r.id})}
eq(ids({year:2026,per:"all",grade:0,tid:""}),["a","b","c"],"year filter");
eq(ids({year:2026,per:"s1",grade:0,tid:""}),["a","c"],"semester 1");
eq(ids({year:2026,per:"s2",grade:0,tid:""}),["b"],"semester 2");
eq(ids({year:2026,per:"all",grade:10,tid:""}),["a"],"grade filter reads Khmer digits");
eq(ids({year:2026,per:"all",grade:0,tid:"T2"}),["c"],"teacher filter");

/* ---------- ឯកជនភាព ---------- */
eq([scopeTid(false,"T1",""),scopeTid(false,"T1","T2"),scopeTid(true,"T1",""),scopeTid(true,"T1","T2")],["T1","T1","","T2"],"ordinary teacher is always locked to self");
ok(scopeTid(false,"","")!=="","no id never means the whole school");
ok(/if\(!obsLead\(\)\)return;S\.tid=/.test(F)&&/tid=scopeTid\(lead,who\.id,S\.tid\)/.test(F),"UI uses the locked scope");

/* ---------- វិភាគ ---------- */
var R=filterRows(rows,{year:2026,per:"all"},STID.grade),A=analyze(R,sizes);
eq([A.obs,A.teachers,A.pending],[3,2,1],"counts");
var q5=A.items[4],q7=A.items[6];
ok(q5.n===3&&Math.abs(q5.avg-10/3)<1e-9&&q5.teachers===2&&q5.below===1,"teachers below 3.0 uses each teacher's own average (T1 = 2.5, T2 = 5)");
ok(Math.abs(q7.avg-5/3)<1e-9&&q7.below===2,"weak indicator for both teachers");
eq(weakList(A).map(function(x){return x.k}),[6,4],"weak list: lowest first, ≥4 excluded");
eq(weakList(A,1).length,1,"weak list limit");
eq(strongList(A,3).map(function(x){return x.k}),[27,10],"strengths: highest first");
ok(A.items[0].n===0&&A.items[0].avg===null&&A.groups[0].avg===null,"never-scored group has no number");
ok(weakestGroup(A).g===1,"weakest group skips groups without scores");
eq(byTeacher(R,sizes).map(function(t){return[t.t,t.obs,t.weak]}),[["T2",1,1],["T1",2,2]],"per-teacher rows, lowest average first");
var mine=filterRows(R,{tid:"T1"},STID.grade);
eq(trend(mine,sizes).map(function(t){return t.id}),["a","b"],"trend oldest → newest");
eq(comments(mine,4,3).map(function(c){return c.text}),["មតិថ្មី","មតិចាស់ $x$"],"comments newest first");
eq(latestPlan(mine).text,"ផែនការថ្មី","latest improvement plan");
ok(latestPlan([half])===null,"no plan → null");
var empty=analyze([],sizes);ok(empty.avg===null&&weakList(empty).length===0&&weakestGroup(empty)===null,"empty data is safe");

/* ---------- របាយការណ៍ ---------- */
var base={school:"សាលាសាកល្បង",year:"២០២៦-២០២៧",logo:"",scope:"ពេញមួយឆ្នាំ",texts:texts,foot:{date:"ថ្ងៃទី ១",lunar:"",sig:"",name:"អ្នករៀបចំ ក"}};
var secret=rows.slice(0,3);secret[0].cm[6]="SECRET-COMMENT";secret[0].t="TID-SECRET";
var sh=schoolReportHtml(Object.assign({},base,{A:analyze(secret,sizes),name:"NAME-SECRET",trend:trend(secret,sizes),comments:{6:[{d:"2026-10-02",text:"SECRET-COMMENT"}]},plan:{d:"2026-10-02",text:"SECRET-PLAN"}}));
["SECRET","TID","T1","T2","10A","12B","7A","មតិថ្មី","ផែនការថ្មី"].forEach(function(x){ok(sh.indexOf(x)<0,"school report is anonymous: no "+x)});
ok(sh.indexOf("ព្រះរាជាណាចក្រកម្ពុជា")>0&&sh.indexOf("ជ.គណៈគ្រប់គ្រងសាលារៀនជំនាន់ថ្មី")>0&&sh.indexOf("អ្នករៀបចំ ក")>0,"NGS header + signature block");
ok(sh.indexOf("PLC")>0&&sh.indexOf("pg anr obr")>0,"uses the p24 A4 style");
var th=teacherReportHtml(Object.assign({},base,{A:analyze(mine,sizes),name:"គ្រូ <b>ខ</b>",trend:trend(mine,sizes),comments:{4:[{d:"2027-03-10",text:"<img src=x onerror=1>"}]},plan:latestPlan(mine)}));
ok(th.indexOf("<img src=x")<0&&th.indexOf("<b>ខ</b>")<0&&th.indexOf("&lt;img")>0,"teacher text is escaped");
ok(th.indexOf("obr-3")>0&&th.indexOf("អ្នកបង្វឹក")>0&&th.indexOf("គ្រូបង្រៀន")>0&&th.indexOf("ផែនការថ្មី")>0,"coaching report: 3 signers + plan");
ok(th.indexOf("sgi")<0,"no signature image unless given");
ok(teacherReportHtml(Object.assign({},base,{A:analyze(mine,sizes),name:"x",trend:trend(mine,sizes),comments:{},plan:null,foot:{date:"",sig:"javascript:1",name:""}})).indexOf("javascript:")<0,"bad signature src dropped");
ok(/tid===who\.id&&window\.SCHX\?SCHX\.getSig\(tid\):""/.test(F),"teacher signature only when printing own report");
ok(/doPrint\(schoolReportHtml\(o\)\)/.test(F)&&/doPrint\(teacherReportHtml\(o\)\)/.test(F),"both print through doPrint");
var rules=CSS.slice(CSS.indexOf("/* 🖨️ របាយការណ៍ A4 (.pg.anr.obr)"));
ok(rules.length>50&&!/break-word|break-all/.test(rules),"no break-word in report CSS");

/* ---------- ទិន្នន័យក្រាហ្វិក ---------- */
var bs=bandSegs(A);
eq(bs.map(function(s){return s.n}),[1,1,2,29],"donut: indicators per band");
ok(bs.reduce(function(a,s){return a+s.n},0)===33&&Math.abs(bs[3].off+bs[3].pct-100)<1e-9,"donut covers all 33 indicators");
eq(bandSegs(empty).map(function(s){return s.n}),[0,0,0,33],"no data → all unscored");
eq(pickItems(A,"weak",-1).map(function(x){return x.k}),[6],"filter by band");
eq(pickItems(A,"good",-1).map(function(x){return x.k}),[27,10],"strong: highest first");
var g1=pickItems(A,"",1);
ok(g1.length===13&&g1[0].k===6&&g1[1].k===4&&g1[2].k===10&&g1[12].avg===null,"filter by group: lowest first, unscored last");
eq(pickItems(A,"none",0).length,4,"band + group");
var mo=monthly(R,sizes);
eq(mo.map(function(p){return[p.m,p.obs,p.teachers]}),[["2026-10",1,1],["2026-11",1,1],["2027-03",1,1]],"monthly trend oldest → newest");
ok(Math.abs(mo[0].avg-13/4)<1e-9&&mo[0].g.length===6&&mo[0].g[0]===null,"monthly averages ignore unscored");
eq(monthly([],sizes),[],"no rows → no points");
ok(/data-oab=/.test(F)&&/data-oag=/.test(F)&&/data-oas=/.test(F)&&/class=oa-hit/.test(F),"clickable donut, bars, trend series and tap targets");
ok(/pointerType==="touch"/.test(F)&&/tipAt\(t\)/.test(F),"tap shows the tooltip on touch devices");

/* ---------- តំណទៅឃ្លាំងវិធីសាស្ត្រ ---------- */
HELP.forEach(function(h,k){h[1].forEach(function(id){ok(!!MN[id],"indicator "+(k+1)+" method has a name: "+id)})});
Object.keys(MN).forEach(function(id){
  ok(TMS.indexOf('{id:"'+id+'",n:"'+MN[id]+'"')>=0,"method id + name match the bank: "+id);
  ok(new RegExp("\\n"+id+":\\[\"[ms]\"").test(TMS),"method can be used in a lesson plan: "+id);
});
[10,27,28].forEach(function(k){eq(HELP[k][1],["tps","jigsaw","coop"],"participation → TPS, Jigsaw, Cooperative #"+(k+1))});
[6,8].forEach(function(k){eq(HELP[k][1].slice().sort(),["inquiry","pbl","polya","qa"],"question levels → Q&A, Inquiry, PBL, Pólya #"+(k+1))});
eq(HELP[11][1],["prbl","polya"],"fast learners → Project-Based, Pólya");
eq(HELP[2][1],["flip"],"indicator 3 → Flipped");eq(HELP[4][1],["kwl","direct"],"indicator 5 → KWL, Direct");
[17,18,19,20,21].forEach(function(k){eq(HELP[k][1],["coop","carousel"],"time management → Cooperative, Carousel #"+(k+1))});
[0,22,23,24,26,30,31].forEach(function(k){ok(HELP[k][1].length===0,"tip only for indicator "+(k+1))});
ok(/window\.TMLIB=\{[^}]*open:openM/.test(TMS),"method bank exports open");
ok(/lazy\("tm"\)\.then\(function\(\)\{if\(use\)lpUseMethod\(id\);else TMLIB\.open\(id\)\}/.test(F),"both buttons load the bank first");

/* ---------- ការភ្ជាប់ក្នុងកម្មវិធី ---------- */
ok(H.indexOf('data-ov="4"')>0&&H.indexOf('id="ov4"')>0&&H.indexOf('id="obsanBody"')>0,"tab and container");
ok(H.indexOf("obsan.js?v=")>H.indexOf("script.js?v="),"loaded after script.js");
ok(/\[1,2,3,4\]\.forEach/.test(S)&&/OBSAN\.render\(\)/.test(S)&&/OBSAN\.stop\(\)/.test(S),"renderO + logout hooks");
ok(!/exrpt|\brpt\.r\b|DEMO\./.test(F.slice(F.indexOf("/*@CORE*/"))),"demonstration-class reports are not counted");
ok(!/setDoc|updateDoc|deleteDoc|getDocs|onSnapshot|saveO\(|push\("/.test(F),"read-only: no Firestore reads or writes of its own");
print("obsan: checks "+n+" bad "+bad);
