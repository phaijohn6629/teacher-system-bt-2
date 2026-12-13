/* 🧪 សង្កេតថ្នាក់ ៖ មិនលុបឯកសារដោយស្ងាត់ · ផ្ទុកគ្រប់ឯកសារ · មិនសរសេរជួរដែលមិនបានប៉ះ · sc ជាអក្សរ · ឈ្មោះ→លេខគ្រូ · តម្រងអ្នកសង្កេត
   ដំណើរការ load()/flush()/renderO3() ពិតពី script.js ជាមួយ Firestore ក្លែង · jsc tests/obssync.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
load("subject.js");
var S=read("script.js"),OA=read("obsan.js");
function grab(a,b){var i=S.indexOf(a),j=S.indexOf(b,i+a.length);ok(i>=0&&j>i,"found block "+a);return S.slice(i,j)}

/* ---------- បរិស្ថានក្លែង ---------- */
var window=this,console={warn:function(){},error:function(){},log:function(){}};
var XM=[11,12,1,2,3,4,5,6,7,8,9,10],OC=eval(S.slice(S.indexOf("OC=[{")+3,S.indexOf("],OL=[")+1)),OL=["A","B","C","D"];
var data=[{id:"T001",name:"ផៃ ចន"},{id:"T002",name:"ម៉េត បញ្ញារិទ្ធ"},{id:"T005",name:"ជា អូនណេត"},{id:"T006",name:"សុខ ដារា"}];
var who={id:"T001",role:"admin",name:"ផៃ ចន"},sy,ob,oc=0,els={};
function isAdm(){return who.role==="admin"}function canK(){return isAdm()}
function jcl(x){return JSON.parse(JSON.stringify(x))}
function notify(){}function finishMig(){}function applyCloud(){}function srvOk(){return true}
function kn(v){return String(v).replace(/\d/g,function(d){return"០១២៣៤៥៦៧៨៩"[d]})}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function tn(id){var t=data.filter(function(x){return x.id===id})[0];return t?t.name:""}
function ss(a){return a.reduce(function(x,y){return x+y},0)}
function $(id){return els[id]||(els[id]={innerHTML:""})}
var LOG=[],FAILDEL=false;
window.db={};
window.FB={
  doc:function(db,c,id){return c+"/"+id},
  setDoc:async function(p,d){LOG.push(["set",p,jcl(d)])},
  updateDoc:async function(p,d){LOG.push(["update",p,jcl(d)])},
  deleteDoc:async function(p){if(FAILDEL)throw{code:"permission-denied"};LOG.push(["delete",p])}
};
eval(grab("function khNorm(v){","function normNames"));
eval(grab("var OBSUP=","/* ផ្នែកទី១ ដែលគ្រូត្រូវសង្កេត"));
eval(grab("var OBT=","function wkday"));
eval(grab("function defO()","function loadO()"));
eval(grab("function gs(i,g)","function oopts(").replace(/\/\* 🔖[\s\S]*$/,""));
eval(grab("/* 🔖 ទម្រង់ដែលបើក","function renderO(){"));
eval(grab("function obsSumIdx","$(\"o3t\").onclick"));
eval(grab("function obsRemove(i){","document.addEventListener"));
eval(grab("function sj(x){","var MAP={"));
var a=S.indexOf("  obs:{\n    /*")>=0?S.indexOf("  obs:{\n    /*"):S.indexOf("  obs:{\n    docs:");
eval("var MAP={"+S.slice(a,S.indexOf("\n  wr:{\n",a)).replace(/,\s*$/,"")+"};");
eval(grab("function subsFor(k)","function push(k)"));
eval(grab("async function flush(k)","function finishMig"));

