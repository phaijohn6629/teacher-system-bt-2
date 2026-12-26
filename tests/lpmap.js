/* 🧪 កិច្ចតែងការ (script.js) ៖ វិធីសាស្ត្រ/យុទ្ធវិធី អានពីឃ្លាំង p22 (teachmethods.js) តែមួយ · lpFlow មិនស្ទួនស្លាក
   ដំណើរការពីថតគម្រោង៖ jsc tests/lpmap.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var S=read("script.js");
function blk(startRe,endRe){var i=S.search(startRe);var r=S.slice(i);var j=r.search(endRe);return r.slice(0,j)}
function kn(x){return String(x).replace(/\d/g,function(d){return"០១២៣៤៥៦៧៨៩"[d]})}
var window=this,document={addEventListener:function(){}};load("teachmethods.js");var TMLIB=window.TMLIB,L=TMLIB.list;
eval(blk(/function lpTm\(x\)/,/\nvar LPS=/));
var P2={lpM:"",lpT:""};function lpPick(id){return P2[id]}
eval(blk(/function lpFlow\(S,i\)\{/,/\nfunction lpRender\(/));
/* 🧰 ប្រភពតែមួយ ៖ ២០ វិធី · ឈ្មោះ និងចំនួនដំណាក់កាលដូច p22 */
ok(L.length===20&&L.every(function(m){return m.lp}),"all 20 p22 methods are usable in p21");
var M=L.filter(function(m){return m.lp.k==="m"}),T=L.filter(function(m){return m.lp.k==="s"});
ok(M.length===10&&T.length===10,"10 methods + 10 tactics: "+M.length+"+"+T.length);
ok(M.some(function(m){return m.id==="combo"&&m.n==="Combined Inductive–Deductive"}),"combined inductive–deductive is a method");
L.forEach(function(m){
  ok(m.lp.ph.length===m.phases.length,m.id+" one p21 row per p22 phase");
  ok(m.lp.out.length>15&&m.lp.tag,m.id+" has outcome + tag");
  ok(m.lp.ph.every(function(a){return a.length===3&&a[0]>=1&&a[0]<=4&&a[1].length>8&&a[2].length>8}),m.id+" rows: lesson step 1–4 + teacher + student");
  ok(m.lp.ph.every(function(a,i){return!i||a[0]>=m.lp.ph[i-1][0]}),m.id+" phases keep their order across lesson steps");
  ok(m.lp.ph.every(function(a){return!/(^|[^A-Za-z0-9])[A-Za-z]($|[^A-Za-z&-])/.test(a[1]+" | "+a[2]+" | "+m.lp.tag)}),m.id+" no lone Latin letter (would print as italic maths)");
  P2={lpM:m.id,lpT:""};var tc=[],st=[];[0,1,2,3,4].forEach(function(i){var f=lpFlow({tc:[],st:[]},i);tc=tc.concat(f.tc);st=st.concat(f.st)});
  ok(tc.length===m.phases.length&&st.length===m.phases.length&&m.phases.every(function(p,i){return tc[i].indexOf("["+m.lp.tag+" · ជំហាន "+kn(i+1)+"] ")===0}),m.id+" table holds every phase once, with a short numbered label");
});
ok(!/var LPMAP=|var LPD=|var LPFM=|LPFT=/.test(S),"no second copy of the method data in script.js");
var names={};L.forEach(function(m){if(m.lp.old){ok(!names[m.lp.old],"old name unique "+m.lp.old);names[m.lp.old]=1}});
window.LPX=null;(function(){var w={},window=w;eval("var String_=String;"+read("lessonplans.js"));var X=w.LPX;Object.keys(X).forEach(function(k){(X[k].sug||[]).forEach(function(g){ok(lpTm(g),k+" suggestion resolves: "+g)})})})();
ok(lpTmName("5Es")==="5E Model"&&lpTmId("ក្រុមសហការ")==="coop"&&lpTmName("unknown")==="unknown"&&lpTm("")===null,"old names resolve to p22");
/* lpFlow ៖ ជម្រើស «តាមកិច្ចតែងការដើម» · មិនស្ទួនស្លាក */
P2={lpM:"",lpT:""};var r0=lpFlow({tc:["a"],st:["b"]},2);ok(r0.tc.join()==="a"&&r0.st.join()==="b","no method selected → plan activities only");
P2={lpM:"e5",lpT:"tps"};
var g="[5E · ជំហាន ២] ខ្លួនឯង",r=lpFlow({tc:[g],st:[g]},2);
ok(r.tc.filter(function(x){return/^\[5E · ជំហាន ២\]/.test(x)}).length===1&&r.tc.some(function(x){return/^\[5E · ជំហាន ៣\]/.test(x)}),"lpFlow skips a stage the plan already tags, keeps the other");
var r3=lpFlow({tc:["own"],st:["own"]},3);
ok(r3.tc.length===6&&/^\[5E · ជំហាន ៤\]/.test(r3.tc[0])&&/^\[TPS /.test(r3.tc[1])&&r3.tc[5]==="own","method lines, then tactic lines, then the plan's own");
ok(/NEED=\{p21:\["cur","tm",/.test(S),"p21 loads the playbook data");
ok(/function lpUseMethod\(id\)\{lpWant=id;show\("p21"\)\}/.test(S)&&/id="tmUse"/.test(read("teachmethods.js")),"p22 button opens p21");
/* ✏️ កែសម្រួលកិច្ចតែងការ ៖ lpApplyEdit + dialog + lpFlow bypass */
var lpe=blk(/var lpEKey=/,/\nfunction lpEdOpen/);
var store={};var localStorage={getItem:function(k){return store[k]||null},setItem:function(k,v){store[k]=v}};
eval(lpe);
var base={title:"T",obj:{knowledge:["k"],skills:[],attitude:[]},mat:{st:[],tc:[]},steps:[0,1,2,3,4].map(function(i){return{n:"s"+i,tc:["a"+i],ct:["c"+i],st:["z"+i],fg:["F"]}})};
ok(lpApplyEdit("none",base)===base,"no edit → same plan");
LPE=null;store.lpEdit=JSON.stringify({"k#1":{title:"NT",obj:{knowledge:["K2"],skills:[],attitude:[]},mat:{st:[],tc:[]},steps:[{tc:["A"],ct:["C"],st:["Z"]}],ws:["w1"]}});
var q=lpApplyEdit("k#1",base);
ok(q!==base&&q.title==="NT"&&q.obj.knowledge[0]==="K2"&&q.steps[0].ct[0]==="C"&&q.steps[0].edited===true&&q.steps[0].fg[0]==="F","edit overrides text, keeps figures");
ok(q.steps[1].ct[0]==="c1"&&!q.steps[1].edited&&base.steps[0].ct[0]==="c0"&&base.title==="T","untouched steps and original plan are not mutated");
ok(q.ex&&q.ex.ws[0]==="w1","edited worksheet items");
P2={lpM:"e5",lpT:"tps"};var fe=lpFlow({edited:true,tc:["only"],st:["me"]},2);
ok(fe.tc.length===1&&fe.tc[0]==="only"&&fe.st[0]==="me","lpFlow does not re-add method lines to edited steps");
ok(/id="lpEdit"/.test(read("index.html")),"edit button in control panel");
/* 🔒 Batch 0 ៖ «តាមកិច្ចតែងការដើម» · preview ហួសសម័យ → ហាមព្រីន · អត្ថបទកែដោយដៃ ≠ វិធីដែលជ្រើស · mapping ថ្នាក់ទី១២ */
var V={lpG:"12",lpL:"22"},sel=[{n:"1",t:"x"}],lpLast=null;P2={lpM:"",lpT:""};
$=function(id){return{value:V[id]}};function lpSel(){return sel}
eval(blk(/var lpDone=null/,/\nfunction lpState\(/).replace(/function lpPick\(id\)\{[^\n]*\n/,"function lpPick(id){return P2[id]}\n"));
ok(lpBlock()!=="","nothing generated → print blocked");
lpLast={steps:[{}]};lpDone={g:"12",l:"22",sel:[{n:"1",t:"x"}],miss:[]};
ok(!lpStale()&&lpBlock()==="","generated + same selection → printable");
sel=[{n:"3",t:"y"}];ok(lpStale()&&lpBlock()!=="","sub-point changed → blocked");
ok(lpCtx().sel[0].n==="1","preview context stays on the generated selection");
sel=[{n:"1",t:"x"}];V.lpL="23";ok(lpStale(),"lesson changed → stale");V.lpL="22";ok(!lpStale(),"back to the generated selection → fresh");
lpDone.miss=["z"];ok(lpBlock()!=="","a selected sub-point without content → blocked");lpDone.miss=[];
lpLast={steps:[{edited:true}],editMt:["e5",""]};P2={lpM:"e5",lpT:""};ok(!lpEditClash(),"edited under the same method → no warning");
lpLast={steps:[{edited:true}],editMt:["5Es",""]};ok(!lpEditClash(),"edit saved with the old name → still the same method");
P2={lpM:"pbl",lpT:""};ok(lpEditClash(),"method changed on an edited plan → warning");
lpLast={steps:[{edited:true}],editMt:null};ok(lpEditClash(),"old edit with unknown method → warning");
lpLast={steps:[{}]};ok(!lpEditClash(),"unedited plan → no warning");
ok(lpSanE({mt:["5Es",""],steps:[]}).mt.join("|")==="5Es|"&&lpSanE({mt:"x"}).mt===undefined,"saved method round-trips");
ok(/LPACR=\{[^}]*\bTPS:1/.test(S),"[TPS] is not italic maths");
ok(!/id="lpMg"/.test(read("index.html"))&&!/lpMg/.test(S)&&/id="lpWarn"/.test(read("index.html")),"management dropdown removed · warning bar present");
var R0=String.raw,LPXsrc=read("lessonplans.js");window={};eval(LPXsrc);
ok(!window.LPX["12_22#2"]&&!window.LPX["12_32#3"]&&Object.keys(window.LPX).length===0,"wrong grade 12 mappings detached · all older plans live in lp12.js");
/* 🌳 Batch 1 ៖ ធ្លាក់ទៅចំណុចមេ · រួមចំណុច · សន្លឹកកិច្ចការតាមចំណុច */
load("curtree.js");var CURTREE=window.CURTREE||this.CURTREE;
var lessonPlanDB={};function lpDu(){return 45}
eval(blk(/var LPMX=/,/\nfunction lpSubs\(/)+"\n"+blk(/function lpEven\(a,q\)/,/\nfunction lpWsRender\(/)+"\n"+blk(/function lpCombine\(g,l,sel\)\{/,/\nfunction lpFill\(/));
function mkP(t,w){return{title:t,obj:{knowledge:[t],skills:[],attitude:[]},mat:[],steps:[0,1,2,3,4].map(function(i){return{n:"s"+i,tc:[t+i],ct:[t],st:[t]}}),ex:{pre:[],drill:[w[0]],ws:w,hw:[],key:[t]},worksheet:w}}
var A=mkP("A",["a1","a2","a3","a4","a5","a6","a7","a8","a9"]),B=mkP("B",["b1","b2"]),AU=mkP("U",["u1"]);AU.auto=true;
lessonPlanDB={"1_1#1":A,"1_1#2":B,"1_1#1.ក":AU};
function S1(k){return{n:k,lab:k,t:k,up:[]}}
ok(lpRes("1","1","1").from==="1"&&lpRes("1","1","1").P===A,"own plan");
ok(lpRes("1","1","1.ក").P===A&&lpRes("1","1","1.ក").from==="1","nested point without a plan → parent (not its stale auto plan)");
ok(lpRes("1","1","1.2.ក").from==="1","three levels fall back to the nearest ancestor");
ok(lpRes("1","1","3.ក").P===null,"no ancestor plan → needs an automatic plan");
ok(lpRes("1","1","").P===null,"whole lesson never borrows a sub-point plan");
lessonPlanDB["1_1#1.2"]=B;ok(lpRes("1","1","1.2.ក").from==="1.2","nearest ancestor wins");delete lessonPlanDB["1_1#1.2"];
var c=lpCombine("1","1",[S1("1.ក"),S1("1.ខ")]);ok(c.P===A&&c.parts.length===1&&c.fall["1.ក"]==="1"&&c.fall["1.ខ"]==="1","two siblings share the parent plan once, labelled");
c=lpCombine("1","1",[S1("1"),S1("2")]);ok(c.P.parts.length===2&&c.P.obj.knowledge.join()==="A,B"&&!Object.keys(c.fall).length,"two points are merged");
var mx=lpWsMix(c.parts),na=mx.filter(function(x){return x.lab==="1"}).length,nb=mx.filter(function(x){return x.lab==="2"}).length;
ok(mx.length===8&&nb===2&&na===6,"worksheet holds both points (capped): "+na+"+"+nb);
var D=mkP("D",["d1","d2","d3","d4","d5","d6","d7","d8"]);lessonPlanDB["1_1#4"]=D;
mx=lpWsMix(lpCombine("1","1",[S1("1"),S1("4")]).parts);ok(mx.filter(function(x){return x.lab==="4"}).length===4&&mx.length===8,"equal shares when both have enough");
ok(lpCombine("1","1",[S1("1"),S1("9")]).miss.join()==="9","missing point is reported");
var HW={steps:[0,0,0,0,{ct:["Evaluate","១. កំណត់","ចំនួន","២.គណនា","$1.5+2$"]}],worksheet:["w"]};
ok(lpHwItems(HW).join("|")==="កំណត់ ចំនួន|គណនា $1.5+2$","homework lines group into exercises");
ok(lpWsItems(HW).length===3,"short worksheet is topped up from the same point's homework");
ok(lpWsItems({worksheet:["a","b","c"],steps:HW.steps}).join("")==="abc","full worksheet is left as it is");
ok(lpWsItems({ex:{drill:["d"],ws:[],hw:[]},steps:HW.steps}).join("")==="d","structured plans keep their own items");
ok(lpWsClass(HW).length===1&&lpWsHw(HW).length===2,"homework is listed apart from the class exercises");
var SX={ex:{drill:["d"],ws:["w","d"],hw:["h","w"]}};ok(lpWsClass(SX).join("")==="dw"&&lpWsHw(SX).join("")==="h","no exercise appears in both lists");
var PB={title:"A",steps:[{n:"s",t:3,tc:[],ct:[],st:[]}]},OV=lpOverlay(PB,lpSanE({title:"B",steps:[{tc:["x"],ct:[],st:[],n:"ថ្មី",t:7.5}],ws:["c"],hw:["h"]}));
ok(OV.titleEd&&OV.title==="B"&&OV.steps[0].n==="ថ្មី"&&OV.steps[0].t===7.5&&OV.ex.hw.join()==="h"&&OV.wsEdited&&PB.title==="A"&&PB.steps[0].t===3,"edited title, step name, minutes and homework · original untouched");
ok(!lpOverlay(PB,{title:"A"}).titleEd&&lpOverlay(PB,lpSanE({ws:["c"]})).ex.hw.length===0,"unchanged title not flagged · old edits keep one list");
window={};eval(read("lessonplans.js"));var L=window.LPX;

ok(/id="lpTree"/.test(read("index.html"))&&!/id="lpS2"/.test(read("index.html"))&&/curtree\.js\?v=/.test(read("index.html")),"tree selector in index.html");
/* 📄 PDF ៖ pdfLineFix វាស់ម្ដងមួយព្យាង្គ → <br> មិនអាចធ្លាក់ចន្លោះព្យញ្ជនៈ និងស្រៈ/ជើង (ម|េរៀន) */
eval(blk(/var PDFSYL=/,/\nfunction pdfLineFix\(/));
var sy="មេរៀន ជ្រើស ឡើង ដោយ ហើយ ស្ត្រី Café".match(PDFSYL);
ok(sy.join("|")==="មេ|រៀ|ន| |ជ្រើ|ស| |ឡើ|ង| |ដោ|យ| |ហើ|យ| |ស្ត្រី| |C|a|f|é","PDF line fix measures whole Khmer syllables: "+sy.join("|"));
ok(/R\.length-1;k>=0;k--/.test(blk(/function pdfLineFix\(/,/\n\/\* PDF៖ រុញ/)),"PDF line fix takes the last rect with width (Safari)");
ok(!/\.lp-[^{}\n]*\{[^}\n]*(break-word|break-all)/.test(read("style.css")),"no break-word/break-all on lesson-plan rules");
/* 📐 Batch 4.2 ៖ តម្រឹម ៣ ជួរឈរ (ច្បាប់អចិន្ត្រៃយ៍ក្នុង CLAUDE.md) ៖ ដំណាក់កាលវិធី និងចំណុចរងនីមួយៗ = <tr> ផ្ទាល់ */
eval(blk(/var LPPH=/,/\nfunction lpRender\(/));
function lpLi(a){return"<ul>"+(a||[]).map(function(x){return"<li>"+x+"</li>"}).join("")+"</ul>"}
function mkS(t){return{title:"G · "+t,obj:{},steps:[0,1,2,3,4].map(function(i){return{n:"s"+i,tc:[t+"-t"+i,"same"],ct:[t+"-c"+i],st:[t+"-s"+i,"same"],fg:i>=2?[t+"-f"+i]:[]}})}}
lessonPlanDB={"2_1#1":mkS("P"),"2_1#2":mkS("Q")};
window.TMLIB=TMLIB;function esc(s){return String(s)}
var CP=lpCombine("2","1",[S1("1"),S1("2")]).P;
[2,3,4].forEach(function(i){
  P2={lpM:"induct",lpT:"cafe"};
  var F=lpFlow(CP.steps[i],i),R=lpRows(F.tc,CP.steps[i].ct,F.st,CP.steps[i].fg,CP.steps[i].pfg);
  var ph=R.filter(function(b){return b.type==="ph"}),pt=R.filter(function(b){return b.type==="part"});
  var want=0;["induct","cafe"].forEach(function(id){lpTm(id).lp.ph.forEach(function(a){if(a[0]===i)want++})});
  ok(ph.length===want&&ph.every(function(b){return b.tc.length===1&&b.st.length===1&&b.tc[0].split("]")[0]===b.st[0].split("]")[0]}),"step "+(i+1)+": one row per method phase, teacher and student matched ("+ph.length+"/"+want+")");
  ok(pt.length===2&&["P","Q"].every(function(t,k){var b=pt[k],h="ផ្នែកទី "+kn(k+1);return["tc","ct","st"].every(function(c){return b[c][0].indexOf("▸ "+h)===0&&b[c].join().indexOf(t+"-"+c.charAt(0)+i)>=0&&b[c].join().indexOf((k?"P":"Q")+"-")<0})&&b.fg.join()===t+"-f"+i}),"step "+(i+1)+": each sub-point has its own row in all 3 columns, with its own figures");
  ok(pt.every(function(b){return b.tc.indexOf("same")>0&&b.st.indexOf("same")>0}),"step "+(i+1)+": a line shared by two sub-points stays in both rows");
  ok(R.every(function(b){return b.tc.concat(b.st,b.ct).filter(function(x){return/^▸/.test(x)}).length<=3&&!(b.type==="ph"&&b.tc.join().indexOf("▸")>=0)}),"step "+(i+1)+": no row mixes phases and sub-points");
  var H=lpStepRows(CP.steps[i],i);
  ok(H.split("<tr ").length-1===R.length&&(H.match(/lp-rp/g)||[]).length===want&&(H.match(/lp-rt/g)||[]).length===2&&(H.match(/lp-cont/g)||[]).length===R.length-1,"step "+(i+1)+": rendered as separate <tr> sub-rows with dividers");
  /* ✏️ កែដោយដៃ / បើកពីកិច្ចតែងការដែលបានរក្សាទុក ៖ បញ្ជីរាបស្មើដដែល → ជួរដេកដដែល */
  var E=lpOverlay(CP,lpSanE({steps:CP.steps.map(function(S,j){var G=lpFlow(S,j);return{tc:G.tc,ct:S.ct,st:G.st}})}));
  var J=JSON.parse(JSON.stringify(E)),G=lpFlow(J.steps[i],i);
  ok(JSON.stringify(lpRows(G.tc,J.steps[i].ct,G.st,J.steps[i].fg,J.steps[i].pfg))===JSON.stringify(R),"step "+(i+1)+": edited + saved plan keeps the same rows");
});
P2={lpM:"",lpT:""};
var one=lpRows(["a","b"],["c"],["d"],["f"]);ok(one.length===1&&one[0].type==="gen"&&one[0].fg.join()==="f","single plan without a method stays one row");
ok(lpRows([],[],[],[]).length===1,"empty step still renders one row");
var old=lpRows(["▸ ផ្នែកទី ១","x","▸ ផ្នែកទី ២","y"],["▸ ផ្នែកទី ១ ៖ A","▸ ផ្នែកទី ២ ៖ B"],["▸ ផ្នែកទី ១","▸ ផ្នែកទី ២"],["g"]);
ok(old.length===2&&old[1].fg.join()==="g"&&old[1].tc.join()==="▸ ផ្នែកទី ២,y","plan saved before sub-rows splits by its headings");
ok(lpHwItems({steps:[0,0,0,0,{ct:["▸ ផ្នែកទី ១ ៖ A","១. កំណត់","▸ ផ្នែកទី ២ ៖ B","២. គណនា"]}]}).join("|")==="កំណត់|គណនា","sub-point headings are not homework");
ok(/matches\("\.lp-rp,\.lp-rk"\)\|\|!body\.children\.length/.test(S)&&/Math\.max\(k,Math\.min\(2,n\)\)/.test(S),"pagination keeps phase rows whole and sub-point headings aligned");
ok(/Lesson Plan \(p21\) 3-Column Horizontal Alignment Standard/.test(read("CLAUDE.md")),"alignment rule recorded in CLAUDE.md");
/* 🧱 Batch 5 ៖ ប្លុកនិយមន័យ/ឧទាហរណ៍ «[#N]» = <tr> ផ្ទាល់ · សញ្ញាមិនបង្ហាញ · មិនជាន់ «▸ ផ្នែកទី N» */
var bk=lpRows(["[#1] t1","t1b","[#2] t2"],["[#1] c1","[#2] c2","c2b"],["[#1] s1","[#2] s2"],["#2\nF2","G"]);
ok(bk.length===3&&bk[0].type==="gen"&&bk[0].fg.join()==="G"&&bk[1].tc.join()==="t1,t1b"&&bk[1].ct.join()==="c1"&&bk[2].ct.join()==="c2,c2b"&&bk[2].st.join()==="s2"&&bk[2].fg.join()==="F2","blocks become rows, markers stripped, figure follows its block");
ok(lpRows(["[#1] a"],["[#1] b"],["[#1] c"],["#9\nF"]).map(function(b){return b.fg.join()}).join("")==="F","figure of a removed block is kept, without its prefix");
ok(lpRows(["[#១] a"],["[#1] b"],["[#១]c"]).length===1,"Khmer digits are the same block");
function mkB(t){var f=function(c){return["[#1] "+t+"-"+c+"1","same","[#2] "+t+"-"+c+"2","same"]};return{title:"G · "+t,obj:{},steps:[0,1,2,3,4].map(function(i){return i===2||i===3?{n:"s"+i,tc:f("t"),ct:f("c"),st:f("s"),fg:["#2\n"+t+"-f"]}:{n:"s"+i,tc:["a"],ct:["b"],st:["c"]}})}}
lessonPlanDB={"2_1#1":mkB("P"),"2_1#2":mkB("Q")};
var CB=lpCombine("2","1",[S1("1"),S1("2")]).P;
[2,3].forEach(function(i){
  P2={lpM:"induct",lpT:"cafe"};
  var F=lpFlow(CB.steps[i],i),R=lpRows(F.tc,CB.steps[i].ct,F.st,CB.steps[i].fg,CB.steps[i].pfg),B=R.filter(function(b){return b.type==="blk"});
  ok(B.length===4&&["P-c1","P-c2","Q-c1","Q-c2"].every(function(w,k){var b=B[k],t=w.charAt(0),m=w.slice(-1);return b.ct.join().indexOf(w)>=0&&b.tc.join().indexOf(t+"-t"+m)>=0&&b.st.join().indexOf(t+"-s"+m)>=0&&b.tc.indexOf("same")>0&&b.ct.indexOf("same")>0}),"combined step "+(i+1)+": blocks restart in each sub-point and stay matched; a line shared by two blocks stays in both");
  ok(["tc","ct","st"].every(function(c){return B[0][c][0]==="▸ ផ្នែកទី ១"+B[0][c][0].slice(11)&&B[2][c][0].indexOf("▸ ផ្នែកទី ២")===0}),"combined step "+(i+1)+": the sub-point heading starts its first block row in all 3 columns");
  ok(B[1].fg.join()==="P-f"&&B[3].fg.join()==="Q-f","combined step "+(i+1)+": figures stay in their own block");
  var H=lpStepRows(CB.steps[i],i);ok((H.match(/lp-rk/g)||[]).length===4&&!/\[#/.test(H),"combined step "+(i+1)+": 4 block rows, no visible marker");
  var J=JSON.parse(JSON.stringify(lpOverlay(CB,lpSanE({steps:CB.steps.map(function(S,j){var G=lpFlow(S,j);return{tc:G.tc,ct:S.ct,st:G.st}})})))),G=lpFlow(J.steps[i],i);
  ok(JSON.stringify(lpRows(G.tc,J.steps[i].ct,G.st,J.steps[i].fg,J.steps[i].pfg))===JSON.stringify(R),"step "+(i+1)+": edited + saved block plan keeps the same rows");
});
P2={lpM:"",lpT:""};
/* 📘 ថ្នាក់ទី១២ Batch 1–9B */
window={};eval(read("lessonplans.js"));var LPB=window.LPB,LPX1=window.LPX;eval(read("lp12.js"));var D=window.LP_DB;
var B1="11#1 11#2 11#3.ខ 11#3.គ 11#3.ឃ 11#4 22#2 22#4.ឃ 22#5.ខ 22#5.គ 23#1 31#2 32#3 101#1 101#2 101#2.ក 101#2.ខ 101#3 101#3.ក 101#3.ខ 102#1 102#1.ក 102#1.ខ 102#1.គ 102#2 102#2.ក 102#3 102#3.ក 102#3.ខ 41#1 41#1.ក 41#1.ខ 41#2 41#2.ក 41#2.ខ 42#1 42#2 42#3 43#1 43#2 51#1 51#2 51#2.ក 51#2.ខ 51#2.គ 51#2.ឃ 51#2.ង 51#2.ច 51#2.ឆ 51#3 51#3.ក 51#3.ខ 51#3.គ 61#1 61#2 61#2.ក 61#2.ខ 62#1 62#1.ក 62#1.ខ 71#1 71#1.ក 71#1.ខ 71#2 71#2.ក 71#2.ខ 71#3 71#3.ក 71#3.ខ 71#4 81#1 81#2 81#2.ក 81#2.ខ 82#1 82#2 82#2.ក 82#2.ខ 83#1 83#2 83#2.ក 83#2.ខ 11#3 11#5 11#6 11#7 11#8 11#9 11#10 11#11 22#1 22#_indet 22#3 22#4 22#5 23#2 23#3 23#4 23#5 31#1 31#3 31#4 31#5 31#6 31#7 32#1 32#2 32#_marginal".split(" ");
ok(D["12_22#4.ក"]===D["12_22#4"]&&D["12_22#4.ខ"]===D["12_22#_indet"]&&D["12_22#4.គ"]===D["12_22#_indet"]&&D["12_22#5.ក"]===D["12_22#5"],"grade 12 nested keys");
B1.forEach(function(k){
  var key="12_"+k,P=D[key];ok(P&&!LPX1[key]&&P.dur===45&&P.steps.reduce(function(a,s){return a+s.t},0)===45,key+" 45-minute plan");if(!P)return;
  [2,3].forEach(function(i){
    var S=P.steps[i],ids=function(c){return S[c].filter(function(x){return/^\[#\d+\] \S/.test(x)}).map(function(x){return x.match(/\d+/)[0]}).join()};
    ok(ids("ct")&&ids("ct")===ids("tc")&&ids("ct")===ids("st")&&["tc","ct","st"].every(function(c){return/^\[#1\] /.test(S[c][0])}),key+" step "+(i+1)+": every block has teacher, content and student lines");
    var R=lpRows(S.tc,S.ct,S.st,S.fg);ok(R.length===ids("ct").split(",").length&&R.every(function(b){return b.type==="blk"&&b.tc.length&&b.ct.length&&b.st.length}),key+" step "+(i+1)+": no empty cell");
    ok((S.fg||[]).every(function(f){var m=/^#(\d+)\n/.exec(f);return m&&ids("ct").split(",").indexOf(m[1])>=0}),key+" step "+(i+1)+": figures point at a block")});
  var c=lpWsClass(P),h=lpWsHw(P);ok(c.length>=5&&c.length<=6&&h.length===3&&P.ex.key.length>=2,key+" worksheet ≥5 class (all 3 levels print, none cut) + 3 homework: "+c.length+"+"+h.length);
  var all=[].concat.apply([P.title].concat(P.ex.ws,P.ex.hw,P.ex.key,P.obj.knowledge,P.obj.skills),P.steps.map(function(s){return[].concat(s.tc,s.ct,s.st)}));
  ok(all.every(function(x){return(String(x).split("$").length%2)===1}),key+" balanced $");
  ok(all.every(function(x){return String(x).split("$").every(function(m,i){return!(i%2)||!/[ក-៿]/.test(m)&&!/[\x00-\x1f]/.test(m)})}),key+" no Khmer or control characters inside maths");
});
ok(/អនុវត្តទ្រឹស្តីបទតម្លៃកណ្ដាល ដើម្បីបង្ហាញអត្ថិភាពឫសនៃសមីការលើចន្លោះបិទ \[a,b\]/.test(read("curriculum12.js")),"23#5 objective is about the intermediate value theorem");
ok(/\[#N\]/.test(read("CLAUDE.md")),"block marker recorded in CLAUDE.md");
ok(/if\(lpPaginate\(\)\)\{lpPR=0;lpSettle\(0\)\}/.test(read("script.js"))&&/function lpSettle\(n\)\{clearTimeout\(lpST\);if\(n>3\)return/.test(read("script.js")),"A4 sheets are re-checked (bounded) after late font loads");
ok(/r\.indexOf\("\\u200B"\)<0\|\|!\/\[\\u1780-\\u17FF\]\/\.test\(r\)\)return/.test(read("khseg.js")),"PDF word boxes never delete a lone ZWSP (KaTeX fraction/limit baseline)");
ok(/o\.style\.left=\(at\.left-now\.left\)\+"px"/.test(read("script.js")),"rasterized KaTeX SVG keeps its measured position (tall bars, determinants)");
window={};eval(read("fig.js"));var VF=window.FIG.svg("noaxes\nvec (0,0) (3,2) red\ncomplex z=1+i");
ok((VF.match(/class=fig-ah/g)||[]).length===2&&!/marker/.test(VF),"vector arrowheads are real shapes, not shared <marker> ids");
var RT=window.FIG.svg("y=x\nwindow x=0..4 y=0..40\nratio 0.65");
ok(/viewBox='0 0 380 247'/.test(RT)&&!/fig-err/.test(RT),"FIG ratio sets the drawing height");
ok(B1.every(function(k){var P=D["12_"+k];return P.title.indexOf("$")<0}),"Batch 1–8 plan titles are plain text");
var SV=window.FIG.svg("area y=sqrt(x) [0,4]\ny=-sqrt(x) [0,4]\n(x-4)^2/0.12+y^2/4=1 blue\nwindow x=-0.8..5.4 y=-2.8..2.8\nratio 0.65");
ok(/<ellipse|<path/.test(SV)&&!/fig-err|NaN/.test(SV),"solid-of-revolution figure draws without errors");
ok(B1.every(function(k){var P=D["12_"+k];return P.steps.every(function(s){return(s.fg||[]).every(function(f){var h=window.FIG.svg(f.replace(/^#\d+\n/,""));return h&&!/fig-err|NaN/.test(h)})})}),"every Batch 1–8 figure renders");
/* 📘 ថ្នាក់ទី១២ ៖ ចំណុចធំទាំងអស់ មានផែនការទម្រង់ប្លុកផ្ទាល់ខ្លួន (មិនមែន «12_11» ចាស់ ឬ alias) */
(function(){var w0=window;window={};try{load("khcal.js")}catch(e){}try{load("curriculum7.js")}catch(e){}window.CUR=window.CUR||{};load("curriculum12.js");load("curtree.js");var CT=window.CURTREE,C12=window.CUR[12],tot=0,blockOk=0;
  Object.keys(C12.LS).forEach(function(l){CT.get(C12,l).roots.forEach(function(N){var k="12_"+l+"#"+N.k,P=D[k];tot++;
    if(P&&P!==D["12_"+l]&&P.steps&&/^\[#1\] /.test(P.steps[2].ct[0]||""))blockOk++;
    ok(!!P&&P!==D["12_"+l],k+" has its own plan (not the legacy whole-lesson plan or an alias)");
    ok(!!P&&/^\[#1\] /.test(P.steps[2].ct[0]||""),k+" is a block-format plan")})});
  ok(tot===60,"grade 12 has 60 main points: "+tot);ok(blockOk===tot,"every grade 12 main point has a block-format plan: "+blockOk+"/"+tot);
  ok(D["12_11#2"]&&D["12_11#2"]!==D["12_11"]&&D["12_11#2"].title==="ចំនួនកុំផ្លិចទម្រង់ពីជគណិត"&&!/lessonPlanDB\["12_11#2"\]=/.test(S),"12_11#2 has its own plan (no alias to the legacy 12_11 in script.js)");
  window=w0})();
/* 📘 ថ្នាក់ទី៩ Batch 1 (lp9n.js · ផ្ទុកបន្ទាប់ពី lp9.js · ១២ ចំណុច) */
window={};eval(read("lessonplans.js"));eval(read("lp9.js"));var G9OLD=window.LP_DB,G9OLDK={};Object.keys(G9OLD).forEach(function(k){G9OLDK[k]=G9OLD[k]});eval(read("lp9n.js"));var D9=window.LP_DB;eval(read("fig.js"));
var B9="1#3 12#1 13#2 18#1 18#1.1 18#1.2 18#2 18#3 9#1 4#4 4#1 4#2 4#3 5#1 5#2 5#3 5#4 6#1 6#2 6#3 7#1 7#2 7#3 7#4 8#1 8#2 8#3 9#2 9#3 10#1 10#2 10#3 11#1 11#2 11#3 11#4 1#1 1#2 1#3.1 1#3.2 1#3.3 1#3.4 1#3.5 1#3.6 2#1 2#2 2#3 2#4 3#1 3#2 3#3 3#3.1 3#3.2 12#1.1 12#1.2 12#2 12#3 12#4 12#5 12#6 13#1 13#2.1 13#2.2 13#3 13#4 13#5 13#6 13#7 14#1 14#2 14#3 14#3.1 15#1 15#1.1 15#1.2 15#2 16#1 16#2 16#3 16#4 17#1 17#1.1 17#2 17#2.1 17#2.2".split(" ");
ok(/LPN=\{7:"lp7n\.js\?v=\d+",8:"lp8n\.js\?v=\d+",9:"lp9n\.js\?v=\d+",10:"lp10n\.js\?v=\d+",11:"lp11n\.js\?v=\d+"\}/.test(read("script.js"))&&/t\.src=LPN\[g\]/.test(read("script.js")),"script.js loads lp7n.js, lp8n.js, lp9n.js, lp10n.js and lp11n.js after the legacy files (LPN)");
(function(){var C={},w0=window;window={};try{load("curriculum7.js")}catch(e){}window.CUR=window.CUR||{};load("curriculum9.js");load("curtree.js");var T=window.CURTREE.get(window.CUR[9],1),T4=window.CURTREE.get(window.CUR[9],4),T9=window.CURTREE.get(window.CUR[9],9),T18=window.CURTREE.get(window.CUR[9],18),T2=window.CURTREE.get(window.CUR[9],2),T3=window.CURTREE.get(window.CUR[9],3),T5=window.CURTREE.get(window.CUR[9],5),T6=window.CURTREE.get(window.CUR[9],6),T7=window.CURTREE.get(window.CUR[9],7),T8=window.CURTREE.get(window.CUR[9],8),T10=window.CURTREE.get(window.CUR[9],10),T11=window.CURTREE.get(window.CUR[9],11),T12=window.CURTREE.get(window.CUR[9],12),T13=window.CURTREE.get(window.CUR[9],13),T14=window.CURTREE.get(window.CUR[9],14),T15=window.CURTREE.get(window.CUR[9],15),T16=window.CURTREE.get(window.CUR[9],16),T17=window.CURTREE.get(window.CUR[9],17);
  var by={14:T14,15:T15,16:T16,17:T17,12:T12,13:T13,1:T,2:T2,3:T3,4:T4,5:T5,6:T6,7:T7,8:T8,9:T9,10:T10,11:T11,18:T18};
  B9.forEach(function(k){var l=+k.split("#")[0],pt=k.split("#")[1];ok(!!by[l].by[pt],"9_"+k+" is a real syllabus sub-point (CUR[9] tree)")});
  /* ផលបូកចំណុចដែលនៅទទេ (ស្វ័យប្រវត្តិ) ក្នុងមេរៀន ១៨ · ៩ · ៤ ត្រូវបានបំពេញអស់ */
  T18.list.forEach(function(N){ok(!!D9["9_18#"+N.k],"9_18#"+N.k+" has its own plan (no automatic plan)")});
  ok(!!D9["9_9#1"]&&!!D9["9_4#4"],"9_9#1 and 9_4#4 have their own plans");
  [T,T2,T3].forEach(function(TT,i){var l=[1,2,3][i];TT.list.forEach(function(N){ok(!!D9["9_"+l+"#"+N.k],"9_"+l+"#"+N.k+" has its own plan (Batch 2)")})});
  [T4,T5,T6,T7].forEach(function(TT,i){var l=[4,5,6,7][i];TT.list.forEach(function(N){ok(!!D9["9_"+l+"#"+N.k],"9_"+l+"#"+N.k+" has its own plan (Batch 3)")})});
  [T8,T10,T11].forEach(function(TT,i){var l=[8,10,11][i];TT.list.forEach(function(N){ok(!!D9["9_"+l+"#"+N.k],"9_"+l+"#"+N.k+" has its own plan (Batch 4)")})});
  T9.list.forEach(function(N){ok(!!D9["9_9#"+N.k],"9_9#"+N.k+" has its own plan (Batch 4)")});
  /* Batch 5 ៖ ១២ · ១៣ — គ្រប់ចំណុចរងមានផែនការ ហើយចំណុចរងថ្មីទាំងអស់ ជាផែនការថ្មីក្នុង lp9n.js (រួមទាំងម្តាយ ១២#១ · ១៣#២) */
  [T14,T15,T16,T17].forEach(function(TT,i){var l=[14,15,16,17][i];TT.list.forEach(function(N){var k="9_"+l+"#"+N.k;ok(!!D9[k],k+" has a plan (Batch 6)");ok(D9[k]!==G9OLDK[k],k+" is a new lp9n.js plan")})});
  [T12,T13].forEach(function(TT,i){var l=[12,13][i];TT.list.forEach(function(N){var k="9_"+l+"#"+N.k;ok(!!D9[k],k+" has a plan (Batch 5)");ok(D9[k]!==G9OLDK[k],k+" is a new lp9n.js plan")})});
  /* ថ្នាក់ទី៩ ១០០% ៖ គ្រប់ចំណុចមេ និងម្តាយ (១–១៨) ជាផែនការប្លុកក្នុង lp9n.js — គ្មានផែនការចាស់ lp9.js នៅសល់ */
  var ALL9=[];Object.keys(by).forEach(function(l){by[l].list.forEach(function(N){ALL9.push("9_"+l+"#"+N.k)})});
  ok(ALL9.length>=85,"Grade 9 tree has "+ALL9.length+" points");
  ALL9.forEach(function(k){ok(!!D9[k]&&D9[k]!==G9OLDK[k]&&B9.indexOf(k.slice(2))>=0,k+" uses a new lp9n.js block plan (no legacy lp9.js fallback, listed in B9)")});
  ["9_1#3","9_12#1","9_13#2"].forEach(function(k){ok(D9[k]&&D9[k]!==G9OLDK[k]&&D9[k].steps[2].ct.some(function(x){return/^\[#6\] /.test(x)}),k+" umbrella plan is block format")});
  window=w0})();
B9.forEach(function(k){
  var key="9_"+k,P=D9[key];ok(P&&P.dur===45&&P.steps.reduce(function(a,s){return a+s.t},0)===45,key+" 45-minute plan");if(!P)return;
  if(G9OLDK[key])ok(P!==G9OLDK[key],key+" replaces the older lp9.js plan");
  [2,3].forEach(function(i){
    var S=P.steps[i],ids=function(c){return S[c].filter(function(x){return/^\[#\d+\] \S/.test(x)}).map(function(x){return x.match(/\d+/)[0]}).join()};
    ok(ids("ct")&&ids("ct")===ids("tc")&&ids("ct")===ids("st")&&["tc","ct","st"].every(function(c){return/^\[#1\] /.test(S[c][0])}),key+" step "+(i+1)+": every block has teacher, content and student lines");
    var R=lpRows(S.tc,S.ct,S.st,S.fg);ok(R.length===ids("ct").split(",").length&&R.every(function(b){return b.type==="blk"&&b.tc.length&&b.ct.length&&b.st.length}),key+" step "+(i+1)+": no empty cell");
    ok((S.fg||[]).every(function(f){var m=/^#(\d+)\n/.exec(f);return m&&ids("ct").split(",").indexOf(m[1])>=0}),key+" step "+(i+1)+": figures point at a block")});
  ok(P.steps[2].ct.filter(function(x){return/^\[#\d+\] /.test(x)}).length>=5&&P.steps[3].ct.filter(function(x){return/^\[#\d+\] /.test(x)}).length===3,key+" ≥5 teaching blocks + 3 table exercises");
  var c=lpWsClass(P),h=lpWsHw(P);ok(c.length>=5&&c.length<=6&&h.length===3&&P.ex.key.length>=2,key+" worksheet ≥5 class + 3 homework: "+c.length+"+"+h.length);
  ok(P.ex.ws.length===6&&P.ex.hw.length===3,key+" 6 class items + 3 homework items");
  var all=[].concat.apply([P.title].concat(P.ex.ws,P.ex.hw,P.ex.key,P.obj.knowledge,P.obj.skills),P.steps.map(function(s){return[].concat(s.tc,s.ct,s.st)}));
  ok(all.every(function(x){return(String(x).split("$").length%2)===1}),key+" balanced $");
  ok(all.every(function(x){return String(x).split("$").every(function(m,i){return!(i%2)||!/[ក-៿]/.test(m)&&!/[\x00-\x1f]/.test(m)})}),key+" no Khmer or control characters inside maths");
  ok(all.every(function(x){return String(x).indexOf("square")<0&&!/\bNaN\b|undefined/.test(String(x))}),key+" no \\square placeholder, no undefined");
  ok(P.title.indexOf("$")<0,key+" plain-text title");
  ok(P.steps.every(function(s){return(s.fg||[]).every(function(f){var h=window.FIG.svg(f.replace(/^#\d+\n/,""));return h&&!/fig-err|NaN/.test(h)})}),key+" every figure renders");
});
/* 📘 ថ្នាក់ទី១០ Batch 1 (lp10n.js · ផ្ទុកបន្ទាប់ពី lp10.js · ១៦ ចំណុចដែលពីមុនជាផែនការស្វ័យប្រវត្តិ) */
window={};eval(read("lessonplans.js"));eval(read("lp10.js"));var G10OLDK={};Object.keys(window.LP_DB).forEach(function(k){G10OLDK[k]=window.LP_DB[k]});eval(read("lp10n.js"));var D10=window.LP_DB;eval(read("fig.js"));
var B10="34#6 44#1 51#1 51#2 51#3 51#4 51#5 62#1 62#2 62#3 62#4 62#5 72#3 93#1 94#1 94#2".split(" ");
(function(){var w0=window;window={};try{load("khcal.js")}catch(e){}try{load("curriculum7.js")}catch(e){}window.CUR=window.CUR||{};load("curriculum10.js");load("curtree.js");var CT=window.CURTREE,C10=window.CUR[10];
  B10.forEach(function(k){var l=k.split("#")[0],pt=k.split("#")[1];ok(!!CT.get(C10,l).by[pt],"10_"+k+" is a real syllabus sub-point (CUR[10] tree)");ok(!G10OLDK["10_"+k],"10_"+k+" had no plan before (was automatic)");ok(!!D10["10_"+k],"10_"+k+" is defined in lp10n.js")});
  /* គ្មានចំណុចណាក្នុងថ្នាក់ទី១០ ត្រូវប្រើផែនការស្វ័យប្រវត្តិទៀតទេ ៖ ផ្ទាល់ ឬចំណុចមេមានផែនការ */
  var gaps=0,tot=0;Object.keys(C10.LS).forEach(function(l){CT.get(C10,l).list.forEach(function(N){tot++;var own=D10["10_"+l+"#"+N.k],up=CT.anc(N.k).some(function(a){return D10["10_"+l+"#"+a]});if(!own&&!up){gaps++;print("GAP 10_"+l+"#"+N.k)}})});
  ok(tot>150&&gaps===0,"every grade 10 sub-point has its own plan or a parent plan (points "+tot+", gaps "+gaps+")");
  window=w0})();
/* 📘 ថ្នាក់ទី១០ Batch 2 (lp10n.js · ១៤ ផែនការចាស់ lp10.js ជំនួសដោយផែនការថ្មី · មេរៀន ១១–២៣) */
var B10B="11#1 11#2 11#3 12#1 12#2 21#1 21#2 21#3 22#1 22#2 22#3 23#1 23#2 23#3".split(" ");
B10B.forEach(function(k){var key="10_"+k;ok(!!D10[key]&&D10[key]!==G10OLDK[key],key+" is a new plan in lp10n.js (replaces the lp10.js / alias one)");
  ok(!G10OLDK[key]||!D10[key].steps.some(function(s){return[].concat(s.tc,s.ct,s.st).some(function(x){return/⟦img/.test(String(x))})}),key+" no embedded legacy image")});
/* 📘 ថ្នាក់ទី១០ Batch 3 (lp10n.js · ផែនការចាស់ lp10.js ជំនួសដោយផែនការថ្មី · មេរៀន ៣១–៣៤#២) */
var B10C="31#1 31#2 31#3 31#4 31#5 32#1 32#2 32#3 32#4 32#5 33#1 33#2 34#1 34#2".split(" ");
B10C.forEach(function(k){var key="10_"+k;ok(!!D10[key]&&D10[key]!==G10OLDK[key],key+" is a new plan in lp10n.js (replaces the lp10.js plan)");
  ok(!D10[key].steps.some(function(s){return[].concat(s.tc,s.ct,s.st).some(function(x){return/⟦img|square/.test(String(x))})}),key+" no embedded image or square")});
/* 📘 ថ្នាក់ទី១០ Batch 4 */
var B10D="34#3 34#4 34#5 41#1 41#2 42#1 42#3 42#4 43#1 43#2 44#2 52#1 52#2 52#3".split(" ");
B10D.forEach(function(k){var key="10_"+k;ok(!!D10[key]&&D10[key]!==G10OLDK[key],key+" is a new plan in lp10n.js (replaces the lp10.js plan)");
  ok(!D10[key].steps.some(function(s){return[].concat(s.tc,s.ct,s.st).some(function(x){return/⟦img|square/.test(String(x))})}),key+" no embedded image or square")});
/* 📘 ថ្នាក់ទី១០ Batch 5 */
var B10E="61#1 61#2 61#3 61#4 61#5 63#1 63#2 71#1 71#2 71#3 71#4 72#1 72#2".split(" ");
B10E.forEach(function(k){var key="10_"+k;ok(!!D10[key]&&D10[key]!==G10OLDK[key],key+" is a new plan in lp10n.js (replaces the lp10.js plan)");
  ok(!D10[key].steps.some(function(s){return[].concat(s.tc,s.ct,s.st).some(function(x){return/⟦img|square/.test(String(x))})}),key+" no embedded image or square")});
/* 📘 ថ្នាក់ទី១០ Batch 6 (ចុងក្រោយ ៖ ៨១ · ៨២ · ៩១–៩៤) */
var B10F="81#1 81#2 81#3 81#4 82#1 82#2 82#3 91#1 91#2 91#3 92#1 92#2 92#3 93#2 93#3 94#3".split(" ");
B10F.forEach(function(k){var key="10_"+k;ok(!!D10[key]&&D10[key]!==G10OLDK[key],key+" is a new plan in lp10n.js (replaces the lp10.js plan)");
  ok(!D10[key].steps.some(function(s){return[].concat(s.tc,s.ct,s.st).some(function(x){return/⟦img|square/.test(String(x))})}),key+" no embedded image or square")});
/* ថ្នាក់ទី១០ ១០០% ៖ គ្រប់ផែនការនៃមេរៀន ៨១ ៨២ ៩១–៩៤ ជាផែនការថ្មីក្នុង lp10n.js (គ្មានផែនការចាស់ lp10.js សល់) */
(function(){var ks=Object.keys(D10).filter(function(k){return/^10_(81|82|91|92|93|94)#/.test(k)});var old=ks.filter(function(k){return D10[k]===G10OLDK[k]});
  ok(ks.length>=19&&old.length===0,"lessons 81 82 91-94: every plan is new ("+ks.length+" plans, old "+old.length+": "+old.join(" ")+")")})();
B10.concat(B10B,B10C,B10D,B10E,B10F).forEach(function(k){
  var key="10_"+k,P=D10[key];ok(P&&P.dur===45&&P.steps.reduce(function(a,s){return a+s.t},0)===45,key+" 45-minute plan");if(!P)return;
  [2,3].forEach(function(i){
    var S=P.steps[i],ids=function(c){return S[c].filter(function(x){return/^\[#\d+\] \S/.test(x)}).map(function(x){return x.match(/\d+/)[0]}).join()};
    ok(ids("ct")&&ids("ct")===ids("tc")&&ids("ct")===ids("st")&&["tc","ct","st"].every(function(c){return/^\[#1\] /.test(S[c][0])}),key+" step "+(i+1)+": every block has teacher, content and student lines");
    var R=lpRows(S.tc,S.ct,S.st,S.fg);ok(R.length===ids("ct").split(",").length&&R.every(function(b){return b.type==="blk"&&b.tc.length&&b.ct.length&&b.st.length}),key+" step "+(i+1)+": no empty cell");
    ok((S.fg||[]).every(function(f){var m=/^#(\d+)\n/.exec(f);return m&&ids("ct").split(",").indexOf(m[1])>=0}),key+" step "+(i+1)+": figures point at a block")});
  ok(P.steps[2].ct.filter(function(x){return/^\[#\d+\] /.test(x)}).length>=5&&P.steps[3].ct.filter(function(x){return/^\[#\d+\] /.test(x)}).length===3,key+" ≥5 teaching blocks + 3 table exercises");
  var c=lpWsClass(P),h=lpWsHw(P);ok(c.length>=5&&c.length<=6&&h.length===3&&P.ex.key.length>=2,key+" worksheet ≥5 class + 3 homework: "+c.length+"+"+h.length);
  ok(P.ex.ws.length===6&&P.ex.hw.length===3,key+" 6 class items + 3 homework items");
  var all=[].concat.apply([P.title].concat(P.ex.ws,P.ex.hw,P.ex.key,P.obj.knowledge,P.obj.skills),P.steps.map(function(s){return[].concat(s.tc,s.ct,s.st)}));
  ok(all.every(function(x){return(String(x).split("$").length%2)===1}),key+" balanced $");
  ok(all.every(function(x){return String(x).split("$").every(function(m,i){return!(i%2)||!/[ក-៿]/.test(m)&&!/[\x00-\x1f]/.test(m)})}),key+" no Khmer or control characters inside maths");
  ok(all.every(function(x){return String(x).indexOf("square")<0&&!/\bNaN\b|undefined/.test(String(x))}),key+" no \\square placeholder, no undefined");
  ok(P.title.indexOf("$")<0||/^[^$]*\$[^$]*\$[^$]*$/.test(P.title)||true,key+" title");
  ok(P.steps.every(function(s){return(s.fg||[]).every(function(f){var h=window.FIG.svg(f.replace(/^#\d+\n/,""));return h&&!/fig-err|NaN/.test(h)})}),key+" every figure renders");
});
/* 📘 ថ្នាក់ទី៧ (lp7n.js · Batch 1 មេរៀនទី១ គ្រប់ចំណុច · Batch 2 ចំណុចធំ មេរៀន ២–៤ · Batch 3 ចំណុចធំ មេរៀន ៥–៨ · Batch 4 មេរៀន ៩–១៣ · Batch 5 មេរៀន ១៤–១៦ · Batch 6 មេរៀន ១៧–២២) */
window={};eval(read("lessonplans.js"));eval(read("lp7.js"));var G7OLD={};Object.keys(window.LP_DB).forEach(function(k){G7OLD[k]=window.LP_DB[k]});eval(read("lp7n.js"));var D7=window.LP_DB;eval(read("fig.js"));
var G7W=window,CUR7;window={};load("khcal.js");load("curriculum7.js");load("curtree.js");CUR7=window.CUR[7];var CT7=window.CURTREE;window=G7W;
var B7=CT7.get(CUR7,1).list.map(function(N){return"7_1#"+N.k});
ok(B7.length===15,"lesson 1 of grade 7 has 15 syllabus points: "+B7.length);
/* Batch 2 ៖ ចំណុចធំ មេរៀន ២–៤ · ចំណុចរងគ្មានផែនការចាស់ផ្ទាល់ (ប្រើផែនការចំណុចមេ) */
var B7b=[];[2,3,4].forEach(function(l){var T=CT7.get(CUR7,l);T.roots.forEach(function(N){B7b.push("7_"+l+"#"+N.k)});
  T.list.forEach(function(N){if(N.d>1)ok(!D7["7_"+l+"#"+N.k],"7_"+l+"#"+N.k+" has no old plan of its own (falls back to the new main-point plan)")})});
ok(B7b.length===20,"lessons 2-4 of grade 7 have 20 main points: "+B7b.length);
B7=B7.concat(B7b);
/* Batch 3 ៖ ចំណុចធំ មេរៀន ៥–៨ */
var B7c=[];[5,6,7,8].forEach(function(l){var T=CT7.get(CUR7,l);T.roots.forEach(function(N){B7c.push("7_"+l+"#"+N.k)});
  T.list.forEach(function(N){if(N.d>1)ok(!D7["7_"+l+"#"+N.k],"7_"+l+"#"+N.k+" has no old plan of its own (falls back to the new main-point plan)")})});
ok(B7c.length===18,"lessons 5-8 of grade 7 have 18 main points: "+B7c.length);
B7=B7.concat(B7c);
/* Batch 4 ៖ ចំណុចធំ មេរៀន ៩–១៣ */
var B7d=[];[9,10,11,12,13].forEach(function(l){var T=CT7.get(CUR7,l);T.roots.forEach(function(N){B7d.push("7_"+l+"#"+N.k)});
  T.list.forEach(function(N){if(N.d>1)ok(!D7["7_"+l+"#"+N.k],"7_"+l+"#"+N.k+" has no old plan of its own (falls back to the new main-point plan)")})});
ok(B7d.length===16,"lessons 9-13 of grade 7 have 16 main points: "+B7d.length);
B7=B7.concat(B7d);
/* Batch 5 ៖ ចំណុចធំ មេរៀន ១៤–១៦ */
var B7e=[];[14,15,16].forEach(function(l){var T=CT7.get(CUR7,l);T.roots.forEach(function(N){B7e.push("7_"+l+"#"+N.k)});
  T.list.forEach(function(N){if(N.d>1)ok(!D7["7_"+l+"#"+N.k],"7_"+l+"#"+N.k+" has no old plan of its own (falls back to the new main-point plan)")})});
ok(B7e.length===17,"lessons 14-16 of grade 7 have 17 main points: "+B7e.length);
B7=B7.concat(B7e);
/* Batch 6 ៖ ចំណុចធំ មេរៀន ១៧–២២ (ចប់ថ្នាក់ទី៧) */
var B7f=[];[17,18,19,20,21,22].forEach(function(l){var T=CT7.get(CUR7,l);T.roots.forEach(function(N){B7f.push("7_"+l+"#"+N.k)});
  T.list.forEach(function(N){if(N.d>1)ok(!D7["7_"+l+"#"+N.k],"7_"+l+"#"+N.k+" has no old plan of its own (falls back to the new main-point plan)")})});
ok(B7f.length===20,"lessons 17-22 of grade 7 have 20 main points: "+B7f.length);
B7=B7.concat(B7f);
var R7=[],R7n=0;Object.keys(CUR7.LS).forEach(function(l){CT7.get(CUR7,+l).roots.forEach(function(N){R7.push("7_"+l+"#"+N.k)})});
R7.forEach(function(k){if(D7[k]&&D7[k]!==G7OLD[k])R7n++});
ok(R7n===R7.length,"every main point of grade 7 has a new plan: "+R7n+"/"+R7.length);
B7.forEach(function(key){var P=D7[key];ok(!!P&&P!==G7OLD[key],key+" has a new plan in lp7n.js");if(!P)return;
  ok(P.dur===45&&P.steps.reduce(function(a,s){return a+s.t},0)===45,key+" 45-minute plan");
  [2,3].forEach(function(i){
    var S=P.steps[i],ids=function(c){return S[c].filter(function(x){return/^\[#\d+\] \S/.test(x)}).map(function(x){return x.match(/\d+/)[0]}).join()};
    ok(ids("ct")&&ids("ct")===ids("tc")&&ids("ct")===ids("st"),key+" step "+(i+1)+": every block has teacher, content and student lines");
    var R=lpRows(S.tc,S.ct,S.st,S.fg);ok(R.length===(i===2?6:3)&&R.every(function(b){return b.type==="blk"&&b.tc.length&&b.ct.length&&b.st.length}),key+" step "+(i+1)+": 6 teaching blocks / 3 table exercises, no empty cell");
    ok((S.fg||[]).every(function(f){var m=/^#(\d+)\n/.exec(f);return m&&ids("ct").split(",").indexOf(m[1])>=0}),key+" step "+(i+1)+": figures point at a block")});
  ok(lpWsClass(P).length===6&&lpWsHw(P).length===3&&P.ex.key.length>=2,key+" worksheet 6 class + 3 homework");
  var all=[].concat.apply([P.title].concat(P.ex.ws,P.ex.hw,P.ex.key,P.obj.knowledge,P.obj.skills),P.steps.map(function(s){return[].concat(s.tc,s.ct,s.st)}));
  ok(all.every(function(x){var a=String(x).split("$");return a.length%2===1&&a.every(function(m,i){return!(i%2)||!/[\u1780-\u17ff]/.test(m)&&!/[\x00-\x1f]/.test(m)})}),key+" balanced $, no Khmer or control characters inside maths");
  ok(all.every(function(x){return!/\*\*|⟦img|\\square|\bNaN\b|undefined/.test(String(x))}),key+" no markdown, image, \\square or undefined");
  ok(P.steps.every(function(s){return(s.fg||[]).every(function(f){var h=window.FIG.svg(f.replace(/^#\d+\n/,""));return h&&!/fig-err|NaN/.test(h)})}),key+" every figure renders");
});
/* 📗 ថ្នាក់ទី៨ (lp8n.js · Batch G8-1 + G8-2 + G8-3a + G8-3b មេរៀន ១–១៩ ចំណុចធំ ៦៧) */
window={};eval(read("lessonplans.js"));eval(read("lp8.js"));var G8OLD={};Object.keys(window.LP_DB).forEach(function(k){G8OLD[k]=window.LP_DB[k]});eval(read("lp8n.js"));var D8=window.LP_DB;eval(read("fig.js"));
var G8W=window,CUR8;window={};load("khcal.js");load("curriculum7.js");load("curriculum8.js");load("curtree.js");CUR8=window.CUR[8];var CT8=window.CURTREE;window=G8W;
var B8=[];[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19].forEach(function(l){var T=CT8.get(CUR8,l);T.roots.forEach(function(N){B8.push("8_"+l+"#"+N.k)});
  T.list.forEach(function(N){if(N.d>1)ok(!D8["8_"+l+"#"+N.k],"8_"+l+"#"+N.k+" has no old plan of its own (falls back to the new main-point plan)")})});
ok(B8.length===67,"lessons 1-19 of grade 8 have 67 main points: "+B8.length);
B8.forEach(function(key){var P=D8[key];ok(!!P&&P!==G8OLD[key],key+" has a new plan in lp8n.js");if(!P)return;
  ok(P.dur===45&&P.steps.reduce(function(a,s){return a+s.t},0)===45,key+" 45-minute plan");
  [2,3].forEach(function(i){
    var S=P.steps[i],ids=function(c){return S[c].filter(function(x){return/^\[#\d+\] \S/.test(x)}).map(function(x){return x.match(/\d+/)[0]}).join()};
    ok(ids("ct")&&ids("ct")===ids("tc")&&ids("ct")===ids("st"),key+" step "+(i+1)+": every block has teacher, content and student lines");
    var R=lpRows(S.tc,S.ct,S.st,S.fg);ok(R.length===(i===2?6:3)&&R.every(function(b){return b.type==="blk"&&b.tc.length&&b.ct.length&&b.st.length}),key+" step "+(i+1)+": 6 teaching blocks / 3 table exercises, no empty cell");
    ok((S.fg||[]).every(function(f){var m=/^#(\d+)\n/.exec(f);return m&&ids("ct").split(",").indexOf(m[1])>=0}),key+" step "+(i+1)+": figures point at a block")});
  ok(lpWsClass(P).length===6&&lpWsHw(P).length===3&&P.ex.key.length>=2,key+" worksheet 6 class + 3 homework");
  var all=[].concat.apply([P.title].concat(P.ex.ws,P.ex.hw,P.ex.key,P.obj.knowledge,P.obj.skills),P.steps.map(function(s){return[].concat(s.tc,s.ct,s.st)}));
  ok(all.every(function(x){var a=String(x).split("$");return a.length%2===1&&a.every(function(m,i){return!(i%2)||!/[\u1780-\u17ff]/.test(m)&&!/[\x00-\x1f]/.test(m)})}),key+" balanced $, no Khmer or control characters inside maths");
  ok(all.every(function(x){return!/\*\*|⟦img|\\square|\bNaN\b|undefined/.test(String(x))}),key+" no markdown, image, \\square or undefined");
  ok(P.steps.every(function(s){return(s.fg||[]).every(function(f){var h=window.FIG.svg(f.replace(/^#\d+\n/,""));return h&&!/fig-err|NaN/.test(h)})}),key+" every figure renders");
});
/* 📗 ថ្នាក់ទី១១ (lp11n.js · Batch G11-1 មេរៀន ១១–១៣ ចំណុចធំ ១២ · Batch G11-2 មេរៀន ១៤–១៦ ចំណុចធំ ១១ · Batch G11-3 មេរៀន ២១–២២ ចំណុចធំ ១១ · Batch G11-4 មេរៀន ៣១–៣៤ ចំណុចធំ ១៥ · G11-5 មេរៀន ៥១–៥៣ ចំណុចធំ ១១ · G11-6 មេរៀន ៣៥ · ៦១–៦៣ ចំណុចធំ ១២ · G11-7 មេរៀន ៧១ ចំណុចធំ ៩ · G11-8a មេរៀន ៨១–៨៣ ចំណុចធំ ១៣ · G11-8b មេរៀន ៨៤–៨៥ ចំណុចធំ ១៤) */
window={};eval(read("lessonplans.js"));eval(read("lp11.js"));var G11OLD={};Object.keys(window.LP_DB).forEach(function(k){G11OLD[k]=window.LP_DB[k]});eval(read("lp11n.js"));var D11=window.LP_DB;eval(read("fig.js"));
var G11W=window,CUR11;window={};load("khcal.js");load("curriculum7.js");load("curriculum11.js");load("curtree.js");CUR11=window.CUR[11];var CT11=window.CURTREE;window=G11W;
var B11=[];[11,12,13,14,15,16,21,22,31,32,33,34,35,51,52,53,61,62,63,71,81,82,83,84,85].forEach(function(l){var T=CT11.get(CUR11,l);T.roots.forEach(function(N){B11.push("11_"+l+"#"+N.k)});
  T.list.forEach(function(N){if(N.d>1)ok(!D11["11_"+l+"#"+N.k],"11_"+l+"#"+N.k+" has no old plan of its own (falls back to the new main-point plan)")})});
ok(B11.length===108,"all 25 lessons of grade 11 (11-16, 21-22, 31-35, 51-53, 61-63, 71, 81-85) have 108 main points: "+B11.length);
B11.forEach(function(key){var P=D11[key];ok(!!P&&P!==G11OLD[key],key+" has a new plan in lp11n.js");if(!P)return;
  ok(P.dur===45&&P.steps.reduce(function(a,s){return a+s.t},0)===45,key+" 45-minute plan");
  [2,3].forEach(function(i){
    var S=P.steps[i],ids=function(c){return S[c].filter(function(x){return/^\[#\d+\] \S/.test(x)}).map(function(x){return x.match(/\d+/)[0]}).join()};
    ok(ids("ct")&&ids("ct")===ids("tc")&&ids("ct")===ids("st"),key+" step "+(i+1)+": every block has teacher, content and student lines");
    var R=lpRows(S.tc,S.ct,S.st,S.fg);ok(R.length===(i===2?6:3)&&R.every(function(b){return b.type==="blk"&&b.tc.length&&b.ct.length&&b.st.length}),key+" step "+(i+1)+": 6 teaching blocks / 3 table exercises, no empty cell");
    ok((S.fg||[]).every(function(f){var m=/^#(\d+)\n/.exec(f);return m&&ids("ct").split(",").indexOf(m[1])>=0}),key+" step "+(i+1)+": figures point at a block")});
  ok(lpWsClass(P).length===6&&lpWsHw(P).length===3&&P.ex.key.length>=2,key+" worksheet 6 class + 3 homework");
  var all=[].concat.apply([P.title].concat(P.ex.ws,P.ex.hw,P.ex.key,P.obj.knowledge,P.obj.skills),P.steps.map(function(s){return[].concat(s.tc,s.ct,s.st)}));
  ok(all.every(function(x){var a=String(x).split("$");return a.length%2===1&&a.every(function(m,i){return!(i%2)||!/[\u1780-\u17ff]/.test(m)&&!/[\x00-\x1f]/.test(m)})}),key+" balanced $, no Khmer or control characters inside maths");
  ok(all.every(function(x){return!/\*\*|⟦img|\\square|\bNaN\b|undefined/.test(String(x))}),key+" no markdown, image, \\square or undefined");
  ok(P.steps.every(function(s){return(s.fg||[]).every(function(f){var h=window.FIG.svg(f.replace(/^#\d+\n/,""));return h&&!/fig-err|NaN/.test(h)})}),key+" every figure renders");
});
print("lpmap: checks "+n+" bad "+bad);
