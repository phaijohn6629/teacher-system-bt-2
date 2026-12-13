/* ========================================================================
   🎓 cert.js — វិញ្ញាបនបត្រទ្វេភាសា (ខ្មែរជាគោល · English ជាអក្សរតូច) · ផ្ទុកតាមតម្រូវការ
   អ្នកប្រើ៖ quiz.js (តេស្តពហុជម្រើស) និង pexam.js (ប្រឡង ៦ កម្រិត)
   - CERT.html(o) → ប្រអប់ .rmc ទំហំ 277 × 190 mm មួយ
       រួម៖ {name,cls,date,id,school}
       តេស្ត៖ {title,score,max,kind:"pass"|"rank",rank,tie,pass,dur,limit,teacher,sig}
       ៦ កម្រិត៖ {levels:[{v,c,n}],lessons,grade,score,max,durText,unlisted,nameId} (មាន levels = ម៉ូដ ៦ កម្រិត)
   - CERT.print(list) → outChoose (script.js) · ១ សិស្ស = ១ សន្លឹក · CERT.pdf(html) → PDF A4 ផ្ដេក (savePdf ប្រគល់មកទីនេះ)
   - CERT.id(t,sid,score,max) → លេខវិញ្ញាបនបត្រ (checksum · មិនអាចផ្ទៀងផ្ទាត់តាម Server)
   ❗ @page មាន «តែមួយ» (CERT.PAGE) ហើយដាក់ក្នុង HTML ពេលបោះពុម្ពប៉ុណ្ណោះ — កុំដាក់ក្នុង CSS អចិន្ត្រៃយ៍ (វានឹងប្ដូរការបោះពុម្ពឯកសារផ្សេង)
   ❗ គ្មាន class .pg (style.css មាន named page/កម្ពស់សម្រាប់ .pg.land)
   ======================================================================== */
