/* 🧪 វិភាគការសិក្សា និងបំប៉នសិស្ស ៖ analysis.js + stid.js + monthly.js (កូដពិត) · ដំណើរការ៖ jsc tests/analysis.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
var window=this;window.window=this;
load("stid.js");
var els={};function $(i){return els[i]||(els[i]={addEventListener:function(){},style:{},dataset:{},querySelector:function(){return null},querySelectorAll:function(){return[]},innerHTML:""})}
var rs={mx:{7:100,8:100,9:100,10:150,11:125,12:125},c:{},ms:{}},who={id:"T1"},data=[{id:"T1",name:"x"}],M=["មករា","កុម្ភៈ","មីនា","មេសា","ឧសភា","មិថុនា","កក្កដា","សីហា","កញ្ញា","តុលា","វិច្ឆិកា","ធ្នូ"];
function isAdm(){return false}function esc(s){return String(s)}function kn(s){return String(s)}function savR(){}function notify(){}function alert(){}
var QUIZ={nmKey:function(s){return String(s||"").replace(/\s+/g,"")}};
eval(read("monthly.js"));
load("analysis.js");
var A=window.ANX,IO=window.MSIO;

/* ---------- ក្រុមពិន្ទុ (ថ្នាក់ទី៩ · អតិបរមា ១០០ · ១៥/១៥/១៥/១៥/២០/២០) ---------- */
var c={n:"9A",st:[{id:"1",n:"ក"},{id:"2",n:"ខ"},{id:"3",n:"គ"},{id:"4",n:"ឃ"},{id:"5",n:"ង"}],ms:{}};
var X=IO.maxes(c),F={};
function full(p){return{a:X.a*p,t1:X.t*p,h:X.h*p,b:X.b*p,c:X.c*p,o:X.o*p}}
function bandOf(e){return A.band(IO.calc(c,e,F),X.T,X)}
eq(bandOf(full(.3)),"fail","30% fails");
eq(bandOf(full(.499)),"fail","49.9% fails");
eq(bandOf(full(.5)),"avg","50% is average");
eq(bandOf(full(.79)),"avg","79% is average");
eq(bandOf(full(.8)),"good","80% is good");
eq(bandOf({}),"inc","no scores → incomplete");
eq(bandOf({a:X.a,h:X.h}),"inc","early month → incomplete, not failing");
var noO=full(1);delete noO.o;eq(bandOf(noO),"good","already ≥80% with a part missing → good");
var oneTest=full(.6);ok(oneTest.t2===undefined&&bandOf(oneTest)==="avg","one test is enough for completeness");
ok(A.complete({a:1,t:1,h:null,b:1,c:1,o:1},{a:15,t:15,h:0,b:15,c:20,o:20}),"a part with 0 weight is not required");

/* ---------- ផ្នែកវិញ្ញាសា ---------- */
eq([A.secState(0,10),A.secState(4.9,10),A.secState(5,10),A.secState(7.9,10),A.secState(8,10),A.secState(null,10),A.secState("",10),A.secState(3,0)],["fail","fail","review","review","ok",null,null,null],"section states");
ok(A.isCore("bac",20,125)&&A.isCore("bac",30,125)&&!A.isCore("bac",15,125),"BacII: 20 and 30 of 125 are core, 15 is not");
ok(A.isCore("dip",15,100)&&A.isCore("dip",30,100)&&!A.isCore("dip",10,100),"Diploma: ≥15 of 100 is core");
ok(!A.isCore("",50,100)&&!A.isCore("cam",50,100),"standard and Cambridge have no core flag");
ok(/បាក់ឌុប/.test(A.coreLabel("bac"))&&/ឌីប្លូម/.test(A.coreLabel("dip"))&&A.coreLabel("")==="","core labels");
eq([A.examMonth({mo:"2026-11",date:"2026-01-01"}),A.examMonth({mo:"",date:"2026-12-03"}),A.examMonth({})],["2026-11","2026-12",""],"exam month: mo, else date");

