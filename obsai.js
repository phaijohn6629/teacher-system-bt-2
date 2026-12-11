/* ========================================================================
   🤖 AI សង្កេតថ្នាក់ (p6) · 🎤 ថតសំឡេង → អក្សរខ្មែរ · 🔔 រង់ចាំពិគ្រោះយោបល់
   - ដំណាក់កាលទី១ (status "")៖ ការបរិយាយ → Worker /ai/observe → ព្រាង sc[33] · cm[33] · g[0,2,4]
     អ្នកសង្កេតពិនិត្យ → ដាក់ចូលទម្រង់ → «ផ្ញើទៅរង់ចាំពិគ្រោះ» (status = pending_consultation + Notion)
   - ដំណាក់កាលទី២ (pending_consultation)៖ ការពិគ្រោះ → /ai/consult → ព្រាង g[1,3,5] → រក្សាទុក (completed + លុប Notion)
   - ផ្ញើទៅ Worker តែ Firebase ID Token · obsId · អត្ថបទ (លុបឈ្មោះ/លេខសម្គាល់គ្រូមុនផ្ញើ · Worker លុបម្ដងទៀត)
   - 🎤 MediaRecorder (webm / mp4) → /ai/transcribe → លុបឈ្មោះគ្រូ → បន្ថែមចូលប្រអប់ · សំឡេងមិនត្រូវបានរក្សាទុក
   - 🔔 listener លើជួរ status == pending_consultation ប៉ុណ្ណោះ (អានតិច) → បាត់ដោយខ្លួនឯងពេល completed
   ផ្ទុកក្រោយ script.js
   ======================================================================== */
