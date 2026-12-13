/* ========================================================================
   📚 មុខវិជ្ជា (subject) — គ្រូម្នាក់បង្រៀន ១ មុខវិជ្ជា · field «sj» លើកំណត់ត្រាគ្រូ (app/teachers · Admin កំណត់) · គ្មាន = math
   - គណិតវិទ្យា៖ ឥរិយាបថដើមទាំងស្រុង (cfg/rs · ក្បាលរបាយការណ៍ · ម៉ឺនុយ មិនប្ដូរ)
   - មុខវិជ្ជាផ្សេង៖ ក្រុម · ពិន្ទុអតិបរមាតាមថ្នាក់ ក្នុង cfg/subjects · ផ្ទាំងជាក់លាក់គណិតវិទ្យាត្រូវលាក់
   ផ្ទុកមុន script.js · អថេរ data/who/FB ប្រើតែពេលហៅ
   ======================================================================== */
var SUBJECTS={math:["គណិតវិទ្យា","Mathematics"],phys:["រូបវិទ្យា","Physics"],chem:["គីមីវិទ្យា","Chemistry"],bio:["ជីវវិទ្យា","Biology"],
  earth:["ផែនដីវិទ្យា","Earth Science"],khmer:["ភាសាខ្មែរ","Khmer"],eng:["ភាសាអង់គ្លេស","English"],fr:["ភាសាបារាំង","French"],
  hist:["ប្រវត្តិវិទ្យា","History"],geo:["ភូមិវិទ្យា","Geography"],civ:["សីលធម៌-ពលរដ្ឋ","Civics"],econ:["សេដ្ឋកិច្ច","Economics"],
  ict:["ព័ត៌មានវិទ្យា","ICT"],home:["គេហវិទ្យា","Home Economics"],art:["អប់រំសិល្បៈ","Arts"],pe:["អប់រំកាយ និងកីឡា","Physical Education"]};
var SJ_MATH_PAGES=["p15","p17","p20","p21","p22","p24"];   /* ផ្ទាំងដែលមានតែមាតិកាគណិតវិទ្យា */

/* ---------- តក្កវិជ្ជាសុទ្ធ (tests/subject.js) ---------- */
function sjKey(v){return Object.prototype.hasOwnProperty.call(SUBJECTS,v)?v:"math"}
function sjList(){return typeof data!=="undefined"&&data&&data.filter?data:[]}
function subjOf(tid){var t=sjList().filter(function(x){return x&&x.id===tid})[0];return sjKey(t&&t.sj)}
function sjPeers(sj){return sjList().filter(function(t){return sjKey(t&&t.sj)===sj})}
function sjName(sj){return SUBJECTS[sjKey(sj)][0]}
/* មុខវិជ្ជាដែលបោះពុម្ព៖ គណិតវិទ្យា = field «sub» ដើម (ដូចមុន) · ផ្សេង = ឈ្មោះតាម sj */
function sjSub(t){var k=sjKey(t&&t.sj);return k==="math"?((t&&t.sub)||SUBJECTS.math[0]):SUBJECTS[k][0]}

var SCFG={},sjPick="",sjLoaded=false,sjLoading=false;   /* SCFG = cfg/subjects.v ៖ {key:{group,mx:{ថ្នាក់:ពិន្ទុ}}} */
try{SCFG=JSON.parse(localStorage.getItem("sjCfg")||"{}")||{}}catch(e){SCFG={}}
function mySj(){return typeof who!=="undefined"&&who?subjOf(who.id):"math"}
function sjCanSwitch(){return typeof who!=="undefined"&&!!who&&who.role!=="monitor"&&((typeof isAdm==="function"&&isAdm())||(typeof obsLead==="function"&&obsLead()))}
/* មុខវិជ្ជាដែលកំពុងមើល៖ Admin / អ្នកសង្កេត ប្ដូរបាន · ផ្សេងទៀត = របស់ខ្លួន */
function viewSj(){return sjPick&&sjCanSwitch()&&sjPeers(sjPick).length?sjPick:mySj()}
function peers(){return sjPeers(viewSj())}
function sjSees(tid){return !tid||subjOf(typeof obsTid==="function"?obsTid(tid):tid)===viewSj()}   /* obsTid ៖ ជួរសង្កេតចាស់ដែលជាឈ្មោះ */
/* 0 = គណិតវិទ្យា → អ្នកហៅប្រើ rs.mx ដើម: sjMx(g)||rs.mx[g]||100 */
function sjMx(g,sj){var k=sj?sjKey(sj):viewSj();if(k==="math")return 0;var m=SCFG[k]&&SCFG[k].mx;return +(m&&m[g])||100}
function sjGroup(sj){var k=sjKey(sj);return(k!=="math"&&SCFG[k]&&SCFG[k].group)||"ក្រុមបច្ចេកទេស"+SUBJECTS[k][0]}
/* ឈ្មោះប្រធាន/អនុប្រធានក្រុមមុខវិជ្ជា (មិនរាប់ not) · សម្រាប់ហត្ថលេខារបាយការណ៍មុខវិជ្ជាក្រៅគណិត */
function sjHead(not){
  var P=sjPeers(viewSj()),n=function(s){return String(s||"").replace(/[​‌‍\s]/g,"")};
  var t=["ប្រធាន","អនុប្រធាន"].map(function(r){return P.filter(function(x){return n(x.rl)===r&&n(x.name)!==n(not)})[0]}).filter(Boolean)[0];
  return t?t.name:"";
}
function sjAllows(p){return SJ_MATH_PAGES.indexOf(p)<0||mySj()==="math"}

