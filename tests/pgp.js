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
ok(/function pgpMount\(\)\{[\s\S]{0,120}if\(!canK\(\)\)\{/.test(S)&&S.indexOf('LAZY.pgp=isAdm()?["pgplead.js?v=')>0&&/:\["pgplead\.js\?v=\d+"\];/.test(S),"mount: leads only get pgplead.js, own plan Admin only");
ok(!/var LAZY=\{[^\n]*pgp/.test(S)&&!/var SNG=[^\n]*p23/.test(S)&&!/var FN=[^\n]*p23/.test(S),"not in static lists");
ok(S.indexOf('if(p==="p23"&&!canK())p="p0"')>0,"show() guard");
ok(!/var BKC=\[[^\]]*"pgp"/.test(S)&&S.indexOf('F.collection(window.db,"pgp"),F.where("o","==",who.id)')>0,"backup uses owner query");
var rb=R.slice(R.indexOf("match /pgp/{id}"),R.indexOf("function pgpLead()"));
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
ok(state(cleanRow({s1:"rev",s2:"ok"}))==="ok"&&match(rw[2],"គ","rev")&&!match(rw[2],"ក",""),"state and filter");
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
var ch=conHtml({tnm:"<i>",goals:[{title:"<u>",fb:"</div><script>"}],concl:"c",date:"2026-12-05",rd:"2"},"2026",{school:"s",headName:"<s>",fs:9});
ok(conHtml({concl:"a\n\nb"},"2026",{school:"s",compact:true}).indexOf(">a b</div>")>0,"compact joins lines");
ok(ch.indexOf("<i></i><i></i>")>0&&ch.indexOf("<u>")<0&&ch.indexOf("<script")<0&&ch.indexOf("<s>")<0&&ch.indexOf("<b><i>")<0,"consultation escaped, empty goals ruled");
var a=ch.indexOf(L_MGMT),b2=ch.indexOf(L_TEACHER),c2=ch.indexOf("<div class='rb moul'>"+L_HEAD);
ok(a>0&&a<b2&&b2<c2&&(ch.match(/class='rc rc/g)||[]).length===3&&ch.indexOf("--pgl-fs:9pt")>0&&ch.indexOf("លើកទី ២")>0,"3 signature blocks, round, font size");
})();
["pgpsub","pgpcon"].forEach(function(k){
  var i=R.indexOf("match /"+k+"/{id}"),blk=R.slice(i,R.indexOf("\n    }",i)),al=blk.match(/allow [^;]+;/g)||[];
  ok(i>0&&al.length>=3&&al.every(function(x){return x.indexOf("pgpLead()")>0}),k+" rules: leads only");
  ok(S.indexOf('"'+k+'"')>0&&read("storeadm.js").indexOf('"'+k+'"')>0,k+" in backup and storage panel");
});
var tc=(read("style.css").match(/\.pg\.pgl table\.ct\.pgl-t :is\(th,td\),[^{]*\{[^}]*\}/)||[""])[0].replace(/\/\*[\s\S]*?\*\//g,"");
ok(tc.indexOf("overflow-wrap:anywhere")>0&&tc.indexOf("break-word")<0&&tc.indexOf("break-all")<0&&tc.indexOf("letter-spacing:0")>0,"report cells keep Khmer clusters in PDF download (no break-word)");
ok(R.indexOf("function pgpLead() { return isAdmin() || isObsLead(); }")>0,"lead = Admin or klead");
ok(H.indexOf("pgplead.js")<0&&Q.indexOf('collection(root.db,"pgp")')<0&&Q.indexOf('"pgp",')<0,"lead file never reads the private plan");
print("pgp: checks "+n+" bad "+bad);
