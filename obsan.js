/* ========================================================================
   📈 វិភាគ និងបង្វឹក (p6 · ផ្ទាំងទី៤ ក្នុងសង្កេតថ្នាក់)
   - ទិដ្ឋភាពសាលា (តែ ផៃ ចន · ម៉េត បញ្ញារិទ្ធ = OBSUP ក្នុង script.js)៖ សូចនាករខ្សោយទូទាំងសាលា · តារាងគ្រូ × ក្រុម
   - ការអភិវឌ្ឍរបស់ខ្ញុំ (គ្រូម្នាក់ៗ)៖ និន្នាការ · ចំណុចខ្សោយ/ខ្លាំង · វិធីសាស្ត្រណែនាំ (ឃ្លាំង p22)
   - របាយការណ៍ A4 ពីរ៖ សាលា (គ្មានឈ្មោះគ្រូ · គ្មានមតិ → ប្រើក្នុងប្រជុំ PLC) · បង្វឹកគ្រូម្នាក់ (មានកន្លែងហត្ថលេខា)
   មធ្យម = តែសូចនាករដែលបានដាក់ពិន្ទុ · < ៣.០ ខ្សោយ · ៣.០–៣.៩ ត្រូវពង្រឹង · ≥ ៤.០ ល្អ
   អានតែទិន្នន័យ `ob` ដែលផ្ទុករួច (មិនអាន/សរសេរ Firestore បន្ថែម) · មិនរាប់របាយការណ៍ថ្នាក់និទស្សន៍ (exrpt)
   ផ្ទុកក្រោយ script.js
   ======================================================================== */
