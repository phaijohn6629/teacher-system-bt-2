/* ========================================================================
   📝 ប្រឡងទម្រង់បើក (ផ្ទាំង «តេស្ត») — បង្កើតវិញ្ញាសាស្វ័យប្រវត្តិពីម៉ាស៊ីនលំហាត់ (practice*.js)
   - ផ្នែក I, II, … = មេរៀន + កម្រិត + ចំនួនលំហាត់រង (ក ខ គ …) + ពិន្ទុ · 🔄 បង្កើតឡើងវិញ · ✏️ កែដោយដៃ
   - 🖨️ បោះពុម្ព A4 (ក្បាល/ជើងតាមគំរូសាលា · ថ្ងៃចន្ទគតិ) · វិញ្ញាសា ក/ខ (លេខខុសគ្នា) · 🔑 ចម្លើយ និងដំណោះស្រាយ
   - 📱 អនឡាញ៖ សិស្សមើលប្រធានលើទូរស័ព្ទ (exam.html) ក្នុងនាទីកំណត់ · សរសេរចម្លើយលើក្រដាស · មិនទទួលចម្លើយ
   Firestore៖ exams/{id} = {o, cls, t, u, j:JSON} (គ្រូ) · exm/{id} = {o,t,cls,dur,endMs,open,sch} (សាធារណៈពេលបើក · គ្មានឈ្មោះសិស្ស) · exn/{id} = {o,names} (Rules និងគ្រូ)
              exq/{id}_{លេខកូដ} = {o, t:id, j:JSON វិញ្ញាសា (គ្មានចម្លើយ), names, abB} · exv/{id}_{សិស្ស} = អ្នកកំពុងមើល (🚩)
   ត្រូវផ្ទុកបន្ទាប់ពី quiz.js · expaper.js
   ======================================================================== */
