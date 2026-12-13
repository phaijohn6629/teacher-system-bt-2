/* 🧪 វិញ្ញាសាតាមចំណុចរង ៖ ptmap.js (key CURTREE · s.pt ចាស់) ↔ exam.js (កូដពិត · ចែកវេន · ក/ខ · 🔄 · ខ្ចីកម្រិត · ការជូនដំណឹង)
   ដំណើរការពីថតគម្រោង៖ jsc tests/examsub.js */
var H=function(){return P};var P=new Proxy(H,{get:function(t,k){if(k===Symbol.toPrimitive)return function(){return""};if(k==="length")return 0;return P},apply:function(){return P},construct:function(){return P}});
var window=this;var document=P,localStorage={getItem:function(){return null},setItem:function(){}},location={hash:"",search:""},navigator={},setInterval=function(){},setTimeout=function(){},addEventListener=function(){},console={log:print,error:print,warn:print};
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;if(bad<30)print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
["practice.js","pisa12.js","practice11.js","practice10.js","practice9.js","practice8.js","practice7.js","khcal.js","curriculum7.js","curriculum8.js","curriculum9.js","curriculum10.js","curriculum11.js","curriculum12.js","curtree.js","exgen.js","ptmap.js","expaper.js","tests/ptsnap.js"].forEach(function(f){load(f)});
var $=function(){return P},inf=function(){return{school:"S"}},kn=function(x){return String(x)},esc=function(x){return String(x==null?"":x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/'/g,"&#39;")};
load("exam.js");
var E_=window.EXAM._,G=PRACT.GR[10].G,LV=[1,5,2,6,3];
var KEYS=Object.keys(PTMAP.T),K10=KEYS.filter(function(k){return+k.split("|")[0]===10});
function uniq(a){var o={};a.forEach(function(x){o[x]=1});return Object.keys(o).sort()}
function words(s){return s?s.split(" "):[]}
function inSet(x,key,ls,g){var z=PTMAP.set(g||10,ls,key);return!!(x.kd&&z&&z[x.kd])}

/* ១) key · ឈ្មោះ · លំដាប់ ដូច CURTREE */
KEYS.forEach(function(key){
  var g=+key.split("|")[0],ls=+key.split("|")[1],tree=CURTREE.get(CUR[g],ls).list,rows=PTMAP.list(g,ls);
  eq(rows.map(function(r){return r.k}),tree.map(function(N){return N.k}),key+" keys and order equal the curriculum tree");
  rows.forEach(function(r,i){ok(tree[i]&&r.n===tree[i].t,key+"#"+r.k+" name equals the curriculum")});
});
/* ២) ចំណុចកម្រិតទី១ = តារាងចាស់ (practice &p= និង p24 មិនប្ដូរ) */
/* ថ្នាក់ទី១០ ៖ ទាំង ២៦ មេរៀន · ចំណុចស្លឹកគ្មានទម្រង់ (មេរៀន ៤១–៩៤) ត្រូវតែជាបញ្ជីនេះ */
var L10=[11,12,21,22,23,31,32,33,34,41,42,43,44,51,52,61,62,63,71,72,81,82,91,92,93,94],e10=[];
var EMPTY10=["41|1.ក","41|1.ខ","41|1.គ","41|1.ឃ","41|2.ឃ","42|3","51|5","52|3.ខ","61|3","61|4","62|2","62|5","63|2.គ","71|1","71|3.ខ","71|4.ខ","72|1.ក","72|2.ខ","81|1.ក","81|1.គ","81|1.ឃ","81|3.ខ","81|3.គ","81|4.ក","82|1.ក","82|1.ខ","82|1.គ","92|3","93|3"];
eq(K10,L10.map(function(l){return"10|"+l}),"grade 10 ៖ all 26 lessons mapped");
Object.keys(OLD_L1).forEach(function(k){ok(K10.indexOf(k)>=0,k+" still mapped")});
L10.forEach(function(l){if(l<41)return;var R=PTMAP.list(10,l);R.forEach(function(r){var leaf=!R.some(function(x){return x.k.indexOf(r.k+".")===0});if(leaf&&!PTMAP.get(10,l,r.k))e10.push(l+"|"+r.k)})});
eq(e10,EMPTY10,"grade 10 ៖ leaf points without any form (lessons 41–94)");
/* ថ្នាក់ទី៧ ៖ ទាំង ២២ មេរៀន · ចំណុចស្លឹកគ្មានទម្រង់ត្រូវតែជាបញ្ជីនេះ */
var EMPTY7=["1|1","1|2","1|3","1|4.1","1|4.2","1|5.1","1|7","1|8.1","1|8.2","1|8.3","2|1.2","2|3","3|1","3|3.1","3|3.2","3|5.1","3|6.2","4|2","4|5.1","4|5.2","4|5.3","5|1.1","5|1.3","5|4.1","5|4.2","5|5.4","5|7","6|1","6|4.4","7|2.1","8|3.2","8|3.2~2","9|1","9|2","10|2.2","11|3.1","11|3.2","12|1.1","12|1.2","12|1.4","12|1.5","12|2.1","12|2.2","13|1.1","13|1.2","13|1.3","13|2.1","13|2.2","14|1","14|2","14|3","14|5.1","14|5.2","14|6","14|8","14|9","15|1.1","15|1.2","15|2.1","15|2.5","15|3.1","15|3.2","15|3.3","15|4.1","15|4.2","15|4.3","15|5.1","15|5.2","15|5.3","16|1.1","16|1.4","16|2.1","16|2.2","17|1","17|4.1","18|1","18|2.3","18|3.2","19|1.2","19|2.1","19|2.2","19|3.2","20|1","20|2","20|5","21|2"],L7=[],e7=[];for(var i7=1;i7<=22;i7++)L7.push("7|"+i7);
eq(KEYS.filter(function(k){return+k.split("|")[0]===7}),L7,"grade 7 ៖ all 22 lessons mapped");
for(var a7=1;a7<=22;a7++){var R7=PTMAP.list(7,a7);R7.forEach(function(r){var leaf=!R7.some(function(x){return x.k.indexOf(r.k+".")===0});if(leaf&&!PTMAP.get(7,a7,r.k))e7.push(a7+"|"+r.k)})}
eq(e7,EMPTY7,"grade 7 ៖ leaf points without any form");
/* ថ្នាក់ទី៨ ៖ ទាំង ១៩ មេរៀន · ចំណុចស្លឹកគ្មានទម្រង់ត្រូវតែជាបញ្ជីនេះ */
var EMPTY8=["1|2.2","2|4.2","2|4.5","2|4.6","2|4.7","4|2","5|1.1","5|1.2","5|1.3","5|1.6","5|2.1","5|2.2","5|2.3","5|2.5","5|3.2","6|5.2","6|6","7|1","7|3","8|1.2","8|2.1","10|1.2","10|3.4","12|1.2.ក","12|1.2.ខ","12|1.2.គ","12|1.3.ក","12|1.3.ខ","12|3.1","12|3.2","12|4.1","12|4.2","14|2","16|1.2","16|2.1","16|2.2","17|2","17|3","18|1","18|2","19|1"],L8=[],e8=[];for(var i8=1;i8<=19;i8++)L8.push("8|"+i8);
eq(KEYS.filter(function(k){return+k.split("|")[0]===8}),L8,"grade 8 ៖ all 19 lessons mapped");
for(var a8=1;a8<=19;a8++){var R8=PTMAP.list(8,a8);R8.forEach(function(r){var leaf=!R8.some(function(x){return x.k.indexOf(r.k+".")===0});if(leaf&&!PTMAP.get(8,a8,r.k))e8.push(a8+"|"+r.k)})}
eq(e8,EMPTY8,"grade 8 ៖ leaf points without any form");
/* ថ្នាក់ទី៩ ៖ ទាំង ១៨ មេរៀន · ចំណុចគ្មានទម្រង់ត្រូវតែជាបញ្ជីនេះ (ខ្វះ ឬលើស = បរាជ័យ) */
var EMPTY9=["5|1","12|1.2","13|2.1"],l9=[],e9=[];for(var i9=1;i9<=18;i9++)l9.push("9|"+i9);
eq(KEYS.filter(function(k){return+k.split("|")[0]===9}),l9,"grade 9 ៖ all 18 lessons mapped");
/* ថ្នាក់ទី១២ ៖ ទាំង ១៧ មេរៀន · ចំណុចគ្មានទម្រង់ត្រូវតែជាបញ្ជីនេះ */
var L12=[11,22,23,31,32,41,42,43,51,61,62,71,81,82,83,101,102],EMPTY12=["11|1","23|3","51|2.ក"],e12=[];
eq(KEYS.filter(function(k){return+k.split("|")[0]===12}),L12.map(function(l){return"12|"+l}),"grade 12 ៖ all 17 lessons mapped");
/* ថ្នាក់ទី១១ ៖ ២៥ មេរៀន · ចំណុចគ្មានទម្រង់ត្រូវតែជាបញ្ជីនេះ */
var L11=[11,12,13,14,15,16,21,22,31,32,33,34,35,51,52,53,61,62,63,71,81,82,83,84,85],e11=[];
var EMPTY11=[];
eq(KEYS.filter(function(k){return+k.split("|")[0]===11}),L11.map(function(l){return"11|"+l}),"grade 11 ៖ all 25 lessons mapped");
L11.forEach(function(l){PTMAP.list(11,l).forEach(function(r){if(!PTMAP.get(11,l,r.k))e11.push(l+"|"+r.k)})});
eq(e11,EMPTY11,"grade 11 ៖ points without any form");
eq(KEYS.length,L7.length+L8.length+l9.length+K10.length+L11.length+L12.length,"no other grade is mapped yet");
L12.forEach(function(l){PTMAP.list(12,l).forEach(function(r){if(!PTMAP.get(12,l,r.k))e12.push(l+"|"+r.k)})});
eq(e12,EMPTY12,"grade 12 ៖ points without any form");
for(var l=1;l<=18;l++)PTMAP.list(9,l).forEach(function(r){if(!PTMAP.get(9,l,r.k))e9.push(l+"|"+r.k)});
eq(e9,EMPTY9,"grade 9 ៖ points without any form");
eq(PTMAP.list(9,5).map(function(r){return r.k}),["1","2","3","4"],"grade 9 lesson 5 has points 1–4");
Object.keys(OLD_L1).forEach(function(key){var ls=+key.split("|")[1];
  Object.keys(OLD_L1[key]).forEach(function(p){var o=PTMAP.get(10,ls,+p);eq(o&&uniq(words(o.k)),uniq(words(OLD_L1[key][p])),key+"&p="+p+" same forms as before")})});
/* ៣) s.pt ចាស់ → key ៖ គ្រប់ក្រុមចាស់បកប្រែបាន · ទម្រង់ចាស់នៅគ្រប់ លើកលែងតែ ៦ ដែលកម្មវិធីសិក្សាដាក់ក្រោមចំណុចផ្សេង */
var MOVED={"10|11":["s10_deg"],"10|21":["g10l_tt"],"10|22":["set10_pw","set10_pwr","b22_2","set10_cm"]};
Object.keys(OLD_PTK).forEach(function(key){var ls=+key.split("|")[1],all={};
  Object.keys(OLD_PTK[key]).forEach(function(p){var keys=PTMAP.legacy(10,ls,+p),set=PTMAP.set(10,ls,keys)||{};
    ok(keys.length>0,key+" s.pt="+p+" translates");
    words(OLD_PTK[key][p]).forEach(function(z){all[z]=1;ok(set[z]||(MOVED[key]||[]).indexOf(z)>=0,key+" s.pt="+p+" keeps form "+z+" → "+keys)})});
  Object.keys(all).forEach(function(z){ok(!!PTMAP.set(10,ls,PTMAP.list(10,ls).map(function(r){return r.k}))[z],key+" "+z+" still selectable")})});
eq(PTMAP.legacy(10,11,0),[],"no legacy point");eq(PTMAP.legacy(11,99,2),[],"unmapped lesson has no legacy point");eq(PTMAP.legacy(10,11,99),[],"unknown legacy point");
eq(E_.subOf(9,{ls:1,lv:2,sub:["9","3","1","2"]}),["3","1","2"],"grade 9 unknown keys are dropped, saved order kept");
eq(E_.subOf(9,{ls:5,lv:2,sub:["1","2"]}),["2"],"grade 9 point without forms is dropped");
eq(E_.subOf(9,{ls:1,lv:"t:x",sub:["1"]}),[],"grade 9 exam templates ignore sub-points");
eq(E_.subOf(10,{ls:12,lv:2,pt:5}),["2.ខ"],"old saved section keeps its point");
eq(E_.subOf(10,{ls:12,lv:2,pt:5,sub:["1"]}),["1"],"s.sub wins over s.pt");
eq(E_.subOf(10,{ls:12,lv:"t:x",sub:["1"]}),[],"exam templates ignore sub-points");
eq(E_.subOf(10,{ls:12,lv:2,sub:["9.ក","1.ក"]}),["1.ក"],"unknown keys are dropped");

/* ៤) គ្មានធីក = ដូចដើម (គ្មានវាល sp/lv · គ្មានការជូនដំណឹង) */
var s0={ls:11,lv:2,n:4,pts:4,inst:""};E_.fill(s0,10);
ok(s0.it.length===4&&s0.it.every(function(x){return!("sp"in x)&&!("lv"in x)&&!("fb"in x)&&x.kd}),"nothing ticked → items unchanged");
eq(E_.subNotes(10,s0,false),[],"nothing ticked → no notes");

/* ៥) គ្រប់មេរៀន · គ្រប់ចំណុច · គ្រប់កម្រិត ៖ លំហាត់នៅក្នុងចំណុចជានិច្ច · ខ = ចំណុចនិងទម្រង់ដូច ក */
var cells=0,borrowed=0,made=0,pg={7:[0,0],8:[0,0],9:[0,0],10:[0,0],11:[0,0],12:[0,0]};
KEYS.forEach(function(key){var g=+key.split("|")[0],ls=+key.split("|")[1];
  PTMAP.list(g,ls).forEach(function(r){if(!PTMAP.get(g,ls,r.k))return;
    LV.concat([4]).forEach(function(lv){cells++;
      var s={ls:ls,lv:lv,n:2,sub:[r.k]},use=E_.lvFor(g,ls,lv,r.k);ok(use&&use!==4,key+" "+r.k+" L"+lv+" has a usable level");
      if(use!==lv)borrowed++;else ok(E_.nForms(g,ls,lv,r.k)>0,key+" "+r.k+" own level");
      E_.fill(s,g);E_.fill(s,g,"itB");
      s.it.concat(s.itB).forEach(function(x){made++;ok(inSet(x,r.k,ls,g)&&x.sp===r.k&&x.lv===use&&!x.fb,key+" "+r.k+" L"+lv+" item stays in the point ("+x.kd+")")});
      s.it.forEach(function(x,j){pg[g][1]++;if(x.kd===s.itB[j].kd)pg[g][0]++;ok(s.itB[j].sp===x.sp&&s.itB[j].lv===x.lv,key+" "+r.k+" paper ខ same point and level")});
      var notes=E_.subNotes(g,s,true);ok(use===lv?!notes.some(function(t){return/ខ្ចី/.test(t)}):notes.some(function(t){return/ខ្ចី/.test(t)}),key+" "+r.k+" L"+lv+" borrow note shown only when borrowing")})})});
[7,8,9,10,11,12].forEach(function(g){ok(pg[g][0]/pg[g][1]>0.95,"grade "+g+" paper ខ uses the same form as paper ក ("+pg[g].join("/")+")")});
/* កម្រិតខ្ចី = ជិតបំផុត */
eq(E_.lvFor(10,11,2,"1.ក"),5,"10·11 ឯកធា has no level 3 → nearest lower (key 5)");

/* ៦) ចែកវេន · ធីកមេ/កូន · 🔄 */
var sec={ls:11,lv:5,n:5,pts:4},Ex={id:"e1",ab:true,secs:[sec]};E_.X.E=Ex;
E_.subSet(Ex,10,0,"3",true);E_.subSet(Ex,10,0,"2.ခ".replace("ခ","ខ"),true);E_.subSet(Ex,10,0,"1.ក",true);
eq(sec.sub,["1.ក","2.ខ","3"],"keys kept in curriculum order");
eq(sec.it.map(function(x){return x.sp}),["1.ក","2.ខ","3","1.ក","2.ខ"],"round-robin across points");
eq(sec.itB.map(function(x){return x.sp}),sec.it.map(function(x){return x.sp}),"paper ខ follows the same order");
ok(sec.it.every(function(x){return inSet(x,x.sp,11)}),"each item from its own point");
ok(sec.pts===4,"score (s.pts) untouched by ticking");
E_.subSet(Ex,10,0,"3.ក",true);eq(sec.sub,["1.ក","2.ខ","3.ក"],"ticking a child unticks its parent");
E_.subSet(Ex,10,0,"3",true);eq(sec.sub,["1.ក","2.ខ","3"],"ticking a parent unticks its children");
for(var t=0;t<60;t++){var j=t%5,keep=sec.it[j].sp,ks=E_.subOf(10,sec);
  var F={sp:keep,set:PTMAP.set(10,11,keep),lv:E_.lvFor(10,11,sec.lv,keep)};
  sec.it[j]=E_.mkItem(10,11,sec.lv,sec.it.concat(sec.itB),"",F);ok(sec.it[j].sp===keep&&inSet(sec.it[j],keep,11),"🔄 keeps the item's point")}
ok(/filt\(g,s,ks,s\.it\[j\],j\)/.test(read("exam.js")),"🔄 handler passes the item's own point");
var few={ls:11,lv:5,n:2,sub:["1.ក","2.ខ","3"]};E_.fill(few,10);
ok(E_.subNotes(10,few,false).some(function(t){return/មិនទាន់មានលំហាត់ពីចំណុច ៣/.test(t)}),"fewer items than points → says which point is missing");
E_.subSet(Ex,10,0,null,false);ok(!("sub"in sec)&&!("pt"in sec)&&sec.it.every(function(x){return!("sp"in x)}),"clear all → whole lesson again");
var old={ls:12,lv:2,n:3,pt:5},Ex2={id:"e2",secs:[old]};E_.subSet(Ex2,10,0,"1.ខ",true);
eq(old.sub,["1.ខ","2.ខ"],"editing an old section keeps its translated point");ok(!("pt"in old),"old s.pt removed once edited");

/* ៧) ទម្រង់តិច ៖ អត្ថបទដដែល នៅក្នុងចំណុច · មិនចេញក្រៅ · ប្រាប់គ្រូ */
var real=G[11][5],fixed=null;for(var i=0;i<3000&&!fixed;i++){var q=real();if(q.kd==="g10p_mono1")fixed=q}
var other=null;for(var i2=0;i2<3000&&!other;i2++){var q2=real();if(q2.kd==="s10_add"||q2.kd==="s10_deg")other=q2}
G[11][5]=function(){return Math.random()<0.5?fixed:other};
var d=E_.mkItem(10,11,5,[{q:fixed.q,kd:fixed.kd}],"",{sp:"1.ក",set:{g10p_mono1:1},lv:5});
ok(d.kd==="g10p_mono1"&&d.dp===true&&!d.fb,"only one text in the point → stays in the point and flags the duplicate");
var f=E_.mkItem(10,11,5,[],"",{sp:"1.ក",set:{nothing:1},lv:5});ok(f.fb===true,"no matching form → whole lesson is flagged, never silent");
ok(E_.subNotes(10,{ls:11,lv:5,sub:["1.ក"],it:[f]},false).some(function(t){return/យកពីទាំងមេរៀន/.test(t)}),"fallback note shown");
G[11][5]=real;

/* ថ្នាក់ទី៩ ៖ ចំណុចគ្មានទម្រង់ = ធីកមិនបាន */
var h9=E_.subHtml(9,{ls:5,lv:2},0);ok((h9.match(/data-sub=/g)||[]).length===4&&/data-sub='0\|1'[^>]*disabled/.test(h9)&&!/data-sub='0\|2'[^>]*disabled/.test(h9),"9·5 ៖ point 1 disabled, point 2 usable");

/* ៨) បញ្ជីធីក · អ្វីដែលផ្ញើទៅសិស្ស */
E_.X.E={id:"e3",ab:false,secs:[{ls:11,lv:5,n:2,sub:["1.ក"],it:[],pts:4}]};
var h=E_.subHtml(10,E_.X.E.secs[0],0),rows=PTMAP.list(10,11);
eq((h.match(/data-sub=/g)||[]).length,rows.length,"one checkbox per curriculum point");
ok(/data-sub='0\|1\.ក' checked/.test(h),"ticked point is checked");ok(/<details class=ex-sub data-subsec=0>/.test(h),"collapsed by default");
ok(E_.subHtml(10,{ls:22,lv:2},0).indexOf("disabled")>0,"point without any form is disabled");
eq(E_.subHtml(11,{ls:99,lv:2},0),"","unmapped lesson shows no checklist");
ok((E_.subHtml(11,{ls:63,lv:2},0).match(/data-sub=/g)||[]).length===PTMAP.list(11,63).length,"grade 11 checklist has one box per point");
ok((E_.subHtml(12,{ls:11,lv:2},0).match(/data-sub=/g)||[]).length===PTMAP.list(12,11).length,"grade 12 checklist has one box per point");
eq(E_.subOf(12,{ls:11,lv:"t:x",sub:["2"]}),[],"grade 12 exam templates ignore sub-points");
var pub=E_.pub({secs:[{pts:4,inst:"",sub:["1.ក"],it:[{q:"q",fig:"",ans:"a",sol:"s",kd:"k",sp:"1.ក",lv:5,fb:true,dp:true}]}]});
eq(JSON.parse(pub).secs[0],{pts:4,inst:"",it:[{q:"q",fig:""}]},"students receive question text and figure only");
var css=read("style.css");ok(/\.ex-sub\{/.test(css)&&/min-height:44px/.test(css.slice(css.indexOf(".ex-sub{"),css.indexOf(".ex-inst{"))),"checklist styles with 44px phone targets");
ok(read("expaper.js").indexOf("ex-sub")<0,"print CSS untouched");
/* <br> ក្នុងអត្ថបទសំណួរ (វិញ្ញាសាចាស់ដែលរក្សាទុក) → ចុះបន្ទាត់ មិនបង្ហាញជាអក្សរ */
var brS={pts:4,inst:"",it:[{q:"ក<br>ខ<BR/>គ<br />ឃ",fig:"",ans:"",sol:""}]},brH=window.EXP.html({title:"t",g:9,secs:[brS]},false);
ok(brH.indexOf("ក<br>ខ<br>គ<br>ឃ")>=0&&!/&lt;br/i.test(brH),"<br> in question text becomes a line break");
ok(read("practice9.js").indexOf("<br")<0,"grade 9 generators use \\n, not <br>");
print("examsub: cells "+cells+" borrowed "+borrowed+" items "+made+" checks "+n+" bad "+bad);
