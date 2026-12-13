/* 🧪 មុខវិជ្ជា៖ subjOf · ការញែកតាមមុខវិជ្ជា · pxGroups/pxFill/pxSync · ពិន្ទុអតិបរមា · ដំណើរការ៖ jsc tests/subject.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
var window=this,who={id:"T001",role:"admin"},adm=true;
function isAdm(){return adm}
var data=[{id:"T001",name:"ក",rl:"ប្រធាន",sub:"គណិតវិទ្យា"},{id:"T002",name:"ខ",sj:"math"},{id:"P1",name:"គ",sj:"phys",rl:"ប្រធាន",sub:"គណិតវិទ្យា"},{id:"P2",name:"ឃ",sj:"phys"},{id:"X",name:"ង",sj:"__proto__"}];
load("stid.js");load("subject.js");
var S=read("script.js"),C=read("cert.js"),H=read("index.html"),CSS=read("style.css"),R=read("firestore.rules");
function blk(a,b){var i=S.indexOf(a),j=S.indexOf(b,i);ok(i>=0&&j>i,"block "+a);return S.slice(i,j)}

eq(["T001","T002","P1","X","nobody"].map(subjOf),["math","math","phys","math","math"],"subjOf default math");
eq(peers().map(function(t){return t.id}),["T001","T002","X"],"math view");
eq(sjPeers("phys").map(function(t){return t.id}),["P1","P2"],"phys");
eq(sjSub(data[0]),"គណិតវិទ្យា","math keeps sub");eq(sjSub({sub:"Mathematics"}),"Mathematics","custom math sub kept");eq(sjSub(data[2]),"រូបវិទ្យា","phys ignores old sub");
eq(sjGroup("math"),"ក្រុមបច្ចេកទេសគណិតវិទ្យា","math group text identical");eq(sjGroup("phys"),"ក្រុមបច្ចេកទេសរូបវិទ្យា","phys group");
eq(sjMx(12),0,"math → rs.mx");
SCFG={phys:{mx:{12:75},group:"ក្រុមរូប"}};
sjPick="phys";eq(viewSj(),"phys","admin switches view");eq(sjMx(12),75,"phys max");eq(sjMx(10),100,"phys default max");eq(sjGroup("phys"),"ក្រុមរូប","configured group");
eq(sjHead(),"គ","phys head");ok(sjSees("P2")&&!sjSees("T002")&&sjSees(""),"sjSees");
adm=false;who={id:"T002"};eq(viewSj(),"math","non-admin cannot switch");ok(sjAllows("p17"),"math pages open");
who={id:"P2"};eq(viewSj(),"phys","own subject");ok(!sjAllows("p24")&&sjAllows("p5")&&sjAllows("p17"),"gating");

/* ---------- pxGroups · pxFill · pxSync ---------- */
function pkey(n){return String(n||"").toUpperCase().replace(/\s+/g,"")}
function stu(name,sc){return{id:name,n:name,g:"ស្រី",a:[sc,"","","","",""],b:["","","","",""],ab:{0:[1,0,0]}}}
var rs,saved=0,note="",said=true;
function savR(){saved++}function notify(m){note=m}function teacherOf(id){return data.filter(function(x){return x.id===id})[0]||{}}
var rt="P2",rc=0;function canM(){return isAdm()||who.id===rt}function curCls(){return(rs.c[rt]||[])[rc]}
function confirm(){return said}function refreshView(){}
eval(blk("function pxGroups(","function renderPAll("));
function fresh(){rs={c:{T001:[{n:"10A",st:[stu("s1",9),stu("s2",8),stu("s3",7)]}],P1:[{n:"10 A",st:[stu("s1",5),stu("s2",4)]}],P2:[{n:"10A",st:[]}],T002:[{n:"10A",st:[]}]}};saved=0}
fresh();adm=true;who={id:"T001"};sjPick="";
var G=pxGroups();ok(G.length===1&&G[0].tot===3&&G[0].main.t==="T001"&&G[0].dup.length===1,"math groups never include phys");
G=pxGroups("phys");ok(G.length===1&&G[0].tot===2&&G[0].main.t==="P1","phys groups never include math");
adm=false;who={id:"P2"};pxFill("P2");
eq(rs.c.P2[0].st.length,2,"auto-fill from same subject only");eq(rs.c.P2[0].st[0].a,["","","","","",""],"empty scores");ok(!rs.c.P2[0].st[0].ab,"no absences");
eq(rs.c.T001[0].st[0].a[0],9,"math scores untouched");
fresh();rs.c.P1=[];pxFill("P2");eq(rs.c.P2[0].st.length,0,"no automatic cross-subject copy");
said=false;pxSync();eq(rs.c.P2[0].st.length,0,"sync cancelled");
said=true;pxSync();eq(rs.c.P2[0].st.length,3,"sync button pulls math roster");eq(rs.c.P2[0].st.map(function(s){return s.a.join("")+s.b.join("")}),["","",""],"sync: empty scores");
ok(saved===1&&rs.c.T001[0].st[0].a[0]===9,"source unchanged");
var before=JSON.stringify(rs);pxSync();eq(JSON.stringify(rs),before,"sync never touches a filled class");
rt="T002";pxSync();eq(rs.c.T002[0].st.length,0,"cannot sync another teacher's class");

