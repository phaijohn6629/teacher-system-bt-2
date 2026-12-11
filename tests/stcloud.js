/* 🧪 បង្ហោះលទ្ធផល + កូដសិស្ស ៖ stlink.js + stcloud.js (កូដពិត) ជាមួយ Firestore ក្លែងក្នុង memory · ដំណើរការ៖ jsc tests/stcloud.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
var window=this;
var console={warn:function(){}};
window.crypto={getRandomValues:function(a){for(var i=0;i<a.length;i++)a[i]=Math.floor(Math.random()*256);return a}};
load("stlink.js");load("stcloud.js");
var S=window.STL,C=window.STC;
function wait(p){var v,e,done=false;p.then(function(x){v=x;done=true},function(x){e=x;done=true});drainMicrotasks();if(!done)throw new Error("promise never settled");if(e)throw e;return v}
function fails(p){try{wait(p);return null}catch(e){return e}}

/* ---------- Firestore ក្លែង · ពិនិត្យទម្រង់ដូច firestore.rules · transaction ត្រូវអានមុនសរសេរ ---------- */
var DB={},LOG=[],FAIL=null;
function clone(o){return JSON.parse(JSON.stringify(o))}
function snap(path){var d=DB[path]?clone(DB[path]):null;return{exists:function(){return!!d},data:function(){return d}}}
function keys(o){return Object.keys(o).sort().join()}
function rules(path,before,after,all){
  var p=path.split("/"),col=p[0],id=p[1];
  if(col==="stkey"){
    if(keys(after)!=="j,o,r,u"||after.o!==id||after.j.length>=900000)return"stkey shape";
    if(after.r!==(before?before.r+1:1))return"stkey revision";
    return"";
  }
  if(col!=="stres")return"unknown collection "+col;
  if(before&&before.o!==after.o)return"owner changed";
  if(/^[A-HJ-NP-Z2-9]{10}$/.test(id))return keys(after)==="cls,months,name,o,u"&&after.name.length>0&&after.name.length<=100&&after.cls.length<=60?"":"head shape "+keys(after);
  if(/^[A-HJ-NP-Z2-9]{10}_\d{4}-(0[1-9]|1[0-2])$/.test(id)){
    var h=all["stres/"+id.split("_")[0]];
    if(keys(after)!=="j,mo,o,u"||after.mo!==id.split("_")[1]||after.j.length>=30000)return"month shape";
    return h&&h.o===after.o?"":"month without its own head";
  }
  return"bad id "+id;
}
function commit(ops){
  var next=clone(DB);
  ops.forEach(function(o){if(o[0]==="delete")delete next[o[1]];else if(o[0]==="update"){if(!next[o[1]])throw new Error("update missing "+o[1]);Object.assign(next[o[1]],clone(o[2]))}else next[o[1]]=clone(o[2])});
  ops.forEach(function(o){if(o[0]!=="delete"){var why=rules(o[1],DB[o[1]],next[o[1]],next);if(why)throw{code:"permission-denied",why:why+" "+o[1]}}});
  DB=next;ops.forEach(function(o){LOG.push(o[0]+" "+o[1])});
}
window.db={};
window.FB={
  doc:function(db,col,id){return col+"/"+id},
  getDoc:function(r){return Promise.resolve(snap(r))},
  runTransaction:function(db,fn){
    var ops=[],wrote=false;
    var tx={get:function(r){if(wrote)return Promise.reject(new Error("read after write in a transaction"));return Promise.resolve(snap(r))},
      set:function(r,v){wrote=true;ops.push(["set",r,v])},update:function(r,v){wrote=true;ops.push(["update",r,v])},delete:function(r){wrote=true;ops.push(["delete",r])}};
    return Promise.resolve().then(function(){return fn(tx)}).then(function(){
      if(FAIL&&ops.some(function(o){return FAIL(o[1])}))throw{code:"unavailable"};
      commit(ops);
    });
  }
};

/* ---------- កូដ ---------- */
var seen={};for(var i=0;i<500;i++){var c=C.newCode(seen);ok(/^[A-HJ-NP-Z2-9]{10}$/.test(c)&&!seen[c],"code "+c);seen[c]=1}
eq([S.ALPHA.length,/[O0I1]/.test(S.ALPHA)],[32,false],"32 symbols, no look-alikes");

