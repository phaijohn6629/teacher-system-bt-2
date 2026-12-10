/* 🧪 កិច្ចតែងការ (lpstore.js) ៖ snapshot · id · នាំចូល lpEdit · Backup · rules — ដំណើរការ៖ jsc tests/lpsave.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var Q=read("lpstore.js"),S=read("script.js"),R=read("firestore.rules"),H=read("index.html"),A=read("storeadm.js");
function kn(x){return x}
eval(Q.slice(Q.indexOf("/*@CORE*/"),Q.indexOf("/*@END*/")));
var snap={v:1,ctx:{g:"12",l:"11",sel:[{n:"3",lab:"៣",t:"ចំណុច \"ក\" <b>",up:[],fb:""},{n:"4.ក",lab:"៤.ក",t:"x",up:["៤"],fb:"4"}],miss:[],nows:[]},
  ctl:{m:"e5",t:"tps",du:90,d:"2026-12-07",w:"8",th:"T002",cl:"12A",x:{pd:"ម៉ោងទី ១",n:["45","20","2",""],ev:"a\nb",rf:["x","",""]}},P:{title:"ចំនួនកុំផ្លិច $z$",steps:[0,1,2,3,4].map(function(i){return{n:"s"+i,t:5,tc:["a"+i],ct:["$x^2$ <i>"],st:["z"],edited:i===2,fg:["complex z=1+i"]}}),obj:{knowledge:["k"],skills:[],attitude:[]},ex:{ws:["w1"]},editMt:["e5","tps"]}};