/* ---------- របាយការណ៍ ---------- */
c.ms["2026-12"]={f:{},r:{"i:1":full(.4),"i:2":full(.2),"i:3":full(.7),"i:4":full(.9),"i:5":{a:5}}};
var secs=[{ls:1,pts:10,nm:"រ៉ាឌីកាល់"},{ls:8,pts:10,nm:"ប្រូបាប"},{ls:12,pts:30,nm:"រង្វង់"}];
var doc={id:"e1",o:"T1",cls:"9A",mo:"2026-12",fmt:"dip",pg:9,t:"ឌីប្លូម",secs:secs,rv:1,r:{
  "i:1":{n:"ក",s:[9,3,10]},"i:2":{n:"ខ",s:[2,4,20]},"i:3":{n:"គ",s:[10,6,28]},"i:4":{n:"ឃ",s:[1,10,30]},"i:5":{n:"ង",s:[null,2,null]}}};
function calcOf(cc,s){var R=cc.ms["2026-12"];return{o:IO.calc(cc,A.entryOf(cc,s,R.r)||{},R.f),T:IO.maxes(cc).T,W:IO.maxes(cc)}}
var R=A.report([c],[doc],"2026-12","all",calcOf);
eq(R.n,{fail:2,avg:1,good:1,inc:1},"band counts");
eq(R.need.map(function(x){return x.name}),["ខ","ក","គ"],"failing first (lowest first), then average · good excluded");
eq(R.inc.map(function(x){return x.name}),["ង"],"incomplete listed apart");
var w1=R.need[1].exams[0].weak;
eq(w1.map(function(w){return[w.rn,w.state,w.core]}),[["II","fail",true],["III","fail",true]],"both ≥15% of 50 → core, weakest ratio first");
eq(A.weakOf({fmt:"dip",secs:[{ls:1,pts:10},{ls:2,pts:30},{ls:3,pts:60}]},{s:[1,12,60]}).map(function(w){return[w.rn,w.core]}),[["II",true],["I",false]],"core failure outranks a weaker non-core one");
eq(R.need[2].exams[0].weak.map(function(w){return[w.rn,w.state]}),[["II","review"]],"60% section = review");
/* ផ្នែកធ្លាក់៖ I = ខ,ឃ (2/4) · II = ក,ខ,ង (3/5) · III = ក (1/4) */
eq([R.weakest.ls,R.weakest.fail,R.weakest.n,R.weakest.rns],[8,3,5,["II"]],"weakest lesson = highest failure rate");
eq(A.report([c],[doc],"2026-12","bac",calcOf).exams.length,0,"format filter");
eq(A.report([c],[doc],"2026-12","dip",calcOf).exams.length,1,"diploma filter");
eq(A.report([c],[doc],"2026-11","all",calcOf).weakest,null,"other month: no exam data");
function f(m){return A.pickDocs([{mo:"m",fmt:"",cls:"9A"},{mo:"m",fmt:"cam",cls:"9A"},{mo:"m",fmt:"bac",cls:"9A"}],"m",m,["9A"]).map(function(d){return d.fmt})}
eq([f("std"),f("cam"),f("all").length],[[""],["cam"],3],"standard and Cambridge filters");

/* ---------- កម្រិតថ្នាក់ → ថ្នាក់ ---------- */
[7,8,9,10,11,12].forEach(function(g){
  var kh=String(g).replace(/\d/g,function(d){return"០១២៣៤៥៦៧៨៩"[+d]});
  eq([g+"A",g+" NGSB",kh+" NGSB",kh+"C","ថ្នាក់ទី"+kh+" D"].map(A.gradeOf),[g,g,g,g,g],"grade "+g+" from Latin and Khmer digits");
});
eq(["","NGS","6A","13B","120A",null].map(A.gradeOf),[0,0,0,0,0,0],"no grade 7–12 in the name → 0");
var all=["៨ NGSB","7NGSC","8C","៧ NGSB","12 O","៨ D"].map(function(x){return{n:x,st:[]}});
function names(g){return A.classesOfGrade(all,g).map(function(x){return x.n})}
eq([names(7),names(8),names(12),names(9)],[["7NGSC","៧ NGSB"],["៨ NGSB","8C","៨ D"],["12 O"],[]],"classes grouped by grade, teacher's order kept");
eq(A.pickClass(all,7,"").n,"7NGSC","first class of the grade is auto-selected");
eq(A.pickClass(all,8,"៨ D").n,"៨ D","chosen class is kept");
eq(A.pickClass(all,7,"៨ D").n,"7NGSC","a class of another grade is replaced");
eq(A.pickClass(all,9,"៨ D"),null,"grade without classes → none");