/* ---------- ផ្គូផ្គងកូដ ---------- */
var seq=0;function make(){seq++;return("AAAAAAAAA"+S.ALPHA.charAt(seq%32)).slice(-9)+S.ALPHA.charAt(seq>>5)}
function run(K,cls,roster,extra){return C.assign(K,Object.assign({cls:cls,roster:roster,rosters:rostersOf(cls,roster),make:make},extra))}
function rostersOf(cls,roster){var o={},m=o[cls]={};roster.forEach(function(s){m[s.key]=s.name});return o}
function st(id,name,pk){return{key:id?"i:"+id:"n:"+name,name:name,pk:pk||[]}}
var K=C.parse("");
var r1=run(K,"10A",[st("1","ដារា"),st("2","សុខា"),st("","គ្មានអត្តលេខ")]);
eq([r1.created.length,Object.keys(r1.codes).length,r1.conflicts.length],[3,3,0],"new students get codes");
var dara=r1.codes["i:1"],sokha=r1.codes["i:2"],noid=r1.codes["n:គ្មានអត្តលេខ"];
var r2=run(K,"10A",[st("1","ដារា"),st("2","សុខា"),st("","គ្មានអត្តលេខ")]);
eq([r2.codes,r2.created.length,r2.changed],[r1.codes,0,false],"codes are permanent");
eq(run(C.copy(K),"10A",[st("1"," ដា រា ")]).codes["i:1"],dara,"spacing in a name is ignored");
var K2=C.copy(K),r3=run(K2,"10A",[st("11","ដារា",["i:1"]),st("2","សុខា"),st("7","គ្មានអត្តលេខ",["n:គ្មានអត្តលេខ"])]);
eq([r3.codes["i:11"],r3.codes["i:7"],r3.created.length],[dara,noid,0],"an edited ID, or an ID added later, keeps the code");
var K3=C.copy(K),other=[st("1","វណ្ណា")];
var dry=run(K3,"10A",other,{make:false});
eq([dry.codes["i:1"],dry.conflicts[0].old,dry.conflicts[0].name,dry.changed],[undefined,"ដារា","វណ្ណា",false],"same ID with another name is asked, never handed over");
eq(run(C.copy(K),"10A",other).codes,{},"unanswered conflict creates nothing");
eq(run(C.copy(K),"10A",other,{answers:{"i:1":true}}).codes["i:1"],dara,"teacher says same person");
var K4=C.copy(K),r4=run(K4,"10A",other,{answers:{"i:1":false}});
ok(r4.codes["i:1"]&&r4.codes["i:1"]!==dara&&K4.s[dara].n==="ដារា"&&K4.s[dara].k==="","teacher says another student → new code, old one detached");
eq(run(K4,"10A",other).codes["i:1"],r4.codes["i:1"],"and it stays that way");
eq(run(C.copy(K),"10B",[st("1","ដារា"),st("2","សុខា")]).codes,{"i:1":dara,"i:2":sokha},"a renamed class keeps codes (ID + name)");
ok(run(C.copy(K),"10B",[st("1","វណ្ណា")]).codes["i:1"]!==dara,"another class, same ID, other name → new code");
ok(run(C.copy(K),"10B",[st("","គ្មានអត្តលេខ")]).codes["n:គ្មានអត្តលេខ"]!==noid,"a name alone never moves a code between classes");
var both={"10A":{"i:1":"ដារា"},"10B":{"i:1":"ដារា"}};
ok(C.assign(C.copy(K),{cls:"10B",roster:[st("1","ដារា")],rosters:both,make:make}).codes["i:1"]!==dara,"still listed in the old class → separate code");
var K5=C.copy(K),swap=run(K5,"10A",[st("2","ដារា",["i:1"]),st("9","ថ្មី")]);
eq(swap.codes["i:2"],dara,"ID moved onto a former classmate's number follows the person, not the number");