(function(){
"use strict";
var GENS=["pisa12.js?v=4","practice11.js?v=19","practice10.js?v=31","practice9.js?v=10","practice8.js?v=7","practice7.js?v=7"],GENE=["practiceen2.js?v=7","practiceen3.js?v=5"],GEN4=["practiceen4.js?v=9","practiceen5.js?v=7","practiceen6.js?v=5"],genP=null,kxP=null;
var CAMG=[106,107,108,109,110,111,112];   /* 🇬🇧 ថ្នាក់ Cambridge (practiceen*.js) */
var KX="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/",KXM={"\\R":"\\mathbb{R}","\\C":"\\mathbb{C}","\\N":"\\mathbb{N}","\\Z":"\\mathbb{Z}","\\Q":"\\mathbb{Q}"};
var LVN={1:"កម្រិត ១ · មូលដ្ឋានគ្រឹះ",5:"កម្រិត ២ · មូលដ្ឋានបន្ថែម",2:"កម្រិត ៣ · មធ្យម",6:"កម្រិត ៤ · កម្រិតខ្ពស់",3:"កម្រិត ៥ · ពិបាក",4:"🌐 PISA · ជីវិតពិត"},LVO=[1,5,2,6,3,4];   /* គន្លឹះ 1–4 ដូចដើម (វិញ្ញាសាចាស់មិនខូច) · 5,6 = កម្រិត ២,៤ ថ្មី */
var TITLES=["ប្រឡងតេស្តប្រចាំខែ","ប្រឡងប្រចាំខែ","ប្រឡងឆមាសទី១","ប្រឡងឆមាសទី២","ប្រឡងសាកល្បង"];
var X={list:null,E:null,err:"",dirty:false,saveT:0,status:"",vUn:null,views:[],tick:0};
function ld(src){return new Promise(function(ok,no){var s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
/* ⏱ កុំឱ្យជាប់ «កំពុងផ្ទុក…» រហូត៖ កំណត់ពេលអតិបរមា រួចបង្ហាញប៊ូតុង 🔄 ផ្ទុកម្ដងទៀត */
function tmo(p,ms){return Promise.race([p,new Promise(function(_,no){setTimeout(function(){no({code:"timeout"})},ms)})])}
function retryBtn(){return" <button type=button data-ex=reload>🔄 ផ្ទុកម្ដងទៀត</button>"}
/* ⚡ ម៉ាស៊ីនលំហាត់៖ ទាញព្រមគ្នាទាំងអស់ (async=false = ដំណើរការតាមលំដាប់) ជំនួសឱ្យការរង់ចាំម្ដងមួយ */
function ENG(){return["practice.js?v=55","exgen.js?v=20","exgen12.js?v=2"].concat(GENS,["practiceen.js?v=25"],GENE,GEN4)}
function engReady(){return!!(window.PRACT&&PRACT.GR&&PRACT.GR[7]&&PRACT.GR[112]&&PRACT.GR[110]&&PRACT.GR[110].G[31]&&window.EXGEN&&window.CAMPAPERS&&CAMPAPERS[112])}
function gen(){
  if(engReady())return Promise.resolve();
  if(!genP)genP=new Promise(function(ok,no){var L=ENG().filter(function(u){return!(/^exgen\.js/.test(u)&&window.EXGEN)}),left=L.length;
    L.forEach(function(u){var sc=document.createElement("script");sc.src=u;sc.async=false;sc.onload=function(){if(--left===0)ok()};sc.onerror=function(){no(u)};document.head.appendChild(sc)})})
    .catch(function(e){genP=null;throw e});
  return genP;
}
/* 📥 ទាញទុកជាមុនពេលទំនេរ (ទុកក្នុង cache · មិនដំណើរការ) → ពេលបើក «ប្រឡងបើក» លឿន */
setTimeout(function(){var cn=navigator.connection;if(cn&&cn.saveData)return;if(window.matchMedia&&matchMedia("(pointer:coarse)").matches&&!(cn&&cn.type==="wifi"))return;   /* ទូរស័ព្ទ៖ តែ Wi-Fi ប៉ុណ្ណោះ */
  var go=function(){if(engReady()||genP)return;ENG().forEach(function(u){var l=document.createElement("link");l.rel="prefetch";l.as="script";l.href=u;document.head.appendChild(l)})};if(window.requestIdleCallback)requestIdleCallback(go,{timeout:15000});else go()},12000);
function katex(){
  if(window.renderMathInElement)return Promise.resolve();
  if(!kxP){var l=document.createElement("link");l.rel="stylesheet";l.href=KX+"katex.min.css";document.head.appendChild(l);
    kxP=(window.katex?Promise.resolve():ld(KX+"katex.min.js")).then(function(){return ld(KX+"contrib/auto-render.min.js")})}
  return kxP;
}
function math(el){return katex().then(function(){try{renderMathInElement(el,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false},{left:"\\(",right:"\\)",display:false}],throwOnError:false,macros:KXM})}catch(e){}})}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function myCls(){var t=X.E&&X.E.o||who.id;return((rs.c&&rs.c[t])||[]).concat(window.XC?XC.of(t):[])}
function body(){return $("qzBody")}
function lsList(g){var G=window.PRACT&&PRACT.GR[g];return G?G.les:[]}
function lsTitle(g,ls){var t="";lsList(g).forEach(function(c){c[1].forEach(function(x){if(+x[0]===+ls)t=x[1]})});return t}
function tplOpts(g,s){var T=window.EXGEN&&EXGEN.list(g+"|"+s.ls);if(!T||!T.length)return"";
  return"<optgroup label='🇰🇭 គំរូប្រឡង (ទម្រង់កម្ពុជា)'>"+T.map(function(x){var v="t:"+x.id;return"<option value='"+v+"'"+(v===String(s.lv)?" selected":"")+">"+esc(x.t)+"</option>"}).join("")+"</optgroup>"}
/* 🎯 ចំណុចរង (ជម្រើសបន្ថែម · តារាងក្នុង ptmap.js · key ដូច CURTREE «2» «2.ក»)
   s.sub = បញ្ជី key ដែលបានធីក (ទទេ = ទាំងមេរៀន ដូចដើម) · s.pt = លេខចាស់ → PTMAP.legacy · ❗ s.pts = ពិន្ទុ មិនពាក់ព័ន្ធ
   លំហាត់ដែលត្រងបានមាន sp (ចំណុច) · lv (កម្រិតពិត) · fb (យកពីទាំងមេរៀន) · dp (ដដែល) · pub() មិនផ្ញើវាលទាំងនេះទៅសិស្ស */
var KDS={},SUBOPEN={};
/* 🎯 ចំណុចរងក្នុងគំរូប្រឡង (ថ្នាក់ទី១២) ៖ ចំណុចរបស់សំណួររងនីមួយៗ ញែកដោយ «|» តាមលំដាប់
   «!» ខាងមុខ = សំណួររងក្រោយពឹងលើខាងមុខ → រក្សាពីដើមដល់សំណួរដែលត្រូវ · ~ = ចំណាំតាមខ្លឹមសារ (tplRe) */
var TPT={
 "11":{ops:"3.ក 3.ខ|3.ខ|3.ឃ 6",alg:"2 3.ខ|3.ខ|3.ខ|3.គ",xy:"2|3.ក|3.ខ",eq2:"4|4|4",modarg:"6 7|6 7|6 7|6 7",trig:"8|9.ក 9.ខ|10",poly:"!4|4",geo:"5 6|5",root:"!8|11",x1x2:"!4|4",conj:"4|3.ឃ 3.ខ|8 9.ក 9.ខ",cpi:"!8|2 9.ក 9.ខ|9.ក 9.ខ"},
 "22":{lim:"~|4.ក",lim3:"~|~|~",limint:"~|"},
 "23":{piece:"1 2|2|2"},
 "31":{dvpt:"1|1|1",dvcont:"2|2|2",dvcomp:"3|3|3",dvtrig:"4.ក|4.ខ|4.ក",dvexp:"6|6|7|7",dvhigh:"5.ក|5.ខ|5.ខ|5.ក"},
 "32":{fab:"!1|1",infl:"!1|1|1"},
 "41":{sign:"2.ខ|2.ខ|2.ខ",oblique:"!1.ខ|1.ក|1.ក",study:"1.ខ|1.ខ|1.ក",ineq:"2.ខ",optim:"|"},
 "42":{fexp:"!1|2|2|2|2|3",fe2:"!1|2|2|2|2|2",fxe:"!1|2|2|3",fth:"!1|2|2|2|2",f4x:"!1|2|2|2|2|2",fe1:"!1|2|2|2|2|2",fexm:"!1|2|2|2|2"},
 "43":{fln:"!1|1|1|1|1|2",fln2:"!1|1|1|2",f1x:"!1|1|1|1|1",fln3:"!1|1|1|1|2"},
 "51":{int4:"~|~|~|~",int3:"~|~|~",pfrac:"!2.ឆ|2.ឆ 3.ក",pfrac3:"!2.ឆ|2.ឆ 3.ក"},
 "61":{ode1:"!1|2.ក|2.ខ|2.ខ",ode1p:"!2.ខ|2.ខ|2.ខ"},
 "62":{ode2:"!1.ក|1.ក",full:"1.ក|1.ក|1.ខ",rep:"!1.ក|1.ក",ode2e:"!1.ខ|1.ក|1.ខ|1.ខ"},
 "71":{draw:"3.ខ|3.ខ|2",col3:"3.ខ|3.ខ|3.ខ|3.ខ",num:"3.ខ|3.ខ|3.ខ",seq:"3.ខ|3.ខ|3.ខ",team:"3.ខ|3.ខ|3.ខ",perm:"3.ក|3.ក|3.ក|3.ក",repl:"2|2 4|2"},
 "81":{par:"!~|~",par2:"!~|~|~",par3:"!~|~|~"},
 "82":{ell:"!2|2",ellf:"!2|2|2"},
 "83":{hyp:"!2|2|2",hyp2:"!2|2|2"},
 "101":{vec3:"2 2.ក||2"},
 "102":{pl3m:"!||1.ខ|3.ក",parQ:"1.ខ|1.ក",sph:"!2 2.ក|2|2",tetra:"||3.ក",refl:"!1.ក|1.ក|1.ក|3.ក",lnpl:"!1|1|1.ខ"}};
function tplRe(ls,q,all){var t=[];
  if(ls===22){if(/\\infty/.test(q))t.push("2");if(/\\(sin|cos|tan)/.test(q))t.push("5.ក");if(/e\^/.test(q))t.push("5.ខ");if(/\\ln/.test(q))t.push("5.គ");if(/\\sqrt/.test(q))t.push("4.ក")}
  else if(ls===51){if(/\\int_/.test(q))t.push("3.ក");if(/\\(sin|cos|tan)/.test(q))t.push("2.ឃ");if(/e\^/.test(q))t.push("2.គ");if(/\\sqrt|\\ln/.test(q))t.push("2.ង")}
  else if(ls===81){var x=/x\^\{?2/.test(all),y=/y\^\{?2/.test(all);if(x&&!y)t.push("2","2.ក");if(y&&!x)t.push("2","2.ខ")}
  return t}
/* ចំណុច k គ្របចំណាំ t ៖ ដូចគ្នា ឬ t ជាកូនរបស់ k */
function tplHit(t,k){return t===k||t.indexOf(k+".")===0}
/* → {keep:[លេខសំណួររង], got:{ចំណុច:1}} ចំពោះលទ្ធផលគំរូ o */
function tplMatch(ls,id,o,keys){
  var spec=(TPT[ls]||{})[id]||"",dep=spec.charAt(0)==="!",P=(dep?spec.slice(1):spec).split("|"),all=(o.inst||"")+o.it.map(function(x){return x.q}).join(" "),got={},keep=[];
  o.it.forEach(function(x,j){var t=P[j]==="~"?tplRe(ls,x.q+" "+(o.inst||""),all):(P[j]||"").split(" "),hit=false;
    keys.forEach(function(k){if(t.some(function(z){return z&&tplHit(z,k)})){got[k]=1;hit=true}});if(hit)keep.push(j)});
  if(dep&&keep.length){var m=keep[keep.length-1];keep=[];for(var i=0;i<=m;i++)keep.push(i)}
  return{keep:keep,got:got}}
function tplKeys(ls,id,k){var spec=(TPT[ls]||{})[id]||"";
  if(spec.indexOf("~")>=0){for(var i=0;i<40;i++){var o=EXGEN.make("12|"+ls,id);if(o&&tplMatch(ls,id,o,[k]).got[k])return true}}
  return spec.replace(/!/g,"").split(/[| ]/).some(function(z){return z&&z!=="~"&&tplHit(z,k)})}
/* ផ្នែកគំរូដែលធីកចំណុច ៖ សំណួររងដែលត្រូវចំណុច + ចំណុចដែលគំរូគ្មាន បន្ថែមពីលំហាត់ហ្វឹកហាត់ (មួយចំណុចមួយ · អតិបរមា ១០) */
function tplFill(g,s,keys){
  var id=String(s.lv).slice(2),best=null,bm=null,bn=-1;
  for(var i=0;i<60;i++){var o=EXGEN.make(g+"|"+s.ls,id);if(!o)return null;var m=tplMatch(s.ls,id,o,keys),n=Object.keys(m.got).length;if(n>bn){best=o;bm=m;bn=n}if(n===keys.length)break}
  var it=bm.keep.map(function(j){return best.it[j]});
  var left=[],last=null;
  keys.forEach(function(k){if(bm.got[k])return;if(it.length>=10){left.push(k);return}var x=last=mkItem(g,s.ls,3,it,"",{sp:k,set:PTMAP.set(g,s.ls,k),lv:lvFor(g,s.ls,3,k)});x.tx=true;it.push(x)});
  if(last&&left.length)last.more=left;
  return{it:it,inst:bm.keep.length?best.inst:"ដោះស្រាយលំហាត់ខាងក្រោម៖"}}
function subOf(g,s){
  if((isT(s)&&+g!==12)||!window.PTMAP)return[];
  var L=Array.isArray(s.sub)?s.sub:PTMAP.legacy(g,s.ls,s.pt);
  return L.filter(function(k){return!!PTMAP.get(g,s.ls,k)});
}
/* kd ទាំងអស់ដែលកម្រិតមួយបង្កើត (គំរូ ៣០០០ ដង · ចងចាំ) */
function lvKds(g,ls,lv){var K=g+"|"+ls+"|"+lv;if(KDS[K])return KDS[K];var G=PRACT.GR[g]&&PRACT.GR[g].G[ls],f=G&&G[lv],r={};
  if(f)for(var i=0;i<3000;i++){try{var x=f();if(x&&x.kd)r[x.kd]=1}catch(e){}}return KDS[K]=r}
function nForms(g,ls,lv,key){var set=PTMAP.set(g,ls,key),K=lvKds(g,ls,lv);return set?Object.keys(set).filter(function(z){return K[z]}).length:0}
/* កម្រិតដែលប្រើ៖ កម្រិតដែលជ្រើស · គ្មានទម្រង់ → ជិតបំផុតតាមលំដាប់ LVO (មិនខ្ចី PISA) · 0 = គ្មានសោះ */
function lvFor(g,ls,lv,key){if(nForms(g,ls,lv,key))return+lv;var at=LVO.indexOf(+lv);
  return LVO.filter(function(v){return v!==4&&nForms(g,ls,v,key)}).sort(function(a,b){return Math.abs(LVO.indexOf(a)-at)-Math.abs(LVO.indexOf(b)-at)})[0]||0}
/* ចំណុចរបស់លំហាត់ទី i ៖ រក្សាចំណុចចាស់ (sp ឬតាម kd) · គ្មាន → ចែកវេន */
function keyFor(g,ls,keys,x,i){
  if(x){if(x.sp&&keys.indexOf(x.sp)>=0)return x.sp;
    if(x.kd){var hit=keys.filter(function(k){var z=PTMAP.set(g,ls,k);return z&&z[x.kd]})[0];if(hit)return hit}}
  return keys[i%keys.length]}
function filt(g,s,keys,x,i){var k=keyFor(g,s.ls,keys,x,i);return{sp:k,set:PTMAP.set(g,s.ls,k),lv:lvFor(g,s.ls,s.lv,k)}}
/* ធីកចំណុចមេ → ដកកូន · ធីកកូន → ដកចំណុចមេ (កុំឱ្យរាប់ពីរដង) · លំដាប់តាមកម្មវិធីសិក្សា */
function subSet(E,g,i,key,on){
  var s=E.secs[i],keys=subOf(g,s).filter(function(k){return key!==null&&k!==key&&!(on&&(k.indexOf(key+".")===0||key.indexOf(k+".")===0))});
  if(on)keys.push(key);
  var order=PTMAP.list(g,s.ls).map(function(r){return r.k});keys.sort(function(a,b){return order.indexOf(a)-order.indexOf(b)});
  delete s.pt;if(keys.length)s.sub=keys;else delete s.sub;
  fill(s,g);if(E.ab)fill(s,g,"itB");
}
function subLab(k){return window.CURTREE?CURTREE.lab(k):k}
function lvShort(v){return String(LVN[v]||v).split(" · ")[0]}
/* ⚠️ សេចក្ដីជូនដំណឹងដែលគ្រូត្រូវឃើញ (មិនធ្លាក់ទៅស្ងាត់ៗ) */
function subNotes(g,s,ab){
  var keys=subOf(g,s);if(!keys.length)return[];
  if(isT(s)){var ex=(s.it||[]).map(function(x,j){return x.tx?EXP.SUB[j]+" (ចំណុច "+subLab(x.sp)+")":""}).filter(Boolean);
    var out0=ex.length?["គំរូនេះគ្មានសំណួរពីចំណុចខ្លះ → លំហាត់ "+ex.join(" · ")+" យកពីលំហាត់ហ្វឹកហាត់"]:[];
    (s.it||[]).forEach(function(x){if(x.more)out0.push("ផ្នែកមួយដាក់បានត្រឹម ១០ លំហាត់ → មិនទាន់មានពីចំណុច "+x.more.map(subLab).join(" · "))});
    return out0}
  var out=[],bor={},fb={},dp={},seen={},tagged=false;
  [["",s.it],["ខ ",ab?s.itB:null]].forEach(function(p){(p[1]||[]).forEach(function(x,j){
    var nm=p[0]+EXP.SUB[j];if(!x.sp)return;if(!p[0]){tagged=true;seen[x.sp]=1}
    if(x.fb)(fb[x.sp]=fb[x.sp]||[]).push(nm);
    else if(x.lv&&+x.lv!==+s.lv&&!p[0]){var k=x.sp+"|"+x.lv;(bor[k]=bor[k]||[]).push(nm)}
    if(x.dp)(dp[x.sp]=dp[x.sp]||[]).push(nm)})});
  Object.keys(bor).forEach(function(k){var a=k.split("|");out.push("ចំណុច "+subLab(a[0])+" គ្មានលំហាត់ "+lvShort(s.lv)+" → ខ្ចីពី "+lvShort(a[1])+" (លំហាត់ "+bor[k].join(" · ")+")")});
  Object.keys(fb).forEach(function(k){out.push("លំហាត់ "+fb[k].join(" · ")+" ៖ បង្កើតពីចំណុច "+subLab(k)+" មិនបាន → យកពីទាំងមេរៀន")});
  Object.keys(dp).forEach(function(k){out.push("លំហាត់ "+dp[k].join(" · ")+" ដដែលនឹងលំហាត់មួយទៀត (ចំណុច "+subLab(k)+" មានទម្រង់តិច)")});
  var miss=keys.filter(function(k){return!seen[k]});
  if(tagged&&miss.length)out.push("មិនទាន់មានលំហាត់ពីចំណុច "+miss.map(subLab).join(" · ")+" → បង្កើន «លំហាត់រង» (អតិបរមា ៨)");
  return out;
}
function subHtml(g,s,i){
  var tp=isT(s);if((tp&&+g!==12)||!window.PTMAP)return"";
  var rows=PTMAP.list(g,s.ls);if(!rows.length)return"";
  var keys=subOf(g,s),open=SUBOPEN[X.E.id+"|"+i];
  return"<details class=ex-sub data-subsec="+i+(open?" open":"")+"><summary>🎯 ចំណុចរង <small>"+(keys.length?kn(keys.length)+" បានជ្រើស ៖ "+keys.map(subLab).join(" · "):"ទាំងមេរៀន")+"</small></summary><div class=ex-subl>"+
    rows.map(function(r){
      var has=!!PTMAP.get(g,s.ls,r.k),on=keys.indexOf(r.k)>=0,inP=keys.some(function(k){return r.k.indexOf(k+".")===0}),info;
      if(!has)info="មិនទាន់មានលំហាត់";
      else if(tp){info=tplKeys(s.ls,String(s.lv).slice(2),r.k)?"មានក្នុងគំរូ":"បន្ថែមពីលំហាត់ហ្វឹកហាត់";if(inP)info="រួមក្នុងចំណុចមេ · "+info}
      else{var n=nForms(g,s.ls,s.lv,r.k);info=n?kn(n)+" ទម្រង់":"គ្មានក្នុង "+lvShort(s.lv)+" · នឹងខ្ចី "+lvShort(lvFor(g,s.ls,s.lv,r.k));if(inP)info="រួមក្នុងចំណុចមេ · "+info}
      return"<label class='ex-tr d"+Math.min(3,r.d)+(has?"":" off")+"'><input type=checkbox data-sub='"+i+"|"+r.k+"'"+(on?" checked":"")+(has?"":" disabled")+"><span><b>"+subLab(r.k)+".</b> "+esc(r.n)+"<em>"+info+"</em></span></label>"}).join("")+
    (keys.length?"<button type=button data-ex='subx|"+i+"'>✕ ដកទាំងអស់ (ទាំងមេរៀន)</button>":"")+"</div></details>"+
    subNotes(g,s,!!X.E.ab).map(function(t){return"<p class=ex-subn>⚠️ "+esc(t)+"</p>"}).join("");
}
function hasLv4(g,ls){var G=PRACT.GR[g]&&PRACT.GR[g].G[ls];return!!(G&&G[4])}
/* ---------- បង្កើតលំហាត់ ---------- */
/* ---------- កុំឱ្យលំហាត់ដដែលៗ (តាម «ទម្រង់» មិនមែនតែអក្សរ) ----------
   ទម្រង់ = kd របស់គំរូ (practice*.js) · គ្មាន kd → អក្សរក្រៅរូបមន្ត + ពាក្យបញ្ជា LaTeX (លេខមិនគិត)
   ជ្រើសក្នុង ៤០ ដង៖ ① ខ៖ ទម្រង់ដូចលំហាត់ទី j នៃវិញ្ញាសា ក (ពិបាកស្មើគ្នា · លេខខុស) ② ទម្រង់មិនទាន់មានក្នុងផ្នែក ③ ទម្រង់ដែលប្រើតិចជាងគេ (ចងចាំក្នុងឧបករណ៍ exShp)
   ④ អក្សរដូចគ្នាទាំងស្រុង → មិនយក (ប្រវត្តិ Session ៥០ ចុងក្រោយ/មេរៀន + លំហាត់ក្នុងផ្នែក) */
var sessionAvoid = {}, SHP = null;
function shapeOf(x){if(!x)return"";if(x.kd)return"kd:"+x.kd;var q=String(x.q||"");
  var cmd=(q.match(/\\[a-zA-Z]+|\^|_/g)||[]).filter(function(c,i,a){return a.indexOf(c)===i}).sort().join("");
  return q.replace(/\$[^$]*\$/g,"$").replace(/[0-9\u17E0-\u17E9]+/g,"#").replace(/\s+/g," ").slice(0,40)+"|"+cmd}
function shp(){if(!SHP){try{SHP=JSON.parse(localStorage.getItem("exShp")||"{}")||{}}catch(e){SHP={}}}return SHP}
function shpUse(k,sh){var S=shp(),c=S[k]=S[k]||{};c[sh]=(c[sh]||0)+1;
  if(c[sh]>40)Object.keys(c).forEach(function(z){c[z]=Math.floor(c[z]/2)});   /* បន្ថយចាស់ៗ កុំឱ្យលេខធំរហូត */
  try{localStorage.setItem("exShp",JSON.stringify(S))}catch(e){}}
/* extra = លំហាត់ដែលមានក្នុងផ្នែក (object ឬអក្សរ) · want = ទម្រង់ដែលចង់បាន (វិញ្ញាសា ខ) */
function mkItem(g,ls,lv,extra,want,F){
  var use=F&&F.lv?F.lv:lv,G=PRACT.GR[g]&&PRACT.GR[g].G[ls],f=G&&(G[use]||G[3]||G[1]);if(!f)return{q:"(មេរៀននេះមិនមានម៉ាស៊ីនបង្កើតលំហាត់ · សូមសរសេរដោយដៃ)",fig:"",ans:"",sol:""};
  var hk=g+"|"+ls,ck=hk+"|"+use,cnt=shp()[ck]||{},texts={},used={},inSec={};
  (sessionAvoid[hk]||[]).forEach(function(q){texts[q]=1});
  (extra||[]).forEach(function(e){var o=typeof e==="string"?{q:e}:e;if(!o)return;texts[o.q]=1;inSec[o.q]=1;used[shapeOf(o)]=1});
  var x=null,best=null,bs=1e9,again=null;
  for(var k=0,K=(want?120:40)*(F?6:1);k<K||(F&&!best&&!again&&k<3000);k++){   /* ទម្រង់ខ្លះកម្រមានត្រឹម ~១% → រកដល់ ៣០០០ ដងមុននឹងចេញក្រៅចំណុច */try{x=f()}catch(e){x=null}if(!x||(F&&!(x.kd&&F.set[x.kd])))continue;
    if(texts[x.q]){if(F&&(!again||inSec[again.q]))again=x;continue}   /* ចំណុចទម្រង់តិច ៖ ទុកអត្ថបទដដែលក្នុងចំណុច ប្រសើរជាងចេញក្រៅចំណុច */
    var sh=shapeOf(x);if(want&&sh===want){best=x;break}
    var sc=(want?1000:0)+(used[sh]?100:0)+(cnt[sh]||0);if(sc<bs){bs=sc;best=x;if(!sc)break}}
  x=best||again;var fb=false,dp=!best&&!!again&&!!inSec[again.q];
  if(!x){fb=!!F;try{x=f()}catch(e){x=null}}   /* ត្រងចំណុចមិនបាន → ទាំងមេរៀន ហើយប្រាប់គ្រូ (fb) */
  if(!x)return{q:"(បង្កើតមិនបាន · ចុច 🔄 ម្ដងទៀត)",fig:"",ans:"",sol:""};
  var H=sessionAvoid[hk]=sessionAvoid[hk]||[];H.push(x.q);if(H.length>50)H.shift();
  shpUse(ck,shapeOf(x));
  var o={q:x.q,fig:x.fig||"",ans:(x.a||[]).map(function(a){return(a.l?a.l+" ":"")+"$"+a.t+"$"}).join(" · "),sol:x.s||"",al:(x.a||[]).map(function(a){return a.l||""}),at:(x.a||[]).map(function(a){return a.t}),mk:x.mk||0,mks:x.mks||null,ex:!!x.ex,kd:x.kd||""};
  if(F){o.sp=F.sp;o.lv=use;if(fb)o.fb=true;if(dp)o.dp=true}
  return o;
}
function isT(s){return/^t:/.test(String(s.lv))}
function fill(s,g,which){
  var key=which||"it",out=[];
  /* 🇰🇭 គំរូប្រឡង (exgen.js)៖ ទិន្នន័យរួម + សំណួររង · វិញ្ញាសា ខ មានទិន្នន័យផ្ទាល់ខ្លួន (instB) */
  if(isT(s)&&window.EXGEN){var tk=subOf(g,s),o=tk.length?tplFill(g,s,tk):EXGEN.make(g+"|"+s.ls,String(s.lv).slice(2));if(o){s[key]=o.it;if(key==="it")s.inst=o.inst;else s.instB=o.inst;s.n=o.it.length;return}}var ref=key==="itB"&&s.it||null;   /* វិញ្ញាសា ខ៖ លំហាត់ទី i ទម្រង់ដូចវិញ្ញាសា ក */
  var keys=subOf(g,s);
  for(var i=0;i<s.n;i++)out.push(mkItem(g,s.ls,s.lv,out,ref&&ref[i]?shapeOf(ref[i]):"",keys.length?filt(g,s,keys,ref&&ref[i],i):null));s[key]=out;
}
function newSec(g,ls){var T=window.EXGEN&&EXGEN.list(g+"|"+ls),s={ls:ls,lv:T&&T.length?"t:"+T[0].id:2,n:2,pts:4,inst:g>100?"":"ដោះស្រាយលំហាត់ខាងក្រោម៖"};fill(s,g);if(X.E&&X.E.ab)fill(s,g,"itB");return s}
function lxDef(){var v=0;try{v=+localStorage.getItem("exLxDef_"+(window.who&&who.id||""))}catch(e){}return v>=1&&v<=5?v:3}   /* លំនាំដើម ៣ ដង · ចងចាំតាមគ្រូម្នាក់ៗ */
function lxOf(E){var v=+E.lx;return v>=1&&v<=5?v:3}
function newExam(){
  var c=(rs.c&&rs.c[who.id]||[])[0],g=c?XC.gc(c):0,t=teacherOf(who.id)||{},ck="";try{ck=localStorage.getItem("exCk")||""}catch(e){}
  var d=new Date(),E={id:uid(),o:who.id,cls:c?c.n:"",title:TITLES[0],mo:d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2),sub:t.sub||"គណិតវិទ្យា",dur:45,date:today(),place:"រាជធានីភ្នំពេញ",au:t.name||who.name||"",ck:ck,ab:false,lx:lxDef(),secs:[],cr:new Date().toISOString()};
  var L=lsList(g),first=L[0]&&L[0][1][0];if(first)E.secs.push(newSec(g,first[0]));
  return E;
}
function gOf(E){return E.fmt==="cam"?(+E.camg||110):XC.gn(E.cls)}
function camDef(E){var c=XC.gn(E.cls);return 100+(c>=6&&c<=12?c:10)}
function resetSecs(E){var g=gOf(E),L=lsList(g),f0=L[0]&&L[0][1][0];E.secs=f0?[newSec(g,f0[0])]:[];if(E.ab)E.secs.forEach(function(s){fill(s,g,"itB")})}
function P(E){return{camg:E.camg,gt:E.fmt==="cam"&&window.PRACT&&PRACT.GR[gOf(E)]?PRACT.GR[gOf(E)].title:"",calc:E.calc!==false,font:E.font||"os",fmt:E.fmt||"",trk:E.trk||"",stp:!!E.stp,school:inf().school,title:E.title,mo:E.mo,sub:E.sub,cls:E.cls,dur:E.dur,date:E.date,place:E.place,au:E.au,ck:E.ck,secs:E.secs}}
/* 📐 ទម្រង់បើក៖ ពិន្ទុសរុបតាមថ្នាក់ (៧–៩ = ២០ · ១០ = ៣០ · ១១–១២ = ២៥) · បែងស្មើលើចំនួនលំហាត់ (EXP.splitPts) → បូកត្រូវពិន្ទុវិញ្ញាសា */
function opTarget(g){return g>=11?25:g===10?30:20}
function opBox(E,g){var T=+E.opT||opTarget(g),N=+E.opN||(E.secs&&E.secs.length)||5;return"<div style='display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:8px;padding:8px;border:1px dashed var(--bd,#cbd5e1);border-radius:8px'><b style='align-self:center'>📐 ប្រឡងទម្រង់បើក</b>"+
    "<label style='font-size:12px'>ពិន្ទុសរុប <input type=number min=5 max=100 step=0.5 data-ef=opT value="+T+" style='width:70px'></label>"+
    "<label style='font-size:12px'>ចំនួនលំហាត់ <input type=number min=1 max=10 data-ef=opN value="+N+" style='width:60px'></label>"+
    "<label style='font-size:12px'>របៀបបែង <select data-ef=opW style='width:auto'><option value=lv"+(E.opW==="eq"?"":" selected")+">តាមកម្រិត (រ៉ូម៉ាំងចុងទម្ងន់ធំ)</option><option value=eq"+(E.opW==="eq"?" selected":"")+">ស្មើគ្នា</option></select></label>"+
    "<button type=button class=primary data-ex=opn>⚖️ បែងពិន្ទុស្វ័យប្រវត្តិ</button>"+
    "<label style='display:flex;gap:6px;align-items:center;font-size:12px'><input type=checkbox data-ef=stp"+(E.stp?" checked":"")+" style='width:auto;margin:0'> បង្ហាញពិន្ទុតាមជំហានក្នុងអត្រាកំណែ</label>"+
    "<small class=note style='flex-basis:100%;margin:0'>ថ្នាក់ទី៧–៩ = ២០ · ទី១០ = ៣០ · ទី១១–១២ = ២៥ ពិន្ទុ · ពិន្ទុផ្នែកចម្លើយខ្លីនៅដដែល · អាចកែពិន្ទុផ្នែកនីមួយៗដោយដៃបាន</small></div>"}
/* ---------- រក្សាទុក (exams/{id}) ---------- */
/* ⚡ Quota៖ រង់ចាំ ២.៥ វិនាទីក្រោយការកែចុងក្រោយ · មិនសរសេរបើខ្លឹមសារដូចលើកមុនដែលបានរក្សាទុក (X.lastW តាមវិញ្ញាសា) */
function save(now){
  X.dirty=true;X.status="…";clearTimeout(X.saveT);
  X.saveT=setTimeout(function(){
    var E=X.E;if(!E)return;var F=window.FB,o=Object.assign({},E);delete o.id;delete o.u;
    var jj=JSON.stringify(o),last=(X.lastW||(X.lastW={}))[E.id]||{};
    if(jj.length>900000){X.status="⚠️ វិញ្ញាសាធំពេក (>៩០០ KB) មិនអាចរក្សាទុកបាន · សូមកាត់បន្ថយចំនួនសំណួរ ឬរូប";stat();return}   /* Firestore ≤ ១ MB ក្នុងមួយឯកសារ */
    if(last.j===jj){X.dirty=false;X.status="✅ បានរក្សាទុក";stat();return}   /* គ្មានអ្វីប្ដូរ → មិនសរសេរ */
    E.u=new Date().toISOString();cPut(E,E.u);o.u=E.u;
    /* 📦 រក្សាទុកជាពីរឯកសារ៖ exams/{id} = សង្ខេប (បញ្ជីទាញតែនេះ · លឿន) · exams/{id}__c = ខ្លឹមសារពេញ (ទាញពេលបើក) */
    /* សង្ខេបត្រូវសរសេរជាមួយជានិច្ច (u ថ្មី → ឧបករណ៍ផ្សេងដឹងថាត្រូវទាញខ្លឹមសារថ្មី) */
    (function(){var b=F.writeBatch(window.db);b.set(F.doc(window.db,"exams",E.id+"__c"),{o:E.o,k:"c",u:E.u,j:JSON.stringify(o)});b.set(F.doc(window.db,"exams",E.id),sumOf(E));return b.commit()})().then(function(){X.lastW[E.id]={j:jj};X.dirty=false;X.status="✅ បានរក្សាទុក";if(window.ANX&&ANX.stale)ANX.stale();stat()},function(e){console.error("exam save:",e);X.status="⚠️ មិនទាន់រក្សាទុក ("+(e&&e.code==="permission-denied"?"សូម Admin Publish firestore.rules":"អ៊ីនធឺណិត")+")";stat()});
    try{localStorage.setItem("exCk",E.ck||"")}catch(e){}
  },now?0:2500);stat();
}
function stat(){var s=$("exSt");if(s)s.textContent=X.status}
function sumOf(E){return{o:E.o,cls:E.cls,t:EXP.head(E),u:E.u,k:"s",ns:(E.secs||[]).length,pts:EXP.total(E),dur:+E.dur||0,fmt:E.fmt||"",on:E.on&&E.on.open?{open:true,endMs:E.on.endMs||0,code:E.on.code||""}:null}}
/* ផ្ទេរវិញ្ញាសាទម្រង់ចាស់ (ខ្លឹមសារក្នុងឯកសារតែមួយ) → ពីរឯកសារ · ម្ដងគត់ក្នុងឧបករណ៍មួយ */
function migrate(){var F=window.FB,key="exMig2_"+who.id;try{if(localStorage.getItem(key))return Promise.resolve()}catch(e){}
  var q=isAdm()?F.collection(window.db,"exams"):F.query(F.collection(window.db,"exams"),F.where("o","==",who.id));
  var todo=[];return tmo(F.getDocs(q),60000).then(function(sn){sn.forEach(function(d){var v=d.data();if(!v.k&&v.j)todo.push([d.id,v])});
    return todo.reduce(function(pr,x){return pr.then(function(){var E;try{E=JSON.parse(x[1].j)}catch(e){return}E.o=E.o||x[1].o;E.u=x[1].u||E.u;
      return F.setDoc(F.doc(window.db,"exams",x[0]+"__c"),{o:x[1].o,k:"c",u:x[1].u||"",j:x[1].j}).then(function(){var s=sumOf(E);s.o=x[1].o;s.cls=x[1].cls||s.cls;s.t=x[1].t||s.t;s.u=x[1].u||s.u;return F.setDoc(F.doc(window.db,"exams",x[0]),s)})})},Promise.resolve())
  }).then(function(){try{localStorage.setItem(key,"1")}catch(e){}return todo.length},function(e){console.warn("exam migrate:",e);return 0})}
/* ⚡ Stale-While-Revalidate៖ បញ្ជី (សង្ខេប) + ខ្លឹមសារវិញ្ញាសាដែលបើកថ្មីៗ ទុកក្នុងឧបករណ៍ → បង្ហាញភ្លាម រួចធ្វើបច្ចុប្បន្នភាពពី Cloud នៅពីក្រោយ
   ចងចាំខ្ញុំ = localStorage · មិនចងចាំ (ឧបករណ៍រួម) = sessionStorage (លុបពេលបិទ Tab) */
function ST(){try{return window.FBPERSIST?localStorage:sessionStorage}catch(e){return null}}
function sGet(k){try{var s=ST();return s?JSON.parse(s.getItem(k)||"null"):null}catch(e){return null}}
function sPut(k,v){try{var s=ST();if(s){if(window.LSG)LSG.set(s,k,JSON.stringify(v));else s.setItem(k,JSON.stringify(v))}}catch(e){}}
function lKey(){return"exList_"+(who&&who.id||"")+(isAdm()?"_a":"")}
function lPut(){if(X.list)sPut(lKey(),X.list)}
function cPut(E,u){try{if(!E||!E.id)return;var j=JSON.stringify({u:u||"",E:E});if(j.length>300000)return;   /* 🧹 ≤ 300 KB × ៦ វិញ្ញាសា */var s=ST();if(!s)return;
  var ix=(sGet("exCi")||[]).filter(function(x){return x!==E.id});ix.unshift(E.id);ix.slice(6).forEach(function(id){s.removeItem("exC_"+id)});
  if(window.LSG?LSG.set(s,"exC_"+E.id,j):(s.setItem("exC_"+E.id,j),1))s.setItem("exCi",JSON.stringify(ix.slice(0,6)))}catch(e){}}
function cGet(id){var c=sGet("exC_"+id);return c&&c.E?c:null}
function upList(E){if(!X.list)X.list=[];var s=sumOf(E),y={id:E.id,o:s.o,cls:s.cls,t:s.t,u:s.u||E.u,ns:s.ns,pts:s.pts,dur:s.dur,on:s.on},i=X.list.map(function(z){return z.id}).indexOf(E.id);
  if(i>=0)X.list[i]=y;else X.list.unshift(y);X.list.sort(function(a,b){return(b.u||"").localeCompare(a.u||"")});lPut()}
/* ទាញបញ្ជីពី Cloud (មិនរាំងការបង្ហាញ) · ផ្ទេរទម្រង់ចាស់ (migrate) នៅពីក្រោយ ក្រោយបញ្ជីមកដល់ */
function loadList(){
  var F=window.FB;
  if(!F||!window.db)return window.FBREADY?window.FBREADY.then(function(){if(!window.FB)throw{code:"nofb"};return loadList()}):Promise.reject({code:"nofb"});
  var q;try{q=isAdm()?F.query(F.collection(window.db,"exams"),F.where("k","==","s")):F.query(F.collection(window.db,"exams"),F.where("o","==",who.id),F.where("k","==","s"))}catch(e){return Promise.reject(e)}
  return tmo(F.getDocs(q),30000).then(function(sn){var a=[];sn.forEach(function(d){var v=d.data();a.push({id:d.id,o:v.o,cls:v.cls,t:v.t,u:v.u,ns:v.ns,pts:v.pts,dur:v.dur,on:v.on})});
      a.sort(function(x,y){return(y.u||"").localeCompare(x.u||"")});X.list=a;X.err="";X.fresh=true;X.ft=Date.now();lPut();
      migrate().then(function(n){if(n&&!X.E){X.lp=null;refreshList()}});
    },
    function(e){console.warn("exam list:",e);if(!X.list)X.list=[];X.err=e&&e.code==="permission-denied"?"គ្មានសិទ្ធិ · សូម Admin Publish firestore.rules កំណែថ្មី (មាន exams)":e&&e.code==="timeout"?"ទាញបញ្ជីពី Cloud យូរពេក (អ៊ីនធឺណិតយឺត) · បង្ហាញបញ្ជីក្នុងឧបករណ៍":"មិនអាចទាញបញ្ជីពី Cloud បានទេ · បង្ហាញបញ្ជីក្នុងឧបករណ៍"});
}
/* ចាប់ផ្ដើមទាញនៅពីក្រោយ (ម្ដងក្នុងពេលតែមួយ) → មកដល់ → គូរបញ្ជីឡើងវិញ (បើនៅលើផ្ទាំងបញ្ជី) */
function refreshList(){
  if(X.lp)return;
  X.lp=loadList().catch(function(e){console.warn(e);if(!X.list)X.list=[]}).then(function(){X.lp=null;clearTimeout(X.lt);if(QVx()==="exam"&&!X.E)render()});
}
/* ===================== ផ្ទាំង ===================== */
function render(){
  var el=body();if(!el)return;
  if(!X.E&&!X.list){var c=sGet(lKey());if(Array.isArray(c))X.list=c}   /* ⚡ បញ្ជីក្នុងឧបករណ៍ → បង្ហាញភ្លាម */
  if(!X.E&&(!X.fresh||Date.now()-(X.ft||0)>60000))refreshList();   /* ធ្វើបច្ចុប្បន្នភាពពី Cloud នៅពីក្រោយ (ម្ដងក្នុងការចូលផ្ទាំងនីមួយៗ) */
  if(!engReady()&&!genP)gen().catch(function(){});   /* ផ្ទុកនៅពីក្រោយ · បញ្ជីបង្ហាញភ្លាមដោយមិនរង់ចាំ */
  if(X.E&&!engReady()){el.innerHTML="<p class=note>⏳ កំពុងផ្ទុកម៉ាស៊ីនបង្កើតលំហាត់…</p>";tmo(gen(),45000).then(render,function(e){genP=null;el.innerHTML="<p class=cxwarn>⚠️ "+(e&&e.code==="timeout"?"ផ្ទុកម៉ាស៊ីនបង្កើតលំហាត់យូរពេក (អ៊ីនធឺណិតយឺត)":"មិនអាចផ្ទុកម៉ាស៊ីនបង្កើតលំហាត់បានទេ")+" · សូមពិនិត្យអ៊ីនធឺណិត"+retryBtn()+"</p>"});return}
  /* គូរឡើងវិញពីខាងក្រៅ (refreshView ពេល Cloud sync · renderQuiz) ខណៈកំពុងកែវិញ្ញាសាដដែល → កុំគូរឡើងវិញ
     (បើគូរ ៖ select ដែលកំពុងបើកនឹងបិទ មិនអាចជ្រើសបាន · ផ្ទាំងមើលជាមុនលោតចេញលោតចូល) · សកម្មភាពអ្នកប្រើហៅ editor() ផ្ទាល់ */
  if(X.E){if(el.dataset.exid===X.E.id&&el.querySelector("#exPrev"))return;return editor()}
  if(!X.list){   /* លើកដំបូងលើឧបករណ៍នេះ (គ្មាន cache) · ក្រោយ ៣.៥ វិនាទី បង្ហាញទម្រង់ទទេ (ប៊ូតុង «＋ វិញ្ញាសាថ្មី» ប្រើបាន) កុំឱ្យជាប់ ⏳ */
    if(el.dataset.exid!=="wait"){el.dataset.exid="wait";el.innerHTML="<p class=note>⏳ កំពុងផ្ទុកបញ្ជីវិញ្ញាសា…</p>"}
    clearTimeout(X.lt);X.lt=setTimeout(function(){if(!X.list){X.list=[];if(QVx()==="exam"&&!X.E)render()}},3500);return}
  try{renderList(el)}catch(e){console.error("exam list:",e);el.innerHTML="<p class=cxwarn>⚠️ បង្ហាញបញ្ជីវិញ្ញាសាមិនបាន"+retryBtn()+"</p>"}
}
function renderList(el){
  var h=listHtml();if(el.dataset.exid==="list"&&el._exh===h&&el.querySelector("[data-exl]"))return;   /* idempotent៖ refreshView ពេល Cloud sync មិនគូរឡើងវិញ */
  el.dataset.exid="list";el._exh=h;el.innerHTML=h;
}
function listHtml(){
  return"<div class=bar data-exl><b>📝 ប្រឡងទម្រង់បើក</b><span class=note style='margin:0'>បង្កើតវិញ្ញាសាស្វ័យប្រវត្តិ · បោះពុម្ព ឬបើកឱ្យសិស្សមើលលើទូរស័ព្ទ (សរសេរចម្លើយលើក្រដាស)</span><button type=button class=primary data-ex=new>＋ វិញ្ញាសាថ្មី</button></div>"+
    (X.err?"<p class=cxwarn>⚠️ "+esc(X.err)+retryBtn()+"</p>":"")+
    (X.list.length?"<div class=qr-list>"+X.list.map(function(x){var on=x.on&&x.on.open&&x.on.endMs>Date.now();
      return"<div class=qr-card><div><b>"+esc(x.t||"វិញ្ញាសា")+"</b><small>"+esc(x.cls||"")+" · "+(x.ns!=null?kn(x.ns)+" ផ្នែក · "+kn(x.pts||0)+" ពិន្ទុ · "+kn(x.dur||0)+" នាទី":"")+" · "+esc((x.u||"").slice(0,10))+(isAdm()&&x.o!==who.id?" · "+esc((teacherOf(x.o)||{}).name||x.o):"")+"</small></div>"+
        "<span class='qr-st"+(on?" on":"")+"'>"+(on?"🟢 កំពុងប្រឡងអនឡាញ":"📄 ក្រដាស")+"</span><button type=button class=primary data-ex='open|"+x.id+"'>បើក</button><button type=button data-ex='dup|"+x.id+"' title='ចម្លងជាវិញ្ញាសាថ្មី'>📑</button><button type=button class=danger data-ex='del|"+x.id+"'>🗑️</button></div>"}).join("")+"</div>"
      :X.lp?"<p class=note>⏳ កំពុងទាញបញ្ជីពី Cloud… (អាចចុច «＋ វិញ្ញាសាថ្មី» បានភ្លាម)</p>":"<p class=note>មិនទាន់មានវិញ្ញាសាទេ។ ចុច «＋ វិញ្ញាសាថ្មី» ដើម្បីចាប់ផ្ដើម។</p>")+
    (X.lp&&X.list.length?"<p class=note style='margin-top:6px'>🔄 កំពុងធ្វើបច្ចុប្បន្នភាពពី Cloud…</p>":"");
}
function lsOpts(g,sel){return lsList(g).map(function(c){return"<optgroup label='"+esc(c[0])+"'>"+c[1].map(function(x){return"<option value="+x[0]+(+x[0]===+sel?" selected":"")+">"+esc(x[1])+"</option>"}).join("")+"</optgroup>"}).join("")}
function editor(){
  var E=X.E,g=gOf(E),cl=myCls(),ro=!(E.o===who.id||isAdm()),on=E.on&&E.on.open;
  var h="<div class=bar><button type=button data-ex=back>‹ វិញ្ញាសាទាំងអស់</button><b>"+esc(EXP.head(E))+"</b><span id=exSt class=note style='margin:0'>"+esc(X.status)+"</span>"+
    "<span style='flex:1'></span><button type=button data-ex='pr|a'>🖨️ វិញ្ញាសា"+(E.ab?" ក":"")+"</button>"+(E.ab?"<button type=button data-ex='pr|b'>🖨️ វិញ្ញាសា ខ</button>":"")+""+(E.ab?"<button type=button data-ex='pr|ka'>🔑 អត្រាកំណែ ក</button><button type=button data-ex='pr|kb'>🔑 អត្រាកំណែ ខ</button>":"<button type=button data-ex='pr|k'>🔑 ចម្លើយ</button>")+""+
    "<button type=button class=primary data-ex=online>📱 "+(on?"កំពុងប្រឡងអនឡាញ":"បើកប្រឡងអនឡាញ")+"</button></div>";
  if(on)h+=onlineBox();
  h+="<div class=ex-grid><div class=card><h3 style='margin-top:0'>ក្បាល និងជើងវិញ្ញាសា</h3><div class=fg>"+
    "<div><label>ថ្នាក់</label><select data-ef=cls>"+cl.map(function(c){return"<option"+(c.n===E.cls?" selected":"")+" value=\""+esc(c.n)+"\">"+esc(c.n)+XC.tag(c)+"</option>"}).join("")+(cl.some(function(c){return c.n===E.cls})?"":"<option selected>"+esc(E.cls)+"</option>")+"</select></div>"+
    "<div><label>ពុម្ពអក្សរ</label><select data-ef=font>"+Object.keys(EXP.FONTS).map(function(k){return"<option value="+k+((E.font||"os")===k?" selected":"")+">"+esc(EXP.FONTS[k].n)+"</option>"}).join("")+"</select></div>"+
    "<div><label>ទម្រង់ក្បាលវិញ្ញាសា</label><select data-ef=fmt><option value=''>🏫 ប្រឡងសាលា (ឈ្មោះសិស្ស · ហត្ថលេខា)</option><option value=bac"+(E.fmt==="bac"?" selected":"")+">📋 ទម្រង់បាក់ឌុប (មណ្ឌល · បន្ទប់ · តុ)</option><option value=dip"+(E.fmt==="dip"?" selected":"")+">🎓 ទម្រង់ឌីប្លូម ថ្នាក់ទី៩ (មណ្ឌល · បន្ទប់ · តុ)</option><option value=cam"+(E.fmt==="cam"?" selected":"")+">🇬🇧 Cambridge style (English · ក្រដាសសំណួរ + Mark scheme)</option></select></div>"+
    (E.fmt==="cam"?"<div><label>🇬🇧 កម្រិត Cambridge</label><select data-ef=camg>"+CAMG.filter(function(c){return PRACT.GR[c]}).map(function(c){return"<option value="+c+(c===gOf(E)?" selected":"")+">"+esc(PRACT.GR[c].title)+"</option>"}).join("")+"</select></div>"+
      "<div><label style='display:flex;gap:6px;align-items:center'><input type=checkbox data-ef=calc"+(E.calc!==false?" checked":"")+" style='width:auto;margin:0'> Calculator allowed</label><small class=note>បើមិនធីក៖ «Calculators must not be used»</small></div>":"")+
    (E.fmt==="bac"?"<div><label>ផ្នែក</label><input data-ef=trk list=exTrk value='"+esc(E.trk||"")+"'><datalist id=exTrk><option value='ថ្នាក់វិទ្យាសាស្ត្រពិត'><option value='ថ្នាក់វិទ្យាសាស្ត្រសង្គម'><option value='វិទ្យាសាស្ត្រ'></datalist></div>":"")+
    "<div><label>ចំណងជើង</label><input data-ef=title list=exTl value='"+esc(E.title)+"'><datalist id=exTl>"+TITLES.map(function(t){return"<option value='"+t+"'>"}).join("")+"</datalist></div>"+
    (E.fmt==="bac"||E.fmt==="dip"||E.fmt==="cam"?"":"<div><label>ខែ (ទុកទទេ = មិនបង្ហាញ)</label><input type=month data-ef=mo value='"+esc(E.mo||"")+"'></div>")+
    "<div><label>មុខវិជ្ជា</label><input data-ef=sub value='"+esc(E.sub)+"'></div>"+
    "<div><label>រយៈពេល (នាទី)</label><input type=number min=5 max=300 data-ef=dur value="+(+E.dur||45)+"></div>"+
    "<div><label>"+(E.fmt==="bac"||E.fmt==="dip"?"សម័យប្រឡង":"កាលបរិច្ឆេទ")+"</label><input type=date data-ef=date value='"+esc(E.date)+"'></div>"+
    "<div><label>ធ្វើនៅ</label><input data-ef=place value='"+esc(E.place)+"'></div>"+
    "<div><label>អ្នកចេញវិញ្ញាសា</label><input data-ef=au value='"+esc(E.au)+"'></div>"+
    "<div><label>បានឃើញ និងពិនិត្យ</label><input data-ef=ck value='"+esc(E.ck)+"' placeholder='ឈ្មោះនាយក/នាយករង'></div>"+
    "<div><label style='display:flex;gap:6px;align-items:center'><input type=checkbox data-ef=ab"+(E.ab?" checked":"")+" style='width:auto;margin:0'> វិញ្ញាសា ក/ខ (លេខខុសគ្នា)</label><small class=note>សិស្សអង្គុយជិតគ្នាទទួលវិញ្ញាសាខុសគ្នា</small></div>"+
    "<div><label style='display:flex;gap:6px;align-items:center'><input type=checkbox data-ef=guest"+(E.guest?" checked":"")+(ro?" disabled":"")+" style='width:auto;margin:0'> 🌐 អនុញ្ញាតឱ្យសិស្សក្រៅប្រព័ន្ធវាយឈ្មោះខ្លួនឯង (Guest Mode)</label><small class=note>សិស្សភ្ញៀវវាយឈ្មោះពេញ (+ សាលា/លេខទូរស័ព្ទ ជាជម្រើស) ហើយមានស្លាក [ភ្ញៀវ] ក្នុងបញ្ជីអ្នកមើល · ត្រូវការលេខកូដដូចសិស្សធម្មតា · មិនប៉ះពាល់ពិន្ទុប្រចាំខែ</small></div>"+
    "<div><label>🚫 ចំនួនដងអតិបរមាដែលចាកចេញពី Tab បាន</label><select data-ef=lx style='width:auto'>"+[1,2,3,4,5].map(function(n){return"<option value="+n+(lxOf(E)===n?" selected":"")+">"+kn(n)+" ដង</option>"}).join("")+"</select><small class=note>លើសកំណត់ → វិញ្ញាសាត្រូវបិទស្វ័យប្រវត្តិ (គ្រូឃើញក្នុងបញ្ជី 🔒)</small></div>"+
    "</div></div>"+
    "<div class=card><h3 style='margin-top:0;display:flex;gap:8px;align-items:center;flex-wrap:wrap'>ផ្នែកនៃវិញ្ញាសា <small class=note>សរុប "+kn(EXP.total(E))+" ពិន្ទុ</small>"+(E.ab?"<span style='display:inline-flex;gap:4px;align-items:center;margin-left:auto'><small class=note style='margin:0'>✏️ កំពុងកែ ៖</small><button type=button data-ex='pv|a' class='"+(pvOf(E)==="a"?"primary":"")+"'>វិញ្ញាសា ក</button><button type=button data-ex='pv|b' class='"+(pvOf(E)==="b"?"primary":"")+"'>វិញ្ញាសា ខ</button></span>":"")+"</h3>"+
    (g===12&&window.EXGEN&&EXGEN.bac?"<div style='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'><button type=button class=primary data-ex='bac|a' style='flex:1'>📋 វិញ្ញាសាត្រៀមបាក់ឌុប (៧ ផ្នែក · តាមសៀវភៅ)</button><button type=button data-ex='bac|b' style='flex:1'>📋 គំរូសាកល្បង NGS (៨ ផ្នែក)</button></div>":"")+
    (E.fmt==="cam"&&window.CAMPAPERS&&CAMPAPERS[g]?"<div style='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'>"+Object.keys(CAMPAPERS[g]).map(function(k){return"<button type=button class=primary data-ex='cpp|"+k+"' style='flex:1'>📋 "+esc(CAMPAPERS[g][k].label)+"</button>"}).join("")+"</div>":"")+
    (g===9&&window.EXGEN&&EXGEN.dip?"<div style='display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px'><button type=button class=primary data-ex=dip style='flex:1'>🎓 វិញ្ញាសាត្រៀមប្រឡងឌីប្លូម (៧ ផ្នែក · ១០០ ពិន្ទុ · ១២០ នាទី)</button></div>":"")+
    (E.fmt==="cam"||E.fmt==="bac"||E.fmt==="dip"?"":opBox(E,g))+
    E.secs.map(function(s,i){
      return"<div class=ex-sec><div class=ex-sh><b>"+EXP.RN[i]+".</b><select data-es='"+i+"|ls'>"+lsOpts(g,s.ls)+"</select>"+
        "<select data-es='"+i+"|lv'>"+tplOpts(g,s)+"<optgroup label='🧮 លំហាត់ហ្វឹកហាត់'>"+LVO.filter(function(v){var G0=PRACT.GR[g]&&PRACT.GR[g].G[s.ls];return v===4?hasLv4(g,s.ls):!!(G0&&G0[v])}).map(function(v){return"<option value="+v+(String(v)===String(s.lv)?" selected":"")+">"+LVN[v]+"</option>"}).join("")+"</optgroup></select>"+
                (isT(s)?"":"<label>លំហាត់រង <input type=number min=1 max=8 data-es='"+i+"|n' value="+s.n+"></label>")+"<label>ពិន្ទុ <input type=number min=0 max=100 step=0.5 data-es='"+i+"|pts' value="+(+s.pts||0)+"></label>"+
        "<button type=button data-ex='rg|"+i+"' title='បង្កើតលំហាត់ផ្នែកនេះឡើងវិញ'>🔄</button><button type=button data-ex='up|"+i+"'"+(i?"":" disabled")+">↑</button><button type=button data-ex='dn|"+i+"'"+(i<E.secs.length-1?"":" disabled")+">↓</button><button type=button class=danger data-ex='rm|"+i+"'>🗑️</button></div>"+
        subHtml(g,s,i)+
        "<input class=ex-inst data-es='"+i+"|"+(editB(E,s)?"instB":"inst")+"' value='"+esc(editB(E,s)?(s.instB!=null?s.instB:s.inst):s.inst)+"' placeholder='សេចក្ដីណែនាំ (ឧ. គណនា · ដោះស្រាយសមីការ)'>"+
        "<div class=ex-its>"+(editB(E,s)?s.itB:s.it).map(function(x,j){return"<div class=ex-it><b>"+EXP.SUB[j]+".</b><textarea rows=1 data-ei='"+i+"|"+j+(editB(E,s)?"|b":"")+"' spellcheck=false>"+esc(x.q)+"</textarea><button type=button data-ex='ri|"+i+"|"+j+"' title='បង្កើតលំហាត់នេះឡើងវិញ'>🔄</button></div>"}).join("")+"</div></div>"}).join("")+
    "<button type=button data-ex=add style='width:100%'>＋ ផ្នែកថ្មី</button>"+
    "<p class=note>💡 ✏️ កែអត្ថបទលំហាត់ផ្ទាល់បាន (LaTeX ក្នុង $…$) · ពេលកែដោយដៃ ចម្លើយក្នុង «🔑 ចម្លើយ» មិនប្ដូរតាមទេ</p></div></div>"+
    "<div class=card><h3 style='margin-top:0;display:flex;gap:8px;align-items:center;flex-wrap:wrap'>👁️ មើលជាមុន"+(E.ab?"<span style='display:inline-flex;gap:4px;margin-left:auto'><button type=button data-ex='pv|a' class='"+(pvOf(E)==="a"?"primary":"")+"'>វិញ្ញាសា ក</button><button type=button data-ex='pv|b' class='"+(pvOf(E)==="b"?"primary":"")+"'>វិញ្ញាសា ខ</button></span>":"")+"</h3><div id=exPrev class=ex-prev></div></div>";
  var tops={},fk="";if(body().dataset.exid===E.id){[].forEach.call(body().querySelectorAll(".ex-sub"),function(d){tops[d.dataset.subsec]=d.querySelector(".ex-subl").scrollTop});
    var af=document.activeElement;fk=af&&af.dataset&&af.dataset.sub||""}   /* គូរឡើងវិញ ៖ រក្សាការរំកិល និង Focus ក្នុងបញ្ជីចំណុច */
  body().innerHTML=h;body().dataset.exid=E.id;prev();
  [].forEach.call(body().querySelectorAll(".ex-sub"),function(d){var t=tops[d.dataset.subsec];if(t)d.querySelector(".ex-subl").scrollTop=t});
  if(fk){var fe=body().querySelector(".ex-sub input[data-sub='"+fk+"']");if(fe)fe.focus({preventScroll:true})}
  if(on)drawQR($("exQR2"),examLink(E.id),110);
  [].forEach.call(body().querySelectorAll(".ex-it textarea"),function(t){t.style.height=Math.max(36,t.scrollHeight)+"px"});
}
var pvT=0;
/* មើលជាមុន ៖ ខ្លឹមសារដដែល → មិនគូរឡើងវិញ (កុំឱ្យលោតចេញលោតចូល) */
function editB(E,s){return pvOf(E)==="b"&&!!(s&&s.itB&&s.itB.length)}   /* កំពុងកែវិញ្ញាសា ខ (itB) */
function pvOf(E){return E&&E.ab&&X.pv==="b"?"b":"a"}   /* មើលជាមុន ៖ ក ឬ ខ */
/* 📋 សិស្សណាបានវិញ្ញាសាណា (តាមប្លង់តុ) ៖ បង្ហាញក្នុងប្រអប់ប្រឡងអនឡាញ */
function abSummary(E){
  if(!E||!E.ab)return"";var c=myCls().filter(function(x){return x.n===E.cls})[0];if(!c||!c.st||!c.st.length)return"";
  var A=[],B=[];c.st.forEach(function(s,i){(abFor(E,c,s,i)==="ខ"?B:A).push(s.n||("សិស្ស "+(i+1)))});
  var f=function(L){return L.slice(0,60).map(esc).join(" · ")+(L.length>60?" …":"")};
  return"<div class=note style='margin:6px 0;line-height:1.7'>📄 <b>វិញ្ញាសា ក</b> ("+kn(A.length)+" នាក់)៖ "+f(A)+"<br>📄 <b>វិញ្ញាសា ខ</b> ("+kn(B.length)+" នាក់)៖ "+f(B)+"<br><small>តាមប្លង់តុ ៖ សិស្សអង្គុយក្បែរគ្នាទទួលវិញ្ញាសាខុសគ្នា</small></div>"}
function prev(){clearTimeout(pvT);pvT=setTimeout(function(){var p=$("exPrev");if(!p||!X.E)return;var h="<style>"+EXP.css+"</style>"+EXP.html(P(X.E),{v:pvOf(X.E),lbl:X.E.ab?(pvOf(X.E)==="b"?"ខ":"ក"):""});
  if(p.dataset.done==="1"&&p._h===h)return;p._h=h;p.dataset.done="";p.innerHTML=h;math(p).then(function(){EXP.fit&&EXP.fit(p);EXP.shrink&&EXP.shrink(p);p.dataset.done="1"})},250)}
/* ---------- បោះពុម្ព ---------- */
/* ឈ្មោះឯកសារពេលព្រីន (= document.title) · លេខរៀងស្វ័យប្រវត្តិតាមប្រភេទប្រឡង
   វិញ្ញាសាដដែល (ខ្លឹមសារដដែល) → លេខដដែល · អត្រាកំណែប្រើលេខដូចវិញ្ញាសា */
function prName(E,kind){
  var cam=E.fmt==="cam",gt=cam&&window.PRACT&&PRACT.GR[gOf(E)]?PRACT.GR[gOf(E)].tab.replace(/^\S+\s/,""):"";
  var base=cam?gt+" "+(E.title||"Topic Test"):E.fmt==="bac"?"ប្រឡងមធ្យមសិក្សាទុតិយភូមិ":E.fmt==="dip"?"ប្រឡងមធ្យមសិក្សាបឋមភូមិ":EXP.head(E).replace(/^វិញ្ញាសា/,"");
  var s=E.id+JSON.stringify(E.secs||[]),h=5381;for(var i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))|0;var fp=String(h>>>0),m={},n;
  try{m=JSON.parse(localStorage.getItem("exPrn")||"{}")||{}}catch(e){}
  var c=m[base]||(m[base]={n:0,f:{}});n=c.f[fp];if(!n){n=++c.n;c.f[fp]=n;try{localStorage.setItem("exPrn",JSON.stringify(m))}catch(e){}}
  var key=/^k[ab]?$/.test(kind),isB=kind==="b"||kind==="kb";   /* k/ka = អត្រាកំណែ ក · kb = អត្រាកំណែ ខ */
  if(cam)return(key?"Mark scheme - ":"Question paper - ")+base+" - "+n+(E.ab?(isB?" B":" A"):"");
  return(key?"អត្រាកំណែ":"វិញ្ញាសា")+base+"-"+n+(E.ab?(isB?"ខ":"ក"):"");
}
function printIt(kind){
  var E=X.E,tmp=document.createElement("div");tmp.style.cssText="position:fixed;left:-9999px;top:0;width:800px";
  var isK=/^k[ab]?$/.test(kind),isB=kind==="b"||kind==="kb";   /* អត្រាកំណែ ក/ខ ប្រើវិញ្ញាសាតាមកំណែរបស់វា (itB) */
  tmp.innerHTML=EXP.html(P(E),{v:isB?"b":"a",key:isK,lbl:E.ab?(isB?"ខ":"ក"):""});document.body.appendChild(tmp);
  var w=window.open("","_blank");if(!w){tmp.remove();alert("សូមអនុញ្ញាត Pop-up ដើម្បីបោះពុម្ព");return}
  w.document.write("<!doctype html><html lang=km><head><meta charset=utf-8><title>"+esc(prName(E,kind))+"</title><link rel=stylesheet href='https://fonts.googleapis.com/css2?family=Battambang:wght@400;700&family=Siemreap&family=Content:wght@400;700&family=Kantumruy+Pro:wght@400;700&family=Moul&display=swap'><link rel=stylesheet href='"+KX+"katex.min.css'><style>@page{size:A4;margin:14mm 14mm 12mm}body{margin:0}"+EXP.css+"</style></head><body><p style='text-align:center;font-family:sans-serif;color:#666'>កំពុងរៀបចំ…</p></body></html>");
  w.document.close();
  math(tmp).then(function(){
    w.document.body.innerHTML=tmp.innerHTML;tmp.remove();
    var go=function(){try{EXP.fit&&EXP.fit(w.document);EXP.shrink&&EXP.shrink(w.document);if(isK&&EXP.paginate)EXP.paginate(w.document);EXP.shrink&&EXP.shrink(w.document);if(!isK&&EXP.onePage)EXP.onePage(w.document)}catch(e){}try{w.focus();w.print()}catch(e){}};
    if(w.document.fonts&&w.document.fonts.ready)w.document.fonts.ready.then(function(){setTimeout(go,300)});else setTimeout(go,900);
  });
}
/* ---------- 📱 ប្រឡងអនឡាញ ---------- */
function examLink(id){return location.origin+location.pathname.replace(/[^\/]*$/,"")+"exam.html?e="+encodeURIComponent(id)}
function code6(){var a=new Uint32Array(1);(window.crypto||window.msCrypto).getRandomValues(a);return String(100000+a[0]%900000)}
function pub(E){var qf=function(a){return(a||[]).map(function(x){return{q:x.q,fig:x.fig}})};
  return JSON.stringify({font:E.font||"os",fmt:E.fmt||"",trk:E.trk||"",school:inf().school,title:E.title,mo:E.mo,sub:E.sub,cls:E.cls,dur:E.dur,date:E.date,place:E.place,au:E.au,ck:E.ck,ab:!!E.ab,
  secs:E.secs.map(function(s){var o={pts:s.pts,inst:s.inst,it:qf(s.it)};if(E.ab&&s.itB&&s.itB.length){o.itB=qf(s.itB);if(s.instB!=null)o.instB=s.instB}return o})})}
/* វិញ្ញាសា ក/ខ របស់សិស្ស៖ តាមប្លង់តុ (classorg.js · c.seat.abMap · គន្លឹះ = i:id ឬ n:ឈ្មោះ) · គ្មានប្លង់ → ឆ្លាស់តាមលេខរៀង */
var SEATW={d2:8,d1:6};   /* កៅអីក្នុងមួយជួរ = cols × per (ត្រូវគ្នានឹង LAY ក្នុង classorg.js) */
function abFor(E,c,s,i){
  if(!E.ab)return"";
  var k=s.id?"i:"+s.id:"n:"+s.n,S=c.seat||{},m=S.abMap||{};
  if(m[k]==="ក"||m[k]==="ខ")return m[k];
  var j=Array.isArray(S.s)?S.s.indexOf(k):-1,w=SEATW[S.lay]||8;
  if(j>=0)return(Math.floor(j/w)+j%w)%2?"ខ":"ក";
  return i%2?"ខ":"ក";
}
var goingOn=false;
function goOnline(){
  if(goingOn)return;
  var E=X.E,F=window.FB,c=myCls().filter(function(x){return x.n===E.cls})[0];
  if(!c||(!c.st.length&&!E.guest)){alert("ថ្នាក់ «"+E.cls+"» មិនទាន់មានបញ្ជីឈ្មោះសិស្សទេ (ឬបើក 🌐 Guest Mode ដើម្បីឱ្យសិស្សវាយឈ្មោះខ្លួនឯង)");return}
  if(!confirm("បើកប្រឡងអនឡាញ «"+EXP.head(E)+"» ឥឡូវនេះ?\n\n• រយៈពេល "+E.dur+" នាទី (ចាប់ពីពេលនេះ)\n• សិស្សមើលប្រធានលើទូរស័ព្ទ ហើយសរសេរចម្លើយលើក្រដាស\n• អស់ម៉ោង → ប្រធានលាក់ដោយស្វ័យប្រវត្តិ"))return;
  if(STID.dups(c).length){alert("មានអត្តលេខសិស្សជាន់គ្នាក្នុងថ្នាក់ "+c.n+"៖\n"+STID.dupText(c)+"\n\nសូមកែ ID ជាមុន។");return}
  goingOn=true;
  /* names ត្រូវមានតែ {k,n} (Rules ផ្គូផ្គងទាំងស្រុងពេលសិស្សបង្កើត exv) · សិស្សវិញ្ញាសា ខ រក្សាក្នុង abB */
  var abB=[],code=code6(),endMs=Date.now()+(+E.dur||45)*60000,SK=STID.sids(c),names=c.st.map(function(s,i){
    var k=SK[i];if(abFor(E,c,s,i)==="ខ")abB.push(k);return{k:k,n:s.n}});
  Promise.all([F.setDoc(F.doc(window.db,"exm",E.id),{o:E.o,t:EXP.head(E),cls:E.cls,ext:!!c.isExternal,sub:E.sub,dur:+E.dur||45,endMs:endMs,open:true,lx:lxOf(E),guest:!!E.guest,sch:inf().school}),
    F.setDoc(F.doc(window.db,"exq",E.id+"_"+code),{o:E.o,t:E.id,j:pub(E),names:names,abB:abB}),
    F.setDoc(F.doc(window.db,"exn",E.id),{o:E.o,names:names})]).then(function(){
    E.on={open:true,code:code,endMs:endMs};
    try{save(true)}catch(x){console.error("save:",x)}
    try{editor()}catch(x){console.error("editor:",x)}
    try{watch()}catch(x){console.error("watch:",x)}
    goingOn=false;
    showLink();   /* ត្រូវបង្ហាញតំណ/QR ជានិច្ច ទោះជំហានមុនមានកំហុស */
  },function(e){goingOn=false;console.error(e);alert(e&&e.code==="permission-denied"?"គ្មានសិទ្ធិ · សូម Admin Publish firestore.rules កំណែថ្មី (មាន exm · exn · exq · exv)":"មិនអាចបើកបានទេ · សូមពិនិត្យអ៊ីនធឺណិត")});
}
function stopOnline(){
  var E=X.E,F=window.FB;if(!E.on)return;if(!confirm("បិទប្រឡងអនឡាញឥឡូវនេះ? សិស្សនឹងមើលប្រធានលែងឃើញ"))return;
  F.updateDoc(F.doc(window.db,"exm",E.id),{open:false}).then(function(){return F.deleteDoc(F.doc(window.db,"exq",E.id+"_"+E.on.code)).catch(function(){})})
    .then(function(){E.on.open=false;save(true);unwatch();editor();notify("បានបិទប្រឡងអនឡាញ")},function(){alert("មិនអាចបិទបានទេ")});
}
function extend(min){
  var E=X.E,F=window.FB,end=Math.max(E.on.endMs,Date.now())+min*60000;
  F.updateDoc(F.doc(window.db,"exm",E.id),{endMs:end,open:true})   /* open:true ៖ ប្រហែល AUTOCLOSE បានបិទក្រោយអស់ម៉ោងយូរ */.then(function(){E.on.endMs=end;save(true);editor();notify("បានបន្ថែម "+min+" នាទី")},function(){alert("មិនអាចបន្ថែមម៉ោងបានទេ")});
}
function watch(){
  unwatch();var E=X.E,F=window.FB;if(!E||!E.on||!E.on.open)return;
  X.vUn=F.onSnapshot(F.query(F.collection(window.db,"exv"),F.where("t","==",E.id)),function(sn){var a=[];sn.forEach(function(d){a.push(d.data())});X.views=a;var b=$("exV");if(b)b.innerHTML=viewList()},function(e){console.warn("exv:",e)});
  clearInterval(X.tick);X.tick=setInterval(function(){var t=$("exLeft");if(!t||!X.E||!X.E.on){clearInterval(X.tick);return}t.textContent=left(X.E.on.endMs)},1000);
}
function unwatch(){if(X.vUn){X.vUn();X.vUn=null}X.views=[];clearInterval(X.tick)}
function left(end){var s=Math.max(0,Math.round((end-Date.now())/1000));return s?kn(Math.floor(s/60))+":"+kn(("0"+s%60).slice(-2)):"អស់ម៉ោង"}
function hm(at){var d=at&&at.toDate?at.toDate():null;return d?kn(("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)):"…"}
function viewList(){
  var c=myCls().filter(function(x){return x.n===X.E.cls})[0],tot=c?c.st.length:0;
  return"<div class=note style='margin:4px 0'>កំពុងមើល <b>"+kn(X.views.filter(function(v){return!/^g_/.test(v.sid||"")}).length)+"/"+kn(tot)+"</b> នាក់"+(X.E.guest?" + 🌐 ភ្ញៀវ <b>"+kn(X.views.filter(function(v){return/^g_/.test(v.sid||"")}).length)+"</b> នាក់":"")+" · 🚩 = ចាកចេញពីផ្ទាំង (ឧ. ទៅរក AI) ឬព្យាយាមចម្លង</div>"+
    (X.views.length?"<div class=ex-vl>"+X.views.slice().sort(function(a,b){return(b.lv||0)+(b.cp||0)-(a.lv||0)-(a.cp||0)}).map(function(v){var bad=(v.lv||0)+(v.cp||0),lk=v.lv>=lxOf(X.E);
      return"<span class='ex-v"+(bad?" bad":"")+"'>"+esc(v.sn)+" <small>"+hm(v.at)+(lk?" · 🔒 បិទស្វ័យប្រវត្តិ":"")+(v.lv?" · 🚩 ចាកចេញ "+kn(v.lv)+"/"+kn(lxOf(X.E))+" ដង ("+kn(v.lt||0)+" វិ)":"")+(v.cp?" · 📋 "+kn(v.cp):"")+"</small><button type=button data-ex='vr|"+esc(v.sid)+"' title='អនុញ្ញាតឱ្យបើកលើឧបករណ៍ផ្សេង'>🔄</button></span>"}).join("")+"</div>":"");
}
function onlineBox(){
  var E=X.E;
  return"<div class=ex-on><div><b>📱 កំពុងប្រឡងអនឡាញ</b> · នៅសល់ <b id=exLeft class=ex-left>"+left(E.on.endMs)+"</b> · 🔑 លេខកូដចូល <b class=ex-code>"+esc(E.on.code||"")+"</b></div>"+
    "<div class=bar style='margin:6px 0'><button type=button data-ex=link>🔗 តំណ/QR</button><button type=button data-ex='ext|5'>＋៥ នាទី</button><button type=button data-ex='ext|10'>＋១០ នាទី</button><button type=button class=danger data-ex=stop>⏹ បិទប្រឡង</button></div>"+
    "<div class=ex-lk style='display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:6px 0'><div id=exQR2 class=qz-qr style='min-width:112px;min-height:112px'></div><div style='flex:1;min-width:220px'><small>🔗 តំណសម្រាប់សិស្ស (ចម្លង ឬឱ្យស្កេន QR)</small><input value='"+esc(examLink(E.id))+"' readonly onclick='this.select()' style='width:100%;margin:4px 0'><button type=button data-ex=cplink>📋 ចម្លងតំណ</button></div></div>"+
    abSummary(E)+"<div id=exV>"+viewList()+"</div></div>";
}
function showLink(){
  var E=X.E,u=examLink(E.id),d=$("exLink");if(!d){d=document.createElement("dialog");d.id="exLink";document.body.appendChild(d)}
  d.innerHTML="<div class=dlgb style='text-align:center;min-width:320px'><h2 style='margin:0 0 8px'>📱 តំណប្រឡងសម្រាប់សិស្ស</h2><div id=exQR class=qz-qr></div>"+
    "<input value='"+esc(u)+"' readonly style='text-align:center;margin:10px 0' onclick='this.select()'>"+
    "<div class=qz-pc>🔑 លេខកូដចូល <b>"+esc(E.on.code||"")+"</b><small>សរសេរលើក្ដារខៀន · សិស្សបើកតំណ → ជ្រើសឈ្មោះ → វាយលេខកូដ</small></div>"+
    "<div class=bar style='justify-content:center'><button type=button class=primary id=exCp>📋 ចម្លងតំណ</button><button type=button id=exX>បិទ</button></div></div>";
  $("exX").onclick=function(){d.close()};$("exCp").onclick=function(){try{navigator.clipboard.writeText(u)}catch(x){}notify("បានចម្លងតំណ")};
  if(d.open)d.close();d.showModal();
  drawQR($("exQR"),u,200);
}
/* 🔳 គូរ QR (ទាញ qrcodejs ពី cdnjs) · បរាជ័យ → សារ + ប៊ូតុងព្យាយាមម្ដងទៀត (មិនទុកប្រអប់ទទេស្ងាត់ៗ) · ចម្លងតំណបានជានិច្ច */
function drawQR(el,u,w){
  if(!el)return;el.innerHTML="";
  (window.QRCode?Promise.resolve():ld("https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js")).then(function(){if(el.isConnected)new QRCode(el,{text:u,width:w,height:w})})
    .catch(function(){if(el.isConnected)el.innerHTML="<small style='color:#b45309'>⚠️ មិនអាចបង្កើត QR បានទេ (គ្មានអ៊ីនធឺណិត?) · ចម្លងតំណខាងក្រោមផ្ញើឱ្យសិស្សបាន · <button type=button data-ex=qrretry>🔄 ព្យាយាមម្ដងទៀត</button></small>"});
}
/* ---------- ព្រឹត្តិការណ៍ ---------- */
function act(a,q){
  var E=X.E,g=E?gOf(E):0,F=window.FB;
  if(a==="reload"){genP=null;X.err="";X.fresh=false;render();return}
  if(a==="new"){if(!engReady()){body().innerHTML="<p class=note>⏳ កំពុងផ្ទុកម៉ាស៊ីនបង្កើតលំហាត់…</p>";tmo(gen(),45000).then(function(){act("new",q)},function(){render()});return}X.E=newExam();X.status="";save(true);render();return}
  if(a==="open"||a==="dup"){var x=(X.list||[]).filter(function(y){return y.id===q[1]})[0];if(!x)return;
    var use=function(e2,u){var E2=JSON.parse(JSON.stringify(e2));E2.id=x.id;
      if(a==="dup"){E2.id=uid();E2.o=who.id;E2.on=null;E2.cr=new Date().toISOString();X.E=E2;save(true)}else{X.E=E2;X.status="";cPut(E2,u)}
      render();if(X.E.on&&X.E.on.open)watch()};
    var c=cGet(x.id);
    if(c){use(c.E,c.u);   /* ⚡ បើកភ្លាមពីឧបករណ៍ · ពិនិត្យកំណែថ្មីពី Cloud នៅពីក្រោយ */
      if(a==="open"&&!(x.u&&c.u&&x.u===c.u))tmo(F.getDoc(   /* បញ្ជីប្រាប់ថាកំណែដូចក្នុងឧបករណ៍ → មិនបាច់អានខ្លឹមសារពេញ */F.doc(window.db,"exams",x.id+"__c")),30000).then(function(d){var v=d.exists()?d.data():null;if(!v||!v.j||v.u===c.u)return;
        if(!X.E||X.E.id!==x.id||X.dirty){return}   /* កំពុងកែ → កុំជាន់ (ការរក្សាទុកនឹងសរសេរកំណែនេះ) */
        var e2=JSON.parse(v.j);e2.id=x.id;X.E=e2;cPut(e2,v.u);var el=body();if(el)el.dataset.exid="";render();notify("បានធ្វើបច្ចុប្បន្នភាពវិញ្ញាសាពី Cloud")}).catch(function(e){console.warn("exam refresh:",e)});
      return}
    body().dataset.exid="";body().innerHTML="<p class=note>⏳ កំពុងបើកវិញ្ញាសា…</p>";
    tmo(F.getDoc(F.doc(window.db,"exams",x.id+"__c")),25000).then(function(d){var v=d.exists()?d.data():null;if(!v||!v.j)throw{code:"nf"};use(JSON.parse(v.j),v.u)})
      .catch(function(e){console.error("exam open:",e);alert(e&&e.code==="timeout"?"បើកវិញ្ញាសាយូរពេក (អ៊ីនធឺណិតយឺត) · សូមព្យាយាមម្ដងទៀត":"មិនអាចបើកវិញ្ញាសានេះបានទេ");render()});return}
  if(a==="del"){var y=(X.list||[]).filter(function(z){return z.id===q[1]})[0];if(!y||!confirm("លុបវិញ្ញាសា «"+(y.t||"")+"»?"))return;
    var e3={on:y.on};
    Promise.all([F.deleteDoc(F.doc(window.db,"exams",y.id)),F.deleteDoc(F.doc(window.db,"exams",y.id+"__c")).catch(function(){}),F.deleteDoc(F.doc(window.db,"exm",y.id)).catch(function(){}),F.deleteDoc(F.doc(window.db,"exn",y.id)).catch(function(){}),e3.on&&e3.on.code?F.deleteDoc(F.doc(window.db,"exq",y.id+"_"+e3.on.code)).catch(function(){}):0])
      .then(function(){if(window.ANX&&ANX.stale)ANX.stale();X.list=X.list.filter(function(z){return z.id!==y.id});lPut();try{var st=ST();if(st)st.removeItem("exC_"+y.id)}catch(e){}render();notify("បានលុបវិញ្ញាសា")},function(){alert("មិនអាចលុបបានទេ")});return}
  if(!E)return;
  if(a==="back"){if(X.dirty)save(true);unwatch();upList(E);X.E=null;X.fresh=false;render();return}   /* បញ្ជីបង្ហាញភ្លាម (រួមទាំងការកែចុងក្រោយ) · ធ្វើបច្ចុប្បន្នភាពនៅពីក្រោយ */
  if(a==="pv"){X.pv=q[1]==="b"?"b":"a";editor();return}   /* ប្ដូរវិញ្ញាសាដែលកំពុងកែ + មើលជាមុន */
  if(a==="pr"){printIt(q[1]);return}
  if(a==="online"){if(E.on&&E.on.open)showLink();else goOnline();return}
  if(a==="stop"){stopOnline();return}
  if(a==="ext"){extend(+q[1]);return}
  if(a==="link"){showLink();return}
  if(a==="cplink"){var u0=examLink(E.id);try{navigator.clipboard.writeText(u0)}catch(x){}notify("បានចម្លងតំណ");return}
  if(a==="qrretry"){var q1=$("exQR2"),d1=$("exLink");drawQR(d1&&d1.open?$("exQR"):q1,examLink(E.id),d1&&d1.open?200:110);return}
  if(a==="vr"){var sid=q[1];if(!confirm("អនុញ្ញាតឱ្យសិស្សនេះបើកវិញ្ញាសាលើឧបករណ៍ផ្សេង?"))return;F.deleteDoc(F.doc(window.db,"exv",E.id+"_"+sid)).then(function(){notify("បានអនុញ្ញាត")},function(){alert("មិនអាចលុបបានទេ")});return}
  var i=+q[1],s=E.secs[i];
  if(a==="add"){var last=E.secs[E.secs.length-1],L=lsList(g),ls=last?last.ls:(L[0]&&L[0][1][0][0]);if(!ls){alert("ថ្នាក់នេះមិនមានម៉ាស៊ីនបង្កើតលំហាត់");return}E.secs.push(newSec(g,ls))}
  else if(a==="bac"){if(E.secs.length&&!confirm("ជំនួសផ្នែកទាំងអស់ដោយវិញ្ញាសាគំរូបាក់ឌុប (១២៥ ពិន្ទុ)?\n\n"+(q[1]==="b"?"I ប្រូបាប · II លីមីត · III ចំនួនកុំផ្លិច · IV អាំងតេក្រាល · V សមីការឌីផេរ៉ង់ស្យែល · VI អេលីប · VII វ៉ិចទ័រក្នុងលំហ · VIII សិក្សាអនុគមន៍":"I លីមីត + អាំងតេក្រាល · II ចំនួនកុំផ្លិច · III ប្រូបាប · IV សមីការឌីផេរ៉ង់ស្យែល · V កោនិក · VI ធរណីមាត្រលំហ · VII សិក្សាអនុគមន៍")))return;
    var bk=q[1]==="b";E.secs=EXGEN.bac(bk?"b":"a").map(function(x){var s2={ls:x.ls,lv:x.lv,n:1,pts:x.pts,inst:""};fill(s2,g);if(E.ab)fill(s2,g,"itB");return s2});
    E.fmt="bac";E.dur=150;E.trk=E.trk||"ថ្នាក់វិទ្យាសាស្ត្រពិត";E.mo="";if(TITLES.indexOf(E.title)>=0||/^វិញ្ញាសាត្រៀម|^ប្រឡងសាកល្បង$|បឋមភូមិ/.test(E.title))E.title=bk?"ប្រឡងសាកល្បង":"វិញ្ញាសាត្រៀមប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ"}
  else if(a==="dip"){if(E.secs.length&&!confirm("ជំនួសផ្នែកទាំងអស់ដោយវិញ្ញាសាគំរូឌីប្លូម (១០០ ពិន្ទុ)?\n\nI ពហុជម្រើស · II រ៉ាឌីកាល់ · III កន្សោម/សមីការ · IV ចំណោទ · V ប្រូបាប · VI តម្រុយ · VII ធរណីមាត្ររង្វង់"))return;
    E.secs=EXGEN.dip().map(function(x){var s2={ls:x.ls,lv:x.lv,n:1,pts:x.pts,inst:""};fill(s2,g);if(E.ab)fill(s2,g,"itB");return s2});
    E.fmt="dip";E.dur=120;E.mo="";if(!E.title||TITLES.indexOf(E.title)>=0||/^វិញ្ញាសាត្រៀម|^ប្រឡងសាកល្បង$|ទុតិយភូមិ/.test(E.title))E.title="ប្រឡងសញ្ញាបត្រមធ្យមសិក្សាបឋមភូមិ"}
  else if(a==="cpp"){var PD=window.CAMPAPERS&&CAMPAPERS[g]&&CAMPAPERS[g][q[1]],pp=PD&&PD.secs;if(!pp||E.secs.length&&!confirm("ជំនួសសំណួរទាំងអស់ដោយក្រដាសប្រឡង «"+PD.label+"» ពេញ?"))return;var used={};
    E.secs=pp.map(function(x){var s2={ls:x[0],lv:x[1],n:1,pts:4,inst:""};for(var t=0;t<8;t++){fill(s2,g);if(!used[s2.it[0].kd])break}used[s2.it[0].kd]=1;s2.pts=s2.it[0].mk||4;if(E.ab)fill(s2,g,"itB");return s2});
    E.calc=PD.calc;E.title=PD.title;E.dur=Math.round(EXP.total(E)*1.2/5)*5}
  else if(a==="opn"){var oT=+E.opT||opTarget(g),oN=Math.min(10,Math.max(1,Math.round(+E.opN||E.secs.length||5)));
    if(oN<E.secs.length&&!confirm("កាត់ផ្នែកចុងក្រោយចេញ "+(E.secs.length-oN)+" ផ្នែក ដើម្បីឱ្យនៅ "+oN+" លំហាត់?"))return;
    var oL=lsList(g),oLs=E.secs.length?E.secs[E.secs.length-1].ls:(oL[0]&&oL[0][1][0][0]);if(!oLs){alert("ថ្នាក់នេះមិនមានម៉ាស៊ីនបង្កើតលំហាត់");return}
    while(E.secs.length<oN)E.secs.push(newSec(g,E.secs.length?E.secs[E.secs.length-1].ls:oLs));E.secs.length=oN;
    var oP=E.opW==="eq"?EXP.splitPts(oT,oN):EXP.splitW(oT,EXP.wts(E.secs));E.secs.forEach(function(z,k){z.pts=oP[k]});E.stp=true;E.opT=oT;E.opN=oN}
  else if(a==="rg"){fill(s,g);if(E.ab)fill(s,g,"itB")}
  else if(a==="ri"&&isT(s)){fill(s,g);if(E.ab)fill(s,g,"itB")}
  else if(a==="ri"){var j=+q[2],ks=subOf(g,s),F=ks.length?filt(g,s,ks,s.it[j],j):null;s.it[j]=mkItem(g,s.ls,s.lv,s.it.concat(s.itB||[]),"",F);if(E.ab&&s.itB)s.itB[j]=mkItem(g,s.ls,s.lv,s.itB.concat(s.it),shapeOf(s.it[j]),F)}   /* 🔄 → ទម្រង់ថ្មី ក្នុងចំណុចដដែល · ខ តាម ក */
  else if(a==="subx"){subSet(E,g,i,null,false)}
  else if(a==="up"&&i>0){openMove(E,function(L){L.splice(i-1,0,L.splice(i,1)[0])});E.secs.splice(i-1,0,E.secs.splice(i,1)[0])}
  else if(a==="dn"&&i<E.secs.length-1){openMove(E,function(L){L.splice(i+1,0,L.splice(i,1)[0])});E.secs.splice(i+1,0,E.secs.splice(i,1)[0])}
  else if(a==="rm"){if(!confirm("លុបផ្នែក "+EXP.RN[i]+"?"))return;openMove(E,function(L){L.splice(i,1)});E.secs.splice(i,1)}
  else return;
  save();editor();
}
/* ស្ថានភាព «បើក/បិទ» របស់បញ្ជីចំណុច ផ្លាស់តាមផ្នែក */
function openMove(E,fn){var n=E.secs.length,L=E.secs.map(function(_,k){return!!SUBOPEN[E.id+"|"+k]});fn(L);for(var k=0;k<n;k++)SUBOPEN[E.id+"|"+k]=!!L[k]}
function onInput(e){
  var t=e.target,E=X.E;if(!E)return;
  if((t.tagName==="SELECT"||t.type==="checkbox")&&e.type!=="change")return;
  if(t.dataset.sub){var sp=t.dataset.sub.split("|");if(!E.secs[+sp[0]])return;subSet(E,gOf(E),+sp[0],sp[1],t.checked);save();editor();return}
  if(t.dataset.ef){var f=t.dataset.ef;
    if(f==="fmt"){var wasC=E.fmt==="cam";E.fmt=t.value;if(E.fmt==="bac"&&!E.trk)E.trk="ថ្នាក់វិទ្យាសាស្ត្រពិត";
      if(E.fmt==="cam"&&!wasC){E.camg=E.camg||camDef(E);if(TITLES.indexOf(E.title)>=0||/[\u1780-\u17FF]/.test(E.title||""))E.title="Topic Test";if(/[\u1780-\u17FF]/.test(E.sub||""))E.sub="Mathematics";if(E.calc==null)E.calc=true;resetSecs(E)}
      else if(wasC&&E.fmt!=="cam"){if(!/[\u1780-\u17FF]/.test(E.title||""))E.title=TITLES[0];if(!/[\u1780-\u17FF]/.test(E.sub||""))E.sub="គណិតវិទ្យា";resetSecs(E)}
      save();editor();return}
    if(f==="camg"){E.camg=+t.value;if(!E.secs.length||confirm("ប្ដូរកម្រិត Cambridge → បង្កើតផ្នែកទាំងអស់ឡើងវិញ?"))resetSecs(E);save();editor();return}
    if(f==="calc"){E.calc=t.checked;save();prev();return}
    if(f==="stp"){E.stp=t.checked;save();prev();return}
    if(f==="opT"||f==="opN"){E[f]=Math.max(0,+t.value||0);save();return}
    if(f==="opW"){E.opW=t.value==="eq"?"eq":"lv";save();return}
    if(f==="lx"){E.lx=Math.min(5,Math.max(1,+t.value||3));try{localStorage.setItem("exLxDef_"+who.id,String(E.lx))}catch(e){}save();if(E.on&&E.on.open&&window.FB)window.FB.updateDoc(window.FB.doc(window.db,"exm",E.id),{lx:E.lx}).then(function(){notify("បានកែចំនួនដងចាកចេញ")},function(){});return}
    if(f==="guest"){E.guest=t.checked;save();if(E.on&&E.on.open&&window.FB)window.FB.updateDoc(window.FB.doc(window.db,"exm",E.id),{guest:!!E.guest}).then(function(){notify(E.guest?"បានបើក Guest Mode":"បានបិទ Guest Mode")},function(){alert("មិនអាចកែ Guest Mode បានទេ")});return}
    if(f==="ab"){E.ab=t.checked;if(E.ab)E.secs.forEach(function(s){fill(s,gOf(E),"itB")});save();editor();return}
    if(f==="cls"){var og=gOf(E);E.cls=t.value;if(gOf(E)!==og&&E.secs.length&&confirm("ថ្នាក់ថ្មីជាកម្រិតផ្សេង។ បង្កើតផ្នែកទាំងអស់ឡើងវិញតាមកម្រិតថ្នាក់ថ្មី?")){var L=lsList(gOf(E)),f0=L[0]&&L[0][1][0];E.secs=f0?[newSec(gOf(E),f0[0])]:[]}save();editor();return}
    E[f]=f==="dur"?Math.max(5,+t.value||45):t.value;save();prev();if(f==="title"||f==="mo"){var b=body().querySelector(".bar b");if(b)b.textContent=EXP.head(E)}return}
  if(t.dataset.es){var q=t.dataset.es.split("|"),s=E.secs[+q[0]],k=q[1],g=gOf(E);if(!s)return;
    if(k==="inst"){s.inst=t.value;save();prev();return}
    if(k==="instB"){s.instB=t.value;save();prev();return}
    if(k==="pts"){s.pts=Math.max(0,+t.value||0);save();prev();var h3=body().querySelectorAll(".card h3 small")[0];if(h3)h3.textContent="សរុប "+kn(EXP.total(E))+" ពិន្ទុ";return}
    if(e.type!=="change")return;
    if(k==="ls"){s.ls=+t.value;delete s.sub;delete s.pt;var T2=window.EXGEN&&EXGEN.list(g+"|"+s.ls);if(isT(s))s.lv=T2&&T2.length?"t:"+T2[0].id:2;else if(T2&&T2.length)s.lv="t:"+T2[0].id;if(s.lv===4&&!hasLv4(g,s.ls))s.lv=3}else if(k==="lv"){s.lv=/^t:/.test(t.value)?t.value:+t.value}else if(k==="n")s.n=Math.min(8,Math.max(1,+t.value||1));
    fill(s,g);if(E.ab)fill(s,g,"itB");save();editor();return}
  if(t.dataset.ei){var p=t.dataset.ei.split("|"),sc=E.secs[+p[0]],it=sc&&sc[p[2]==="b"?"itB":"it"]&&sc[p[2]==="b"?"itB":"it"][+p[1]];if(!it)return;it.q=String(t.value).slice(0,6000);t.style.height="auto";t.style.height=Math.max(36,t.scrollHeight)+"px";save();prev()}
}
var qb=$("qzBody");
qb.addEventListener("click",function(e){if(QVx()!=="exam")return;var b=e.target.closest("[data-ex]");if(!b||b.disabled)return;var q=b.dataset.ex.split("|");act(q[0],q)});
qb.addEventListener("input",function(e){if(QVx()==="exam")onInput(e)});
qb.addEventListener("change",function(e){if(QVx()==="exam")onInput(e)});
qb.addEventListener("toggle",function(e){var d=e.target;if(X.E&&d&&d.classList&&d.classList.contains("ex-sub"))SUBOPEN[X.E.id+"|"+d.dataset.subsec]=d.open},true);
function QVx(){return window.QUIZVIEW?QUIZVIEW():""}
window.EXAM={_:{X:X,mkItem:mkItem,fill:fill,subOf:subOf,subSet:subSet,subNotes:subNotes,subHtml:subHtml,lvFor:lvFor,nForms:nForms,pub:pub},gen:gen,ready:engReady,render:render,pending:function(){return!!(X.E&&X.dirty)},flush:function(){if(X.E&&X.dirty)save(true)},leave:function(){if(X.E&&X.dirty)save(true);unwatch()}};
})();