var f=fields("ឈ្មោះ",snap),back=parseSnap(f.j);
ok(JSON.stringify(back)===JSON.stringify(snap),"snapshot round-trips: lesson, points, method, duration, class, date, edited text");
ok(f.g==="12"&&f.l==="11"&&f.k==="3+4.ក"&&f.du===90&&f.cl==="12A"&&f.d==="2026-12-07"&&f.n==="ឈ្មោះ","list fields copied from the snapshot");
ok(parseSnap("{bad")===null&&parseSnap("{}")===null&&parseSnap(JSON.stringify({v:1,ctx:{g:"3",l:"1"},P:{steps:[]}}))===null&&parseSnap(JSON.stringify({v:2,ctx:snap.ctx,P:snap.P}))===null,"corrupt or foreign data rejected");
var junk=parseSnap(JSON.stringify({v:1,ctx:{g:"9",l:"3",sel:"x"},ctl:{du:7,d:"x",w:"99"},P:{steps:[{tc:5,ct:[1,null]}]}}));
ok(junk.ctx.sel.length===0&&junk.ctl.du===45&&junk.ctl.d===""&&junk.ctl.w===""&&junk.ctl.x.pd===""&&junk.ctl.x.n.join()===",,,"&&junk.ctl.x.rf.length===3&&junk.P.steps[0].tc.length===0&&junk.P.steps[0].ct.join("|")==="1|","loose values are coerced");
var d=newDoc("T001",f,"2026-12-05T00:00:00.000Z");
var keys=/function lpRec\(\)[\s\S]*?hasOnly\(\[([^\]]+)\]\)/.exec(R)[1].replace(/'/g,"").split(",").sort().join();
ok(Object.keys(d).sort().join()===keys&&d.r===1&&d.o==="T001","new doc has exactly the fields the rules allow");
var up=/match \/lpsaved\/\{id\}[\s\S]*?changedOnly\(\[([^\]]+)\]\)/.exec(R)[1].replace(/'/g,"").split(",");
ok(Object.keys(f).concat(["r","u"]).every(function(k){return up.indexOf(k)>=0})&&up.indexOf("o")<0&&up.indexOf("cr")<0,"update never changes owner or creation time");
ok(utf8("ab")===2&&utf8("ក")===3&&utf8("é")===2&&utf8("😀")===4&&tooBig(new Array(300002).join("ក"))&&!tooBig("ក"),"size limit counts bytes");
var rb=R.slice(R.indexOf("match /lpsaved/{id}"),R.indexOf("match /{document=**}",R.indexOf("match /lpsaved/{id}")));
var al=rb.match(/allow [a-z, ]+:[^;]+;/g);
ok(al.length===4&&al.every(function(a){return a.indexOf("active()")>0}),"every rule: active teacher");
ok(al.filter(function(a){return/^allow (create|update|delete)/.test(a)&&a.indexOf("myId()")>0}).length===3&&/allow read: if active\(\);/.test(rb),"any active teacher reads (observer) · writes need own id");
ok(!/allow (create|update)[^;]*isAdmin/.test(rb)&&R.indexOf("size() <= "+MAXC)>0,"Admin cannot write another teacher's plan · size matches rules");
/* ids */
var e={title:"T",steps:[]},id=migId("T001","12_11#3",e);
ok(id===migId("T001","12_11#3",e)&&id!==migId("T001","12_11#3",{title:"U",steps:[]})&&id!==migId("T001","12_11#5",e)&&id.indexOf("T001_m")===0,"import id is stable per content");
ok(newId("T001",1,0.5)!==newId("T001",2,0.5)&&newId("T001",1,0.5).indexOf("T001_")===0,"new ids");
/* នាំចូល lpEdit */
var P1=parseKey("12_11#3+4.ក"),P0=parseKey("9_5#");
ok(P1.g==="12"&&P1.l==="11"&&P1.keys.join()==="3,4.ក"&&P0.keys.length===0&&parseKey("junk")===null&&parseKey("3_1#")===null,"legacy keys parsed");
var E={"12_11#3":e,"9_5#":{title:"w"},junk:{}},done={};
ok(pendingMig(E,done).join()==="12_11#3,9_5#","all valid edits pending");
done["12_11#3"]=hash(JSON.stringify(e));ok(pendingMig(E,done).join()==="9_5#","imported one not offered again");
E["12_11#3"]={title:"changed"};ok(pendingMig(E,done).length===2,"edited again after import → offered again");
var sk=skeleton(["a","b","c","d","e"]);ok(sk.steps.length===5&&sk.steps[2].t===23&&sk.steps[4].n==="e","skeleton");
var nf=noFigs(snap.P);ok(!nf.steps[0].fg&&snap.P.steps[0].fg,"figures dropped on a copy only");
ok(!/removeItem\("lpEdit"\)|setItem\("lpEdit",/.test(Q),"import never deletes the old local edits");
/* បញ្ជី */
var row={id:"x'y",n:"<img src=x>",g:"12",l:"11",k:"3",du:45,cl:"\"12A\"",d:"2026-12-07",u:"2026-12-05T01:00:00Z"};
var lh=listHtml([row],"","");ok(lh.indexOf("<img")<0&&lh.indexOf("data-id='x&#39;y'")>0&&lh.indexOf("data-h=open")>0&&lh.indexOf("data-h=dup")>0&&lh.indexOf("data-h=del")>0,"history escapes data and offers open, duplicate, delete");
ok(matchRow(row,"12a")&&matchRow(row,"2026-12-07")&&!matchRow(row,"zzz"),"search");
ok(sortRows([{u:"a"},{u:"b"}])[0].u==="b","newest first");
/* ការតភ្ជាប់ */
ok(/lps:\["lpstore\.js\?v=\d+"\]/.test(S)&&/NEED=\{p21:\["cur","tm","lps"\]/.test(S),"p21 loads lpstore");
ok(/var BKC=\[[^\]]*"lpsaved"/.test(S)&&A.split('"lpsaved"').length===3,"full backup + storage panel");
ok(/payload\.lessonPlans=m/.test(S)&&S.indexOf('F.query(F.collection(window.db,"lpsaved"),F.where("o","==",who.id))')>0,"teacher backup includes own plans");
ok(/id="lpK"/.test(H)&&/id="lpSv"/.test(H)&&/id="lpHi"/.test(H)&&/id="lpDocSt"/.test(H),"controls present");
ok(/LPDOC\.reset\(\)/.test(S)&&/LPDOC\.applyEdit\(o\)/.test(S)&&/tx\.update\(rf/.test(Q)&&/runTransaction/.test(Q),"generate starts a new doc · edits go to the open doc · transaction update");
/* Batch 4 */
ok(/id="lpDl"[^>]*onclick="lpPdf\(\)"/.test(H)&&["lpPd","lpN1","lpN4","lpEv","lpR1","lpR3","lpHP","lpHA","lpEvB","lpRfB"].every(function(i){return H.indexOf('id="'+i+'"')>0}),"PDF button + classroom, evaluation and reflection fields");
var C=read("style.css");
ok(/height:283mm!important[^}]*padding:11mm 15mm 8mm!important/.test(C)&&/body\.lpp #lpSheets \.lp-shb\{height:264mm\}/.test(C),"print sheet holds the full paginated body (11+264+8=283)");
ok(/\.lp-a4 :is\(th,td\)\{color:#000/.test(C)&&C.indexOf(".lp-tb td,.lp-a4 .lp-tb th{overflow-wrap:anywhere")>0,"black table text in any theme · no break-word on the PDF path");
ok(S.indexOf("m.style.zoom")<0,"formula fitting does not use zoom (html2canvas)");
print("lpsave: checks "+n+" bad "+bad);
