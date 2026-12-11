/* 🧪 សិទ្ធិសង្កេតថ្នាក់៖ តែគ្រូ ២ នាក់ (OBSUP) · script.js · firestore.rules · worker/worker.js · obsai.js
   ដំណើរការ៖ jsc tests/obsaccess.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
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

/* ---------- ២) script.js ពិត ជាមួយ ID សន្មត ---------- */
var who=null,ADM=false,LEAD=false;function isAdm(){return ADM}function canK(){return ADM||LEAD}
function sj(x){return JSON.stringify(x)}
eval(grab(S,"var OBSUP=","/* ផ្នែកទី១ ដែលគ្រូត្រូវសង្កេត").replace(/var OBSUP=\[[^\]]*\];/,'var OBSUP=["SUP1","SUP2"];'));
eval(grab(S,"var OBT=","function wkday"));
eval(grab(S,"function subsFor(k)","function push(k)"));
var rowA={t:"T1",o:"DEP",sc:[],cm:[],g:["","","","","",""]},hid={hid:1};
function as(id,adm,lead,role){who={id:id,role:role||(adm?"admin":"member")};ADM=!!adm;LEAD=!!lead}
function can(){return{lead:obsLead(),see:obsVis(rowA),edit:obsEdit(rowA),create:canWrite("obsrows/x",rowA,true),update:canWrite("obsrows/x",rowA,false),del:canDel("obsrows/x",rowA),
  q:subsFor("obs").filter(function(s){return s.col}).map(function(s){return s.w||"all"}).join()}}
var FULL={lead:true,see:true,edit:true,create:true,update:true,del:true,q:"all"},
    NONE={lead:false,see:false,edit:false,create:false,update:false,del:false,q:"t"};
as("SUP1",true,true);eq(can(),FULL,"supervisor 1 (Admin)");
as("SUP2",false,true);eq(can(),FULL,"supervisor 2 (deputy)");
as("SUP2",false,false);eq(can(),FULL,"supervisor keeps access without the role title");
as("DEP",false,true);eq(can(),NONE,"another deputy, even when named as observer");
ok(subsFor("exrpt").filter(function(s){return s.col}).map(function(s){return s.w||"all"}).join()==="all","other deputy still reads every demonstration report");
ok(canWrite("exrpt/x",rowA,true)&&canDel("exrpt/x",rowA)&&canWrite("tasks/T1",{},false),"canK rights outside class observation unchanged");
as("ADM2",true,false);eq(can(),NONE,"another Admin account");
ok(canWrite("tasks/T1",{},false)&&canWrite("cfg/obs",{},false),"Admin keeps other rights");
as("T9",false,false);eq(can(),NONE,"unrelated teacher");
as("T1",false,false);eq(can(),{lead:false,see:true,edit:false,create:false,update:true,del:false,q:"t"},"observed teacher: own row only");
ok(!obsVis(hid),"hidden placeholder row never visible");
ok(subsFor("exrpt").filter(function(s){return s.col}).map(function(s){return s.w}).join()==="t,o","ordinary teacher demonstration query unchanged");
as("SUP1",false,false,"monitor");ok(!obsLead(),"a class-monitor account is never a supervisor");
who=null;ok(!obsLead()&&!obsEdit(rowA),"signed out");

/* វាលដែលផ្ញើទៅ Cloud */
var nw=JSON.parse(sj(rowA));nw.g[2]="ល្អ";nw.sc=[5];
eq(Object.keys(obsPatch(nw,rowA,"DEP",true)),[],"former observer sends nothing on class observation");
eq(Object.keys(obsPatch(nw,rowA,"T1",true)),["g"],"observed teacher sends notes only");
eq(Object.keys(obsPatch(nw,rowA,"DEP",false)).sort(),["g","sc"],"demonstration-report observer unchanged");
as("DEP",false,true);ok(subMode("obs")==="own"&&subMode("exrpt")==="all","modes differ for another deputy");
ok(/subMode\(op\.p\.indexOf\("obsrows\/"\)===0\?"obs":"exrpt"\)==="own"/.test(S)&&/sy\.mode\[k\]!==subMode\(k\)/.test(S),"sync uses per-collection mode");

/* ---------- ៣) ផ្ទាំងផ្សេង ---------- */
ok(/ob\.r\.forEach\(function\(r,i\)\{\s*\n\s*if\(!obsVis\(r\)\)return;var d=odt\(i\)/.test(S),"dashboard upcoming uses obsVis");
ok(/data-o='"\+i\+"\|o'[^>]*>"\+oobs\(r\.o\)/.test(S)&&/data-f='o'[^>]*>"\+oobs\(r\.o\)/.test(S),"observer selects list supervisors only");
ok(AI.indexOf('FB.where("o","==",who.id)')<0&&AI.indexOf('FB.where("t","==",who.id)')>0,"pending listener: own query is t only");
ok(/var lead=obsLead\(\),rows=allRows\(\),tid=scopeTid\(lead,who\.id,S\.tid\)/.test(OA),"analytics scope from obsLead");

/* ---------- ៤) Rules ---------- */
var blk=grab(R,"match /obsrows/{id}","// =====================");
ok(!/isAdmin\(\)|isObsLead\(\)|resource\.data\.o\b/.test(blk),"obsrows: no Admin, role or observer-field access");
ok(/allow read: if isObsSup\(\) \|\| isOwner\(resource\.data\.t\);/.test(blk),"read: supervisor or observed teacher");
ok(/allow create: if isObsSup\(\) && obsStatusOk\(\);/.test(blk)&&/allow delete: if isObsSup\(\);/.test(blk),"create/delete: supervisor");
ok(/allow update: if obsStatusOk\(\) && \(isObsSup\(\)\s*\|\| \(isOwner\(resource\.data\.t\)[\s\S]*teacherNotesOnly\(\)\)\);/.test(blk),"update: supervisor, or observed teacher's limited fields");
ok((blk.match(/allow /g)||[]).length===4,"no extra allow line");
ok(/match \/exrpt\/\{id\} \{\s*allow read: if isAdmin\(\) \|\| isObsLead\(\)/.test(R)&&/function pgpLead\(\) \{ return isAdmin\(\) \|\| isObsLead\(\); \}/.test(R),"demonstration reports and p23 rules unchanged");

/* ---------- ៥) Worker ---------- */
var au=grab(W,"export async function authorize","/* ---------- ឯកជនភាព");
ok(/if \(!OBSUP\.includes\(me\.id\)\) throw new HttpError\(403, "not_observer"\);/.test(au),"worker: supervisors only");
ok(!/klead|role !== "admin"|row\.o/.test(au),"worker: no role, Admin or observer bypass");
ok(au.indexOf("OBSUP.includes")<au.indexOf('"obsrows/"'),"worker checks the person before reading the row");
print("obsaccess: checks "+n+" bad "+bad);
