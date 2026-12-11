/* 🧪 តំណលទ្ធផលសិស្ស ៖ stlink.js (កូដពិត) · ដំណើរការ៖ jsc tests/stlink.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function eq(a,b,m){ok(JSON.stringify(a)===JSON.stringify(b),m+" got "+JSON.stringify(a)+" want "+JSON.stringify(b))}
var window=this;
load("stlink.js");
var S=window.STL;

var rec={v:1,name:"សិស្ស គំរូ",cls:"10NGS-B",mo:"2026-12",teacher:"គ្រូ គំរូ",band:"avg",status:"ត្រូវពង្រឹងបន្ថែម",pct:63,score:"94.5/150",
  tests:[{kind:"តេស្តទី១",title:"ពហុធា 😀",right:6,total:10}],
  lessons:[{lesson:"ពហុធា",right:6,total:10,rate:60,avg:72}],
  weak:[{lesson:"ពហុធា",point:"ការដាក់ជាផលគុណកត្តា",right:1,total:4,state:"fail",go:"g=10&l=11&v=1&p=3"},{lesson:"សំណុំ",point:"",right:3,total:5,state:"review",go:"g=10&l=22&v=5"}],
  paper:[{title:"ប្រឡងខែធ្នូ",items:[{rn:"II",lesson:"ចំនួន",score:"3/10",state:"fail",go:"g=10&l=23&v=1"}]}]};

eq(S.clean(rec),rec,"a valid record is unchanged");

/* ---------- បំប្លែងកូដ ---------- */
var code=S.plainCode(rec);
ok(/^j[A-Za-z0-9_-]+$/.test(code),"code is URL safe");
var got=null,err=null;
S.unpack(code).then(function(r){got=r},function(e){err=e.message});
drainMicrotasks();
eq(got,rec,"Khmer + emoji round trip");
function fails(c,m){var e=null,v=null;S.unpack(c).then(function(r){v=r},function(x){e=x.message});drainMicrotasks();ok(v===null&&e!==null,m+" got "+JSON.stringify(v))}
fails("","empty");
fails("j","too short");
fails(code.slice(0,code.length-9),"truncated link");
fails("x"+code.slice(1),"unknown format");
fails("j!!!!","not base64url");
fails("j"+new Array(13000).join("A"),"over the size limit");
fails(null,"not a string");
["a","ab","abc","abcd"].forEach(function(t){
  var r=null;S.unpack(S.plainCode(S.clean({v:1,name:t,mo:"2026-01"}))).then(function(x){r=x});drainMicrotasks();
  ok(r&&r.name===t,"base64 tail length "+t.length);
});

/* ---------- ទិន្នន័យក្លែង ---------- */
eq([S.clean(null),S.clean({}),S.clean({v:2,name:"a",mo:"2026-12"}),S.clean({v:1,name:"",mo:"2026-12"}),S.clean({v:1,name:"a",mo:"2026-13"}),S.clean({v:1,name:"a",mo:"<b>"})],[null,null,null,null,null,null],"invalid records are refused");
function link(go){return S.clean({v:1,name:"a",mo:"2026-12",weak:[{lesson:"x",go:go}]}).weak[0].go}
eq(["javascript:alert(1)","https://evil.example","g=10&l=11&v=1'onclick=x","g=10&l=11&v=9","g=10&l=11&v=1&c=abcd",5].map(link),["","","","","",""],"only g=&l=&v=[&p=] practice targets");
eq(["g=10&l=11&v=1","g=12&l=102&v=5","g=10&l=11&v=1&p=3"].map(link),["g=10&l=11&v=1","g=12&l=102&v=5","g=10&l=11&v=1&p=3"],"real practice targets pass");
var evil=S.clean({v:1,name:"<img src=x onerror=alert(1)>",cls:"\"><script>",mo:"2026-12",teacher:"'<b>",band:"\" onmouseover=\"x",status:"<i>",score:"<s>",
  tests:[{kind:"<u>",title:"' onload='x",right:"<",total:-4}],lessons:[{lesson:"<svg>",rate:"50\"><x",avg:900}],
  weak:[{lesson:"<a>",point:"<p x>",state:"zz"}],paper:[{title:"<h1>",items:[{rn:"<x>",lesson:"<y>",score:"<z>"}]}]});
