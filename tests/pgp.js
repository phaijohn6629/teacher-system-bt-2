/* 🧪 ផែនការ/កំណត់ត្រាគន្លងអាជីព (pgp.js · Admin) · ដំណើរការ៖ jsc tests/pgp.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var P=read("pgp.js"),S=read("script.js"),R=read("firestore.rules"),H=read("index.html"),G=read(".gitignore");
eval(P.slice(P.indexOf("/*@CORE*/"),P.indexOf("/*@END*/")));
/* ទម្រង់ផ្លូវការ */
ok(REFL.length===8&&REFL.map(function(r){return r[1]}).join()==="1a,1b,2a,2b,3a,3b,3c,3d","8 questions");
ok(STR.length===26&&STR_ID[0]==="s01"&&STR_ID[25]==="s26","26 strengths");
ok(SKL.length===13&&SKL_ID[11]===SKL_SUB,"13 skills, #12 has subject");
ok(STR[0]==="ការរៀបចំ"&&STR[25]==="ការផលិតកិច្ចការសិស្ស/កសាងធនាគារសំណួរ"&&SKL[12]==="ការជួយសិស្សត្រូវការជំនួយពិសេស","wording ends");
/* ទិន្នន័យ */
var b=blank({name:"គ្រូ ក",subject:"គណិតវិទ្យា"});
ok(b.goals.length===3&&b.log.g1.length===1&&b.log.g3.length===1,"3 goals, 1 entry each");
ok(b.sign.leftTitle===D_HEAD&&b.sign.agreeTitle===D_MGMT&&b.sign.logTitle===D_MGMT,"default titles");
ok(b.skillSubject==="គណិតវិទ្យា"&&!b.sign.showSig,"subject default, signature off");
ok(JSON.stringify(clean(b))===JSON.stringify(b),"clean is stable");
var c=clean({skills:["k01","k02","k02","zz","k03","k04"],strengths:["s02","s99"],goals:[{score:15},{score:"7"},{score:0}],log:{g1:[{score:11,date:"2026-13-01",url:" https://a.com/x "}]},sign:{leftTitle:"",showSig:"yes"},info:{age:"3x5",gender:"Z"},extra:1});
ok(c.skills.join()==="k01,k02,k03","skills unique, known, max 3");
ok(c.strengths.join()==="s02","unknown strength dropped");
ok(c.goals[0].score===null&&c.goals[1].score===7&&c.goals[2].score===0,"score range");
ok(c.log.g1[0].score===null&&c.log.g1[0].date===""&&c.log.g1[0].url==="https://a.com/x","entry cleaned");
ok(c.sign.leftTitle===""&&c.sign.leftSub===""&&c.sign.showSig===false,"emptied title stays empty");
ok(b.sign.leftSub===D_SUB&&b.sign.leftName===""&&D_HEAD.indexOf("ជ.")===0,"reviewer: deputy title + subtitle, no name");
var og=clean({sign:{leftTitle:D_HEAD_OLD}}).sign,cu=clean({sign:{leftTitle:"x"}}).sign;
ok(og.leftTitle===D_HEAD&&og.leftSub===D_SUB&&cu.leftTitle==="x"&&cu.leftSub==="","old default upgraded, custom title kept");
ok(clean({sign:{leftTitle:D_HEAD_OLD,leftSub:""}}).sign.leftTitle===D_HEAD_OLD,"new data never rewritten");
ok(c.info.age==="35"&&c.info.gender===""&&!("extra" in c),"info cleaned");
ok(pct(7)===70&&pct(0)===0&&pct(10)===100&&pct(null)===null&&pct("")===null,"percent = score*10");
ok(okLink("https://drive.google.com/x?a=1&b=2")&&!okLink("http://a.com")&&!okLink("javascript:alert(1)")&&!okLink("https://a.com/'onerror=")&&!okLink("https://nodot"),"https only");
ok(latest([{score:3,date:"2026-12-01"},{score:8,date:"2026-11-01"},{score:null,date:"2027-01-01"}])===3,"latest by date");
ok(latest([{score:2,date:""},{score:5,date:""}])===5&&latest([{score:null,date:""}])===null,"latest without date");
/* ចម្លងឆ្នាំថ្មី */
var s=blank({name:"ក"});s.reflect["1a"]="x";s.goals[0].text="goal";s.goals[0].score=6;s.goals[0].before="p";s.skills=["k01"];s.strengths=["s01"];
s.log.g1=[entry({date:"2026-12-01",act:"a",url:"https://a.com/1"}),entry({act:"b"})];s.sign.date="2026-12-01";s.sign.logDate="2027-01-01";
var keep=JSON.stringify(s),d=dup(s);
ok(JSON.stringify(s)===keep,"source untouched");
ok(d.reflect["1a"]==="x"&&d.goals[0].text==="goal"&&d.goals[0].before==="p"&&d.skills[0]==="k01"&&d.strengths[0]==="s01","content copied");
ok(d.goals[0].score===null&&d.log.g1.length===1&&entryEmpty(d.log.g1[0])&&!d.sign.date&&!d.sign.logDate,"progress reset");
/* នាំចូល */
var ex=exportObj("T001",{"2026":s},"x"),r=parseImport(JSON.parse(JSON.stringify(ex)),"T001");
ok(r.list.length===1&&JSON.stringify(r.list[0].data)===JSON.stringify(clean(s)),"export → import round trip");
r=parseImport({cloud:{pgp:{T001_2026:{o:"T001",y:"2026",j:JSON.stringify(s)},T002_2026:{o:"T002",y:"2027",j:"{}"},T001_bad:{o:"T001",y:"x",j:"{}"},T001_2028:{o:"T001",y:"2028",j:"{"}}}},"T001");
ok(r.list.length===1&&r.list[0].y==="2026","full backup: own valid docs only");
ok(parseImport({teachers:[]},"T001")===null&&parseImport(null,"T001")===null,"foreign file rejected");
/* ឯកសារបោះពុម្ព */
var evil=blank({name:"<img src=x onerror=alert(1)>"});evil.reflect["1a"]="<script>";evil.goals[0].text="</div><b>";evil.sign.leftTitle="<i>";evil.log.g1[0].act="<u>";evil.log.g1[0].url="https://a.com/?q=1&x=2";
var ph=planHtml(evil,"2026",{}),lp=logParts(evil,"2026",0,{qr:{"https://a.com/?q=1&x=2":"x' onerror='y"}}),lh=lp.head+lp.entries.join("")+lp.tail;
ok(ph.indexOf("<img")<0&&ph.indexOf("<script")<0&&ph.indexOf("<i>")<0&&lh.indexOf("<u>")<0,"user text escaped");
ok(lh.indexOf("onerror='y")<0&&lh.indexOf("q=1&amp;x=2")>0,"bad QR data dropped, link escaped");
ph=planHtml(s,"2026",{sig:"data:image/png;base64,AAAA"});
ok(ph.indexOf(T_PLAN)>0&&ph.indexOf("ឆ្នាំសិក្សា ២០២៦ - ២០២៧")>0,"title and year");
ok(REFL.every(function(q){return ph.indexOf(q[2])>0})&&ph.indexOf(STR_Q)>0&&ph.indexOf(SKL_Q)>0,"all prompts");
ok((ph.match(/class='pgp-ck/g)||[]).length===39&&(ph.match(/class='pgp-ck on'/g)||[]).length===2,"39 tick items, 2 on");
ok([L_SEEN,L_AGREE,L_MAKER,D_HEAD,D_MGMT,"រាជធានីភ្នំពេញ"].every(function(t){return ph.indexOf(t)>0}),"plan signature blocks");
ok(ph.indexOf("data:image")<0,"signature image off by default");
var sg=ph.slice(ph.indexOf("<div class=pgp-sign>"));
var iA=sg.indexOf("pgp-agree"),iR=sg.indexOf("pgp-review"),iM=sg.indexOf("pgp-right");
ok(iA>0&&iA<iR&&iR<iM,"stair order: approver left, reviewer middle, maker right");
ok(sg.indexOf("<div>"+L_SEEN+"</div><div class=pgp-mu>"+D_HEAD+"</div></div>")>0&&sg.indexOf(D_SUB)<0,"reviewer lines, no subtitle");
ok(sg.indexOf("<div>"+L_AGREE+"</div><div class=pgp-mu>"+D_MGMT+"</div>")>0&&(sg.match(/pgp-nm/g)||[]).length===1,"only the maker has a name row");
var sn=blank({name:"គ្រូ ខ"});sn.sign.leftName="ឈ្មោះអ្នកពិនិត្យ";var snh=planHtml(sn,"2026",{});
ok(snh.indexOf("ឈ្មោះអ្នកពិនិត្យ")<0&&snh.indexOf("<div class='pgp-nm pgp-mu'>គ្រូ ខ</div>")>0,"plan prints only the maker's name");
ok(P.indexOf('inp("sign.leftName"')<0&&P.indexOf('inp("sign.leftSub"')<0,"unused reviewer fields removed");
/* បំពេញទំព័រ */
var sp=function(x,rem){return x==="B"&&rem>=20?[["B1",rem],["B2",60-rem]]:null};
var F=fill(100,["A","B","C"],[70,60,50],sp);
ok(F.list.join()==="A,B1,B2,C"&&F.hs.join()==="70,30,30,50"&&JSON.stringify(paginate(100,0,0,F.hs,0).pages)==="[[0,1],[2,3]]","split block fills the page");
ok(fill(100,["A","C"],[70,60],sp).list.join()==="A,C","unsplittable block moves whole");
var GL=[[0,1]];GL.list=["<i1>","<i2>"];ok(planHtml(blank({}),"2026",{tall:true},[GL,[[0]]]).indexOf("<div class=pgp-sheet><i1><i2></div>")>0&&planHtml(blank({}),"2026",{tall:true}).indexOf("pgp-plan pgp-tall")>0,"split list and tall frame used");
/* ចន្លោះបន្ថែមទំព័រគោលដៅ/ផែនការ */
ok(airFor(1000,10)===AIR_MAX&&airFor(25,10)===2.5&&airFor(19.9,10)===1.9&&airFor(0,10)===0&&airFor(-5,10)===0&&airFor(50,0)===0,"extra spacing never exceeds free room");
var AP=[[0],[1]];AP.list=["<i1>","<i2>"];AP.air=2.5;var ah=planHtml(blank({}),"2026",{},[AP,[[0]]]);
ok(ah.indexOf("<div class=pgp-sheet><i1></div><div class=pgp-sheet style='--pgp-air:2.5mm'><i2></div>")>0&&ah.split("--pgp-air").length===2,"extra spacing only on the last sheet of part 1");
/* ចន្លោះទំព័រតារាងភាពខ្លាំង · គោលដៅទី១ ចាប់ផ្ដើមទំព័រថ្មី */
ok(roomFor(function(){return true})===1&&roomFor(function(){return false})===0&&roomFor(function(k){return k<=.47})===.45,"table page room: largest step that fits");
var RL=["<p>","<table class=pgp-st3>","<p>","<div class=pgp-goal>","<div class=pgp-goal>","<div class=pgp-skills>"],RH=[90,50,20,20,70,20];
ok(JSON.stringify(breakBeforeGoal([[0],[1,2,3],[4,5]],RL,RH,100))==="[[0],[1,2],[3,4],[5]]","goal 1 leaves the table page, the rest is paged again");
ok(JSON.stringify(breakBeforeGoal([[0],[1,2],[3,4,5]],RL,RH,100))==="[[0],[1,2],[3,4,5]]","goal 1 already on a new page: unchanged");
var RM=[[0],[1]];RM.list=["<i1>","<i2>"];RM.room=.5;RM.roomAt=0;var rh=planHtml(blank({}),"2026",{},[RM,[[0]]]);
ok(rh.indexOf("<div class='pgp-sheet pgp-roomy' style='--pgp-room:0.5'><i1></div><div class=pgp-sheet><i2>")>0,"room only on the table sheet");
RM.lv="pgp-t1";ok(planHtml(blank({}),"2026",{},[RM,[[0]]]).indexOf("<div class='pgp-sheet pgp-roomy pgp-t1' style='--pgp-room:0.5'><i1>")>0,"room keeps the type level");
/* កម្រិតអក្សរ */
var fake=function(c){return function(lv){return new Array(c[PLAN_LV.indexOf(lv)])}};
ok(fitLevel(4,fake([4,4,4])).lv===""&&fitLevel(4,fake([5,4,4])).lv==="pgp-t1"&&fitLevel(1,fake([2,2,1])).lv==="pgp-t2","fit: loosest level reaching the target");
ok(fitLevel(1,fake([3,3,3])).lv===""&&fitLevel(1,fake([3,2,2])).lv==="pgp-t1","fit: shrink only when it saves a page");
var T1=[[0]];T1.lv="pgp-t1";ok(planHtml(blank({}),"2026",{},[[[0]],T1]).split("<div class='pgp-sheet pgp-t1'>").length===2,"level class on that part only");
s.sign.showSig=true;ok(planHtml(s,"2026",{sig:"data:image/png;base64,AAAA"}).indexOf("data:image/png;base64,AAAA")>0,"signature image on");
lp=logParts(s,"2026",0,{});
ok(lp.head.indexOf(T_LOG)>0&&lp.entries.length===2&&lp.tail.indexOf(L_AGREE)<0&&lp.tail.indexOf(L_MAKER)>0,"log: 2 signers");
ok(lp.entries[0].indexOf(L_ACT)>0&&lp.entries[0].indexOf(L_NOTE)>0&&lp.entries[0].indexOf("pgp-ev")>0&&lp.entries[1].indexOf("pgp-ev")<0,"evidence box only with link");
s.log.g1[0].score=7;ok(logParts(s,"2026",0,{}).tail.indexOf("សម្រេចបាន ៧០%")>0,"percent shown");
/* ចែកសន្លឹក */
function pg(hs,t){return JSON.stringify(paginate(100,30,10,hs,t).pages)}
ok(pg([40],20)==="[[0]]","one entry one page");
ok(pg([60],20)==="[[0],[]]","single tall entry → signature to next sheet");
ok(pg([30,30,30],20)==="[[0,1],[2]]","overflow continues");
ok(pg([30,30],20)==="[[0],[1]]","signature never alone when an entry can move");
ok(pg([300],20)==="[[0]]","oversize entry flows, signature follows it");
/* ផែនការចែកសន្លឹកច្បាស់លាស់៖ ២ ផ្នែក · ហត្ថលេខាតែមួយ ក្នុងសន្លឹកចុងក្រោយ */
var PP=planParts(blank({}),"2026",{});
ok(PP.groups.map(function(g){return g.length}).join()==="22,12","plan blocks");
var bp=paginate(100,0,0,[60,20,20,40,30,30,30,30],45).pages;
ok(JSON.stringify(bp)==="[[0,1,2],[3,4,5],[6],[7]]","plan: signature moves together with last block");
var lh2=planHtml(blank({}),"2026",{},[[[0,1],[2],[3]],[[0,1],[2]]]),last=lh2.slice(lh2.lastIndexOf("<div class=pgp-sheet>"));
ok(lh2.split("<div class=pgp-sheet>").length===6&&lh2.split("<div class=pgp-sign>").length===2&&last.indexOf("<div class=pgp-sign>")>0,"one sheet per page, one signature on the last");
var all=planHtml(blank({}),"2026",{});
ok([INTRO,FEEL_H,FEEL_P,FEEL_NOW,GOAL_H,LEVEL_NOTE,STRAT_P,SKL_LIST,NOTE["1a"],NOTE["2a"],LEAD["3d"]].concat(STR_AFTER,GOAL_P,CLOSE).every(function(x){return all.indexOf(x)>0}),"official wording");
ok((all.match(/<tr>/g)||[]).length===9&&(all.match(/<td>/g)||[]).length===27&&all.indexOf("<td><div class=pgp-blank>")>0,"strength table 9 x 3");
var mb=blank({});mb.reflect["1a"]="• a\n\n- b\nc";var mp=planParts(mb,"2026",{}).groups[0];
ok(mp.length===24&&mp[2].indexOf("<div class=pgp-li>a</div>")>0&&mp[3]==="<div class=pgp-li>b</div>","answer lines become bullets that can flow");
/* ឡូហ្គោក្រសួងនៅក្បាលឯកសារ */
var LG={logo:"data:image/jpeg;base64,AAAA"},lg=logParts(s,"2026",0,LG);
ok(planHtml(s,"2026",LG).split("class=pgp-logo").length===2&&lg.head.indexOf("class=pgp-logo")<lg.head.indexOf(T_LOG)&&lg.head.indexOf("class=pgp-logo")>0,"logo in plan and log header");
ok(lg.cont.indexOf("pgp-logo")<0&&planHtml(s,"2026",{}).indexOf("pgp-logo")<0&&planHtml(s,"2026",{logo:"x' onerror='y"}).indexOf("onerror")<0,"no logo on continuation, bad data dropped");
ok(P.indexOf('LOGO_URL="logo-moeys.jpg"')>0&&/var w=\[prepLogo\(\)/.test(P),"print waits for logo");
/* ការតភ្ជាប់ · សិទ្ធិ · ឯកជនភាព */
ok(H.indexOf('<section id="p23" hidden></section>')>0&&H.indexOf('data-p="p23"')<0&&H.indexOf("pgp.js")<0,"index: empty section, no static menu or script");
ok(/function pgpMount\(\)\{[\s\S]{0,120}if\(!careerUser\(\)\)\{/.test(S)&&/LAZY\.pgp=careerOwn\(\)\?\["pgplead\.js\?v=\d+","pgp\.js\?v=\d+"\]:\["pgplead\.js\?v=\d+"\];/.test(S),"mount: every teacher gets pgplead.js, personal plan file only for the owner");
ok(S.indexOf('var CAREER_HEAD="T001";')>0&&S.indexOf('function careerOwn(){return careerUser()&&isAdm()&&who.id===CAREER_HEAD}')>0&&S.indexOf('function careerUser(){return !!(who&&who.role!=="monitor")}')>0,"personal plan: T001 only · monitors excluded");
ok(P.indexOf('function adm(){return typeof isAdm==="function"&&isAdm()&&!!who&&who.id==="T001"}')>0,"pgp.js refuses to paint for anyone but T001");
ok(!/var LAZY=\{[^\n]*pgp/.test(S)&&!/var SNG=[^\n]*p23/.test(S)&&!/var FN=[^\n]*p23/.test(S),"not in static lists");
ok(S.indexOf('if(p==="p23"&&!careerUser())p="p0"')>0,"show() guard");
ok(!/var BK[CB]=\[[^\]]*"pgp"/.test(S)&&S.indexOf('one("pgp",A.query(A.collection(adb,"pgp"),A.where("o","==",who.id)))')>0,"backup uses owner query");
var rb=R.slice(R.indexOf("match /pgp/{id}"),R.indexOf("function careerHead()"));
var al=rb.match(/allow [^;]+;/g)||[];
ok(al.length===5&&al.every(function(a){return a.indexOf("isAdmin()")>0&&a.indexOf("myId()")>0}),"every pgp rule: Admin + own");
ok(G.indexOf("rean-pgp-*.json")>=0,"export files ignored by git");
/* ===== 📥💬 ផ្ទាំងក្រុមបច្ចេកទេស (pgplead.js) ===== */
var Q=read("pgplead.js");
(function(){
eval(Q.slice(Q.indexOf("/*@CORE*/"),Q.indexOf("/*@END*/")));
ok(ST1.map(function(x){return x[1]}).join()==="មិនទាន់ដាក់,ពិនិត្យរួច-ស្នើកែសម្រួល,សម្រេចឯកភាព"&&ST2.map(function(x){return x[1]}).join()==="មិនទាន់កែ,កែសម្រួលរួច-ឯកភាព","status wording");
ok(CHIPS.map(function(c){return c[2].length}).join()==="2,4,2","8 quick phrases in 3 groups");
var cr=cleanRow({s1:"zz",s2:"rev",d1:"2026-13-01",d2:"2026-12-05",note:new Array(999).join("a"),x:1});
ok(cr.s1===""&&cr.s2===""&&cr.d1===""&&cr.d2==="2026-12-05"&&cr.note.length===MAX.note&&!("x" in cr),"row cleaned");
var rw=listRows([{id:"T1",name:"ក"},{id:"T2",name:"ខ"}],{T2:{s1:"ok"},x_abcd:{nm:"គ",s1:"rev"}});
ok(rw.map(function(x){return x.nm}).join()==="ក,ខ,គ"&&rw[2].man&&!rw[0].man,"teacher list first, added names after");
var sm=summary(rw);ok(sm.all===3&&sm.ok===1&&sm.rev===1&&sm.none===1,"summary");
ok(state(cleanRow({s1:"rev",s2:"ok"}))==="ok"&&match(rw[2],"គ","")&&!match(rw[2],"ក",""),"state and search");
ok(JSON.stringify(cleanLg(null))==='{"s":"","n":0,"d":"","note":""}'&&cleanLg('{"s":"ok","n":500,"d":"2026-12-01"}').n===99&&cleanLg({s:"zz",n:-3,d:"x"}).s===""&&cleanLg({n:-3}).n===0,"lg cleaned");
var fr=listRows([{id:"T1",name:"ក"},{id:"T2",name:"ខ"},{id:"T3",name:"គ"}],{T1:{s1:"ok"},T2:{s1:"rev"},summary:{},hidden:{}},{T1:{s:"ok"},T2:{s:"more"}},conCounts([{t:"T1",date:"2026-11-01"},{t:"T1",date:"2026-12-01"}]));
ok(fr.length===3&&fr[0].con.n===2&&fr[0].con.last==="2026-12-01","summary doc is never a row · consultations counted from records");
var pick=function(f){return fr.filter(function(x){return match(x,"",f)}).map(function(x){return x.t}).join()};
ok(pick("")==="T1,T2,T3"&&pick("noplan")==="T3"&&pick("norec")==="T3"&&pick("nocon")==="T2,T3"&&pick("done")==="T1","filters");
ok(JSON.stringify(stats(fr))==='{"all":3,"plan":{"ok":1,"rev":1,"none":1},"rec":{"ok":1,"more":1,"none":1},"con":{"done":1,"times":2}}'&&JSON.stringify(cleanStats(JSON.stringify(stats(fr))))===JSON.stringify(stats(fr))&&cleanStats("x")===null,"totals");
var pe={row:cleanRow({note:"n"}),lg:cleanLg({s:"ok"}),dj:false,dl:true},meta={r:2,u:"u",ub:"T001"};
ok(Object.keys(patchDoc(true,pe,{},meta)).sort().join()==="lg,r,u,ub"&&Object.keys(patchDoc(false,pe,{y:"2026",t:"T1"},meta)).sort().join()==="j,lg,r,t,u,ub,y","patch: existing doc gets only changed fields");
ok(addPhrase("","A",9).v==="A"&&addPhrase("x \n\n","A",9).v==="x\nA"&&addPhrase("A","A",9).s==="dup"&&addPhrase("12345678","AB",9).s==="full","phrase append");
ok(cleanHide(null).join()==="T009,T011"&&cleanHide({ids:[]}).length===0&&cleanHide({ids:["T1","T1",5,""]}).join()==="T1","hidden list: default, restorable, cleaned");
ok(setHide(["T009"],"T2",true).join()==="T009,T2"&&setHide(["T009","T2"],"T009",false).join()==="T2","hide and restore");
var al2=active(listRows([{id:"T009",name:"ក"},{id:"T1",name:"ខ"},{id:"T011",name:"គ"},{id:"T2",name:"ឃ"}],{T009:{s1:"ok"}}),cleanHide(null)),ah=subHtml(al2,"2026",{school:"s"});
ok(al2.map(function(x){return x.t}).join()==="T1,T2"&&summary(al2).all===2&&summary(al2).ok===0&&ah.indexOf("<tr><td>១</td><td class=pgl-l>ខ")>0&&ah.indexOf("<tr><td>២</td><td class=pgl-l>ឃ")>0&&ah.indexOf("<tr><td>៣</td>")<0&&ah.indexOf("សរុប ២ នាក់")>0,"report numbers and totals active rows only");
ok(HID===HY+"_"+HT&&/^20\d\d$/.test(HY),"hidden list doc id fits pgpsub rules");
var cc=cleanCon({rd:2,goals:[{fb:"f"}],date:"x"});ok(cc.goals.length===3&&cc.rd==="1"&&cc.date===""&&!conEmpty(cc)&&conEmpty(cleanCon({})),"consultation cleaned");
var sh=subHtml(listRows([{id:"T1",name:"<img src=x>"}],{T1:{s1:"ok",note:"<script>"}}),"2026",{school:"<b>",foot:"<div class=cxf></div>"});
ok(sh.indexOf("<img")<0&&sh.indexOf("<script")<0&&sh.indexOf("<b>")<0&&sh.indexOf("ព្រះរាជាណាចក្រកម្ពុជា")>0&&sh.indexOf("<div class=cxf>")>0,"summary report escaped, official header and footer");
ok(sh.indexOf(ST2[0][1])<0,"round 2 is a dash when agreed in round 1");
var pr=listRows([{id:"T1",name:"ក"},{id:"T2",name:"ខ"},{id:"T3",name:"គ"}],{T1:{s1:"ok",d1:"2026-11-03",note:"<b>p</b>"},T2:{s1:"rev",d1:"2026-11-04",s2:"ok",d2:"2026-12-01"}},{T1:{s:"ok",n:3,d:"2026-12-02",note:"L<i>"},T2:{note:"only-l"}},conCounts([{t:"T1",date:"2026-11-01"},{t:"T1",date:"2026-12-01"}]));
var ph=subHtml(pr,"2026",{school:"s"}),trs=ph.split("<tbody>")[1].split("</tr>");
ok((ph.match(/<th>/g)||[]).length===6&&ph.indexOf("<th>កំណត់ត្រាគន្លងអាជីព</th><th>ការប្រឹក្សា</th><th>កំណត់សម្គាល់</th>")>0&&(ph.match(/<col /g)||[]).length===6&&(ph.match(/width:(\d+)%/g)||[]).reduce(function(a,w){return a+parseInt(w.slice(6))},0)===100,"print table has 6 columns summing to 100%");
ok(trs[0].indexOf("ទី ១</span> <span class=pgl-dt>០៣/១១/២០២៦</span>")>0&&trs[0].indexOf("<div class=pgl-rd><span>ទី ២</span></div><div>—</div>")>0&&trs[1].indexOf("ទី ២</span> <span class=pgl-dt>០១/១២/២០២៦</span>")>0,"plan cell stacks round 1 and 2 with Khmer dates");
ok(trs[0].indexOf("៣ ដង")>0&&trs[0].indexOf("០២/១២/២០២៦")>0&&trs[0].indexOf("២ ដង")>0&&trs[0].indexOf("០១/១២/២០២៦")>0&&trs[2].indexOf("<td><div>—</div></td>")>0&&trs[2].indexOf("មិនទាន់ដាក់")>0,"record count/date and consultation count/last date, dash when none");
ok(trs[0].indexOf("<b>ផែនការ៖</b>")>0&&trs[0].indexOf("<b>កំណត់ត្រា៖</b>")>0&&trs[1].indexOf("<div>only-l</div>")>0&&trs[1].indexOf("កំណត់ត្រា៖")<0&&trs[2].indexOf("<td class=pgl-l></td>")>0,"notes: both prefixed, single plain, none empty");
var st=stats(pr);
ok(ph.indexOf("កំណត់ត្រាគន្លងអាជីព៖ ឯកភាពរួច "+kh(st.rec.ok)+" នាក់ · ត្រូវបំពេញបន្ថែម "+kh(st.rec.more)+" នាក់ · មិនទាន់ដាក់ "+kh(st.rec.none)+" នាក់")>0&&ph.indexOf("បានប្រឹក្សា "+kh(st.con.done)+" នាក់ (សរុប "+kh(st.con.times)+" ដង) · មិនទាន់ប្រឹក្សា "+kh(st.all-st.con.done)+" នាក់")>0&&ph.indexOf(sumText(summary(pr)))>0,"totals line equals screen stats()");
ok(ph.indexOf("<b>p</b>")<0&&ph.indexOf("<i>")<0&&ph.indexOf("&lt;b&gt;p")>0&&ph.indexOf("L&lt;i&gt;")>0,"notes escaped");
var cr=chunkRows([10,10,10,10,10,10],25,5,12,60);this.__chunk=chunkRows;
ok(JSON.stringify(cr)==="[[0,3],[3,6]]"||cr.length>=2,"chunkRows splits");
ok(JSON.stringify(chunkRows([10,10],5,5,12,100))==="[[0,2]]"&&JSON.stringify(chunkRows([],5,5,12,100))==="[[0,0]]","chunkRows fits one page, empty list");
var c2=chunkRows([20,20,20],10,5,30,70);   /* 10+60=70 fits rows, end 30 does not → last row moves with the end block */
ok(JSON.stringify(c2)==="[[0,2],[2,3]]","end block never alone: last row moves to the final page");
var allr=[];for(var q=0;q<7;q++)allr.push(listRows([{id:"T"+q,name:"n"+q}],{},{},{})[0]);
var pa=subHtml(allr.slice(3,5),"2026",{school:"s"},{first:false,last:true,from:3,all:allr});
ok(pa.indexOf("<tr><td>៤</td>")>0&&pa.indexOf("ព្រះរាជាណាចក្រ")<0&&pa.indexOf("សរុប ៧ នាក់")>0&&subHtml(allr.slice(0,2),"2026",{school:"s"},{last:false,all:allr}).indexOf("pgl-end")<0,"page chunk: numbering continues, header only on page 1, totals from all rows on the last");
var lk=subHtml(listRows([{id:"T1",name:"ក"}],{T1:{s1:"ok"}},{},conCounts([{t:"T1",date:"2026-12-01",j:{concl:"SECRET",goals:[{fb:"SECRET"}]},concl:"SECRET"}])),"2026",{school:"s"});
ok(lk.indexOf("SECRET")<0,"no consultation text in the summary report");
var ch=conHtml({tnm:"<i>",goals:[{title:"<u>",fb:"</div><script>"}],concl:"c",date:"2026-12-05",rd:"2"},"2026",{school:"s",headName:"<s>",fs:9});
ok(conHtml({concl:"a\n\nb"},"2026",{school:"s",compact:true}).indexOf(">a b</div>")>0,"compact joins lines");
ok(ch.indexOf("<i></i><i></i>")>0&&ch.indexOf("<u>")<0&&ch.indexOf("<script")<0&&ch.indexOf("<s>")<0&&ch.indexOf("<b><i>")<0,"consultation escaped, empty goals ruled");
var a=ch.indexOf(L_MGMT),b2=ch.indexOf(L_TEACHER),c2=ch.indexOf("<div class='rb moul'>"+L_HEAD);
ok(a>0&&a<b2&&b2<c2&&(ch.match(/class='rc rc/g)||[]).length===3&&ch.indexOf("--pgl-fs:9pt")>0&&ch.indexOf("លើកទី ២")>0,"3 signature blocks, round, font size");
})();
["pgpsub","pgpcon"].forEach(function(k){
  ok(S.indexOf('"'+k+'"')>0&&read("storeadm.js").indexOf('"'+k+'"')>0,k+" in backup and storage panel");
});
var tc=(read("style.css").match(/\.pg\.pgl table\.ct\.pgl-t :is\(th,td\),[^{]*\{[^}]*\}/)||[""])[0].replace(/\/\*[\s\S]*?\*\//g,"");
ok(tc.indexOf("overflow-wrap:anywhere")>0&&tc.indexOf("break-word")<0&&tc.indexOf("break-all")<0&&tc.indexOf("letter-spacing:0")>0,"report cells keep Khmer clusters in PDF download (no break-word)");
ok(H.indexOf("pgplead.js")<0&&Q.indexOf('collection(root.db,"pgp")')<0&&Q.indexOf('"pgp",')<0,"lead file never reads the private plan");

/* ===== 🔒 firestore.rules៖ ដំណើរការលក្ខខណ្ឌ allow ពិតនៃ pgpsub/pgpcon (ក្លែងធ្វើក្នុង JS · មិនមែន Emulator) ===== */
String.prototype.matches=function(re){return new RegExp("^(?:"+re+")$").test(this)};
Array.prototype.hasOnly=function(a){return this.every(function(x){return a.indexOf(x)>=0})};
var RC=R.replace(/\/\/[^\n]*/g,"");
var headSrc=(RC.match(/function careerHead\(\) \{ return ([^;]+);/)||[])[1];
ok(headSrc==="active() && myId() == 'T001'","careerHead = active teacher T001 only (no Admin or klead bypass)");
function allows(col){
  var i=RC.indexOf("match /"+col+"/{id}"),blk=RC.slice(i,RC.indexOf("\n    }",i)),out=[],re=/allow ([a-z, ]+): if ([\s\S]*?);/g,m;
  while((m=re.exec(blk)))out.push({ops:m[1].split(/,\s*/),src:m[2]});
  return out;
}
/* who = {id,role,monitor} · op = get|list|create|update|delete · ទម្រង់ទិន្នន័យចាត់ទុកថាត្រឹមត្រូវ ដើម្បីសាកតែអត្តសញ្ញាណ */
function can(who,col,op,id,old,neu){
  var data=neu||old||{},rd={};Object.keys(data).forEach(function(k){rd[k]=data[k]});
  rd.keys=function(){return Object.keys(data)};rd.get=function(k,d){return k in data?data[k]:d};
  var request={resource:{data:rd}},resource=old?{data:old}:null;
  var active=function(){return !who.monitor},myId=function(){return who.id},yes=function(){return true};
  var careerHead=function(){return eval(headSrc)};
  var pgpRec=yes,pgpLg=yes,changedOnly=yes,isAdmin=function(){return who.role==="admin"},isObsLead=function(){return true};
  return allows(col).some(function(a){
    var ops=a.ops.indexOf("read")>=0?a.ops.concat(["get","list"]):a.ops;
    if(ops.indexOf(op)<0)return false;
    try{return !!eval(a.src)}catch(e){return false}
  });
}
var T1={id:"T001",role:"admin"},T2={id:"T002",role:"member"},T5={id:"T005",role:"member"},ADM={id:"T099",role:"admin"},MON={id:"T005",monitor:true};
var subOld={y:"2026",t:"T005",j:"{}",r:1,u:"x",ub:"T001"},subNew={y:"2026",t:"T005",j:"{}",r:2,u:"y",ub:"T001",lg:"{}"},subCr={y:"2026",t:"T005",j:"{}",r:1,u:"y",ub:"T001"};
var conOld={y:"2026",t:"T005",j:"{}",r:1,u:"x",ub:"T001",o:"T002"},conNew={y:"2026",t:"T005",j:"{}",r:2,u:"y",ub:"T001",o:"T002"};
function writes(w){
  var cr=function(){var o={y:"2026",t:"T005",j:"{}",r:1,u:"y",ub:w.id,o:w.id};return o};
  return[can(w,"pgpsub","create","2026_T005",null,subCr),can(w,"pgpsub","update","2026_T005",subOld,subNew),can(w,"pgpsub","delete","2026_T005",subOld),
    can(w,"pgpcon","create","c1",null,cr()),can(w,"pgpcon","update","c1",conOld,conNew),can(w,"pgpcon","delete","c1",conOld)].map(Number).join("");
}
ok(writes(T1)==="111111","rules: T001 creates, updates, deletes in pgpsub and pgpcon");
ok(writes(T2)==="000000","rules: deputy T002 cannot write (even records T002 created)");
ok(writes(T5)==="000000","rules: regular teacher cannot write, not even own record");
ok(writes(ADM)==="000000"&&writes(MON)==="000000","rules: another Admin and class monitors cannot write");
var sum={y:"2026",t:"summary",j:"{}",r:1};
[T2,T5].forEach(function(w){
  ok(can(w,"pgpsub","get","2026_"+w.id,null)&&can(w,"pgpsub","get","2026_summary",sum),"rules: "+w.id+" reads own record (even missing) and the summary");
  ok(!can(w,"pgpsub","get","2026_T001",subOld)&&!can(w,"pgpsub","get","2026_T003",subOld)&&!can(w,"pgpsub","list","2026_"+w.id,subOld)&&!can(w,"pgpsub","get","2000_hidden",sum),"rules: "+w.id+" cannot read others, list, or the hidden list");
  ok(can(w,"pgpcon","list","c1",{t:w.id})&&can(w,"pgpcon","get","c1",{t:w.id})&&!can(w,"pgpcon","get","c2",{t:"T003"})&&!can(w,"pgpcon","list","c2",{t:"T003"}),"rules: "+w.id+" reads only own consultations");
});
ok(can(T1,"pgpsub","list","x",subOld)&&can(T1,"pgpsub","get","2026_T005",subOld)&&can(T1,"pgpcon","list","c1",conOld),"rules: T001 reads everything");
ok(!can(MON,"pgpsub","get","2026_T005",subOld)&&!can(MON,"pgpsub","get","2026_summary",sum)&&!can(MON,"pgpcon","get","c1",conOld),"rules: monitors read nothing");
ok(/changedOnly\(\['j','r','u','ub','lg'\]\)/.test(RC)&&/hasOnly\(\['y','t','j','r','u','ub','lg'\]\)/.test(RC),"rules accept the lg field");

/* ===== ដំណើរការ pgplead.js ពិត ជាមួយ Firestore ក្លែងក្លាយ ដែលអនុវត្ត rules ខាងលើ ===== */
function app(user,store){
  var log=[],alerts=[];
  var box={innerHTML:"",isConnected:true,addEventListener:function(){},querySelector:function(){return null},querySelectorAll:function(){return[]}};
  var ui={lastChild:box,getAttribute:function(){return""},querySelector:function(){return{addEventListener:function(){}}}};
  var p23={innerHTML:"",firstChild:ui,contains:function(){return false},querySelector:function(){return null}};
  function snap(path){var v=store[path];return{id:path.split("/")[1],exists:function(){return !!v},data:function(){return v&&JSON.parse(JSON.stringify(v))}}}
  function deny(c){var e={code:"permission-denied"};log.push("DENIED "+c);return Promise.reject(e)}
  var FB={
    doc:function(db,c,id){return{c:c,id:id,path:c+"/"+id}},collection:function(db,c){return c},where:function(k,o,v){return{k:k,v:v}},query:function(c,w){return{c:c,w:w}},
    getDoc:function(r){log.push("get "+r.path);return can(user,r.c,"get",r.id,store[r.path])?Promise.resolve(snap(r.path)):deny(r.path)},
    getDocs:function(q){
      log.push("query "+q.c+" "+q.w.k+"="+q.w.v);
      var hit=Object.keys(store).filter(function(p){return p.indexOf(q.c+"/")===0&&store[p][q.w.k]===q.w.v});
      var proto={};proto[q.w.k]=q.w.v;
      if(!can(user,q.c,"list","x",proto)||!hit.every(function(p){return can(user,q.c,"list",p.split("/")[1],store[p])}))return deny(q.c);
      return Promise.resolve({forEach:function(f){hit.forEach(function(p){f(snap(p))})}});
    },
    runTransaction:function(db,fn){
      var ops=[];
      return fn({get:function(r){return Promise.resolve(snap(r.path))},set:function(r,d){ops.push(["set",r,d])},update:function(r,d){ops.push(["update",r,d])}}).then(function(res){
        for(var i=0;i<ops.length;i++){
          var o=ops[i],r=o[1],old=store[r.path],neu=JSON.parse(JSON.stringify(o[0]==="update"?Object.assign({},old,o[2]):o[2]));
          if(!can(user,r.c,old?"update":"create",r.id,old,neu))return deny(r.path);
          log.push(o[0]+" "+r.path+" "+Object.keys(o[2]).sort().join(","));store[r.path]=neu;
        }
        return res;
      });
    },
    deleteDoc:function(r){log.push("delete "+r.path);return Promise.resolve()}
  };
  var win={FB:FB,db:{},scrollY:0,scrollTo:function(){}};
  var teachers=[{id:"T001",name:"គ្រូ ប្រធាន"},{id:"T002",name:"គ្រូ អនុ"},{id:"T003",name:"គ្រូ ផ្សេង"}];
  new Function("window","who","data","document","sessionStorage","notify","alert","confirm","setTimeout","clearTimeout","console",Q)(
    win,{id:user.id,name:"ខ្ញុំ "+user.id,role:user.role},teachers,{getElementById:function(){return p23}},
    {getItem:function(){return null},setItem:function(){},removeItem:function(){}},function(){},function(m){alerts.push(m)},function(){return false},function(){return 0},function(){},{error:function(){},log:function(){}});
  win.PGPL._state.y="2026";
  return{P:win.PGPL,box:box,p23:p23,log:log,alerts:alerts};
}
function mkStore(){
  var row=function(t,note,lg){var d={y:"2026",t:t,j:JSON.stringify({nm:"",d1:"2026-11-02",s1:"ok",d2:"",s2:"",note:note}),r:3,u:"2026-11-02T00:00:00Z",ub:"T002"};if(lg)d.lg=JSON.stringify(lg);return d};
  var con=function(t,fb){return{y:"2026",t:t,o:"T002",r:1,u:"x",ub:"T002",j:JSON.stringify({tnm:t,date:"2026-11-10",rd:"1",goals:[{title:"g",fb:fb}],concl:""})}};
  return{"pgpsub/2026_T002":row("T002","NOTE-OWN",{s:"more",n:1,d:"2026-11-20",note:"LG-OWN"}),"pgpsub/2026_T003":row("T003","NOTE-OTHER",{s:"ok",n:4,d:"2026-11-21",note:"LG-OTHER"}),
    "pgpcon/a":con("T002","FB-OWN"),"pgpcon/b":con("T003","FB-OTHER")};
}
/* ក) រក្សា field ដែលមានស្រាប់ ពេលកែ lg */
var db=mkStore();db["pgpsub/2026_T003"]=Object.assign(db["pgpsub/2026_T003"],{keep:"UNTOUCHED"});delete db["pgpsub/2026_T003"].lg;
var before=JSON.parse(JSON.stringify(db["pgpsub/2026_T003"]));
var A=app(T1,db);A.P.shell();drainMicrotasks();
ok(A.P._state.log.st==="ready"&&A.box.innerHTML.indexOf("cp-list")>0&&A.box.innerHTML.indexOf("data-la=savelog")>0,"head view: list and save button");
A.P._edit("T003","s","ok","lg");A.P._edit("T003","n","2","lg");A.P._edit("T003","d","2026-12-01","lg");A.P.save();drainMicrotasks();
var after=db["pgpsub/2026_T003"],lgv=JSON.parse(after.lg||"{}");
ok(A.log.indexOf("update pgpsub/2026_T003 lg,r,u,ub")>=0,"record-only save sends lg without the plan field j");
ok(after.j===before.j&&after.y==="2026"&&after.t==="T003"&&after.keep==="UNTOUCHED"&&after.r===4,"existing plan data and other fields preserved");
ok(lgv.s==="ok"&&lgv.n===2&&lgv.d==="2026-12-01","lg stored");
A.P._edit("T003","note","new note");A.P.save();drainMicrotasks();
ok(db["pgpsub/2026_T003"].lg===after.lg&&JSON.parse(db["pgpsub/2026_T003"].j).note==="new note"&&JSON.parse(db["pgpsub/2026_T003"].j).d1==="2026-11-02","plan save leaves lg alone");
var sj=JSON.parse((db["pgpsub/2026_summary"]||{}).j||"{}");
ok(sj.all===3&&sj.plan.ok===2&&sj.plan.none===1&&sj.rec.ok===1&&sj.rec.more===1&&sj.rec.none===1&&sj.con.done===2&&sj.con.times===2,"summary totals written");
ok(!/T00|គ្រូ|NOTE|LG-|FB-/.test(db["pgpsub/2026_summary"].j),"summary has no names, IDs or text");
ok(db["pgpcon/a"].o==="T002"&&Object.keys(db).length===5,"existing consultations kept, only the summary doc added");
ok(A.alerts.length===0&&!A.log.some(function(x){return x.indexOf("DENIED")===0}),"head: nothing denied");
var cnt=A.log.length;A.P.shell();A.P._state.log.st="idle";A.P.shell();drainMicrotasks();
ok(!A.log.slice(cnt).some(function(x){return/^(set|update) /.test(x)}),"reopening does not rewrite an unchanged summary");
/* ខ) គ្រូ និងអនុប្រធាន៖ មើលតែប៉ុណ្ណោះ */
[T2,{id:"T002",role:"admin"}].forEach(function(w){
  var V=app(w,JSON.parse(JSON.stringify(db)));V.P.shell();drainMicrotasks();var H1=V.box.innerHTML;
  ok(V.log.slice().sort().join("|")==="get pgpsub/2026_T002|get pgpsub/2026_summary|query pgpcon t=T002",w.role+" T002 reads only own record, summary and own consultations");
  ok(H1.indexOf("cp-me")>0&&H1.indexOf("NOTE-OWN")>0&&H1.indexOf("LG-OWN")>0&&H1.indexOf("FB-OWN")>0&&H1.indexOf("cp-kpis")>0&&H1.indexOf("៣ នាក់")>0,"staff view: own card, own history, school totals");
  ok(!/NOTE-OTHER|LG-OTHER|FB-OTHER|new note|គ្រូ ផ្សេង|T003/.test(H1+V.p23.innerHTML),"staff view leaks nothing about other teachers");
  ok(!/<(input|select|textarea|form)\b|type=checkbox|data-la=(save|del|edit|hide|addname|consult|chip|newrec|filter)|data-ltab/.test(H1+V.p23.innerHTML),"staff view: no inputs, save, delete or edit controls");
  V.P._edit("T002","s","ok","lg");V.P.save();drainMicrotasks();
  ok(!V.log.some(function(x){return/^(set|update|delete|DENIED) /.test(x)}),"staff cannot save even by calling save()");
});
var E=app(T5,{});E.P.shell();drainMicrotasks();
ok(E.box.innerHTML.indexOf("cp-me")>0&&E.box.innerHTML.indexOf("cp-kpis")<0&&E.box.innerHTML.indexOf("មិនទាន់ដាក់")>0,"teacher with no data and no summary yet");
var mb2=app(T5,{"pgpsub/2026_T005":{y:"2026",t:"T005",j:JSON.stringify({note:"<img src=x onerror=1>"}),lg:"{bad",r:1}});mb2.P.shell();drainMicrotasks();
ok(mb2.box.innerHTML.indexOf("<img")<0&&mb2.box.innerHTML.indexOf("cp-me")>0,"staff view escapes text, survives a broken lg");


var pcs=read("style.css");
ok(/body\.pm #prt \.pg\.pgls\{width:\d+mm;max-width:100%;box-sizing:border-box;margin-left:auto!important;margin-right:auto!important;height:auto!important;min-height:0!important;break-after:page;page-break-after:always;background:#fff!important;color:#000!important;box-shadow:none!important/.test(pcs)&&pcs.indexOf("body.pm #prt .pg.pgls thead{display:table-header-group}")>0&&pcs.indexOf("body.pm #prt .pg.pgls tr{break-inside:avoid")>0,"p23 summary print: black on white, repeating header, rows not split");
var pjs=read("pgplead.js"),mm=/SUM_MM=(\d+)/.exec(pjs),mw=/SUM_W=(\d+)/.exec(pjs);
/* ROOT CAUSE of «row 17 still splits» (2026-12-12): the page budget was a fixed number measured at a fixed width, but real Safari/Chrome margins differ (page content box can be ~168×237 mm). Sheets taller/wider than the real box overflowed. Rule: budget ≤ 215 mm (fits a 237 mm box = 30 mm margins with slack), measured at ≤ 160 mm, and the printed sheet is PINNED to that same width so print rows == measured rows. */
ok(mm&&+mm[1]>=190&&+mm[1]<=215&&pjs.indexOf("+SUM_MM+\"mm'")>0,"p23 summary page budget 190-215 mm (fits Safari margins up to 30 mm top/bottom)");
ok(mw&&+mw[1]>=150&&+mw[1]<=160&&pjs.indexOf("width:\"+SUM_W+\"mm")>0,"p23 summary measured at <= 160 mm");
ok(pcs.indexOf("body.pm #prt .pg.pgls{width:"+(mw?mw[1]:"?")+"mm;max-width:100%;box-sizing:border-box")>0,"p23 print: sheet width pinned to the measured width (print rows == measured rows)");
ok(pjs.indexOf("PGL_NATIVE")<0,"p23: no experimental native-flow hook (WebKit splits rows and loses the repeating header in native table flow)");
/* Auto-fit property tests on chunkRows: sparse / mixed / dense, any page height */
(function(){
  var px=function(mmv){return mmv*96/25.4},page=px(+mm[1]),first=px(48),th=26,end=px(52);
  function check(h,name){
    var c=__chunk(h,first,th,end,page),prev=0,okc=true,why="";
    c.forEach(function(p,i){
      if(p[0]!==prev){okc=false;why="gap"}prev=p[1];
      var used=(i?th:first),s=0;for(var k=p[0];k<p[1];k++)s+=h[k];
      var last=i===c.length-1;
      if(p[1]-p[0]>1&&used+s+(last?end:0)>page+0.5){okc=false;why="overflow sheet "+i}
      if(p[1]===p[0]&&h.length){okc=false;why="empty sheet "+i}
    });
    if(prev!==h.length){okc=false;why="rows lost"}
    ok(okc,"chunkRows "+name+" ("+h.length+" rows → "+c.length+" sheets) "+why);
  }
  var A=[],B=[],C=[],r=12345,rnd=function(){r=(r*1103515245+12345)&0x7fffffff;return r/0x7fffffff};
  for(var i=0;i<20;i++)A.push(91);
  for(i=0;i<25;i++)B.push(i%3?91:60+Math.round(rnd()*200));
  for(i=0;i<45;i++)C.push(150+Math.round(rnd()*100));
  check(A,"A sparse 20");check(B,"B mixed 25");check(C,"C dense 45");
  for(var z=0;z<300;z++){var n=1+Math.floor(rnd()*70),h=[];for(i=0;i<n;i++)h.push(Math.round(30+rnd()*(rnd()<.2?600:260)));check(h,"fuzz "+z)}
  var cs=__chunk(A,first,th,end,page);
  ok(cs.length>=2&&cs[cs.length-1][1]-cs[cs.length-1][0]>=1,"sparse 20 rows: >1 sheet, last sheet has rows (totals never alone)");
})();
ok(pcs.indexOf("body.pm #prt .pg.pgls:last-child{break-after:auto;page-break-after:auto}")>0,"p23 summary: no break after the last sheet");
ok(/\.pgl,#prt\{-webkit-text-size-adjust:100%;text-size-adjust:100%\}/.test(pcs),"p23 print: iOS text-size-adjust off");
/* ===== សេចក្ដីព្រាង localStorage · កូតាពេញ · សង្ខេបពី memory · ចាកចេញ ===== */
var LG=read("lsguard.js"),PJ=read("pgp.js"),SJ=read("script.js");
function mkMem(o){var m=o||{};return{m:m,getItem:function(k){return k in m?m[k]:null},setItem:function(k,v){m[k]=String(v)},removeItem:function(k){delete m[k]},key:function(i){return Object.keys(m)[i]},get length(){return Object.keys(m).length}}}
function mkLSG(ls,ss){var w={};new Function("window","localStorage","sessionStorage",LG)(w,ls,ss);return w.LSG}
/* LSG.draft */
var ls=mkMem(),ss=mkMem({k1:"OLD"}),D=mkLSG(ls,ss).draft;
ok(D.get("k1")==="OLD"&&ls.m.k1==="OLD"&&!("k1" in ss.m),"draft: sessionStorage draft migrates to localStorage");
ok(D.set("k2","v2")&&ls.m.k2==="v2"&&!("k2" in ss.m),"draft: written to localStorage");
D.delIf("k2","other");ok(ls.m.k2==="v2","draft: delIf keeps content this tab did not write");D.delIf("k2","v2");ok(!("k2" in ls.m),"draft: delIf removes own content");
var full=mkMem({k3:"STALE"}),ss3=mkMem();full.setItem=function(){throw new Error("Quota")};
var D3=mkLSG(full,ss3).draft;ok(D3.set("k3","NEW")&&ss3.m.k3==="NEW"&&D3.get("k3")==="NEW","draft: localStorage full → sessionStorage, no stale copy");
ss.m.x_1="a";ls.m.x_2="b";ok(D.keys("x_").sort().join()==="x_1,x_2","draft: keys from both storages");
mkLSG(ls,ss).free(ls);ok(ls.m.x_2==="b","draft: cache cleanup keeps drafts");

/* pgplead.js ជាមួយ LSG ពិត */
function lead(store,env){
  env=env||{};var ls=env.ls||mkMem(),ss=env.ss||mkMem(),timers=[],on={},tries=[],log=[],alerts=[];
  var asks=[];
  var box={innerHTML:"",isConnected:true,addEventListener:function(t,f){on[t]=f},querySelector:function(){return null},querySelectorAll:function(){return[]}};
  var ui={lastChild:box,getAttribute:function(){return""},querySelector:function(){return{addEventListener:function(){}}}};
  var p23={innerHTML:"",firstChild:ui,contains:function(){return false},querySelector:function(){return null}};
  var snap=function(p){var v=store[p];return{id:p.split("/")[1],exists:function(){return !!v},data:function(){return v&&JSON.parse(JSON.stringify(v))}}};
  var FB={
    doc:function(db,c,id){return{path:c+"/"+id}},collection:function(db,c){return c},where:function(k,o,v){return{k:k,v:v}},query:function(c,w){return{c:c,w:w}},
    getDoc:function(r){return Promise.resolve(snap(r.path))},
    getDocs:function(q){log.push("query "+q.c);return Promise.resolve({forEach:function(f){Object.keys(store).filter(function(p){return p.indexOf(q.c+"/")===0&&store[p][q.w.k]===q.w.v}).forEach(function(p){f(snap(p))})}})},
    runTransaction:function(db,fn){
      var ops=[];
      return fn({get:function(r){tries.push(r.path);return env.fail&&env.fail(r.path)?Promise.reject(env.fail(r.path)):Promise.resolve(snap(r.path))},
        set:function(r,d){ops.push([r,d,false])},update:function(r,d){ops.push([r,d,true])}}).then(function(res){
        ops.forEach(function(o){store[o[0].path]=o[2]?Object.assign({},store[o[0].path],o[1]):o[1];log.push("write "+o[0].path)});return res});
    },
    deleteDoc:function(r){delete store[r.path];return Promise.resolve()}
  };
  var win={FB:FB,db:{},scrollY:0,scrollTo:function(){},LSG:mkLSG(ls,ss)};
  new Function("window","who","data","document","notify","alert","confirm","setTimeout","clearTimeout","console",Q)(
    win,{id:"T001",name:"គ្រូ ប្រធាន",role:"admin"},[{id:"T001",name:"គ្រូ ប្រធាន"},{id:"T002",name:"គ្រូ អនុ"},{id:"T003",name:"គ្រូ ផ្សេង"}],{getElementById:function(){return p23}},
    function(){},function(m){alerts.push(m)},function(){asks.push(1);return !env.no},function(f){timers.push(f);return timers.length},function(i){if(i)timers[i-1]=null},{error:function(){},log:function(){}});
  var A={asks:asks,P:win.PGPL,S:win.PGPL._state,ls:ls,ss:ss,log:log,tries:tries,alerts:alerts,box:box};
  A.S.y="2026";A.P.shell();drainMicrotasks();
  A.tick=function(){timers.splice(0,timers.length).forEach(function(f){if(f)f()})};
  A.click=function(la,id){on.click({target:{closest:function(sel){return sel==="button[data-la]"?{dataset:{la:la,id:id},classList:{add:function(){}}}:null}}});drainMicrotasks()};
  return A;
}
var K="pgplDraft_T001";
var A1=lead(mkStore());A1.P._edit("T003","note","DRAFT-TEXT");A1.tick();
ok((A1.ls.m[K]||"").indexOf("DRAFT-TEXT")>0&&!(K in A1.ss.m),"lead draft goes to localStorage");
var A2=lead(mkStore(),{ls:A1.ls});   /* បិទ Tab រួចបើកថ្មី */
ok(A2.S.log.ed["2026"].T003.row.note==="DRAFT-TEXT"&&A2.P.dirty(),"lead draft restored after tab close");
ok(A2.S.log.ed["2026"].T003.base===3,"restored draft keeps the version it was edited from");
A2.P.save();drainMicrotasks();
ok(!(K in A2.ls.m)&&!A2.P.dirty(),"lead draft removed after a successful save");
var ssOld=mkMem();ssOld.m[K]=A1.ss.m[K]||JSON.stringify({ed:{"2026":{T002:{row:{note:"FROM-SESSION"},lg:{},dj:true,dl:false,base:3}}},cur:null});
var A3=lead(mkStore(),{ss:ssOld});
ok(A3.S.log.ed["2026"].T002.row.note==="FROM-SESSION"&&(K in A3.ls.m)&&!(K in ssOld.m),"old sessionStorage draft migrated and restored");
/* Tab ស្អាតមួយទៀតរក្សាទុក → មិនលុបព្រាងរបស់ Tab ទី១ */
var shared=mkMem(),TB=lead(mkStore(),{ls:shared}),TA=lead(mkStore(),{ls:shared});
TA.P._edit("T003","note","TAB-A");TA.tick();TB.P._edit("T002","note","TAB-B");TB.P.save();drainMicrotasks();
ok((shared.m[K]||"").indexOf("TAB-A")>0,"a second tab does not delete the first tab's draft");
/* កំណែផ្ទៀងផ្ទាត់នៅដដែល៖ Cloud ថ្មីជាង → មិនសរសេរជាន់ដោយស្ងាត់ */
var newer=mkStore();newer["pgpsub/2026_T003"].r=9;
var V=lead(newer,{no:true,ls:(function(){var x=mkMem();x.m[K]=JSON.stringify({ed:{"2026":{T003:{row:{note:"STALE"},lg:{},dj:true,dl:false,base:3}}}});return x})()});
V.P.save();drainMicrotasks();
ok(V.asks.length===1&&newer["pgpsub/2026_T003"].r===9&&newer["pgpsub/2026_T003"].j.indexOf("STALE")<0,"a restored stale draft asks first and does not overwrite on Cancel");
ok((V.ls.m[K]||"").indexOf("STALE")>0,"the draft stays after Cancel");

/* កូតាពេញ → ឈប់ក្រោយជួរទី ១ */
function editThree(a){["T001","T002","T003"].forEach(function(t){a.P._edit(t,"note","N-"+t)})}
[["resource-exhausted",1],["unavailable",1],["permission-denied",3]].forEach(function(c){
  var a=lead(mkStore(),{fail:function(){return{code:c[0],message:"Quota exceeded."}}});editThree(a);a.log.length=0;a.tries.length=0;a.P.save();drainMicrotasks();
  ok(a.alerts.length===1,c[0]+": one alert");
  ok(a.tries.length===c[1],c[0]+": "+c[1]+" row attempt(s), got "+a.tries.length);
  ok(Object.keys(a.S.log.ed["2026"]).length===3&&(a.ls.m[K]||"").indexOf("N-T003")>0&&!a.S.saving,c[0]+": every unsaved row stays in the draft");
});
/* សារកូតាច្បាស់ · «ឯកសារធំពេក» មិនមែនកូតា */
function alertFor(e){var a=lead(mkStore(),{fail:function(){return e}});a.P._edit("T003","note","x");a.P.save();drainMicrotasks();return a.alerts.join("\n")}
var m1=alertFor({code:"resource-exhausted",message:"Quota exceeded."}),m2=alertFor({code:"resource-exhausted",message:"Document exceeds the maximum size"});
ok(m1.indexOf("ពេញកូតាប្រចាំថ្ងៃ")>0&&m1.indexOf("នៅរក្សាក្នុងឧបករណ៍នេះ")>0&&m1.indexOf("(resource-exhausted)")>0&&m1.indexOf("កំហុស Cloud")<0,"quota message is clear and keeps the code");
ok(m2.indexOf("ពេញកូតា")<0&&m2.indexOf("កំហុស Cloud")>0,"document-too-large is not reported as quota");

/* សង្ខេបពី memory៖ គ្មាន query ក្រោយរក្សាទុក / លុប / ប្រឹក្សា */
var st=mkStore(),M=lead(st);
function totals(){return JSON.parse(st["pgpsub/2026_summary"].j)}
function noQuery(what){ok(!M.log.some(function(x){return x.indexOf("query")===0}),what+": no re-query");M.log.length=0}
M.log.length=0;M.P._edit("T003","s1","rev");M.P.save();drainMicrotasks();
ok(totals().plan.ok===1&&totals().plan.rev===1,"summary updated from memory after a row save");noQuery("row save");
M.S.tab="con";M.S.con.t="T001";M.S.con.cur={id:"",t:"T001",y:"2026",r:0,dirty:true,rec:{tnm:"x",date:"2026-12-01",rd:"1",goals:[{title:"g",fb:"ok"},{title:"",fb:""},{title:"",fb:""}],concl:""}};
M.log.length=0;M.click("savecon");
ok(totals().con.times===3&&totals().con.done===3,"summary counts a new consultation from memory");noQuery("consultation save");
var cid=M.S.con.cur.id;M.click("delrec",cid);
ok(totals().con.times===2&&totals().con.done===2,"summary drops a deleted consultation");noQuery("consultation delete");
M.click("hide","T003");ok(totals().all===2,"summary follows hide");noQuery("hide");

/* ផែនការផ្ទាល់ខ្លួន (pgp.js) */
function personal(env){
  var ls=env.ls||mkMem(),ss=env.ss||mkMem(),timers=[],on={},alerts=[],store=env.store||{};
  var p23={innerHTML:"",firstChild:null,contains:function(){return true},querySelector:function(){return null},querySelectorAll:function(){return[]},addEventListener:function(t,f){on[t]=f}};
  var FB={doc:function(db,c,id){return{path:c+"/"+id}},collection:function(db,c){return c},where:function(){return{}},query:function(c){return c},
    getDocs:function(){return Promise.resolve({forEach:function(f){Object.keys(store).forEach(function(p){f({data:function(){return store[p]}})})}})},
    runTransaction:function(db,fn){var ops=[];return fn({get:function(r){if(env.fail)return Promise.reject(env.fail);var v=store[r.path];return Promise.resolve({exists:function(){return !!v},data:function(){return v}})},
      set:function(r,d){ops.push([r,d])},update:function(r,d){ops.push([r,Object.assign({},store[r.path],d)])}}).then(function(x){ops.forEach(function(o){store[o[0].path]=o[1]});return x})}};
  var doc={getElementById:function(i){return i==="p23"?p23:null},addEventListener:function(){},fonts:null};
  var win={FB:FB,db:{},document:doc,scrollY:0,scrollTo:function(){},addEventListener:function(){},LSG:mkLSG(ls,ss)};
  new Function("window","who","data","document","isAdm","syStart","notify","alert","confirm","setTimeout","clearTimeout","console","fetch",PJ)(
    win,{id:"T001",name:"គ្រូ",role:"admin"},[],doc,function(){return true},function(){return"2026-10-01"},function(){},function(m){alerts.push(m)},function(){return true},
    function(f,ms){timers.push(ms<1000?f:null);return timers.length},function(i){if(i)timers[i-1]=null},{error:function(){},log:function(){}},function(){return new Promise(function(){})});
  win.renderPgp();drainMicrotasks();
  return{P:win.PGP,S:win.PGP._state,ls:ls,ss:ss,alerts:alerts,store:store,
    type:function(k,v){on.input({target:{dataset:{k:k},value:v}});timers.splice(0,timers.length).forEach(function(f){if(f)f()})},
    save:function(){on.click({target:{closest:function(){return{dataset:{a:"save"}}}}});drainMicrotasks()}};
}
var PK="pgpDraft_T001_2026";
var G1=personal({fail:{code:"resource-exhausted",message:"Quota exceeded."}});G1.type("info.name","MY-DRAFT");
ok((G1.ls.m[PK]||"").indexOf("MY-DRAFT")>0&&!(PK in G1.ss.m),"personal draft goes to localStorage");
G1.save();ok((G1.alerts[0]||"").indexOf("ពេញកូតាប្រចាំថ្ងៃ")>0&&(PK in G1.ls.m),"personal plan: quota message and draft kept");
var G2=personal({ls:G1.ls});ok(G2.S.d.info.name==="MY-DRAFT"&&G2.P.dirty(),"personal draft restored after tab close");
G2.save();ok(!(PK in G2.ls.m)&&!G2.P.dirty()&&!!G2.store["pgp/T001_2026"],"personal draft removed after a successful save");
var oldSS=mkMem();oldSS.m[PK]=G1.ss.m[PK]||JSON.stringify({d:{info:{name:"SESSION-PLAN"}},r:0});
var G3=personal({ss:oldSS});ok(G3.S.d.info.name==="SESSION-PLAN"&&(PK in G3.ls.m)&&!(PK in oldSS.m),"old personal sessionStorage draft migrated");
G3.P.discard();ok(!G3.P.dirty(),"discard clears the in-memory draft state");

/* ចាកចេញ */
var gi=SJ.indexOf("/*@PGPGATE*/"),gj=SJ.indexOf("/*@PGPGATE-END*/");
var gate=new Function("who","window","confirm",SJ.slice(gi,gj)+";return pgpLogoutOk()");
function gateRun(o){
  var ls=mkMem(o.ls||{}),ss=mkMem(o.ss||{}),asked=[],gone=[];
  var w={LSG:mkLSG(ls,ss),PGPL:o.dirtyLead?{dirty:function(){return true},discard:function(){gone.push("lead")}}:undefined,PGP:o.dirtyOwn?{dirty:function(){return true},discard:function(){gone.push("own")}}:undefined};
  var r=gate(o.who||{id:"T001"},w,function(m){asked.push(m);return !!o.yes});
  return{r:r,ls:ls.m,ss:ss.m,asked:asked,gone:gone};
}
var both={pgplDraft_T001:"a",pgpDraft_T001_2026:"b",pgplDraft_T0010:"other",pgpDraft_T002_2026:"other",keep:"1"};
var g=gateRun({ls:{keep:"1"}});ok(g.r&&!g.asked.length,"logout without a draft does not ask");
g=gateRun({ls:Object.assign({},both)});ok(!g.r&&g.asked.length===1&&g.ls.pgplDraft_T001==="a"&&g.ls.pgpDraft_T001_2026==="b","logout Cancel keeps drafts and stays signed in");
g=gateRun({ls:Object.assign({},both),ss:{pgpDraft_T001_2027:"c"},yes:true});
ok(g.r&&!("pgplDraft_T001" in g.ls)&&!("pgpDraft_T001_2026" in g.ls)&&!("pgpDraft_T001_2027" in g.ss),"logout OK deletes this account's drafts");
ok(g.ls.pgplDraft_T0010==="other"&&g.ls.pgpDraft_T002_2026==="other"&&g.ls.keep==="1","logout keeps other accounts' data");
g=gateRun({dirtyLead:true,dirtyOwn:true,yes:true});ok(g.r&&g.asked.length===1&&g.gone.join()==="lead,own","unsaved edits in memory are warned about and discarded");
g=gateRun({who:{id:"T001",role:"monitor"},ls:Object.assign({},both),yes:true});ok(g.r&&!g.asked.length&&g.ls.pgplDraft_T001==="a","monitor logout never touches the teacher's drafts");
ok(/\$\("btnLogout"\)\.onclick=function\(\)\{askLogout\(\)\}/.test(SJ)&&/if\(pgpLogoutOk\(\)\)doLogout\(\);/.test(SJ),"logout button goes through the draft check");

/* ===== រំលងការសរសេរដែលគ្មានអ្វីប្ដូរ ===== */
function sent(a){return a.log.filter(function(x){return x.indexOf("write ")===0&&x.indexOf("summary")<0})}
var s1=mkStore(),N=lead(s1);N.log.length=0;N.tries.length=0;   /* ការផ្ទុកសរសេរសង្ខេបម្ដង */
N.P._edit("T003","note","CHANGED");N.P._edit("T003","note","NOTE-OTHER");N.P._edit("T003","n","7","lg");N.P._edit("T003","n","4","lg");N.P.save();drainMicrotasks();
ok(!sent(N).length&&N.tries.length===0&&s1["pgpsub/2026_T003"].r===3,"revert: an edited-then-reverted row is not written");
ok(!N.P.dirty()&&!(K in N.ls.m),"revert: draft cleared");
N.P._edit("T001","note","a");N.P._edit("T001","note","");N.P.save();drainMicrotasks();
ok(!sent(N).length&&!s1["pgpsub/2026_T001"],"revert: a blank row with no cloud doc creates nothing");
N.P._edit("T003","note","x");N.P._edit("T003","note","NOTE-OTHER");N.P._edit("T002","note","REAL");N.P.save();drainMicrotasks();
ok(sent(N).join()==="write pgpsub/2026_T002","revert: only the changed row is written: "+sent(N));
N.log.length=0;N.P._edit("x_new1","nm","");N.P.save();drainMicrotasks();
ok(sent(N).join()==="write pgpsub/2026_x_new1","a newly added name row is still written");
var older=lead(mkStore(),{no:true,ls:(function(){var x=mkMem();x.m[K]=JSON.stringify({ed:{"2026":{T003:{row:JSON.parse(mkStore()["pgpsub/2026_T003"].j),lg:JSON.parse(mkStore()["pgpsub/2026_T003"].lg),dj:true,dl:true,base:2}}}});return x})()});
older.tries.length=0;older.P.save();drainMicrotasks();
ok(older.tries.length===1&&older.asks.length===1,"same content but older version → not skipped, conflict is asked");
/* កំណត់ត្រាប្រឹក្សា */
var s2=mkStore(),C2=lead(s2),rec={tnm:"គ្រូ អនុ",date:"2026-11-10",rd:"1",goals:[{title:"g",fb:"FB-OWN"},{title:"",fb:""},{title:"",fb:""}],concl:""};
C2.S.tab="con";C2.S.con.t="T002";C2.S.con.list=[{id:"a",t:"T002",y:"2026",r:1,u:"x",ub:"T002",o:"T002",j:JSON.parse(JSON.stringify(rec))}];
C2.S.con.cur={id:"a",t:"T002",y:"2026",r:1,dirty:true,rec:JSON.parse(JSON.stringify(rec))};C2.log.length=0;C2.tries.length=0;C2.click("savecon");
ok(!sent(C2).length&&C2.tries.length===0&&s2["pgpcon/a"].r===1&&!C2.S.con.cur.dirty,"unchanged consultation is not written");
C2.S.con.cur.rec.concl="NEW";C2.S.con.cur.dirty=true;C2.click("savecon");
ok(sent(C2).join()==="write pgpcon/a"&&s2["pgpcon/a"].r===2,"changed consultation is written");
/* ផែនការផ្ទាល់ខ្លួន */
var s3={},G4=personal({store:s3});G4.type("info.name","FIRST");G4.save();
var r1=s3["pgp/T001_2026"].r;G4.type("info.name","SECOND");G4.type("info.name","FIRST");G4.save();
ok(s3["pgp/T001_2026"].r===r1&&!G4.P.dirty()&&!(PK in G4.ls.m),"personal plan: reverted edit not written, draft cleared");
G4.type("info.name","THIRD");G4.save();ok(s3["pgp/T001_2026"].r===r1+1,"personal plan: real edit written");

print("pgp: checks "+n+" bad "+bad);