/* ---------- ពិន្ទុអតិបរមា៖ ឈ្មោះថ្នាក់លេខខ្មែរ = លេខឡាតាំង ---------- */
eq(["១០ A","១១ NGSB","១២C","ថ្នាក់ទី១២","10A","12NGS-B","៧ B"].map(function(x){return IO.maxes({n:x}).T}),[150,125,125,125,150,125,100],"grades 10–12 get 150/125 with Khmer or Latin digits");
eq(["១២ B","12B","NGS",""].map(window.STID.grade),[12,12,0,0],"STID.grade");
eq(window.MSCALE.maxC("១២ B",rs.mx,.2),25,"closed-exam column maximum follows the grade");
["script.js","monthly.js","xclass.js","excerpt.js","lpstore.js","quiz.js"].forEach(function(f){
  ok(!/parseInt\([^)]*(\.n\b|\bcls\b|\bnn\b|\bcn\b|\(n\))/.test(read(f)),f+" reads grades through STID.grade, not parseInt");
});

/* ---------- ថ្នាក់តែមួយ ---------- */
var other={n:"9C",st:[{id:"1",n:"ច"},{id:"7",n:"ឆ"}],ms:{"2026-12":{f:{},r:{"i:1":full(.1),"i:7":full(.1)}}}};
var otherDoc={id:"e2",o:"T1",cls:"9C",mo:"2026-12",fmt:"dip",pg:9,t:"9C",secs:[{ls:3,pts:10}],rv:1,r:{"i:1":{n:"ច",s:[0]},"i:7":{n:"ឆ",s:[0]}}};
var one=A.report([A.pickClass([c,other],9,"9A")],[doc,otherDoc],"2026-12","all",calcOf);
eq([one.n,one.exams.map(function(d){return d.id}),one.weakest.ls],[R.n,["e1"],8],"KPIs, exams and weakest lesson ignore the other class");
ok(one.need.concat(one.inc).every(function(x){return x.cls==="9A"}),"only students of the selected class");
var two=A.report([A.pickClass([c,other],9,"9C")],[doc,otherDoc],"2026-12","all",calcOf);
eq([two.n,two.need.map(function(x){return x.name}),two.exams.map(function(d){return d.id})],[{fail:2,avg:0,good:0,inc:0},["ច","ឆ"],["e2"]],"switching class shows only that class");

/* ---------- គន្លឹះចាស់ក្រោយកែ ID ---------- */
var c2={n:"9B",st:[{id:"N1",n:"ក",pk:["i:OLD"]},{id:"N2",n:"ខ",pk:["i:N1"]}]};
eq(A.entryOf(c2,c2.st[0],{"i:OLD":{s:[1]}}),{s:[1]},"old key still found after ID edit");
eq(A.entryOf(c2,c2.st[1],{"i:N1":{s:[2]}}),null,"an old key now held by another student is not reused");

/* ---------- តំណលំហាត់ ---------- */
eq(A.practiceUrl(12,22,"fail"),"practice.html#g=12&l=22&v=1","failed → level 1");
eq(A.practiceUrl(9,8,"review"),"practice.html#g=9&l=8&v=5","review → level 2 (key 5)");
eq(A.practiceUrl("9\"><x",8,"fail"),"practice.html#g=0&l=8&v=1","non-numeric input cannot reach the URL");

/* ---------- Sync to o ---------- */
var sc=window.MSCALE.scaleC,P=A.syncPlan(c,doc,X.o,sc);
eq(P.total,50,"exam total");
eq(P.items.map(function(x){return[x.name,x.got,x.v,x.kind]}),[["ក",22,8.8,"change"],["ខ",26,10.4,"change"],["គ",44,17.6,"change"],["ឃ",41,16.4,"change"]],"scaled to the open-exam maximum (/20)");
eq(P.partial,["ង"],"partial scores are skipped");
var before=JSON.stringify(c.ms["2026-12"].r["i:1"]);
A.syncPlan(c,doc,X.o,sc);eq(JSON.stringify(c.ms["2026-12"].r["i:1"]),before,"planning writes nothing");
var copy=JSON.parse(JSON.stringify(c));eq(A.applySync(copy,"2026-12",P),4,"4 written");
var e1=copy.ms["2026-12"].r["i:1"];eq(e1.o,8.8,"o written");
delete e1.o;var b1=JSON.parse(before);delete b1.o;eq(e1,b1,"only o changed");
eq(copy.ms["2026-12"].r["i:5"],c.ms["2026-12"].r["i:5"],"skipped student untouched");
eq(A.applySync(copy,"2026-12",A.syncPlan(copy,doc,X.o,sc)),1,"re-run rewrites only the one that was removed above");
eq(A.syncPlan(copy,doc,X.o,sc).items.filter(function(x){return x.kind!=="same"}).length,0,"then nothing to change");
var fresh={n:"9A",st:c.st};eq(A.applySync(fresh,"2027-01",A.syncPlan(fresh,{mo:"2027-01",secs:secs,r:doc.r},20,sc)),4,"creates the month when missing");
var dup={n:"9A",st:[{id:"1",n:"ក"},{id:"1",n:"ក២"}]};eq(A.syncPlan(dup,doc,20,sc).items.length,0,"shared ID is never written");
var c12={n:"12A",st:[{id:"1",n:"ក"}]};
eq(A.syncPlan(c12,{mo:"m",secs:[{ls:1,pts:125}],r:{"i:1":{s:[100]}}},IO.maxes(c12).o,sc).items[0].v,20,"BacII 100/125 → 20/25");

