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
var CSS=
".rmc{--cn:#1E3A8A;--cg:#B7791F;position:relative;box-sizing:border-box;width:277mm;height:190mm;margin:2mm auto;overflow:hidden;background:#fff;color:#0F172A;text-align:center;font-family:"+FB+";font-size:4.4mm;line-height:1.6;letter-spacing:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}"+
".rmc *{box-sizing:border-box;margin:0;padding:0}"+
".rmc .rm-f1{position:absolute;top:0;right:0;bottom:0;left:0;border:1.3mm solid var(--cn)}"+
".rmc .rm-f2{position:absolute;top:3mm;right:3mm;bottom:3mm;left:3mm;border:.35mm solid var(--cg)}"+
".rmc .rm-dm{position:absolute;width:3.6mm;height:3.6mm;background:var(--cg);transform:rotate(45deg)}"+
".rmc .rm-dm.rm-a{top:1.2mm;left:1.2mm}.rmc .rm-dm.rm-b{top:1.2mm;right:1.2mm}.rmc .rm-dm.rm-c{bottom:1.2mm;left:1.2mm}.rmc .rm-dm.rm-d{bottom:1.2mm;right:1.2mm}"+
".rmc .rm-dc{position:absolute;top:4mm;width:30mm;height:182mm}.rmc .rm-dc svg{display:block;width:100%;height:100%}.rmc .rm-dc.rm-l{left:4mm}.rmc .rm-dc.rm-r{right:4mm}"+
".rmc .rm-in{position:absolute;top:5mm;bottom:5mm;left:30mm;right:30mm;display:flex;flex-direction:column;align-items:center}"+
".rmc .rm-mo{font-family:"+FM+";font-weight:400;color:var(--cn)}"+
".rmc .rm-en{display:block;font-family:Georgia,'Times New Roman',serif;font-size:3mm;line-height:1.35;color:#64748b}"+
".rmc .rm-lg{width:19mm;height:16mm;display:block;flex:none}"+
".rmc .rm-ti{font-size:10mm;line-height:1.5;margin-bottom:1mm}"+
".rmc .rm-ti+.rm-en{font-size:4.2mm;letter-spacing:.6mm;text-transform:uppercase;color:var(--cg)}"+
".rmc .rm-tag{display:inline-block;font-size:3.6mm;font-weight:700;color:var(--cn);border:.35mm solid var(--cn);border-radius:4mm;padding:0 4mm;margin-top:1mm}"+
".rmc .rm-sc{font-size:3.6mm;color:#475569;margin-top:.6mm}"+
".rmc .rm-to{margin-top:2.5mm;font-size:4.2mm;color:#334155}"+
".rmc .rm-nm{font-family:"+FM+";font-weight:400;color:var(--cn);line-height:1.6;max-width:100%;overflow-wrap:anywhere;padding:0 6mm;margin-top:1mm;border-bottom:.45mm solid var(--cg)}"+
".rmc .rm-nm.rm-s1{font-size:9.6mm}.rmc .rm-nm.rm-s2{font-size:8mm}.rmc .rm-nm.rm-s3{font-size:6.6mm}.rmc .rm-nm.rm-s4{font-size:5.4mm}"+
".rmc .rm-dots{display:inline-block;min-width:110mm}"+
".rmc .rm-cl{margin-top:1mm;font-size:4.2mm;color:#334155}"+
".rmc .rm-tx{max-width:212mm;margin-top:2.5mm;line-height:1.75;color:#1e293b}.rmc .rm-tx b{color:var(--cn)}.rmc .rm-nw{white-space:nowrap}"+
".rmc .rm-tier{display:inline-block;margin-top:2.5mm;padding:.6mm 10mm;border:.5mm solid var(--cg);border-radius:2mm;background:#fffbeb;line-height:1.5}"+
".rmc .rm-tier b{display:block;font-family:"+FM+";font-weight:400;font-size:4.8mm;color:#92400e}"+
".rmc .rm-tier .rm-en{font-size:3.6mm;font-weight:700;color:#92400e}"+
".rmc .rm-rg{width:100%;margin-top:2.5mm}.rmc .rm-rgt{font-size:3.2mm;color:#475569}.rmc .rm-rgt .rm-en{display:inline;margin-left:2mm}"+
".rmc .rm-rgs{display:flex;gap:2mm;justify-content:center;margin-top:.6mm}"+
".rmc .rm-lv{width:30mm;border:.3mm solid #cbd5e1;border-radius:1.5mm;padding:.6mm 1.5mm 1.2mm;font-size:3.1mm;line-height:1.45}.rmc .rm-lv b{display:block;font-size:4mm;color:var(--cn)}.rmc .rm-lv .rm-en{font-size:2.6mm}"+
".rmc .rm-br{display:block;height:1.4mm;border-radius:1mm;background:#e2e8f0;overflow:hidden;margin-top:.6mm}.rmc .rm-br i{display:block;height:100%;background:var(--cn)}"+
".rmc .rm-ft{margin-top:auto;width:calc(100% + 24mm);display:grid;grid-template-columns:1fr 1fr 1fr;gap:10mm;align-items:start}"+
".rmc .rm-fv{height:12mm;display:flex;align-items:flex-end;justify-content:center;font-size:3.7mm;padding-bottom:.6mm;white-space:nowrap}"+
".rmc .rm-fv img{max-height:11.5mm;max-width:46mm}.rmc .rm-fv b{color:var(--cn);letter-spacing:.2mm}"+
".rmc .rm-fl{border-top:.45mm solid var(--cn);padding-top:.8mm;font-size:3.2mm;line-height:1.5;color:#475569}"+
".rmc .rm-fl .rm-mo{display:block;white-space:nowrap;font-size:3.4mm}"+
".rmc .rm-note{font-size:2.8mm;color:#64748b;margin-top:1mm;line-height:1.5}.rmc .rm-note .rm-en{display:inline;font-size:2.6mm}"+
".rmc.perf{--cn:#7c4a03;--cg:#b8860b;background:#fffbeb}.rmc.perf .rm-tier{background:#fef3c7}"+
"@media print{.rmc{break-inside:avoid;page-break-inside:avoid}.rmc~.rmc{break-before:page;page-break-before:always}}"+
/* ក្រដាសបញ្ឈរ (កម្មវិធីរុករកមិនគោរព size) → បង្រួមឱ្យនៅ ១ ទំព័រ */
"@media print and (orientation:portrait){.rmc{zoom:.64}}";
function css(){if(document.getElementById("certCss"))return;var s=document.createElement("style");s.id="certCss";s.textContent=CSS;document.head.appendChild(s)}