/* ---------- ស្នាមម្រាមដៃ ---------- */
function rec(name,right,mo){return S.clean({v:1,name:name,cls:"10A",mo:mo||"2026-12",band:"avg",status:"x",pct:right*10,score:right+"/10",
  tests:[{kind:"តេស្តទី១",title:"t",right:right,total:10}],lessons:[{lesson:"L",right:right,total:10,rate:right*10,avg:50}],
  weak:[{lesson:"L",point:"P",right:right,total:10,state:"review",go:"g=10&l=11&v=5"}]})}
var a1=rec("ដារា",6),a2=rec("ដារា",6);a2.lessons[0].lesson="ឈ្មោះមេរៀនផ្សេង";a2.weak[0].point="";a2.status="y";
eq(C.hash(a1),C.hash(a2),"lesson names loaded later do not count as a score change");
ok(C.hash(a1)!==C.hash(rec("ដារា",7)),"a score change is detected");

/* ---------- បង្ហោះ ---------- */
var roster=[st("1","ដារា"),st("2","សុខា")],rosters=rostersOf("10A",roster);
function items(x,y,mo){return[{key:"i:1",rec:rec("ដារា",x,mo)},{key:"i:2",rec:rec("សុខា",y,mo)}]}
function args(mo,x,y){return{tid:"T1",cls:"10A",mo:mo,roster:roster,rosters:rosters,answers:{},items:items(x,y,mo)}}
function keysNow(){return wait(C.load("T1"))}
eq(C.status(keysNow(),"10A","2026-12",null,{}).state,"none","nothing published yet");
var ens=wait(C.ensure({tid:"T1",cls:"10A",roster:roster,rosters:rosters,answers:{}}));
var c1=ens.codes["i:1"],c2=ens.codes["i:2"];
ok(DB["stres/"+c1]&&DB["stres/"+c1].name==="ដារា"&&JSON.stringify(DB["stres/"+c1].months)==="{}","a printed code works before anything is published");
var before=LOG.length;wait(C.ensure({tid:"T1",cls:"10A",roster:roster,rosters:rosters,answers:{}}));
eq(LOG.length,before,"opening the code list again writes nothing");
var steps=[];
eq(wait(C.publish(args("2026-12",6,9),function(a,b){steps.push(a+"/"+b)})),2,"publish");
eq(steps,["1/2","2/2"],"progress");
eq([Object.keys(DB["stres/"+c1].months),DB["stres/"+c1+"_2026-12"].o,JSON.parse(DB["stres/"+c1+"_2026-12"].j).score],[["2026-12"],"T1","6/10"],"documents written");
ok(DB["stres/"+c1+"_2026-12"].j.indexOf("សុខា")<0,"a student's document holds nothing about classmates");
function codesOf(){return{"i:1":c1,"i:2":c2}}
eq([C.status(keysNow(),"10A","2026-12",items(6,9),codesOf()).state,C.status(keysNow(),"10A","2026-12",items(6,9),codesOf()).n],["ok",2],"published and unchanged");
var ch=C.status(keysNow(),"10A","2026-12",items(8,9),codesOf());
eq([ch.state,ch.diff],["changed",1],"scores changed since publishing");
eq(C.status(keysNow(),"10A","2026-12",items(6,9).concat([{key:"i:3",rec:rec("ថ្មី",5)}]),codesOf()).state,"changed","a new student counts as changed");
wait(C.publish(args("2026-12",8,9)));
eq([C.status(keysNow(),"10A","2026-12",items(8,9),codesOf()).state,JSON.parse(DB["stres/"+c1+"_2026-12"].j).score],["ok","8/10"],"publishing again updates in place");
wait(C.publish(args("2027-01",7,7)));
eq(Object.keys(DB["stres/"+c1].months).sort(),["2026-12","2027-01"],"a second month is added to the list");

/* ដាច់ពាក់កណ្ដាល */
FAIL=function(p){return p==="stres/"+c2+"_2027-02"};
ok(fails(C.publish(args("2027-02",5,5))),"a failed write is reported");
FAIL=null;
eq(C.status(keysNow(),"10A","2027-02",items(5,5,"2027-02"),codesOf()).state,"partial","a half publish is shown as unfinished");
wait(C.publish(args("2027-02",5,5)));
eq(C.status(keysNow(),"10A","2027-02",items(5,5,"2027-02"),codesOf()).state,"ok","publishing again completes it");