/* ---------- ការបញ្ចូលពិន្ទុ ---------- */
eq([A.readScore("7.5",10),A.readScore("៧,៥",10),A.readScore("",10),A.readScore("0",10)],[{ok:true,v:7.5},{ok:true,v:7.5},{ok:true,v:null},{ok:true,v:0}],"valid input");
eq(["11","-1","abc","1e1","5x"].map(function(t){return A.readScore(t,10).ok}),[false,false,false,false,false],"invalid input rejected");

/* ---------- វិញ្ញាសាត្រូវបានកែ ---------- */
var same=A.reconcile(doc,secs);ok(same.same&&same.lost===0,"unchanged exam");
var ch=A.reconcile(doc,[secs[0],{ls:4,pts:10},secs[2]]);
eq([ch.same,ch.r["i:1"].s,ch.lost],[false,[9,null,10],5],"changed section drops only its scores");

/* ---------- តារាងប្រចាំខែ ---------- */
rs.c={T1:[c]};
var scr=window.MSPRINT.screen(c,true);
ok(typeof scr==="string"&&scr.indexOf("data-an")>=0,"monthly table has the analysis column");

/* ---------- 📝 វិភាគពីតេស្ត t1 · t2 · c (ផ្គូផ្គងដោយ MSIO.match ពិត) ---------- */
var tc={n:"10A",st:[{id:"1",n:"ក"},{id:"2",n:"ខ"},{id:"3",n:"គ"}],ms:{"2026-12":{f:{},r:{"i:3":{t1:1,t1i:"old1/3"}}}}};
var qs=[{id:"q1",ls:11,pt:1},{id:"q2",ls:11,pt:1},{id:"q3",ls:11,pt:3},{id:"q4",ls:11,pt:3},{id:"q5",ls:12,pt:0},{id:"q6",ls:0,pt:0}];
function mkT(id,kind,cur,ans,q){var names=[{k:"1",n:"ក"},{k:"2",n:"ខ"},{k:"3",n:"គ"}],by={},bn={};Object.keys(ans).forEach(function(k){by[k]=ans[k].split("1").length-1});names.forEach(function(e){if(ans[e.k]!=null)bn[e.n]=e.k});return{id:id,kind:kind,cur:cur,title:id,g:10,qs:q||qs,ans:ans,x:{n:(q||qs).length,by:by,bn:bn,names:names}}}
var T1=mkT("new1","t1",true,{"1":"110001","2":"001111"});
var Told=mkT("old1","t1",false,{"3":"000000","2":"000000"});
var TC=mkT("c1","c",true,{"1":"11"},[{id:"q7",ls:11,pt:3},{id:"q8",ls:11,pt:3}]);
eq(A.testRefs(tc,"2026-12"),[{id:"old1",kind:"t1"}],"older test still referenced by a monthly score");
eq(A.testRefs(tc,"2026-11"),[],"no record → no references");
var per=A.studentTests(tc,"2026-12",[T1,Told,TC],IO.match);
eq(per.map(function(a){return a.map(function(z){return z.test.id})}),[["new1","c1"],["new1"],["old1"]],"current test wins · make-up replaced test: student keeps the old one · others unaffected");
eq(per[2][0].bits,"000000","old answers are read for the referenced student only");
var DG=A.diagnose(tc,"2026-12",[T1,Told,TC],IO.match);
eq(DG.per[0].weak.map(function(w){return[w.ls,w.pt,w.right,w.total,w.state]}),[[12,0,0,1,"fail"],[11,3,2,4,"review"]],"student 1: weakest first · 100% topic hidden · t1 and c added together · unknown lesson ignored");
eq(DG.per[1].weak.map(function(w){return[w.ls,w.pt,w.state]}),[[11,1,"fail"]],"student 2 fails only sub-topic 1");
eq(DG.per[0].tests.map(function(t){return[t.kind,t.right,t.total]}),[["t1",3,6],["c",2,2]],"per-test score chips count every question, like the real score");
eq([DG.took,DG.noPt,DG.noLs],[3,1,1],"students counted · questions without sub-topic / without lesson");
eq([DG.topic.ls,DG.topic.pt,DG.topic.right,DG.topic.total],[11,1,2,6],"class weakest sub-topic (untagged questions excluded)");
eq([DG.lesson.ls,DG.lesson.right,DG.lesson.total],[12,1,3],"class weakest lesson: 1/3 is below lesson 11 (6/14)");
var DE=A.diagnose(tc,"2026-12",[],IO.match);
ok(DE.took===0&&DE.topic===null&&DE.lesson===null&&DE.per.length===3,"no tests → empty diagnosis");
var dupC={n:"10A",st:[{id:"3",n:"គ"},{id:"3",n:"គគ"}],ms:tc.ms};
eq(A.studentTests(dupC,"2026-12",[Told],IO.match).map(function(a){return a.length}),[0,0],"shared student key → old reference not attributed to anyone");

