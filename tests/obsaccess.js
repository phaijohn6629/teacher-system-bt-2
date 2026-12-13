/* 🧪 សិទ្ធិសង្កេតថ្នាក់៖ តែគ្រូ ២ នាក់ (OBSUP) · script.js · firestore.rules · worker/worker.js · obsai.js
   ដំណើរការ៖ jsc tests/obsaccess.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
load("subject.js");
var S=read("script.js"),R=read("firestore.rules"),W=read("worker/worker.js"),AI=read("obsai.js"),OA=read("obsan.js");
function grab(src,a,b){var i=src.indexOf(a),j=src.indexOf(b,i+a.length);ok(i>=0&&j>i,"found block "+a);return src.slice(i,j)}
function list(src,re,m){var x=re.exec(src);ok(!!x,m+" list present");return x?(x[1].match(/['"][^'"]+['"]/g)||[]).map(function(s){return s.slice(1,-1)}):[]}

/* ---------- ១) បញ្ជីដូចគ្នាក្នុង ៣ កន្លែង ---------- */
var A=list(S,/var OBSUP=\[([^\]]*)\]/,"script.js"),B=list(R,/function isObsSup\(\)\s*\{\s*return active\(\) && myId\(\) in \[([^\]]*)\]/,"firestore.rules"),C=list(W,/export const OBSUP = \[([^\]]*)\]/,"worker.js");
eq(A.length,2,"exactly two supervisors");
eq(B,A,"firestore.rules list = script.js list");
eq(C,A,"worker list = script.js list");
ok(A[0]!==A[1],"two different people");
var unset=A.filter(function(x){return x.indexOf("SET-ID:")===0});
ok(unset.length===0||unset.length===2,"both IDs set, or both still placeholders");
ok(unset.length===0||unset.every(function(x){return!/^[A-Z0-9_-]{1,20}$/.test(x)}),"a placeholder can never equal a real teacher ID");
if(unset.length)print("⚠️  OBSUP still holds placeholders: do NOT deploy until both real teacher IDs are set");

/* ---------- ២) script.js ពិត ៖ ឋានានុក្រម T001 (ឃើញទាំងអស់) · T002 (តែ o ជាខ្លួន + t ជាខ្លួន) ---------- */
var who=null,ADM=false,LEAD=false;function isAdm(){return ADM}function canK(){return ADM||LEAD}
canDept=function(){return ADM||LEAD};   /* ជំនួសអនុគមន៍ពី subject.js (hoisting) */
function sj(x){return JSON.stringify(x)}
eval(grab(S,"var OBSUP=","/* ផ្នែកទី១ ដែលគ្រូត្រូវសង្កេត"));
eval(grab(S,"var OBT=","function wkday"));
eval(grab(S,"function subsFor(k)","function push(k)"));
var NAMES=["T002","ម៉េត បញ្ញារិទ្ធ","មេត បញ្ញារិទ្ធ","ម៉េតបញ្ញារិទ្ធ","មេតបញ្ញារិទ្ធ"];
eq(OBSHEAD,"T001","head is T001");eq(OBSALT.T002,NAMES,"deputy spellings");
eq(list(R,/function obsOwn\(o\) \{[\s\S]*?o in \[([^\]]*)\]/,"rules obsOwn"),NAMES,"rules spellings = script.js");
eq(list(W,/export const OBSALT = \{ T002: \[([^\]]*)\]/,"worker OBSALT"),NAMES,"worker spellings = script.js");
ok(/export const OBSHEAD = "T001";/.test(W)&&/return isObsSup\(\) && myId\(\) == 'T001';/.test(R),"same head in rules and worker");

function row(t,o){return{t:t,o:o,sc:[],cm:[],g:["","","","","",""]}}
var byHead=row("T005","T001"),byDep=row("T005","T002"),byDepName=row("T006","មេត បញ្ញារិទ្ធ"),onDep=row("T002","T001"),old3=row("T005","T009"),hid={hid:1};
var ROWS=[byHead,byDep,byDepName,onDep,old3];
function as(id,adm,lead,role){who={id:id,role:role||(adm?"admin":"member")};ADM=!!adm;LEAD=!!lead}
function map(f){return ROWS.map(function(r){return f(r)?1:0}).join("")}
function can(){return{lead:obsLead(),all:obsAll(),see:map(obsVis),edit:map(obsEdit),create:map(function(r){return canWrite("obsrows/x",r,true)}),
  update:map(function(r){return canWrite("obsrows/x",r,false)}),del:map(function(r){return canDel("obsrows/x",r)}),
  q:subsFor("obs").filter(function(s){return s.col}).map(function(s){return s.w||"all"}).join()}}