/* ឡូហ្គោ Rean Math Prime (RM + π) · SVG ស្ថិតនៅក្នុងកូដ (មិនទាញឯកសារ · គ្មានផ្ទៃ/ចលនា/ស្រមោល) ·
   ពណ៌ដូច logo-prime.svg ប៉ុន្តែ stroke សជាប់ផ្ទៃខៀវ → ប្ដូរជា Navy ដើម្បីឱ្យមើលឃើញលើផ្ទៃស */
var LOGO="<svg class=rm-lg width='72' height='60' viewBox='212 66 256 214' xmlns='http://www.w3.org/2000/svg' aria-hidden='true'><g transform='translate(18,-1)' fill='none' stroke-linecap='round' stroke-linejoin='round'>"+
  "<path d='M252 170 C282 225 300 262 345 262 H434' stroke='#D97706' stroke-width='12'/>"+
  "<g stroke='#1E3A8A' stroke-width='12'><path d='M205 262 V80 H262 A45 45 0 0 1 262 170 H205'/><path d='M350 170 V80 L395 140 L440 80 V262'/></g>"+
  "<g stroke='#D97706' stroke-width='9'><path d='M356 198 Q388 190 422 198'/><path d='M375 198 Q373 225 366 244'/><path d='M406 198 V228 Q406 246 424 244'/></g></g></svg>";
