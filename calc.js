/* 🧮 ម៉ាស៊ីនគិតលេខវិទ្យាសាស្ត្រ (practice.html) · គ្មាន eval() · គ្មាន CDN · ដំណើរការ Offline
   ផ្នែក ១ (CALC.evaluate) = ម៉ាស៊ីនគណនាសុទ្ធ (រវាងសញ្ញាសម្គាល់ CORE និង END · តេស្តក្នុង tests/calc.js)
   ផ្នែក ២ (CALC.mount) = ប៊ូតុងអណ្ដែត + ថតទាញឡើង · ត្រូវការ DOM តែពេលហៅ mount()
   ទង់គ្រូ៖ pcls/{កូដ}.calc (boolean) · គ្មានវាល = បើក · មានតែ false ប៉ុណ្ណោះដែលបិទ (CALC.allowed) */
(function(root){
"use strict";
/*@CORE*/
var PI=Math.PI,MAXFACT=170;
/* កំហុស៖ div0 · domain · syntax · overflow · empty */
function E(c){var e=new Error(c);e.code=c;return e}
function tokenize(s){
  s=String(s==null?"":s).replace(/[០-៩]/g,function(d){return String(d.charCodeAt(0)-0x17E0)})
    .replace(/[−–—]/g,"-").replace(/[\*·]/g,"×").replace(/\//g,"÷").replace(/,/g,".").replace(/\s+/g,"").replace(/\u03c0/g,"π");
  var t=[],i=0,m;
  while(i<s.length){
    var r=s.slice(i);
    if((m=/^(\d+\.?\d*|\.\d+)/.exec(r))){t.push({k:"n",v:parseFloat(m[1])});i+=m[1].length;if(s.charAt(i)===".")throw E("syntax");continue}
    if((m=/^(asin|acos|atan|sin|cos|tan|log|ln|sqrt|Ans|pi)/.exec(r))){t.push({k:"i",v:m[1]==="pi"?"π":m[1]});i+=m[1].length;continue}
    var c=s.charAt(i);
    if(c==="√"){t.push({k:"i",v:"sqrt"})}
    else if(c==="π"||c==="e"){t.push({k:"i",v:c})}
    else if("+-×÷^".indexOf(c)>=0){t.push({k:"o",v:c})}
    else if(c==="!"||c==="%"||c==="²"){t.push({k:"p",v:c})}
    else if(c==="("){t.push({k:"(",v:c})}
    else if(c===")"){t.push({k:")",v:c})}
    else throw E("syntax");
    i++;
  }
  return t;
}
function chk(v){if(typeof v!=="number"||v!==v)throw E("domain");if(!isFinite(v))throw E("overflow");return v}
function fact(n){if(n<0||Math.floor(n)!==n)throw E("domain");if(n>MAXFACT)throw E("overflow");var r=1;for(var i=2;i<=n;i++)r*=i;return r}
function snap(r,x){return Math.abs(r)<1e-14&&Math.abs(x)>=1e-3?0:r}
function mod(a,n){return((a%n)+n)%n}
/* ត្រីកោណមាត្រ៖ DEG ប្រើតម្លៃពិតប្រាកដនៅមុំពិសេស (sin 30° = 0.5 · cos 90° = 0) */
function sinF(x,deg){
  if(deg){var a=mod(x,360);if(a%90===0)return[0,1,0,-1][a/90];if(a===30||a===150)return .5;if(a===210||a===330)return-.5;return Math.sin(a*PI/180)}
  return snap(Math.sin(x),x)}
function cosF(x,deg){
  if(deg){var a=mod(x,360);if(a%90===0)return[1,0,-1,0][a/90];if(a===60||a===300)return .5;if(a===120||a===240)return-.5;return Math.cos(a*PI/180)}
  return snap(Math.cos(x),x)}
function tanF(x,deg){
  if(deg){var a=mod(x,180);if(a===0)return 0;if(a===90)throw E("domain");if(a===45)return 1;if(a===135)return-1;return Math.tan(a*PI/180)}
  var c=Math.cos(x);if(Math.abs(c)<1e-14)throw E("domain");return snap(Math.sin(x)/c,x)}
function inv(f,x,deg){
  if(f!=="atan"&&Math.abs(x)>1+1e-12)throw E("domain");
  if(x>1)x=1;if(x<-1)x=-1;
  var r=f==="asin"?Math.asin(x):f==="acos"?Math.acos(x):Math.atan(x);
  if(!deg)return r;
  var d=r*180/PI;
  /* មុំពិសេសឱ្យចំ (asin .5 = 30) */
  var q=Math.round(d);return Math.abs(d-q)<1e-9?q:d}
function fn(name,x,o){
  switch(name){
    case"sin":return sinF(x,o.deg);case"cos":return cosF(x,o.deg);case"tan":return tanF(x,o.deg);
    case"asin":case"acos":case"atan":return inv(name,x,o.deg);
    case"log":if(x<=0)throw E("domain");return Math.log10(x);
    case"ln":if(x<=0)throw E("domain");return Math.log(x);
    case"sqrt":if(x<0)throw E("domain");return Math.sqrt(x);
  }
  throw E("syntax");
}
function run(tokens,o){
  var i=0;
  function peek(){return tokens[i]}
  function startsPrimary(t){return t.k==="n"||t.k==="("||t.k==="i"}
  function expr(){
    var v=term(),t;
    while((t=peek())&&t.k==="o"&&(t.v==="+"||t.v==="-")){i++;var r=term();v=t.v==="+"?v+r:v-r}
    return v}
  function term(){
    var v=unary(),t;
    for(;;){
      t=peek();if(!t)break;
      if(t.k==="o"&&(t.v==="×"||t.v==="÷")){i++;var r=unary();if(t.v==="÷"){if(r===0)throw E("div0");v=v/r}else v=v*r}
      else if(startsPrimary(t)){v=v*unary()}      /* គុណបង្កប់ · 2π · 3(4+1) · 2sin(30) */
      else break}
    return chk(v)}
  function unary(){
    var t=peek();
    if(t&&t.k==="o"&&t.v==="-"){i++;return-unary()}
    if(t&&t.k==="o"&&t.v==="+"){i++;return unary()}
    return power()}
  function power(){
    var b=postfix(),t=peek();
    if(t&&t.k==="o"&&t.v==="^"){i++;var e=unary();   /* ស្វ័យគុណ​ស្ដាំ-ទៅ-ឆ្វេង · 2^-3 */
      if(b===0&&e===0)throw E("domain");
      if(b===0&&e<0)throw E("div0");
      return chk(Math.pow(b,e))}
    return b}
  function postfix(){
    var v=primary(),t;
    while((t=peek())&&t.k==="p"){i++;v=t.v==="!"?fact(v):t.v==="%"?v/100:v*v}
    return chk(v)}
  function primary(){
    var t=tokens[i++];
    if(!t)throw E("syntax");
    if(t.k==="n")return t.v;
    if(t.k==="("){var v=expr(),c=peek();if(c){if(c.k!==")")throw E("syntax");i++}return v}   /* ")" ដែលខ្វះនៅចុងបិទដោយស្វ័យប្រវត្តិ */
    if(t.k==="i"){
      if(t.v==="e")return Math.E;
      if(t.v==="π")return PI;
      if(t.v==="Ans")return o.ans||0;
      var n=peek();if(!n)throw E("syntax");
      var x;
      if(n.k==="(")x=primary();else if(n.k==="n"||(n.k==="i"))x=primary();else throw E("syntax");
      return chk(fn(t.v,x,o))}
    throw E("syntax")}
  var v=expr();
  if(i<tokens.length)throw E("syntax");
  return v}
/* ទម្រង់លទ្ធផល៖ ១២ ខ្ទង់សំខាន់ (0.1+0.2 → 0.3) · ធំ/តូចខ្លាំង → m×10^n */
function fmt(v){
  if(v===0||Math.abs(v)<1e-300)return"0";
  var r=+v.toPrecision(12),a=Math.abs(r);
  if(a>=1e12||a<1e-6){
    var p=r.toExponential(11).split("e"),m=p[0].replace(/\.?0+$/,"");
    return m+"×10^"+(+p[1])}
  return String(r)}
/* evaluate("sin(30)",{deg:true,ans:0}) → {ok,value,text} | {ok:false,err} */
function evaluate(s,o){
  o=o||{};o={deg:o.deg!==false,ans:+o.ans||0};
  try{
    var t=tokenize(s);if(!t.length)return{ok:false,err:"empty"};
    var v=run(t,o);chk(v);
    if(v===0)v=0;
    return{ok:true,value:v,text:fmt(v)}
  }catch(e){return{ok:false,err:e&&e.code||"syntax"}}}
/* ទង់គ្រូ៖ មានតែ false ច្បាស់លាស់ប៉ុណ្ណោះដែលបិទ · គ្មានវាល/មិនស្គាល់ = បើក (ត្រូវគ្នាជាមួយតំណចាស់) */
function allowed(cls){return!(cls&&cls.calc===false)}
/*@END*/

var CALC={evaluate:evaluate,fmt:fmt,tokenize:tokenize,allowed:allowed};
root.CALC=CALC;
if(typeof document==="undefined"||!document.createElement)return;

/* ===================== ផ្នែក UI ===================== */
var ST={mounted:false,open:false,allow:true,deg:true,ans:0,hasAns:false,expr:"",eq:false,el:{}};
var KEYS=[
  ["deg","DEG","fn"],["Ans","Ans","fn"],["π","π","fn"],["e","e","fn"],["bk","⌫","fn"],
  ["sin(","sin","fn"],["cos(","cos","fn"],["tan(","tan","fn"],["log(","log","fn"],["ln(","ln","fn"],
  ["asin(","sin⁻¹","fn"],["acos(","cos⁻¹","fn"],["atan(","tan⁻¹","fn"],["e^(","eˣ","fn"],["inv","1/x","fn"],
  ["²","x²","fn"],["^","xʸ","fn"],["√(","√","fn"],["!","x!","fn"],["%","%","fn"],
  ["7","7","d"],["8","8","d"],["9","9","d"],["÷","÷","op"],["C","C","clr"],
  ["4","4","d"],["5","5","d"],["6","6","d"],["×","×","op"],["(","(","fn"],
  ["1","1","d"],["2","2","d"],["3","3","d"],["-","−","op"],[")",")","fn"],
  ["0","0","d"],[".",".","d"],["+","+","op"],["=","=","eq"]
];
var TOK=/(asin\(|acos\(|atan\(|sin\(|cos\(|tan\(|log\(|ln\(|e\^\(|√\(|Ans|.)$/;
var L={km:{open:"ម៉ាស៊ីនគិតលេខ",title:"🧮 ម៉ាស៊ីនគិតលេខ",close:"បិទ",deg:"ឯកតាមុំ៖ ដឺក្រេ (DEG) ឬ រ៉ាដ្យង់ (RAD)",
    err:{div0:"កំហុស៖ ចែកនឹងសូន្យ",domain:"កំហុសគណិត",syntax:"កំហុសទម្រង់",overflow:"លទ្ធផលធំពេក"}},
  en:{open:"Calculator",title:"🧮 Calculator",close:"Close",deg:"Angle unit: degrees (DEG) or radians (RAD)",
    err:{div0:"Error: divide by 0",domain:"Math ERROR",syntax:"Syntax ERROR",overflow:"Overflow"}}};
function lg(){return ST.en&&ST.en()?L.en:L.km}
function disp(s){return s.replace(/asin\(/g,"sin⁻¹(").replace(/acos\(/g,"cos⁻¹(").replace(/atan\(/g,"tan⁻¹(").replace(/\^\(/g,"^(")}
function $c(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}

function paint(final,errCode,done){
  var x=ST.el,r=done||evaluate(ST.expr,{deg:ST.deg,ans:ST.ans});   /* done = លទ្ធផលទើបគណនា (មិនគណនាឡើងវិញដោយ Ans ថ្មី) */
  x.ex.textContent=ST.expr?disp(ST.expr):"0";x.ex.scrollLeft=x.ex.scrollWidth;
  x.deg.textContent=ST.deg?"DEG":"RAD";x.deg.setAttribute("aria-pressed",ST.deg?"true":"false");
  x.rs.className="cc-rs";
  if(errCode){x.rs.textContent=lg().err[errCode]||lg().err.syntax;x.rs.classList.add("bad")}
  else if(final&&r.ok)x.rs.textContent=r.text;
  else if(r.ok&&ST.expr&&!/^[\d.]+$/.test(ST.expr)){x.rs.textContent="= "+r.text;x.rs.classList.add("pre")}   /* ตัวอย่างសម្ងាត់ពេលវាយ */
  else x.rs.textContent="";
}
function press(k){
  var s=ST.expr;
  if(k==="deg"){ST.deg=!ST.deg;paint(false);return}
  if(k==="C"){ST.expr="";ST.eq=false;paint(false);return}
  if(k==="bk"){if(ST.eq){ST.expr="";ST.eq=false}else ST.expr=s.replace(TOK,"");paint(false);return}
  if(k==="="){
    if(!s)return;
    var r=evaluate(s,{deg:ST.deg,ans:ST.ans});
    if(r.ok){ST.ans=r.value;ST.hasAns=true;ST.eq=true;paint(true,null,r)}else paint(false,r.err);
    return}
  if(k==="inv"){ST.expr="1÷("+(ST.eq||!s?"Ans":s)+")";ST.eq=false;paint(false);return}
  var after=ST.eq;ST.eq=false;
  var isOp=/^[+\-×÷^²!%]$/.test(k);
  if(after){ST.expr=isOp?"Ans":""}                    /* ចុចសញ្ញាក្រោយ = → បន្តពីលទ្ធផល (Ans) */
  else if(!s&&isOp&&k!=="-"&&k!=="+")ST.expr=ST.hasAns?"Ans":"";
  if(!ST.expr&&(k==="²"||k==="!"||k==="%"||k==="^"||k===")"))return;
  ST.expr+=k;paint(false);
}
function place(){
  var b=ST.el.btn;if(!b)return;
  var kb=document.getElementById("kb"),h=kb&&!kb.hidden?kb.offsetHeight:0;
  b.style.bottom="calc("+(84+h)+"px + env(safe-area-inset-bottom,0px))";
}
function setOpen(v){
  if(v&&!ST.allow)return;
  ST.open=!!v;var x=ST.el;
  x.box.classList.toggle("open",ST.open);x.box.setAttribute("aria-hidden",ST.open?"false":"true");
  x.btn.hidden=!ST.allow||ST.open;
  document.body.classList.toggle("calc-open",ST.open);
  if(ST.open){paint(false);x.box.removeAttribute("inert")}else x.box.setAttribute("inert","")
}
function keydown(e){
  if(!ST.open||e.ctrlKey||e.metaKey||e.altKey)return;
  var t=e.target,tg=t&&t.tagName;if(tg==="INPUT"||tg==="TEXTAREA"||tg==="SELECT"||(t&&t.isContentEditable))return;   /* មិនបង្អាក់សិស្សវាយចម្លើយ */
  var k=e.key,m={"*":"×","/":"÷","Enter":"=","Backspace":"bk","Delete":"C","Escape":"esc"};
  if(k==="Escape"){setOpen(false);e.preventDefault();return}
  if(m[k])k=m[k];
  if(/^[0-9.+\-×÷^()!%=]$/.test(k)||k==="bk"||k==="C"){e.preventDefault();press(k)}
}
function sync(allow){
  ST.allow=allow!==false;
  if(!ST.mounted)return;
  if(!ST.allow&&ST.open)setOpen(false);
  ST.el.btn.hidden=!ST.allow||ST.open;
  ST.el.box.hidden=!ST.allow;
}
function mount(o){
  if(ST.mounted)return;
  o=o||{};ST.en=o.en;ST.mounted=true;
  var btn=$c("button","cc-fab",'<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><rect x="4" y="2.5" width="16" height="19" rx="3" fill="#fff"/><rect x="6.5" y="5" width="11" height="4.2" rx="1" fill="#2563eb"/><g fill="#2563eb"><circle cx="8.5" cy="12.6" r="1.25"/><circle cx="12" cy="12.6" r="1.25"/><circle cx="15.5" cy="12.6" r="1.25"/><circle cx="8.5" cy="16" r="1.25"/><circle cx="12" cy="16" r="1.25"/><circle cx="15.5" cy="16" r="1.25"/><circle cx="8.5" cy="19" r="1.1"/><circle cx="12" cy="19" r="1.1"/></g><rect x="14.2" y="17.9" width="2.6" height="2.2" rx="1.1" fill="#f59e0b"/></svg>');btn.type="button";btn.id="ccFab";
  var box=$c("div","cc-box");box.id="ccBox";box.setAttribute("role","dialog");box.setAttribute("aria-hidden","true");box.setAttribute("inert","");
  var hd=$c("div","cc-hd"),tt=$c("b","cc-tt"),cl=$c("button","cc-x","✕");cl.type="button";
  hd.appendChild(tt);hd.appendChild(cl);
  var scr=$c("div","cc-scr"),ex=$c("div","cc-ex","0"),rs=$c("div","cc-rs");rs.setAttribute("aria-live","polite");
  scr.appendChild(ex);scr.appendChild(rs);
  var pad=$c("div","cc-pad"),deg;
  KEYS.forEach(function(d){
    var b=$c("button","cc-k "+d[2],d[1]);b.type="button";b.dataset.k=d[0];
    if(d[0]==="=")b.classList.add("wide");
    if(d[0]==="deg")deg=b;
    pad.appendChild(b)});
  box.appendChild(hd);box.appendChild(scr);box.appendChild(pad);
  document.body.appendChild(btn);document.body.appendChild(box);
  ST.el={btn:btn,box:box,ex:ex,rs:rs,deg:deg,tt:tt,cl:cl};
  var lab=function(){var l=lg();btn.title=btn.ariaLabel=l.open;tt.textContent=l.title;cl.title=cl.ariaLabel=l.close;deg.title=l.deg};
  lab();
  btn.addEventListener("click",function(){lab();setOpen(true)});
  cl.addEventListener("click",function(){setOpen(false)});
  pad.addEventListener("mousedown",function(e){e.preventDefault()});     /* រក្សា focus ក្នុងប្រអប់ចម្លើយ */
  pad.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-k]");if(b)press(b.dataset.k)});
  document.addEventListener("keydown",keydown);
  var kb=document.getElementById("kb");
  if(kb){new MutationObserver(place).observe(kb,{attributes:true,attributeFilter:["hidden"]});if(window.ResizeObserver)new ResizeObserver(place).observe(kb)}
  window.addEventListener("resize",place);
  place();paint(false);sync(ST.allow);
}
CALC.mount=mount;CALC.sync=sync;CALC.press=press;CALC.state=ST;
})(typeof window!=="undefined"?window:this);