/* លំដាប់ជួរ៖ [ប្រធានសង្កេត · អនុសង្កេត · អនុសង្កេត(ជាឈ្មោះ) · សង្កេតលើអនុ · អ្នកសង្កេតចាស់] */
as("T001",true,true);eq(can(),{lead:true,all:true,see:"11111",edit:"11111",create:"11111",update:"11111",del:"11111",q:"all"},"T001 head");
as("T002",false,true);eq(can(),{lead:true,all:false,see:"01110",edit:"01100",create:"01100",update:"01110",del:"01100",q:"t,o"},"T002 deputy");
eq(subsFor("obs")[1]["in"],NAMES,"deputy observer query lists every spelling");
as("T002",true,false);eq(can().see,"01110","T002 stays scoped even with an Admin role");
as("T005",false,true);eq(can(),{lead:false,all:false,see:"11001",edit:"00000",create:"00000",update:"11001",del:"00000",q:"t"},"observed teacher");
as("T009",false,true);eq(can(),{lead:false,all:false,see:"00000",edit:"00000",create:"00000",update:"00000",del:"00000",q:"t"},"former observer gets nothing");
as("ADM2",true,false);eq(can().see+can().edit+can().del,"000000000000000","another Admin account");
ok(canWrite("tasks/T1",{},false)&&canWrite("cfg/obs",{},false),"Admin keeps other rights");
ok(!obsVis(hid),"hidden placeholder row never visible");
as("T005",false,true);ok(subsFor("exrpt").filter(function(s){return s.col}).map(function(s){return s.w||"all"}).join()==="all","other deputy still reads every demonstration report");
ok(canWrite("exrpt/x",byHead,true)&&canDel("exrpt/x",byHead)&&canWrite("tasks/T1",{},false),"canK rights outside class observation unchanged");
as("T9",false,false);ok(subsFor("exrpt").filter(function(s){return s.col}).map(function(s){return s.w}).join()==="t,o","ordinary teacher demonstration query unchanged");
as("T001",false,false,"monitor");ok(!obsLead()&&!obsAll(),"a class-monitor account is never a supervisor");
who=null;ok(!obsLead()&&!obsAll()&&!obsEdit(byHead),"signed out");

/* វាលដែលផ្ញើទៅ Cloud */
var nw=JSON.parse(sj(byHead));nw.g[2]="ល្អ";nw.sc=[5];
eq(Object.keys(obsPatch(nw,byHead,"T009",true)),[],"former observer sends nothing on class observation");
eq(Object.keys(obsPatch(nw,byHead,"T005",true)),["g"],"observed teacher sends notes only");
eq(Object.keys(obsPatch(nw,byHead,"T001",false)).sort(),["g","sc"],"demonstration-report observer unchanged");
as("T001",true,true);eq(subMode("obs"),"all","head mode");as("T002",false,true);eq([subMode("obs"),subMode("exrpt")],["mine","all"],"deputy modes");
as("T005",false,false);eq(subMode("obs"),"own","teacher mode");
ok(/obsAll\(\)\|\|obsMine\(old\)\?obsDiff\(op\.d,old\):obsPatch\(op\.d,old,who\.id,true\)/.test(S)&&/sy\.mode\[k\]!==subMode\(k\)/.test(S),"deputy edits own records fully, others as observed teacher");

