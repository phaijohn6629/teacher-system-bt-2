/* 🧪 obsai.js (CORE) ៖ លុបឈ្មោះគ្រូ · បញ្ចូលព្រាង AI · ស្ថានភាព pending/completed · 🔔 · ការភ្ជាប់ក្នុងកម្មវិធី
   ដំណើរការ៖ jsc tests/obsai.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var A=read("obsai.js"),S=read("script.js"),H=read("index.html"),R=read("firestore.rules"),WK=read("worker/worker.js");
eval(A.slice(A.indexOf("/*@CORE*/"),A.indexOf("/*@END*/")));
var T=[{id:"T001",name:"សុខ ដារា"},{id:"T002",name:"ចាន់ ធីតា"}];
var x=redact("លោកគ្រូ សុខ ដារា និង ចាន់ធីតា (T002) · XT0019",T);
ok(x.indexOf("ដារា")<0&&x.indexOf("ធីតា")<0&&x.indexOf("T002")<0&&x.indexOf("XT0019")>0,"names and ids redacted: "+x);
var row={sc:new Array(33).fill(null),cm:new Array(33).fill(""),g:["","ខ","","ឃ","","ច"]};row.sc[1]=4;row.cm[1]="ចាស់";
var d={sc:new Array(33).fill(null),cm:new Array(33).fill(""),g:{0:"ដំណើរការ",2:"ល្អ",4:""}};d.sc[0]=5;d.sc[2]=9;d.cm[0]="ថ្មី";
var m=mergeObserve(row,d);
ok(m.sc.length===33&&m.cm.length===33&&m.sc[0]===5&&m.sc[1]===4&&m.sc[2]===null,"scores merged; blank/out-of-range AI values never erase");
ok(m.cm[0]==="ថ្មី"&&m.cm[1]==="ចាស់"&&m.g.join("|")==="ដំណើរការ|ខ|ល្អ|ឃ||ច","stage 1 writes only g0,g2,g4: "+m.g.join("|"));
ok(overwrites(row,d)===0,"nothing existing replaced");d.sc[1]=2;ok(overwrites(row,d)===1,"replaced score counted");
var p=pendingPatch(row);ok(p.status==="pending_consultation"&&p.g.length===6&&p.g[1]===""&&p.g[3]===""&&p.g[5]==="ច"&&row.g[1]==="ខ","pending clears g1,g3 (rules) without touching the row");
var f=donePatch(row,{b1:"a",b3:"b",b5:"c"});ok(f.status==="completed"&&f.g.join("|")==="|a||b||c","stage 2 writes g1,g3,g5 + completed");
var items=noteItems({r01:{t:"T001",o:"T002",dt:"2026-12-09",cl:"10A"},r00:{t:"T003",o:"T001",dt:"2026-12-01"}},"T001",function(i){return i});
ok(items.length===2&&items[0][4]==="r00"&&items[0][3]==="p6"&&items[1][2].indexOf("09/12/2026")>0,"bell items sorted by date with row id");
ok(noteItems({},"T001",String).length===0,"no pending → no items");
/* សំណើទៅ Worker៖ គ្មាន t/o/ឈ្មោះ */
var bodies=A.match(/call\("\/(ai|notion)[^;]*;/g)||[];
ok(/var body=\{obsId:id,narrative:text\}/.test(A)&&/\{obsId:id,narrative:text\}\)\}/.test(A)&&/redact\(s\.nar1,data\)/.test(A)&&/redact\(s\.nar2,data\)/.test(A),"AI bodies = obsId + redacted narrative");
ok(A.indexOf("getIdToken()")>0&&A.indexOf('"Bearer "+tok')>0,"ID token sent");
["/ai/observe","/ai/consult","/notion/alert","/notion/resolve"].forEach(function(r){ok(WK.indexOf('"'+r+'"')>0,"worker has "+r)});
ok(H.indexOf(API)>0&&H.indexOf('id="oai"')>0&&H.indexOf("obsai.js?v=")>H.indexOf("script.js?v="),"CSP host, panel and script order");
ok(/var OBO=\[[^\]]*"status"\]/.test(S)&&!/var OBT=\[[^\]]*"status"/.test(S),"observer may write status, teacher may not");
ok(/allow update: if obsStatusOk\(\) && \(isObsHead\(\)/.test(R)&&!/changedOnly\(\[[^\]]*'status'/.test(R),"rules: only supervisors change status");
/* 🎤 ថតសំឡេង → /ai/transcribe */
ok(A.indexOf("SpeechRecognition")<0&&A.indexOf("MediaRecorder")>0&&A.indexOf('call("/ai/transcribe",{obsId:id,mime:a.mime,audio:a.audio})')>0,"mic records and uses the worker");
ok(pickMime(function(){return true})==="audio/webm;codecs=opus"&&pickMime(function(t){return t==="audio/mp4"})==="audio/mp4"&&pickMime(function(){return false})==="","Chrome webm, Safari mp4");
ok(clock(0)==="0:00"&&clock(185)==="3:05"&&addText("ក","ខ")==="ក ខ"&&addText("","ខ")==="ខ"&&addText(null,new Array(9000).join("ក")).length===8000,"clock and text append");
ok(/redact\(d\.text,data\)/.test(A)&&/red\(khmerOnly\(ai\.text\)\)/.test(WK),"transcript redacted on both sides");
ok(WK.indexOf('"/ai/transcribe"')>0&&WK.indexOf("កំណត់ត្រាសង្កេតការបង្រៀនគណិតវិទ្យានៅកម្ពុជា")>0&&WK.indexOf('"audio/mp4": "audio/m4a"')>0,"worker route, context, Safari type");
ok(WK.indexOf("MAXSEC")<0&&A.indexOf("MAXAUD=5*1024*1024")>0&&WK.indexOf("MAX_AUDIO = 5 * 1024 * 1024")>0,"same size limit");
eval(WK.slice(WK.indexOf("const MATH_WORDS"),WK.indexOf("async function aiTranscribe")).replace("const MATH_WORDS","var MATH_WORDS").replace("export function","function"));
var k=khmerOnly("គ្រូពន្យល់ f(x) = 2x + ១ ហើយ sin x สวัสดี ສະບາຍ 你好 hello Привет");
ok(k==="គ្រូពន្យល់ f(x) = 2x + ១ ហើយ sin x","foreign scripts removed, maths kept: "+k);
ok(khmerOnly("สวัสดี, hello.")===""&&khmerOnly("")===""&&khmerOnly(null)==="","nothing usable → empty");
/* ជ្រើស endpoint តាម Key · log មិនបញ្ចេញ Key */
eval(WK.slice(WK.indexOf("export function geminiUrl"),WK.indexOf("async function gemini(")).replace(/export function/g,"function"));
var vk="AQ.Ab"+"x".repeat(30),sk="AIza"+"y".repeat(35);
ok(geminiUrl(vk,"m")==="https://aiplatform.googleapis.com/v1/publishers/google/models/m:generateContent","AQ. key → Vertex AI");
ok(geminiUrl(sk,"m")==="https://generativelanguage.googleapis.com/v1beta/models/m:generateContent","AIza key → AI Studio");
var le=googleError(JSON.stringify({error:{status:"NOT_FOUND",message:"no model for "+vk+" or "+sk}}),vk);
ok(le.indexOf("NOT_FOUND: no model")===0&&le.indexOf(vk)<0&&le.indexOf(sk)<0,"Google error logged without keys: "+le);
ok(googleError("<html>"+"a".repeat(999),vk).length===300,"non-JSON error is cut short");
print("obsai: checks "+n+" bad "+bad);
