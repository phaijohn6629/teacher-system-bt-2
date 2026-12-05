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
print("lpmap: checks "+n+" bad "+bad);