/* ---------- ក្រាហ្វិក · តម្រង · មតិកែលម្អ ---------- */
var TB=A.topicBars(DG);
eq(TB.map(function(b){return[b.key,b.right,b.total,b.state,b.weakN]}),
  DG.topics.slice().sort(function(a,b){return a.right/a.total-b.right/b.total||(b.total-b.right)-(a.total-a.right)}).map(function(t){var k=t.g+"|"+t.ls+"|"+t.pt;return[k,t.right,t.total,A.secState(t.right,t.total),DG.per.filter(function(p){return p.weak.some(function(w){return w.g+"|"+w.ls+"|"+w.pt===k})}).length]}),"one bar per topic, weakest first, with the number of weak students");
ok(TB.length>1&&TB[0].rate<=TB[TB.length-1].rate,"bars sorted by accuracy");
eq(TB.reduce(function(a,b){return a+b.total},0),DG.topics.reduce(function(a,t){return a+t.total},0),"bars cover every counted answer");
eq(A.topicBars(null),[],"no diagnosis → no bars");
var LC=A.lessonCompare(DG.per[0].all,DG.topics);
eq(LC.map(function(x){return[x.ls,x.right,x.total,Math.round(x.avg*100)]}),[[12,0,1,33],[11,4,6,43]],"student vs class average per lesson, weakest first");
eq(A.lessonCompare(undefined,DG.topics),[],"no tests → nothing to compare");
var DS=A.donutSegs({fail:2,avg:1,good:1,inc:1});
eq(DS.map(function(s){return[s.k,s.n,s.pct,s.off]}),[["fail",2,40,0],["avg",1,20,40],["good",1,20,60],["inc",1,20,80]],"four donut segments fill the ring in order");
eq(A.donutSegs({fail:0,avg:0,good:0,inc:0}).map(function(s){return s.pct}),[0,0,0,0],"empty class: no division by zero");
var row={band:"fail",name:"សុខ ដារា",topics:["10|11|1","10|12|0"]};
function m(f){return A.matchRow(row,f)}
eq([m({pill:"all",q:"",topic:""}),m({pill:"fail"}),m({pill:"avg"})],[true,true,false],"status pills");
eq([m({q:"ដារា"}),m({q:"សុខដារា"}),m({q:"  "}),m({q:"វណ្ណា"})],[true,true,true,false],"name search ignores spaces");
eq([m({topic:"10|11|1"}),m({topic:"10|11|3"}),m({pill:"avg",topic:"10|11|1"}),m({topic:"10|1|1"})],[true,false,false,false],"topic filter combines with the pill and matches whole keys");
var FB=A.feedbackText({name:"ក",cls:"10A",month:"ខែធ្នូ",score:"42%",status:"ត្រូវបំប៉នបន្ទាន់",tests:["តេស្តទី១ 3/6"],weak:[{label:"មេរៀន ក",url:"U1"},{label:"មេរៀន ខ",url:"U2"}]});
ok(["សួស្ដី ក","10A","42%","តេស្តទី១ 3/6","មេរៀន ក","U1","មេរៀន ខ","U2"].every(function(x){return FB.indexOf(x)>=0}),"feedback has name, class, score, tests, weak topics and links");
var FB2=A.feedbackText({name:"ក",cls:"10A",month:"ខែធ្នូ",score:"",status:"មិនទាន់ពេញលេញ",tests:[],weak:[]});
ok(FB2.indexOf("%")<0&&FB2.indexOf("មិនទាន់ពេញលេញ")>=0&&FB2.indexOf("លំហាត់")<0&&FB2.indexOf("undefined")<0,"incomplete student: no percentage, no empty sections");