(function(root){
"use strict";
/*@CORE*/
var API="https://rean-math-ai.phaijohn.workers.dev",PENDING="pending_consultation",DONE="completed",MAXT=8000;
/* 🎤 ថតយូរបំផុត ៣ នាទី · ≤ 5 MB (ដូច MAX_AUDIO ក្នុង worker.js) */
var MAXSEC=180,MAXAUD=5*1024*1024,MIMES=["audio/webm;codecs=opus","audio/webm","audio/mp4"];
function pickMime(ok){for(var i=0;i<MIMES.length;i++)if(ok(MIMES[i]))return MIMES[i];return""}
function clock(sec){return Math.floor(sec/60)+":"+("0"+sec%60).slice(-2)}
function addText(old,t){old=String(old||"");return(old+(old&&!/\s$/.test(old)?" ":"")+t).slice(0,MAXT)}
function reEsc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}
/* លុបឈ្មោះ និងលេខសម្គាល់គ្រូ (ដូច makeRedactor ក្នុង worker.js) */
function redact(text,teachers){
  var s=String(text==null?"":text),names=[],ids=[];
  (teachers||[]).forEach(function(t){var n=String(t&&t.name||"").trim();if(n.length>=3)names.push(n);if(t&&t.id)ids.push(String(t.id))});
  names.sort(function(a,b){return b.length-a.length});
  names.forEach(function(n){s=s.replace(new RegExp(n.split(/[\s​]+/).map(reEsc).join("[\\s\\u200B]*"),"g"),"[គ្រូ]")});
  ids.forEach(function(i){s=s.replace(new RegExp("(^|[^A-Za-z0-9])"+reEsc(i)+"(?![A-Za-z0-9])","gi"),"$1[គ្រូ]")});
  return s;
}
function six(g){var a=[],i;for(i=0;i<6;i++)a.push(g&&typeof g[i]==="string"?g[i]:"");return a}
function isScore(v){return typeof v==="number"&&v%1===0&&v>=0&&v<=5}
/* ព្រាង AI ដំណាក់កាលទី១ + ជួរបច្ចុប្បន្ន → វាលថ្មី · តម្លៃទទេពី AI មិនលុបអ្វីដែលមានស្រាប់ */
function mergeObserve(r,d){
  var sc=[],cm=[],g=six(r.g),k;d=d||{};
  for(k=0;k<33;k++){
    var v=d.sc&&d.sc[k],o=r.sc&&r.sc[k];
    sc[k]=isScore(v)?v:(isScore(o)?o:null);
    cm[k]=String((d.cm&&d.cm[k])||(r.cm&&r.cm[k])||"");
  }
  [0,2,4].forEach(function(j){if(d.g&&d.g[j])g[j]=String(d.g[j])});
  return{sc:sc,cm:cm,g:g};
}
/* ចំនួនវាលដែលមានស្រាប់ ហើយនឹងត្រូវសរសេរជាន់ */
function overwrites(r,d){
  var m=mergeObserve(r,d),g=six(r.g),n=0,k;
  for(k=0;k<33;k++){
    if(r.sc&&isScore(r.sc[k])&&m.sc[k]!==r.sc[k])n++;
    if(r.cm&&r.cm[k]&&m.cm[k]!==r.cm[k])n++;
  }
  [0,2,4].forEach(function(j){if(g[j].trim()&&m.g[j]!==g[j])n++});
  return n;
}
/* Rules៖ ពេល pending_consultation ប្រអប់អ្នកសង្កេត g[1] និង g[3] ត្រូវទទេ */
function pendingPatch(r){var g=six(r.g);g[1]="";g[3]="";return{status:PENDING,g:g}}
function donePatch(r,box){var g=six(r.g);[1,3,5].forEach(function(j){g[j]=String(box["b"+j]||"").slice(0,7900)});return{status:DONE,g:g}}
var ERR={
  missing_token:"សូមចូលគណនីម្ដងទៀត",invalid_token:"សម័យចូលផុតកំណត់ · សូម Refresh ឬចូលម្ដងទៀត",
  not_active_teacher:"គណនីនេះគ្មានសិទ្ធិប្រើ AI",not_observer:"មានតែ ផៃ ចន និង ម៉េត បញ្ញារិទ្ធ ប៉ុណ្ណោះ",
  forbidden:"Cloud បដិសេធ · Admin ត្រូវ Publish «firestore.rules» ថ្មី",
  "permission-denied":"Cloud បដិសេធ (permission-denied) · Admin ត្រូវ Publish «firestore.rules» ថ្មី",
  observation_not_found:"ជួរសង្កេតនេះមិនទាន់មានក្នុង Cloud ទេ",not_pending:"ជួរនេះមិនស្ថិតក្នុងស្ថានភាពរង់ចាំពិគ្រោះទេ",
  not_completed:"ជួរនេះមិនទាន់បញ្ចប់ទេ",empty_narrative:"សូមសរសេរ ឬនិយាយកំណត់ត្រាជាមុនសិន",bad_narrative:"កំណត់ត្រាវែងពេក",
  too_large:"អត្ថបទវែងពេក",lesson_plan_not_found:"រកកិច្ចតែងការនោះមិនឃើញ",lesson_plan_other_teacher:"កិច្ចតែងការនោះមិនមែនរបស់គ្រូត្រូវសង្កេតទេ",
  ai_quota:"អស់កូតា AI ពេលនេះ · សូមសាកម្ដងទៀតពេលក្រោយ",ai_error:"AI មានបញ្ហា · សូមសាកម្ដងទៀត",ai_bad_output:"AI ឆ្លើយមិនត្រឹមត្រូវ · សូមសាកម្ដងទៀត",
  gemini_key_missing:"Worker មិនទាន់មាន GEMINI_API_KEY",notion_not_configured:"Worker មិនទាន់កំណត់ Notion",notion_error:"Notion មានបញ្ហា (ពិនិត្យ Database និងការ Share ទៅ Integration)",
  origin_not_allowed:"Worker មិនអនុញ្ញាតគេហទំព័រនេះ",teacher_list_unavailable:"អានបញ្ជីគ្រូមិនបាន (មិនបានផ្ញើអ្វីទៅ AI)",
  empty_audio:"មិនបានថតសំឡេងទេ · សូមសាកម្ដងទៀត",bad_audio:"ឯកសារសំឡេងខូច · សូមថតម្ដងទៀត",bad_audio_type:"Browser នេះថតសំឡេងក្នុងប្រភេទដែលមិនគាំទ្រ",
  audio_too_large:"សំឡេងវែងពេក · សូមថតជាកង់ខ្លីៗ",no_speech:"AI មិនឮពាក្យនិយាយទេ · សូមនិយាយឱ្យច្បាស់ និងជិត Microphone",not_found:"Worker មិនទាន់មានមុខងារនេះ · ត្រូវ Deploy Worker ថ្មី",
  network:"ភ្ជាប់ទៅ AI មិនបាន · សូមពិនិត្យអ៊ីនធឺណិត",save_failed:"រក្សាទុកទៅ Cloud មិនបាន",save_timeout:"Cloud ឆ្លើយយឺតពេក · សូមសាកម្ដងទៀត"
};
function errText(e){var c=String(e&&e.code||"");return ERR[c]||("កំហុស៖ "+(c||(e&&e.message)||"មិនស្គាល់"))}
/* ជួររង់ចាំ → បញ្ជី 🔔 [រូប, ចំណងជើង, ព័ត៌មាន, ទំព័រ, id] */
function noteItems(rows,me,name){
  return Object.keys(rows).sort(function(a,b){return String(rows[a].dt||"").localeCompare(String(rows[b].dt||""))||a.localeCompare(b)}).map(function(id){
    var r=rows[id]||{},head=r.o===me?"អ្នកត្រូវពិគ្រោះយោបល់ជាមួយគ្រូ":r.t===me?"ការសង្កេតថ្នាក់អ្នក រង់ចាំពិគ្រោះយោបល់":"ការសង្កេតរង់ចាំពិគ្រោះយោបល់";
    var sub=[r.o===me?name(r.t):r.t===me?name(r.o):name(r.o)+" → "+name(r.t),r.cl,r.dt?String(r.dt).split("-").reverse().join("/"):""].filter(Boolean).join(" · ");
    return["⏳",head,sub,"p6",id];
  });
}
/*@END*/

/* ======================== Browser ======================== */
var ST={},shown="",want="";
var W={key:"",un:[],parts:[],rows:{},known:{}};
function state(id){return ST[id]||(ST[id]={stt:"",aud:null,nar1:"",nar2:"",b1:null,b3:null,b5:null,lp:"",plans:null,draft:null,check:[],busy:"",msg:"",nfail:"",rev:0})}
function findRow(id){for(var i=0;i<ob.r.length;i++)if(!ob.r[i].hid&&orid(ob.r[i],i)===id)return i;return-1}
function redraw(id){state(id).rev++;if(shown===id)panel(findRow(id))}
function fail(id,e){console.warn("obsai:",e);var s=state(id);s.busy="";s.msg="⚠️ "+errText(e);redraw(id)}
function timeout(p,ms){return Promise.race([p,new Promise(function(_,no){setTimeout(function(){no({code:"save_timeout"})},ms)})])}

function call(path,body){
  var u=root.FB&&FB.auth&&FB.auth.currentUser;
  if(!u)return Promise.reject({code:"missing_token"});
  return u.getIdToken().then(function(tok){
    var ac=new AbortController(),tm=setTimeout(function(){ac.abort()},90000);
    return fetch(API+path,{method:"POST",headers:{Authorization:"Bearer "+tok,"Content-Type":"application/json"},body:JSON.stringify(body),signal:ac.signal})
      .then(function(res){return res.json().catch(function(){return{}}).then(function(j){clearTimeout(tm);if(!res.ok)throw{code:j.error||"http_"+res.status};return j})},
        function(){clearTimeout(tm);throw{code:"network"}});
  });
}
/* រង់ចាំការកែដែលមិនទាន់រក្សាទុកទៅដល់ Cloud (Worker អានជួរពី Firestore) */
function settle(){
  return new Promise(function(ok,no){var t0=Date.now();(function w(){
    if(!sy.dirty.obs&&!sy.busy.obs)return sy.fail&&sy.fail.obs?no({code:"save_failed"}):ok();
    if(Date.now()-t0>25000)return no({code:"save_timeout"});
    setTimeout(w,300);
  })()});
}
/* សរសេរជួរមួយ ហើយរង់ចាំ Cloud ទទួល · ជួរដែលមិនទាន់មានក្នុង Cloud → បង្កើតទាំងជួរ */
function write(id,patch){
  return settle().then(function(){
    var i=findRow(id),path="obsrows/"+id,has=!!(sy.cache.obs&&sy.cache.obs[path]);
    if(i<0||!sy.first.obs)throw{code:"observation_not_found"};
    if(has&&!Object.keys(patch).length)return;
    var ref=FB.doc(db,"obsrows",id);
    return timeout(has?FB.updateDoc(ref,patch):FB.setDoc(ref,Object.assign(jcl(ob.r[i]),patch)),20000).then(function(){
      var k=findRow(id);if(k>=0)Object.assign(ob.r[k],jcl(patch));
    });
  });
}
function mine(id){var i=findRow(id);return i>=0&&obsEdit(ob.r[i])?ob.r[i]:null}

/* ---------- ដំណាក់កាលទី១ ---------- */
function loadPlans(id){
  var r=mine(id),s=state(id);if(!r||!r.t)return;
  s.busy="📚 កំពុងផ្ទុកកិច្ចតែងការ…";s.msg="";redraw(id);
  FB.getDocs(FB.query(FB.collection(db,"lpsaved"),FB.where("o","==",r.t))).then(function(sn){
    var a=[];sn.forEach(function(d){var v=d.data();a.push({id:d.id,u:String(v.u||""),t:[v.n,v.cl,v.d].filter(Boolean).join(" · ")})});
    a.sort(function(x,y){return y.u.localeCompare(x.u)});
    s.plans=a;s.busy="";if(!a.length)s.msg="គ្រូនេះមិនទាន់មានកិច្ចតែងការដែលបានរក្សាទុកទេ";redraw(id);
  }).catch(function(e){fail(id,e)});
}
function observe(id){
  var s=state(id);if(micBusy(id))return;
  if(!mine(id))return;
  var text=redact(s.nar1,data).trim().slice(0,MAXT);
  if(!text){fail(id,{code:"empty_narrative"});return}
  s.busy="🤖 AI កំពុងវិភាគ… (អាចប្រើពេលដល់ ១ នាទី)";s.msg="";s.draft=null;redraw(id);
  write(id,{}).then(function(){
    var body={obsId:id,narrative:text};if(s.lp)body.lessonPlanId=s.lp;
    return call("/ai/observe",body);
  }).then(function(d){s.draft=d;s.busy="";redraw(id)}).catch(function(e){fail(id,e)});
}
function applyDraft(id){
  var r=mine(id),s=state(id),d=s.draft;if(!r||!d||r.status)return;
  var n=overwrites(r,d);
  if(n&&!confirm("ទម្រង់នេះមានទិន្នន័យរួចហើយ "+kn(n)+" វាល នឹងត្រូវជំនួសដោយព្រាង AI។ បន្តទេ?"))return;
  var m=mergeObserve(r,d);r.sc=m.sc;r.cm=m.cm;r.g=m.g;
  s.check=[];m.sc.forEach(function(v,k){if(d.sc&&isScore(d.sc[k])&&(!d.basis||d.basis[k]!=="observed"))s.check.push(k+1)});
  s.draft=null;s.msg="";s.rev++;saveO();renderO();
  notify("បានដាក់ព្រាង AI ចូលទម្រង់ · សូមពិនិត្យពិន្ទុ");
}
/* ---------- ស្ថានភាព + Notion ---------- */
function notion(id,kind){
  var s=state(id);s.nfail="";
  return call("/notion/"+kind,{obsId:id}).catch(function(e){console.warn("notion:",e);s.nfail=kind;s.msg="⚠️ បានរក្សាទុកក្នុងប្រព័ន្ធ ប៉ុន្តែ Notion មិនទាន់ធ្វើបច្ចុប្បន្នភាព៖ "+errText(e)});
}
function setStatus(id,patch,kind,done){
  var s=state(id);s.busy="💾 កំពុងរក្សាទុក…";s.msg="";redraw(id);
  write(id,patch).then(function(){renderO();return notion(id,kind)}).then(function(){s.busy="";redraw(id);notify(done)}).catch(function(e){renderO();fail(id,e)});
}
function sendPending(id){
  var r=mine(id);if(!r||r.status||micBusy(id))return;
  var g=six(r.g),q="ផ្ញើការសង្កេតនេះទៅ «រង់ចាំពិគ្រោះយោបល់» មែនទេ?";
  if(gt(findRow(id))==="")q="ការសង្កេតនេះមិនទាន់មានពិន្ទុទេ។\n"+q;
  if(g[1].trim()||g[3].trim())q+="\n\n⚠️ ប្រអប់អ្នកសង្កេត (ចំណុចល្អ · ចំណុចគួរអភិវឌ្ឍ) នឹងត្រូវសម្អាត ព្រោះវាបំពេញក្រោយពិគ្រោះយោបល់។";
  if(!confirm(q))return;
  var s=state(id);s.b1=g[1];s.b3=g[3];s.draft=null;
  setStatus(id,pendingPatch(r),"alert","🔔 បានដាក់ជារង់ចាំពិគ្រោះយោបល់");
}
/* ---------- ដំណាក់កាលទី២ ---------- */
function consult(id){
  var s=state(id);if(micBusy(id))return;
  if(!mine(id))return;
  var text=redact(s.nar2,data).trim().slice(0,MAXT);
  if(!text){fail(id,{code:"empty_narrative"});return}
  s.busy="🤖 AI កំពុងវិភាគការពិគ្រោះ…";s.msg="";redraw(id);
  settle().then(function(){return call("/ai/consult",{obsId:id,narrative:text})}).then(function(d){
    [1,3,5].forEach(function(j){if(d.g&&d.g[j])s["b"+j]=String(d.g[j])});
    s.busy="";redraw(id);
  }).catch(function(e){fail(id,e)});
}
function finish(id){
  var r=mine(id),s=state(id);if(!r||r.status!==PENDING||micBusy(id))return;
  var box={b1:s.b1||"",b3:s.b3||"",b5:s.b5==null?six(r.g)[5]:s.b5};
  var empty=!box.b1.trim()&&!box.b3.trim()&&!box.b5.trim();
  if(!confirm((empty?"ប្រអប់ទាំង ៣ នៅទទេ។\n":"")+"រក្សាទុក ហើយបញ្ចប់ការពិគ្រោះយោបល់មែនទេ?"))return;
  setStatus(id,donePatch(r,box),"resolve","✅ បានបញ្ចប់ការពិគ្រោះយោបល់");
}

/* ---------- 🎤 ថតសំឡេង → Gemini ---------- */
var mic=null;   /* mic = {id,key,rec,stream,chunks,t,timer} · rec=null ពេលកំពុងសុំសិទ្ធិ */
var MICERR={NotAllowedError:"សូមអនុញ្ញាតឱ្យប្រើ Microphone ក្នុង Browser",SecurityError:"សូមអនុញ្ញាតឱ្យប្រើ Microphone ក្នុង Browser",NotFoundError:"រកមិនឃើញ Microphone",NotReadableError:"Microphone កំពុងត្រូវកម្មវិធីផ្សេងប្រើ"};
function micPaint(){
  var box=$("oai");if(!box)return;
  var s=shown?state(shown):null;
  [].forEach.call(box.querySelectorAll("[data-mic]"),function(b){
    var k=b.getAttribute("data-mic"),on=!!mic&&mic.id===shown&&mic.key===k,sending=!!s&&s.stt===k;
    b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.disabled=!!s&&!!s.stt;
    b.textContent=sending?"⏳ កំពុងបំប្លែង…":on?"⏹ ឈប់ថត":"🎤 និយាយ";
    var out=box.querySelector("[data-int='"+k+"']");
    if(out)out.textContent=sending?"⏳ AI កំពុងបំប្លែងសំឡេងជាអក្សរ…":!on?"":!mic.rec?"កំពុងបើក Microphone…":"🔴 កំពុងថត "+clock(Math.floor((Date.now()-mic.t)/1000))+" / "+clock(MAXSEC)+" · ចុច ⏹ ដើម្បីបំប្លែង";
  });
}
function micBusy(id){
  var s=state(id);
  if(!s.stt&&!(mic&&mic.id===id))return false;
  s.msg="⚠️ សូមចុច ⏹ ឈប់ថត ហើយរង់ចាំបំប្លែងជាអក្សររួចសិន";redraw(id);return true;
}
function release(m){clearInterval(m.timer);if(m.stream)m.stream.getTracks().forEach(function(t){t.stop()})}
/* ឈប់ថត · cancel → បោះចោល, បើមិនដូច្នោះទេ ផ្ញើទៅបំប្លែង (onstop) */
function micStop(cancel){
  if(!mic)return;var m=mic;mic=null;m.cancel=cancel===true;clearInterval(m.timer);
  if(m.rec&&m.rec.state!=="inactive")m.rec.stop();else release(m);
  micPaint();
}
function micToggle(id,key){
  var same=mic&&mic.id===id&&mic.key===key;micStop();if(same||state(id).stt)return;
  var s=state(id),MR=root.MediaRecorder,md=root.navigator&&navigator.mediaDevices;
  if(!MR||!md||!md.getUserMedia){fail(id,{message:"Browser នេះមិនគាំទ្រការថតសំឡេង · សូមប្រើ Chrome ឬ Safari ថ្មី"});return}
  var m={id:id,key:key,rec:null,stream:null,chunks:[],t:0,timer:0};
  mic=m;s.msg="";s.aud=null;redraw(id);
  md.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true}}).then(function(stream){
    m.stream=stream;
    if(mic!==m){release(m);return}   /* បានបោះបង់ពេលកំពុងសុំសិទ្ធិ */
    var type=pickMime(function(t){return!!MR.isTypeSupported&&MR.isTypeSupported(t)}),opt={audioBitsPerSecond:32000};
    if(type)opt.mimeType=type;
    var rec=new MR(stream,opt);
    rec.ondataavailable=function(e){if(e.data&&e.data.size)m.chunks.push(e.data)};
    rec.onstop=function(){
      release(m);if(mic===m)mic=null;
      if(!m.cancel)send(m,String(rec.mimeType||type||"audio/webm").split(";")[0]);
      micPaint();
    };
    rec.start(1000);m.rec=rec;m.t=Date.now();
    m.timer=setInterval(function(){
      if($("p6").hidden||Date.now()-m.t>=MAXSEC*1000){if(mic===m)micStop();return}
      micPaint();
    },500);
    micPaint();
  }).catch(function(e){
    release(m);if(mic!==m)return;mic=null;
    fail(id,{message:MICERR[e&&e.name]||"Microphone៖ "+(e&&(e.name||e.message))});
  });
}
function send(m,mime){
  var blob=new Blob(m.chunks,{type:mime});m.chunks=[];
  if(!blob.size||Date.now()-m.t<700){fail(m.id,{code:"empty_audio"});return}
  if(blob.size>MAXAUD){fail(m.id,{code:"audio_too_large"});return}
  var fr=new FileReader();
  fr.onload=function(){transcribe(m.id,{key:m.key,mime:mime,audio:String(fr.result).split(",")[1]||""})};
  fr.onerror=function(){fail(m.id,{code:"bad_audio"})};
  fr.readAsDataURL(blob);
}
/* a = {key,mime,audio} · បើបរាជ័យ ទុកសំឡេងក្នុង Memory សម្រាប់ «បំប្លែងម្ដងទៀត» */
function transcribe(id,a){
  var s=state(id),owner=ST;
  s.stt=a.key;s.aud=null;s.msg="";redraw(id);
  write(id,{}).then(function(){return call("/ai/transcribe",{obsId:id,mime:a.mime,audio:a.audio})}).then(function(d){
    if(ST!==owner)return;   /* បានចាកចេញពីគណនី */
    var t=redact(d.text,data).trim();s.stt="";
    if(!t){fail(id,{code:"no_speech"});return}
    var i=findRow(id),old=s[a.key];
    if(old==null&&a.key==="b5"&&i>=0)old=six(ob.r[i].g)[5];
    s[a.key]=addText(old,t);save(id);redraw(id);
    var el=shown===id&&$("oai").querySelector("[data-t='"+a.key+"']");if(el)el.scrollTop=el.scrollHeight;
  }).catch(function(e){if(ST!==owner)return;s.stt="";s.aud=a;fail(id,e)});
}
/* កំណត់ត្រាដែលកំពុងសរសេរ រក្សាក្នុង Tab (មិនបាត់ពេល Refresh) */
function skey(id){return"oaiN_"+(who&&who.id)+"_"+id}
function save(id){var s=state(id);try{sessionStorage.setItem(skey(id),JSON.stringify({nar1:s.nar1,nar2:s.nar2,b1:s.b1,b3:s.b3,b5:s.b5}))}catch(e){}}
function restore(id){
  var s=state(id);if(s.loaded)return;s.loaded=1;
  try{var o=JSON.parse(sessionStorage.getItem(skey(id)));if(o)Object.assign(s,o)}catch(e){}
}

