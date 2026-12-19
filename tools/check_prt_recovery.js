/* 🔎 ពិនិត្យកំណត់ត្រាហ្វឹកហាត់ (prt) — អានតែប៉ុណ្ណោះ · មិនសរសេរ មិនកែ មិនលុបអ្វីក្នុង Firestore
   របាយការណ៍៖ prt ដែលបានស្កេន · ផ្គូផ្គងគន្លឹះបច្ចុប្បន្ន · គន្លឹះចាស់ (n១ n២…/ID ប្ដូរ) ផ្គូផ្គងតាមឈ្មោះតែមួយគត់បាន ឬមិនបាន
   (ឈ្មោះជាន់ · ភ្ញៀវ · សិស្សលែងមាន) · ចំនួនពានរង្វាន់ស្ដារឡើងវិញ (rc) · ផែនការជួសជុលសម្រាប់ពិនិត្យ (មិនអនុវត្ត)

   ─ របៀបទី ១ (ណែនាំ) · Console នៃកម្មវិធីដែលបានចូលរួចហើយ (Admin ឃើញគ្រប់ថ្នាក់ · គ្រូឃើញថ្នាក់ខ្លួន)
       បើក index.html → F12 → Console → បិទភ្ជាប់ឯកសារនេះទាំងមូល → Enter
       (ប្រើតែ getDocs/query — គ្មាន setDoc/updateDoc/deleteDoc) → របាយការណ៍ក្នុង Console + ទាញយក prt-recovery-report.json
   ─ របៀបទី ២ · Node (វិភាគឯកសារ JSON) · រក្សាទិន្នន័យចូលពី Console៖ copy(JSON.stringify(PRTCHECK_INPUT)) → ដាក់ក្នុង prt-input.json (មានឈ្មោះសិស្ស · កុំ commit)
       node tools/check_prt_recovery.js prt-input.json            */
