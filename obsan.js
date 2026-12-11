/* ========================================================================
   📈 វិភាគ និងបង្វឹក (p6 · ផ្ទាំងទី៤ ក្នុងសង្កេតថ្នាក់)
   - ទិដ្ឋភាពសាលា (Admin · ប្រធាន · អនុប្រធាន)៖ សូចនាករខ្សោយទូទាំងសាលា · តារាងគ្រូ × ក្រុម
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
/* f = {year, per, grade (0 = ទាំងអស់), tid ("" = ទាំងសាលា)} */
function filterRows(rows,f,gradeOf){
  return rows.filter(function(r){
    return(!f.year||schoolYear(r.d)===f.year)&&inPeriod(r.d,f.per)&&(!f.grade||gradeOf(r.cl)===f.grade)&&(!f.tid||r.t===f.tid);
  });
}
/* 🔒 គ្រូធម្មតាមើលបានតែខ្លួនឯង ទោះបីជ្រើសអ្វីក៏ដោយ · "" = ទិដ្ឋភាពសាលា (Admin/ប្រធាន/អនុប្រធាន) */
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
  var h="<div class='pg anr obr'>"+head(o,"របាយការណ៍វិភាគការសង្កេតថ្នាក់រៀនទូទាំងសាលា")+
    "<p class=anr-sub>"+esc(o.scope)+"</p>"+
    "<p class=anr-score>ការសង្កេត <b>"+kn(A.obs)+"</b> ដង · គ្រូបានសង្កេត <b>"+kn(A.teachers)+"</b> នាក់ · មធ្យមរួម <b>"+sc1(A.avg)+"/៥ ("+pct(A.avg)+")</b>"+(A.pending?" · រង់ចាំពិគ្រោះ "+kn(A.pending):"")+"</p>"+
    "<h3 class=moul>១. លទ្ធផលតាមក្រុម</h3>"+groupTable(A)+SCALE+
    "<h3 class=moul>២. សូចនាករដែលត្រូវពង្រឹង</h3>";
  h+=T.length?table("obr-wk",[34,10,13,43],["សូចនាករ","មធ្យម","គ្រូក្រោម ៣.០","គន្លឹះ និងវិធីណែនាំ"],
    T.map(function(x){return[td(itemText(o.texts,x.k),"l"),td(sc1(x.avg)+"<br><small>"+BN[band(x.avg)]+"</small>"),td(kn(x.below)+"/"+kn(x.teachers)+" នាក់"),td(advice(x.k),"l")]}))
    :"<p>គ្មានសូចនាករណាក្រោម ៤.០ ទេ។</p>";
  if(W.length>T.length)h+="<p class=anr-src>បង្ហាញតែសូចនាករខ្សោយជាងគេ "+kn(T.length)+" ក្នុងចំណោម "+kn(W.length)+"។</p>";
  if(S.length)h+="<h3 class=moul>៣. ចំណុចខ្លាំងរបស់សាលា</h3>"+table("obr-st",[82,18],["សូចនាករ","មធ្យម"],S.map(function(x){return[td(itemText(o.texts,x.k),"l"),td(sc1(x.avg))]}));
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
root.OBSAN={band:band,analyze:analyze,weakList:weakList,strongList:strongList,schoolReportHtml:schoolReportHtml,teacherReportHtml:teacherReportHtml,HELP:HELP,MN:MN};
if(typeof document==="undefined"||!document.getElementById("obsanBody"))return;

