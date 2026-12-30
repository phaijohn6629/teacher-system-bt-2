/* 🎮 ថ្នាក់ទី១២ · ជំពូកទី១ ចំនួនកុំផ្លិច ៖ ស្លាយអន្តរកម្ម (គ្រាប់រំកិល) + សំណួររហ័ស · ផ្ទុកបន្ទាប់ពី lessons.js
   ប្លុក {k:"ia", b:"ប្រភេទ"} ៖ ipow · calc:+−×÷ · plane · polar · pair:×÷ · rot · pow · roots · quiz:N */
(function(){
"use strict";
var LS=window.LSUM;if(!LS||!LS[12]||!LS[12][0])return;
var BL="#1f5fae",OR="#d9731a",GR="#0f6b55",RD="#b83a2e",D=Math.PI/180;
/* ---- សំណួររហ័ស ៖ [សំណួរ, [ជម្រើស], លេខចម្លើយត្រូវ, ពន្យល់] ---- */
var Q=[
 [["$i^{15}$ ស្មើប៉ុន្មាន?",["$i$","$-i$","$-1$"],1,"$15=4\\cdot3+3$ ⇒ $i^{15}=i^3=-i$"],["ចម្លាស់នៃ $z=-2+5i$ គឺ?",["$-2-5i$","$2-5i$","$2+5i$"],0,"ប្ដូរតែសញ្ញាផ្នែកនិមិត្ត"]],
 [["$(3+2i)+(1-5i)=?$",["$4+7i$","$2+7i$","$4-3i$"],2,"ពិត $3+1$ · និមិត្ត $2-5$"],["$(1+2i)(3-i)=?$",["$5+5i$","$3-2i$","$1+5i$"],0,"$3-i+6i-2i^2=5+5i$"]],
 [["$(2+3i)(2-3i)=?$",["$-5$","$13$","$4-9i$"],1,"$a^2+b^2=4+9=13$"],["$\\dfrac{2}{1+i}=?$",["$1+i$","$2-2i$","$1-i$"],2,"$\\dfrac{2(1-i)}{2}=1-i$"]],
 [["ចំណុច $M(-3,2)$ មានអាហ្វិក?",["$-3+2i$","$2-3i$","$3-2i$"],0,"$z=a+bi$ ត្រូវនឹង $M(a,b)$"],["$z$ និង $\\bar z$ ឆ្លុះគ្នាធៀបនឹង?",["អ័ក្សនិមិត្ត","អ័ក្សពិត","គល់ $O$"],1,"ផ្នែកនិមិត្តប្ដូរសញ្ញា"]],
 [["$z_A=1+i,\\ z_B=4+5i$ ៖ $AB=?$",["$7$","$\\sqrt7$","$5$"],2,"$|3+4i|=5$"],["វ៉ិចទ័ររូបភាពនៃ $z_1+z_2$ សង់តាមក្បួន?",["ប្រលេឡូក្រាម","ការ៉េ","រង្វង់"],0,"$OM_1MM_2$ ជាប្រលេឡូក្រាម"]],
 [["$|5-12i|=?$",["$17$","$13$","$7$"],1,"$\\sqrt{25+144}=13$"],["$|z_1|=2,\\ |z_2|=3$ ៖ $|z_1z_2|=?$",["$5$","$9$","$6$"],2,"$|z_1z_2|=|z_1|\\,|z_2|$"]],
 [["អាគុយម៉ង់នៃ $-2i$ គឺ?",["$-\\frac\\pi2$","$\\frac\\pi2$","$\\pi$"],0,"ចំណុចនៅលើអ័ក្សនិមិត្ត ខាងក្រោម"],["អាគុយម៉ង់នៃ $-1+i$ គឺ?",["$\\frac\\pi4$","$\\frac{3\\pi}4$","$-\\frac\\pi4$"],1,"នៅចតុកោណទី២"]],
 [["$1+i$ ជាទម្រង់ត្រីកោណមាត្រ?",["$2(\\cos\\frac\\pi4+i\\sin\\frac\\pi4)$","$\\sqrt2(\\cos\\frac\\pi3+i\\sin\\frac\\pi3)$","$\\sqrt2(\\cos\\frac\\pi4+i\\sin\\frac\\pi4)$"],2,"$r=\\sqrt2,\\ \\theta=\\frac\\pi4$"],["$z=2(\\cos\\pi+i\\sin\\pi)$ ស្មើ?",["$-2$","$2i$","$2$"],0,"$\\cos\\pi=-1,\\ \\sin\\pi=0$"]],
 [["ពេលគុណពីរចំនួនកុំផ្លិច អាគុយម៉ង់?",["គុណគ្នា","បូកគ្នា","ដកគ្នា"],1,"ម៉ូឌុលគុណ · អាគុយម៉ង់បូក"],["$r_1=2,\\theta_1=30^\\circ;\\ r_2=3,\\theta_2=60^\\circ$ ៖ $z_1z_2=?$",["$5i$","$6$","$6i$"],2,"$6(\\cos90^\\circ+i\\sin90^\\circ)=6i$"]],
 [["ពេលចែក $\\dfrac{z_1}{z_2}$ អាគុយម៉ង់?",["$\\theta_1-\\theta_2$","$\\theta_1/\\theta_2$","$\\theta_1+\\theta_2$"],0,"ម៉ូឌុលចែក · អាគុយម៉ង់ដក"],["$\\dfrac{6(\\cos90^\\circ+i\\sin90^\\circ)}{3(\\cos30^\\circ+i\\sin30^\\circ)}$ មានអាគុយម៉ង់?",["$120^\\circ$","$60^\\circ$","$3^\\circ$"],1,"$90^\\circ-30^\\circ=60^\\circ$"]],
 [["វិល $z$ មុំ $90^\\circ$ ជុំវិញ $O$ បាន?",["$-z$","$\\bar z$","$iz$"],2,"$\\cos90^\\circ+i\\sin90^\\circ=i$"],["ការវិលជុំវិញ $O$ មិនប្ដូរ?",["ម៉ូឌុល","អាគុយម៉ង់","ផ្នែកពិត"],0,"$|z'|=|z|$"]],
 [["$(1+i)^4=?$",["$4$","$-4$","$4i$"],1,"$(\\sqrt2)^4(\\cos\\pi+i\\sin\\pi)=-4$"],["$(\\cos20^\\circ+i\\sin20^\\circ)^9=?$",["$1$","$i$","$-1$"],2,"$\\cos180^\\circ+i\\sin180^\\circ=-1$"]],
 [["ឫសទី $5$ នៃ $z\\ne0$ មានប៉ុន្មាន?",["$5$","$1$","$2$"],0,"ឫសទី $n$ មាន $n$ តម្លៃ"],["ឫសការេនៃ $-9$ គឺ?",["$\\pm3$","$\\pm3i$","$\\pm9i$"],1,"$(\\pm3i)^2=-9$"]]
];
/* ---- ប្លង់កុំផ្លិច ---- */
function f(x){var v=Math.round(x*100)/100;return String(v===0?0:v).replace("-","−")}
function cx(a,b){a=Math.round(a*100)/100;b=Math.round(b*100)/100;if(!b)return f(a);var im=(Math.abs(b)===1?"":f(Math.abs(b)))+"i";return a?f(a)+(b<0?" − ":" + ")+im:(b<0?"−":"")+im}
function deg(a,b){return Math.atan2(b,a)/D}
function plane(vs,o){o=o||{};var M=1;vs.forEach(function(v){M=Math.max(M,Math.abs(v[0]),Math.abs(v[1]))});if(o.circle)M=Math.max(M,o.circle);
  M=Math.ceil(M*1.15);var u=140/M,X=function(x){return (160+x*u).toFixed(1)},Y=function(y){return (160-y*u).toFixed(1)},st=Math.max(1,Math.ceil(M/6)),s="",k;
  function line(a,b,c,d,col,w,dash){return"<line x1='"+a+"' y1='"+b+"' x2='"+c+"' y2='"+d+"' stroke='"+col+"' stroke-width='"+w+"'"+(dash?" stroke-dasharray='5 4'":"")+"/>"}
  function txt(x,y,t,col,z){return"<text x='"+x+"' y='"+y+"' font-size='"+(z||13)+"' text-anchor='middle' style='fill:"+col+"'>"+t+"</text>"}
  for(k=-Math.floor(M/st)*st;k<=M;k+=st){s+=line(X(k),10,X(k),310,"#e3e9e6",1)+line(10,Y(k),310,Y(k),"#e3e9e6",1);if(k)s+=txt(X(k),174,f(k),"#778",11)+txt(148,+Y(k)+4,f(k),"#778",11)}
  s+=line(8,160,312,160,"#333",1.6)+line(160,312,160,8,"#333",1.6)+txt(304,152,"Re","#333")+txt(176,18,"Im","#333")+txt(150,174,"O","#778");
  if(o.circle)s+="<circle cx=160 cy=160 r='"+(o.circle*u).toFixed(1)+"' fill=none stroke='#99a' stroke-dasharray='5 4'/>";
  if(o.poly)s+="<polygon points='"+vs.map(function(v){return X(v[0])+","+Y(v[1])}).join(" ")+"' fill='rgba(217,115,26,.10)' stroke='"+OR+"' stroke-width=1.5 />";
  (o.lines||[]).forEach(function(l){s+=line(X(l[0]),Y(l[1]),X(l[2]),Y(l[3]),"#889",1.4,true)});
  vs.forEach(function(v){var col=v[3]||BL,x=+X(v[0]),y=+Y(v[1]),t=Math.atan2(y-160,x-160),len=Math.hypot(x-160,y-160);
    if(len>1){s+=line(160,160,x,y,col,2.6);s+="<polygon points='"+x+","+y+" "+(x-10*Math.cos(t-.4)).toFixed(1)+","+(y-10*Math.sin(t-.4)).toFixed(1)+" "+(x-10*Math.cos(t+.4)).toFixed(1)+","+(y-10*Math.sin(t+.4)).toFixed(1)+"' fill='"+col+"'/>"}
    s+="<circle cx='"+x+"' cy='"+y+"' r=4 fill='"+col+"'/>"+txt(x+(v[0]<0?-14:14),y+(v[1]<0?16:-8),v[2],col,15)});
  return"<svg viewBox='0 0 320 320' role=img aria-label='ប្លង់កុំផ្លិច'>"+s+"</svg>"}
/* ---- ឧបករណ៍អន្តរកម្ម ៖ [គ្រាប់រំកិល [ឈ្មោះ,ស្លាក,min,max,តម្លៃដើម,step], គូរ(v)→{svg,out}] ---- */
var AB=[["a","a (ផ្នែកពិត)",-6,6,3,1],["b","b (ផ្នែកនិមិត្ត)",-6,6,2,1]];
var LAB={
 ipow:function(){return[[["n","n",0,40,5,1]],function(v){var p=[[1,0],[0,1],[-1,0],[0,-1]][v.n%4];
   return{svg:plane([[p[0],p[1],"iⁿ",RD]],{circle:1}),out:["i"+String(v.n).replace(/\d/g,function(d){return"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]})+" = "+cx(p[0],p[1]),v.n+" = 4·"+Math.floor(v.n/4)+" + "+(v.n%4),"ស្វ័យគុណកើន ១ ⇒ វិល 90°"]}}]},
 plane:function(){return[AB,function(v){var a=v.a,b=v.b,r=Math.hypot(a,b);
   return{svg:plane([[a,b,"z",BL],[a,-b,"z̄",RD],[-a,-b,"−z",OR]]),out:["z = "+cx(a,b),"z̄ = "+cx(a,-b)+" · −z = "+cx(-a,-b),"|z| = √("+(a*a+b*b)+") ≈ "+f(r),r?"arg z ≈ "+f(deg(a,b))+"°":"z = 0 គ្មានអាគុយម៉ង់"]}}]},
 calc:function(ops){return[[["a","a",-5,5,2,1],["b","b",-5,5,3,1],["c","c",-5,5,4,1],["d","d",-5,5,-1,1]],function(v,op){var a=v.a,b=v.b,c=v.c,d=v.d,x,y,m=c*c+d*d;
   if(op==="+"){x=a+c;y=b+d}else if(op==="−"){x=a-c;y=b-d}else if(op==="×"){x=a*c-b*d;y=a*d+b*c}else if(m){x=(a*c+b*d)/m;y=(b*c-a*d)/m}
   var bad=op==="÷"&&!m,vs=[[a,b,"z₁",BL],[c,d,"z₂",OR]];if(!bad)vs.push([x,y,"w",RD]);
   return{svg:plane(vs,{lines:op==="+"?[[a,b,x,y],[c,d,x,y]]:op==="−"?[[c,d,a,b]]:[]}),out:["z₁ = "+cx(a,b)+" · z₂ = "+cx(c,d),bad?"ចែកនឹង 0 មិនបាន":"w = z₁ "+op+" z₂ = "+cx(x,y),bad?"":"|w| ≈ "+f(Math.hypot(x,y))]}},ops]},
 polar:function(){return[[["r","r (ម៉ូឌុល)",1,6,4,1],["t","θ (ដឺក្រេ)",-180,180,60,15]],function(v){var a=v.r*Math.cos(v.t*D),b=v.r*Math.sin(v.t*D);
   return{svg:plane([[a,b,"z",BL]],{circle:v.r,lines:[[a,0,a,b],[0,b,a,b]]}),out:["z = "+v.r+"(cos "+f(v.t)+"° + i sin "+f(v.t)+"°)","a = r cos θ ≈ "+f(a),"b = r sin θ ≈ "+f(b),"z ≈ "+cx(a,b)]}}]},
 pair:function(ops){return[[["r","r₁",1,4,2,1],["t","θ₁",-180,180,30,15],["s","r₂",1,4,2,1],["p","θ₂",-180,180,60,15]],function(v,op){var m=op==="×"?v.r*v.s:v.r/v.s,g=op==="×"?v.t+v.p:v.t-v.p,h=((g+180)%360+360)%360-180;if(h===-180)h=180;
   return{svg:plane([[v.r*Math.cos(v.t*D),v.r*Math.sin(v.t*D),"z₁",BL],[v.s*Math.cos(v.p*D),v.s*Math.sin(v.p*D),"z₂",OR],[m*Math.cos(g*D),m*Math.sin(g*D),"w",RD]]),
     out:["w = z₁ "+op+" z₂","|w| = "+v.r+(op==="×"?" × ":" ÷ ")+v.s+" = "+f(m),"arg w = "+f(v.t)+"°"+(op==="×"?" + ":" − ")+"("+f(v.p)+"°) = "+f(g)+"°"+(h!==g?" ≡ "+f(h)+"°":"")]}},ops]},
 rot:function(){return[[AB[0],AB[1],["t","α (មុំវិល)",-180,180,90,15]],function(v){var c=Math.cos(v.t*D),s=Math.sin(v.t*D),x=v.a*c-v.b*s,y=v.a*s+v.b*c,r=Math.hypot(v.a,v.b);
   return{svg:plane([[v.a,v.b,"z",BL],[x,y,"z′",RD]],{circle:r}),out:["z = "+cx(v.a,v.b),"z′ = (cos α + i sin α)·z ≈ "+cx(x,y),"|z′| = |z| ≈ "+f(r)]}}]},
 pow:function(){return[[["r","r",0.8,1.3,1.1,0.1],["t","θ",0,90,30,15],["n","n",1,12,3,1]],function(v){var vs=[],k,m,g=v.t*v.n;
   for(k=1;k<=v.n;k++){m=Math.pow(v.r,k);vs.push([m*Math.cos(k*v.t*D),m*Math.sin(k*v.t*D),k===v.n?"zⁿ":k===1?"z":"",k===v.n?RD:"#8aa9d6"])}
   m=Math.pow(v.r,v.n);return{svg:plane(vs,{circle:1}),out:["z = "+f(v.r)+"(cos "+v.t+"° + i sin "+v.t+"°)","|zⁿ| = rⁿ ≈ "+f(m),"arg zⁿ = nθ = "+g+"°","zⁿ ≈ "+cx(m*Math.cos(g*D),m*Math.sin(g*D))]}}]},
 roots:function(){return[[["n","n (ឫសទី n)",2,8,3,1],["r","|z|",1,16,8,1],["t","arg z",-180,180,0,15]],function(v){var R=Math.pow(v.r,1/v.n),vs=[],o=["z = "+v.r+"(cos "+f(v.t)+"° + i sin "+f(v.t)+"°)","ម៉ូឌុលឫស ≈ "+f(R)+" · ឃ្លាតគ្នា "+f(360/v.n)+"°"],k,g,a,b;
   for(k=0;k<v.n;k++){g=(v.t+360*k)/v.n;a=R*Math.cos(g*D);b=R*Math.sin(g*D);vs.push([a,b,"w"+"₀₁₂₃₄₅₆₇"[k],RD]);o.push("w"+"₀₁₂₃₄₅₆₇"[k]+" ≈ "+cx(a,b))}
   return{svg:plane(vs,{circle:R,poly:v.n>2}),out:o}}]}
};
function css(){if(document.getElementById("lsiaCss"))return;var s=document.createElement("style");s.id="lsiaCss";
  s.textContent=".ls-grid2>.ls-ia{grid-column:1/-1;background:#fff;color:#1c2b27;border-color:#cfdcd6;padding:12px;font-size:clamp(16px,1.6vw,24px)}.ia-q p,.ls-ia button{font-size:1em}.ia-wrap{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:center}"+
  ".ia-wrap svg{width:min(100%,66vh,720px);height:auto;touch-action:manipulation}.ia-side{flex:1 1 260px;max-width:560px;display:grid;gap:8px}.ia-side label{display:grid;grid-template-columns:8.5em 1fr 3.2em;gap:8px;align-items:center}"+
  ".ia-side input{width:100%;accent-color:#0f6b55}.ia-ops{display:flex;gap:8px}.ls-ia button{font:inherit;border:2px solid #cfdcd6;background:#f5f7f6;color:#1c2b27;border-radius:10px;padding:8px 14px;cursor:pointer}"+
  ".ia-ops button[aria-pressed=true]{background:#0f6b55;color:#fff;border-color:#0f6b55}.ia-out{background:#eef3fb;border-radius:10px;padding:10px 14px;line-height:1.9;font-variant-numeric:tabular-nums}"+
  ".ia-q{margin-bottom:16px}.ia-q p{margin:0 0 8px;font-weight:700}.ia-ch{display:flex;flex-wrap:wrap;gap:8px}.ls-ia .ia-ch button.ok{background:#dff3e8;border-color:#0f6b55}.ls-ia .ia-ch button.no{background:#fbe9e7;border-color:#b83a2e}.ia-why{margin-top:8px;min-height:1.6em}";
  document.head.appendChild(s)}
function quiz(el,n){var qs=Q[n];el.innerHTML=qs.map(function(q,i){return"<div class=ia-q data-q="+i+"><p>"+(i+1)+". "+q[0]+"</p><div class=ia-ch>"+q[1].map(function(c,j){return"<button type=button data-c="+j+">"+c+"</button>"}).join("")+"</div><div class=ia-why aria-live=polite></div></div>"}).join("");
  el.onclick=function(e){var b=e.target.closest("[data-c]");if(!b)return;var box=b.closest("[data-q]"),q=qs[+box.dataset.q],ok=+b.dataset.c===q[2],why=box.querySelector(".ia-why");
    [].forEach.call(box.querySelectorAll("[data-c]"),function(x){x.classList.remove("ok","no")});b.classList.add(ok?"ok":"no");
    why.textContent=ok?"✅ ត្រូវ! "+q[3]:"❌ មិនទាន់ត្រូវ · សាកម្ដងទៀត";if(window.LSX)LSX.math(why)}}
function lab(el,name,arg){var d=LAB[name](arg),sl=d[0],draw=d[1],ops=d[2],op=ops?ops[0]:"",v={};
  el.innerHTML="<div class=ia-wrap><div class=ia-fig></div><div class=ia-side>"+(ops&&ops.length>1?"<div class=ia-ops>"+ops.split("").map(function(o){return"<button type=button data-op='"+o+"' aria-pressed="+(o===op)+">"+o+"</button>"}).join("")+"</div>":"")+
    sl.map(function(s){return"<label><span>"+s[1]+"</span><input type=range data-v="+s[0]+" min="+s[2]+" max="+s[3]+" step="+s[5]+" value="+s[4]+"><b></b></label>"}).join("")+"<div class=ia-out aria-live=polite></div></div></div>";
  var fig=el.querySelector(".ia-fig"),out=el.querySelector(".ia-out");fig.style.display="contents";
  function upd(){[].forEach.call(el.querySelectorAll("[data-v]"),function(i){v[i.dataset.v]=+i.value;i.nextSibling.textContent=f(+i.value)});var r=draw(v,op);fig.innerHTML=r.svg;out.innerHTML=r.out.filter(Boolean).map(function(t){return"<div>"+t+"</div>"}).join("")}
  el.oninput=upd;el.onclick=function(e){var b=e.target.closest("[data-op]");if(!b)return;op=b.dataset.op;[].forEach.call(el.querySelectorAll("[data-op]"),function(x){x.setAttribute("aria-pressed",x===b)});upd()};upd()}
function mount(root){css();[].forEach.call(root.querySelectorAll("[data-ia]"),function(el){var p=el.dataset.ia.split(":");
  if(p[0]==="quiz"){if(Q[+p[1]])quiz(el,+p[1])}else if(LAB.hasOwnProperty(p[0]))lab(el,p[0],p[1])})}
var LABS=["ipow","calc:+−×","calc:÷×","plane","calc:+−","plane","plane","polar","pair:×","pair:÷","rot","pow","roots"];
LS[12][0].ls.forEach(function(l,i){if(!LABS[i])return;
  l.s.push({h:"🎮 សាកល្បង ៖ អូសគ្រាប់រំកិល",b:[{k:"ia",h:"",b:LABS[i]}]},{h:"❓ សំណួររហ័ស",b:[{k:"ia",h:"",b:"quiz:"+i}]})});
window.LSIA={mount:mount,Q:Q,LAB:LAB};
})();