/* ---------- ដកការបង្ហោះ ---------- */
eq(wait(C.unpublish("T1","10A","2027-02")),2,"unpublish");
ok(!DB["stres/"+c1+"_2027-02"]&&!DB["stres/"+c2+"_2027-02"]&&!("2027-02"in DB["stres/"+c1].months),"month removed from documents and list");
ok(DB["stres/"+c1+"_2026-12"]&&C.status(keysNow(),"10A","2027-02",null,{}).state==="none"&&C.status(keysNow(),"10A","2026-12",null,{}).state==="ok","other months stay");

/* ---------- កូដថ្មី ---------- */
var re=wait(C.reissue("T1",c1)),nc=re.code;
ok(re.copied&&re.oldGone&&nc!==c1,"new code issued");
eq(Object.keys(DB).filter(function(k){return k.indexOf(c1)>=0}),[],"every document of the old code is gone");
eq([Object.keys(DB["stres/"+nc].months).sort(),JSON.parse(DB["stres/"+nc+"_2026-12"].j).score],[["2026-12","2027-01"],"8/10"],"published months move to the new code");
var after=keysNow();
eq([after.x,!!after.s[c1],C.status(after,"10A","2026-12",items(8,9),{"i:1":nc,"i:2":c2}).state],[[],false,"ok"],"status follows the new code");
/* លុបកូដចាស់មិនបាន → ចងចាំ ហើយសាកម្ដងទៀត */
FAIL=function(p){return p==="stres/"+nc};
var re2=wait(C.reissue("T1",nc));
FAIL=null;
ok(!re2.oldGone&&DB["stres/"+nc]&&keysNow().x.indexOf(nc)>=0,"a failed delete is remembered");
wait(C.ensure({tid:"T1",cls:"10A",roster:roster,rosters:rosters,answers:{}}));
ok(!DB["stres/"+nc]&&!DB["stres/"+nc+"_2026-12"]&&keysNow().x.length===0,"and retried next time");

/* ឈ្មោះកែ → head ត្រូវកែតាម */
var renamed=[st("1","ដារា"),st("2","សុខា ថ្មី",[])];
wait(C.ensure({tid:"T1",cls:"10A",roster:renamed,rosters:rostersOf("10A",renamed),answers:{"i:2":true}}));
eq(DB["stres/"+c2].name,"សុខា ថ្មី","a corrected name reaches the student's document");
ok(fails(C.publish({tid:"T1",cls:"10A",mo:"2027-03",roster:roster.slice(0,1),rosters:rosters,answers:{},items:items(1,1,"2027-03")})).code==="roster","roster changed mid-publish → stop, nothing half-labelled");

/* ---------- ក្រដាសកូដ ---------- */
var list=[];for(var q=0;q<23;q++)list.push({name:q?"សិស្ស"+q:"<img src=x onerror=alert(1)>",code:C.newCode({}),qr:q===1?"x' onerror='y":"data:image/png;base64,AAAA"});
var H=C.slipsHtml({school:"<b>s</b>",cls:"10A",url:"https://example.org/student.html",list:list});
eq([H.split("anr-slips").length-1,H.split("class=sl-c").length-1],[3,23],"10 slips a page");
ok(H.indexOf(S.fmtCode(list[0].code))>=0&&H.indexOf("<img src=x")<0&&H.indexOf("<b>s</b>")<0&&H.indexOf("onerror='y")<0,"code shown, all text and images escaped");

/* ---------- firestore.rules មានវាលដដែល ---------- */
var R=read("firestore.rules");
["hasOnly(['o','j','r','u'])","hasOnly(['o','name','cls','months','u'])","hasOnly(['o','mo','j','u'])","match /stkey/{tid}","match /stres/{id}","allow get: if true;"].forEach(function(x){ok(R.indexOf(x)>=0,"rules contain "+x)});
var block=R.slice(R.indexOf("match /stres/{id}"));block=block.slice(0,block.indexOf("}\n")+1);
ok(/allow list: if isAdmin\(\) \|\| \(active\(\) && resource\.data\.o == myId\(\)\);/.test(block),"students cannot list results");
eq(JSON.parse(read("firebase.json")),{firestore:{rules:"firestore.rules"}},"firebase.json");

print("stcloud checks "+n+" bad "+bad);