(function(root){
"use strict";
var KEY_RE=/^n\d+$/i;
function nk(S,v){return S.nameKey(S.norm(v)).toLowerCase()}

/* input = { classes:[{o,n,st:[{id,n,pn}]}], pcls:[{id,o,cls,g,names:[{k,n}]}], prt:[{id,c,k,n,g,t,rc}] }
   → {summary, classes:[…], plan:[…]} (កុំព្យូទ័រសុទ្ធ · គ្មាន I/O) */
function analyse(S,input){
  var classes=input.classes||[],pcls=input.pcls||[],prt=input.prt||[];
  var T={scanned:prt.length,trophies:0,matched:0,legacyUnique:0,legacyAmbiguous:0,orphan:0,guests:0,noLink:0,wrongGrade:0,rcDocs:0,rcTrophies:0,rcInOrphan:0};
  var byCode={};pcls.forEach(function(p){byCode[p.id]=p});
  var out=[],plan=[];
  var perCode={};prt.forEach(function(d){(perCode[d.c]=perCode[d.c]||[]).push(d)});
  Object.keys(perCode).forEach(function(code){
    var p=byCode[code],docs=perCode[code];
    var cl=p&&classes.filter(function(c){return c.o===p.o&&c.n===p.cls})[0];
    var R={code:code,cls:p?p.cls:"(គ្មាន pcls)",owner:p?p.o:"",docs:docs.length,matched:0,legacyUnique:0,legacyAmbiguous:0,orphan:0,guests:0,rc:0,items:[]};
    var keys=cl?S.sids(cl):[],st=cl?cl.st:[];
    var byKey={},byName={};
    st.forEach(function(s,i){
      var ks=[keys[i]].concat(S.keyAliases(cl,i));
      ks.forEach(function(k){(byKey[k]=byKey[k]||[]).push(i)});
      [s.n].concat(s.pn||[]).map(function(n){return nk(S,n)}).forEach(function(n){if(!n)return;var a=byName[n]=byName[n]||[];if(a.indexOf(i)<0)a.push(i)});
    });
    docs.forEach(function(d){
      var nT=Object.keys(d.t||{}).length,rcN=0;
      if(d.rc&&typeof d.rc==="object")Object.keys(d.rc).forEach(function(q){if(d.rc[q]===true&&d.t&&q in d.t)rcN++});
      T.trophies+=nT;
      var kind,why="",to=null,nm=nk(S,d.n);
      if(/^g_/.test(d.k)){kind="guest";T.guests++;R.guests++}
      else if(!cl){kind="orphan";why=p?"រកថ្នាក់ «"+p.cls+"» របស់គ្រូមិនឃើញ":"គ្មានតំណ pcls";T.noLink++;T.orphan++;R.orphan++}
      else if(+d.g&&p&&+p.g&&+d.g!==+p.g){kind="orphan";why="កម្រិតថ្នាក់ផ្សេង";T.wrongGrade++;T.orphan++;R.orphan++}
      else{
        var ks=byKey[d.k]||[];
        if(ks.length===1&&byName[nm]&&byName[nm].indexOf(ks[0])>=0&&(keys[ks[0]]===d.k)){kind="matched";to=ks[0];T.matched++;R.matched++}
        else{
          var hit=(ks.length===1&&byName[nm]&&byName[nm].indexOf(ks[0])>=0)?ks:(byName[nm]||[]);
          if(hit.length===1){kind="legacy-unique";to=hit[0];T.legacyUnique++;R.legacyUnique++;why=KEY_RE.test(d.k)?"គន្លឹះចាស់ "+d.k+" (លេខលំដាប់)":"គន្លឹះ/ID ប្ដូរ ("+d.k+")"}
          else if(hit.length>1){kind="legacy-ambiguous";T.legacyAmbiguous++;R.legacyAmbiguous++;why="ឈ្មោះដូចគ្នា "+hit.length+" នាក់ក្នុងថ្នាក់ — ត្រូវដាក់ ID"}
          else{kind="orphan";T.orphan++;R.orphan++;why="គ្មានសិស្សឈ្មោះ «"+d.n+"» ក្នុងថ្នាក់ឥឡូវ (ចាកចេញ/ប្ដូរឈ្មោះគ្មានកំណត់ត្រា)"}
        }
      }
      if(rcN){T.rcDocs++;T.rcTrophies+=rcN;R.rc+=rcN;if(kind==="orphan")T.rcInOrphan+=rcN}
      var item={doc:d.id||code+"_"+d.k,k:d.k,name:d.n,trophies:nT,rc:rcN,kind:kind,why:why};
      if(to!=null){item.student=st[to].n;item.studentKey=keys[to];if(kind==="legacy-unique")plan.push({doc:item.doc,from:d.k,to:keys[to],student:st[to].n,trophies:nT})}
      R.items.push(item);
    });
    out.push(R);
  });
  var s=T;
  var P=[];
  if(s.legacyUnique)P.push("① «"+s.legacyUnique+" កំណត់ត្រា» ផ្គូផ្គងសិស្សតែមួយគត់តាមឈ្មោះ → មិនបាច់ជួសជុលទិន្នន័យ · ការនាំចូលពិន្ទុប្រចាំខែ (🏆 ពីការហ្វឹកហាត់) ផ្គូផ្គងតាមឈ្មោះស្រាប់ហើយ · បន្ទាប់ពីចុច «🔄 ធ្វើបច្ចុប្បន្នភាពបញ្ជីឈ្មោះ» សិស្សនឹងប្រើគន្លឹះថ្មី ហើយពានរង្វាន់ថ្មីចូលក្រោមគន្លឹះថ្មី (ទាំងពីរត្រូវបានបូករួម)");
  if(s.legacyAmbiguous)P.push("② «"+s.legacyAmbiguous+" កំណត់ត្រា» ឈ្មោះជាន់គ្នា → គ្រូដាក់ ID ឱ្យសិស្សជាមុន ទើបអាចសម្រេចបាន (កុំបោះបង់ទិន្នន័យ)");
  if(s.orphan)P.push("③ «"+s.orphan+" កំណត់ត្រា» រកសិស្សមិនឃើញ → ទុកដដែល (មិនលុប) · បើសិស្សប្ដូរឈ្មោះ សូមកែឈ្មោះក្នុងបញ្ជីថ្នាក់ (ប្រព័ន្ធចងចាំឈ្មោះចាស់) រួចរត់ឡើងវិញ");
  if(s.guests)P.push("④ ភ្ញៀវ «"+s.guests+"» → មិនពាក់ព័ន្ធ (មិននាំចូលពិន្ទុ)");
  if(s.rcDocs)P.push("⑤ ពានរង្វាន់ «ស្ដារឡើងវិញ» "+s.rcTrophies+" (មិនទាន់ផ្ទៀងផ្ទាត់ · សិស្សបញ្ជាក់ឈ្មោះខ្លួនឯង) → ទុកស្លាក rc · បើចង់រាប់តែពានរង្វាន់ផ្ទៀងផ្ទាត់ ត្រូវសម្រេចចិត្តនៅ monthly.js");
  P.push("⑥ ជំហានជួសជុលណាមួយដែលសរសេរ (ផ្លាស់ទី/ចម្លងកំណត់ត្រា) នឹងមិនត្រូវបានរត់ លុះត្រាតែអ្នកអនុម័តបញ្ជី «plan» ខាងក្រោម · ឧបករណ៍នេះមិនសរសេរអ្វីទេ");
  return{summary:T,classes:out,plan:plan,advice:P};
}

function report(r){
  var T=r.summary,L=[];
  L.push("=== របាយការណ៍ prt (អានតែប៉ុណ្ណោះ) ===");
  L.push("prt ស្កេន៖ "+T.scanned+" · ពានរង្វាន់សរុប៖ "+T.trophies);
  L.push("ផ្គូផ្គងគន្លឹះបច្ចុប្បន្ន៖ "+T.matched);
  L.push("គន្លឹះចាស់/ប្ដូរ ផ្គូផ្គងឈ្មោះតែមួយគត់៖ "+T.legacyUnique+" · មិនច្បាស់ (ឈ្មោះជាន់)៖ "+T.legacyAmbiguous);
  L.push("គ្មានម្ចាស់ (orphan)៖ "+T.orphan+" (ក្នុងនោះគ្មានតំណ/ថ្នាក់៖ "+T.noLink+" · កម្រិតផ្សេង៖ "+T.wrongGrade+") · ភ្ញៀវ៖ "+T.guests);
  L.push("ស្ដារឡើងវិញ (rc)៖ "+T.rcDocs+" កំណត់ត្រា · "+T.rcTrophies+" ពានរង្វាន់ (ក្នុង orphan "+T.rcInOrphan+")");
  r.classes.forEach(function(c){L.push("• "+c.cls+" ["+c.code+"] docs "+c.docs+" · ok "+c.matched+" · ចាស់-ឈ្មោះ "+c.legacyUnique+" · មិនច្បាស់ "+c.legacyAmbiguous+" · orphan "+c.orphan+" · ភ្ញៀវ "+c.guests+" · rc "+c.rc)});
  L.push("--- ផែនការស្នើ (មិនបានអនុវត្ត) ---");r.advice.forEach(function(a){L.push(a)});
  return L.join("\n");
}

/* ── ទាញទិន្នន័យ (Console · អានតែប៉ុណ្ណោះ) ── */
function fetchAll(){
  var F=root.FB,db=root.db;
  if(!F||!db||!F.getDocs)return Promise.reject(new Error("សូមបើក Console នៅក្នុង index.html ដែលបានចូលរួច"));
  var me=(typeof who!=="undefined"&&who)?who:null,admin=!!(me&&me.role==="admin");
  var pq=admin?F.collection(db,"pcls"):F.query(F.collection(db,"pcls"),F.where("o","==",me&&me.id));
  return F.getDocs(pq).then(function(sn){
    var pcls=[];sn.forEach(function(d){var v=d.data();pcls.push({id:d.id,o:v.o,cls:v.cls,g:v.g,names:v.names||[]})});
    return Promise.all(pcls.map(function(p){return F.getDocs(F.query(F.collection(db,"prt"),F.where("c","==",p.id))).then(function(sn2){var a=[];sn2.forEach(function(d){var v=d.data();a.push({id:d.id,c:v.c,k:v.k,n:v.n,g:v.g,t:v.t||{},rc:v.rc||null})});return a})})).then(function(parts){
      var prt=[].concat.apply([],parts),classes=[];
      var RS=typeof rs!=="undefined"?rs:null;
      if(!RS||!RS.c)throw new Error("រក rs.c មិនឃើញ — ត្រូវបើកកម្មវិធីឱ្យផ្ទុកទិន្នន័យថ្នាក់ជាមុន");
      Object.keys(RS.c).forEach(function(o){(RS.c[o]||[]).forEach(function(c){classes.push({o:o,n:c.n,st:(c.st||[]).map(function(s){return{id:s.id||"",n:s.n||"",pn:s.pn||[]}})})})});
      return{classes:classes,pcls:pcls,prt:prt};
    })});
}

root.PRTCHECK={analyse:analyse,report:report,fetchAll:fetchAll};
if(typeof module!=="undefined"&&module.exports){
  module.exports=root.PRTCHECK;
  if(require.main===module){
    var fs=require("fs"),path=require("path"),file=process.argv[2];
    if(!file){console.error("ប្រើ៖ node tools/check_prt_recovery.js prt-input.json");process.exit(2)}
    var S=require(path.join(__dirname,"..","stid.js")).STID||global.STID;
    var r=analyse(S,JSON.parse(fs.readFileSync(file,"utf8")));console.log(report(r));
  }
}else if(typeof window!=="undefined"&&root.STID){
  fetchAll().then(function(inp){
    var r=analyse(root.STID,inp);console.log(report(r));if(console.table)console.table(r.classes.map(function(c){return{cls:c.cls,docs:c.docs,matched:c.matched,legacyUnique:c.legacyUnique,ambiguous:c.legacyAmbiguous,orphan:c.orphan,guests:c.guests,rc:c.rc}}));
    var blob=new Blob([JSON.stringify(r,null,1)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="prt-recovery-report.json";a.click();
    root.PRTCHECK_LAST=r;root.PRTCHECK_INPUT=inp;
  }).catch(function(e){console.error("PRTCHECK៖",e&&e.message||e)});
}
})(typeof window!=="undefined"?window:this);