/* ===================== ផ្ទាំង ===================== */
var S={year:0,per:"all",g:0,tid:"",all:false},CTX=null;
var PER=[["all","ពេញមួយឆ្នាំ"],["s1","ឆមាសទី១ (តុលា–កុម្ភៈ)"],["s2","ឆមាសទី២ (មីនា–កញ្ញា)"]];
function el(){return document.getElementById("obsanBody")}
function sizes(){return OC.map(function(g){return g.items.length})}
function texts(){var a=[];OC.forEach(function(g){g.items.forEach(function(q){a.push(q)})});return a}
function allRows(){
  var a=[];ob.r.forEach(function(r,i){if(r&&!r.hid)a.push({id:orid(r,i),t:r.t,o:r.o,d:iso(odt(i)),cl:r.cl,sc:r.sc||[],cm:r.cm,g:r.g,status:r.status})});
  return usable(a);
}
function nameOf(id){return tn(id)||id}
function yearLabel(y){return kn(y)+"-"+kn(y+1)}
function scopeText(){
  var p=PER.filter(function(x){return x[0]===S.per})[0][1];
  return"ឆ្នាំសិក្សា "+yearLabel(S.year)+" · "+p+(S.g?" · ថ្នាក់ទី"+kn(S.g):"");
}
function opt(v,t,cur){return"<option value='"+esc(v)+"'"+(String(v)===String(cur)?" selected":"")+">"+esc(t)+"</option>"}
function filtersHtml(rows,lead){
  var cy=parseInt(syStart(),10),ys={};ys[cy]=1;rows.forEach(function(r){ys[schoolYear(r.d)]=1});ys[S.year]=1;
  var h="<div class='bar oa-filter'><label class=oa-f>ឆ្នាំសិក្សា <select id=oaY>"+Object.keys(ys).sort().reverse().map(function(y){return opt(y,yearLabel(+y),S.year)}).join("")+"</select></label>"+
    "<label class=oa-f>រយៈពេល <select id=oaP>"+PER.map(function(p){return opt(p[0],p[1],S.per)}).join("")+"</select></label>"+
    "<label class=oa-f>កម្រិតថ្នាក់ <select id=oaG>"+opt(0,"ទាំងអស់",S.g)+[7,8,9,10,11,12].map(function(g){return opt(g,"ថ្នាក់ទី"+kn(g),S.g)}).join("")+"</select></label>";
  if(lead){
    var seen={};rows.forEach(function(r){seen[r.t]=1});if(S.tid)seen[S.tid]=1;delete seen[who.id];
    h+="<label class=oa-f>មើល <select id=oaT>"+opt("","🏫 ទាំងសាលា",S.tid)+opt(who.id,"📈 ការអភិវឌ្ឍរបស់ខ្ញុំ",S.tid)+
      Object.keys(seen).sort(function(a,b){return nameOf(a).localeCompare(nameOf(b))}).map(function(t){return opt(t,nameOf(t),S.tid)}).join("")+"</select></label>";
  }
  return h+"<button type=button class=primary id=oaPr>"+(CTX&&CTX.tid?"🖨️ របាយការណ៍បង្វឹក (A4)":"🖨️ របាយការណ៍សាលា (A4)")+"</button></div>";
}
function tag(a){var b=band(a);return"<span class='oa-tag "+b+"'>"+BN[b]+"</span>"}
function kpi(cls,t,v,sub){return"<div class='oa-kpi "+cls+"'><span>"+t+"</span><b>"+v+"</b>"+(sub?"<small>"+sub+"</small>":"")+"</div>"}
function bar(a){return"<span class=oa-meter aria-hidden=true><i class="+band(a)+" style='width:"+(a==null?0:a*20).toFixed(1)+"%'></i></span>"}
function groupsHtml(A){
  return"<div class=card><h3>លទ្ធផលតាមក្រុម</h3>"+A.groups.map(function(g){
    return"<div class=oa-grp><span class=oa-gn>"+kn(g.g+1)+". "+GN[g.g]+"</span>"+bar(g.avg)+"<b>"+sc1(g.avg)+"</b>"+tag(g.avg)+"</div>"}).join("")+
    "<p class=note style='margin:8px 0 0'>មធ្យមលើ ៥ · គិតតែសូចនាករដែលបានដាក់ពិន្ទុ · ក្រោម ៣.០ ខ្សោយ · ៣.០–៣.៩ ត្រូវពង្រឹង · ៤.០ ឡើង ល្អ</p></div>";
}
function methodHtml(k){
  var h="<p class=oa-tip>💡 "+esc(HELP[k][0])+"</p>";
  return h+HELP[k][1].map(function(id){
    return"<div class=oa-m><b>"+esc(MN[id])+"</b><span><button type=button data-oaview="+id+">📖 មើលវិធីសាស្ត្រ</button><button type=button data-oause="+id+">🧩 ប្រើក្នុងកិច្ចតែងការ</button></span></div>"}).join("");
}
function weakCard(x,T,extra,notes){
  return"<li class='oa-w "+band(x.avg)+"'><div class=oa-wh><span>"+itemText(T,x.k)+"</span><b>"+sc1(x.avg)+"</b>"+tag(x.avg)+"</div>"+
    "<small class=oa-meta>"+GN[x.g]+" · "+extra+"</small>"+(notes||[]).map(function(y){return"<blockquote>"+esc(y.text)+" <small>"+dmy(y.d)+"</small></blockquote>"}).join("")+methodHtml(x.k)+"</li>";
}
var TOPN=6;
function schoolHtml(rows,A){
  var T=texts(),W=weakList(A),g=weakestGroup(A),list=S.all?W:W.slice(0,TOPN);
  var h="<div class=oa-kpis>"+kpi("","ការសង្កេតមានពិន្ទុ",kn(A.obs),A.pending?"រង់ចាំពិគ្រោះ "+kn(A.pending):"")+kpi("","គ្រូបានសង្កេត",kn(A.teachers)+" នាក់","")+
    kpi(band(A.avg),"មធ្យមរួម",pct(A.avg),sc1(A.avg)+" / ៥")+kpi(g?band(g.avg):"","ក្រុមខ្សោយជាងគេ","<em>"+(g?GN[g.g]:"—")+"</em>",g?sc1(g.avg)+" / ៥":"")+"</div>";
  h+=groupsHtml(A);
  h+="<div class=card><h3>សូចនាករដែលត្រូវពង្រឹង ("+kn(W.length)+")</h3>"+(W.length?"<ol class=oa-list>"+list.map(function(x){return weakCard(x,T,"គ្រូក្រោម ៣.០៖ "+kn(x.below)+"/"+kn(x.teachers)+" នាក់ · ពិន្ទុ "+kn(x.n)+" ដង")}).join("")+"</ol>"+
    (W.length>TOPN?"<button type=button id=oaAll>"+(S.all?"បង្ហាញតិច":"បង្ហាញទាំង "+kn(W.length))+"</button>":""):"<p class=note style='margin:0'>គ្មានសូចនាករណាក្រោម ៤.០ ទេ 🎉</p>")+"</div>";
  h+="<div class=card><h3>តារាងគ្រូ × ក្រុម</h3><p class=note style='margin:0 0 8px'>ចុចឈ្មោះគ្រូ ដើម្បីមើលលម្អិត · មានតែ Admin · ប្រធាន · អនុប្រធាន ឃើញតារាងនេះ</p><div class=oa-tw><table class=oa-tb><thead><tr><th>គ្រូបង្រៀន</th><th>ដង</th><th>រួម</th>"+
    GN.map(function(n){return"<th>"+n+"</th>"}).join("")+"</tr></thead><tbody>"+byTeacher(rows,sizes()).map(function(t){
      return"<tr><th scope=row><button type=button class=oa-name data-oat='"+esc(t.t)+"'>"+esc(nameOf(t.t))+"</button></th><td>"+kn(t.obs)+"</td>"+[t.avg].concat(t.g).map(function(v){return"<td class='oa-c "+band(v)+"'>"+sc1(v)+"</td>"}).join("")+"</tr>"}).join("")+"</tbody></table></div></div>";
  return h;
}
function chartHtml(L){
  var W=360,H=170,X0=34,X1=348,Y0=14,Y1=138,n=L.length;
  function x(i){return n<2?(X0+X1)/2:X0+8+(X1-X0-16)*i/(n-1)}
  function y(a){return Y1-(Y1-Y0)*a/5}
  var s="<svg class=oa-chart viewBox='0 0 "+W+" "+H+"' role=img aria-label='និន្នាការមធ្យមពិន្ទុតាមការសង្កេត'>";
  [0,3,4,5].forEach(function(v){s+="<line x1="+X0+" x2="+X1+" y1="+y(v)+" y2="+y(v)+" class='oa-gl"+(v===3?" weak":v===4?" good":"")+"'/><text x="+(X0-6)+" y="+(y(v)+3.5)+" text-anchor=end>"+kn(v)+"</text>"});
  if(n>1)s+="<polyline class=oa-line points='"+L.map(function(t,i){return x(i).toFixed(1)+","+y(t.avg).toFixed(1)}).join(" ")+"'/>";
  var step=Math.ceil(n/6);
  L.forEach(function(t,i){
    s+="<circle class='oa-dot "+band(t.avg)+"' cx="+x(i).toFixed(1)+" cy="+y(t.avg).toFixed(1)+" r=4.5><title>"+dmy(t.d)+" · "+sc1(t.avg)+"</title></circle>";
    if((n-1-i)%step===0)s+="<text x="+x(i).toFixed(1)+" y="+(Y1+16)+" text-anchor=middle>"+kn(t.d.slice(8,10)+"/"+t.d.slice(5,7))+"</text>";
  });
  return s+"</svg>";
}
function teacherHtml(rows,A,tid){
  var T=texts(),L=trend(rows,sizes()),W=weakList(A,5),St=strongList(A,3),plan=latestPlan(rows);
  var last=L[L.length-1],prev=L[L.length-2],d=prev?last.avg-prev.avg:null;
  var h="<h3 class=oa-who>"+(tid===who.id?"📈 ការអភិវឌ្ឍរបស់ខ្ញុំ":"📈 "+esc(nameOf(tid)))+"</h3><div class=oa-kpis>"+
    kpi("","ត្រូវបានសង្កេត",kn(A.obs)+" ដង",A.pending?"រង់ចាំពិគ្រោះ "+kn(A.pending):"")+kpi(band(A.avg),"មធ្យមរួម",pct(A.avg),sc1(A.avg)+" / ៥")+
    kpi(band(last.avg),"ការសង្កេតចុងក្រោយ",sc1(last.avg),dmy(last.d))+
    kpi(d==null?"":d>=.05?"good":d<=-.05?"weak":"mid","ធៀបនឹងលើកមុន",d==null?"—":(d>=.05?"▲ ":d<=-.05?"▼ ":"= ")+kn(Math.abs(d).toFixed(1)),d==null?"ត្រូវការ ២ ដង":"ពិន្ទុមធ្យម")+"</div>";
  h+="<div class=card><h3>និន្នាការ</h3>"+chartHtml(L)+"<div class=oa-tw><table class=oa-tb><thead><tr><th>កាលបរិច្ឆេទ</th><th>ថ្នាក់</th><th>បានដាក់ពិន្ទុ</th><th>រួម</th>"+GN.map(function(n){return"<th>"+n+"</th>"}).join("")+"</tr></thead><tbody>"+
    L.slice().reverse().map(function(t){return"<tr><th scope=row>"+dmy(t.d)+(t.pending?" <span class=oai-tag>⏳ រង់ចាំពិគ្រោះ</span>":"")+"</th><td>"+esc(t.cl||"—")+"</td><td>"+kn(t.n)+"/"+kn(T.length)+"</td>"+[t.avg].concat(t.g).map(function(v){return"<td class='oa-c "+band(v)+"'>"+sc1(v)+"</td>"}).join("")+"</tr>"}).join("")+"</tbody></table></div></div>";
  h+=groupsHtml(A);
  h+="<div class=card><h3>ចំណុចត្រូវអភិវឌ្ឍ</h3>"+(W.length?"<ol class=oa-list>"+W.map(function(x){return weakCard(x,T,"ពិន្ទុ "+kn(x.n)+" ដង",comments(rows,x.k,3))}).join("")+"</ol>":"<p class=note style='margin:0'>គ្មានសូចនាករណាក្រោម ៤.០ ទេ 🎉</p>")+"</div>";
  h+="<div class=card><h3>ចំណុចខ្លាំង</h3>"+(St.length?"<ul class=oa-str>"+St.map(function(x){return"<li><span>"+itemText(T,x.k)+"</span><b>"+sc1(x.avg)+"</b></li>"}).join("")+"</ul>":"<p class=note style='margin:0'>មិនទាន់មានសូចនាករដល់ ៤.០ ទេ។</p>")+"</div>";
  if(plan)h+="<div class=card><h3>ផែនការកែលម្អចុងក្រោយ <small class=note>"+dmy(plan.d)+"</small></h3><p class=oa-plan>"+esc(plan.text).replace(/\n/g,"<br>")+"</p></div>";
  return h;
}
/* ហៅពី renderO() (រាល់ពេល Cloud Sync) → គូរឡើងវិញតែពេល HTML ប្ដូរ */
function render(){
  var box=el();if(!box||!who)return;
  var lead=obsLead(),rows=allRows(),tid=scopeTid(lead,who.id,S.tid),mine=lead?rows:rows.filter(function(r){return r.t===who.id});
  if(!S.year){var cy=parseInt(syStart(),10),ys=mine.map(function(r){return schoolYear(r.d)});S.year=ys.indexOf(cy)>=0||!ys.length?cy:Math.max.apply(null,ys)}
  var F=filterRows(rows,{year:S.year,per:S.per,grade:S.g,tid:tid},STID.grade),A=analyze(F,sizes());
  CTX={tid:tid,rows:F,A:A};
  var h=obsErrBanner()+filtersHtml(mine,lead);
  if(!F.length)h+="<div class=card><p class=note style='margin:0'>"+(!rows.length&&!(sy.first&&sy.first.obs)&&!(sy.err&&sy.err.obs)?"⏳ កំពុងផ្ទុកទិន្នន័យសង្កេត…":tid?"មិនទាន់មានការសង្កេតដែលមានពិន្ទុសម្រាប់តម្រងនេះទេ។":"មិនទាន់មានការសង្កេតដែលមានពិន្ទុក្នុងតម្រងនេះទេ។")+"</p></div>";
  else h+=tid?teacherHtml(F,A,tid):schoolHtml(F,A);
  if(box._h===h&&box.firstChild)return;
  box._h=h;box.innerHTML=h;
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
    o.foot.name=who.name;o.foot.sig=window.SCHX?SCHX.getSig(who.id):"";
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
el().addEventListener("change",function(e){
  var id=e.target.id,v=e.target.value;
  if(id==="oaY")S.year=+v;else if(id==="oaP")S.per=v;else if(id==="oaG")S.g=+v;else if(id==="oaT")S.tid=v;else return;
  S.all=false;render();var f=document.getElementById(id);if(f)f.focus({preventScroll:true});
});
el().addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;
  if(b.id==="oaPr")print();
  else if(b.id==="oaAll"){S.all=!S.all;render()}
  else if(b.hasAttribute("data-oat")){if(!obsLead())return;S.tid=b.getAttribute("data-oat");render();top_()}
  else if(b.hasAttribute("data-oaview"))method(b.getAttribute("data-oaview"),false);
  else if(b.hasAttribute("data-oause"))method(b.getAttribute("data-oause"),true);
});
root.OBSAN.render=render;
/* ចាកចេញពីគណនី → លុបតម្រង និងមាតិកា (ឧបករណ៍រួមគ្នា) */
root.OBSAN.stop=function(){S={year:0,per:"all",g:0,tid:"",all:false};CTX=null;var b=el();if(b){b.innerHTML="";b._h=""}};
})(typeof window!=="undefined"?window:this);