/* ---------- wiring ---------- */
ok(S.indexOf('if(!sjAllows(p))p="p0"')>0,"show() gates");
SJ_MATH_PAGES.forEach(function(p){ok(CSS.indexOf("body.vnomath [data-p="+p+"]")>=0&&CSS.indexOf("body.vnomath [data-go="+p+"]")>=0,"css hides "+p)});
ok(H.indexOf('src="subject.js')<H.indexOf('src="script.js')&&H.indexOf('src="subject.js')>0,"load order");
["sj","sjView","pxSyncR","pxSyncP"].forEach(function(id){ok(H.indexOf('id="'+id+'"')>0,"#"+id)});
ok(/function mathTeacher\(\)/.test(R)&&(R.match(/mathTeacher\(\)/g)||[]).length>=6,"rules guard bank writes");
ok(C.indexOf('o.subj!=="math"')>0&&C.indexOf('"Rean Math Prime")')>0,"certificate brand");
/* sjApply ៖ ចេញពីផ្ទាំងគណិត · ម៉ាក · ប្រអប់ប្ដូរមុខវិជ្ជា */
var went=[],page="p24",els={".brand-name":{textContent:"Rean Math Prime"},".brand-sub-m":{textContent:"ប្រព័ន្ធគ្រូបង្រៀនគណិតវិទ្យា"}},cls={},sel={hidden:true,value:"",innerHTML:"",a:{},getAttribute:function(k){return this.a[k]},setAttribute:function(k,v){this.a[k]=v}};
var document={title:"Rean Math Prime",body:{classList:{toggle:function(k,v){cls[k]=v}}},querySelector:function(s){return els[s]||null},getElementById:function(i){return i==="sjView"?sel:null}};
rs={info:{school:"សាលា ក"},c:{}};function inf(){return rs.info}function curPage(){return page}function show(p){went.push(p)}
adm=false;sjPick="";who={id:"P2"};sjApply();
eq(went,["p0"],"gated page redirects");ok(cls.nomath===true&&sel.hidden,"nomath, no switcher");
eq(els[".brand-name"].textContent,"សាលា ក","brand = school");eq(document.title,"សាលា ក · រូបវិទ្យា","title");
went=[];who={id:"T001"};adm=true;sjApply();
eq(went,[],"math stays");
sjPick="phys";page="p21";sjApply();ok(went.join()==="p0"&&cls.vnomath===true&&cls.nomath===false,"admin viewing phys hides math pages");eq(sjPickT("T001"),"P1","picker stays in viewed subject");sjPick="";page="p24";went=[];sjApply();eq(els[".brand-name"].textContent,"Rean Math Prime","math brand restored");eq(document.title,"Rean Math Prime","math title");ok(cls.nomath===false&&!sel.hidden,"admin sees switcher");
/* ---------- តួនាទីក្រុម · ពិន្ទុតាមមុខវិជ្ជា ---------- */
data=[{id:"M1",sj:"math",rl:"ប្រធាន"},{id:"M2",rl:"អនុ\u200bប្រធាន"},{id:"M3"},{id:"K1",sj:"khmer",rl:"ប្រធាន"},{id:"K2",sj:"khmer",rl:"អនុប្រធាន"},{id:"K3",sj:"khmer"}];
adm=false;var can=function(i,rl){who={id:i,rl:rl};return["M3","K3"].map(function(x){return[canDept(x),canHead(x)]})};
eq(can("M1","ប្រធាន"),[[true,true],[false,false]],"math head");eq(can("K1","ប្រធាន"),[[false,false],[true,true]],"khmer head");
eq(can("K2","អនុប្រធាន"),[[false,false],[true,false]],"deputy: documents only");eq(can("K3","សមាជិក"),[[false,false],[false,false]],"member");
var DS=deptScopes(["M3"]);eq(Object.keys(DS.sc).sort(),["K1","K2"],"sc = non-math leads");eq(DS.sc.K2,["K1","K2","K3"],"sc scope");eq(DS.hd.M1,["M1","M2"],"hd skips admin");ok(!DS.hd.K2,"deputy not head");
eq(DS.dp.M2,["M1","M2","M3"],"dp = own subject, math included");eq(DS.dp.K2,["K1","K2","K3"],"dp khmer");ok(!DS.dp.M3&&!DS.dp.K3,"members have no dp");
var M=read("monthly.js");eval(M.slice(M.indexOf("var DEF="),M.indexOf("function gbadge(")));
var mc={n:"12A"},kc={n:"12B"},R0={a:10,t1:8,c:12,o:9},F0={a:20,t1:10};
rs={mx:{12:125},ms:{w:{a:.2,t:.1,h:.1,b:.2,c:.2,o:.2}},c:{M3:[mc],K3:[kc]}};SCFG={};adm=true;who={id:"M1"};sjPick="khmer";
eq(maxes(mc).T,125,"math max while viewing khmer");eq(maxes(mc).a,25,"math weights");eq(maxes(kc).T,100,"khmer max");eq(maxes(kc).a,15,"khmer ignores math weights");
var base=JSON.stringify(calc(mc,R0,F0));subjectConfig.khmer={calc:function(c,R,F,std){var o=std(c,R,F);o.tot=1;return o}};
eq(calc(kc,R0,F0).tot,1,"custom hook");eq(JSON.stringify(calc(mc,R0,F0)),base,"math unaffected by khmer hook");
subjectConfig.khmer={w:{a:.5}};eq(maxes(kc).a,50,"khmer weights");SCFG={khmer:{ms:{w:{a:.3}}}};eq(maxes(kc).a,30,"admin setting wins");eq(maxes(mc).a,25,"math unchanged");
ok((R.match(/inScope\('dp'/g)||[]).length===5,"rules dp: sched · lib · mt");
ok(R.indexOf("inScope('sc', tid)")>0&&R.indexOf("inScope('hd', tid)")>0,"rules scopes");
/* ---------- ⚙️ ផ្ទាំងកំណត់ការគិតពិន្ទុ (Admin) ---------- */
window.MSCFG=cfg;subjectConfig={};
var F={},warned="",put=0;function alert(m){warned=m}function esc(v){return String(v)}
var document={getElementById:function(i){return F[i]||(F[i]={value:""})}};
window.db={};window.FB={doc:function(){},setDoc:function(){put++;return Promise.resolve()}};
function form(k,w,gr,mx,unlock){F={sjcS:{value:k},sjcU:{checked:unlock}};warned="";
  ["a","t","h","b","c","o"].forEach(function(x,i){F["sjc_w_"+x]={value:String(w[i])}});
  gr.forEach(function(x,i){F["sjc_g_"+i]={value:String(x)}});
  [7,8,9,10,11,12].forEach(function(g){F["sjc_m_"+g]={value:mx[g]===undefined?"":String(mx[g])}})}
var W0=[15,15,15,15,20,20],G0=[90,80,70,60,50];
adm=true;who={id:"M1"};said=true;rs={mx:{12:125},c:{}};SCFG={};sjLoaded=true;saved=0;
form("math",[20,10,10,20,20,20],G0,{},false);ok(!sjPanelSave()&&!saved,"math locked");
form("math",W0,G0,{},true);ok(!sjPanelSave()&&!saved&&!rs.ms,"math unchanged → no write, blank max keeps");
form("math",W0,G0,{12:150},true);ok(sjPanelSave()&&rs.mx[12]===150&&!rs.ms&&saved===1&&!put,"math max only");
form("khmer",[15,15,15,15,20,10],G0,{},false);ok(!sjPanelSave()&&warned&&!put,"sum must be 100");
form("khmer",W0,[90,80,80,60,50],{},false);ok(!sjPanelSave()&&warned&&!put,"grades must descend");
form("khmer",[10,20,15,15,20,20],G0,{12:75},false);ok(sjPanelSave()&&put===1&&SCFG.khmer.mx[12]===75&&SCFG.khmer.ms.w.t===.2&&!SCFG.khmer.ms.gr&&rs.mx[12]===150&&!rs.ms,"khmer saved, math untouched");
form("khmer",[10,20,15,15,20,20],G0,{},false);ok(sjPanelSave()&&!("12" in SCFG.khmer.mx),"blank removes override");
sjLoaded=false;form("phys",[10,20,15,15,20,20],G0,{},false);ok(!sjPanelSave()&&!SCFG.phys,"no write before cloud load");
adm=false;sjLoaded=true;form("khmer",W0,G0,{12:60},false);ok(!sjPanelSave()&&sjPanel()==="","non-admin blocked");
ok(S.indexOf("sjPanelOpen()")>0&&M.indexOf("window.MSCFG=cfg")>0,"panel wiring");
/* ---------- 📋 កម្មវិធីសិក្សា៖ សិទ្ធិ · ញែកបន្ទាត់ · រំលងស្ទួន ---------- */
adm=false;who={id:"K3"};ok(!canSyl("khmer"),"member read-only");
who={id:"K1",rl:"ប្រធាន"};ok(canSyl("khmer")&&!canSyl("phys")&&!canSyl("math"),"head own subject only");
who={id:"K2",rl:"អនុ\u200bប្រធាន"};ok(canSyl("khmer"),"deputy");
who={id:"M1",rl:"ប្រធាន"};ok(!canSyl("math")&&!canSyl("khmer"),"math lead has no syllabus edit");
adm=true;ok(canSyl("chem")&&!canSyl("math"),"admin, never math");
var P=sylParse("ថ្នាក់ | ជំពូក | មេរៀន | ចំណងជើងរង\n10|C|L|S\nថ្នាក់ទី១១ | C | L\n12 | L\nC|L|S\nC|L\nL\n10||L|S\n6|C|L\n10|a|b|c|d\n10|C|",9);
eq(P.rows.map(function(r){return[r.g,r.c,r.n,r.s].join("/")}),["10/C/L/S","11/C/L/","12//L/","9/C/L/S","9/C/L/","9//L/","10//L/S"],"parse shapes");
eq(P.errs.map(function(e){return e.line}),[9,10,11],"bad lines");
eq(sylParse("C|L",0).errs.length,1,"no grade selected");
var old={"3":{n:"L",c:"C",s:["S"]}},M=sylMerge(old,sylParse("C|L|S\nC|L| s2\nC| l |s2\nL\nD|L\nC|N",9).rows);
eq([M.lessons,M.subs,M.dup],[2,1,3],"merge counts");
eq(M.ls["3"].s,["S","s2"],"sub-topics appended");eq([M.ls["4"],M.ls["5"]],[{n:"L",c:"D"},{n:"N",c:"C"}],"new lessons");
eq(old["3"].s,["S"],"input untouched");
ok(R.indexOf("isAdmin() || sylLead(request.resource.data.sj)")>0&&/function sylLead[\s\S]{0,200}'sc'/.test(R),"rules limit syllabus writes to leads");

print("subject: checks "+n+" bad "+bad);
