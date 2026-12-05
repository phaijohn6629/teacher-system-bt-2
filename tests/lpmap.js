/* 🧪 LPMAP (script.js) ៖ វិធីសាស្ត្រ/យុទ្ធវិធី ត្រូវមាន គោលបំណង · លទ្ធផល · ជំហានលម្អិត · សកម្មភាពគ្រូ/សិស្សតាមជំហាន (at) · lpFlow មិនស្ទួនស្លាក
   ដំណើរការពីថតគម្រោង៖ jsc tests/lpmap.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var S=read("script.js");
function blk(startRe,endRe){var i=S.search(startRe);var r=S.slice(i);var j=r.search(endRe);return r.slice(0,j)}
var mapSrc=blk(/var LPMAP=\{/,/\nLPM=Object\.keys/).replace(/,\s*$/,"")+";";
var lpdSrc=blk(/var LPD=\{/,/\nObject\.assign\(LPD,/),lpd2=blk(/Object\.assign\(LPD,\{/,/\nfunction lpDetail/);
var fmSrc=blk(/var LPFM=\{/,/\nObject\.assign\(LPFM,/),fm2=blk(/Object\.assign\(LPFM,\{/,/\nfunction lpFlowKey/);
eval(mapSrc+lpdSrc+lpd2+fmSrc+fm2);
var stg=S.match(/var LPSTG=(\/.*\/);/);ok(!!stg,"LPSTG found");var LPSTG=eval(stg[1]);
function kn(x){return x}
var flowSrc=blk(/function lpFlow\(S,i\)\{/,/\n\}\n/)+"\n}";
var lpFlowKey=function(id,M){return window.__k[id]};var window=this;window.__k={};
eval(flowSrc);
["m","s"].forEach(function(t){
  var M=LPMAP[t],F=t==="m"?LPFM:LPFT;
  Object.keys(M).forEach(function(k){var R=M[k];
    ok(R.b&&R.b.indexOf(k)===0,t+":"+k+" label starts with key");
    ok(R.why&&R.why.length>15&&R.out&&R.out.length>15,t+":"+k+" has purpose + outcome");
    ok(Array.isArray(LPD[k])&&LPD[k].length>=3,t+":"+k+" has detailed steps (LPD)");
    ok(F[k],t+":"+k+" has per-step activities");
    Object.keys(R.at).forEach(function(i){var a=F[k]&&F[k][i];ok(a&&a.tc&&a.tc.length&&a.st&&a.st.length&&a.tc.every(function(x){return typeof x==="string"&&x})&&a.st.every(function(x){return typeof x==="string"&&x}),t+":"+k+" step "+i+" has tc+st")});
    Object.keys(F[k]||{}).forEach(function(i){ok(R.at[i]!==undefined,t+":"+k+" activity step "+i+" is declared in at")});
  });
});
ok(Object.keys(LPMAP.m).length>=9&&Object.keys(LPMAP.s).length>=9,"methods and strategies lists extended");
["IBL","PBL","PrBL","Flipped Classroom","Discovery","Inductive","Deductive"].forEach(function(k){ok(LPMAP.m[k],"method "+k)});
["World Café","Jigsaw","Gallery Walk","KWL","Carousel","Reciprocal Teaching"].forEach(function(k){ok(LPMAP.s[k],"strategy "+k)});
/* lpFlow ៖ មិនស្ទួនស្លាកដំណាក់កាលដែលទិន្នន័យមានរួច */
var $=function(){return{}};
window.__k={lpM:"5Es",lpT:"Think-Pair-Share"};
var own={tc:["[២. Explore ស្វែងរក] ខ្លួនឯង"],st:["[២. Explore ស្វែងរក] ខ្លួនឯង"]},r=lpFlow(own,2);
ok(r.tc.filter(function(x){return/Explore/.test(x)}).length===1,"lpFlow does not repeat a stage tag already in the plan");
ok(r.tc.some(function(x){return/Explain/.test(x)}),"lpFlow still adds the missing Explain stage");
var r2=lpFlow({tc:["សួរសំណួរ"],st:["ឆ្លើយ"]},2);
ok(r2.tc.some(function(x){return/Explore/.test(x)})&&r2.tc.some(function(x){return/Explain/.test(x)}),"5Es step 3 gets Explore + Explain when plan has none");
var r3=lpFlow({tc:[],st:[]},3);
ok(r3.tc.some(function(x){return/Elaborate/.test(x)})&&r3.tc.some(function(x){return/TPS|Think/.test(x)}),"step 4 gets Elaborate + the strategy (TPS)");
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
window.__k={lpM:"5Es",lpT:"Think-Pair-Share"};var fe=lpFlow({edited:true,tc:["only"],st:["me"]},2);
ok(fe.tc.length===1&&fe.tc[0]==="only"&&fe.st[0]==="me","lpFlow does not re-add method lines to edited steps");
ok(/id="lpEdit"/.test(read("index.html")),"edit button in control panel");
/* 🔒 Batch 0 ៖ «តាមកិច្ចតែងការដើម» · preview ហួសសម័យ → ហាមព្រីន · អត្ថបទកែដោយដៃ ≠ វិធីដែលជ្រើស · mapping ថ្នាក់ទី១២ */
window.__k={lpM:"",lpT:""};var r0=lpFlow({tc:["a"],st:["b"]},2);ok(r0.tc.join()==="a"&&r0.st.join()==="b","no method selected → plan activities only");
var V={lpG:"12",lpL:"22"},sel=[{n:"1",t:"x"}],P2={lpM:"",lpT:""},lpLast=null;
$=function(id){return{value:V[id]}};function lpSel(){return sel}
eval(blk(/var lpDone=null/,/\nfunction lpState\(/).replace(/function lpPick\(id\)\{[^\n]*\n/,"function lpPick(id){return P2[id]}\n"));
ok(lpBlock()!=="","nothing generated → print blocked");
lpLast={steps:[{}]};lpDone={g:"12",l:"22",sel:[{n:"1",t:"x"}],miss:[]};
ok(!lpStale()&&lpBlock()==="","generated + same selection → printable");
sel=[{n:"3",t:"y"}];ok(lpStale()&&lpBlock()!=="","sub-point changed → blocked");
ok(lpCtx().sel[0].n==="1","preview context stays on the generated selection");
sel=[{n:"1",t:"x"}];V.lpL="23";ok(lpStale(),"lesson changed → stale");V.lpL="22";ok(!lpStale(),"back to the generated selection → fresh");
lpDone.miss=["z"];ok(lpBlock()!=="","a selected sub-point without content → blocked");lpDone.miss=[];
lpLast={steps:[{edited:true}],editMt:["5Es",""]};P2={lpM:"5Es",lpT:""};ok(!lpEditClash(),"edited under the same method → no warning");
P2={lpM:"PBL",lpT:""};ok(lpEditClash(),"method changed on an edited plan → warning");
lpLast={steps:[{edited:true}],editMt:null};ok(lpEditClash(),"old edit with unknown method → warning");
lpLast={steps:[{}]};ok(!lpEditClash(),"unedited plan → no warning");
ok(lpSanE({mt:["5Es",""],steps:[]}).mt.join("|")==="5Es|"&&lpSanE({mt:"x"}).mt===undefined,"saved method round-trips");
ok(/LPACR=\{[^}]*\bTPS:1/.test(S),"[TPS] is not italic maths");
ok(!/id="lpMg"/.test(read("index.html"))&&!/lpMg/.test(S)&&/id="lpWarn"/.test(read("index.html")),"management dropdown removed · warning bar present");
var R0=String.raw,LPXsrc=read("lessonplans.js");window={};eval(LPXsrc);
ok(!window.LPX["12_22#2"]&&!window.LPX["12_32#3"]&&window.LPX["12_22#_indet"]&&window.LPX["12_32#_marginal"],"wrong grade 12 mappings detached, text kept");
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
window={};eval(read("lessonplans.js"));var L=window.LPX;
ok(L["12_22#4.ក"]===L["12_22#4"]&&L["12_22#4.ខ"]===L["12_22#_indet"]&&L["12_22#4.គ"]===L["12_22#_indet"]&&L["12_22#5.ក"]===L["12_22#5"],"grade 12 nested keys");
ok(/id="lpTree"/.test(read("index.html"))&&!/id="lpS2"/.test(read("index.html"))&&/curtree\.js\?v=/.test(read("index.html")),"tree selector in index.html");
print("lpmap: checks "+n+" bad "+bad);