function boot(cache,me){
  who=me||{id:"T001",role:"admin",name:"ផៃ ចន"};
  sy={dirty:{},busy:{},t:{},first:{obs:1},synced:{},cache:{obs:jcl(cache)},pending:{}};
  ob=defO();oc=0;ocId="";OBSBY="";LOG=[];FAILDEL=false;els={};
  MAP.obs.load(sy.cache.obs);
  Object.keys(cache).forEach(function(p){(sy.synced.obs||(sy.synced.obs={}))[p]=sj(cache[p])});
}
function at(id){var i=obsIdx(id);return i<0?null:ob.r[i]}
function sc33(v,k){var a=new Array(33).fill(null);for(var i=0;i<(k||33);i++)a[i]=v;return a}
function doc(o){return Object.assign({t:"T005",o:"T002",sub:"គណិតវិទ្យា",cl:"10A",tm:"",rm:"",n:"",ab:"",ch:"",ls:"",ct:"",dt:"2026-11-10",sc:sc33(4),cm:new Array(33).fill(""),g:["","","","","",""]},o||{})}
function cloud(){
  var c={"cfg/obs":{d:2,y:2026,th:[90,75,50]}};
  c["obsrows/r00"]=doc({t:"T006",o:"T001",dt:""});
  c["obsrows/r01"]={t:"T006",o:"T001"};                                   /* ជួរចាស់ខ្វះវាល */
  c["obsrows/r36"]=doc({dt:"2026-11-12"});                                 /* r36 គ្មាន x */
  c["obsrows/r41"]=doc({x:1,k:"r41",dt:"2026-11-13"});
  c["obsrows/onnet-2"]=doc({dt:"2026-11-14"});                             /* លេខដាក់ដោយដៃ គ្មាន x */
  c["obsrows/xnok"]=doc({x:1,dt:"2026-11-15"});                            /* x គ្មាន k */
  c["obsrows/xstr"]=doc({x:1,k:"xstr",dt:"2026-11-16",sc:JSON.stringify(sc33(5))});
  c["obsrows/xname"]=doc({x:1,k:"xname",dt:"2026-11-17",t:"គ្រូ ជា អូនណេត",o:"មេត បញ្ញារិទ្ធ"});
  return c;
}
var EXTRA=["r36","r41","onnet-2","xnok","xstr","xname"];