/* តុបតែងគណិតវិទ្យាស្រាល (opacity ទាប · គែមឆ្វេង/ស្ដាំ) · ទំហំ 34 × 189 (ឯកតា --u) */
var DEC="<div class='rm-dc %S'><svg width='113' height='688' viewBox='0 0 34 189' xmlns='http://www.w3.org/2000/svg' aria-hidden='true'><g fill='none'>"+
  "<g stroke='#1E3A8A' stroke-opacity='.10' stroke-width='.35'><circle cx='0' cy='38' r='12'/><circle cx='0' cy='38' r='20'/><circle cx='0' cy='38' r='28'/></g>"+
  "<path d='M2 189 Q17 96 32 189' stroke='#D97706' stroke-opacity='.28' stroke-width='.5'/>"+
  "<path d='M0 118 C6 104 10 104 16 118 S27 132 34 118' stroke='#1E3A8A' stroke-opacity='.14' stroke-width='.5'/>"+
  "<path d='M6 80 L16 64 L26 80 Z' stroke='#D97706' stroke-opacity='.30' stroke-width='.45'/>"+
  "<g fill='#D97706' fill-opacity='.30' stroke='none'>"+(function(){var o="";for(var y=0;y<5;y++)for(var x=0;x<4;x++)o+="<circle cx='"+(6+x*6)+"' cy='"+(146+y*6)+"' r='.55'/>";return o})()+"</g>"+
  "</g></svg></div>";   /* ទីតាំងនៅលើ div៖ html2canvas ចម្លង style របស់ svg ចូលក្នុងរូប → svg ដែល absolute បាត់ក្នុង PDF */

