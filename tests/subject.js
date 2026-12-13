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
who={id:"P2"};eq(viewSj(),"phys","own subject");ok(!sjAllows("p17")&&!sjAllows("p24")&&sjAllows("p5"),"gating");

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
SJ_MATH_PAGES.forEach(function(p){ok(CSS.indexOf("body.nomath [data-p="+p+"]")>=0&&CSS.indexOf("body.nomath [data-go="+p+"]")>=0,"css hides "+p)});
ok(H.indexOf('src="subject.js')<H.indexOf('src="script.js')&&H.indexOf('src="subject.js')>0,"load order");
["sj","sjView","pxSyncR","pxSyncP"].forEach(function(id){ok(H.indexOf('id="'+id+'"')>0,"#"+id)});
ok(/function mathTeacher\(\)/.test(R)&&(R.match(/mathTeacher\(\)/g)||[]).length>=6,"rules guard bank writes");
ok(C.indexOf('o.subj!=="math"')>0&&C.indexOf('"Rean Math Prime")')>0,"certificate brand");
/* sjApply ៖ ចេញពីផ្ទាំងគណិត · ម៉ាក · ប្រអប់ប្ដូរមុខវិជ្ជា */
var went=[],page="p17",els={".brand-name":{textContent:"Rean Math Prime"},".brand-sub-m":{textContent:"ប្រព័ន្ធគ្រូបង្រៀនគណិតវិទ្យា"}},cls={},sel={hidden:true,value:"",innerHTML:"",a:{},getAttribute:function(k){return this.a[k]},setAttribute:function(k,v){this.a[k]=v}};
var document={title:"Rean Math Prime",body:{classList:{toggle:function(k,v){cls[k]=v}}},querySelector:function(s){return els[s]||null},getElementById:function(i){return i==="sjView"?sel:null}};
rs={info:{school:"សាលា ក"},c:{}};function inf(){return rs.info}function curPage(){return page}function show(p){went.push(p)}
adm=false;sjPick="";who={id:"P2"};sjApply();
eq(went,["p0"],"gated page redirects");ok(cls.nomath===true&&sel.hidden,"nomath, no switcher");
eq(els[".brand-name"].textContent,"សាលា ក","brand = school");eq(document.title,"សាលា ក · រូបវិទ្យា","title");
went=[];who={id:"T001"};adm=true;sjApply();
eq(went,[],"math stays");eq(els[".brand-name"].textContent,"Rean Math Prime","math brand restored");eq(document.title,"Rean Math Prime","math title");ok(cls.nomath===false&&!sel.hidden,"admin sees switcher");
print("subject: checks "+n+" bad "+bad);