/* ---------- 🎯 ptmap.js ↔ កម្មវិធីសិក្សា ↔ ម៉ាស៊ីនលំហាត់ ---------- */
eq(A.practiceUrl(10,11,"fail",3),"practice.html#g=10&l=11&v=1","table not loaded → whole lesson");
load("ptmap.js");
eq(A.practiceUrl(10,11,"fail",3),"practice.html#g=10&l=11&v=1&p=3","mapped sub-topic → &p=");
eq(A.practiceUrl(10,11,"review",0),"practice.html#g=10&l=11&v=5","no sub-topic → whole lesson");
eq(A.practiceUrl(7,1,"fail",6),"practice.html#g=7&l=1&v=1&p=6","grade 7 mapped point → &p=");
eq(A.practiceUrl(7,1,"fail",1),"practice.html#g=7&l=1&v=1","grade 7 point without forms → whole lesson");
eq(A.practiceUrl(8,1,"fail",1),"practice.html#g=8&l=1&v=1&p=1","grade 8 mapped point → &p=");
eq(A.practiceUrl(11,81,"fail",1),"practice.html#g=11&l=81&v=1&p=1","grade 11 lesson 81 is mapped → &p=");
eq(A.practiceUrl(11,22,"fail",4),"practice.html#g=11&l=22&v=1&p=4","grade 11 mapped point → &p=");
eq(A.practiceUrl(12,22,"fail",4),"practice.html#g=12&l=22&v=1&p=4","grade 12 mapped point → &p=");
eq(A.practiceUrl(10,11,"fail",9),"practice.html#g=10&l=11&v=1","unknown sub-topic → whole lesson");
/* លេខចំណុចកម្រិតទី១ ត្រូវដូច CUR[g].W (ដូច q.pt) · ពិនិត្យលម្អិត key/kd នៅ tests/examsub.js */
load("khcal.js");[7,8,9,10,11,12].forEach(function(g){load("curriculum"+g+".js")});
function curPts(g,l){var o={};(CUR[g].W||[]).forEach(function(w){(w.x||[]).forEach(function(s){if(s.t!=="L"||+s.n!==l)return;(s.s||[]).forEach(function(t){var m=/^\s*(\d+)\s*[.)]\s*(.+)$/.exec(t);if(m&&!o[m[1]])o[m[1]]=m[2].trim()})})});return o}
function top1(key){var p=key.split("|");return PTMAP.list(+p[0],+p[1]).filter(function(r){return r.d===1})}
Object.keys(PTMAP.T).forEach(function(key){
  var g=+key.split("|")[0],l=+key.split("|")[1],C=curPts(g,l),R=top1(key);
  eq(R.map(function(r){return r.k}),Object.keys(C),key+" numbered like the curriculum (and q.pt)");
  R.forEach(function(r){eq(r.n,C[r.k],key+"#"+r.k+" name matches curriculum")});
});
this.document={getElementById:function(){return null},addEventListener:function(){}};
this.localStorage={getItem:function(){return null},setItem:function(){}};this.location={hash:"",search:""};this.addEventListener=function(){};this.setInterval=function(){};
load("practice.js");load("practice11.js");load("practice10.js");load("practice9.js");load("practice8.js");load("practice7.js");
/* ចំណុចកម្រិតទី១ ដែលមិនទាន់មានទម្រង់ → ទាំងមេរៀន (បញ្ជីបិទ) */
var NOF=["7|1|1","7|1|2","7|1|3","7|1|4","7|1|7","7|1|8","7|2|3","7|3|1","7|3|3","7|4|2","7|5|7","7|6|1","7|9|1","7|9|2","7|11|3","7|13|1","7|13|2","7|14|1","7|14|2","7|14|3","7|14|5","7|14|6","7|14|8","7|14|9","7|15|1","7|15|3","7|15|4","7|15|5","7|17|1","7|18|1","7|20|1","7|20|2","7|20|5","7|21|2","9|5|1","10|41|1","10|42|3","10|51|5","10|61|3","10|61|4","10|62|2","10|62|5","10|71|1","10|82|1","10|92|3","10|93|3","8|4|2","8|6|6","8|7|1","8|7|3","8|12|3","8|12|4","8|14|2","8|17|2","8|17|3","8|18|1","8|18|2","8|19|1","12|11|1","12|23|3"];
Object.keys(PTMAP.T).forEach(function(key){
  var g=+key.split("|")[0],l=+key.split("|")[1],GL=PRACT.GR[g].G[l];
  top1(key).forEach(function(r){
    if(NOF.indexOf(key+"|"+r.k)>=0){ok(!PTMAP.set(g,l,+r.k),key+"#"+r.k+" has no forms yet → whole lesson");return}
    var set=PTMAP.set(g,l,+r.k),found=[1,5,2,6,3].some(function(v){for(var i=0;i<300;i++){var q=GL[v]();if(q.kd&&set[q.kd])return true}return false});
    ok(found,key+"#"+r.k+" has real exercises on the practice page");
  });
});
var pj=read("practice.js"),qz=read("quiz.js"),ph=read("practice.html");
ok(/if\(S\.ptOn\)draw\(\);else\{setProg\(S\.l,S\.v\);trophy\(\)\}/.test(pj),"a one-sub-topic set never awards the lesson trophy");
ok(ph.indexOf("ptmap.js?v=")>=0&&ph.indexOf("ptmap.js")<ph.indexOf("src=\"practice.js"),"practice.html loads the table first");
ok(/m:JSON\.stringify\(tags\)/.test(qz)&&/"tkeys",id\),kd\)/.test(qz),"new tests save lesson/sub-topic tags in the teacher-only key doc");
ok(read("test.html").indexOf("ptmap")<0,"student test page untouched");