(async function(){
/* ---------- ១) ផ្ទុកគ្រប់ឯកសារ រក្សាលេខដើម ---------- */
boot(cloud());
EXTRA.forEach(function(id){ok(!!at(id)&&at(id).x===1&&at(id).k===id,"loaded as extra with its own id: "+id)});
ok(ob.r.length===36+EXTRA.length,"36 slots + extras, got "+ob.r.length);
var keys=Object.keys(MAP.obs.docs());
EXTRA.forEach(function(id){ok(keys.indexOf("obsrows/"+id)>=0,"document id preserved on save: "+id)});

/* ---------- ២) រក្សាទុកដោយមិនបានកែ → គ្មានការសរសេរ គ្មានការលុប ---------- */
await flush("obs");
eq(LOG,[],"nothing written or deleted when nothing was edited");

/* ---------- ៣) ជួរបាត់ពី memory ដោយមិនបានចុចលុប → មិនលុបក្នុង Cloud ---------- */
boot(cloud());ob.r.splice(obsIdx("r36"),1);ob.r.splice(obsIdx("onnet-2"),1);
await flush("obs");
eq(LOG,[],"a row missing from memory is never deleted");
boot(cloud());ob=defO();   /* សភាពអាក្រក់បំផុត៖ memory ត្រូវបានកំណត់ឡើងវិញ */
await flush("obs");
ok(!LOG.some(function(x){return x[0]==="delete"}),"even a reset memory deletes nothing");

/* ---------- ៤) លុបតាមប៊ូតុង → លុបតែមួយនោះ ---------- */
boot(cloud());obsOpen(obsIdx("xstr"));obsRemove(obsIdx("r41"));
ok(ocId==="xstr"&&orid(ob.r[oc],oc)==="xstr","open record unchanged after deleting another");
await flush("obs");
eq(LOG,[["delete","obsrows/r41"]],"explicit delete removes exactly that document");
LOG=[];await flush("obs");eq(LOG,[],"delete is not repeated");
boot(cloud());obsRemove(obsIdx("r41"));FAILDEL=true;await flush("obs");FAILDEL=false;await flush("obs");
eq(LOG,[],"a refused delete is not retried silently");

/* ---------- ៥) កែវាលមួយ → ផ្ញើតែវាលនោះ ---------- */
boot(cloud());at("r36").sc[0]=2;await flush("obs");
eq([LOG.length,LOG[0][0],LOG[0][1],Object.keys(LOG[0][2])],[1,"update","obsrows/r36",["sc"]],"one score edit = one partial update");
boot(cloud());at("r01").cl="11A";await flush("obs");
eq(LOG,[["update","obsrows/r01",{cl:"11A"}]],"legacy row: missing fields are not filled in");

/* ---------- ៦) sc ជាអក្សរ ---------- */
boot(cloud());
eq(at("xstr").sc.filter(function(v){return v===5}).length,33,"JSON-string scores are read");
at("xstr").g[0]="ល្អ";await flush("obs");
eq(Object.keys(LOG[0][2]),["g"],"editing notes leaves the stored string scores untouched");
boot(cloud());at("xstr").sc[0]=1;await flush("obs");
ok(LOG[0][2].sc.length===33&&LOG[0][2].sc[0]===1&&LOG[0][2].sc[32]===5,"editing one score keeps the other 32");
eq(normObsRow({sc:"5,4,,3"}).sc.slice(0,5),[5,4,null,3,null],"comma list");
eq(normObsRow({sc:JSON.stringify(JSON.stringify([3]))}).sc[0],3,"double-encoded");
eq(normObsRow({sc:'{"0":4,"2":"5"}'}).sc.slice(0,3),[4,null,5],"encoded object");
eq(normObsRow({sc:"abc"}).sc[0],null,"unreadable text gives no score");
eq(normObsRow({g:'["a","b"]'}).g.slice(0,2),["a","b"],"encoded notes");

/* ---------- ៧) ជួរថ្មី និងជួរកាលវិភាគដែលគ្មានក្នុង Cloud ---------- */
boot(cloud());ob.r.push(normObsRow({x:1,t:"T005",o:"T001",dt:"2026-11-20"}));var nid=ob.r[ob.r.length-1].k;await flush("obs");
eq([LOG.length,LOG[0][0],LOG[0][1]],[1,"set","obsrows/"+nid],"new row is created; untouched empty slots are not");
boot(cloud());ob.r[5].cl="12B";await flush("obs");
eq([LOG.length,LOG[0][0],LOG[0][1]],[1,"set","obsrows/r05"],"an edited empty slot is created");

/* ---------- ៨) គ្រូត្រូវសង្កេត ---------- */
var mineOnly={"obsrows/r36":cloud()["obsrows/r36"]};
boot(mineOnly,{id:"T005",role:"member",name:"ជា អូនណេត"});
await flush("obs");eq(LOG,[],"teacher: nothing written by just loading");
at("r36").g[2]="បាទ";at("r36").sc[0]=5;at("r36").x=1;await flush("obs");
eq([LOG.length,LOG[0][0],Object.keys(LOG[0][2])],[1,"update",["g"]],"teacher sends notes only");

/* ---------- ៩) ទម្រង់ដែលបើក តាមដានដោយលេខឯកសារ ---------- */
boot(cloud());obsOpen(obsIdx("r41"));var before=oc;
var c2=cloud();c2["obsrows/aaa"]=doc({x:1,k:"aaa",dt:"2026-11-01",t:"T006"});
sy.cache.obs=c2;MAP.obs.load(c2);
ok(obsIdx(ocId)!==before&&ob.r[obsIdx(ocId)].k==="r41","after another record syncs in, the open id still points at the same record");
ok(/var at=ocId\?obsIdx\(ocId\):oc/.test(S)&&/var t=e\.target,at=obsShown\(\)/.test(S),"form render and typing resolve by record id");
ok(/setAttribute\("data-rec",ocId\)\}\)/.test(S),"every form field carries the record id");
ok(!/data-o='"\+i\+"\|/.test(S),"schedule table no longer addresses rows by position");

/* ---------- ១០) ឈ្មោះ → លេខគ្រូ ---------- */
eq(["ម៉េត បញ្ញារិទ្ធ","មេត បញ្ញារិទ្ធ","ផៃ ចន","ភ័យ ចន","ផៃចន"," t002 ","T001"].map(obsTid),["T002","T002","T001","T001","T001","T002","T001"],"supervisor spellings");
eq(["ជា អូនណេត","គ្រូ ជា អូនណេត","ជា​អូនណេត","សុខ ដារា"].map(obsTid),["T005","T005","T005","T006"],"teacher names, prefix and zero-width space");
eq([obsTid("អ្នកណាមិនស្គាល់"),obsTid(""),obsTid(null),obsTid("constructor")],["អ្នកណាមិនស្គាល់","","","constructor"],"unknown values are kept, never guessed");
data.push({id:"T007",name:"សុខ ដារា"});eq(obsTid("សុខ ដារា"),"សុខ ដារា","two teachers with one name: no guess");data.pop();
ok(oopts(data,"មេត បញ្ញារិទ្ធ").indexOf("value='T002' selected")>0,"select shows the matched teacher");
ok(oopts(data,"X Y").indexOf("value='X Y' selected")>=0,"unknown value is shown, not replaced by the first teacher");
boot(cloud());await flush("obs");eq(LOG,[],"matching names writes nothing");
eq([at("xname").t,at("xname").o],["គ្រូ ជា អូនណេត","មេត បញ្ញារិទ្ធ"],"stored values unchanged");

/* ---------- ១១) តារាងសង្ខេប + ប៊ូតុងអ្នកសង្កេត ---------- */
function cells(name){var h=els.o3t.innerHTML,i=h.indexOf(">"+name+"</td>");ok(i>0,"summary row "+name);return h.slice(i,h.indexOf("</tr>",i)).match(/<td>[^<]*<\/td>/g).slice(0,3).map(function(x){return+x.replace(/<\/?td>/g,"")})}
boot(cloud());
renderO3();
eq(cells("ជា អូនណេត")[0],ob.r.filter(function(r){return obsTid(r.t)==="T005"}).length,"all: row saved with a name is counted");
eq(cells("ជា អូនណេត")[2],6,"all: six scored observations of this teacher");
OBSBY="T002";renderO3();
eq(cells("ជា អូនណេត")[2],6,"deputy filter keeps the six they observed (one saved by name)");
eq(cells("សុខ ដារា")[2],0,"deputy filter hides rows the head observed");
OBSBY="T001";renderO3();
eq([cells("ជា អូនណេត")[2],cells("សុខ ដារា")[2]],[0,1],"head filter");
var bar=els.o3by.innerHTML;
ok((bar.match(/class=an-pill /g)||[]).length===3&&bar.indexOf("an-filter")>0&&bar.indexOf("ទាំងអស់")>0&&bar.indexOf("ប្រធាន៖ ផៃ ចន")>0&&bar.indexOf("អនុប្រធាន៖ ម៉េត បញ្ញារិទ្ធ")>0,"three pills");
ok(bar.indexOf("data-oby='T001' aria-pressed=true")>0&&bar.indexOf("data-oby='' aria-pressed=false")>0,"pressed state");
ok(bar.indexOf("<span>"+kn(7)+"</span>")>0&&bar.indexOf("<span>"+kn(6)+"</span>")>0&&bar.indexOf("<span>"+kn(1)+"</span>")>0,"pill counts 7 / 1 / 6: "+bar);
who={id:"T005",role:"member",name:"x"};renderO3();
ok(els.o3by.innerHTML===""&&cells("ជា អូនណេត")[2]===5,"ordinary teacher: no pills, filter ignored, own rows by ID only (rules cannot give them the name-keyed one)");

/* ---------- ១២) វិភាគ (obsan.js) ---------- */
eval(OA.slice(OA.indexOf("/*@CORE*/"),OA.indexOf("/*@END*/")));
var rows=[{id:"a",t:"T005",o:"T001",d:"2026-11-01",sc:[4]},{id:"b",t:"T005",o:"T002",d:"2026-11-02",sc:[2]},{id:"c",t:"T006",o:"T002",d:"2026-11-03",sc:[3]}];
function ids(by){return filterRows(rows,{per:"all",by:by},function(){return 0}).map(function(r){return r.id})}
eq([ids(""),ids("T001"),ids("T002")],[["a","b","c"],["a"],["b","c"]],"analytics observer filter");
ok(/t:obsTid\(r\.t\),o:obsTid\(r\.o\)/.test(OA),"allRows matches names");
ok(/obsByPills\(by,/.test(OA)&&/hasAttribute\("data-oby"\)/.test(OA),"school view has the pills");

/* ---------- ១៣) ម៉េត បញ្ញារិទ្ធ (T002)៖ query → load → សង្ខេប → វិភាគ → រក្សាទុក ---------- */
var full=cloud();
full["obsrows/byhead"]=doc({x:1,k:"byhead",t:"T006",o:"T001",dt:"2026-11-18",sc:sc33(1)});
full["obsrows/ondep"]=doc({x:1,k:"ondep",t:"T002",o:"T001",dt:"2026-11-19",sc:sc33(3)});
var DEP={id:"T002",role:"member",name:"ម៉េត បញ្ញារិទ្ធ"};
who=DEP;
var qs=subsFor("obs").filter(function(s){return s.col}),got={};
Object.keys(full).forEach(function(p){if(p.indexOf("obsrows/")!==0)return;var d=full[p];
  qs.forEach(function(q){if(q["in"]?q["in"].indexOf(d[q.w])>=0:d[q.w]===who.id)got[p]=d})});
ok(qs.length===2&&!got["obsrows/byhead"]&&!got["obsrows/r00"]&&!!got["obsrows/ondep"]&&!!got["obsrows/r36"]&&!!got["obsrows/xname"],"deputy queries fetch own and observed rows only");
/* ទោះ cache ចាស់ក្នុងឧបករណ៍មានជួររបស់ប្រធាន ក៏មិនបង្ហាញ */
boot(full,DEP);
ok(!obsVis(at("byhead"))&&!obsVis(at("r00"))&&obsVis(at("ondep"))&&obsVis(at("r36"))&&obsVis(at("xname")),"head's rows hidden even if present in memory");
boot(got,DEP);OBSBY="T001";renderO3();
eq(els.o3by.innerHTML.indexOf("an-pill"),-1,"deputy: no pills");
ok(els.o3t.innerHTML.indexOf(">សុខ ដារា</td>")<0,"deputy summary does not list a teacher only the head observed");
eq([cells("ជា អូនណេត")[2],cells("ម៉េត បញ្ញារិទ្ធ")[2]],[6,1],"deputy summary: six they observed + the one on them; stale head filter ignored");
await flush("obs");eq(LOG,[],"deputy: loading writes nothing");
at("r36").sc[0]=1;at("ondep").sc[0]=1;at("ondep").g[2]="បាទ";await flush("obs");
eq(LOG.map(function(x){return[x[0],x[1],Object.keys(x[2]).join()]}).sort(),[["update","obsrows/ondep","g"],["update","obsrows/r36","sc"]],"deputy: scores own records; on the head's record sends notes only");
LOG=[];obsRemove(obsIdx("ondep"));obsRemove(obsIdx("r41"));await flush("obs");
eq(LOG,[["delete","obsrows/r41"]],"deputy can delete only own records");
ok(/if\(r&&!r\.hid&&obsVis\(r\)\)a\.push/.test(OA),"analytics rows are limited to visible records");
ok(/var head=obsAll\(\),by=tid\?"":head\?OBSBY:lead\?who\.id:""/.test(OA)&&/head&&!tid\?obsByPills/.test(OA),"analytics: deputy overview = own observations, no pills");

print("obssync: checks "+n+" bad "+bad);
})().catch(function(e){print("FAIL "+e+" "+(e&&e.stack));print("obssync: checks "+n+" bad "+(bad+1))});