(function(root){
"use strict";
/*@CORE*/
var WEAK=3,GOOD=4;
/* ក្រុមទី ៤ និងទី ៦ ក្នុង OC ឈ្មោះ «ឥរិយាបថ» ដូចគ្នា → បញ្ជាក់ថាគ្រូ ឬសិស្ស */
var GN=["ការរៀបចំ","ការបង្រៀន","ការគ្រប់គ្រងថ្នាក់រៀន","ឥរិយាបថគ្រូ","ការរៀនរបស់សិស្ស","ឥរិយាបថសិស្ស"];
var BN={weak:"ខ្សោយ",mid:"ត្រូវពង្រឹង",good:"ល្អ",none:"គ្មានពិន្ទុ"};
/* ឈ្មោះវិធីក្នុងឃ្លាំង p22 (id ត្រូវដូច TMLIB.list · tests/obsan.js ផ្ទៀងផ្ទាត់) */
var MN={flip:"Flipped Classroom",jigsaw:"Jigsaw",cafe:"World Café",e5:"5E Model",pbl:"PBL · Problem-Based Learning",inquiry:"Inquiry-Based Learning",
  kwl:"KWL Chart",direct:"Direct Instruction",induct:"Inductive Learning",qa:"Q&A and Discussion",polya:"Problem Solving (Pólya)",gallery:"Gallery Walk",
  tps:"Think-Pair-Share",coop:"Cooperative Learning",prbl:"PrBL · Project-Based Learning",carousel:"Carousel"};
/* លេខសូចនាករ ១–៣៣ → [គន្លឹះកែលម្អ, វិធីណែនាំ] */
var HELP=[
 ["ពិនិត្យឯកសណ្ឋាន និងការរៀបចំខ្លួនមុនចូលថ្នាក់។",[]],
 ["ត្រៀមកិច្ចតែងការ សន្លឹកកិច្ចការ និងសម្ភារឧបទេសមុនម៉ោងបង្រៀនយ៉ាងតិចមួយថ្ងៃ។",[]],
 ["ផ្ញើវីដេអូ ឬមេរៀនសង្ខេបឱ្យសិស្សមើលមុន ហើយទុកម៉ោងក្នុងថ្នាក់សម្រាប់អនុវត្ត។",["flip"]],
 ["រៀបតុ និងក្រុមសិស្សឱ្យត្រូវនឹងសកម្មភាពមុនចាប់ផ្ដើមមេរៀន។",["jigsaw","cafe"]],
 ["សរសេរវត្ថុបំណងលើក្ដារ ហើយឱ្យសិស្សនិយាយឡើងវិញថានឹងរៀនអ្វី។",["kwl","direct"]],
 ["ជ្រើសវិធីបង្រៀនបែបសិស្សមជ្ឈមណ្ឌលមួយ ហើយអនុវត្តឱ្យគ្រប់ជំហាន។",["e5","pbl","inquiry"]],
 ["រៀបសំណួរជាមុនតាមកម្រិត៖ ចងចាំ យល់ដឹង អនុវត្ត វិភាគ វាយតម្លៃ បង្កើតថ្មី។",["qa","inquiry","pbl","polya"]],
 ["លើកឧទាហរណ៍ពីងាយទៅពិបាក និងភ្ជាប់ទៅជីវិតពិត។",["direct","induct"]],
 ["សួរ «ហេតុអ្វី?» និង «មានវិធីផ្សេងទេ?» ហើយទុកពេលឱ្យសិស្សគិត។",["inquiry","pbl","polya","qa"]],
 ["សរសើរចំណុចជាក់លាក់ដែលសិស្សធ្វើបានល្អ មុនកែចំណុចខុស។",["gallery","tps"]],
 ["ឱ្យសិស្សគ្រប់រូបមានតួនាទី និងហៅឆ្លើយឱ្យទូទៅ មិនតែអ្នកលើកដៃ។",["tps","jigsaw","coop"]],
 ["ត្រៀមលំហាត់បន្ថែមកម្រិតខ្ពស់សម្រាប់សិស្សដែលចប់មុន។",["prbl","polya"]],
 ["បញ្ចូលល្បែងខ្លី ៥–១០ នាទី ដែលពង្រឹងខ្លឹមសារមេរៀន។",["carousel"]],
 ["ប្រើរូបភាព គំរូ ឬបច្ចេកវិទ្យា នៅពេលពន្យល់ចំណុចពិបាក។",[]],
 ["ភ្ជាប់មេរៀនចាស់ទៅមេរៀនថ្មី ហើយសង្ខេបចុងផ្នែកនីមួយៗ។",["direct"]],
 ["ពិនិត្យការយល់ដឹងមុនចប់ម៉ោង ដោយសំណួរខ្លីតាមវត្ថុបំណង។",["kwl"]],
 ["កំណត់ពេលឱ្យជំហាននីមួយៗក្នុងកិច្ចតែងការ ហើយតាមដានពេលបង្រៀន។",[]],
 ["ដាក់នាឡិការាប់ថយក្រោយឱ្យសិស្សឃើញ ពេលចាប់ផ្ដើម និងបញ្ចប់។",["coop","carousel"]],
 ["កំណត់ពេលសម្រាប់កិច្ចការនីមួយៗ ហើយដើរតាមដានក្រុម។",["coop","carousel"]],
 ["ណែនាំជាជំហានខ្លីៗ ហើយឱ្យសិស្សម្នាក់និយាយឡើងវិញមុនចាប់ផ្ដើម។",["coop","carousel"]],
 ["កាត់ខ្លឹមសារឱ្យសមនឹងរយៈពេល ហើយទុកពេលសង្ខេបចុងម៉ោង។",["coop","carousel"]],
 ["ព្រមព្រៀងច្បាប់ថ្នាក់ និងសញ្ញាហៅចាប់អារម្មណ៍ជាមួយសិស្ស។",["coop","carousel"]],
 ["និយាយឱ្យលឺដល់តុក្រោយ ប្ដូរសំនៀងតាមចំណុចសំខាន់ ហើយផ្អាកខ្លីៗ។",[]],
 ["ប្រើពាក្យគួរសម និងលើកទឹកចិត្ត ជៀសវាងពាក្យធ្វើឱ្យសិស្សអៀន។",[]],
 ["ញញឹម និងសម្លឹងមើលសិស្សឱ្យទូទាំងថ្នាក់។",[]],
 ["ទទួលគ្រប់ចម្លើយជាមុន ហើយឱ្យសិស្សពន្យល់ហេតុផលរបស់ខ្លួន។",["tps","cafe"]],
 ["ប្រើកាយវិការគាំទ្រការពន្យល់ និងដើរជិតសិស្សដោយរួសរាយ។",[]],
 ["ផ្ដល់ពេលឱ្យសិស្សពិភាក្សាជាគូ មុនបញ្ចេញមតិមុខថ្នាក់។",["tps","jigsaw","coop"]],
 ["ឱ្យកិច្ចការដែលសិស្សត្រូវធ្វើ និងបង្ហាញដោយខ្លួនឯង។",["tps","jigsaw","coop"]],
 ["ណែនាំប្រភពបន្ថែម ដូចជាវីដេអូ លំហាត់អនឡាញ ឬបណ្ណាល័យ។",["flip","prbl"]],
 ["ព្រមព្រៀងទម្លាប់ស្វាគមន៍ និងលាគ្រូ ហើយធ្វើជាគំរូ។",[]],
 ["កំណត់ច្បាប់ប្រើពាក្យសំដីជាមួយសិស្ស ហើយសរសើរអ្នកអនុវត្តបានល្អ។",[]],
 ["ធ្វើឱ្យមេរៀនមានសកម្មភាពចូលរួម និងទទួលស្គាល់ការខិតខំរបស់សិស្ស។",["coop"]]
];
function band(a){return a==null?"none":a<WEAK-1e-9?"weak":a<GOOD-1e-9?"mid":"good"}
function isScore(v){return v!==""&&v!=null&&isFinite(+v)&&+v>=0&&+v<=5}
function mean(a){if(!a.length)return null;for(var s=0,i=0;i<a.length;i++)s+=a[i];return s/a.length}
/* ឆ្នាំសិក្សាចាប់ពីតុលា (ដូច syStart) */
function schoolYear(d){var y=+String(d).slice(0,4),m=+String(d).slice(5,7);return m>=10?y:y-1}
function inPeriod(d,per){var m=+String(d).slice(5,7);return per==="s1"?m>=10||m<=2:per==="s2"?m>=3&&m<=9:true}
/* ជួរដែលមានគ្រូត្រូវសង្កេត និងមានពិន្ទុយ៉ាងតិចមួយ */
function usable(list){return(list||[]).filter(function(r){return r&&r.t&&r.sc&&Array.prototype.some.call(r.sc,isScore)})}
/* f = {year, per, grade (0 = ទាំងអស់), tid ("" = ទាំងសាលា), by (អ្នកសង្កេត · "" = ទាំងអស់)} */
function filterRows(rows,f,gradeOf){
  return rows.filter(function(r){
    return(!f.year||schoolYear(r.d)===f.year)&&inPeriod(r.d,f.per)&&(!f.grade||gradeOf(r.cl)===f.grade)&&(!f.tid||r.t===f.tid)&&(!f.by||r.o===f.by);
  });
}
/* 🔒 គ្រូផ្សេងមើលបានតែខ្លួនឯង ទោះបីជ្រើសអ្វីក៏ដោយ · "" = ទិដ្ឋភាពសាលា (OBSUP) */
function scopeTid(lead,me,sel){return lead?String(sel||""):String(me||"-")}
function groupStart(sizes,g){for(var k=0,a=0;a<g;a++)k+=sizes[a];return k}
function rowStat(r,sizes){
  var all=[],g=sizes.map(function(n,gi){
    var k0=groupStart(sizes,gi),v=[],j;
    for(j=0;j<n;j++)if(isScore(r.sc[k0+j])){v.push(+r.sc[k0+j]);all.push(+r.sc[k0+j])}
    return mean(v);
  });
  return{avg:mean(all),n:all.length,g:g};
}
function analyze(rows,sizes){
  var items=[],groups=[],all=[],teachers={},pending=0;
  sizes.forEach(function(n,gi){
    var gv=[],k0=groupStart(sizes,gi);
    for(var j=0;j<n;j++){
      var k=k0+j,v=[],by={};
      rows.forEach(function(r){if(!isScore(r.sc[k]))return;var x=+r.sc[k];v.push(x);gv.push(x);all.push(x);(by[r.t]||(by[r.t]=[])).push(x)});
      var ids=Object.keys(by);
      items.push({k:k,g:gi,n:v.length,avg:mean(v),teachers:ids.length,below:ids.filter(function(t){return band(mean(by[t]))==="weak"}).length});
    }
    groups.push({g:gi,n:gv.length,avg:mean(gv)});
  });
  rows.forEach(function(r){teachers[r.t]=1;if(r.status==="pending_consultation")pending++});
  return{items:items,groups:groups,avg:mean(all),obs:rows.length,teachers:Object.keys(teachers).length,pending:pending};
}
/* ក្រោម ៤.០ · ខ្សោយជាងគេមុន */
function weakList(A,max){
  var L=A.items.filter(function(x){return x.n&&band(x.avg)!=="good"}).sort(function(a,b){return a.avg-b.avg||b.below-a.below||a.k-b.k});
  return max?L.slice(0,max):L;
}
function strongList(A,max){
  var L=A.items.filter(function(x){return x.n&&band(x.avg)==="good"}).sort(function(a,b){return b.avg-a.avg||b.n-a.n||a.k-b.k});
  return max?L.slice(0,max):L;
}
function weakestGroup(A){return A.groups.filter(function(g){return g.n}).sort(function(a,b){return a.avg-b.avg||a.g-b.g})[0]||null}
function byTeacher(rows,sizes){
  var m={};rows.forEach(function(r){(m[r.t]||(m[r.t]=[])).push(r)});
  return Object.keys(m).map(function(t){var A=analyze(m[t],sizes);return{t:t,obs:A.obs,avg:A.avg,g:A.groups.map(function(x){return x.avg}),weak:A.items.filter(function(x){return x.n&&band(x.avg)==="weak"}).length}})
    .sort(function(a,b){return a.avg-b.avg||a.t.localeCompare(b.t)});
}
function trend(rows,sizes){
  return rows.slice().sort(function(a,b){return String(a.d).localeCompare(String(b.d))||String(a.id).localeCompare(String(b.id))}).map(function(r){
    var s=rowStat(r,sizes);return{id:r.id,d:r.d,cl:r.cl||"",o:r.o||"",pending:r.status==="pending_consultation",avg:s.avg,n:s.n,g:s.g};
  });
}
function newest(rows){return rows.slice().sort(function(a,b){return String(b.d).localeCompare(String(a.d))||String(b.id).localeCompare(String(a.id))})}
function comments(rows,k,max){
  var out=[];newest(rows).forEach(function(r){var c=String(r.cm&&r.cm[k]||"").trim();if(c&&out.length<max)out.push({d:r.d,text:c})});
  return out;
}
function latestPlan(rows){
  var r=newest(rows).filter(function(x){return x.g&&String(x.g[5]||"").trim()})[0];
  return r?{d:r.d,text:String(r.g[5]).trim()}:null;
}

/* ---------- ទិន្នន័យសម្រាប់ក្រាហ្វិក ---------- */
var BANDS=["weak","mid","good","none"];
/* ចំនួនសូចនាករក្នុងកម្រិតនីមួយៗ → [{k,n,pct (0–100),off}] */
function bandSegs(A){
  var T=A.items.length,off=0;
  return BANDS.map(function(k){var n=A.items.filter(function(x){return band(x.avg)===k}).length,p=T?n/T*100:0,s={k:k,n:n,pct:p,off:off};off+=p;return s});
}
/* ច្រោះសូចនាករតាមកម្រិត ("" = ទាំងអស់) និងក្រុម (-1 = ទាំងអស់) · ល្អ → ខ្ពស់មុន · ផ្សេងទៀត → ទាបមុន · គ្មានពិន្ទុនៅចុង */
function pickItems(A,b,g){
  return A.items.filter(function(x){return(!b||band(x.avg)===b)&&(g<0||x.g===g)}).sort(function(x,y){
    if(x.avg==null||y.avg==null)return(x.avg==null)-(y.avg==null)||x.k-y.k;
    return(b==="good"?y.avg-x.avg:x.avg-y.avg)||x.k-y.k;
  });
}
/* និន្នាការទូទាំងសាលាតាមខែ (ចាស់ → ថ្មី) */
function monthly(rows,sizes){
  var m={};rows.forEach(function(r){var k=String(r.d).slice(0,7);(m[k]||(m[k]=[])).push(r)});
  return Object.keys(m).sort().map(function(k){var A=analyze(m[k],sizes);return{m:k,avg:A.avg,obs:A.obs,teachers:A.teachers,g:A.groups.map(function(x){return x.avg})}});
}

/* ---------- ការបង្ហាញលេខ ---------- */
function sc1(a){return a==null?"—":kn((Math.floor(a*10+1e-6)/10).toFixed(1))}   /* បង្គត់ចុះ៖ ២.៩៦ → ២.៩ (នៅតែ «ខ្សោយ») */
function pct(a){return a==null?"—":kn(Math.floor(a*20+1e-6))+"%"}
function dmy(d){var p=String(d||"").split("-");return p.length===3?kn(p[2]+"/"+p[1]+"/"+p[0]):"—"}
function methodsOf(k){return HELP[k][1].map(function(id){return MN[id]})}

/* ===================== 🖨️ របាយការណ៍ A4 (HTML ប៉ុណ្ណោះ → doPrint) ===================== */
function td(v,cls){return"<td"+(cls?" class="+cls:"")+">"+v+"</td>"}
function table(cls,widths,head,rows){
  return"<table class='ct anr-t "+cls+"'><colgroup>"+widths.map(function(w){return"<col style='width:"+w+"%'>"}).join("")+"</colgroup><thead><tr>"+head.map(function(h){return"<th>"+h+"</th>"}).join("")+"</tr></thead>"+
    rows.map(function(r){return"<tbody><tr>"+r.join("")+"</tr></tbody>"}).join("")+"</table>";
}
function head(o,title){
  return"<div class=hd><div class=moul>ព្រះរាជាណាចក្រកម្ពុជា</div><div class=moul style='font-size:11pt'>ជាតិ សាសនា ព្រះមហាក្សត្រ</div></div>"+
    "<div class=hl><div class=anr-sch>"+(o.logo?"<img src='"+esc(o.logo)+"' class=logo alt=''>":"")+"<div><b>"+esc(o.school)+"</b><br>កម្មវិធីសាលារៀនជំនាន់ថ្មី</div></div><div class=anr-yr>ឆ្នាំសិក្សា៖ <b>"+esc(o.year)+"</b></div></div>"+
    "<h2 class=moul>"+title+"</h2>";
}
var BOSS="<div class=moul>បានឃើញ និងឯកភាព<br>ជ.គណៈគ្រប់គ្រងសាលារៀនជំនាន់ថ្មី</div>";
function signer(f,role,name){
  var img=f.sig?safeSrc(f.sig):"";
  return"<div class=cxr>"+(f.lunar?"<div class=lu>"+esc(f.lunar)+"</div>":"")+"<div class=gd>រាជធានីភ្នំពេញ "+esc(f.date)+"</div><div class=sn>"+role+"</div>"+
    "<div class=sb>"+(img?"<img src='"+img+"' class=sgi alt=''>":"")+"</div><div class='moul anr-tn'>"+esc(name)+"</div></div>";
}
function itemText(texts,k){return kn(k+1)+". "+esc(texts[k])}
function advice(k){var m=methodsOf(k);return esc(HELP[k][0])+(m.length?"<br><small>វិធីណែនាំ៖ "+m.map(esc).join(" · ")+"</small>":"")}
function groupTable(A){
  return table("obr-grp",[52,16,16,16],["ក្រុមលក្ខណៈវិនិច្ឆ័យ","មធ្យម (/៥)","ភាគរយ","កម្រិត"],
    A.groups.map(function(g){return[td(kn(g.g+1)+". "+GN[g.g],"l"),td(sc1(g.avg)),td(pct(g.avg)),td(BN[band(g.avg)])]}));
}
var SCALE="<p class=anr-src>មធ្យមគិតតែសូចនាករដែលបានដាក់ពិន្ទុ (០–៥)៖ ក្រោម ៣.០ = ខ្សោយ · ៣.០–៣.៩ = ត្រូវពង្រឹង · ៤.០ ឡើង = ល្អ។</p>";
var RPT_WEAK=10;
/* ❗ អនាមិក៖ ទទួលតែតួលេខសរុប A — គ្មានឈ្មោះគ្រូ · លេខសម្គាល់ · ថ្នាក់ · មតិអ្នកសង្កេត */
function schoolReportHtml(o){
  var A=o.A,W=weakList(A),S=strongList(A,5),T=W.slice(0,RPT_WEAK);
  var h="<div class='pg anr obr'>"+head(o,o.mine?"របាយការណ៍វិភាគការសង្កេតថ្នាក់រៀនដែលបានធ្វើ":"របាយការណ៍វិភាគការសង្កេតថ្នាក់រៀនទូទាំងសាលា")+
    "<p class=anr-sub>"+esc(o.scope)+"</p>"+
    "<p class=anr-score>ការសង្កេត <b>"+kn(A.obs)+"</b> ដង · គ្រូបានសង្កេត <b>"+kn(A.teachers)+"</b> នាក់ · មធ្យមរួម <b>"+sc1(A.avg)+"/៥ ("+pct(A.avg)+")</b>"+(A.pending?" · រង់ចាំពិគ្រោះ "+kn(A.pending):"")+"</p>"+
    "<h3 class=moul>១. លទ្ធផលតាមក្រុម</h3>"+groupTable(A)+SCALE+
    "<h3 class=moul>២. សូចនាករដែលត្រូវពង្រឹង</h3>";
  h+=T.length?table("obr-wk",[34,10,13,43],["សូចនាករ","មធ្យម","គ្រូក្រោម ៣.០","គន្លឹះ និងវិធីណែនាំ"],
    T.map(function(x){return[td(itemText(o.texts,x.k),"l"),td(sc1(x.avg)+"<br><small>"+BN[band(x.avg)]+"</small>"),td(kn(x.below)+"/"+kn(x.teachers)+" នាក់"),td(advice(x.k),"l")]}))
    :"<p>គ្មានសូចនាករណាក្រោម ៤.០ ទេ។</p>";
  if(W.length>T.length)h+="<p class=anr-src>បង្ហាញតែសូចនាករខ្សោយជាងគេ "+kn(T.length)+" ក្នុងចំណោម "+kn(W.length)+"។</p>";
  if(S.length)h+="<h3 class=moul>៣. "+(o.mine?"ចំណុចខ្លាំងដែលបានសង្កេតឃើញ":"ចំណុចខ្លាំងរបស់សាលា")+"</h3>"+table("obr-st",[82,18],["សូចនាករ","មធ្យម"],S.map(function(x){return[td(itemText(o.texts,x.k),"l"),td(sc1(x.avg))]}));
  h+="<div class=anr-cm><p><b>ការពិភាក្សា និងសកម្មភាពបន្ទាប់ (PLC)៖</b></p><p class=anr-ln></p><p class=anr-ln></p><p class=anr-ln></p></div>";
  return h+"<div class='cxf anr-f'>"+BOSS+signer(o.foot,"អ្នករៀបចំរបាយការណ៍",o.foot.name)+"</div></div>";
}
var RPT_OBS=8;
function teacherReportHtml(o){
  var A=o.A,L=o.trend.slice(-RPT_OBS),W=weakList(A,5),S=strongList(A,3),n=0;
  function sec(t){return"<h3 class=moul>"+kn(++n)+". "+t+"</h3>"}
  var h="<div class='pg anr obr'>"+head(o,"របាយការណ៍បង្វឹកគ្រូបង្រៀន តាមការសង្កេតថ្នាក់")+
    "<p class=anr-sub>គ្រូបង្រៀន <b>"+esc(o.name)+"</b> · "+esc(o.scope)+"</p>"+
    "<p class=anr-score>ការសង្កេត <b>"+kn(A.obs)+"</b> ដង · មធ្យមរួម <b>"+sc1(A.avg)+"/៥ ("+pct(A.avg)+")</b></p>"+
    sec("លទ្ធផលតាមក្រុម")+groupTable(A)+SCALE+
    sec("និន្នាការតាមការសង្កេត")+table("obr-tr",[17,13,10,10,10,10,10,10,10],["កាលបរិច្ឆេទ","ថ្នាក់","រួម"].concat(GN.map(function(_,i){return"ក្រុម "+kn(i+1)})),
      L.map(function(t){return[td(dmy(t.d)+(t.pending?"<br><small>រង់ចាំពិគ្រោះ</small>":"")),td(esc(t.cl||"—")),td("<b>"+sc1(t.avg)+"</b>")].concat(t.g.map(function(v){return td(sc1(v))}))}));
  if(o.trend.length>L.length)h+="<p class=anr-src>បង្ហាញតែការសង្កេតចុងក្រោយ "+kn(L.length)+" ក្នុងចំណោម "+kn(o.trend.length)+"។</p>";
  h+=sec("ចំណុចត្រូវអភិវឌ្ឍ");
  h+=W.length?table("obr-wk",[34,10,56],["សូចនាករ","មធ្យម","មតិអ្នកសង្កេត · គន្លឹះ និងវិធីណែនាំ"],W.map(function(x){
      var c=(o.comments[x.k]||[]).map(function(y){return"<div>«"+esc(y.text)+"» <small>("+dmy(y.d)+")</small></div>"}).join("");
      return[td(itemText(o.texts,x.k),"l"),td(sc1(x.avg)+"<br><small>"+BN[band(x.avg)]+"</small>"),td(c+advice(x.k),"l")]}))
    :"<p>គ្មានសូចនាករណាក្រោម ៤.០ ទេ។</p>";
  if(S.length)h+=sec("ចំណុចខ្លាំង")+table("obr-st",[82,18],["សូចនាករ","មធ្យម"],S.map(function(x){return[td(itemText(o.texts,x.k),"l"),td(sc1(x.avg))]}));
  if(o.plan)h+="<p class=obr-plan><b>ផែនការកែលម្អចុងក្រោយ ("+dmy(o.plan.d)+")៖</b> "+esc(o.plan.text).replace(/\n/g,"<br>")+"</p>";
  h+="<div class=anr-cm><p><b>គោលដៅដែលបានព្រមព្រៀងសម្រាប់ពេលបន្ទាប់៖</b></p><p class=anr-ln></p><p class=anr-ln></p></div>";
  return h+"<div class='cxf anr-f obr-3'>"+BOSS+"<div class=moul>បានពិនិត្យ<br>អ្នកបង្វឹក</div>"+signer(o.foot,"គ្រូបង្រៀន",o.name)+"</div></div>";
}
/*@END*/
root.OBSAN={band:band,analyze:analyze,weakList:weakList,strongList:strongList,bandSegs:bandSegs,pickItems:pickItems,monthly:monthly,schoolReportHtml:schoolReportHtml,teacherReportHtml:teacherReportHtml,HELP:HELP,MN:MN};
if(typeof document==="undefined"||!document.getElementById("obsanBody"))return;

/* ===================== ផ្ទាំង ===================== */
/* band/grp = តម្រងបញ្ជីសូចនាករ (ចុចលើរង្វង់ ឬរបារ) · ser = ខ្សែក្នុងក្រាហ្វិកនិន្នាការ (-1 = រួម) */
function fresh(){return{year:0,per:"all",g:0,tid:"",all:false,band:"",grp:-1,ser:-1}}
var S=fresh(),CTX=null;
var PER=[["all","ពេញមួយឆ្នាំ"],["s1","ឆមាសទី១ (តុលា–កុម្ភៈ)"],["s2","ឆមាសទី២ (មីនា–កញ្ញា)"]];
function el(){return document.getElementById("obsanBody")}
function sizes(){return OC.map(function(g){return g.items.length})}
function texts(){var a=[];OC.forEach(function(g){g.items.forEach(function(q){a.push(q)})});return a}
function allRows(){
  var a=[];ob.r.forEach(function(r,i){if(r&&!r.hid&&obsVis(r))a.push({id:orid(r,i),t:obsTid(r.t),o:obsTid(r.o),d:iso(odt(i)),cl:r.cl,sc:r.sc||[],cm:r.cm,g:r.g,status:r.status})});
  return usable(a);
}
function nameOf(id){return tn(id)||id}
function yearLabel(y){return kn(y)+"-"+kn(y+1)}
function scopeText(){
  var p=PER.filter(function(x){return x[0]===S.per})[0][1];
  return"ឆ្នាំសិក្សា "+yearLabel(S.year)+" · "+p+(S.g?" · ថ្នាក់ទី"+kn(S.g):"")+(CTX&&CTX.by?" · អ្នកសង្កេត "+(obsByLabel(CTX.by)||nameOf(CTX.by)):"");
}
function opt(v,t,cur){return"<option value='"+esc(v)+"'"+(String(v)===String(cur)?" selected":"")+">"+esc(t)+"</option>"}
function filtersHtml(rows,lead){
  var cy=parseInt(syStart(),10),ys={};ys[cy]=1;rows.forEach(function(r){ys[schoolYear(r.d)]=1});ys[S.year]=1;
  var h="<div class='bar oa-filter'><label class=oa-f>ឆ្នាំសិក្សា <select id=oaY>"+Object.keys(ys).sort().reverse().map(function(y){return opt(y,yearLabel(+y),S.year)}).join("")+"</select></label>"+
    "<label class=oa-f>រយៈពេល <select id=oaP>"+PER.map(function(p){return opt(p[0],p[1],S.per)}).join("")+"</select></label>"+
    "<label class=oa-f>កម្រិតថ្នាក់ <select id=oaG>"+opt(0,"ទាំងអស់",S.g)+[7,8,9,10,11,12].map(function(g){return opt(g,"ថ្នាក់ទី"+kn(g),S.g)}).join("")+"</select></label>";
  if(lead){
    var seen={};rows.forEach(function(r){seen[r.t]=1});if(S.tid)seen[S.tid]=1;delete seen[who.id];
    h+="<label class=oa-f>មើល <select id=oaT>"+opt("",obsAll()?"🏫 ទាំងសាលា":"🔍 ការសង្កេតដែលខ្ញុំបានធ្វើ",S.tid)+opt(who.id,"📈 ការអភិវឌ្ឍរបស់ខ្ញុំ",S.tid)+
      Object.keys(seen).sort(function(a,b){return nameOf(a).localeCompare(nameOf(b))}).map(function(t){return opt(t,nameOf(t),S.tid)}).join("")+"</select></label>";
  }
  return h+"<button type=button class=primary id=oaPr>"+(CTX&&CTX.tid?"🖨️ របាយការណ៍បង្វឹក (A4)":obsAll()?"🖨️ របាយការណ៍សាលា (A4)":"🖨️ របាយការណ៍សរុបរបស់ខ្ញុំ (A4)")+"</button></div>";
}
function tag(a){var b=band(a);return"<span class='oa-tag "+b+"'>"+BN[b]+"</span>"}
function meter(a){return"<span class='oa-meter "+band(a)+"' aria-hidden=true><i style='width:"+(a==null?0:a*20).toFixed(1)+"%'></i></span>"}
/* a = មធ្យម ០–៥ សម្រាប់របារក្រោមតួលេខ (undefined = គ្មានរបារ) */
function kpi(cls,icon,title,val,sub,a){
  return"<div class='oa-kpi "+cls+"'><i class=oa-ic aria-hidden=true>"+icon+"</i><span class=oa-kt>"+title+"</span><b>"+val+"</b>"+(a===undefined?"":meter(a))+(sub?"<small>"+sub+"</small>":"")+"</div>";
}
function card(cls,title,body){return"<section class='oa-card "+cls+"'><h3 class=oa-ct>"+title+"</h3>"+body+"</section>"}

/* ---------- ក្រាហ្វិករង្វាស់ពាក់កណ្ដាលរង្វង់ (មធ្យមរួម) ---------- */
var ARC="M 22 100 A 78 78 0 0 1 178 100";
function gaugeHtml(A){
  var p=A.avg==null?0:A.avg*20,b=band(A.avg);
  function tick(v){var t=Math.PI*(1-v/5),c=Math.cos(t),s=Math.sin(t);return"<line class=oa-tick x1="+(100+67*c).toFixed(1)+" y1="+(100-67*s).toFixed(1)+" x2="+(100+89*c).toFixed(1)+" y2="+(100-89*s).toFixed(1)+" />"}
  return card("oa-gauge","មធ្យមរួម","<div class='oa-gwrap "+b+"' tabindex=0 data-tip='"+esc("មធ្យមរួម "+sc1(A.avg)+" / ៥ ("+pct(A.avg)+")\n"+BN[b]+" · ក្រោម ៣.០ ខ្សោយ · ៤.០ ឡើង ល្អ")+"'>"+
    "<svg viewBox='0 0 200 118' class=oa-gsvg role=img aria-label='"+esc("មធ្យមរួម "+pct(A.avg))+"'><path class=oa-gtrack d='"+ARC+"' />"+
    (p>0?"<path class=oa-gval d='"+ARC+"' pathLength=100 stroke-dasharray='"+p.toFixed(2)+" 100' />":"")+tick(3)+tick(4)+
    "<text x=100 y=88 class=oa-gn1>"+pct(A.avg)+"</text><text x=100 y=108 class=oa-gn2>"+sc1(A.avg)+" / ៥</text></svg>"+tag(A.avg)+"</div>");
}
/* ---------- រង្វង់សូចនាករ ៣៣ (ចុចដើម្បីច្រោះបញ្ជី) ---------- */
function donutHtml(A){
  var segs=bandSegs(A),total=A.items.length;
  function tip(s){return BN[s.k]+"៖ "+kn(s.n)+" សូចនាករ ("+kn(Math.round(s.pct))+"%)\nចុចដើម្បីមើលបញ្ជី"}
  var arcs=segs.filter(function(s){return s.n}).map(function(s){
    var len=Math.max(0,s.pct-(s.n<total?.8:0));
    return"<circle class='oa-seg "+s.k+(S.band===s.k?" on":"")+"' cx=70 cy=70 r=54 pathLength=100 stroke-dasharray='"+len.toFixed(2)+" "+(100-len).toFixed(2)+"' stroke-dashoffset='"+(-s.off).toFixed(2)+"' transform='rotate(-90 70 70)' data-oab="+s.k+" data-tip='"+esc(tip(s))+"'></circle>";
  }).join("");
  var leg=segs.map(function(s){
    return"<button type=button class='oa-lg "+s.k+"' data-oab="+s.k+" aria-pressed="+(S.band===s.k)+(s.n?"":" disabled")+"><i aria-hidden=true></i><span>"+BN[s.k]+"</span><b>"+kn(s.n)+"</b></button>";
  }).join("");
  var weak=segs[0].n;
  return card("oa-donut","សូចនាករ "+kn(total)+" តាមកម្រិត <small>ចុចដើម្បីច្រោះ</small>",
    "<div class=oa-dwrap><svg viewBox='0 0 140 140' class=oa-ring role=img aria-label='"+esc(segs.map(function(s){return BN[s.k]+" "+kn(s.n)}).join(" · "))+"'><circle class=oa-track cx=70 cy=70 r=54></circle>"+arcs+
    "<text x=70 y=72 class=oa-dn>"+kn(weak)+"</text><text x=70 y=90 class=oa-dl>ខ្សោយ</text></svg><div class=oa-lgs>"+leg+"</div></div>");
}
/* ---------- របារ ៦ ក្រុម (ចុចដើម្បីច្រោះបញ្ជី) ---------- */
function groupsHtml(A){
  return card("oa-groups","លទ្ធផលតាមក្រុម <small>ចុចលើរបារ ដើម្បីមើលសូចនាករក្នុងក្រុម</small>",A.groups.map(function(g,i){
    var items=A.items.filter(function(x){return x.g===g.g}),low=items.filter(function(x){return x.n&&band(x.avg)!=="good"}).length;
    return"<button type=button class='oa-grp "+band(g.avg)+"' style='--i:"+i+"' data-oag="+g.g+" aria-pressed="+(S.grp===g.g)+" data-tip='"+esc(GN[g.g]+"\n"+sc1(g.avg)+" / ៥ ("+pct(g.avg)+") · "+BN[band(g.avg)]+"\nសូចនាករក្រោម ៤.០៖ "+kn(low)+"/"+kn(items.length))+"'>"+
      "<span class=oa-gn>"+kn(g.g+1)+". "+GN[g.g]+"</span>"+meter(g.avg)+"<b>"+sc1(g.avg)+"</b>"+tag(g.avg)+"</button>"}).join("")+
    "<p class=oa-note>មធ្យមលើ ៥ · គិតតែសូចនាករដែលបានដាក់ពិន្ទុ · ក្រោម ៣.០ ខ្សោយ · ៣.០–៣.៩ ត្រូវពង្រឹង · ៤.០ ឡើង ល្អ</p>");
}
/* ---------- និន្នាការ៖ P = [{x (ស្លាកអ័ក្ស), head (បន្ទាត់ព័ត៌មាន), avg, g[]}] ---------- */
function chartW(){var b=el();return Math.round(Math.max(280,Math.min(960,(b&&b.clientWidth||394)-34)))}
function trendHtml(P,title){
  var W=chartW(),H=220,X0=30,X1=W-8,Y0=12,Y1=184,n=P.length,ser=S.ser;
  var slot=(X1-X0)/Math.max(n,1);
  function x(i){return X0+slot*(i+.5)}
  function y(a){return Y1-(Y1-Y0)*a/5}
  function val(p){return ser<0?p.avg:p.g[ser]}
  function pts(f){return P.map(function(p,i){var v=f(p);return v==null?null:[x(i),y(v),v]}).filter(Boolean)}
  function line(a){return a.map(function(q){return q[0].toFixed(1)+","+q[1].toFixed(1)}).join(" ")}
  var main=pts(val),s="<svg class=oa-chart viewBox='0 0 "+W+" "+H+"' role=group aria-label='"+esc(title)+"'>"+
    "<defs><linearGradient id=oaFill x1=0 y1=0 x2=0 y2=1><stop offset=0 class=oa-s0 /><stop offset=1 class=oa-s1 /></linearGradient></defs>";
  [0,1,2,3,4,5].forEach(function(v){s+="<line x1="+X0+" x2="+X1+" y1="+y(v)+" y2="+y(v)+" class='oa-gl"+(v===3?" weak":v===4?" good":"")+"'/><text x="+(X0-7)+" y="+(y(v)+3.5)+" text-anchor=end>"+kn(v)+"</text>"});
  if(main.length>1)s+="<polygon class=oa-area points='"+main[0][0].toFixed(1)+","+Y1+" "+line(main)+" "+main[main.length-1][0].toFixed(1)+","+Y1+"'/>";
  if(ser>=0){var base=pts(function(p){return p.avg});if(base.length>1)s+="<polyline class=oa-base points='"+line(base)+"'/>"}
  if(main.length>1)s+="<polyline class=oa-line pathLength=100 points='"+line(main)+"'/>";
  var step=Math.max(1,Math.ceil(n/Math.max(1,Math.floor((X1-X0)/46))));
  P.forEach(function(p,i){
    var v=val(p),tip=p.head+"\nរួម "+sc1(p.avg)+" / ៥\n"+GN.map(function(g,j){return(j===ser?"▸ ":"")+g+"៖ "+sc1(p.g[j])}).join("\n");
    /* ជួរឈរទាំងមូលជាកន្លែងចុច → ងាយចុចលើទូរស័ព្ទ */
    s+="<g class=oa-pt tabindex=0 data-tip='"+esc(tip)+"' aria-label='"+esc(tip.replace(/\n/g," · "))+"'><rect class=oa-hit x="+(x(i)-slot/2).toFixed(1)+" y=0 width="+slot.toFixed(1)+" height="+H+" />"+
      "<line class=oa-guide x1="+x(i).toFixed(1)+" x2="+x(i).toFixed(1)+" y1="+Y0+" y2="+Y1+" />"+
      (v==null?"":"<circle class='oa-dot "+band(v)+"' cx="+x(i).toFixed(1)+" cy="+y(v).toFixed(1)+" r=5 />")+"</g>";
    if((n-1-i)%step===0)s+="<text x="+x(i).toFixed(1)+" y="+(Y1+18)+" text-anchor=middle>"+esc(p.x)+"</text>";
  });
  function pill(k,t){return"<button type=button class=oa-pill data-oas="+k+" aria-pressed="+(ser===k)+">"+t+"</button>"}
  return"<div class=oa-pills role=group aria-label='ជ្រើសខ្សែក្រាហ្វិក'>"+pill(-1,"រួម")+GN.map(function(g,i){return pill(i,g)}).join("")+"</div>"+s+"</svg>"+
    "<p class=oa-note>ដាក់ cursor ឬចុចលើចំណុច ដើម្បីមើលពិន្ទុទាំង ៦ ក្រុម"+(ser>=0?" · ខ្សែដាច់ៗ = មធ្យមរួម":"")+"</p>";
}

function methodHtml(k){
  var h="<p class=oa-tip>💡 "+esc(HELP[k][0])+"</p>";
  return h+HELP[k][1].map(function(id){
    return"<div class=oa-m><b>"+esc(MN[id])+"</b><span><button type=button data-oaview="+id+">📖 មើលវិធីសាស្ត្រ</button><button type=button data-oause="+id+">🧩 ប្រើក្នុងកិច្ចតែងការ</button></span></div>"}).join("");
}
function weakCard(x,T,extra,notes){
  return"<li class='oa-w "+band(x.avg)+"'><div class=oa-wh><span>"+itemText(T,x.k)+"</span><b>"+sc1(x.avg)+"</b>"+tag(x.avg)+"</div>"+
    meter(x.avg)+"<small class=oa-meta>"+GN[x.g]+" · "+extra+"</small>"+(notes||[]).map(function(y){return"<blockquote>"+esc(y.text)+" <small>"+dmy(y.d)+"</small></blockquote>"}).join("")+(x.n?methodHtml(x.k):"")+"</li>";
}
var TOPN=6,TOPT=5;
/* បញ្ជីសូចនាករ៖ គ្មានតម្រង = ចំណុចក្រោម ៤.០ · មានតម្រង = តាមកម្រិត/ក្រុមដែលបានចុច */
function listHtml(A,title,top,extra,notes){
  var T=texts(),filtered=!!S.band||S.grp>=0,L=filtered?pickItems(A,S.band,S.grp):weakList(A),list=S.all||filtered?L:L.slice(0,top);
  var name=filtered?"សូចនាករ"+(S.grp>=0?" · "+GN[S.grp]:"")+(S.band?" · "+BN[S.band]:""):title;
  var h=filtered?"<button type=button class=oa-chip data-oaclear>✕ បិទតម្រង</button>":"";
  h+=L.length?"<ol class=oa-list>"+list.map(function(x){return weakCard(x,T,x.n?extra(x):"មិនទាន់បានដាក់ពិន្ទុ",x.n&&notes?notes(x.k):null)}).join("")+"</ol>"+
      (!filtered&&L.length>top?"<button type=button class=oa-more id=oaAll>"+(S.all?"បង្ហាញតិច":"បង្ហាញទាំង "+kn(L.length))+"</button>":"")
    :"<p class=oa-empty>"+(filtered?"គ្មានសូចនាករត្រូវនឹងតម្រងនេះទេ។":"គ្មានសូចនាករណាក្រោម ៤.០ ទេ 🎉")+"</p>";
  return card("oa-items",name+" ("+kn(L.length)+")",h);
}
function heatCells(a){return a.map(function(v){return"<td class='oa-c "+band(v)+"'>"+sc1(v)+"</td>"}).join("")}
function schoolHtml(rows,A){
  var g=weakestGroup(A),P=monthly(rows,sizes()).map(function(p){
    var mn=M[+p.m.slice(5,7)-1];
    return{x:kn(p.m.slice(5,7)+"/"+p.m.slice(2,4)),head:mn+" "+kn(p.m.slice(0,4))+" · សង្កេត "+kn(p.obs)+" ដង",avg:p.avg,g:p.g};
  });
  var h="<div class=oa-kpis>"+kpi("c1","📋","ការសង្កេតមានពិន្ទុ",kn(A.obs),A.pending?"រង់ចាំពិគ្រោះ "+kn(A.pending):"ក្នុងតម្រងនេះ")+kpi("c2","👩‍🏫","គ្រូបានសង្កេត",kn(A.teachers)+" នាក់","")+
    kpi(band(A.avg),"⭐","មធ្យមរួម",pct(A.avg),sc1(A.avg)+" / ៥",A.avg)+kpi(g?band(g.avg)+" text":"text","📌","ក្រុមខ្សោយជាងគេ",g?GN[g.g]:"—",g?sc1(g.avg)+" / ៥":"",g?g.avg:null)+"</div>";
  h+="<div class=oa-viz>"+gaugeHtml(A)+donutHtml(A)+"</div>"+groupsHtml(A);
  h+=card("oa-trend","និន្នាការប្រចាំខែ",trendHtml(P,"និន្នាការមធ្យមពិន្ទុប្រចាំខែ"));
  h+=listHtml(A,"សូចនាករដែលត្រូវពង្រឹង",TOPN,function(x){return"គ្រូក្រោម ៣.០៖ "+kn(x.below)+"/"+kn(x.teachers)+" នាក់ · ពិន្ទុ "+kn(x.n)+" ដង"});
  h+=card("oa-heat","តារាងគ្រូ × ក្រុម","<p class=oa-note>ចុចឈ្មោះគ្រូ ដើម្បីមើលលម្អិត · "+(obsAll()?"មានតែ ផៃ ចន ឃើញទិន្នន័យទូទាំងសាលា":"បង្ហាញតែការសង្កេតដែលអ្នកបានធ្វើ")+"</p><div class=oa-tw><table class=oa-tb><thead><tr><th>គ្រូបង្រៀន</th><th>ដង</th><th>រួម</th>"+
    GN.map(function(n){return"<th>"+n+"</th>"}).join("")+"</tr></thead><tbody>"+byTeacher(rows,sizes()).map(function(t){
      return"<tr><th scope=row><button type=button class=oa-name data-oat='"+esc(t.t)+"'>"+esc(nameOf(t.t))+"</button></th><td>"+kn(t.obs)+"</td>"+heatCells([t.avg].concat(t.g))+"</tr>"}).join("")+"</tbody></table></div>");
  return h;
}
function teacherHtml(rows,A,tid){
  var T=texts(),L=trend(rows,sizes()),St=strongList(A,3),plan=latestPlan(rows);
  var last=L[L.length-1],prev=L[L.length-2],d=prev?last.avg-prev.avg:null;
  var h="<h3 class=oa-who>"+(tid===who.id?"📈 ការអភិវឌ្ឍរបស់ខ្ញុំ":"📈 "+esc(nameOf(tid)))+"</h3><div class=oa-kpis>"+
    kpi("c1","📋","ត្រូវបានសង្កេត",kn(A.obs)+" ដង",A.pending?"រង់ចាំពិគ្រោះ "+kn(A.pending):"ក្នុងតម្រងនេះ")+kpi(band(A.avg),"⭐","មធ្យមរួម",pct(A.avg),sc1(A.avg)+" / ៥",A.avg)+
    kpi(band(last.avg),"🕘","ការសង្កេតចុងក្រោយ",sc1(last.avg),dmy(last.d),last.avg)+
    kpi(d==null?"c2":d>=.05?"good":d<=-.05?"weak":"mid",d!=null&&d<=-.05?"📉":"📈","ធៀបនឹងលើកមុន",d==null?"—":(d>=.05?"▲ ":d<=-.05?"▼ ":"= ")+kn(Math.abs(d).toFixed(1)),d==null?"ត្រូវការ ២ ដង":"ពិន្ទុមធ្យម")+"</div>";
  h+="<div class=oa-viz>"+gaugeHtml(A)+donutHtml(A)+"</div>"+groupsHtml(A);
  h+=card("oa-trend","និន្នាការ",trendHtml(L.map(function(t){return{x:kn(t.d.slice(8,10)+"/"+t.d.slice(5,7)),head:dmy(t.d)+(t.cl?" · "+t.cl:"")+(t.pending?" · រង់ចាំពិគ្រោះ":""),avg:t.avg,g:t.g}}),"និន្នាការមធ្យមពិន្ទុតាមការសង្កេត")+
    "<div class=oa-tw><table class=oa-tb><thead><tr><th>កាលបរិច្ឆេទ</th><th>ថ្នាក់</th><th>បានដាក់ពិន្ទុ</th><th>រួម</th>"+GN.map(function(n){return"<th>"+n+"</th>"}).join("")+"</tr></thead><tbody>"+
    L.slice().reverse().map(function(t){return"<tr><th scope=row>"+dmy(t.d)+(t.pending?" <span class=oai-tag>⏳ រង់ចាំពិគ្រោះ</span>":"")+"</th><td>"+esc(t.cl||"—")+"</td><td>"+kn(t.n)+"/"+kn(T.length)+"</td>"+heatCells([t.avg].concat(t.g))+"</tr>"}).join("")+"</tbody></table></div>");
  h+=listHtml(A,"ចំណុចត្រូវអភិវឌ្ឍ",TOPT,function(x){return"ពិន្ទុ "+kn(x.n)+" ដង"},function(k){return comments(rows,k,3)});
  h+=card("oa-strong","ចំណុចខ្លាំង",St.length?"<ul class=oa-str>"+St.map(function(x){return"<li><span>"+itemText(T,x.k)+"</span><b>"+sc1(x.avg)+"</b></li>"}).join("")+"</ul>":"<p class=oa-empty>មិនទាន់មានសូចនាករដល់ ៤.០ ទេ។</p>");
  if(plan)h+=card("oa-plan-c","ផែនការកែលម្អចុងក្រោយ <small>"+dmy(plan.d)+"</small>","<p class=oa-plan>"+esc(plan.text).replace(/\n/g,"<br>")+"</p>");
  return h;
}

/* ---------- ព័ត៌មានពេលដាក់ cursor · ចុច (ទូរស័ព្ទ) · ឬ focus ដោយ keyboard ---------- */
var TIP=null,tipOn=null;
function hideTip(){tipOn=null;if(TIP)TIP.hidden=true}
function showTip(t,x,y){
  if(!TIP){TIP=document.createElement("div");TIP.id="oaTip";TIP.setAttribute("role","tooltip");document.body.appendChild(TIP)}
  tipOn=t;TIP.textContent=t.getAttribute("data-tip");TIP.hidden=false;
  var w=TIP.offsetWidth,h=TIP.offsetHeight,vw=document.documentElement.clientWidth;
  TIP.style.left=Math.max(8,Math.min(x-w/2,vw-w-8))+"px";
  TIP.style.top=(y-h-14<8?y+18:y-h-14)+"px";
}
function tipAt(t){var d=t.querySelector&&t.querySelector(".oa-dot"),r=(d||t).getBoundingClientRect();showTip(t,r.left+r.width/2,r.top)}

/* គូរឡើងវិញក្រោយចុច → ដាក់ focus ត្រឡប់ទៅប៊ូតុងដដែល */
function focusKey(a){
  if(a.id)return"#"+a.id;
  var k=["data-oab","data-oag","data-oas","data-oby"].filter(function(n){return a.hasAttribute(n)})[0];
  return k?a.tagName.toLowerCase()+"["+k+"='"+a.getAttribute(k)+"']":"";
}
/* ចលនាចូលតែពេលប្ដូរតម្រង · Cloud Sync និងការចុចលើក្រាហ្វិក មិនលេងម្ដងទៀត */
var animKey="",animT=0;
function animate(box){
  var k=[S.year,S.per,S.g,CTX.tid,CTX.by,CTX.rows.length?1:0].join("|");
  if(k===animKey)return;
  animKey=k;box.classList.add("oa-in");
  clearTimeout(animT);animT=setTimeout(function(){box.classList.remove("oa-in")},1400);
}
/* ហៅពី renderO() (រាល់ពេល Cloud Sync) → គូរឡើងវិញតែពេល HTML ប្ដូរ */
function render(){
  var box=el();if(!box||!who)return;
  var lead=obsLead(),rows=allRows(),tid=scopeTid(lead,who.id,S.tid),mine=lead?rows:rows.filter(function(r){return r.t===who.id});
  if(!S.year){var cy=parseInt(syStart(),10),ys=mine.map(function(r){return schoolYear(r.d)});S.year=ys.indexOf(cy)>=0||!ys.length?cy:Math.max.apply(null,ys)}
  /* ទិដ្ឋភាពរួម (tid="")៖ ផៃ ចន = ទាំងសាលា + តម្រងអ្នកសង្កេត · អ្នកសង្កេតទី២ = តែការសង្កេតដែលខ្លួនបានធ្វើ */
  var head=obsAll(),by=tid?"":head?OBSBY:lead?who.id:"";
  var f={year:S.year,per:S.per,grade:S.g,tid:tid},all=filterRows(rows,f,STID.grade),F=by?filterRows(all,{by:by,per:"all"},STID.grade):all,A=analyze(F,sizes());
  CTX={tid:tid,rows:F,A:A,by:by,head:head};
  var h=obsErrBanner()+filtersHtml(mine,lead)+(head&&!tid?obsByPills(by,all.map(function(r){return r.o})):"");
  if(!F.length)h+="<div class=oa-card><p class=oa-empty>"+(!rows.length&&!(sy.first&&sy.first.obs)&&!(sy.err&&sy.err.obs)?"⏳ កំពុងផ្ទុកទិន្នន័យសង្កេត…":tid?"មិនទាន់មានការសង្កេតដែលមានពិន្ទុសម្រាប់តម្រងនេះទេ។":"មិនទាន់មានការសង្កេតដែលមានពិន្ទុក្នុងតម្រងនេះទេ។")+"</p></div>";
  else h+=tid?teacherHtml(F,A,tid):schoolHtml(F,A);
  if(box._h===h&&box.firstChild)return;
  var a=document.activeElement,key=a&&box.contains(a)&&a.getAttribute?focusKey(a):"";
  hideTip();
  box._h=h;box.innerHTML=h;
  if(key){var f=box.querySelector(key);if(f)f.focus({preventScroll:true})}
  animate(box);
}
function reportBase(){
  var I=inf(),d=new Date();
  return{school:I.school,year:yearLabel(S.year),logo:LOGOBT(),scope:scopeText(),texts:texts(),
    foot:{lunar:window.KhCal?KhCal.fmt(d.getFullYear(),d.getMonth()+1,d.getDate()):"",date:"ថ្ងៃទី "+kn(d.getDate())+" ខែ "+M[d.getMonth()]+" ឆ្នាំ"+kn(d.getFullYear()),sig:"",name:""}};
}
function print(){
  render();if(!CTX||!CTX.rows.length){alert("មិនមានទិន្នន័យសម្រាប់បោះពុម្ពទេ។");return}
  var o=reportBase(),A=CTX.A,tid=CTX.tid;o.A=A;
  if(sy.err&&sy.err.obs&&!confirm("⚠️ ទិន្នន័យសង្កេតមិនទាន់ផ្ទុកពី Cloud ពេញលេញ។ របាយការណ៍អាចខ្វះទិន្នន័យ។ បន្តទេ?"))return;
  if(!tid){
    if(A.teachers<3&&!confirm("របាយការណ៍នេះមិនដាក់ឈ្មោះគ្រូទេ ប៉ុន្តែមានទិន្នន័យគ្រូតែ "+kn(A.teachers)+" នាក់ ដូច្នេះអាចទាយដឹងថាជានរណា។ បន្តទេ?"))return;
    o.mine=!CTX.head;o.foot.name=who.name;o.foot.sig=window.SCHX?SCHX.getSig(who.id):"";
    doPrint(schoolReportHtml(o));return;
  }
  o.name=nameOf(tid);o.trend=trend(CTX.rows,sizes());o.plan=latestPlan(CTX.rows);o.comments={};
  weakList(A,5).forEach(function(x){o.comments[x.k]=comments(CTX.rows,x.k,2)});
  /* ហត្ថលេខារូបភាព ដាក់តែពេលគ្រូនោះបោះពុម្ពរបស់ខ្លួន (អ្នកផ្សេងមិនចុះហត្ថលេខាជំនួស) */
  o.foot.sig=tid===who.id&&window.SCHX?SCHX.getSig(tid):"";
  doPrint(teacherReportHtml(o));
}
function method(id,use){
  lazy("tm").then(function(){if(use)lpUseMethod(id);else TMLIB.open(id)},function(){notify("⚠️ មិនអាចទាញយកឃ្លាំងវិធីសាស្ត្របានទេ · សូមពិនិត្យអ៊ីនធឺណិត")});
}
function top_(){var b=el();if(b&&b.scrollIntoView)b.scrollIntoView({block:"start"})}
/* ចុចលើក្រាហ្វិក → ច្រោះបញ្ជី ហើយរំកិលទៅបញ្ជី */
function filterList(){
  S.all=false;hideTip();render();
  var l=(S.band||S.grp>=0)&&el().querySelector(".oa-items");
  if(l&&l.scrollIntoView)l.scrollIntoView({block:"nearest",behavior:"smooth"});
}
el().addEventListener("change",function(e){
  var id=e.target.id,v=e.target.value;
  if(id==="oaY")S.year=+v;else if(id==="oaP")S.per=v;else if(id==="oaG")S.g=+v;else if(id==="oaT")S.tid=v;else return;
  S.all=false;S.band="";S.grp=-1;render();var f=document.getElementById(id);if(f)f.focus({preventScroll:true});
});
el().addEventListener("click",function(e){
  var b=e.target.closest("button,[data-oab]");
  if(!b){var t=e.target.closest("[data-tip]");if(t)tipAt(t);else hideTip();return}
  if(b.id==="oaPr")print();
  else if(b.hasAttribute("data-oby")){if(!obsAll())return;OBSBY=b.getAttribute("data-oby");S.all=false;S.band="";S.grp=-1;render()}
  else if(b.id==="oaAll"){S.all=!S.all;render()}
  else if(b.hasAttribute("data-oat")){if(!obsLead())return;S.tid=b.getAttribute("data-oat");S.band="";S.grp=-1;render();top_()}
  else if(b.hasAttribute("data-oab")){var k=b.getAttribute("data-oab");S.band=S.band===k?"":k;S.grp=-1;filterList()}
  else if(b.hasAttribute("data-oag")){var g=+b.getAttribute("data-oag");S.grp=S.grp===g?-1:g;S.band="";filterList()}
  else if(b.hasAttribute("data-oas")){S.ser=+b.getAttribute("data-oas");render()}
  else if(b.hasAttribute("data-oaclear")){S.band="";S.grp=-1;filterList()}
  else if(b.hasAttribute("data-oaview"))method(b.getAttribute("data-oaview"),false);
  else if(b.hasAttribute("data-oause"))method(b.getAttribute("data-oause"),true);
});
el().addEventListener("pointermove",function(e){
  if(e.pointerType==="touch")return;
  var t=e.target.closest&&e.target.closest("[data-tip]");if(t)showTip(t,e.clientX,e.clientY);else hideTip();
});
el().addEventListener("pointerleave",function(e){if(e.pointerType!=="touch")hideTip()});
el().addEventListener("focusin",function(e){var t=e.target;if(t.matches&&t.matches("[data-tip]:focus-visible"))tipAt(t)});
el().addEventListener("focusout",hideTip);
document.addEventListener("pointerdown",function(e){if(tipOn&&!el().contains(e.target))hideTip()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")hideTip()});
window.addEventListener("scroll",function(){if(tipOn)hideTip()},true);
var rsT=0;window.addEventListener("resize",function(){clearTimeout(rsT);rsT=setTimeout(function(){if(CTX&&el().offsetParent)render()},200)});
root.OBSAN.render=render;
/* ចាកចេញពីគណនី → លុបតម្រង និងមាតិកា (ឧបករណ៍រួមគ្នា) */
root.OBSAN.stop=function(){S=fresh();CTX=null;animKey="";hideTip();var b=el();if(b){b.innerHTML="";b._h=""}};
})(typeof window!=="undefined"?window:this);