/* ---------- ⚙️ ការគិតពិន្ទុតាមមុខវិជ្ជា (monthly.js) ----------
   គណិតវិទ្យា មិនដាក់ក្នុងនេះទេ (រូបមន្តដើម + rs.ms) · មុខវិជ្ជាផ្សេង៖ ទុកទទេ = រូបមន្តស្តង់ដារ (DEF) · ការកំណត់របស់ Admin (cfg/subjects) ឈ្នះលើតម្លៃក្នុងនេះ
   បន្ថែមពេលក្រោយ ឧ. subjectConfig.khmer={w:{a,t,h,b,c,o},gr:[A,B,C,D,E],calc:function(c,R,F,std){return std(c,R,F)}}  (calc ត្រូវបញ្ជូន {a,t,h,b,act,c,o,tot,g}) */
var subjectConfig={};
function scoreCfg(sj){var k=sjKey(sj);return k==="math"?null:subjectConfig[k]||{}}

/* ---------- 🔐 តួនាទីក្នុងក្រុមមុខវិជ្ជា (rl + sj លើកំណត់ត្រាគ្រូ) ---------- */
function deptRole(t){
  var r=String(t&&t.rl||"").replace(/[\u200b\u200c\u200d\s]/g,"");
  return r==="ប្រធាន"?"subject_head":r==="អនុប្រធាន"?"deputy_head":"teacher";
}
function myDeptRole(){return typeof who!=="undefined"&&who&&who.role!=="monitor"?deptRole(who):"teacher"}
/* ឯកសារការងាររបស់គ្រូ tid (ចំនួនកិច្ចតែងការ)៖ Admin · ប្រធាន · អនុប្រធាន នៃមុខវិជ្ជាដដែល */
function canDept(tid){return isAdm()||(myDeptRole()!=="teacher"&&subjOf(tid)===mySj())}
/* ព័ត៌មានគ្រូ (ប្រវត្តិរូប)៖ Admin · ប្រធាន នៃមុខវិជ្ជាដដែល · មិនរួមគណនី Login */
function canHead(tid){return isAdm()||(myDeptRole()==="subject_head"&&subjOf(tid)===mySj())}
/* សម្រាប់ cfg/klead (Rules)៖ sc = ប្រធាន/អនុប្រធានក្រៅគណិត → គ្រូក្នុងមុខវិជ្ជា · hd = ប្រធានគ្រប់មុខវិជ្ជា → គ្រូក្នុងមុខវិជ្ជា (មិនរួម Admin) */
function deptScopes(skip){
  var sc={},hd={};
  sjList().forEach(function(t){
    var r=t?deptRole(t):"teacher";if(r==="teacher")return;
    var k=sjKey(t.sj),ids=sjPeers(k).map(function(x){return String(x.id)}).sort();
    if(k!=="math")sc[t.id]=ids;
    if(r==="subject_head")hd[t.id]=ids.filter(function(i){return skip.indexOf(i)<0});
  });
  return{sc:sc,hd:hd};
}

