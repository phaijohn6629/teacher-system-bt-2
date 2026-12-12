/* 🧪 practice*.js — លំហាត់ហ្វឹកហាត់ (ខ្មែរ ទី៧–១២ · Cambridge G6–G12 · exam-style)
   ពិនិត្យ៖ គ្មាន NaN · $ និង {} គ្រប់គូ · ចម្លើយត្រឹមត្រូវ check() ថាត្រូវ · ចម្លើយលេខ (Cambridge) ជាចំនួនពិតកំណត់ (ខ្មែរទី១២ អាចជាកុំផ្លិច/∞) · អង់គ្លេសគ្មានអក្សរខ្មែរ
   ដំណើរការពីថតគម្រោង៖ jsc tests/practice.js */
var H=function(){return P};var P=new Proxy(H,{get:function(t,k){if(k===Symbol.toPrimitive)return function(){return""};if(k==="length")return 0;return P},apply:function(){return P},construct:function(){return P}});
var window=this;var document=P,localStorage={getItem:function(){return null},setItem:function(){}},location={hash:"",search:""},navigator={},setInterval=function(){},setTimeout=function(){},addEventListener=function(){},console={log:print,error:print,warn:print};
eval(read("practice.js").replace("window.PX={","window.PX={check:check,parse:parse,ev:ev,"));
["pisa12.js","practice11.js","practice10.js","practice9.js","practice8.js","practice7.js","practiceen.js","practiceen2.js","practiceen3.js","practiceen4.js","practiceen5.js","practiceen6.js"].forEach(function(f){eval(read(f))});
var X=window.PX,GR=window.PRACT.GR,N=60,bad=0,tot=0;
function bal(s){var d=(s.replace(/\\\$/g,"").match(/\$/g)||[]).length%2,b=0;for(var i=0;i<s.length;i++){if(s[i]=="{"&&s[i-1]!="\\")b++;if(s[i]=="}"&&s[i-1]!="\\")b--}return!d&&!b}
function B(m){bad++;if(bad<25)print(m)}
Object.keys(GR).forEach(function(g){var en=!!GR[g].en,G=GR[g].G;Object.keys(G).forEach(function(l){[1,2,3,4,5,6].forEach(function(v){if(!G[l][v])return;for(var i=0;i<N;i++){var q;
  try{q=G[l][v]()}catch(e){B("THROW g"+g+" l"+l+" v"+v+" "+e);break}tot++;
  if(!q||!q.a||!q.a.length){B("EMPTY g"+g+" l"+l+" v"+v);continue}
  var all=q.q+JSON.stringify(q.a)+q.s;if(/undefined|NaN|\[object/.test(all))B("BADVAL g"+g+" l"+l+" v"+v+" "+(q.kd||"")+": "+q.q.slice(0,100));
  [q.q,q.s].forEach(function(t){if(!bal(t))B("BAL g"+g+" l"+l+" v"+v+" "+(q.kd||"")+": "+t.slice(0,140));if(en&&/[ក-៿]/.test(t))B("KH-IN-EN g"+g+" l"+l+" "+(q.kd||""))});
  q.a.forEach(function(a){if(!bal("$"+a.t+"$"))B("TBAL "+(q.kd||"")+" "+a.t);var r=X.check(a.v,a.v,a.k);if(!r.ok)B("CHK g"+g+" l"+l+" v"+v+" "+(q.kd||"")+" "+a.v);
    if(en&&a.k==="num"){try{var e=X.ev(X.parse(a.v));if(!isFinite(e[0])||Math.abs(e[1])>1e-9)B("VAL "+(q.kd||"")+" "+a.v)}catch(e){B("PARSE "+(q.kd||"")+" "+a.v)}}})}})})});
/* ក្រដាសប្រឡង Cambridge ពេញ */
Object.keys(window.CAMPAPERS||{}).forEach(function(g){Object.keys(CAMPAPERS[g]).forEach(function(k){CAMPAPERS[g][k].secs.forEach(function(s){if(!GR[g].G[s[0]]||!GR[g].G[s[0]][s[1]])B("PAPER missing g"+g+" "+k+" "+s)})})});
/* ថ្នាក់ទី៧ ដល់ទី១២៖ មេរៀន×កម្រិតនីមួយៗ ត្រូវមានយ៉ាងតិច ៤ ទម្រង់ (kd) ផ្សេងគ្នា — ការពារកុំឱ្យវិញ្ញាសាត្រឡប់ទៅដដែលៗ */
[7,8,9,10,11,12].forEach(function(g){Object.keys(GR[g].G).forEach(function(l){[1,2,3].forEach(function(v){var k={};for(var i=0;i<300;i++){var q=GR[g].G[l][v]();k[q.kd||"?"]=1}if(Object.keys(k).length<4)B("FORMS g"+g+" l"+l+" v"+v+" only "+Object.keys(k).length)})})});
/* ថ្នាក់ទី៩៖ ៥ កម្រិត + PISA (គន្លឹះ 1,5,2,6,3,4) — មេរៀន×កម្រិតនីមួយៗ ≥ ៦ ទម្រង់ (kd) */
Object.keys(GR[9].G).forEach(function(l){[1,5,2,6,3,4].forEach(function(v){var k={};for(var i=0;i<600;i++){var q=GR[9].G[l][v]();k[q.kd||"?"]=1}if(Object.keys(k).length<6||k["?"])B("FORMS9 l"+l+" v"+v+" only "+Object.keys(k).length)})});
/* ឫសគូប/ឫសទី៤៖ ∛ ∜ cbrt root(n,x) · គុណបង្កប់ (11∛5) · ឫសគូបនៃចំនួនអវិជ្ជមាន */
[["11∛(5)","11*5^(1/3)"],["11 ∛(5)","11*5^(1/3)"],["11∛5","11*5^(1/3)"],["11*∛5","11*5^(1/3)"],["១១∛៥","11*5^(1/3)"],["11cbrt(5)","11*5^(1/3)"],["11 root(3, 5)","11*5^(1/3)"],
 ["2∜3","2*3^(1/4)"],["root(4;16)","2"],["∛(-8)","-2"],["∛8+√4","4"],["∛2∛4","2"],["root(5,32)x","2x"]].forEach(function(c){var r=X.check(c[0],c[1],/x/.test(c[1])?"expr":"num");if(!r.ok)B("ROOT "+c[0]+" ≠ "+c[1]+" "+(r.err||""))});
["11∛5","2∜3","root(5,x)"].forEach(function(u){try{var t=window.PRACT.tex(X.parse(u));if(!/\\sqrt\[[345]\]/.test(t))B("ROOTTEX "+u+" "+t)}catch(e){B("ROOTTEX "+u+" "+e)}});
if(X.check("11∛5","11*5^(1/2)","num").ok)B("ROOT false positive");
/* 🖼 រូបសំណួរ (fig)៖ ពិនិត្យថា FIG.svg គូរបានគ្រប់រូបដោយគ្មាន fig-err (សរុបតាមម៉ូឌុល Cambridge G9 មេរៀន 8–9 ដែលប្រើ PXEN.GF) */
try{eval(read("fig.js"))}catch(e){B("FIGLOAD "+e)}
var figN=0;if(window.FIG)Object.keys(GR).forEach(function(g){var G=GR[g].G;Object.keys(G).forEach(function(l){[1,2,3,4,5,6].forEach(function(v){if(!G[l][v])return;for(var i=0;i<40;i++){var q=G[l][v]();if(!q.fig)continue;figN++;var h;try{h=window.FIG.svg(q.fig)}catch(e){B("FIGTHROW g"+g+" l"+l+" v"+v+" "+(q.kd||"")+" "+e);continue}
  if(h.indexOf("<svg")<0||h.indexOf("fig-err")>=0||/NaN|undefined|Infinity/.test(h))B("FIGBAD g"+g+" l"+l+" v"+v+" "+(q.kd||"")+" "+q.fig.slice(0,120))}})})});
[[109,8],[109,9],[106,9],[107,9],[108,9],[106,10],[109,10],[110,11],[106,11],[110,12],[110,13],[9,12],[9,13],[8,18],[10,51],[10,52],[107,9],[10,22],[109,13],[110,16],[106,13],[111,11],[7,14],[7,15],[7,16],[8,13],[8,14],[8,15],[9,15],[9,16],[9,8],[109,7],[109,11],[107,11],[108,7],[108,12],[110,10],[109,12],[107,12],[108,13],[106,12],[110,15]].forEach(function(c){var n=0;[1,2,3].forEach(function(v){for(var i=0;i<240;i++){if(GR[c[0]].G[c[1]][v]().fig)n++}});if(n<20)B("FIGCOV g"+c[0]+" l"+c[1]+" only "+n+" figs")});
/* 🧭⭕ Bearings + ទ្រឹស្ដីបទរង្វង់ Cambridge៖ ទម្រង់ទាំងនេះត្រូវមានរូប (GF.bearing / GF.circleTh) គ្រប់ដង */
if(window.FIG){var BW=/^(bear|bc|cg8|tgo|tg2|tgr|chdr)$/,bn={};[108,109,110,111].forEach(function(g){Object.keys(GR[g].G).forEach(function(l){[1,2,3,4,5,6].forEach(function(v){if(!GR[g].G[l][v])return;for(var i=0;i<60;i++){var q=GR[g].G[l][v]();if(!BW.test(q.kd||"")||(g===112))continue;var k=q.kd;bn[k]=bn[k]||[0,0];bn[k][1]++;if(q.fig)bn[k][0]++;else B("BRGNOFIG g"+g+" l"+l+" "+k)}})})});["bear","bc","cg8","tgo","tg2","tgr","chdr"].forEach(function(k){if(!bn[k]||bn[k][1]<3)B("BRGCOV "+k+" missing")})}
/* 📈 Functions · Graphs · Calculus Cambridge៖ ទម្រង់ទាំងនេះត្រូវមានរូប GF.curve គ្រប់ដង (G10–G12) */
if(window.FIG){var CW=/^(slq|qin|qf|qfm|cts|tp|qi|gc|sp|tg|sn|grq|exg|rg|iq|ir|nm|sx|ar|ab|tl|cs|mv|ts|tc|tt|au|xa4|xa7|q1|q2|q8|q8b|q9)$/,cn={};[110,111,112].forEach(function(g){Object.keys(GR[g].G).forEach(function(l){[1,2,3,4,5,6].forEach(function(v){if(!GR[g].G[l][v])return;for(var i=0;i<60;i++){var q=GR[g].G[l][v]();if(!CW.test(q.kd||"")||(/^(tt|ts|tc)$/.test(q.kd)&&!(g===111&&l==="7")))continue;var k=q.kd;cn[k]=cn[k]||[0,0];cn[k][1]++;if(q.fig){cn[k][0]++;if(q.fig.indexOf("window")<0||/NaN|undefined|Infinity/.test(q.fig))B("CVBAD "+k)}else B("CVNOFIG g"+g+" l"+l+" "+k)}})})});"slq qin qf qfm cts tp qi gc sp tg sn grq exg rg iq ir nm sx ar ab tl cs mv ts tc tt au xa4 xa7 q1 q2 q8 q8b q9".split(" ").forEach(function(k){if(!cn[k]||cn[k][1]<3)B("CVCOV "+k+" missing")})}
/* 📐 មុំ · រាង L · ចតុកោណ · រង្វង់ · ចម្រៀក · cuboid Cambridge៖ ទម្រង់ទាំងនេះត្រូវមានរូបគ្រប់ដង (GF.rays / lshape / rect / circle / solid) */
if(window.FIG){var RW=/^(sl|ap|ra|rpl|cmp|cc|rad|qw|al|sa|xa10|ca9|cg4|cg6|t3|ssa)$/,rn={};Object.keys(GR).forEach(function(g){if(!GR[g].en)return;Object.keys(GR[g].G).forEach(function(l){[1,2,3,4,5,6].forEach(function(v){if(!GR[g].G[l][v])return;for(var i=0;i<40;i++){var q=GR[g].G[l][v]();if(!RW.test(q.kd||""))continue;if(/^(sl|ap|sa)$/.test(q.kd)&&!(/angles? /.test(q.q)||/sector/.test(q.q)))continue;if(q.kd==="sl"&&/Two triangles/.test(q.q))continue;if(q.kd==="sa"&&/similar/.test(q.q))continue;rn[q.kd]=(rn[q.kd]||0)+1;if(!q.fig)B("RAYNOFIG g"+g+" l"+l+" "+q.kd);else{var h;try{h=window.FIG.svg(q.fig)}catch(e){B("RAYTHROW "+q.kd);continue}if(h.indexOf("fig-err")>=0||/NaN|undefined|Infinity/.test(h))B("RAYBAD "+q.kd)}}})})});"sl ap ra rpl cmp cc rad qw al sa xa10 ca9 cg4 cg6 t3 ssa".split(" ").forEach(function(k){if(!rn[k])B("RAYCOV "+k+" missing")})}
/* ➡️ Vectors Cambridge៖ ទម្រង់ va/vc/vm2/vab ត្រូវមានរូប GF.vec */
if(window.FIG){var VW=/^(va|vc|vm2|vab)$/,vn={};Object.keys(GR).forEach(function(g){if(!GR[g].en)return;Object.keys(GR[g].G).forEach(function(l){[1,2,3,4,5,6].forEach(function(v){if(!GR[g].G[l][v])return;for(var i=0;i<120;i++){var q=GR[g].G[l][v]();if(!VW.test(q.kd||"")||!/mathbf|is the point/.test(q.q||""))continue;vn[q.kd]=1;if(!q.fig||q.fig.indexOf("vec ")<0){bad++;print("vec fig missing "+q.kd)}}})})});if(Object.keys(vn).length<4){bad++;print("vec forms found "+Object.keys(vn))}}
/* 🔗 KM2 (Khmer ថ្នាក់ទី៧–១០ ← PXEN.GF coord/stat/circle/rays/vec/curve)៖ គ្រប់ទម្រង់ក្នុងបញ្ជីត្រូវមានរូបយ៉ាងតិច ១ ក្នុង ២០០ ដង · រូបគូរបាន គ្មាន NaN/fig-err · ចម្លើយមិនលេចក្នុងរូប (ស្លាក «?» ឬមិនគូរ) */
if(window.FIG){var KM2="8:s8_mid,8:s8_dx,8:s8_sym,8:s8_slope,8:s8_inter,8:s8_area9,8:s8_par9,9:g9_9_hz,9:n_hor,9:g9_9_vt,9:g9_9_ax,9:g9_9_rad,9:g9_9_d,9:g9_9_orig,9:n_do,9:g9_9_sq,9:n_diam,9:g9_9_circ,9:g9_9_mid,9:g9_9_end,9:mep,9:n_pgm,9:n_refl,9:n_per,9:g9_9_per,9:n_ar,9:g9_9_iso,9:g9_9_rt,9:rtc,9:icp,9:g9_10_rd,9:n_ix,9:g9_10_int,9:g9_10_tri,9:n_tri,9:g9_10_xint,9:g9_10_yint,9:g9_10_perp,9:prl,10:s10_d0,10:s10_hor,10:s10_cen,10:s10_peri,10:s10_par,10:s10_area_41,10:s10_so,10:s10_ix,10:s10_int_42,10:s10_perp,10:s10_eq2,10:s10_med,9:n_max,9:g9_6_rd,9:n_miss,9:n_rel,9:n_cum,9:fdc,9:n_pcl,9:fgr,9:g9_6_min,9:g9_6_two,9:g9_6_N,9:g9_6_ge,9:g9_6_dif,9:g9_6_lt,9:g9_6_mis,9:g9_6_rng,9:g9_6_rp,9:g9_6_cum,8:s8_medt,8:s8_rel,10:s10_less,10:s10_max,10:s10_cum,10:s10_pg,10:s10_miss,9:n_ang,9:g9_6_pie,9:g9_6_cls,9:g9_6_mod,7:s7_360,7:b13_2,7:b13_1,7:s7_lx,9:g9_13_dia,9:n_same,9:g9_13_same,9:g9_13_cq,9:n_pab,9:n_oa,9:n_rad,10:s10_vk,10:s10_vsub,10:s10_lin_81,10:s10_combv,10:s10_ab_81,10:s10_len,10:s10_pgm,10:s10_y0,10:s10_axis,10:s10_val".split(","),km2={};KM2.forEach(function(k){km2[k]=0});var mkn=0;
  [7,8,9,10].forEach(function(g){Object.keys(GR[g].G).forEach(function(l){[1,2,3,4,5,6].forEach(function(v){if(!GR[g].G[l][v])return;for(var i=0;i<200;i++){var q;try{q=GR[g].G[l][v]()}catch(e){continue}var k=g+":"+q.kd;if(!(k in km2)||!q.fig)continue;km2[k]++;mkn++;
    var h;try{h=window.FIG.svg(q.fig)}catch(e){h=""}if(h.indexOf("<svg")<0||h.indexOf("fig-err")>=0||/NaN|undefined|Infinity/.test(h))B("KM2BAD "+k+" "+String(q.fig).slice(0,100));
    if(/\?\s*,\s*\?/.test(q.fig)&&/[Mm]\(\s*-?\d/.test(q.fig))B("KM2LEAK "+k)}})})});
  KM2.forEach(function(k){if(!km2[k])B("KM2NOFIG "+k)});print("km2 figs "+mkn+" forms "+KM2.length)}
/* 🔗 KM3 (Khmer ថ្នាក់ទី១០–១២ ← PXEN.GF.curve)៖ ទម្រង់អនុគមន៍/អាំងតេក្រាលក្នុងបញ្ជីត្រូវមានរូបយ៉ាងតិច ១ ក្នុង ២០០ ដង · រូបគូរបាន គ្មាន NaN/fig-err */
if(window.FIG){var KM3="10:s10_even,10:s10_hv,10:s10_pli,10:s10_proj_62,10:s10_sqi,11:s31_amp,11:s31_mm2,11:s31_odd,11:s31_per2,11:s31_tanp,11:s52_inc,11:s52_max,11:s52_tan,11:s53_abs,11:s53_crit,11:s53_inf,11:s53_min,11:s53_mono,11:s53_quad,12:dv_abs,12:et,12:ig_ab,12:ig_ac,12:ig_vl,12:ig_vp,12:ig_vs,12:op_drug,12:t32_dec,12:t32_minc,12:t32_profit,12:t32_slope,12:t32_tanp,12:t32_vmin,12:t41_ext,12:t42_der,12:tg_c,12:tg_l,12:tg_r,12:xt_e,12:xt_l,12:ig_exp,12:ig_poly,12:ig_trk,12:ig_inv,12:lg,12:un,12:uu,12:pf,12:bp,12:ig_bpc,12:ig_bpl,12:ig_bpe,12:ig_bps,12:ig_subs,12:ig_subx,12:ig_subl".split(","),km3={};KM3.forEach(function(k){km3[k]=0});var m3=0;
  [10,11,12].forEach(function(g){Object.keys(GR[g].G).forEach(function(l){[1,2,3,4,5,6].forEach(function(v){if(!GR[g].G[l][v])return;for(var i=0;i<200;i++){var q;try{q=GR[g].G[l][v]()}catch(e){continue}var k=g+":"+q.kd;if(!(k in km3)||!q.fig)continue;km3[k]++;m3++;
    var h;try{h=window.FIG.svg(q.fig)}catch(e){h=""}if(h.indexOf("<svg")<0||h.indexOf("fig-err")>=0||/NaN|undefined|Infinity/.test(h))B("KM3BAD "+k+" "+String(q.fig).slice(0,100))}})})});
  KM3.forEach(function(k){if(!km3[k])B("KM3NOFIG "+k)});print("km3 figs "+m3+" forms "+KM3.length)}
/* 🎯 ptmap.js (ចំណុចរង)៖ គ្រប់ kd ក្នុងម៉ាស៊ីន (កម្រិត 1,5,2,6,3) ត្រូវមានក្នុងចំណុចតែមួយ · kd ក្នុងផែនទីត្រូវមានពិតក្នុងម៉ាស៊ីន */
(function(){load("ptmap.js");
  /* ថ្នាក់ទី១១ ៖ ទម្រង់ ១១ ក្រៅកម្មវិធីសិក្សា ឬជារបស់មេរៀនផ្សេង (+ ១២ ក្នុងមេរៀន ៨១ ខាងក្រោម = ២៣) */
  /* ថ្នាក់ទី១២ ៖ ទម្រង់ ៩ ដែលគ្មានចំណុចក្នុងកម្មវិធីសិក្សា (បន្ទាត់ប៉ះ · ល្បឿន ក្នុងមេរៀន ៣២ · ផ្ទៃត្រីកោណ ក្នុង ១០២) — បញ្ជីបិទ៖ ត្រូវមានក្នុងម៉ាស៊ីន ហើយមិននៅក្នុងផែនទី */
  var FREE={"11|11":"sl","11|32":"s32_comp s32_tan","11|53":"s53_mono s53_quad s53_abs","11|82":"s82_n s82_on s82_dpt s82_dot s82_o",
    "12|32":"b32_1 t32_slope t32_tanp t32_vel tg_c tg_l tg_r op_proj","12|102":"b102_3"};
  var n=0,gap=0;Object.keys(window.PTMAP.T).forEach(function(key){var a=key.split("|"),g=+a[0],l=+a[1],G=GR[g]&&GR[g].G[l];if(!G){B("PTMAP no lesson "+key);return}
    var seen={},map={};PTMAP.list(g,l).forEach(function(r){if(!r.n)B("PTMAP noname "+key+"#"+r.k);if(!PTMAP.get(g,l,r.k))gap++;r.own.forEach(function(z){if(map[z])B("PTMAP dup "+key+" "+z);map[z]=r.k})});
    [1,5,2,6,3].forEach(function(v){if(!G[v])return;for(var i=0;i<400;i++){var q=G[v]();if(q.kd)seen[q.kd]=1}});
    /* បន្ថែម៖ បើទម្រង់ក្នុងផែនទីនៅមិនទាន់ឃើញ ចាប់ទៀតរហូតដល់ឃើញគ្រប់ (ឈប់ភ្លាមពេលគ្រប់) · ≤ ៣០០០ ដងក្នុងមួយកម្រិត ទើបរាយការណ៍ stale */
    var miss=function(){return Object.keys(map).filter(function(z){return !seen[z]})};
    [1,5,2,6,3].forEach(function(v){if(!G[v]||!miss().length)return;for(var i=0;i<3000&&miss().length;i++){var q=G[v]();if(q.kd)seen[q.kd]=1}});
    var free=FREE[key]?FREE[key].split(" "):[];free.forEach(function(z){if(map[z])B("PTMAP exception mapped "+key+" "+z);if(!seen[z])B("PTMAP exception stale "+key+" "+z)});
    Object.keys(seen).forEach(function(z){n++;if(!map[z]&&free.indexOf(z)<0)B("PTMAP unmapped "+key+" "+z)});Object.keys(map).forEach(function(z){if(!seen[z])B("PTMAP stale "+key+" "+z)})});
  /* ថ្នាក់ទី១១ មេរៀន ៨១ ៖ មិនទាន់ផ្គូផ្គង (ទម្រង់ ១២) · បញ្ជីបិទ — បន្ថែមទម្រង់ថ្មីត្រូវកែបញ្ជីនេះ */
  if(window.PTMAP.T["11|81"])B("PTMAP 11|81 should stay unmapped");
  var k81={};[1,5,2,6,3].forEach(function(v){for(var i=0;i<600;i++){var q=GR[11].G[81][v]();k81[q.kd]=1}});
  var w81="b81_1 b81_2 b81_3 s81_cd s81_cone s81_cub s81_cyl s81_lat s81_pyr s81_ratio s81_rev s81_sph";
  if(Object.keys(k81).sort().join(" ")!==w81)B("PTMAP 11|81 forms "+Object.keys(k81).sort().join(" "));
  print("ptmap forms "+n+" points without forms "+gap+" bad "+bad)})();
print("practice: grades "+Object.keys(GR).length+" made "+tot+" figs "+figN+" bad "+bad);