var H=S.html(evil);
ok(!/<img|<script|<svg|<b>x|<u>|<h1>|<a>|<p x>|<x>|<y>|<z>|<i>(?!<)|onload='x|onmouseover="/.test(H.replace(/<i style='width:\d+%'><\/i>/g,"")),"every string is escaped");
eq([evil.band,evil.pct,evil.tests[0].right,evil.tests[0].total,evil.lessons[0].rate,evil.lessons[0].avg,evil.weak[0].state],["inc",null,0,0,null,null,"ok"],"bad values fall back safely");
var big=S.clean({v:1,name:new Array(999).join("ក"),mo:"2026-12",weak:new Array(50).join(",").split(",").map(function(){return{lesson:"x"}}),tests:[null,5,{kind:"k"}],paper:"no"});
eq([big.name.length,big.weak.length,big.tests.length,big.paper],[80,S.MAX.weak,1,[]],"lengths are capped and junk dropped");

/* ---------- ការបង្ហាញ ---------- */
var V=S.html(rec);
ok(V.indexOf("href='practice.html#g=10&amp;l=11&amp;v=1&amp;p=3'")>=0&&V.indexOf("តែចំណុចនេះ")>=0,"mapped sub-topic button");
ok(V.indexOf("href='practice.html#g=10&amp;l=22&amp;v=5'")>=0&&V.indexOf("ទាំងមេរៀន")>=0,"unmapped topic opens the whole lesson");
ok(V.indexOf("មធ្យមថ្នាក់")>=0&&V.indexOf("ផ្នែក II")>=0&&V.indexOf("៦៣%")>=0&&V.indexOf("94.5/150")>=0,"score, class average and paper section shown");
var empty=S.html(S.clean({v:1,name:"a",mo:"2026-12",band:"inc",status:"មិនទាន់ពេញលេញ"}));
ok(empty.indexOf("<b>—</b>")>=0&&empty.indexOf("ប្រៀបធៀប")<0&&empty.indexOf("ប្រឡងលើក្រដាស")<0&&empty.indexOf("មិនទាន់មានលទ្ធផលតេស្ត")>=0,"month with no tests");

/* ---------- សារ · ការបិទភ្ជាប់ ---------- */
var url="https://example.org/app/student.html#r="+code,msg=S.message(rec,url);
ok(msg.indexOf("សិស្ស គំរូ")>=0&&msg.indexOf("ខែធ្នូ ឆ្នាំ២០២៦")>=0&&msg.indexOf("10NGS-B")>=0&&msg.indexOf("\n"+url+"\n")>=0,"message has name, month, class and the link on its own line");
eq([S.extract(msg),S.extract(url),S.extract("  "+code+"  "),S.extract(url+" thanks")],[code,code,code,code],"paste: whole message, link, bare code");
eq([S.extract(""),S.extract("hello"),S.extract("https://example.org/student.html"),S.extract(null)],["","","",""],"paste without a result link");

/* ---------- រក្សាទុកតាមខែ ---------- */
function m(name,mo,pct){return S.clean({v:1,name:name,cls:"9A",mo:mo,pct:pct})}
var L=S.merge([],m("a","2026-11",10));
L=S.merge(L,m("a","2026-12",20));L=S.merge(L,m("a","2026-10",30));
eq(L.map(function(r){return r.mo}),["2026-12","2026-11","2026-10"],"newest month first");
L=S.merge(L,m("a","2026-11",99));
eq([L.length,L[1].pct],[3,99],"a newer link replaces the same month");
eq(S.merge(L,m("b","2026-11",1)).length,4,"another student on a shared phone is kept apart");
var many=[];for(var i=1;i<=12;i++)many=S.merge(many,m("a","2025-"+(i<10?"0":"")+i,1));
many=S.merge(many,m("a","2026-01",1));
eq([many.length,many[0].mo,many[11].mo],[12,"2026-01","2025-02"],"keeps the 12 newest");

/* ---------- 🔑 កូដសិស្ស ---------- */
var K="ABCDE23456";
eq([S.normCode("abcde-23456"),S.normCode(" ABCDE 23456 "),S.normCode("ABCDE2345"),S.normCode("ABCDE23450"),S.normCode("ABCDEI3456"),S.normCode(null)],[K,K,"","","",""],"codes: any case, dash or space · wrong length, 0 and I refused");
eq(S.fmtCode(K),"ABCDE-23456","shown in two groups");
var cm=S.codeMessage("សិស្ស គំរូ","10NGS-B",K,"https://example.org/student.html");
ok(cm.indexOf("https://example.org/student.html#k="+K)>=0&&cm.indexOf("ABCDE-23456")>=0,"code message has the link and the code");
eq([S.extractKey(cm),S.extractKey("abcde-23456"),S.extractKey("ABCDE23456"),S.extractKey("https://x/student.html#k=ABCDE-23456"),S.extractKey("កូដ ABCDE-23456 ណា")],[K,K,K,K,K],"typed, pasted message or link");
eq([S.extractKey(""),S.extractKey("hello"),S.extractKey(url),S.extractKey(msg)],["","","",""],"an offline result link is not mistaken for a code");
eq(S.extract(cm),"","a code message is not an offline link");
var head=S.headOf(S.restObj({name:{stringValue:"ដារា"},cls:{stringValue:"10A"},o:{stringValue:"T1"},months:{mapValue:{fields:{"2026-12":{stringValue:"t1"},"2027-01":{stringValue:"t2"},"junk":{stringValue:"x"}}}}}));
eq(head,{name:"ដារា",cls:"10A",months:{"2026-12":"t1","2027-01":"t2"}},"REST document decoded");
eq(S.headOf(S.restObj({name:{stringValue:"a"},months:{mapValue:{}}})).months,{},"code with nothing published");
eq([S.headOf(null),S.headOf({})],[null,null],"missing document");
eq([S.monthRec({j:JSON.stringify(rec)},"2026-12").name,S.monthRec({j:JSON.stringify(rec)},"2027-01"),S.monthRec({j:"{"},"2026-12"),S.monthRec(null,"2026-12")],[rec.name,null,null,null],"month document checked");

function mr(mo,pct){return S.clean({v:1,name:"ដារា",cls:"10A",mo:mo,pct:pct})}
var link={c:K,n:"ដារា",cls:"10A",m:{}},P=S.syncPlan(link,head,[]);
eq([P.fetch,P.drop],[["2027-01","2026-12"],[]],"first link fetches every month, newest first");
var manual=m("ផ្សេង","2026-11",5);
var A1=S.applySync([manual],link,head,[{mo:"2027-01",rec:mr("2027-01",70)},{mo:"2026-12",rec:mr("2026-12",60)}],[]);
eq(A1.recs.map(function(r){return r.mo+":"+r.pct}),["2027-01:70","2026-12:60","2026-11:5"],"months saved next to an offline result");
eq(link.m,{},"input is not modified");
P=S.syncPlan(A1.link,head,A1.recs);
eq([P.fetch,P.drop],[[],[]],"nothing new → nothing downloaded");
var head2={name:"ដារា",cls:"10A",months:{"2027-01":"t9","2027-02":"t3"}};
P=S.syncPlan(A1.link,head2,A1.recs);
eq([P.fetch,P.drop],[["2027-02","2027-01"],["2026-12"]],"new and updated months fetched, unpublished month dropped");
var A2=S.applySync(A1.recs,A1.link,head2,[{mo:"2027-02",rec:mr("2027-02",90)},{mo:"2027-01",rec:mr("2027-01",75)}],P.drop);
eq(A2.recs.map(function(r){return r.mo+":"+r.pct}),["2027-02:90","2027-01:75","2026-11:5"],"updated in place, unpublished removed, offline result kept");
eq(S.syncPlan(A2.link,head2,[manual]).fetch,["2027-02","2027-01"],"a result missing from the phone is downloaded again");
var renamed=S.applySync(A2.recs,A2.link,{name:"ដារ៉ា",cls:"10A",months:head2.months},[{mo:"2027-01",rec:S.clean({v:1,name:"ដារ៉ា",cls:"10A",mo:"2027-01"})}],[]);
eq(renamed.recs.filter(function(r){return r.mo==="2027-01"}).map(function(r){return r.name}),["ដារ៉ា"],"a corrected name replaces the old copy");
eq(S.without(A2.recs,A2.link).map(function(r){return r.mo}),["2026-11"],"unlinking removes only what the code brought");

print("stlink checks "+n+" bad "+bad);