(function(){
"use strict";
var KM="០១២៣៤៥៦៧៨៩",MON=["មករា","កុម្ភៈ","មីនា","មេសា","ឧសភា","មិថុនា","កក្កដា","សីហា","កញ្ញា","តុលា","វិច្ឆិកា","ធ្នូ"];
function kn(v){return String(v).replace(/\d/g,function(d){return KM[+d]})}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function src(u){return typeof window.safeSrc==="function"?window.safeSrc(u):""}
function fnv(s,seed){var h=(2166136261^(seed|0))>>>0;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h>>>0}
/* ឈ្មោះ៖ NFC · ដកចន្លោះដើម/ចុង · ចន្លោះច្រើន/ចន្លោះពិសេស → ១ ចន្លោះ (ឧ. «ផៃ  ចន» = «ផៃ ចន») */
function cleanName(n){return String(n==null?"":n).normalize("NFC").replace(/[\s\u00A0]+/g," ").trim()}
/* វិនាទី → «X នាទី Z វិនាទី» (ដកផ្នែកសូន្យ) */
function durKh(d){var m=Math.floor(d/60),s=d%60;return(m?kn(m)+" នាទី":"")+(m&&s?" ":"")+(s?kn(s)+" វិនាទី":"")}
function num(x){x=+x;return isFinite(x)?(Math.round(x*100)/100):0}

/* លេខវិញ្ញាបនបត្រ៖ «CT-» + ៦ តួ (ពី t_sid) + «-» + ៣ តួ checksum (t · sid · ពិន្ទុ · សរុប) */
function certId(t,sid,sc,n){
  var a=fnv(String(t)+"_"+String(sid),0).toString(36).toUpperCase().padStart(7,"0").slice(-6);
  var b=fnv(String(t)+"|"+sid+"|"+num(sc)+"|"+num(n),7).toString(36).toUpperCase().padStart(3,"0").slice(-3);
  return"CT-"+a+"-"+b;
}
function dateKh(d){d=d||new Date();return"ថ្ងៃទី "+kn(d.getDate())+" ខែ "+MON[d.getMonth()]+" ឆ្នាំ"+kn(d.getFullYear())}

var PAGE="@page{size:A4 landscape;margin:8mm}";
var FB="'Khmer OS Battambang','Battambang','Khmer OS Siemreap','Siemreap','Noto Sans Khmer',serif";
var FM="'Khmer OS Muol Light','Moul','Khmer OS Siemreap',serif";
var FE="Georgia,'Times New Roman',serif";
var CSS=
".rmc{--cn:#1b365d;--cg:#c5a059;--cgd:#8a6a24;position:relative;box-sizing:border-box;width:277mm;height:190mm;margin:2mm auto;overflow:hidden;background:#fdfbf7;color:#1c2536;text-align:center;font-family:"+FB+";font-size:4.2mm;line-height:1.6;letter-spacing:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}"+
".rmc *{box-sizing:border-box;margin:0;padding:0}"+
".rmc svg{display:block}"+
".rmc .rm-f1{position:absolute;top:0;right:0;bottom:0;left:0;border:2mm solid var(--cn)}"+
".rmc .rm-f2{position:absolute;top:3.4mm;right:3.4mm;bottom:3.4mm;left:3.4mm;border:.45mm solid var(--cg)}"+
".rmc .rm-f3{position:absolute;top:4.6mm;right:4.6mm;bottom:4.6mm;left:4.6mm;border:.15mm solid var(--cg)}"+
".rmc .rm-co{position:absolute;width:24mm;height:24mm}.rmc .rm-co.rm-a{top:5.6mm;left:5.6mm}.rmc .rm-co.rm-b{top:5.6mm;right:5.6mm}.rmc .rm-co.rm-c{bottom:5.6mm;left:5.6mm}.rmc .rm-co.rm-d{bottom:5.6mm;right:5.6mm}"+
".rmc .rm-wm{position:absolute;top:35mm;left:78.5mm;width:120mm;height:120mm}"+
".rmc .rm-in{position:absolute;top:8mm;bottom:8.5mm;left:20mm;right:20mm;display:flex;flex-direction:column;align-items:center}"+
".rmc .rm-mo{font-family:"+FM+";font-weight:400;color:var(--cn)}"+
".rmc .rm-en{display:block;font-family:"+FE+";font-size:2.8mm;line-height:1.4;color:#6b7280}"+
".rmc .rm-em{width:18mm;height:18mm;flex:none}"+
".rmc .rm-sch{font-size:4.8mm;line-height:1.6;margin-top:.6mm;padding-bottom:.6mm}"+
".rmc .rm-dv{display:flex;align-items:center;justify-content:center;gap:2mm;height:2mm;flex:none}.rmc .rm-dv i{display:block;width:26mm;height:.25mm;background:var(--cg)}.rmc .rm-dv b{display:block;width:1.6mm;height:1.6mm;background:var(--cg);transform:rotate(45deg)}"+
".rmc .rm-prg{font-family:"+FE+";font-size:3.1mm;line-height:1.5;letter-spacing:1.1mm;text-transform:uppercase;color:var(--cgd);margin-top:.4mm}"+
".rmc .rm-ti{font-size:11mm;line-height:1.5;margin-top:1.4mm}"+
".rmc .rm-ti+.rm-en{margin-top:1.4mm;font-size:4mm;line-height:1.3;letter-spacing:1.4mm;text-transform:uppercase;color:var(--cgd)}"+
".rmc .rm-tag{font-size:3.2mm;line-height:1.6;color:var(--cn);margin-top:.8mm}"+
".rmc .rm-to{margin-top:2.2mm;font-size:3.6mm;color:#4b5563}.rmc .rm-to .rm-en{display:inline;margin-left:2.5mm;font-style:italic;font-size:3.2mm}"+
".rmc .rm-nm{font-family:"+FM+";font-weight:400;color:var(--cn);line-height:1.6;min-width:130mm;max-width:100%;overflow-wrap:anywhere;padding:0 8mm .6mm;margin-top:.4mm;border-bottom:.5mm solid var(--cg)}"+
".rmc .rm-nm.rm-s1{font-size:11mm}.rmc .rm-nm.rm-s2{font-size:9mm}.rmc .rm-nm.rm-s3{font-size:7.2mm}.rmc .rm-nm.rm-s4{font-size:5.6mm}"+
".rmc .rm-dots{display:inline-block;min-width:110mm}"+
".rmc .rm-cl{margin-top:1.4mm;font-size:3.9mm;color:#374151}.rmc .rm-cl .rm-en{display:inline;margin-left:2.5mm}"+
".rmc .rm-ct{margin-top:2mm;font-size:4.1mm;line-height:1.6;color:#1c2536}.rmc .rm-ct .rm-en{font-style:italic;font-size:3.1mm}"+
".rmc .rm-gr{display:grid;grid-template-columns:1.55fr 1fr 1.15fr 1fr;width:100%;margin-top:3mm;border:.3mm solid var(--cg);background:rgba(197,160,89,.09);flex:none}"+
".rmc .rm-gr.rm-x{grid-template-columns:1.55fr .95fr 2.2fr .85fr}"+
".rmc .rm-cell{border-left:.25mm solid var(--cg);padding:0 2mm 1.6mm;min-width:0}.rmc .rm-cell:first-child{border-left:0}"+
".rmc .rm-hd{font-size:3mm;line-height:1.5;color:var(--cgd);border-bottom:.15mm solid rgba(197,160,89,.7);padding:.7mm 0 .5mm;margin-bottom:1.2mm;white-space:nowrap}.rmc .rm-hd .rm-en{display:inline;margin-left:1.5mm;font-size:2.5mm;letter-spacing:.3mm;text-transform:uppercase;color:var(--cgd)}"+
".rmc .rm-v{font-size:4.6mm;font-weight:700;line-height:1.55;color:var(--cn);overflow-wrap:anywhere}"+
".rmc .rm-v.rm-t1{font-size:4mm}.rmc .rm-v.rm-t2{font-size:3.3mm;line-height:1.5}"+
".rmc .rm-sub{font-size:2.9mm;line-height:1.5;color:#4b5563;overflow-wrap:anywhere}"+
".rmc .rm-nw{white-space:nowrap}"+
".rmc .rm-rgs{display:flex;gap:1mm;justify-content:center}"+
".rmc .rm-lv{flex:1;min-width:0;border:.2mm solid #d9c9a3;background:#fff;padding:.3mm .4mm .9mm;font-size:2.4mm;line-height:1.45;white-space:nowrap}.rmc .rm-lv b{display:block;font-size:3.6mm;color:var(--cn)}.rmc .rm-lv .rm-en{font-size:2.2mm}"+
".rmc .rm-br{display:block;height:1.1mm;background:#e8e1d0;overflow:hidden;margin:.5mm .6mm 0}.rmc .rm-br i{display:block;height:100%;background:var(--cn)}"+
/* ត្រាកិត្តិយស (ខាងលើស្ដាំ) */
".rmc .rm-seal{position:absolute;top:12mm;right:19mm;width:40mm;height:52mm}"+
".rmc .rm-sl{position:absolute;top:6mm;left:6mm;width:28mm;height:28mm;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.55;color:#fff}"+
".rmc .rm-sl b{display:block;font-family:"+FM+";font-weight:400;font-size:3mm;color:#f6e3ad;white-space:nowrap}.rmc .rm-sl .rm-en{font-size:2.6mm;line-height:1.3;letter-spacing:.2mm;text-transform:uppercase;color:#fff;max-width:24mm}"+
".rmc .rm-ft{margin-top:auto;width:100%;padding:0 4mm;display:grid;grid-template-columns:1fr 1fr 1fr;gap:14mm;align-items:end;flex:none}"+
".rmc .rm-fv{height:12mm;display:flex;align-items:flex-end;justify-content:center;font-size:3.6mm;padding-bottom:.8mm;white-space:nowrap}"+
".rmc .rm-fv img{max-height:11.5mm;max-width:46mm}"+
".rmc .rm-fl{border-top:.25mm solid var(--cn);padding-top:.8mm;font-size:3.1mm;line-height:1.5;color:#4b5563;height:13mm}"+
".rmc .rm-fl .rm-mo{display:block;white-space:nowrap;font-size:3.3mm}.rmc .rm-fl .rm-en{font-size:2.6mm}"+
".rmc .rm-sw{width:38px;height:38px;margin:0 auto}.rmc .rm-idl{font-size:2.7mm;line-height:1.5;color:#6b7280;margin-top:.8mm}.rmc .rm-idl .rm-en{display:inline;margin-left:1.5mm;font-size:2.4mm}"+
".rmc .rm-id{font-family:'SF Mono',Menlo,Consolas,'Courier New',monospace;font-size:3.5mm;font-weight:700;line-height:1.5;color:var(--cn);letter-spacing:.3mm;white-space:nowrap}"+
".rmc .rm-note{font-size:2.5mm;color:#6b7280;margin-top:1.2mm;line-height:1.5;flex:none}.rmc .rm-note .rm-en{display:inline;font-size:2.4mm}"+
/* ៦ កម្រិត៖ មានស្លាកពានរង្វាន់ និងកំណត់ចំណាំបន្ថែម → បង្រួមចន្លោះបញ្ឈរ */
".rmc.six .rm-em{width:15mm;height:15mm}.rmc.six .rm-ti{font-size:9.6mm;margin-top:.6mm}.rmc.six .rm-tag{margin-top:.4mm}.rmc.six .rm-to{margin-top:.8mm}.rmc.six .rm-cl{margin-top:.8mm}.rmc.six .rm-ct{margin-top:1mm}.rmc.six .rm-gr{margin-top:2mm}.rmc.six .rm-note{margin-top:.6mm}"+
".rmc.perf{--cn:#6b4204;--cg:#b8860b;--cgd:#8a5a00;background:#fffaeb}"+
"@media print{.rmc{break-inside:avoid;page-break-inside:avoid}.rmc~.rmc{break-before:page;page-break-before:always}}"+
/* ក្រដាសបញ្ឈរ (កម្មវិធីរុករកមិនគោរព size) → បង្រួមឱ្យនៅ ១ ទំព័រ */
"@media print and (orientation:portrait){.rmc{zoom:.64}}";
function css(){if(document.getElementById("certCss"))return;var s=document.createElement("style");s.id="certCss";s.textContent=CSS;document.head.appendChild(s)}

/* SVG ទាំងអស់ជារូបរាងសុទ្ធ (គ្មាន <text>៖ html2canvas មិនផ្ទុកពុម្ពអក្សរក្នុង svg) · ទីតាំង absolute ដាក់លើ div
   (html2canvas ចម្លង style របស់ svg ចូលក្នុងរូប → svg ដែល absolute បាត់ក្នុង PDF) · គ្មាន id/gradient (ច្រើនសន្លឹកក្នុងទំព័រតែមួយ) */
function svg(w,h,vb,body){return"<svg width='"+w+"' height='"+h+"' viewBox='"+vb+"' xmlns='http://www.w3.org/2000/svg' aria-hidden='true'>"+body+"</svg>"}
/* អក្សរកាត់ RM + π (គូរដោយ path · ពី logo-prime.svg) */
function mono(c1,c2){
  return"<g fill='none' stroke-linecap='round' stroke-linejoin='round'><path d='M252 170 C282 225 300 262 345 262 H434' stroke='"+c2+"' stroke-width='12'/>"+
    "<g stroke='"+c1+"' stroke-width='14'><path d='M205 262 V80 H262 A45 45 0 0 1 262 170 H205'/><path d='M350 170 V80 L395 140 L440 80 V262'/></g>"+
    "<g stroke='"+c2+"' stroke-width='10'><path d='M356 198 Q388 190 422 198'/><path d='M375 198 Q373 225 366 244'/><path d='M406 198 V228 Q406 246 424 244'/></g></g>";
}
/* ត្រារង្វង់ (ក្បាលទំព័រ និងជើងទំព័រ) */
function emblem(px,cls){
  return svg(px,px,"0 0 100 100","<circle cx='50' cy='50' r='48' fill='#1b365d'/><circle cx='50' cy='50' r='48' fill='none' stroke='#c5a059' stroke-width='3'/>"+
    "<circle cx='50' cy='50' r='41' fill='none' stroke='#e3c987' stroke-width='1' stroke-dasharray='1.2 3'/><circle cx='50' cy='50' r='36' fill='#fdfbf7' stroke='#c5a059' stroke-width='2'/>"+
    "<g transform='translate(-7.6 14.6) scale(.18)'>"+mono("#1b365d","#b08a3e")+"</g>").replace("<svg ","<svg class="+cls+" ");
}
var EMBLEM=emblem(68,"rm-em"),SEAL=emblem(38,"rm-se");
/* ក្បាច់ជ្រុង (គូរជ្រុងលើឆ្វេង រួចឆ្លុះ) */
var CORNER=(function(){
  var g="<g fill='none' stroke='#c5a059' stroke-linecap='square'><path d='M1 62 V1 H62' stroke-width='1.8'/><path d='M7 44 V7 H44' stroke-width='.8'/>"+
    "<path d='M1 30 C18 30 30 18 30 1' stroke-width='.8'/><path d='M7 22 C16 22 22 16 22 7' stroke-width='.8'/><path d='M72 1 H84 M1 72 V84' stroke-width='1.2'/></g>"+
    "<g fill='#c5a059'><path d='M13 7 L19 13 L13 19 L7 13 Z'/><circle cx='67' cy='1.6' r='1.6'/><circle cx='1.6' cy='67' r='1.6'/></g>";
  return[["a",""],["b","matrix(-1 0 0 1 90 0)"],["c","matrix(1 0 0 -1 0 90)"],["d","matrix(-1 0 0 -1 90 90)"]].map(function(c){
    return"<div class='rm-co rm-"+c[0]+"'>"+svg(91,91,"0 0 90 90","<g transform='"+(c[1]||"translate(0 0)")+"'>"+g+"</g>")+"</div>"}).join("");
})();
/* ស្នាមទឹក (កណ្ដាល · ស្រាលខ្លាំង) */
var WATER=(function(){
  var o="";for(var i=0;i<12;i++)o+="<ellipse cx='200' cy='200' rx='190' ry='62' transform='rotate("+i*15+" 200 200)'/>";
  return"<div class=rm-wm>"+svg(454,454,"0 0 400 400","<g fill='none' stroke='#c5a059' stroke-opacity='.13' stroke-width='.8'>"+o+"<circle cx='200' cy='200' r='194'/><circle cx='200' cy='200' r='128'/></g>"+
    "<circle cx='200' cy='200' r='100' fill='#fdfbf7' fill-opacity='.6'/><g opacity='.06' transform='translate(17 54) scale(.55)'>"+mono("#1b365d","#1b365d")+"</g>")+"</div>";
})();
/* ត្រាកិត្តិយស (ខ្សែបូ + រង្វង់ធ្មេញ) · អក្សរជា HTML ពីលើ */
var RIBBON=(function(){
  var pts=[],n=72;for(var i=0;i<n;i++){var r=i%2?18.4:20,t=i*2*Math.PI/n;pts.push((20+r*Math.cos(t)).toFixed(2)+","+(20+r*Math.sin(t)).toFixed(2))}
  return svg(151,197,"0 0 40 52","<path d='M10 28 L4 49 L10.5 46 L14.5 51.5 L20 32 Z' fill='#1b365d' stroke='#c5a059' stroke-width='.6'/><path d='M30 28 L36 49 L29.5 46 L25.5 51.5 L20 32 Z' fill='#1b365d' stroke='#c5a059' stroke-width='.6'/>"+
    "<polygon points='"+pts.join(" ")+"' fill='#c5a059'/><circle cx='20' cy='20' r='17.4' fill='#e8d29a'/><circle cx='20' cy='20' r='16' fill='#a8823a'/><circle cx='20' cy='20' r='15.2' fill='#1b365d'/>"+
    "<circle cx='20' cy='20' r='13.9' fill='none' stroke='#e8d29a' stroke-width='.3' stroke-dasharray='.5 .9'/>");
})();

function nameSize(n){var l=String(n||"").length;return l<=20?"s1":l<=32?"s2":l<=48?"s3":"s4"}
/* ថ្នាក់កិត្តិយស៖ គិតពីពិន្ទុពិត (មិនបង្គត់ឡើង) */
var TIERS=[[100,"កិត្តិយសខ្ពស់បំផុត","High Distinction"],[90,"កិត្តិយសខ្ពស់","Distinction"],[80,"កិត្តិយស","Merit"],[0,"ជាប់","Pass"]];
function tier(sc,mx){var p=mx>0?sc*100/mx:0;for(var i=0;i<TIERS.length;i++)if(p>=TIERS[i][0]-1e-9)return{km:TIERS[i][1],en:TIERS[i][2]}}
function pct1(sc,mx){return mx>0?Math.floor(sc*1000/mx+1e-9)/10:0}
function en(t){return"<span class=rm-en lang=en>"+t+"</span>"}
var LV={1:[1,"Level 1"],5:[2,"Level 2"],2:[3,"Level 3"],6:[4,"Level 4"],3:[5,"Level 5"]};
function rigor(L){
  return"<div class=rm-rgs>"+L.map(function(s){
    var d=LV[s.v],c=num(s.c),n=num(s.n),w=n>0?Math.max(0,Math.min(100,Math.round(c*100/n))):0;
    return"<div class=rm-lv>"+(d?"កម្រិត "+kn(d[0]):"PISA")+en(d?d[1]:"Real-world")+"<b>"+kn(c)+"/"+kn(n)+"</b><span class=rm-br><i style='width:"+w+"%'></i></span></div>"}).join("")+"</div>";
}
function cell(km,e,v){return"<div class=rm-cell><div class=rm-hd>"+km+en(e)+"</div>"+v+"</div>"}
function val(v,sub,cls){return"<div class='rm-v"+(cls?" "+cls:"")+"'>"+v+"</div>"+(sub?"<div class=rm-sub>"+sub+"</div>":"")}
function foot(v,km,e){return"<div class=rm-fc><div class=rm-fv>"+v+"</div><div class=rm-fl>"+km+en(e)+"</div></div>"}
var ORD={1:"1st",2:"2nd",3:"3rd"};
function html(o){
  o=o||{};
  var SJC=o.subj&&typeof SUBJECTS!=="undefined"&&o.subj!=="math"?SUBJECTS[o.subj]:null;   /* មុខវិជ្ជាក្រៅគណិត → ម៉ាក = មុខវិជ្ជា (សាលាមានខាងលើរួចហើយ) */
  var exam=Array.isArray(o.levels),sc=num(o.score),mx=num(o.max),p=pct1(sc,mx),perf=mx>0&&sc===mx;
  var rank=+o.rank,isRank=!exam&&o.kind==="rank"&&rank>=1&&rank<=3,tr=tier(sc,mx),nm=String(o.name||""),tie=o.tie?" (ស្មើគ្នា)":"";
  var score=val("<span class=rm-nw>"+kn(sc)+(exam?"/":" / ")+kn(mx)+"</span>","<span class=rm-nw>("+kn(p)+"%)</span>"+(exam&&o.durText?"<br><span class=rm-nw>"+esc(o.durText)+"</span>":""));
  var what,third3,stand,cl,cite;
  if(exam){
    what=val("ប្រឡង ៦ កម្រិត","ថ្នាក់ទី"+kn(num(o.grade))+" · មេរៀន៖ "+esc(o.lessons));
    third3=cell("ពិន្ទុតាមកម្រិត","Levels",rigor(o.levels));
    stand=val(tr.km,tr.en);
    cl="ថ្នាក់ទី"+kn(num(o.grade))+(o.cls?" · ថ្នាក់ "+esc(o.cls):"")+en("Grade "+num(o.grade));
    cite=["បានបំពេញការប្រឡងដោយជោគជ័យ","For successfully completing the assessment"];
  }else{
    /* ⏱️ ពេលធ្វើ (វិនាទី) និងពេលសរុប (នាទី) · មិនមាន/មិនត្រឹមត្រូវ → «—» (គ្មាន NaN/undefined) */
    var dsec=+o.dur,lim=+o.limit,took=isFinite(dsec)&&dsec>0&&dsec<=86400?durKh(Math.round(dsec)):"",tl=String(o.title||"").length;
    what=val("«"+esc(o.title)+"»","",tl>70?"rm-t2":tl>34?"rm-t1":"");
    third3=cell("រយៈពេល","Duration",took?val("<span class=rm-nw>"+took+"</span>",isFinite(lim)&&lim>0&&lim<=1440?"លើ "+kn(Math.round(lim))+" នាទីសរុប":"","rm-t1"):val("—"));
    stand=isRank?val("<span class=rm-nw>ចំណាត់ថ្នាក់ទី "+kn(rank)+"</span>",ORD[rank]+" place"+(o.tie?" (tied)":"")+(tie?"<br>"+tie.trim():""),"rm-t1")
      :val(+o.pass>0?"ជាប់ <span class=rm-nw>≥ "+kn(num(o.pass))+"%</span>":"ជាប់","Passed","rm-t1");
    cl=o.cls?"សិស្សថ្នាក់ "+esc(o.cls):"";
    cite=["បានបំពេញតេស្តដោយជោគជ័យ","For successfully completing the assessment"];
  }
  var sg=exam?"":src(o.sig||"");
  var third=exam
    ?foot(o.unlisted?"(សិស្សក្រៅបញ្ជី · មិនបានផ្ទៀងផ្ទាត់)":"រាយការណ៍ដោយខ្លួនឯង","ប្រភពលទ្ធផល",o.unlisted?"Unverified · self-reported":"Self-reported")
    :foot(sg?"<img src='"+sg+"' alt=''>":"","<span class=rm-mo>"+esc(cleanName(o.teacher))+"</span>ហត្ថលេខាគ្រូបង្រៀន","Teacher’s signature");
  return"<div class='rmc"+(perf?" perf":"")+(exam?" six":"")+"'"+(o.boxId?" id='"+esc(o.boxId)+"'":"")+">"+
    WATER+"<div class=rm-f1></div><div class=rm-f2></div><div class=rm-f3></div>"+CORNER+
    "<div class=rm-seal>"+RIBBON+"<div class=rm-sl><b>"+tr.km+"</b>"+en(tr.en)+"</div></div>"+
    "<div class=rm-in>"+
      EMBLEM+
      "<div class='rm-mo rm-sch'>"+esc(o.school||"វិទ្យាល័យបឹងត្របែក")+"</div>"+
      "<div class=rm-dv><i></i><b></b><i></i></div>"+
      "<div class=rm-prg>"+(SJC?"មុខវិជ្ជា "+esc(SJC[0])+en(esc(SJC[1])):"Rean Math Prime")+"</div>"+
      "<div class='rm-mo rm-ti'>វិញ្ញាបនបត្រ</div>"+en("Certificate of Achievement")+
      (exam?"<div class=rm-tag>"+(perf?"ពានរង្វាន់ទទួលស្គាល់ · ពិន្ទុពេញ ១០០%":"ពានរង្វាន់ទទួលស្គាល់ · លើកទឹកចិត្ត")+"</div>":"")+
      "<div class=rm-to>សូមប្រគល់ជូន"+en("Presented to")+"</div>"+
      "<div class='rm-nm rm-"+nameSize(nm)+"'"+(o.nameId?" id='"+esc(o.nameId)+"'":"")+">"+(nm?esc(nm):"<span class=rm-dots>&nbsp;</span>")+"</div>"+
      (cl?"<div class=rm-cl>"+cl+"</div>":"")+
      "<div class=rm-ct>"+cite[0]+en(cite[1])+"</div>"+
      "<div class='rm-gr"+(exam?" rm-x":"")+"'>"+
        cell("វិញ្ញាសា","Assessment",what)+cell("ពិន្ទុ","Score",score)+third3+cell("លទ្ធផល","Standing",stand)+
      "</div>"+
      "<div class=rm-ft>"+
        foot(esc(o.date||dateKh()),"កាលបរិច្ឆេទ","Date")+
        "<div class=rm-fc><div class=rm-sw>"+SEAL+"</div><div class=rm-idl>លេខវិញ្ញាបនបត្រ"+en("Certificate ID")+"</div><div class=rm-id>"+esc(o.id||"")+"</div></div>"+
        third+
      "</div>"+
      (exam?"<div class=rm-note>ពានរង្វាន់លើកទឹកចិត្តនេះបង្កើតនៅលើឧបករណ៍របស់សិស្ស មិនមែនឯកសារផ្លូវការរបស់សាលាទេ។ "+en("Self-reported result; not an official school document.")+"</div>":"")+
    "</div></div>";
}

/* ===== PDF៖ ១ សន្លឹក = ១ ទំព័រ A4 ផ្ដេក (297 × 210) · គែម 0 · ប្រអប់ 277 × 190 នៅកណ្ដាល · សន្លឹកខ្ពស់ 209mm (ទុក ១ mm) ===== */
var H2P="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
function loadPdf(){
  if(window.html2pdf)return Promise.resolve();
  return new Promise(function(ok,no){var s=document.createElement("script");s.src=window.H2P_URL||H2P;s.onload=ok;s.onerror=function(){s.remove();no(new Error("html2pdf"))};document.head.appendChild(s)});
}
function note(m){if(typeof window.notify==="function")window.notify(m)}
function pdf(h,name){
  css();
  var d=new Date();name=name||"វិញ្ញាបនបត្រ-"+d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)+".pdf";
  note("កំពុងបង្កើត PDF…");
  return loadPdf().then(function(){
    var F=document.fonts;
    return F&&F.load?Promise.all(['10pt "Khmer OS Muol Light"','10pt "Moul"','10pt "Battambang"','bold 10pt "Battambang"'].map(function(f){return F.load(f,"ក្សា").catch(function(){})})).then(function(){return F.ready}):null;
  }).then(function(){
    /* មិនប្រើ KHSEG៖ ប្រអប់ពាក្យធ្វើឱ្យបាត់ដកឃ្លា/បំបែកឈ្មោះសាលា · pdfLineFix រក្សាការចុះបន្ទាត់ដូចអេក្រង់ */
    var t=document.createElement("div");t.innerHTML=h;
    var hold=document.createElement("div");hold.style.cssText="position:fixed;left:-10000px;top:0";
    var S=[].map.call(t.querySelectorAll(".rmc"),function(c){
      var sh=document.createElement("div");sh.style.cssText="width:297mm;height:209mm;padding:9mm 10mm 0;box-sizing:border-box;overflow:hidden;background:#fff";
      c.style.margin="0";sh.appendChild(c);hold.appendChild(sh);return sh});
    if(!S.length)return;
    document.body.appendChild(hold);
    var done=function(){hold.remove()};
    var imgs=[].filter.call(hold.querySelectorAll("img"),function(i){return!i.complete});
    return Promise.all(imgs.map(function(i){return new Promise(function(r){i.onload=i.onerror=r;setTimeout(r,4000)})})).then(function(){
      if(typeof window.pdfLineFix==="function")S.forEach(window.pdfLineFix);
      var opt={margin:0,filename:name,image:{type:"jpeg",quality:0.95},html2canvas:{scale:2,backgroundColor:"#ffffff",useCORS:true,scrollX:0,scrollY:0},jsPDF:{unit:"mm",format:"a4",orientation:"landscape"},pagebreak:{mode:[]}};
      var wk=window.html2pdf().set(opt).from(S[0]).toPdf();
      S.slice(1).forEach(function(sh){wk=wk.get("pdf").then(function(doc){doc.addPage()}).from(sh).toContainer().toCanvas().toPdf()});
      return wk.save();
    }).then(function(){done();note("បានទាញយក PDF៖ "+name)},function(e){done();throw e});
  }).catch(function(e){console.error(e);alert("មិនអាចបង្កើត PDF បានទេ។ សូមប្រើ «🖨️ បោះពុម្ព» ជំនួសវិញ។")});
}

function print(list){
  list=(list||[]).filter(Boolean);if(!list.length)return Promise.resolve(false);
  css();
  var w=window.who||{},X=window.SCHX,sig="";try{sig=X&&X.getSig&&w.id?X.getSig(w.id):""}catch(e){}
  var inf=typeof window.inf==="function"?window.inf():{};
  var tn=cleanName(w.name);   /* ឈ្មោះអ្នកចុះហត្ថលេខា គណនាម្ដង → ដូចគ្នាគ្រប់សន្លឹក */
  var h="<style>"+PAGE+"</style>"+list.map(function(o){return html(Object.assign({school:inf.school,sig:sig},o,{teacher:tn}))}).join("");
  return(X&&X.fontsOk?X.fontsOk():Promise.resolve()).then(function(){
    if(typeof window.outChoose!=="function")throw new Error("outChoose");
    window.outChoose(h);return true;
  });
}
window.CERT={clean:cleanName,html:html,print:print,pdf:pdf,id:certId,dateKh:dateKh,tier:tier,css:CSS,PAGE:PAGE};
css();
})();