/* ---------- ផ្ទាំងក្នុងទម្រង់សង្កេត ---------- */
function note(id,key,label,rows,val){
  return"<div class=oai-f><div class=oai-fh><label for=oai_"+key+">"+label+"</label><button type=button class=oai-mic data-mic="+key+" aria-pressed=false>🎤 និយាយ</button></div>"+
    "<textarea id=oai_"+key+" data-t="+key+" rows="+rows+" maxlength="+MAXT+">"+esc(val||"")+"</textarea><div class=oai-int data-int="+key+" aria-live=polite></div></div>";
}
function html(id,r,edit){
  var s=state(id),dis=s.busy?" disabled":"",h="";
  var msg=(s.busy?"<p class=oai-busy role=status>"+esc(s.busy)+"</p>":"")+(s.msg?"<p class=oai-msg role=alert>"+esc(s.msg)+"</p>":"")+
    (s.aud?"<div class=oai-bar><button type=button data-a=restt"+dis+">🔁 បំប្លែងសំឡេងម្ដងទៀត</button></div>":"");
  var retry=s.nfail?"<button type=button data-a=retry"+dis+">🔁 ផ្ញើទៅ Notion ម្ដងទៀត</button>":"";
  if(r.status===DONE)return"<div class='card oai done'><p class=oai-st>✅ ការពិគ្រោះយោបល់បានបញ្ចប់</p>"+(edit?retry+msg:"")+"</div>";
  if(!edit)return r.status===PENDING?"<div class='card oai wait'><p class=oai-st>⏳ រង់ចាំពិគ្រោះយោបល់ជាមួយអ្នកសង្កេត</p></div>":"";
  if(r.status===PENDING){
    var g=six(r.g);
    h="<div class='card oai wait'><p class=oai-st>⏳ រង់ចាំពិគ្រោះយោបល់</p><h3>🤖 ដំណាក់កាលទី២ ៖ ក្រោយពិគ្រោះយោបល់</h3>"+
      note(id,"nar2","កំណត់ត្រាការពិគ្រោះយោបល់ (កុំដាក់ ឬនិយាយឈ្មោះគ្រូ និងសិស្ស)",5,s.nar2)+
      "<div class=oai-bar><button type=button class=primary data-a=consult"+dis+">✨ វិភាគ AI (ដំណាក់កាលទី២)</button></div>"+
      note(id,"b1","១. ចំណុចល្អ — អ្នកសង្កេត",3,s.b1)+note(id,"b3","២. ចំណុចគួរអភិវឌ្ឍ — អ្នកសង្កេត",3,s.b3)+note(id,"b5","៣. ផែនការកែលម្អសម្រាប់បង្រៀនពេលក្រោយ",4,s.b5==null?g[5]:s.b5)+
      "<div class=oai-bar><button type=button class=primary data-a=finish"+dis+">✅ រក្សាទុក ហើយបញ្ចប់ការពិគ្រោះ</button>"+retry+"</div>"+msg+"</div>";
    return h;
  }
  var opts="<option value=''>— គ្មានកិច្ចតែងការ —</option>"+(s.plans||[]).map(function(p){return"<option value='"+esc(p.id)+"'"+(p.id===s.lp?" selected":"")+">"+esc(p.t||p.id)+"</option>"}).join("");
  h="<div class='card oai'><h3>🤖 ដំណាក់កាលទី១ ៖ វិភាគពេលសង្កេត</h3><p class=note>AI ព្រាងពិន្ទុ ៣៣ ចំណុច មតិ និងផ្នែកទី៣ សម្រាប់អ្នកពិនិត្យមុនរក្សាទុក។ ឈ្មោះគ្រូ និងអ្នកសង្កេតត្រូវបានលុបចេញពីអត្ថបទ។ ពេលប្រើ 🎤 សំឡេងត្រូវបានផ្ញើទៅ AI ដើម្បីបំប្លែង ដូច្នេះកុំនិយាយឈ្មោះគ្រូ ឬសិស្ស។</p>"+
    "<div class=oai-bar>"+(s.plans?"<label for=oaiLp>កិច្ចតែងការ៖</label><select id=oaiLp"+dis+">"+opts+"</select>":"<button type=button data-a=plans"+dis+(r.t?"":" disabled")+">📚 ភ្ជាប់កិច្ចតែងការរបស់គ្រូ (មិនបង្ខំ)</button>")+"</div>"+
    note(id,"nar1","កំណត់ត្រាការសង្កេត (សរសេរ ឬនិយាយ · កុំដាក់ឈ្មោះសិស្ស)",6,s.nar1)+
    "<div class=oai-bar><button type=button class=primary data-a=observe"+dis+">✨ វិភាគ AI (ដំណាក់កាលទី១)</button></div>";
  var d=s.draft;
  if(d){
    var n=0,sum=0,inf=0;(d.sc||[]).forEach(function(v,k){if(isScore(v)){n++;sum+=v;if(!d.basis||d.basis[k]!=="observed")inf++}});
    var P=function(l,t){return t?"<p><b>"+l+"</b><br>"+esc(t).replace(/\n/g,"<br>")+"</p>":""};
    h+="<div class=oai-draft><p><b>📝 ព្រាង AI (មិនទាន់រក្សាទុក)</b> — ពិន្ទុ "+kn(n)+"/៣៣ ចំណុច · សរុប "+kn(sum)+"/១៦៥"+(inf?" · <b>"+kn(inf)+" ចំណុចជាការសន្មត</b> ត្រូវពិនិត្យ":"")+(d.planUsed?" · បានផ្ទៀងផ្ទាត់ជាមួយកិច្ចតែងការ":"")+"</p>"+
      P("ដំណើរការទូទៅ",d.g&&d.g[0])+P("ចំណុចល្អ — គ្រូបង្រៀន",d.g&&d.g[2])+P("ចំណុចគួរអភិវឌ្ឍ — គ្រូបង្រៀន",d.g&&d.g[4])+
      "<div class=oai-bar><button type=button class=primary data-a=apply"+dis+">⬇️ ដាក់ចូលទម្រង់</button><button type=button data-a=drop"+dis+">បោះចោល</button></div></div>";
  }
  if(s.check.length)h+="<p class=oai-check>🔍 ពិន្ទុដែល AI សន្មត (គ្មានក្នុងកំណត់ត្រាច្បាស់) សូមពិនិត្យលេខ៖ "+s.check.map(function(x){return kn(x)}).join(", ")+"</p>";
  return h+"<div class='oai-bar oai-send'><button type=button data-a=pend"+dis+">🔔 ផ្ញើទៅ «រង់ចាំពិគ្រោះយោបល់»</button><span class=note>ធ្វើក្រោយពិនិត្យពិន្ទុរួច</span></div>"+msg+"</div>";
}
/* ហៅពី renderO2()៖ គូរឡើងវិញតែពេលមានការប្ដូរ (មិនបាត់អក្សរ/Microphone ពេល Cloud Sync) */
function panel(i){
  var box=$("oai");if(!box)return;
  var r=i>=0?ob.r[i]:null;
  if(!r||r.hid||!who){shown="";micStop();box.innerHTML="";box.dataset.sig="";return}
  var id=orid(r,i),edit=obsEdit(r),s=state(id);
  if(mic&&mic.id!==id)micStop();
  shown=id;restore(id);
  var sig=JSON.stringify([who.id,id,r.status||"",edit,r.t,s.rev]);
  if(box.dataset.sig===sig&&box.firstChild!==null)return;
  box.dataset.sig=sig;box.innerHTML=html(id,r,edit);micPaint();
}
function bind(){
  var box=$("oai");if(!box)return;
  box.addEventListener("input",function(e){var k=e.target.getAttribute("data-t");if(k&&shown){state(shown)[k]=e.target.value;save(shown)}});
  box.addEventListener("change",function(e){if(e.target.id==="oaiLp"&&shown)state(shown).lp=e.target.value});
  box.addEventListener("click",function(e){
    var b=e.target.closest("button");if(!b||!shown)return;var id=shown,s=state(id);
    if(b.hasAttribute("data-mic")){micToggle(id,b.getAttribute("data-mic"));return}
    var a=b.getAttribute("data-a");if(!a||s.busy)return;
    if(a==="plans")loadPlans(id);
    else if(a==="observe")observe(id);
    else if(a==="apply")applyDraft(id);
    else if(a==="restt"){if(s.aud)transcribe(id,s.aud)}
    else if(a==="drop"){s.draft=null;redraw(id)}
    else if(a==="pend")sendPending(id);
    else if(a==="consult")consult(id);
    else if(a==="finish")finish(id);
    else if(a==="retry"){var k=s.nfail;s.busy="កំពុងផ្ញើទៅ Notion…";s.msg="";redraw(id);notion(id,k).then(function(){s.busy="";redraw(id)})}
  });
}