function nameSize(n){var l=String(n||"").length;return l<=20?"s1":l<=32?"s2":l<=48?"s3":"s4"}
/* ថ្នាក់កិត្តិយស៖ គិតពីពិន្ទុពិត (មិនបង្គត់ឡើង) */
var TIERS=[[100,"កិត្តិយសខ្ពស់បំផុត","High Distinction"],[90,"កិត្តិយសខ្ពស់","Distinction"],[80,"កិត្តិយស","Merit"],[0,"ជាប់","Pass"]];
function tier(sc,mx){var p=mx>0?sc*100/mx:0;for(var i=0;i<TIERS.length;i++)if(p>=TIERS[i][0]-1e-9)return{km:TIERS[i][1],en:TIERS[i][2]}}
function pct1(sc,mx){return mx>0?Math.floor(sc*1000/mx+1e-9)/10:0}
function en(t){return"<span class=rm-en lang=en>"+t+"</span>"}
var LV={1:[1,"Level 1"],5:[2,"Level 2"],2:[3,"Level 3"],6:[4,"Level 4"],3:[5,"Level 5"]};
function rigor(L){
  return"<div class=rm-rg><div class=rm-rgt>ពិន្ទុតាមកម្រិត"+en("Rigor profile")+"</div><div class=rm-rgs>"+L.map(function(s){
    var d=LV[s.v],c=num(s.c),n=num(s.n),w=n>0?Math.max(0,Math.min(100,Math.round(c*100/n))):0;
    return"<div class=rm-lv>"+(d?"កម្រិត "+kn(d[0]):"PISA")+en(d?d[1]:"Real-world")+"<b>"+kn(c)+"/"+kn(n)+"</b><span class=rm-br><i style='width:"+w+"%'></i></span></div>"}).join("")+"</div></div>";
}
function foot(v,km,e){return"<div class=rm-fc><div class=rm-fv>"+v+"</div><div class=rm-fl>"+km+en(e)+"</div></div>"}
var ORD={1:"1st",2:"2nd",3:"3rd"};
function html(o){
  o=o||{};
  var exam=Array.isArray(o.levels),sc=num(o.score),mx=num(o.max),p=pct1(sc,mx),perf=mx>0&&sc===mx;
  var rank=+o.rank,isRank=!exam&&o.kind==="rank"&&rank>=1&&rank<=3,tr=tier(sc,mx),nm=String(o.name||"");
  var score="<span class=rm-nw>"+kn(sc)+(exam?"/":" / ")+kn(mx)+"</span> (<span class=rm-nw>"+kn(p)+"%</span>)",body,cl,en2;
  if(exam){
    body="បានប្រឡង <b>«ប្រឡង ៦ កម្រិត»</b> (កម្រិត ១–៥ និង PISA) មេរៀន៖ <b>"+esc(o.lessons)+"</b><br>ដោយឆ្លើយត្រូវ <b>"+score+"</b> សំណួរ"+
      (o.durText?" · រយៈពេល <b class=rm-nw>"+esc(o.durText)+"</b>":"")+(perf?" · <b class=rm-nw>ពិន្ទុពេញ ១០០%</b>":"");
    cl="ថ្នាក់ទី"+kn(num(o.grade))+(o.cls?" · ថ្នាក់ "+esc(o.cls):"");
    en2="Grade "+num(o.grade)+" · Six-level mathematics exam";
  }else{
    /* ⏱️ ពេលធ្វើ (វិនាទី) និងពេលសរុប (នាទី) · មិនមាន/មិនត្រឹមត្រូវ → មិនបង្ហាញ (គ្មាន NaN/undefined) */
    var dsec=+o.dur,lim=+o.limit,took=isFinite(dsec)&&dsec>0&&dsec<=86400?durKh(Math.round(dsec)):"";
    var timeTx=took?" ដោយចំណាយពេល <b class=rm-nw>"+took+"</b>"+(isFinite(lim)&&lim>0&&lim<=1440?" លើ <b class=rm-nw>"+kn(Math.round(lim))+" នាទី</b>សរុប":""):"";
    body="ដែលបានបំពេញតេស្ត <b>«"+esc(o.title)+"»</b> ដោយទទួលបានពិន្ទុ <b>"+score+"</b>"+timeTx+
      (isRank?" ហើយឈរ <b class=rm-nw>ចំណាត់ថ្នាក់ទី "+kn(rank)+(o.tie?" (ស្មើគ្នា)":"")+"</b>"
              :(+o.pass>0?" ដែលស្មើ ឬលើសខ្សែពិន្ទុជាប់ <b class=rm-nw>"+kn(num(o.pass))+"%</b>":" ដែលបានដល់លក្ខខណ្ឌពិន្ទុកំណត់"))+
      "។ សូមអបអរសាទរ និងជូនពរឱ្យបន្តខិតខំរៀនសូត្របន្ថែមទៀត។";
    cl=o.cls?"សិស្សថ្នាក់ "+esc(o.cls):"";en2="";
  }
  var sg=exam?"":src(o.sig||"");
  var third=exam
    ?foot(o.unlisted?"(សិស្សក្រៅបញ្ជី · មិនបានផ្ទៀងផ្ទាត់)":"រាយការណ៍ដោយខ្លួនឯង","ប្រភពលទ្ធផល",o.unlisted?"Unverified · self-reported":"Self-reported")
    :foot(sg?"<img src='"+sg+"' alt=''>":"","<span class=rm-mo>"+esc(cleanName(o.teacher))+"</span>ហត្ថលេខាគ្រូបង្រៀន","Teacher’s signature");
  return"<div class='rmc"+(perf?" perf":"")+"'"+(o.boxId?" id='"+esc(o.boxId)+"'":"")+">"+
    "<div class=rm-f1></div><div class=rm-f2></div><i class='rm-dm rm-a'></i><i class='rm-dm rm-b'></i><i class='rm-dm rm-c'></i><i class='rm-dm rm-d'></i>"+
    DEC.replace("%S","rm-l")+DEC.replace("%S","rm-r").replace("<g fill='none'>","<g fill='none' transform='matrix(-1 0 0 1 34 0)'>")+
    "<div class=rm-in>"+
      LOGO+
      "<div class='rm-mo rm-ti'>វិញ្ញាបនបត្រ</div>"+en("Certificate of Achievement")+
      (exam?"<div class=rm-tag>"+(perf?"ពានរង្វាន់ទទួលស្គាល់ · ពិន្ទុពេញ ១០០%":"ពានរង្វាន់ទទួលស្គាល់ · លើកទឹកចិត្ត")+"</div>":"")+
      "<div class=rm-sc>Rean Math Prime · "+esc(o.school||"វិទ្យាល័យបឹងត្របែក")+"</div>"+
      "<div class=rm-to>សូមប្រគល់ជូន"+en("Presented to")+"</div>"+
      "<div class='rm-nm rm-"+nameSize(nm)+"'"+(o.nameId?" id='"+esc(o.nameId)+"'":"")+">"+(nm?esc(nm):"<span class=rm-dots>&nbsp;</span>")+"</div>"+
      (cl?"<div class=rm-cl>"+cl+(en2?en(en2):"")+"</div>":"")+
      "<div class=rm-tx>"+body+"</div>"+
      "<div class=rm-tier><b>"+tr.km+(isRank?" · ចំណាត់ថ្នាក់ទី "+kn(rank)+(o.tie?" (ស្មើគ្នា)":""):"")+"</b>"+en(tr.en+(isRank?" · "+ORD[rank]+" place"+(o.tie?" (tied)":""):""))+"</div>"+
      (exam?rigor(o.levels):"")+
      "<div class=rm-ft>"+
        foot(esc(o.date||dateKh()),"កាលបរិច្ឆេទ","Date")+
        foot("<b>"+esc(o.id||"")+"</b>","លេខវិញ្ញាបនបត្រ","Certificate ID")+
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