/* ---------- ៣) ផ្ទាំងផ្សេង ---------- */
ok(/ob\.r\.forEach\(function\(r,i\)\{\s*\n\s*if\(!obsVis\(r\)\)return;var d=odt\(i\)/.test(S),"dashboard upcoming uses obsVis");
ok(/data-o='"\+id\+"\|o'[^>]*>"\+oobs\(r\.o\)/.test(S)&&/data-f='o'[^>]*>"\+oobs\(r\.o\)/.test(S),"observer selects list supervisors only");
ok(AI.indexOf('FB.where("o","==",who.id)')<0&&AI.indexOf('FB.where("t","==",who.id)')>0,"pending listener: own query is t only");
ok(/var lead=obsLead\(\),rows=allRows\(\),tid=scopeTid\(lead,who\.id,S\.tid\)/.test(OA),"analytics scope from obsLead");

/* ---------- ៤) Rules ៖ វាយតម្លៃកន្សោម allow ពិតពី firestore.rules ---------- */
var blk=grab(R,"match /obsrows/{id}","// =====================");
ok(!/isAdmin\(\)|isObsLead\(\)/.test(blk),"obsrows: no Admin or role-title access");
ok((blk.match(/allow /g)||[]).length===4,"no extra allow line");
function toJS(x){return x.replace(/(myId\(\)|\bo\b) in (\[[^\]]*\])/g,"($2.indexOf($1)>=0)")}
var ME="";function active(){return true}function myId(){return ME}function isOwner(v){return v===ME}
var CHANGED=[];function changedOnly(f){return CHANGED.every(function(k){return f.indexOf(k)>=0})}
function teacherNotesOnly(){return true}function obsStatusOk(){return true}
["isObsSup","isObsHead","obsOwn"].forEach(function(n){
  var m=new RegExp("function "+n+"\\((\\w*)\\) \\{\\s*return ([\\s\\S]*?);\\s*\\}").exec(R);ok(!!m,"rules function "+n);
  eval("this."+n+"=function("+m[1]+"){return "+toJS(m[2])+"}")});
var AL={};(blk.match(/allow (\w+): if [\s\S]*?;/g)||[]).forEach(function(a){var m=/allow (\w+): if ([\s\S]*);/.exec(a);AL[m[1]]=eval("(function(resource,request){return "+m[2]+"})")});
function rule(op,old,nw){CHANGED=old&&nw?Object.keys(nw).filter(function(k){return sj(nw[k])!==sj(old[k])}):[];return AL[op]({data:old},{resource:{data:nw}})?1:0}
function all(id){ME=id;return[map(function(r){return rule("read",r)}),map(function(r){return rule("create",null,r)}),map(function(r){return rule("delete",r)}),
  map(function(r){return rule("update",r,Object.assign({},r,{sc:[5]}))})].join(" ")}
eq(all("T001"),"11111 11111 11111 11111","rules: head reads, creates, deletes, scores everything");
eq(all("T002"),"01110 01100 01100 01100","rules: deputy limited to own observations (+ read own observed row)");
eq(all("T005"),"11001 00000 00000 00000","rules: observed teacher reads own, cannot score");
eq(all("T009"),"00000 00000 00000 00000","rules: unrelated teacher");
ME="T002";
ok(rule("update",byDep,Object.assign({},byDep,{o:"T001"}))===0,"rules: deputy cannot hand a record to someone else");
ok(rule("update",byHead,Object.assign({},byHead,{o:"T002"}))===0,"rules: deputy cannot claim the head's record");
ok(rule("update",onDep,Object.assign({},onDep,{g:["x","","","","",""]}))===1&&rule("update",onDep,Object.assign({},onDep,{sc:[5]}))===0,"rules: when observed, deputy edits notes only");
ok(/match \/exrpt\/\{id\} \{\s*allow read: if isAdmin\(\) \|\| isObsLead\(\)/.test(R),"demonstration report rules unchanged");

/* ---------- ៥) Worker ៖ ដំណើរការ authorize() ពិត ---------- */
var au=grab(W,"export async function authorize","/* ---------- ឯកជនភាព");
ok(au.indexOf("OBSUP.includes")<au.indexOf('"obsrows/"'),"worker checks the person before reading the row");
ok(!/klead|role !== "admin"/.test(au),"worker: no role or Admin bypass");
function HttpError(s,c){this.status=s;this.code=c}
var USER=null,ROW=null;async function fsGet(env,token,path){return path.indexOf("users/")===0?USER:ROW}
eval("var WSUP="+sj(C)+";"+au.replace("export async function","async function").replace(/OBSUP/g,"WSUP"));
var WHEAD="T001";eval(grab(W,"export const OBSHEAD","/* គណនីគ្រូសកម្ម").replace(/export const/g,"var"));
async function ask(id,r){USER={id:id,enabled:true,role:"member"};ROW=r;try{await authorize({}, "t","u","r01");return 1}catch(e){return 0}}
(async function(){
  async function m(id){var out="";for(var i=0;i<ROWS.length;i++)out+=await ask(id,ROWS[i]);return out}
  eq(await m("T001"),"11111","worker: head");
  eq(await m("T002"),"01100","worker: deputy only on records they observe");
  eq(await m("T005"),"00000","worker: observed teacher");
  print("obsaccess: checks "+n+" bad "+bad);
})().catch(function(e){print("FAIL "+e);print("obsaccess: checks "+n+" bad "+(bad+1))});