/* ---------- cfg/subjects (អានតែពេលមានគ្រូក្រៅគណិតវិទ្យា) ---------- */
function sjLoad(){
  if(sjLoaded||sjLoading||!window.FB||!window.db||!window.FB.getDoc||!sjList().some(function(t){return sjKey(t.sj)!=="math"}))return;
  sjLoading=true;
  window.FB.getDoc(window.FB.doc(window.db,"cfg","subjects")).then(function(d){
    sjLoading=false;if(d.metadata&&d.metadata.fromCache&&!d.exists())return;
    sjLoaded=true;SCFG=(d.exists()&&d.data().v)||{};
    try{localStorage.setItem("sjCfg",JSON.stringify(SCFG))}catch(e){}
    if(typeof refreshView==="function")refreshView();
  }).catch(function(e){sjLoading=false;console.warn("subjects:",e)});
}
/* Admin ៖ កែក្រុម ឬពិន្ទុអតិបរមារបស់មុខវិជ្ជាដែលកំពុងមើល · មិនប៉ះ cfg/rs */
function sjSetCfg(field,grade,val){
  var k=viewSj();if(k==="math"||!isAdm())return false;
  if(!sjLoaded){notify("⏳ ការកំណត់មុខវិជ្ជាមិនទាន់ផ្ទុកពី Cloud — សូមសាកម្ដងទៀត");sjLoad();return false}
  var c=SCFG[k]||(SCFG[k]={});
  if(field==="group")c.group=String(val||"").trim().slice(0,100);
  else if(field==="ms")c.ms=Object.assign({},c.ms,val);
  else{c.mx=c.mx||{};if(+val>0)c.mx[grade]=+val;else delete c.mx[grade]}
  try{localStorage.setItem("sjCfg",JSON.stringify(SCFG))}catch(e){}
  window.FB.setDoc(window.FB.doc(window.db,"cfg","subjects"),{v:SCFG,u:new Date().toISOString()}).catch(function(e){console.error(e);notify("⚠️ រក្សាទុកការកំណត់មុខវិជ្ជាមិនបាន")});
  return true;
}

/* ---------- ក្បាលទំព័រ · ម៉ឺនុយ · ប្រអប់ប្ដូរមុខវិជ្ជា ---------- */
var sjOrig=null;
function sjApply(){
  if(typeof document==="undefined"||!document.body||!document.querySelector)return;
  var k=mySj(),q=function(s){return document.querySelector(s)},nm=q(".brand-name"),sm=q(".brand-sub-m"),ah=document.getElementById("ahH");
  if(!sjOrig)sjOrig={t:document.title,nm:nm&&nm.textContent,sm:sm&&sm.textContent,ah:ah&&ah.innerHTML,v:""};
  document.body.classList.toggle("nomath",k!=="math");
  var school=typeof inf==="function"&&typeof rs!=="undefined"?inf().school:"";
  if(nm)nm.textContent=k==="math"?sjOrig.nm:school;
  if(sm)sm.textContent=k==="math"?sjOrig.sm:"ប្រព័ន្ធគ្រូបង្រៀន"+sjName(k);
  document.title=k==="math"?sjOrig.t:school+" · "+sjName(k);
  /* ហត្ថលេខាកណ្ដាលផ្ទាំងស្នាដៃ (p10) */
  var v=viewSj();
  if(ah&&v!==sjOrig.v&&(sjOrig.v||v!=="math")){
    if(v==="math")ah.innerHTML=sjOrig.ah;
    else{ah.innerHTML="";var h=sjHead();ah.add(new Option(h||"(ទុកទទេ)",h))}
    sjOrig.v=v;
  }
  var sel=document.getElementById("sjView");
  if(sel){
    var keys=Object.keys(SUBJECTS).filter(function(x){return sjPeers(x).length}),vis=sjCanSwitch()&&keys.length>1;
    sel.hidden=!vis;
    if(vis){
      var h2=keys.map(function(x){return"<option value="+x+">📚 "+sjName(x)+"</option>"}).join("");
      if(sel.getAttribute("data-k")!==keys.join()){sel.innerHTML=h2;sel.setAttribute("data-k",keys.join())}
      if(sel.value!==v)sel.value=v;
    }
  }
  sjLoad();
  if(typeof curPage==="function"&&typeof show==="function"&&!sjAllows(curPage()))show("p0");
}
if(typeof document!=="undefined"&&document.addEventListener)document.addEventListener("change",function(e){
  if(e.target&&e.target.id==="sjView"){sjPick=e.target.value;sjApply();if(typeof refreshView==="function")refreshView()}
});