/* ---------- 🔔 ជួររង់ចាំពិគ្រោះ (realtime) ---------- */
function unwatch(){W.un.forEach(function(f){try{f()}catch(e){}});W.un=[];W.key="";W.parts=[];W.rows={}}
function watch(){
  if(!who||who.role==="monitor"||!root.FB||!FB.onSnapshot||!root.db)return;
  var lead=obsLead(),all=obsAll(),key=who.id+"|"+all+"|"+lead;
  if(W.key===key)return;
  unwatch();W.key=key;
  var col=FB.collection(db,"obsrows"),st=FB.where("status","==",PENDING);
  /* Rules៖ មានតែ ផៃ ចន query ទាំងអស់បាន · អ្នកសង្កេតទី២ = t ឬ o របស់ខ្លួន · គ្រូផ្សេង = t របស់ខ្លួន */
  var qs=all?[FB.query(col,st)]:[FB.query(col,FB.where("t","==",who.id),st)];
  if(!all&&lead)qs.push(FB.query(col,FB.where("o","in",obsOwnList()),st));
  qs.forEach(function(q,n){
    W.un.push(FB.onSnapshot(q,function(sn){
      if(W.key!==key)return;
      var m={};sn.forEach(function(d){m[d.id]=d.data()});W.parts[n]=m;
      var all={};W.parts.forEach(function(p){Object.assign(all,p||{})});
      var fresh=Object.keys(all).filter(function(id){return!W.known[id]});
      Object.keys(W.known).forEach(function(id){if(!all[id]&&W.rows[id])delete W.known[id]});
      fresh.forEach(function(id){W.known[id]=1});W.rows=all;
      if(fresh.length)notify("🔔 មានការសង្កេត "+kn(Object.keys(all).length)+" រង់ចាំពិគ្រោះយោបល់");
      if(!$("p0").hidden)renderDash();
    },function(err){console.warn("obs pending:",err&&err.code||err)}));
  });
}
function notes(){return who?noteItems(W.rows,who.id,tn):[]}
/* ចុចការជូនដំណឹង → បើកទម្រង់សង្កេតនោះ */
function open(id){want=id;ov=2;show("p6")}
function pick(){if(!want)return;var i=findRow(want);if(i>=0&&obsVis(ob.r[i])){obsOpen(i);want=""}}
function stop(){micStop(true);unwatch();W.known={};ST={};shown="";want="";var b=$("oai");if(b){b.innerHTML="";b.dataset.sig=""}}

bind();
root.OBSAI={panel:panel,watch:watch,notes:notes,open:open,pick:pick,stop:stop,micStop:micStop};
})(window);