/* ---------- ភ្ជាប់ក្នុងកម្មវិធី ---------- */
var html=read("index.html"),js=read("script.js"),rules=read("firestore.rules"),src=read("analysis.js");
ok(/<section id="p24" hidden>/.test(html)&&/analysis\.js\?v=\d+/.test(html),"page and script are in index.html");
eq((html.match(/data-go="p24"/g)||[]).length,5,"tab sits next to the monthly sheet on all 5 tab bars");
ok(/p==="p24"&&window\.renderAn/.test(js),"show() renders the page");
ok(/id="anG"><\/select><\/span>\s*<span class="an-f"><label for="anC">/.test(html),"class dropdown sits beside the grade dropdown");
ok(src.indexOf("មិនមានថ្នាក់ក្នុងកម្រិតនេះ")>=0&&/S\.g=gradeOf\(cls\);S\.cls=cls;/.test(src),"empty-grade placeholder · quick jump sets grade and class");
ok(/match \/exsc\/\{id\}/.test(rules),"rules cover exsc");
ok(/"exsc"/.test(js)&&/"exsc"/.test(read("storeadm.js")),"backup and storage panel include exsc");
ok(!/(setDoc|updateDoc|deleteDoc|addDoc|writeBatch)\s*\(/.test(src),"no direct writes");
eq((src.match(/F\.doc\(window\.db,"[a-z]+"[^)]*\)/g)||[]).map(function(x){return x.match(/"([a-z]+)"/)[1]}).sort(),["exams","exsc"],"documents touched: exams (read) and exsc");
ok(/ref=F\.doc\(window\.db,"exsc",id\)/.test(src)&&(src.match(/tx\.(set|update)\(ref,/g)||[]).length===2&&(src.match(/tx\.(set|update|delete)\(/g)||[]).length===2,"transaction writes only to exsc");
ok(!/fetch\(|XMLHttpRequest|https?:\/\//.test(src),"no external calls");

/* ---------- 🖨️ របាយការណ៍ A4 ---------- */
var realEsc=esc;
esc=function(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/'/g,"&#39;").replace(/"/g,"&quot;")};
var safeSrc=function(u){return/^data:image\/[a-z+]+;base64,[A-Za-z0-9+\/=]+$/.test(u)?u:""};
var base={school:"សាលាសាកល្បង",year:"២០២៦-២០២៧",logo:"",subject:"គណិតវិទ្យា",teacher:"គ្រូ <b>x</b>",cls:"9A",month:"ខែធ្នូ",foot:{teacher:"គ្រូ <b>x</b>",sig:"data:image/png;base64,AAAA",lunar:"",date:"ថ្ងៃទី ១"}};
function topicRow(i){return{lesson:"មេរៀន"+i,point:"ចំណុច"+i,right:1,total:4,rate:"25%",weakN:2}}
var topics=[];for(var i=0;i<13;i++)topics.push(topicRow(i));
var cr=A.classReportHtml(Object.assign({},base,{total:3,counts:[{label:"បន្ទាន់",n:1,pct:"33%"}],sources:["តេស្តទី១ «<i>»"],hasTests:true,topics:topics,paper:"",
  need:[{name:"<img src=x onerror=alert(1)>",score:"30%",status:"បន្ទាន់",weak:["<script>"]}],inc:["<u>ង</u>"]}));
var sr=A.studentReportHtml(Object.assign({},base,{name:"<img src=x>",id:"<1>",score:"30%",status:"បន្ទាន់",
  tests:[{kind:"តេស្តទី១",title:"<i>t</i>",right:1,total:4}],lessons:[{lesson:"<a>",right:1,total:4,rate:"25%",avg:"50%"}],
  weak:[{lesson:"<a>",point:"<p1>",right:1,total:4,state:"fail"}],paper:[{title:"<e>",items:[{rn:"II",lesson:"<l>",score:"1/10",state:"review"}]}]}));
[["class",cr],["student",sr]].forEach(function(x){var nm=x[0],h=x[1];
  ok(h.indexOf("ព្រះរាជាណាចក្រកម្ពុជា")>=0&&h.indexOf("ជាតិ សាសនា ព្រះមហាក្សត្រ")>=0&&h.indexOf("សាលាសាកល្បង")>=0&&h.indexOf("កម្មវិធីសាលារៀនជំនាន់ថ្មី")>=0&&h.indexOf("២០២៦-២០២៧")>=0,nm+" report: official header");
  ok(h.indexOf("បានឃើញ និងឯកភាព<br>ជ.គណៈគ្រប់គ្រងសាលារៀនជំនាន់ថ្មី")>=0&&h.indexOf("គ្រូបង្រៀនមុខវិជ្ជា")>=0&&h.indexOf("src='data:image/png;base64,AAAA'")>=0,nm+" report: both signature blocks and the signature image");
  ok(!/<(img src=x|script|i>|u>|a>|e>|l>|p1>|1>|b>x)/.test(h),nm+" report: user text is escaped");
  eq([(h.match(/<div/g)||[]).length,(h.match(/<table/g)||[]).length],[(h.match(/<\/div>/g)||[]).length,(h.match(/<\/table>/g)||[]).length],nm+" report: balanced tags");
  eq((h.match(/<div class='pg anr/g)||[]).length,nm==="class"?2:1,nm+" report: pages (class = overview + student list)");
});
eq((cr.match(/>ចំណុច\d+</g)||[]).length,10,"class report lists the 10 weakest topics");
ok(cr.indexOf("13")>=0,"…and says how many there are");
ok(A.studentReportHtml(Object.assign({},base,{name:"ក",id:"",score:"—",status:"x",tests:[],lessons:[],weak:[],paper:[],foot:{teacher:"ក",sig:"x' onerror='1",lunar:"",date:""}})).indexOf("onerror")<0,"unsafe signature source is dropped");
esc=realEsc;
ok(/id="anPr"/.test(html)&&/\$\("anPr"\)\.onclick=printClass/.test(src),"class report button is wired");
ok(src.indexOf("DLG.close();   /*")<src.indexOf("  printDoc(h);\n}")&&src.indexOf("DLG.close();   /*")>0,"student dialog closes before printing");
var css=read("style.css"),anr=css.slice(css.indexOf("p24 របាយការណ៍ផ្លូវការ"));
ok(anr.replace(/\/\*[\s\S]*?\*\//g,"").replace(/^[^\n]*\*\//,"").indexOf("break-word")<0,"report CSS never uses break-word");
ok(/Khmer OS Battambang/.test(anr)&&/Khmer OS Muol Light/.test(anr),"report fonts are explicit");
print("analysis "+n+" bad "+bad);
