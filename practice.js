/* ========================================================================
   🧮 ហាត់លំហាត់ (practice.html) — សិស្សហាត់តាមមេរៀន · ៣ កម្រិត · ពិនិត្យចម្លើយភ្លាម · ពានរង្វាន់
   លំហាត់បង្កើតដោយកូដ (លេខចៃដន្យ) · គ្មាន Login · មិនប្រើ Firebase · វឌ្ឍនភាពរក្សាក្នុងឧបករណ៍សិស្ស (localStorage)
   ចម្លើយ៖ លេខ · ប្រភាគ · √ · π · e · i · កន្សោមនៃ x → ពិនិត្យតាមតម្លៃគណិតវិទ្យា (មិនមែនប្រៀបធៀបអក្សរ)
   ត្រូវការ KaTeX និង fig.js
   ======================================================================== */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
/* < > ក្នុង $…$ (ឧ. $d<R$) → &lt; &gt; កុំឱ្យ Browser អានជាស្លាក HTML ហើយលុបអត្ថបទ (KaTeX អានវិញជា < >) · ស្លាកពិតក្រៅ $ មិនប៉ះ */
function mathSafe(t){return String(t==null?"":t).replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g,function(m){return m.replace(/</g,"&lt;").replace(/>/g,"&gt;")})}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function kn(n){return String(n).replace(/\d/g,function(d){return"០១២៣៤៥៦៧៨៩"[d]})}

/* =================== កន្សោមគណិត៖ AST · គណនាជាចំនួនកុំផ្លិច · LaTeX =================== */
var FN={sqrt:1,cbrt:1,qrt:1,ln:1,log:1,exp:1,sin:1,cos:1,tan:1,abs:1,arg:1};   /* cbrt = ∛ · qrt = ∜ · root(n,x) → rtN@ */
function norm(s){
  return String(s||"").replace(/[០-៩]/g,function(c){return"០១២៣៤៥៦៧៨៩".indexOf(c)})
    .replace(/[×·]/g,"*").replace(/÷/g,"/").replace(/[−–]/g,"-").replace(/√/g,"sqrt").replace(/∛/g,"cbrt").replace(/∜/g,"qrt").replace(/π/g,"pi")
    .replace(/root\s*\(\s*([0-9០-៩]+)\s*[,;]/gi,function(m,n){return"rt"+n+"@("})
    .replace(/²/g,"^2").replace(/³/g,"^3").replace(/∞/g,"inf").replace(/,/g,".").replace(/\s+/g,"").toLowerCase();
}
function parse(src){
  var s=norm(src),i=0;if(!s)throw"ទទេ";
  function atom(){
    var c=s[i];if(c==null)throw"មិនពេញលេញ";
    if(c==="("){i++;var e=expr();if(s[i]!==")")throw"ខ្វះ )";i++;return{t:"p",a:e}}
    var m=/^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));if(m){i+=m[0].length;return{t:"n",v:+m[0],s:m[0]}}
    m=/^rt(\d+)@/.exec(s.slice(i));if(m){i+=m[0].length;var ra=pow();return{t:"f",f:"rt",n:+m[1],a:ra}}   /* root(n,x) */
    m=/^[a-z]+/.exec(s.slice(i));if(!m)throw"មិនស្គាល់ «"+c+"»";
    var w=m[0];
    for(var L=w.length;L>1;L--){var f=w.slice(0,L);if(FN[f]){i+=L;var a=pow();return{t:"f",f:f,a:a}}}
    if(w.slice(0,2)==="pi"){i+=2;return{t:"c",v:Math.PI,s:"\\pi"}}
    if(w.slice(0,3)==="inf"){i+=3;return{t:"c",v:Infinity,s:"\\infty"}}
    i++;c=w[0];
    if(c==="x")return{t:"x"};
    if(c==="n")return{t:"x",n:"n"};   /* អថេរ n (ស្វ៊ីត) = x */
    if(c==="i")return{t:"i"};
    if(c==="e")return{t:"c",v:Math.E,s:"e"};
    throw"មិនស្គាល់ «"+c+"»";
  }
  function pow(){var b=atom();if(s[i]==="^"){i++;var e=unary();return{t:"^",l:b,r:e}}return b}
  function unary(){if(s[i]==="-"){i++;return{t:"neg",a:unary()}}if(s[i]==="+"){i++;return unary()}return pow()}
  function term(){
    var a=unary();
    for(;;){var c=s[i];
      if(c==="*"||c==="/"){i++;a={t:c,l:a,r:unary()};continue}
      if(c!=null&&/[0-9a-z(.]/.test(c)){a={t:"im",l:a,r:pow()};continue}
      return a}
  }
  function expr(){var a=term();while(s[i]==="+"||s[i]==="-"){var c=s[i++];a={t:c,l:a,r:term()}}return a}
  var t=expr();if(i<s.length)throw"មិនស្គាល់ «"+s[i]+"»";
  return t;
}
/* ចំនួនកុំផ្លិច [re, im] */
function C(a,b){return[a,b||0]}
function cadd(a,b){return[a[0]+b[0],a[1]+b[1]]}function csub(a,b){return[a[0]-b[0],a[1]-b[1]]}
function cmul(a,b){return[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]]}
function cdiv(a,b){var d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]}
function cabs(a){return Math.hypot(a[0],a[1])}
function cexp(a){var r=Math.exp(a[0]);return[r*Math.cos(a[1]),r*Math.sin(a[1])]}
function clog(a){return[Math.log(cabs(a)),Math.atan2(a[1],a[0])]}
function cpow(a,b){
  if(!b[1]&&Number.isInteger(b[0])&&Math.abs(b[0])<=64){var r=[1,0],n=Math.abs(b[0]);for(var k=0;k<n;k++)r=cmul(r,a);return b[0]<0?cdiv([1,0],r):r}
  if(!a[1]&&!b[1]&&a[0]>=0)return[Math.pow(a[0],b[0]),0];
  if(!a[0]&&!a[1])return[0,0];
  return cexp(cmul(b,clog(a)));
}
function real(a,f){if(Math.abs(a[1])>1e-12)return[NaN,NaN];return[f(a[0]),0]}
function ev(t,x){
  switch(t.t){
    case"n":return[t.v,0];case"c":return[t.v,0];case"x":if(x==null)throw"x";return[x,0];case"i":return[0,1];
    case"p":return ev(t.a,x);case"neg":var a=ev(t.a,x);return[-a[0],-a[1]];
    case"+":return cadd(ev(t.l,x),ev(t.r,x));case"-":return csub(ev(t.l,x),ev(t.r,x));
    case"*":case"im":return cmul(ev(t.l,x),ev(t.r,x));case"/":return cdiv(ev(t.l,x),ev(t.r,x));
    case"^":return cpow(ev(t.l,x),ev(t.r,x));
    case"f":var v=ev(t.a,x);
      switch(t.f){
        case"sqrt":return v[1]||v[0]<0?cpow(v,[.5,0]):[Math.sqrt(v[0]),0];
        case"cbrt":case"qrt":case"rt":var rn=t.f==="cbrt"?3:t.f==="qrt"?4:t.n;if(!rn)return[NaN,NaN];   /* ឫសពិត៖ ∛(-8) = -2 */
          if(!v[1]&&(v[0]>=0||rn%2))return[(v[0]<0?-1:1)*Math.pow(Math.abs(v[0]),1/rn),0];return cpow(v,[1/rn,0]);
        case"ln":return v[1]||v[0]<=0?(v[0]<=0&&!v[1]?[NaN,NaN]:clog(v)):[Math.log(v[0]),0];
        case"log":return real(v,function(u){return Math.log(u)/Math.LN10});
        case"exp":return cexp(v);case"abs":return[cabs(v),0];case"arg":return[Math.atan2(v[1],v[0]),0];
        case"sin":return real(v,Math.sin);case"cos":return real(v,Math.cos);case"tan":return real(v,Math.tan);
      }
  }
  throw"?";
}
function hasX(t){if(!t||typeof t!=="object")return false;if(t.t==="x")return true;return hasX(t.a)||hasX(t.l)||hasX(t.r)}
/* LaTeX ពី AST (សម្រាប់មើលជាមុនពេលវាយ) */
function tex(t){
  switch(t.t){
    case"n":return t.s;case"c":return t.s;case"x":return t.n||"x";case"i":return"i";
    case"p":return"\\left("+tex(t.a)+"\\right)";case"neg":return"-"+tex(t.a);
    case"+":return tex(t.l)+"+"+tex(t.r);case"-":return tex(t.l)+"-"+tex(t.r);
    case"*":return tex(t.l)+(t.r.t==="n"||t.r.t==="neg"?"\\times ":"\\cdot ")+tex(t.r);
    case"im":return tex(t.l)+(t.l.t==="n"&&t.r.t==="n"?"\\times ":" ")+tex(t.r);
    case"/":return"\\frac{"+tex(t.l.t==="p"?t.l.a:t.l)+"}{"+tex(t.r.t==="p"?t.r.a:t.r)+"}";
    case"^":return(t.l.t==="n"||t.l.t==="x"||t.l.t==="c"||t.l.t==="i"||t.l.t==="p"?tex(t.l):"{"+tex(t.l)+"}")+"^{"+tex(t.r.t==="p"?t.r.a:t.r)+"}";
    case"f":var a=t.a.t==="p"?t.a.a:t.a;
      if(t.f==="sqrt")return"\\sqrt{"+tex(a)+"}";if(t.f==="cbrt"||t.f==="qrt"||t.f==="rt")return"\\sqrt["+(t.f==="cbrt"?3:t.f==="qrt"?4:t.n)+"]{"+tex(a)+"}";if(t.f==="abs")return"\\left|"+tex(a)+"\\right|";if(t.f==="exp")return"e^{"+tex(a)+"}";
      return"\\"+(t.f==="arg"?"arg":t.f)+(t.a.t==="p"?tex(t.a):"\\,"+tex(a));
  }
  return"?";
}
var XS=[0.31,0.77,1.43,2.19,-0.53,-1.27,3.1];
function close(a,b){if(!isFinite(a[0])||!isFinite(b[0]))return a[0]===b[0]&&isFinite(a[1])===isFinite(b[1]);var d=Math.hypot(a[0]-b[0],a[1]-b[1]),s=Math.max(1,cabs(b));return d<=1e-6*s}
/* ពិនិត្យចម្លើយ៖ k = num (ចំនួន) · expr (កន្សោម x) · anti (ព្រីមីទីវ · ខុសគ្នាដោយចំនួនថេរបាន) */
function check(user,ans,k){
  var u,a;try{u=parse(user)}catch(e){return{ok:false,err:typeof e==="string"?e:"មិនត្រឹមត្រូវ"}}
  a=parse(ans);
  try{
    if(k==="num"){
      if(hasX(u))return{ok:false,err:"ចម្លើយមិនត្រូវមាន x"};
      var eu=ev(u),ea=ev(a);if(close(eu,ea))return{ok:true};
      /* ទសភាគដែលបង្គត់ត្រឹមត្រូវ (យ៉ាងតិច ២ ខ្ទង់) ឧ. 0.33 សម្រាប់ 1/3 · 1.41 សម្រាប់ √2 */
      var m=/^-?\d+\.(\d{2,})$/.exec(norm(user));
      if(m&&Math.abs(ea[1])<1e-12&&Math.abs(eu[0]-ea[0])<=0.5*Math.pow(10,-m[1].length)+1e-12)return{ok:true,approx:true};
      return{ok:false};
    }
    var n=0,x0=0.5;
    for(var j=0;j<XS.length;j++){
      var x=XS[j],ea,eu;
      try{ea=ev(a,x);if(k==="anti")ea=csub(ea,ev(a,x0))}catch(e){continue}
      if(!isFinite(ea[0])||!isFinite(ea[1]))continue;
      eu=ev(u,x);if(k==="anti")eu=csub(eu,ev(u,x0));
      if(!close(eu,ea))return{ok:false};n++;
    }
    return{ok:n>=3};
  }catch(e){return{ok:false,err:"មិនត្រឹមត្រូវ"}}
}

/* =================== ជំនួយសម្រាប់បង្កើតលំហាត់ =================== */
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function nz(a,b){var v;do{v=ri(a,b)}while(!v);return v}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=b;b=a%b;a=t}return a||1}
function fr(n,d){if(d<0){n=-n;d=-d}var g=gcd(n,d);n/=g;d/=g;return{n:n,d:d,s:d===1?String(n):n+"/"+d,t:d===1?String(n):(n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}"}}
function sg(v,first){return v<0?"-"+Math.abs(v):first?String(v):"+"+v}           /* សញ្ញា */
function co(v,s,first){if(!v)return"";var a=Math.abs(v);return(v<0?"-":first?"":"+")+(a===1&&s?"":a)+s}   /* មេគុណ​ ax */
function poly(c){var o="",n=c.length-1;c.forEach(function(v,i){var p=n-i;if(!v)return;o+=co(v,p?(p>1?"x^"+p:"x"):"",!o)||(!p?sg(v,!o):"")});return o||"0"}
function polyT(c){return poly(c).replace(/\^(\d+)/g,"^{$1}")}
function cx(a,b){if(!b)return String(a);var im=(Math.abs(b)===1?"":Math.abs(b))+"i";return a?a+(b<0?"-":"+")+im:(b<0?"-":"")+im}
function cxf(re,im){   /* re, im ជាប្រភាគ {n,d} */
  var r=re.n?re.s:"",ia=Math.abs(im.n),ip=im.n?((ia===1&&im.d===1?"":(im.d===1?ia:"("+ia+"/"+im.d+")"))+"i"):"";
  if(!ip)return re.s;return r?r+(im.n<0?"-":"+")+ip:(im.n<0?"-":"")+ip;
}
function cxT(re,im){var r=re.n?re.t:"",ia=fr(Math.abs(im.n),im.d),ip=im.n?((ia.s==="1"?"":ia.t)+"i"):"";if(!ip)return re.t;return r?r+(im.n<0?"-":"+")+ip:(im.n<0?"-":"")+ip}
/* លំហាត់មួយ៖ {q:សំណួរ(LaTeX), fig, a:[{l:ស្លាក, k, v:ចម្លើយ, t:LaTeX ចម្លើយ}], s:ដំណោះស្រាយ, mc:[ជម្រើស]} */
/* រៀបចំសញ្ញាឱ្យស្អាត ៖ 1x → x , +-3 → -3 , x--2 → x+2 , x+0 → x */
function tidy(t){return String(t)
  .replace(/(^|[^\d.,A-Za-z\\_^])1(?=x(?![a-z])|\\pi|\\alpha|\\beta)/g,"$1")
  .replace(/(\\\\|\\[gl]e)1(?=x(?![a-z]))/g,"$1")
  .replace(/([xy0-9)}])--(?=\d)/g,"$1+")
  .replace(/\+-(?=[\d\\a-z(])/g,"-")
  .replace(/([xyz]|[^\\a-z]t|[xt]\^\{?2\}?|\\dfrac\{x\}\{\d+\}|\\sqrt\{x\})\+0(?![\d.A-Za-z^{(]|\\times|\\cdot)/g,"$1")
  .replace(/=\+(?=0\$? )/g,"=")}
function tidyM(t){return String(t).replace(/\$[^$]*\$/g,tidy)}
function Q(q,a,s,fig){a.forEach(function(o){o.t=tidy(o.t)});return{q:tidyM(q),a:a,s:tidyM(s||""),fig:fig||""}}
function A(v,t,k,l){return{v:String(v),t:t==null?String(v):t,k:k||"num",l:l||""}}

/* =================== លំហាត់តាមមេរៀន (ថ្នាក់ទី១២) =================== */
var ANG0=[["pi/6","\\frac{\\pi}{6}",Math.PI/6],["pi/4","\\frac{\\pi}{4}",Math.PI/4],["pi/3","\\frac{\\pi}{3}",Math.PI/3],["pi/2","\\frac{\\pi}{2}",Math.PI/2],["2pi/3","\\frac{2\\pi}{3}",2*Math.PI/3],["3pi/4","\\frac{3\\pi}{4}",3*Math.PI/4],["5pi/6","\\frac{5\\pi}{6}",5*Math.PI/6]];
var G={};
/* ---- ១. ចំនួនកុំផ្លិច ---- */
G[11]={1:function(){
    var a=nz(-6,6),b=nz(-6,6),c=nz(-6,6),d=nz(-6,6),t=pick(["+","-","*"]),r=t==="+"?[a+c,b+d]:t==="-"?[a-c,b-d]:[a*c-b*d,a*d+b*c];
    return KQ(t==="*"?"b11_1m":"b11_1","គណនា $("+cx(a,b)+")"+(t==="*"?"(":t+"(")+cx(c,d)+")$",[A(cx(r[0],r[1]),null,"num","z =")],
      t==="*"?"$("+cx(a,b)+")("+cx(c,d)+")="+(a*c)+sg(a*d,0)+"i"+sg(b*c,0)+"i"+sg(b*d,0)+"i^2$ ដោយ $i^2=-1$ ⇒ $"+cx(r[0],r[1])+"$":"បូក/ដក ផ្នែកពិតជាមួយផ្នែកពិត និងផ្នែកនិម្មិតជាមួយផ្នែកនិម្មិត ⇒ $"+cx(r[0],r[1])+"$");
  },2:function(){
    if(Math.random()<.5){var T=pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]),sa=pick([1,-1]),sb=pick([1,-1]),a=sa*T[0],b=sb*T[1];
      return KQ("b11_2p","ចំណុច $M$ ក្នុងប្លង់កុំផ្លិចតំណាងឱ្យ $z$ ។ រក $z$ និងម៉ូឌុល $|z|$",[A(cx(a,b),null,"num","z ="),A(T[2],null,"num","|z| =")],
        "$z="+cx(a,b)+"$ · $|z|=\\sqrt{"+(a*a)+"+"+(b*b)+"}="+T[2]+"$","complex M="+a+(b<0?"":"+")+b+"i\nwindow x="+(Math.min(0,a)-1)+".."+(Math.max(0,a)+1)+" y="+(Math.min(0,b)-1)+".."+(Math.max(0,b)+1))}
    var a=nz(-5,5),b=nz(-5,5),c=nz(-4,4),d=nz(-4,4),den=c*c+d*d,re=fr(a*c+b*d,den),im=fr(b*c-a*d,den);
    return Q("សរសេរ $\\dfrac{"+cx(a,b)+"}{"+cx(c,d)+"}$ ជាទម្រង់ $a+bi$",[A(cxf(re,im),cxT(re,im),"num","z =")],
      "គុណភាគយក និងភាគបែងនឹងកុំផ្លិចឆ្លាស់ $"+cx(c,-d)+"$ ⇒ $\\dfrac{("+cx(a,b)+")("+cx(c,-d)+")}{"+den+"}="+cxT(re,im)+"$");
  },3:function(){
    if(Math.random()<.5){var p=nz(-4,4),q=ri(1,5),A0=-2*p,B0=p*p+q*q;   /* z² + A0 z + B0 = 0 → z = p ± qi */
      return Q("ដោះស្រាយ $z^2"+co(A0,"z")+sg(B0,0)+"=0$ ក្នុង $\\mathbb{C}$ ។ សរសេរឫសដែលមានផ្នែកនិម្មិតវិជ្ជមាន",[A(cx(p,q),null,"num","z₁ =")],
        "$\\Delta="+(A0*A0)+"-"+(4*B0)+"="+(-4*q*q)+"=(2"+(q>1?q:"")+"i)^2$ ⇒ $z=\\dfrac{"+(-A0)+"\\pm "+(2*q)+"i}{2}="+cx(p,q)+"$ ឬ $"+cx(p,-q)+"$","complex z1="+p+"+"+q+"i z2="+p+"-"+q+"i")}
    var P=pick([["2","pi/6","\\frac{\\pi}{6}","\\sqrt3+i"],["2","pi/3","\\frac{\\pi}{3}","1+\\sqrt3\\,i"],["2","2pi/3","\\frac{2\\pi}{3}","-1+\\sqrt3\\,i"],["2","5pi/6","\\frac{5\\pi}{6}","-\\sqrt3+i"],
      ["sqrt(2)","pi/4","\\frac{\\pi}{4}","1+i"],["sqrt(2)","3pi/4","\\frac{3\\pi}{4}","-1+i"],["4","pi/3","\\frac{\\pi}{3}","2+2\\sqrt3\\,i"],["4","pi/6","\\frac{\\pi}{6}","2\\sqrt3+2i"],["3","pi/2","\\frac{\\pi}{2}","3i"],["2","pi/4","\\frac{\\pi}{4}","\\sqrt2+\\sqrt2\\,i"]]);
    var r=ev(parse(P[0]))[0],th=ev(parse(P[1]))[0],c=r*Math.cos(th),sn=r*Math.sin(th),rt=P[0]==="sqrt(2)"?"\\sqrt2":P[0];
    return KQ("b11_3a","គេឱ្យ $z="+P[3]+"$ ។ រកម៉ូឌុល $r=|z|$ និងអាគុយម៉ង់ $\\theta$ (រ៉ាដ្យង់ ក្នុង $(0;\\pi]$)",[A(P[0],rt,"num","r ="),A(P[1],P[2],"num","θ =")],
      "$r=|z|="+rt+"$ · $\\cos\\theta=\\frac{"+(+c.toFixed(3))+"}{"+rt+"}$ និង $\\sin\\theta>0$ ⇒ $\\theta="+P[2]+"$","complex z="+c.toFixed(2)+(sn<0?"":"+")+sn.toFixed(2)+"i\ncircle O "+r.toFixed(3)+" gray\nA(1,0)\nangle A O z θ");
  }};
/* ---- ២. លីមីត ---- */
/* ---- ២. លីមីត៖ រាងកំណត់ · 0/0 · ∞/∞ · ∞−∞ · 1^∞ · ត្រីកោណមាត្រ · e^x · ln · តាងអញ្ញាត · កំណត់ប៉ារ៉ាម៉ែត្រ ----
   q.kd = ប្រភេទ (ដើម្បីកុំឱ្យប្រភេទដដែលច្រើនពេក) · ចម្លើយអនន្ត៖ សិស្សវាយ ∞ / inf / -inf */
var INF=["inf","+\\infty"],NINF=["-inf","-\\infty"];
function kx(m,v){v=v||"x";return(m===1?"":m===-1?"-":m)+v}
function ef(n){return n===0?["1","1"]:n===1?["e","e"]:["e^("+n+")","e^{"+n+"}"]}
function LQ(kd,to,e,an,sol){var q=Q("គណនា $\\displaystyle\\lim_{x\\to "+to+"}"+e+"$",[A(an[0],an[1],"num","លីមីត =")],sol);q.kd=kd;return q}
function FA(f){return[f.s,f.t]}
var TA=[["\\frac{\\pi}{6}",{sin:["1/2","\\frac12"],cos:["sqrt(3)/2","\\frac{\\sqrt3}{2}"],tan:["sqrt(3)/3","\\frac{\\sqrt3}{3}"]}],["\\frac{\\pi}{4}",{sin:["sqrt(2)/2","\\frac{\\sqrt2}{2}"],cos:["sqrt(2)/2","\\frac{\\sqrt2}{2}"],tan:["1","1"]}],
  ["\\frac{\\pi}{3}",{sin:["sqrt(3)/2","\\frac{\\sqrt3}{2}"],cos:["1/2","\\frac12"],tan:["sqrt(3)","\\sqrt3"]}],["\\pi",{sin:["0","0"],cos:["-1","-1"],tan:["0","0"]}],["0",{sin:["0","0"],cos:["1","1"],tan:["0","0"]}]];
/* កម្រិត ១ · រាងកំណត់ (ជំនួសផ្ទាល់) និងលីមីតមូលដ្ឋាន */
var LM1={
 p:function(){var a=nz(-3,3),c=[nz(-3,3),ri(-5,5),ri(-6,6)],v=c[0]*a*a+c[1]*a+c[2];return LQ("p",a,"\\left("+polyT(c)+"\\right)",[v,String(v)],"ពហុធាជាប់ ⇒ ជំនួស $x="+a+"$")},
 r:function(){var a=nz(-4,4),b=ri(-5,5),c=nz(-3,3),d=ri(-5,5),x0=ri(-3,3);while(c*x0+d===0)d++;var f=fr(a*x0+b,c*x0+d);
   return LQ("r",x0,"\\dfrac{"+polyT([a,b])+"}{"+polyT([c,d])+"}",FA(f),"ភាគបែង $\\ne0$ ត្រង់ $x="+x0+"$ ⇒ ជំនួសផ្ទាល់ $="+f.t+"$")},
 t:function(){var T=pick(TA),f=pick(["sin","cos","tan"]),v=T[1][f];return LQ("t",T[0],"\\"+f+" x",v,"$\\"+f+"$ ជាប់ ⇒ $\\"+f+" "+T[0]+"="+v[1]+"$")},
 e:function(){var a=nz(-3,3),b=ri(-3,3),x0=ri(-2,2),n=a*x0+b;return LQ("e",x0,"e^{"+polyT([a,b])+"}",ef(n),"$e^u$ ជាប់ ⇒ $e^{"+n+"}$")},
 l:function(){var k=ri(1,4),m=pick([1,2,3]);return LQ("l",k===1?"e":"e^{"+k+"}",(m===1?"":m)+"\\ln x",[String(m*k),String(m*k)],"$\\ln e^{"+k+"}="+k+"$")},
 i:function(){var a=nz(-4,4),n=pick([2,3,4]),k=ri(1,6),L=pick([
   ["+\\infty","e^{x}",INF,"$e^x\\to+\\infty$"],["-\\infty","e^{x}",["0","0"],"$e^x\\to0$"],["+\\infty","e^{-x}",["0","0"],"$e^{-x}=\\frac{1}{e^x}\\to0$"],
   ["0^{+}","\\ln x",NINF,"$\\ln x\\to-\\infty$"],["+\\infty","\\ln x",INF,"$\\ln x\\to+\\infty$"],["0^{+}","\\dfrac{"+k+"}{x}",INF,"$\\frac{"+k+"}{0^+}=+\\infty$"],["0^{-}","\\dfrac{"+k+"}{x}",NINF,"$\\frac{"+k+"}{0^-}=-\\infty$"],
   ["+\\infty","\\dfrac{"+k+"}{x^{"+n+"}}",["0","0"],"$\\frac{"+k+"}{+\\infty}=0$"],
   ["+\\infty","\\left("+polyT([a,0,ri(-5,5),1])+"\\right)",a>0?INF:NINF,"ពហុធា ⇒ តួដឺក្រេខ្ពស់បំផុត $"+kx(a,"x^3")+"$"],
   ["-\\infty","\\left("+polyT([a,0,ri(-5,5),1])+"\\right)",a>0?NINF:INF,"តួដឺក្រេខ្ពស់បំផុត $"+kx(a,"x^3")+"$ ពេល $x\\to-\\infty$"],
   ["-\\infty","\\left("+polyT([a,ri(-5,5),1])+"\\right)",a>0?INF:NINF,"តួដឺក្រេខ្ពស់បំផុត $"+kx(a,"x^2")+"$"]]);
   return LQ("i",L[0],L[1],L[2],L[3])}};
/* កម្រិត ២ · រាងមិនកំណត់ 0/0 · ∞/∞ · ∞−∞ និងលីមីតគោល */
var LM2={
 f2:function(){var a=nz(-5,5),b=nz(-4,4);return LQ("f2",a,"\\dfrac{"+polyT([1,b-a,-a*b])+"}{x"+sg(-a,0)+"}",[String(a+b),String(a+b)],"រាង $\\frac00$ ⇒ $(x"+sg(-a,0)+")(x"+sg(b,0)+")$ ⇒ $"+(a+b)+"$")},
 f3:function(){var a=nz(-3,3);return LQ("f3",a,"\\dfrac{x^3"+sg(-a*a*a,0)+"}{x"+sg(-a,0)+"}",[String(3*a*a),String(3*a*a)],"$x^3-a^3=(x-a)(x^2+ax+a^2)$ ⇒ $3a^2="+3*a*a+"$")},
 f22:function(){var a=nz(-3,3),b,c;do{b=ri(-4,4);c=ri(-4,4)}while(b===a||c===a||b===c);var f=fr(a-b,a-c);
   return LQ("f22",a,"\\dfrac{"+polyT([1,-(a+b),a*b])+"}{"+polyT([1,-(a+c),a*c])+"}",FA(f),"រាង $\\frac00$ ⇒ $\\dfrac{(x"+sg(-a,0)+")(x"+(b?sg(-b,0):"")+")}{(x"+sg(-a,0)+")(x"+(c?sg(-c,0):"")+")}$ ⇒ $"+f.t+"$")},
 cj:function(){var m=ri(1,4),k=ri(-3,5),x0=m*m-k,f=fr(1,2*m);
   return LQ("cj",x0,"\\dfrac{\\sqrt{x"+(k?sg(k,0):"")+"}-"+m+"}{x"+(x0?sg(-x0,0):"")+"}",FA(f),"គុណនឹងកន្សោមឆ្លាស់ $\\sqrt{x"+(k?sg(k,0):"")+"}+"+m+"$ ⇒ $\\frac{1}{"+(2*m)+"}$")},
 ii:function(){var p=nz(-6,6),q=nz(1,5),r=ri(-5,5),s=ri(-5,5),t=ri(0,2);
   if(t===0){var f=fr(p,q);return LQ("ii","+\\infty","\\dfrac{"+polyT([p,r,1])+"}{"+polyT([q,s,-2])+"}",FA(f),"រាង $\\frac\\infty\\infty$ · ដឺក្រេស្មើ ⇒ $\\frac{"+p+"}{"+q+"}$")}
   if(t===1)return LQ("ii","+\\infty","\\dfrac{"+polyT([p,r])+"}{"+polyT([q,s,3])+"}",["0","0"],"រាង $\\frac\\infty\\infty$ · ដឺក្រេភាគយក $<$ ភាគបែង ⇒ $0$");
   var to=pick(["+\\infty","-\\infty"]),sgn=(p/q)*(to==="+\\infty"?1:-1);
   return LQ("ii",to,"\\dfrac{"+polyT([p,0,r])+"}{"+polyT([q,s])+"}",sgn>0?INF:NINF,"ដឺក្រេភាគយក $>$ ភាគបែង ⇒ $\\frac{"+p+"x^2}{"+q+"x}=\\frac{"+p+"}{"+q+"}x$")},
 mm:function(){var a=nz(1,6),f=fr(a,2),t=ri(0,2);
   if(t===0)return LQ("mm","+\\infty","\\left(\\sqrt{x^2+"+kx(a)+"}-x\\right)",FA(f),"រាង $\\infty-\\infty$ ⇒ គុណកន្សោមឆ្លាស់ ⇒ $\\frac{"+a+"x}{\\sqrt{x^2+"+a+"x}+x}\\to"+f.t+"$");
   if(t===1)return LQ("mm","+\\infty","\\left(x-\\sqrt{x^2-"+kx(a)+"}\\right)",FA(f),"រាង $\\infty-\\infty$ ⇒ $\\frac{"+a+"x}{x+\\sqrt{x^2-"+a+"x}}\\to"+f.t+"$");
   return LQ("mm","+\\infty","\\left(\\sqrt{x+"+a+"}-\\sqrt{x}\\right)",["0","0"],"$\\frac{"+a+"}{\\sqrt{x+"+a+"}+\\sqrt x}\\to0$")},
 st:function(){var a=ri(1,6),b=ri(1,6),t=ri(0,3);
   if(t===0)return LQ("st",0,"\\dfrac{\\sin "+kx(a)+"}{"+kx(b)+"}",FA(fr(a,b)),"$\\lim_{u\\to0}\\frac{\\sin u}{u}=1$");
   if(t===1)return LQ("st",0,"\\dfrac{\\tan "+kx(a)+"}{"+kx(b)+"}",FA(fr(a,b)),"$\\lim_{u\\to0}\\frac{\\tan u}{u}=1$");
   if(t===2)return LQ("st",0,"\\dfrac{\\sin "+kx(a)+"}{\\sin "+kx(b)+"}",FA(fr(a,b)),"$\\frac{\\sin ax}{\\sin bx}=\\frac{\\sin ax}{ax}\\cdot\\frac{bx}{\\sin bx}\\cdot\\frac ab$");
   a=ri(2,6);return LQ("st",0,"\\dfrac{1-\\cos "+kx(a)+"}{x^2}",FA(fr(a*a,2)),"$1-\\cos u=2\\sin^2\\frac u2$ ⇒ $\\frac{a^2}{2}$")},
 se:function(){var a=nz(-4,5),b=nz(1,5);if(Math.random()<.6)return LQ("se",0,"\\dfrac{e^{"+kx(a)+"}-1}{"+kx(b)+"}",FA(fr(a,b)),"$\\lim_{u\\to0}\\frac{e^u-1}{u}=1$");
   var c=nz(-4,4);while(c===a)c=nz(-4,4);return LQ("se",0,"\\dfrac{e^{"+kx(a)+"}-e^{"+kx(c)+"}}{x}",[String(a-c),String(a-c)],"$\\frac{e^{ax}-1}{x}-\\frac{e^{cx}-1}{x}\\to a-c$")},
 sl:function(){var a=ri(1,5),b=ri(1,5);if(Math.random()<.65)return LQ("sl",0,"\\dfrac{\\ln(1+"+kx(a)+")}{"+kx(b)+"}",FA(fr(a,b)),"$\\lim_{u\\to0}\\frac{\\ln(1+u)}{u}=1$");
   return LQ("sl",1,"\\dfrac{\\ln x}{x-1}",["1","1"],"តាង $t=x-1$ ⇒ $\\frac{\\ln(1+t)}{t}\\to1$")}};
/* កម្រិត ៣ · 1^∞ · តាងអញ្ញាត · កំណើនប្រៀបធៀប · បន្សំ · កំណត់ប៉ារ៉ាម៉ែត្រ */
var LM3={
 o:function(){var a=nz(-3,3),b=nz(-3,3),t=ri(0,2),p=function(v){return v<0?"-":"+"};
   if(t===0)return LQ("o","+\\infty","\\left(1"+p(a)+"\\dfrac{"+Math.abs(a)+"}{x}\\right)^{"+kx(b)+"}",ef(a*b),"រាង $1^\\infty$ ⇒ $\\lim\\left(1+\\frac ax\\right)^{bx}=e^{ab}$");
   if(t===1)return LQ("o",0,"\\left(1"+p(a)+kx(Math.abs(a))+"\\right)^{\\frac{"+b+"}{x}}",ef(a*b),"រាង $1^\\infty$ ⇒ $(1+ax)^{\\frac bx}\\to e^{ab}$");
   var c=nz(-3,3);while(c===a)c=nz(-3,3);return LQ("o","+\\infty","\\left(\\dfrac{x"+sg(a,0)+"}{x"+sg(c,0)+"}\\right)^{x}",ef(a-c),"$\\frac{x+a}{x+c}=1+\\frac{a-c}{x+c}$ ⇒ រាង $1^\\infty$ ⇒ $e^{a-c}$")},
 u:function(){var a=ri(1,5),L=pick([
   [function(){return LQ("u","\\pi","\\dfrac{\\sin x}{x-\\pi}",["-1","-1"],"តាង $t=x-\\pi\\to0$ ⇒ $\\sin x=-\\sin t$ ⇒ $-1$")}],
   [function(){return LQ("u","\\frac{\\pi}{2}","\\dfrac{\\cos x}{x-\\frac{\\pi}{2}}",["-1","-1"],"តាង $t=x-\\frac\\pi2$ ⇒ $\\cos x=-\\sin t$ ⇒ $-1$")}],
   [function(){return LQ("u","+\\infty","x\\sin\\dfrac{"+a+"}{x}",[String(a),String(a)],"តាង $t=\\frac1x\\to0^+$ ⇒ $\\frac{\\sin "+a+"t}{t}\\to"+a+"$")}],
   [function(){return LQ("ue","+\\infty","x\\left(e^{\\frac{"+a+"}{x}}-1\\right)",[String(a),String(a)],"តាង $t=\\frac1x$ ⇒ $\\frac{e^{"+a+"t}-1}{t}\\to"+a+"$")}],
   [function(){return LQ("ul","+\\infty","x\\ln\\left(1+\\dfrac{"+a+"}{x}\\right)",[String(a),String(a)],"តាង $t=\\frac1x$ ⇒ $\\frac{\\ln(1+"+a+"t)}{t}\\to"+a+"$")}],
   [function(){var f=fr(1,2*a);return LQ("u",a,"\\dfrac{\\sin(x-"+a+")}{x^2-"+a*a+"}",FA(f),"តាង $t=x-"+a+"$ ⇒ $\\frac{\\sin t}{t}\\cdot\\frac{1}{x+"+a+"}\\to"+f.t+"$")}],
   [function(){return LQ("u",0,"\\dfrac{\\sin "+kx(a)+"}{\\sqrt{1+x}-1}",[String(2*a),String(2*a)],"គុណកន្សោមឆ្លាស់ ⇒ $\\frac{\\sin "+a+"x}{x}(\\sqrt{1+x}+1)\\to"+2*a+"$")}]]);return L[0]()},
 c:function(){var n=ri(1,3),k=ri(2,4),L=pick([["+\\infty","\\dfrac{e^{x}}{x^{"+n+"}}",INF,"$e^x$ កើនលឿនជាង $x^n$"],["+\\infty","\\dfrac{\\ln x}{x^{"+n+"}}",["0","0"],"$x^n$ កើនលឿនជាង $\\ln x$"],
   ["+\\infty","x^{"+n+"}e^{-x}",["0","0"],"$\\frac{x^n}{e^x}\\to0$"],["0^{+}","x\\ln x",["0","0"],"លីមីតគោល $x\\ln x\\to0$"],["-\\infty","x e^{x}",["0","0"],"លីមីតគោល $xe^x\\to0$"],
   ["+\\infty","\\dfrac{(\\ln x)^2}{x}",["0","0"],"តាង $x=t^2$ ⇒ $\\frac{4(\\ln t)^2}{t^2}=4\\left(\\frac{\\ln t}{t}\\right)^2\\to0$"],["+\\infty","\\left(e^{x}-x^{"+k+"}\\right)",INF,"$x^"+k+"\\left(\\frac{e^x}{x^"+k+"}-1\\right)\\to+\\infty$"],
   ["+\\infty","\\left(x-\\ln x\\right)",INF,"$x\\left(1-\\frac{\\ln x}{x}\\right)\\to+\\infty$"]]);return LQ(/\\ln/.test(L[1])?"cl":"ce",L[0],L[1],L[2],L[3])},
 m:function(){var a=ri(1,5),b=ri(1,5),t=ri(0,4);
   if(t===0)return LQ("m",0,"\\dfrac{1-\\cos "+kx(a)+"}{x\\sin "+kx(b)+"}",FA(fr(a*a,2*b)),"$\\frac{1-\\cos ax}{x^2}\\cdot\\frac{x}{\\sin bx}\\to\\frac{a^2}{2}\\cdot\\frac1b$");
   if(t===1)return LQ("m",0,"\\dfrac{\\tan x-\\sin x}{x^3}",FA(fr(1,2)),"$\\tan x(1-\\cos x)$ ⇒ $1\\cdot\\frac12$");
   if(t===2){while(b===a)b=ri(1,5);return LQ("m",0,"\\dfrac{\\sin "+kx(a)+"-\\sin "+kx(b)+"}{x}",[String(a-b),String(a-b)],"$\\frac{\\sin ax}{x}-\\frac{\\sin bx}{x}\\to a-b$")}
   if(t===3)return LQ("mx",0,"\\dfrac{e^{x^2}-\\cos "+kx(a)+"}{x^2}",FA(fr(2+a*a,2)),"$\\frac{e^{x^2}-1}{x^2}+\\frac{1-\\cos ax}{x^2}\\to1+\\frac{a^2}{2}$");
   return LQ("mx",0,"\\dfrac{\\ln(1+"+kx(a)+")}{\\tan "+kx(b)+"}",FA(fr(a,b)),"$\\frac{\\ln(1+ax)}{ax}\\cdot\\frac{bx}{\\tan bx}\\cdot\\frac ab$")},
 ab:function(){var r=nz(-3,3),L=nz(-5,5),a=L-2*r,b=r*r-r*L;
   var q=Q("រកចំនួនពិត $a$ និង $b$ ដែល $\\displaystyle\\lim_{x\\to "+r+"}\\dfrac{x^2+ax+b}{x"+sg(-r,0)+"}="+L+"$",[A(a,null,"num","a ="),A(b,null,"num","b =")],
     "ភាគយកត្រូវស្មើ $0$ ត្រង់ $x="+r+"$ ⇒ $"+r*r+(r<0?"":"+")+r+"a+b=0$ · លីមីត $=2("+r+")+a="+L+"$ ⇒ $a="+a+"$ , $b="+b+"$");q.kd="ab";return q}};
function lpick(P,ks){var k=pick(ks||Object.keys(P));return P[k]()}
G[22]={1:function(){return lpick(LM1)},2:function(){return lpick(LM2)},3:function(){return lpick(LM3)}};
/* ថ្នាក់ទី១១ (មិនទាន់រៀន e^x · ln · 1^∞)៖ PX.LIM11[1|2]() */
var LIM11={1:function(){return lpick(LM1,["p","r","r","t","i"])},2:function(){return lpick(LM2,["f2","f3","f22","cj","ii","mm","st","st"])}};
/* ---- ៣. ភាពជាប់ ---- */
G[23]={1:function(){var x0=nz(-3,3),m=nz(-3,3),b=ri(-4,4),y0=m*x0+b,c=nz(-3,3),a=y0-c*x0;
    return Q("រកចំនួន $a$ ដើម្បីឱ្យ $f(x)=\\begin{cases}"+co(c,"x",true)+"+a & x<"+x0+"\\\\ "+poly([m,b])+" & x\\ge "+x0+"\\end{cases}$ ជាប់ត្រង់ $x="+x0+"$",[A(a,null,"num","a =")],
      "លីមីតឆ្វេង $="+(c*x0)+"+a$ · តម្លៃ $f("+x0+")="+y0+"$ ⇒ $a="+a+"$")},
  2:function(){var a=nz(-3,3),b=nz(-3,3),v=a+b;
    return Q("អានពីក្រាប៖ គណនា $\\displaystyle\\lim_{x\\to "+a+"}f(x)$ ដែល $f(x)=\\frac{(x"+sg(-a,0)+")(x"+sg(b,0)+")}{x"+sg(-a,0)+"}$",[A(v)],"ក្រាបជាបន្ទាត់ $y=x"+sg(b,0)+"$ មានរន្ធត្រង់ $x="+a+"$ ⇒ លីមីត $="+v+"$","y=x"+(b<0?b:"+"+b)+"\nhole ("+a+","+v+")")},
  3:function(){var a=nz(-4,4);
    return Q("រក $k$ ដើម្បីឱ្យ $f(x)=\\begin{cases}\\dfrac{x^2-"+(a*a)+"}{x"+sg(-a,0)+"} & x\\ne "+a+"\\\\ k & x="+a+"\\end{cases}$ ជាប់ត្រង់ $x="+a+"$",[A(2*a,null,"num","k =")],"$\\frac{x^2-"+(a*a)+"}{x"+sg(-a,0)+"}=x"+sg(a,0)+"\\to"+(2*a)+"$ ⇒ $k="+(2*a)+"$")}};
/* ---- ១០. វ៉ិចទ័រក្នុងលំហ ---- */
function v3(v){return"("+v.join(";")+")"}
G[101]={1:function(){var u=[ri(-4,4),ri(-4,4),ri(-4,4)],v=[ri(-4,4),ri(-4,4),ri(-4,4)],d=u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
    return Q("គេឱ្យ $\\vec u"+v3(u)+"$ និង $\\vec v"+v3(v)+"$ ។ គណនា $\\vec u\\cdot\\vec v$",[A(d)],"$\\vec u\\cdot\\vec v="+u[0]+"\\cdot"+sgp(v[0])+(u[1]<0?"":"+")+u[1]+"\\cdot"+sgp(v[1])+(u[2]<0?"":"+")+u[2]+"\\cdot"+sgp(v[2])+"="+d+"$")},
  2:function(){var T=pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9]]),s=[pick([1,-1]),pick([1,-1]),pick([1,-1])],u=[T[0]*s[0],T[1]*s[1],T[2]*s[2]],v=[ri(-3,3),ri(-3,3),ri(-3,3)],w=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    return Q("គេឱ្យ $\\vec u"+v3(u)+"$ និង $\\vec v"+v3(v)+"$ ។ គណនា $|\\vec u|$ និង $\\vec u\\times\\vec v$",[A(T[3],null,"num","|u| ="),A(w[0],null,"num","x ="),A(w[1],null,"num","y ="),A(w[2],null,"num","z =")],
      "$|\\vec u|=\\sqrt{"+u.map(function(x){return x*x}).join("+")+"}="+T[3]+"$ · $\\vec u\\times\\vec v="+v3(w)+"$")},
  3:function(){var u=[nz(-3,3),nz(-3,3),nz(-3,3)],a=nz(-3,3),c=nz(-3,3),num=-(u[0]*a+u[2]*c);if(num%u[1]){u[1]=u[1]>0?1:-1;num=-(u[0]*a+u[2]*c)}var m=fr(num,u[1]);
    return Q("រក $m$ ដើម្បីឱ្យ $\\vec u"+v3(u)+"$ កែងនឹង $\\vec v("+a+";m;"+c+")$",[A(m.s,m.t,"num","m =")],"$\\vec u\\perp\\vec v\\iff\\vec u\\cdot\\vec v=0\\iff "+(u[0]*a)+sg(u[1],0)+"m"+sg(u[2]*c,0)+"=0$ ⇒ $m="+m.t+"$")}};
function sgp(v){return v<0?"("+v+")":String(v)}
/* ---- ១០.២ អនុវត្តវ៉ិចទ័រ ---- */
G[102]={1:function(){var n=[nz(-3,3),nz(-3,3),nz(-3,3)],P=[ri(-3,3),ri(-3,3),ri(-3,3)],d=-(n[0]*P[0]+n[1]*P[1]+n[2]*P[2]);
    return Q("សមីការប្លង់ $(P)$ កាត់តាម $A"+v3(P)+"$ មានវ៉ិចទ័រណរម៉ាល់ $\\vec n"+v3(n)+"$ សរសេរជា $"+co(n[0],"x",true)+co(n[1],"y")+co(n[2],"z")+"+d=0$ ។ រក $d$",[A(d,null,"num","d =")],"ជំនួស $A$ ៖ $"+(n[0]*P[0])+sg(n[1]*P[1],0)+sg(n[2]*P[2],0)+"+d=0$ ⇒ $d="+d+"$")},
  2:function(){var T=pick([[1,2,2,3],[2,3,6,7],[2,1,2,3],[1,4,8,9]]),M=[ri(-3,3),ri(-3,3),ri(-3,3)],d=ri(-6,6),num=Math.abs(T[0]*M[0]+T[1]*M[1]+T[2]*M[2]+d),f=fr(num,T[3]);
    return Q("គណនាចម្ងាយពី $M"+v3(M)+"$ ទៅប្លង់ $(P):\\ "+co(T[0],"x",true)+co(T[1],"y")+co(T[2],"z")+sg(d,0)+"=0$",[A(f.s,f.t)],"$d=\\dfrac{|"+(T[0]*M[0])+sg(T[1]*M[1],0)+sg(T[2]*M[2],0)+sg(d,0)+"|}{\\sqrt{"+(T[0]*T[0])+"+"+(T[1]*T[1])+"+"+(T[2]*T[2])+"}}="+f.t+"$")},
  3:function(){var a=ri(1,4),b=ri(1,4),c=ri(1,4),S2=a*a*b*b+b*b*c*c+a*a*c*c;
    return Q("គេឱ្យ $A("+a+";0;0)$, $B(0;"+b+";0)$, $C(0;0;"+c+")$ ។ គណនាផ្ទៃក្រឡាត្រីកោណ $ABC$",[A("sqrt("+S2+")/2","\\frac{\\sqrt{"+S2+"}}{2}")],
      "$\\vec{AB}\\times\\vec{AC}=("+(b*c)+";"+(a*c)+";"+(a*b)+")$ ⇒ $S=\\frac12|\\vec{AB}\\times\\vec{AC}|=\\frac{\\sqrt{"+S2+"}}{2}$")}};
/* ---- ៣. ដេរីវេ ---- */
G[31]={1:function(){var n=ri(2,5),a=nz(-5,5),b=ri(-6,6),c=ri(-6,6),f=co(a,"x^"+n,true)+co(b,"x")+(c?sg(c,0):""),d=co(a*n,n-1>1?"x^"+(n-1):"x",true)+(b?sg(b,0):"");
    return Q("គណនាដេរីវេ $f'(x)$ នៃ $f(x)="+f.replace(/\^(\d)/g,"^{$1}")+"$",[A(d,d.replace(/\^(\d)/g,"^{$1}"),"expr","f'(x) =")],"$(x^n)'=nx^{n-1}$ ⇒ $f'(x)="+d.replace(/\^(\d)/g,"^{$1}")+"$")},
  2:function(){var t=ri(0,2);
    if(t===0){var a=nz(-4,4),b=ri(-5,5),c=nz(-4,4),d=ri(-5,5);var e=[2*a*c,a*d+b*c];
      return Q("គណនា $f'(x)$ នៃ $f(x)=("+poly([a,b])+")("+poly([c,d])+")$",[A(poly(e),polyT(e),"expr","f'(x) =")],"$(uv)'=u'v+uv'="+a+"("+poly([c,d])+")"+(c<0?"":"+")+c+"("+poly([a,b])+")="+polyT(e)+"$")}
    if(t===1){var k=nz(2,6),f=pick(["sin","cos"]);
      return KQ("b31_2s","គណនា $f'(x)$ នៃ $f(x)=\\"+f+" "+k+"x$",[A((f==="sin"?"":"-")+k+(f==="sin"?"cos":"sin")+"("+k+"x)",(f==="sin"?"":"-")+k+"\\"+(f==="sin"?"cos":"sin")+" "+k+"x","expr","f'(x) =")],"$(\\sin u)'=u'\\cos u$ · $(\\cos u)'=-u'\\sin u$")}
    var a=nz(-3,3),b=ri(-4,4),c=nz(-3,3),d=ri(-4,4);if(a*d-b*c===0)d+=1;var x0=ri(-2,2);while(c*x0+d===0)x0++;var v=fr(a*d-b*c,(c*x0+d)*(c*x0+d));
    return Q("គណនា $f'("+x0+")$ នៃ $f(x)=\\dfrac{"+poly([a,b])+"}{"+poly([c,d])+"}$",[A(v.s,v.t)],"$f'(x)=\\dfrac{"+(a*d-b*c)+"}{("+poly([c,d])+")^2}$ ⇒ $f'("+x0+")="+v.t+"$")},
  3:function(){var t=ri(0,3),a=nz(-4,4),b=nz(-5,5),n=ri(2,5);
    if(t===0)return Q("គណនា $f'(x)$ នៃ $f(x)=("+poly([a,b])+")^{"+n+"}$",[A((n*a)+"("+poly([a,b])+")^"+(n-1),(n*a)+"("+poly([a,b])+")^{"+(n-1)+"}","expr","f'(x) =")],"$(u^n)'=nu'u^{n-1}$");
    if(t===1)return KQ("b31_3e","គណនា $f'(x)$ នៃ $f(x)=e^{"+co(a,"x",true)+sg(b,0)+"}$",[A(a+"e^("+poly([a,b])+")",a+"e^{"+polyT([a,b])+"}","expr","f'(x) =")],"$(e^u)'=u'e^u$");
    if(t===2){a=Math.abs(a);return KQ("b31_3ln","គណនា $f'(x)$ នៃ $f(x)=\\ln("+poly([a,b])+")$",[A(a+"/("+poly([a,b])+")","\\frac{"+a+"}{"+poly([a,b])+"}","expr","f'(x) =")],"$(\\ln u)'=\\frac{u'}{u}$")}
    a=Math.abs(a);return Q("គណនា $f'(x)$ នៃ $f(x)=\\sqrt{"+poly([a,Math.abs(b)])+"}$",[A(a+"/(2sqrt("+poly([a,Math.abs(b)])+"))","\\frac{"+a+"}{2\\sqrt{"+poly([a,Math.abs(b)])+"}}","expr","f'(x) =")],"$(\\sqrt u)'=\\frac{u'}{2\\sqrt u}$")}};
/* ---- ៣.២ អនុវត្តដេរីវេ ---- */
G[32]={1:function(){var a=nz(-2,2),b=ri(-4,4),c=ri(-3,3),x0=ri(-2,2),y0=a*x0*x0+b*x0+c,m=2*a*x0+b,p=y0-m*x0,f=poly([a,b,c]);
    return Q("សរសេរសមីការបន្ទាត់ប៉ះនឹងក្រាប $y="+polyT([a,b,c])+"$ ត្រង់ $x="+x0+"$ ជាទម្រង់ $y=mx+p$",[A(m,null,"num","m ="),A(p,null,"num","p =")],
      "$y'="+poly([2*a,b])+"$ ⇒ $m=y'("+x0+")="+m+"$ · $y_0="+y0+"$ ⇒ $y="+poly([m,p])+"$","y="+f+"\ntangent y="+f+" at "+x0+" red")},
  2:function(){var a=ri(1,3),k=3*a*a;
    return Q("អនុគមន៍ $f(x)=x^3-"+k+"x$ ។ រកអាប់ស៊ីសនៃចំណុចអតិបរមាធៀប និងតម្លៃអតិបរមា",[A(-a,null,"num","x ="),A(2*a*a*a,null,"num","f(x) =")],
      "$f'(x)=3x^2-"+k+"=0\\iff x=\\pm"+a+"$ · $f'$ ប្ដូរសញ្ញាពី $+$ ទៅ $-$ ត្រង់ $x=-"+a+"$ ⇒ អតិបរមា $f(-"+a+")="+(2*a*a*a)+"$","y=x^3-"+k+"x\nM(-"+a+","+(2*a*a*a)+")\nm("+a+",-"+(2*a*a*a)+")")},
  3:function(){var P=ri(3,10)*2,h=P/2;   /* ចតុកោណកែង បរិមាត្រ P → ផ្ទៃធំបំផុតពេលជាការេ */
    return Q("ចតុកោណកែងមួយមានបរិមាត្រ $"+P+"$ ។ រកផ្ទៃក្រឡាធំបំផុត",[A((h/2)*(h/2))],"បណ្ដោយ $x$ ទទឹង $"+h+"-x$ ⇒ $S=x("+h+"-x)$ · $S'="+h+"-2x=0\\iff x="+(h/2)+"$ ⇒ $S_{max}="+((h/2)*(h/2))+"$","y=x*("+h+"-x) [0,"+h+"]\nM("+(h/2)+","+((h/2)*(h/2))+")")}};
/* ---- ៤. អនុគមន៍សនិទាន ---- */
G[41]={1:function(){var a=nz(-4,4),b=ri(-5,5),c=nz(1,3),d=nz(-5,5);if(a*d===b*c)b++;var va=fr(-d,c),ha=fr(a,c);
    return Q("រកសមីការអាស៊ីមតូតឈរ $x=\\dots$ និងអាស៊ីមតូតដេក $y=\\dots$ នៃ $y=\\dfrac{"+poly([a,b])+"}{"+poly([c,d])+"}$",[A(va.s,va.t,"num","x ="),A(ha.s,ha.t,"num","y =")],
      "ភាគបែង $=0\\iff x="+va.t+"$ · $\\lim_{x\\to\\infty}y=\\frac{"+a+"}{"+c+"}="+ha.t+"$","y=("+poly([a,b])+")/("+poly([c,d])+")\nx="+(-d/c)+"\nasym y="+(a/c))},
  2:function(){var b=ri(-4,4),c=ri(-4,4),d=nz(-3,3);   /* (x²+bx+c)/(x+d) = x+(b-d) + … */
    return Q("រកអាស៊ីមតូតទ្រេត $y=mx+p$ នៃ $y=\\dfrac{"+polyT([1,b,c])+"}{x"+sg(d,0)+"}$",[A(1,null,"num","m ="),A(b-d,null,"num","p =")],"ចែកពហុធា៖ $\\dfrac{"+polyT([1,b,c])+"}{x"+sg(d,0)+"}=x"+sg(b-d,0)+"+\\dfrac{"+(c-d*(b-d))+"}{x"+sg(d,0)+"}$","y=("+poly([1,b,c])+")/(x"+sg(d,0)+")\nx="+(-d)+"\ndash y=x"+sg(b-d,0))},
  3:function(){var a=nz(-3,3),b=nz(-6,6),c=1,d=nz(-4,4);if(a*d===b*c)b++;var x0=fr(-b,a),y0=fr(b,d);
    return Q("ក្រាប $y=\\dfrac{"+poly([a,b])+"}{x"+sg(d,0)+"}$ កាត់អ័ក្ស $Ox$ ត្រង់ $x=\\dots$ និងកាត់ $Oy$ ត្រង់ $y=\\dots$",[A(x0.s,x0.t,"num","x ="),A(y0.s,y0.t,"num","y =")],"$y=0\\iff "+poly([a,b])+"=0\\iff x="+x0.t+"$ · $x=0\\Rightarrow y="+y0.t+"$","y=("+poly([a,b])+")/(x"+sg(d,0)+")\nx="+(-d)+"\nasym y="+a)}};
/* ---- ៤.២ អិចស្ប៉ូណង់ស្យែល ---- */
G[42]={1:function(){var b=pick([2,3,5]),n=ri(2,5),v=Math.pow(b,n);
    return Q("ដោះស្រាយសមីការ $"+b+"^x="+v+"$",[A(n,null,"num","x =")],"$"+v+"="+b+"^{"+n+"}$ ⇒ $x="+n+"$")},
  2:function(){var a=nz(2,4),b=nz(-6,6),c=ri(1,5);
    return Q("ដោះស្រាយ $e^{"+a+"x"+sg(b,0)+"}=e^{"+c+"}$",[A(fr(c-b,a).s,fr(c-b,a).t,"num","x =")],"$"+a+"x"+sg(b,0)+"="+c+"$ ⇒ $x="+fr(c-b,a).t+"$")},
  3:function(){var p=ri(2,5),q=ri(1,p-1);   /* (eˣ-p)(eˣ-q)=0 */
    return Q("ដោះស្រាយ $e^{2x}-"+(p+q)+"e^x+"+(p*q)+"=0$ (សរសេរឫសតូចជាមុន)",[A("ln("+q+")","\\ln "+q,"num","x₁ ="),A("ln("+p+")","\\ln "+p,"num","x₂ =")],
      "តាង $t=e^x>0$ ៖ $t^2-"+(p+q)+"t+"+(p*q)+"=0\\iff t="+q+"$ ឬ $t="+p+"$ ⇒ $x=\\ln "+q+"$ ឬ $x=\\ln "+p+"$","y=exp(2x)-"+(p+q)+"exp(x)+"+(p*q)+"\nwindow x=-2..2.5 y=-3..6")}};
/* ---- ៤.៣ លោការីត ---- */
G[43]={1:function(){var b=pick([2,3,5,10]),n=ri(-2,4);
    return Q("គណនា $\\log_{"+b+"}"+(n>=0?Math.pow(b,n):"\\frac{1}{"+Math.pow(b,-n)+"}")+"$",[A(n)],"$"+(n>=0?Math.pow(b,n):"\\frac{1}{"+Math.pow(b,-n)+"}")+"="+b+"^{"+n+"}$ ⇒ $"+n+"$")},
  2:function(){var a=ri(1,4);return Q("ដោះស្រាយ $\\ln x="+a+"$",[A("e^"+a,"e^{"+a+"}","num","x =")],"$\\ln x="+a+"\\iff x=e^{"+a+"}$","y=ln(x)\nasym y="+a)},
  3:function(){var T=pick([[2,4,2,3],[2,4,3,2],[2,8,4,5],[2,8,6,4],[2,16,8,7],[3,9,6,3],[3,3,2,1],[3,9,8,2]]),b=T[0],x=T[1],k=T[2],n=T[3];   /* x(x-k)=bⁿ */
    return Q("ដោះស្រាយ $\\log_{"+b+"} x+\\log_{"+b+"}(x-"+k+")="+n+"$",[A(x,null,"num","x =")],"លក្ខខណ្ឌ $x>"+k+"$ · $\\log_{"+b+"}[x(x-"+k+")]="+n+"\\iff x^2-"+k+"x-"+Math.pow(b,n)+"=0\\iff x="+x+"$ (ឬ $x="+(k-x)+"$ មិនយក)")}};
/* ---- ៥. អាំងតេក្រាល ---- */
/* ---- ៥. អាំងតេក្រាល៖ ព្រីមីទីវមូលដ្ឋាន · អាំងតេក្រាលកំណត់ · ប្ដូរអថេរ · ដោយផ្នែក · ផ្ទៃ ---- */
function IQ(kd,q,a,s,fig){var o=Q(q,a,s,fig);o.kd=kd;return o}
function cfT(f){return f.t==="1"?"":f.t==="-1"?"-":f.t}
var IN1={
 p:function(){var a=nz(-4,4),n=ri(1,4),b=ri(-5,5),F=fr(a,n+1),FT=cfT(F)+"x^{"+(n+1)+"}";
   return IQ("p","រកព្រីមីទីវមួយ $F(x)$ នៃ $f(x)="+co(a,n>1?"x^{"+n+"}":"x",true)+(b?sg(b,0):"")+"$",[A("("+F.s+")x^"+(n+1)+(b?sg(b,0)+"x":""),FT+(b?co(b,"x"):""),"anti","F(x) =")],"$\\int x^n dx=\\frac{x^{n+1}}{n+1}+C$")},
 inv:function(){var a=ri(1,6);return IQ("inv","រកព្រីមីទីវមួយ $F(x)$ នៃ $f(x)=\\dfrac{"+a+"}{x^2}$",[A("-"+a+"/x","-\\frac{"+a+"}{x}","anti","F(x) =")],"$\\frac{1}{x^2}=x^{-2}$ ⇒ $\\int x^{-2}dx=-\\frac1x$")},
 sq:function(){var a=ri(1,6),F=fr(2*a,3);return IQ("sq","រកព្រីមីទីវមួយ $F(x)$ នៃ $f(x)="+(a===1?"":a)+"\\sqrt{x}$",[A("("+F.s+")x^(3/2)",cfT(F)+"x\\sqrt{x}","anti","F(x) =")],"$\\sqrt x=x^{\\frac12}$ ⇒ $\\frac{x^{\\frac32}}{\\frac32}=\\frac23x\\sqrt x$")},
 tr:function(){var a=nz(-4,4),b=ri(1,5),c=Math.random()<.5,F=fr(c?a:-a,b);
   return IQ("tr","រកព្រីមីទីវមួយ $F(x)$ នៃ $f(x)="+co(a,"\\"+(c?"cos":"sin")+" "+kx(b),true)+"$",[A("("+F.s+")"+(c?"sin":"cos")+"("+b+"x)",cfT(F)+"\\"+(c?"sin":"cos")+" "+kx(b),"anti","F(x) =")],c?"$\\int\\cos bx\\,dx=\\frac1b\\sin bx$":"$\\int\\sin bx\\,dx=-\\frac1b\\cos bx$")},
 ex:function(){var a=nz(-4,4),b=nz(-3,4),F=fr(a,b);return IQ("ex","រកព្រីមីទីវមួយ $F(x)$ នៃ $f(x)="+(a===1?"":a===-1?"-":a)+"e^{"+kx(b)+"}$",[A("("+F.s+")e^("+b+"x)",cfT(F)+"e^{"+kx(b)+"}","anti","F(x) =")],"$\\int e^{bx}dx=\\frac1b e^{bx}$")},
 ln:function(){var a=nz(-5,6),b=ri(0,3);return IQ("ln","រកព្រីមីទីវមួយ $F(x)$ នៃ $f(x)=\\dfrac{"+a+"}{x"+(b?"+"+b:"")+"}$ (លើ $x>"+(-b)+"$)",[A(a+"ln(x"+(b?"+"+b:"")+")",(a===1?"":a===-1?"-":a)+"\\ln"+(b?"(x+"+b+")":" x"),"anti","F(x) =")],"$\\int\\frac{u'}{u}dx=\\ln|u|$")}};
var IN2={
 p:function(){var a=ri(0,1),b=ri(a+1,3),c=[nz(-3,3),ri(-4,4),ri(-3,3)],F=function(x){return c[0]*x*x*x/3+c[1]*x*x/2+c[2]*x},v=fr(Math.round((F(b)-F(a))*6),6);
   return IQ("p","គណនា $\\displaystyle\\int_{"+a+"}^{"+b+"}("+polyT(c)+")\\,dx$",[A(v.s,v.t)],"រកព្រីមីទីវ រួចយក $F("+b+")-F("+a+")="+v.t+"$")},
 tr:function(){var a=nz(-3,4),b=nz(-3,4),t=ri(0,1);
   if(t===0)return IQ("tr","គណនា $\\displaystyle\\int_0^{\\frac{\\pi}{2}}("+co(a,"\\cos x",true)+co(b,"\\sin x")+")\\,dx$",[A(a+b)],"$[\\,"+co(a,"\\sin x",true)+co(-b,"\\cos x")+"\\,]_0^{\\frac\\pi2}="+(a+b)+"$");
   return IQ("tr","គណនា $\\displaystyle\\int_0^{\\pi}"+(a===1?"":a===-1?"-":a)+"\\sin x\\,dx$",[A(2*a)],"$[-\\cos x]_0^\\pi=2$ ⇒ $"+2*a+"$")},
 ex:function(){var k=ri(2,6),a=ri(1,3),t=ri(0,1);
   if(t===0)return IQ("ex","គណនា $\\displaystyle\\int_0^{\\ln "+k+"}e^{x}\\,dx$",[A(k-1)],"$[e^x]_0^{\\ln "+k+"}="+k+"-1$");
   return IQ("ex","គណនា $\\displaystyle\\int_0^{1}e^{"+kx(a)+"}\\,dx$",[A("(e^"+a+"-1)/"+a,a===1?"e-1":"\\frac{e^{"+a+"}-1}{"+a+"}")],"$\\left[\\frac1{"+a+"}e^{"+a+"x}\\right]_0^1$")},
 lg:function(){var a=nz(-4,5),k=ri(1,3),t=ri(0,1);
   if(t===0)return IQ("lg","គណនា $\\displaystyle\\int_1^{"+(k===1?"e":"e^{"+k+"}")+"}\\dfrac{"+a+"}{x}\\,dx$",[A(a*k)],"$["+a+"\\ln x]_1^{e^{"+k+"}}="+a*k+"$");
   var b=ri(2,5),f=fr(b-1,b);return IQ("lg","គណនា $\\displaystyle\\int_1^{"+b+"}\\dfrac{1}{x^2}\\,dx$",[A(f.s,f.t)],"$\\left[-\\frac1x\\right]_1^{"+b+"}=1-\\frac1{"+b+"}$")},
 sq:function(){var m=ri(1,3),f=fr(2*m*m*m,3);return IQ("sq","គណនា $\\displaystyle\\int_0^{"+m*m+"}\\sqrt{x}\\,dx$",[A(f.s,f.t)],"$\\left[\\frac23x\\sqrt x\\right]_0^{"+m*m+"}="+f.t+"$")}};
var IN3={
 bp:function(){var L=pick([["\\int_0^1xe^{x}\\,dx","1","1","$u=x$ , $dv=e^xdx$ ⇒ $[xe^x-e^x]_0^1=1$"],["\\int_1^e\\ln x\\,dx","1","1","$u=\\ln x$ , $dv=dx$ ⇒ $[x\\ln x-x]_1^e=1$"],
   ["\\int_0^{\\pi}x\\sin x\\,dx","pi","\\pi","$[-x\\cos x+\\sin x]_0^\\pi=\\pi$"],["\\int_0^{\\frac{\\pi}{2}}x\\cos x\\,dx","pi/2-1","\\frac{\\pi}{2}-1","$[x\\sin x+\\cos x]_0^{\\frac\\pi2}=\\frac\\pi2-1$"],
   ["\\int_1^e x\\ln x\\,dx","(e^2+1)/4","\\frac{e^2+1}{4}","$\\left[\\frac{x^2}{2}\\ln x-\\frac{x^2}{4}\\right]_1^e$"],["\\int_0^1xe^{-x}\\,dx","1-2/e","1-\\frac{2}{e}","$[-xe^{-x}-e^{-x}]_0^1=1-\\frac2e$"]]);
   return IQ("bp","គណនាដោយប្រើអាំងតេក្រាលដោយផ្នែក $\\displaystyle "+L[0]+"$",[A(L[1],L[2])],L[3])},
 uu:function(){var k=ri(1,4),f=fr(1+k,k);return IQ("uu","គណនា $\\displaystyle\\int_0^1\\dfrac{2x}{x^2+"+k+"}\\,dx$",[A("ln("+f.s+")","\\ln"+(f.d===1?" "+f.t:f.t))],"ទម្រង់ $\\frac{u'}{u}$ ⇒ $[\\ln(x^2+"+k+")]_0^1=\\ln\\frac{"+(1+k)+"}{"+k+"}$")},
 un:function(){var n=ri(2,4),f=fr(Math.pow(2,n+1)-1,n+1);return IQ("un","គណនា $\\displaystyle\\int_0^1 2x(x^2+1)^{"+n+"}\\,dx$",[A(f.s,f.t)],"តាង $u=x^2+1$ ⇒ $\\left[\\frac{(x^2+1)^{"+(n+1)+"}}{"+(n+1)+"}\\right]_0^1="+f.t+"$")},
 sp:function(){var n=ri(1,4),t=ri(0,1);if(t===0){var f=fr(1,n+1);return IQ("sp","គណនា $\\displaystyle\\int_0^{\\frac{\\pi}{2}}\\sin^{"+n+"}x\\cos x\\,dx$",[A(f.s,f.t)],"តាង $u=\\sin x$ ⇒ $\\left[\\frac{\\sin^{"+(n+1)+"}x}{"+(n+1)+"}\\right]_0^{\\frac\\pi2}$")}
   return IQ("sp","គណនា $\\displaystyle\\int_0^{\\pi}\\sin^2x\\,dx$",[A("pi/2","\\frac{\\pi}{2}")],"$\\sin^2x=\\frac{1-\\cos2x}{2}$")},
 pf:function(){var a=ri(2,3),b=ri(a+1,5),f=fr((b-1)*(a+1),(b+1)*(a-1));return IQ("pf","គណនា $\\displaystyle\\int_{"+a+"}^{"+b+"}\\dfrac{dx}{x^2-1}$",[A("ln("+f.s+")/2","\\frac12\\ln"+(f.d===1?" "+f.t:f.t))],"$\\frac{1}{x^2-1}=\\frac12\\left(\\frac{1}{x-1}-\\frac{1}{x+1}\\right)$ ⇒ $\\frac12\\left[\\ln\\frac{x-1}{x+1}\\right]_{"+a+"}^{"+b+"}$")},
 ar:function(){var k=ri(1,4),v=fr(k*k*k,6);return IQ("ar","គណនាផ្ទៃក្រឡាដែនខណ្ឌដោយ $y="+(k===1?"":k)+"x$ និង $y=x^2$",[A(v.s,v.t)],"ចំណុចប្រសព្វ $x=0$ និង $x="+k+"$ · $S=\\int_0^{"+k+"}("+(k===1?"":k)+"x-x^2)dx="+v.t+"$","y="+k+"x\ny=x^2 red\narea y="+k+"x | y=x^2 [0,"+k+"]")}};
G[51]={1:function(){return lpick(IN1)},2:function(){return lpick(IN2)},3:function(){return lpick(IN3)}};
/* ---- ដេរីវេ៖ ផលគុណ · ផលចែក · e^x · ln · tan (បន្ថែមលើកម្រិត ៣) ---- */
var D3=[function(){var a=nz(-3,3);return KQ("b31_3e","គណនា $f'(x)$ នៃ $f(x)="+kx(a)+"e^{x}$",[A(a+"(x+1)e^x",(a===1?"":a===-1?"-":a)+"(x+1)e^{x}","expr","f'(x) =")],"$(uv)'=u'v+uv'$")},
 function(){return KQ("b31_3ln","គណនា $f'(x)$ នៃ $f(x)=x\\ln x$",[A("ln(x)+1","\\ln x+1","expr","f'(x) =")],"$(uv)'=1\\cdot\\ln x+x\\cdot\\frac1x$")},
 function(){return KQ("b31_3e","គណនា $f'(x)$ នៃ $f(x)=e^{x}\\sin x$",[A("e^x(sin(x)+cos(x))","e^x(\\sin x+\\cos x)","expr","f'(x) =")],"$(uv)'=e^x\\sin x+e^x\\cos x$")},
 function(){return KQ("b31_3ln","គណនា $f'(x)$ នៃ $f(x)=\\dfrac{\\ln x}{x}$",[A("(1-ln(x))/x^2","\\frac{1-\\ln x}{x^2}","expr","f'(x) =")],"$\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}$")},
 function(){var a=ri(2,5);return KQ("b31_3tan","គណនា $f'(x)$ នៃ $f(x)=\\tan "+a+"x$",[A(a+"/(cos("+a+"x))^2","\\frac{"+a+"}{\\cos^2"+a+"x}","expr","f'(x) =")],"$(\\tan u)'=\\frac{u'}{\\cos^2u}$")},
 function(){var a=ri(1,3);return KQ("b31_3e","គណនា $f'(x)$ នៃ $f(x)=\\dfrac{e^{x}}{x+"+a+"}$",[A("(x+"+(a-1)+")e^x/(x+"+a+")^2","\\frac{(x"+(a-1?"+"+(a-1):"")+")e^{x}}{(x+"+a+")^2}","expr","f'(x) =")],"$\\left(\\frac uv\\right)'=\\frac{e^x(x+"+a+")-e^x}{(x+"+a+")^2}$")}];
(function(){var o=G[31][3];G[31][3]=function(){return Math.random()<.5?pick(D3)():o()}})();
/* ---- បន្ថែម៖ ភាពជាប់ · e^x · ln (លាយជាមួយទម្រង់ចាស់) ---- */
function KQ(kd,q,a,s,fig){var o=Q(q,a,s,fig);o.kd=kd;return o}
function mix(g,lv,L,p){var o=g[lv];g[lv]=function(){return Math.random()<(p||.6)?pick(L)():o()}}
function lnT(f){return"\\ln"+(f.d===1?" "+f.t:f.t)}
mix(G[23],1,[
 function(){var a=nz(-3,3),b,c;do{b=ri(-4,4);c=ri(-4,4)}while(b>=c);return KQ("cz","រកតម្លៃ $x$ ដែលអនុគមន៍ $f(x)=\\dfrac{"+polyT([a,ri(-5,5)])+"}{"+polyT([1,-(b+c),b*c])+"}$ មិនជាប់ (សរសេរតម្លៃតូចជាមុន)",[A(b,null,"num","x₁ ="),A(c,null,"num","x₂ =")],"មិនជាប់ត្រង់ភាគបែង $=0$ ៖ $"+polyT([1,-(b+c),b*c])+"=0\\iff x="+b+"$ ឬ $x="+c+"$")},
 function(){var x0=nz(-2,2),m=nz(-3,3),b=ri(-4,4),y0=m*x0+b,a=y0-x0*x0;return KQ("cq","រក $a$ ដើម្បីឱ្យ $f(x)=\\begin{cases}x^2"+"+a & x<"+x0+"\\\\ "+polyT([m,b])+" & x\\ge "+x0+"\\end{cases}$ ជាប់ត្រង់ $x="+x0+"$",[A(a,null,"num","a =")],"$\\lim\\limits_{x\\to"+x0+"^-}f(x)="+x0*x0+"+a$ · $f("+x0+")="+y0+"$ ⇒ $a="+a+"$")}]);
mix(G[23],2,[
 function(){var m=ri(1,4),k=ri(-3,5),x0=m*m-k,f=fr(1,2*m);return KQ("cs","រក $k$ ដើម្បីឱ្យ $f(x)=\\begin{cases}\\dfrac{\\sqrt{x"+(k?sg(k,0):"")+"}-"+m+"}{x"+(x0?sg(-x0,0):"")+"} & x\\ne "+x0+"\\\\ k & x="+x0+"\\end{cases}$ ជាប់ត្រង់ $x="+x0+"$",[A(f.s,f.t,"num","k =")],"គុណកន្សោមឆ្លាស់ ⇒ $\\lim f(x)="+f.t+"$ ⇒ $k="+f.t+"$")},
 function(){var a=ri(2,6),t=Math.random()<.5;return KQ("ct","រក $k$ ដើម្បីឱ្យ $f(x)=\\begin{cases}\\dfrac{"+(t?"\\sin "+a+"x":"e^{"+a+"x}-1")+"}{x} & x\\ne 0\\\\ k & x=0\\end{cases}$ ជាប់ត្រង់ $x=0$",[A(a,null,"num","k =")],t?"$\\frac{\\sin ax}{x}\\to a$":"$\\frac{e^{ax}-1}{x}\\to a$")}]);
mix(G[23],3,[
 function(){var p=pick([-2,-1,1,2]),q=p+ri(1,3),a=fr(p*p-1,p),b=q*q-q;return KQ("c2","រក $a$ និង $b$ ដើម្បីឱ្យ $f(x)=\\begin{cases}ax+1 & x<"+p+"\\\\ x^2 & "+p+"\\le x\\le "+q+"\\\\ x"+"+b & x>"+q+"\\end{cases}$ ជាប់លើ $\\mathbb R$",[A(a.s,a.t,"num","a ="),A(b,null,"num","b =")],
   "ត្រង់ $x="+p+"$ ៖ $"+p+"a+1="+p*p+"$ ⇒ $a="+a.t+"$ · ត្រង់ $x="+q+"$ ៖ $"+q*q+"="+q+"+b$ ⇒ $b="+b+"$")},
 function(){var k,n;do{k=ri(3,70);n=0;while((n+1)*(n+1)*(n+1)+(n+1)<k)n++}while(n*n*n+n===k||(n+1)*(n+1)*(n+1)+n+1===k);return KQ("ci","បង្ហាញថាសមីការ $x^3+x-"+k+"=0$ មានឫសតែមួយគត់ $\\alpha$ ។ រកចំនួនគត់ $n$ ដែល $n<\\alpha<n+1$",[A(n,null,"num","n =")],"$f(x)=x^3+x-"+k+"$ កើនដាច់ខាត · $f("+n+")="+(n*n*n+n-k)+"<0$ · $f("+(n+1)+")="+((n+1)*(n+1)*(n+1)+n+1-k)+">0$ ⇒ ទ្រឹស្តីបទតម្លៃកណ្ដាល")}]);
mix(G[42],1,[
 function(){var a=nz(-4,5),b=nz(-4,5),c=nz(-4,5),n=a+b-c;return KQ("es","សម្រួល $\\dfrac{e^{"+a+"}\\cdot e^{"+b+"}}{e^{"+c+"}}=e^{k}$ ។ រក $k$",[A(n,null,"num","k =")],"$e^ae^b=e^{a+b}$ · $\\frac{e^m}{e^c}=e^{m-c}$")},
 function(){var k=ri(2,9);return KQ("el","ដោះស្រាយ $e^{x}="+k+"$",[A("ln("+k+")","\\ln "+k,"num","x =")],"$e^x=k\\iff x=\\ln k$")},
 function(){var k=ri(2,9),m=ri(1,3);return KQ("ee","គណនា $e^{"+(m===1?"":m)+"\\ln "+k+"}$",[A(Math.pow(k,m))],"$e^{m\\ln k}=k^m="+Math.pow(k,m)+"$")}]);
mix(G[42],2,[
 function(){var a=ri(1,4),b=ri(-5,5),c=ri(-4,6),f=fr(c-b,a);return KQ("ei","ដោះស្រាយវិសមីការ $e^{"+polyT([a,b])+"}>e^{"+c+"}$ ។ ចម្លើយ $x>k$ រក $k$",[A(f.s,f.t,"num","k =")],"$e^u$ កើន ⇒ $"+polyT([a,b])+">"+c+"$ ⇒ $x>"+f.t+"$")},
 function(){var a=ri(2,5),k=ri(1,6),f=fr(a+k,a);return KQ("e2","ដោះស្រាយ $"+a+"e^{x}-"+k+"="+a+"$",[A("ln("+f.s+")",lnT(f),"num","x =")],"$e^x=\\frac{"+(a+k)+"}{"+a+"}$ ⇒ $x="+lnT(f)+"$")},
 function(){var k=nz(-4,4);return KQ("e3","ដោះស្រាយ $e^{2x}=e^{x"+sg(k,0)+"}$",[A(k,null,"num","x =")],"$2x=x"+sg(k,0)+"$ ⇒ $x="+k+"$")}]);
mix(G[42],3,[
 function(){var k=ri(2,6);return KQ("em","អនុគមន៍ $f(x)=e^{x}-"+k+"x$ ។ រកតម្លៃ $x$ ដែល $f$ មានអប្បបរមា និងតម្លៃអប្បបរមា",[A("ln("+k+")","\\ln "+k,"num","x ="),A(k+"-"+k+"ln("+k+")",k+"-"+k+"\\ln "+k,"num","f_min =")],"$f'(x)=e^x-"+k+"=0\\iff x=\\ln "+k+"$ · $f(\\ln "+k+")="+k+"-"+k+"\\ln "+k+"$","y=exp(x)-"+k+"x")},
 function(){var a=nz(-3,3),b=ri(-3,3);return KQ("et","សរសេរសមីការបន្ទាត់ប៉ះក្រាប $y=e^{"+kx(a)+"}"+(b?sg(b,0):"")+"$ ត្រង់ $x=0$ ជាទម្រង់ $y=mx+p$",[A(a,null,"num","m ="),A(1+b,null,"num","p =")],"$y'="+(a===1?"":a)+"e^{"+kx(a)+"}$ ⇒ $m="+a+"$ · $y(0)="+(1+b)+"$")}]);
mix(G[43],1,[
 function(){var k=nz(-3,5);return KQ("lk","គណនា $\\ln e^{"+k+"}$",[A(k)],"$\\ln e^k=k$")},
 function(){var a=ri(2,6),b=ri(2,6);return KQ("lp","សរសេរ $\\ln "+a+"+\\ln "+b+"$ ជាទម្រង់ $\\ln m$ ។ រក $m$",[A(a*b,null,"num","m =")],"$\\ln a+\\ln b=\\ln(ab)$")},
 function(){var a=ri(1,4),b=ri(-4,4),f=fr(1-b,a);return KQ("l0","ដោះស្រាយ $\\ln("+polyT([a,b])+")=0$",[A(f.s,f.t,"num","x =")],"$\\ln u=0\\iff u=1$ ⇒ $"+polyT([a,b])+"=1$")}]);
mix(G[43],2,[
 function(){var a=ri(-3,4),k=ri(1,3);return KQ("li","ដោះស្រាយវិសមីការ $\\ln(x"+(a?sg(-a,0):"")+")<"+k+"$ ។ ចម្លើយ $\\alpha<x<\\beta$ រក $\\alpha$ និង $\\beta$",[A(a,null,"num","α ="),A("e^"+k+(a?sg(a,0):""),(k===1?"e":"e^{"+k+"}")+(a?sg(a,0):""),"num","β =")],"លក្ខខណ្ឌ $x>"+a+"$ · $\\ln$ កើន ⇒ $x"+(a?sg(-a,0):"")+"<e^{"+k+"}$")},
 function(){var p=ri(1,4),q=ri(1,4),c=p*q;return KQ("lq","ដោះស្រាយ $\\ln x+\\ln(x"+(q-p?sg(q-p,0):"")+")=\\ln "+c+"$",[A(p,null,"num","x =")],"លក្ខខណ្ឌ $x>"+Math.max(0,p-q)+"$ · $x(x"+(q-p?sg(q-p,0):"")+")="+c+"$ ⇒ $x="+p+"$ (ឫសមួយទៀត $"+(-q)+"$ មិនយក)")},
 function(){var a=ri(2,5),m=ri(2,4);return KQ("lm","សម្រួល $\\ln "+Math.pow(a,m)+"-\\ln "+a+"=k\\ln "+a+"$ ។ រក $k$",[A(m-1)],"$\\ln a^m=m\\ln a$ ⇒ $"+m+"\\ln "+a+"-\\ln "+a+"$")}]);
mix(G[43],3,[
 function(){var p=nz(-2,2),q;do{q=nz(-2,3)}while(q<=p);return KQ("l2","ដោះស្រាយ $(\\ln x)^2"+co(-(p+q),"\\ln x")+sg(p*q,0)+"=0$ (ឫសតូចជាមុន)",[A("e^("+p+")",p===1?"e":"e^{"+p+"}","num","x₁ ="),A("e^("+q+")",q===1?"e":"e^{"+q+"}","num","x₂ =")],"តាង $t=\\ln x$ ៖ $t^2"+co(-(p+q),"t")+(p*q?sg(p*q,0):"")+"=0\\iff t="+p+"$ ឬ $t="+q+"$")},
 function(){var k=ri(2,6);return KQ("lf","អនុគមន៍ $f(x)=x-"+k+"\\ln x$ ($x>0$) ។ រកតម្លៃ $x$ ដែល $f$ មានអប្បបរមា និងតម្លៃអប្បបរមា",[A(k,null,"num","x ="),A(k+"-"+k+"ln("+k+")",k+"-"+k+"\\ln "+k,"num","f_min =")],"$f'(x)=1-\\frac{"+k+"}{x}=0\\iff x="+k+"$","y=x-"+k+"ln(x)\nwindow x=0..12 y=-6..8")}]);
/* ---- ៦. សមីការឌីផេរ៉ង់ស្យែល ---- */
G[61]={1:function(){var k=nz(-3,3),c=nz(-4,4);
    return Q("ដោះស្រាយ $y'="+(k===1?"":k===-1?"-":k)+"y$ ដែល $y(0)="+c+"$ ។ សរសេរ $y$",[A(c+"e^("+k+"x)",c+"e^{"+k+"x}","expr","y =")],"ចម្លើយទូទៅ $y=Ce^{"+k+"x}$ · $y(0)=C="+c+"$")},
  2:function(){var a=nz(-3,3),b=nz(-6,6),c=ri(-3,3),p=fr(-b,a);   /* y'=ay+b, y(0)=c */
    return Q("ដោះស្រាយ $y'="+(a===1?"":a===-1?"-":a)+"y"+sg(b,0)+"$ ដែល $y(0)="+c+"$",[A("("+c+"-("+p.s+"))e^("+a+"x)+("+p.s+")",(function(){var C=fr(c*p.d-p.n,p.d);return(C.n?cfT(C)+"e^{"+kx(a)+"}":"")+(p.n?(C.n&&p.n>0?"+":"")+p.t:(C.n?"":"0"))})(),"expr","y =")],"ចម្លើយពិសេស $y_p="+p.t+"$ ⇒ $y=Ce^{"+kx(a)+"}"+(p.n<0?"":"+")+p.t+"$ · $y(0)="+c+"$ ⇒ $C="+c+"-"+(p.n<0?"("+p.t+")":p.t)+"$")},
  3:function(){var k=ri(2,4),T=ri(2,5),y0=ri(2,8)*k;
    return Q("ចំនួនបាក់តេរីកើនតាម $y'=ky$ ។ ពេល $t=0$ មាន $"+y0+"$ ហើយពេល $t="+T+"$ មាន $"+(y0*k)+"$ ។ រក $k$",[A("ln("+k+")/"+T,"\\frac{\\ln "+k+"}{"+T+"}","num","k =")],"$y="+y0+"e^{kt}$ · $"+(y0*k)+"="+y0+"e^{"+T+"k}\\iff e^{"+T+"k}="+k+"\\iff k=\\frac{\\ln "+k+"}{"+T+"}$")}};
G[62]={1:function(){var r1=nz(-4,4),r2=nz(-4,4);while(r1===r2)r2=nz(-4,4);var lo=Math.min(r1,r2),hi=Math.max(r1,r2),p=-(r1+r2),q=r1*r2;
    return Q("សមីការសម្គាល់នៃ $y''"+co(p,"y'")+co(q,"y")+"=0$ មានឫស $r_1<r_2$ ។ រក $r_1$ និង $r_2$",[A(lo,null,"num","r₁ ="),A(hi,null,"num","r₂ =")],"$r^2"+co(p,"r")+sg(q,0)+"=0\\iff r="+lo+"$ ឬ $r="+hi+"$ ⇒ $y=C_1e^{"+lo+"x}+C_2e^{"+hi+"x}$")},
  2:function(){var w=ri(1,4),A0=ri(-5,5),B=nz(-9,9),f=fr(B,w),wt=w===1?"x":w+"x";
    return Q("ដោះស្រាយ $y''"+co(w*w,"y")+"=0$ ដែល $y(0)="+A0+"$ និង $y'(0)="+B+"$ ។ ចម្លើយទូទៅមានរាង $y=A\\cos("+wt+")+B\\sin("+wt+")$ ។ រកតម្លៃ $A$ និង $B$",[A(A0,null,"num","A ="),A(f.s,f.t,"num","B =")],"$y(0)=A="+A0+"$ · $y'(x)=-"+(w===1?"":w)+"A\\sin("+wt+")+"+(w===1?"":w)+"B\\cos("+wt+")$ ⇒ $y'(0)="+w+"B="+B+"$ ⇒ $B="+f.t+"$")},
  3:function(){var r=nz(-3,3),A0=ri(1,3),B=ri(-3,3);   /* ឫសឌុប y''-2ry'+r²y=0 → (C1 + C2 x)e^{rx} */
    return Q("ដោះស្រាយ $y''"+co(-2*r,"y'")+co(r*r,"y")+"=0$ ដែល $y(0)="+A0+"$ និង $y'(0)="+B+"$",[A("("+A0+"+("+(B-r*A0)+")x)e^("+r+"x)",null,"expr","y =")],"ឫសឌុប $r="+r+"$ ⇒ $y=(C_1+C_2x)e^{"+r+"x}$ · $C_1="+A0+"$ · $C_2+"+sgp(r)+"C_1="+B+"$ ⇒ $C_2="+(B-r*A0)+"$")}};
/* ---- ៧. ប្រូបាប ---- */
function cnk(n,k){var r=1;for(var i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)}
G[71]={1:function(){var s=ri(2,12),n=0;for(var a=1;a<=6;a++)for(var b=1;b<=6;b++)if(a+b===s)n++;var f=fr(n,36);
    return Q("បោះគ្រាប់ឡុកឡាក់ពីរ។ គណនាប្រូបាបដែលផលបូកស្មើ $"+s+"$",[A(f.s,f.t,"num","P =")],"ករណីអាច $36$ · ករណីស្រប $"+n+"$ ⇒ $P=\\frac{"+n+"}{36}="+f.t+"$")},
  2:function(){var r=ri(3,7),b=ri(2,6),t=r+b,f=fr(cnk(r,2),cnk(t,2));
    return Q("ប្រអប់មានឃ្លីក្រហម $"+r+"$ និងខៀវ $"+b+"$ ។ ចាប់យកព្រមគ្នា $2$ ។ គណនាប្រូបាបដែលបានក្រហមទាំងពីរ",[A(f.s,f.t,"num","P =")],"$P=\\dfrac{C_{"+r+"}^2}{C_{"+t+"}^2}=\\dfrac{"+cnk(r,2)+"}{"+cnk(t,2)+"}="+f.t+"$")},
  3:function(){var n=ri(3,6),k=ri(1,n-1),pr=pick([[1,2],[1,3],[1,4],[2,3]]),num=cnk(n,k)*Math.pow(pr[0],k)*Math.pow(pr[1]-pr[0],n-k),den=Math.pow(pr[1],n),f=fr(num,den);
    return Q("$X\\sim B("+n+";\\frac{"+pr[0]+"}{"+pr[1]+"})$ ។ គណនា $P(X="+k+")$",[A(f.s,f.t,"num","P =")],"$P(X="+k+")=C_{"+n+"}^{"+k+"}\\left(\\frac{"+pr[0]+"}{"+pr[1]+"}\\right)^{"+k+"}\\left(\\frac{"+(pr[1]-pr[0])+"}{"+pr[1]+"}\\right)^{"+(n-k)+"}="+f.t+"$")}};
/* ---- ៨. កោនិក ---- */
G[81]={1:function(){var p=ri(1,4);
    return Q("ប៉ារ៉ាបូល $y^2="+(4*p)+"x$ ។ រកកំណុំ $F(\\dots;0)$ និងបន្ទាត់ប្រាប់ទិស $x=\\dots$",[A(p,null,"num","F: x ="),A(-p,null,"num","x =")],"$y^2=4px$ ⇒ $4p="+(4*p)+"\\Rightarrow p="+p+"$ ⇒ $F("+p+";0)$ · $x=-"+p+"$","y^2="+(4*p)+"x\nF("+p+",0)\nx=-"+p)},
  2:function(){var p=ri(1,3);
    return Q("ប៉ារ៉ាបូល $x^2="+(4*p)+"y$ ។ រកកំណុំ $F(0;\\dots)$ និងបន្ទាត់ប្រាប់ទិស $y=\\dots$",[A(p,null,"num","F: y ="),A(-p,null,"num","y =")],"$x^2=4py$ ⇒ $p="+p+"$ ⇒ $F(0;"+p+")$ · $y=-"+p+"$","x^2="+(4*p)+"y\nF(0,"+p+")\nasym y=-"+p)},
  3:function(){var h=nz(-3,3),k=nz(-3,3),p=ri(1,2);
    return Q("ប៉ារ៉ាបូល $(y"+sg(-k,0)+")^2="+(4*p)+"(x"+sg(-h,0)+")$ ។ រកកំពូល $S$ និងកំណុំ $F$",[A(h,null,"num","S: x ="),A(k,null,"num","S: y ="),A(h+p,null,"num","F: x ="),A(k,null,"num","F: y =")],"កំពូល $S("+h+";"+k+")$ · $p="+p+"$ ⇒ $F("+(h+p)+";"+k+")$","(y"+sg(-k,0)+")^2="+(4*p)+"(x"+sg(-h,0)+")\nS("+h+","+k+")\nF("+(h+p)+","+k+")")}};
var ELT=[[5,4,3],[5,3,4],[10,8,6],[13,12,5],[10,6,8]];
G[82]={1:function(){var T=pick(ELT);
    return Q("អេលីប $\\dfrac{x^2}{"+(T[0]*T[0])+"}+\\dfrac{y^2}{"+(T[1]*T[1])+"}=1$ ។ រក $a$, $b$ និង $c$",[A(T[0],null,"num","a ="),A(T[1],null,"num","b ="),A(T[2],null,"num","c =")],"$c^2=a^2-b^2="+(T[0]*T[0])+"-"+(T[1]*T[1])+"="+(T[2]*T[2])+"$ ⇒ $c="+T[2]+"$","x^2/"+(T[0]*T[0])+"+y^2/"+(T[1]*T[1])+"=1\nF1(-"+T[2]+",0)\nF2("+T[2]+",0)")},
  2:function(){var T=pick(ELT),e=fr(T[2],T[0]);
    return Q("អេលីប $\\dfrac{x^2}{"+(T[0]*T[0])+"}+\\dfrac{y^2}{"+(T[1]*T[1])+"}=1$ ។ គណនាចំណាកផ្ចិត $e$",[A(e.s,e.t,"num","e =")],"$c="+T[2]+"$ ⇒ $e=\\frac{c}{a}="+e.t+"$","x^2/"+(T[0]*T[0])+"+y^2/"+(T[1]*T[1])+"=1\nF1(-"+T[2]+",0)\nF2("+T[2]+",0)")},
  3:function(){var T=pick(ELT),fig="x^2/"+(T[1]*T[1])+"+y^2/"+(T[0]*T[0])+"=1\nF1(0,-"+T[2]+")\nF2(0,"+T[2]+")";
    return Q("អេលីបមានអ័ក្សធំលើ $Oy$ ផ្ចិត $O$ កំណុំ $F(0;\\pm"+T[2]+")$ និង $a="+T[0]+"$ ។ សរសេរ $\\dfrac{x^2}{b^2}+\\dfrac{y^2}{a^2}=1$ ៖ រក $b^2$ និង $a^2$",[A(T[1]*T[1],null,"num","b² ="),A(T[0]*T[0],null,"num","a² =")],"$b^2=a^2-c^2="+(T[0]*T[0])+"-"+(T[2]*T[2])+"="+(T[1]*T[1])+"$",fig)}};
var HYT=[[3,4,5],[4,3,5],[6,8,10],[5,12,13],[8,6,10]];
G[83]={1:function(){var T=pick(HYT);
    return Q("អ៊ីពែបូល $\\dfrac{x^2}{"+(T[0]*T[0])+"}-\\dfrac{y^2}{"+(T[1]*T[1])+"}=1$ ។ រក $c$",[A(T[2],null,"num","c =")],"$c^2=a^2+b^2="+(T[0]*T[0])+"+"+(T[1]*T[1])+"="+(T[2]*T[2])+"$ ⇒ $c="+T[2]+"$","x^2/"+(T[0]*T[0])+"-y^2/"+(T[1]*T[1])+"=1\nF1(-"+T[2]+",0)\nF2("+T[2]+",0)")},
  2:function(){var T=pick(HYT),m=fr(T[1],T[0]);
    return Q("រកមេគុណប្រាប់ទិសវិជ្ជមាន $m$ នៃអាស៊ីមតូត $y=\\pm mx$ នៃ $\\dfrac{x^2}{"+(T[0]*T[0])+"}-\\dfrac{y^2}{"+(T[1]*T[1])+"}=1$",[A(m.s,m.t,"num","m =")],"$y=\\pm\\frac{b}{a}x$ ⇒ $m="+m.t+"$","x^2/"+(T[0]*T[0])+"-y^2/"+(T[1]*T[1])+"=1\ndash y="+(T[1]/T[0])+"x\ndash y=-"+(T[1]/T[0])+"x")},
  3:function(){var T=pick(HYT),e=fr(T[2],T[0]);
    return Q("គណនាចំណាកផ្ចិត $e$ នៃ $\\dfrac{x^2}{"+(T[0]*T[0])+"}-\\dfrac{y^2}{"+(T[1]*T[1])+"}=1$",[A(e.s,e.t,"num","e =")],"$c="+T[2]+"$ ⇒ $e=\\frac ca="+e.t+"$","x^2/"+(T[0]*T[0])+"-y^2/"+(T[1]*T[1])+"=1\nF1(-"+T[2]+",0)\nF2("+T[2]+",0)")}};

/* ---- បន្ថែម៖ កុំផ្លិច · ED · ប្រូបាប · កោនិក · វ៉ិចទ័រ (លាយជាមួយទម្រង់ចាស់) ---- */
var TRI=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]],TRI3=[[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[2,1,2,3]];
function sc(v){return v?sg(v,0):""}
function lnr(c,k){return c?c+co(k,"t"):co(k,"t",true)}
function sqS(n){var k=1,r=n;for(var f=2;f*f<=r;f++)while(r%(f*f)===0){r/=f*f;k*=f}return r===1?[String(k),String(k)]:[(k>1?k:"")+"sqrt("+r+")",(k>1?k:"")+"\\sqrt{"+r+"}"]}
function sgn3(t){return t.map(function(v){return Math.random()<.5?-v:v})}
function cxs(re,im){return cx(re,im)}   /* ចម្លើយកុំផ្លិច (ចំនួនគត់) ជាអត្ថបទ "a+bi" អានបាន */
mix(G[11],1,[
 function(){var T=pick(TRI),a=T[0]*(Math.random()<.5?-1:1),b=T[1]*(Math.random()<.5?-1:1);if(Math.random()<.5){var t=a;a=b;b=t}return KQ("zm","គណនាម៉ូឌុល $|z|$ នៃ $z="+cx(a,b)+"$",[A(T[2],null,"num","|z| =")],"$|z|=\\sqrt{"+a*a+"+"+b*b+"}="+T[2]+"$")},
 function(){var n=ri(5,2025),r=n%4,V=[["1","1"],["i","i"],["-1","-1"],["-i","-i"]][r];return KQ("zi","គណនា $i^{"+n+"}$",[A(V[0],V[1])],"$i^4=1$ · $"+n+"=4\\cdot"+Math.floor(n/4)+"+"+r+"$ ⇒ $i^{"+r+"}="+V[1]+"$")},
 function(){var a=ri(-5,5),b=ri(-5,5),p=nz(-4,4),q=nz(-4,4);return KQ("zx","រកចំនួនពិត $x$ និង $y$ ដែល $(x"+sg(p,0)+")+(y"+sg(q,0)+")i="+cx(a,b)+"$",[A(a-p,null,"num","x ="),A(b-q,null,"num","y =")],"ផ្ទឹមផ្នែកពិត និងផ្នែកនិមិត្ត")}]);
mix(G[11],2,[
 function(){var p=ri(-4,4),q=nz(-4,4),a=nz(-3,3),b=nz(-3,3),c=a*p-b*q,d=a*q+b*p;return KQ("ze","ដោះស្រាយក្នុង $\\mathbb C$ ៖ $("+cx(a,b)+")z="+cx(c,d)+"$",[A(cx(p,q),cx(p,q),"num","z =")],"$z=\\dfrac{"+cx(c,d)+"}{"+cx(a,b)+"}$ គុណនឹងកុំផ្លិចឆ្លាស់")},
 function(){var p=nz(-3,3),q=ri(1,4),b=-2*p,c=p*p+q*q;return KQ("zq","ដោះស្រាយក្នុង $\\mathbb C$ ៖ $z^2"+co(b,"z")+"+"+c+"=0$ (សរសេរឫសដែលមានផ្នែកនិមិត្តអវិជ្ជមានជាមុន)",[A(cx(p,-q),null,"num","z₁ ="),A(cx(p,q),null,"num","z₂ =")],"$\\Delta="+(b*b-4*c)+"=("+2*q+"i)^2$ ⇒ $z="+p+"\\pm "+(q===1?"":q)+"i$")},
 function(){var T=pick(TRI),U=pick(TRI);return KQ("zp","គេឱ្យ $z_1="+cx(T[0],T[1])+"$ និង $z_2="+cx(U[1],-U[0])+"$ ។ គណនា $|z_1z_2|$",[A(T[2]*U[2])],"$|z_1z_2|=|z_1||z_2|="+T[2]+"\\times"+U[2]+"$")}]);
mix(G[11],3,[
 function(){var L=pick([["\\frac{\\pi}{3}","1+sqrt(3)i","1+i\\sqrt3"],["\\frac{\\pi}{6}","sqrt(3)+i","\\sqrt3+i"],["\\frac{2\\pi}{3}","-1+sqrt(3)i","-1+i\\sqrt3"],["-\\frac{\\pi}{3}","1-sqrt(3)i","1-i\\sqrt3"],["\\frac{5\\pi}{6}","-sqrt(3)+i","-\\sqrt3+i"],["\\frac{\\pi}{2}","2i","2i"]]);
   return KQ("zt","សរសេរ $z=2\\left(\\cos"+L[0]+"+i\\sin"+L[0]+"\\right)$ ជាទម្រង់ពិជគណិត",[A(L[1],L[2],"num","z =")],"គណនា $\\cos$ និង $\\sin$ នៃមុំពិសេស រួចគុណនឹង $2$")},
 function(){var L=pick([["1+i",2,"2i","2i"],["1+i",4,"-4","-4"],["1+i",6,"-8i","-8i"],["1+i",8,"16","16"],["1-i",4,"-4","-4"],["1+\\sqrt3 i",3,"-8","-8"],["1+\\sqrt3 i",6,"64","64"],["\\sqrt3+i",6,"-64","-64"],["\\sqrt3+i",3,"8i","8i"]]);
   return KQ("zd","ប្រើរូបមន្តដឺម័រ គណនា $("+L[0]+")^{"+L[1]+"}$",[A(L[2],L[3])],"សរសេរជាទម្រង់ត្រីកោណមាត្រ រួច $[r(\\cos\\theta+i\\sin\\theta)]^n=r^n(\\cos n\\theta+i\\sin n\\theta)$")},
 function(){var p=ri(1,4),q=nz(-4,4),a=p*p-q*q,b=2*p*q;return KQ("zr","រកចំនួនកុំផ្លិច $z$ ដែលមានផ្នែកពិតវិជ្ជមាន ហើយ $z^2="+cx(a,b)+"$",[A(cx(p,q),null,"num","z =")],"តាង $z=x+yi$ ៖ $x^2-y^2="+a+"$ , $2xy="+b+"$ , $x^2+y^2="+(p*p+q*q)+"$")}]);
mix(G[61],1,[function(){var a=nz(-3,3),b=ri(-4,4),c=ri(-3,3),F=fr(a,2);return KQ("d1","រកចម្លើយនៃ $y'="+polyT([a,b])+"$ ដែល $y(0)="+c+"$",[A("("+F.s+")x^2"+(b?sg(b,0)+"x":"")+sg(c,0),cfT(F)+"x^2"+(b?co(b,"x"):"")+(c?sg(c,0):""),"expr","y =")],"$y=\\int("+polyT([a,b])+")dx+C$ · $C=y(0)="+c+"$")}]);
mix(G[61],2,[function(){var a=-ri(1,4),b=nz(-8,8),f=fr(-b,a);return KQ("d2","អនុគមន៍ $y$ ផ្ទៀងផ្ទាត់ $y'="+a+"y"+sg(b,0)+"$ ។ គណនា $\\displaystyle\\lim_{x\\to+\\infty}y(x)$",[A(f.s,f.t,"num","lim =")],"$y=Ce^{"+a+"x}"+(f.n<0?"":"+")+f.t+"$ · $e^{"+a+"x}\\to0$ ⇒ $"+f.t+"$")}]);
mix(G[61],3,[function(){var T=ri(2,10),k=pick([2,3,4]);return KQ("d3","ចំនួនមួយកើនតាម $y'=ky$ ហើយកើនដល់ $"+k+"$ ដងក្នុងរយៈពេល $"+T+"$ ម៉ោង ។ រក $k$",[A("ln("+k+")/"+T,"\\frac{\\ln "+k+"}{"+T+"}","num","k =")],"$y=y_0e^{kt}$ · $e^{"+T+"k}="+k+"$ ⇒ $k=\\frac{\\ln "+k+"}{"+T+"}$")}]);
mix(G[62],1,[function(){var r=nz(-4,4);return KQ("e1","សមីការ $y''"+co(-2*r,"y'")+co(r*r,"y")+"=0$ មានសមីការសម្គាល់ដែលមានឫសឌុប ។ រកឫសនោះ",[A(r,null,"num","r =")],"$r^2"+co(-2*r,"r")+"+"+r*r+"=(r"+sg(-r,0)+")^2$")}]);
mix(G[62],2,[function(){var al=ri(-3,3),be=ri(1,4);return KQ("e2","ចម្លើយទូទៅនៃ $y''"+co(-2*al,"y'")+co(al*al+be*be,"y")+"=0$ មានរាង $y=e^{\\alpha x}(A\\cos\\beta x+B\\sin\\beta x)$ ($\\beta>0$) ។ រក $\\alpha$ និង $\\beta$",[A(al,null,"num","α ="),A(be,null,"num","β =")],"$\\Delta="+(4*al*al-4*(al*al+be*be))+"<0$ ⇒ $r="+al+"\\pm "+(be===1?"":be)+"i$")}]);
mix(G[62],3,[function(){var r1,r2;do{r1=nz(-4,3);r2=nz(-4,3)}while(r1===r2);var C1=nz(-3,3),C2=nz(-3,3),y0=C1+C2,y1=r1*C1+r2*C2,p=-(r1+r2),q=r1*r2,s=Math.max(r1,r2),t=Math.min(r1,r2),Cs=s===r1?C1:C2,Ct=s===r1?C2:C1;
   return KQ("e3","រកចម្លើយនៃ $y''"+co(p,"y'")+co(q,"y")+"=0$ ដែល $y(0)="+y0+"$ , $y'(0)="+y1+"$ ។ សរសេរ $y=C_1e^{"+kx(s)+"}+C_2e^{"+kx(t)+"}$ រក $C_1, C_2$",[A(Cs,null,"num","C₁ ="),A(Ct,null,"num","C₂ =")],"$C_1+C_2="+y0+"$ , $"+s+"C_1"+(t<0?"":"+")+t+"C_2="+y1+"$")}]);
mix(G[71],1,[
 function(){var n=ri(5,10),k=ri(2,4);return KQ("pc","គណនា $C_{"+n+"}^{"+k+"}$",[A(cnk(n,k))],"$C_n^k=\\frac{n!}{k!(n-k)!}$")},
 function(){var n=ri(5,9),k=ri(2,3),v=1;for(var i=0;i<k;i++)v*=n-i;return KQ("pa","គណនា $A_{"+n+"}^{"+k+"}$ (ចម្លាស់)",[A(v)],"$A_n^k=\\frac{n!}{(n-k)!}$")},
 function(){var n=pick([3,4]),k=ri(0,n),f=fr(cnk(n,k),Math.pow(2,n));return KQ("pk","បោះកាក់ $"+n+"$ ដង ។ គណនាប្រូបាបដែលចេញមុខ $"+k+"$ ដងគត់",[A(f.s,f.t)],"$\\frac{C_{"+n+"}^{"+k+"}}{2^{"+n+"}}$")}]);
mix(G[71],2,[
 function(){var r=ri(3,7),b=ri(3,7),N=r+b,f=fr(cnk(r,2)+cnk(b,2),cnk(N,2));return KQ("ps","ប្រអប់មានឃ្លីក្រហម $"+r+"$ និងខៀវ $"+b+"$ ។ ចាប់ $2$ គ្រាប់ព្រមគ្នា ។ គណនាប្រូបាបដែលបានពណ៌ដូចគ្នា",[A(f.s,f.t)],"$\\frac{C_{"+r+"}^2+C_{"+b+"}^2}{C_{"+N+"}^2}$")},
 function(){var r=ri(3,7),b=ri(3,7),N=r+b,f=fr(cnk(N,3)-cnk(b,3),cnk(N,3));return KQ("pl","ប្រអប់មានឃ្លីក្រហម $"+r+"$ និងខៀវ $"+b+"$ ។ ចាប់ $3$ គ្រាប់ព្រមគ្នា ។ គណនាប្រូបាបដែលបានឃ្លីក្រហមយ៉ាងតិច $1$",[A(f.s,f.t)],"ព្រឹត្តិការណ៍ផ្ទុយ៖ គ្មានក្រហម ⇒ $1-\\frac{C_{"+b+"}^3}{C_{"+N+"}^3}$")}]);
mix(G[71],3,[
 function(){var n=ri(2,5),p=pick([[1,2],[1,3],[1,4],[2,5]]),f=fr(Math.pow(p[1],n)-Math.pow(p[1]-p[0],n),Math.pow(p[1],n));return KQ("pb","$X\\sim B("+n+";\\frac{"+p[0]+"}{"+p[1]+"})$ ។ គណនា $P(X\\ge1)$",[A(f.s,f.t)],"$P(X\\ge1)=1-P(X=0)=1-\\left(\\frac{"+(p[1]-p[0])+"}{"+p[1]+"}\\right)^{"+n+"}$")},
 function(){var x=[ri(-2,0),ri(1,2),ri(3,5)],w=[ri(1,4),ri(1,4),ri(1,4)],D=w[0]+w[1]+w[2],f=fr(x[0]*w[0]+x[1]*w[1]+x[2]*w[2],D);
   return KQ("pe","អថេរចៃដន្យ $X$ យកតម្លៃ $"+x.join(" , ")+"$ ដោយប្រូបាប $"+w.map(function(v){return fr(v,D).t}).join(" , ")+"$ ។ គណនាសង្ឃឹមគណិត $E(X)$",[A(f.s,f.t,"num","E(X) =")],"$E(X)=\\sum x_ip_i="+f.t+"$")},
 function(){var n=ri(10,60),p=pick([[1,2],[1,4],[1,5],[2,5],[3,10]]),f=fr(n*p[0],p[1]);return KQ("pn","$X\\sim B("+n+";\\frac{"+p[0]+"}{"+p[1]+"})$ ។ គណនា $E(X)$",[A(f.s,f.t,"num","E(X) =")],"$E(X)=np$")}]);
mix(G[81],2,[function(){var p=nz(-3,3);return KQ("pf","រកសមីការប៉ារ៉ាបូលដែលមានកំពូល $O$ កំណុំ $F("+p+";0)$ ។ សរសេរជា $y^2=kx$ រក $k$",[A(4*p,null,"num","k =")],"$y^2=4px$ , $p="+p+"$")}]);
mix(G[81],3,[function(){var h=ri(-3,3),k=ri(-3,3),p=nz(-2,2);return KQ("pv","ប៉ារ៉ាបូល $"+poly([1,-2*h,0]).replace("x^2","x^2")+co(-4*p,"y")+sc(h*h+4*p*k)+"=0$ ។ រកកំពូល $S(h;k)$ និងកំណុំ $F$",[A(h,null,"num","h ="),A(k,null,"num","k ="),A(k+p,null,"num","y_F =")],"$(x"+sg(-h,0)+")^2="+4*p+"(y"+sg(-k,0)+")$ ⇒ $F("+h+";"+(k+p)+")$")}]);
mix(G[82],2,[function(){var T=pick(TRI);return KQ("ef","អេលីបផ្ចិត $O$ មានកំពូល $(\\pm"+T[2]+";0)$ និងកំណុំ $(\\pm"+T[0]+";0)$ ។ រក $b^2$",[A(T[1]*T[1],null,"num","b² =")],"$b^2=a^2-c^2="+T[2]*T[2]+"-"+T[0]*T[0]+"$")}]);
mix(G[82],3,[function(){var h=nz(-3,3),k=nz(-3,3),a=pick([3,4,5]),b=pick([1,2]),X2=b*b,Y2=a*a;return KQ("ec","អេលីប $"+poly([X2,-2*h*X2,0]).replace(/\+?0$/,"")+"+"+Y2+"y^2"+co(-2*k*Y2,"y")+sc(X2*h*h+Y2*k*k-X2*Y2)+"=0$ ។ រកផ្ចិត $I(h;k)$",[A(h,null,"num","h ="),A(k,null,"num","k =")],"បំពេញការេ ⇒ $\\frac{(x"+sg(-h,0)+")^2}{"+Y2+"}+\\frac{(y"+sg(-k,0)+")^2}{"+X2+"}=1$")}]);
mix(G[83],2,[function(){var T=pick(TRI);return KQ("hf","អ៊ីពែបូល $\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1$ មាន $a="+T[0]+"$ និងកំណុំ $(\\pm"+T[2]+";0)$ ។ រក $b$",[A(T[1],null,"num","b =")],"$b^2=c^2-a^2$")}]);
mix(G[83],3,[function(){var T=pick(TRI),f=fr(T[2],T[0]);return KQ("he","អ៊ីពែបូល $\\dfrac{x^2}{"+T[0]*T[0]+"}-\\dfrac{y^2}{"+T[1]*T[1]+"}=1$ ។ រកចំណាកផ្ចិត $e$ និងចម្ងាយរវាងកំណុំទាំងពីរ",[A(f.s,f.t,"num","e ="),A(2*T[2],null,"num","F₁F₂ =")],"$c=\\sqrt{a^2+b^2}="+T[2]+"$ · $e=\\frac ca$")}]);
mix(G[101],1,[
 function(){var T=pick(TRI3),u=sgn3(T.slice(0,3));return KQ("vn","គណនាប្រវែង $\\|\\vec u\\|$ នៃ $\\vec u"+v3(u)+"$",[A(T[3],null,"num","‖u‖ =")],"$\\sqrt{"+u.map(function(v){return v*v}).join("+")+"}="+T[3]+"$")},
 function(){var A0=[ri(-3,3),ri(-3,3),ri(-3,3)],B0=[ri(-3,3),ri(-3,3),ri(-3,3)];return KQ("vm","រកកូអរដោនេចំណុចកណ្ដាល $I$ នៃ $[AB]$ ដែល $A"+v3(A0)+"$ , $B"+v3(B0)+"$",[0,1,2].map(function(i){var f=fr(A0[i]+B0[i],2);return A(f.s,f.t,"num",["x","y","z"][i]+" =")}),"$I=\\frac{A+B}{2}$")}]);
mix(G[101],2,[
 function(){var T=pick(TRI3),U=pick(TRI3),u=sgn3(T.slice(0,3)),v=sgn3(U.slice(0,3)),d=u[0]*v[0]+u[1]*v[1]+u[2]*v[2],f=fr(d,T[3]*U[3]);return KQ("va","គេឱ្យ $\\vec u"+v3(u)+"$ និង $\\vec v"+v3(v)+"$ ។ គណនា $\\cos(\\vec u,\\vec v)$",[A(f.s,f.t,"num","cos θ =")],"$\\cos\\theta=\\frac{\\vec u\\cdot\\vec v}{\\|\\vec u\\|\\|\\vec v\\|}=\\frac{"+d+"}{"+T[3]+"\\cdot"+U[3]+"}$")},
 function(){var u,v,n;do{u=[ri(-3,3),ri(-3,3),ri(-3,3)];v=[ri(-3,3),ri(-3,3),ri(-3,3)];n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]}while(!n[0]&&!n[1]&&!n[2]);var nn=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],r=Math.round(Math.sqrt(nn));
   return KQ("vs","គណនាក្រឡាផ្ទៃប្រលេឡូក្រាមសង់លើ $\\vec u"+v3(u)+"$ និង $\\vec v"+v3(v)+"$",[A(sqS(nn)[0],sqS(nn)[1],"num","S =")],"$S=\\|\\vec u\\times\\vec v\\|$ · $\\vec u\\times\\vec v="+v3(n)+"$")}]);
mix(G[101],3,[function(){var u,v,w,m,t;do{u=[ri(-3,3),ri(-3,3),ri(-3,3)];v=[ri(-3,3),ri(-3,3),ri(-3,3)];w=[ri(-3,3),ri(-3,3),ri(-3,3)];t=(u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0]))}while(!t||Math.abs(t)%6);
   return KQ("vv","គណនាមាឌចតុមុខ $ABCD$ ដែល $\\overrightarrow{AB}"+v3(u)+"$ , $\\overrightarrow{AC}"+v3(v)+"$ , $\\overrightarrow{AD}"+v3(w)+"$",[A(Math.abs(t)/6,null,"num","V =")],"$V=\\frac16|(\\overrightarrow{AB}\\times\\overrightarrow{AC})\\cdot\\overrightarrow{AD}|=\\frac{"+Math.abs(t)+"}{6}$")}]);
mix(G[102],1,[function(){var n=[nz(-3,3),nz(-3,3),nz(-3,3)],P=[ri(-3,3),ri(-3,3),ri(-3,3)],d=-(n[0]*P[0]+n[1]*P[1]+n[2]*P[2]);return KQ("qd","ប្លង់ $(P)\\colon "+poly([n[0],0]).replace(/0$/,"")+co(n[1],"y")+co(n[2],"z")+"+d=0$ កាត់តាម $A"+v3(P)+"$ ។ រក $d$",[A(d,null,"num","d =")],"ជំនួស $A$ ក្នុងសមីការ")}]);
mix(G[102],2,[function(){var A0=[ri(-3,3),ri(-3,3),ri(-3,3)],u=[nz(-3,3),nz(-3,3),nz(-3,3)],n=[nz(-2,2),nz(-2,2),nz(-2,2)],t=nz(-3,3),H=[0,1,2].map(function(i){return A0[i]+t*u[i]}),nu=n[0]*u[0]+n[1]*u[1]+n[2]*u[2];if(!nu)return G[102][2]();var d=-(n[0]*H[0]+n[1]*H[1]+n[2]*H[2]);
   return KQ("ql","បន្ទាត់ $x="+lnr(A0[0],u[0])+"$ , $y="+lnr(A0[1],u[1])+"$ , $z="+lnr(A0[2],u[2])+"$ កាត់ប្លង់ $"+poly([n[0],0]).replace(/0$/,"")+co(n[1],"y")+co(n[2],"z")+sc(d)+"=0$ ត្រង់ $M$ ។ រក $M$",[0,1,2].map(function(i){return A(H[i],null,"num",["x","y","z"][i]+" =")}),"ជំនួស $x,y,z$ ក្នុងប្លង់ ⇒ $t="+t+"$")}]);
mix(G[102],3,[function(){var N=pick([[2,-3,6,7],[1,2,2,3],[2,1,-2,3],[1,-2,2,3],[6,2,3,7]]),H=[ri(-3,3),ri(-3,3),ri(-3,3)],s=nz(-2,2),A0=[0,1,2].map(function(i){return H[i]+s*N[i]}),d=-(N[0]*H[0]+N[1]*H[1]+N[2]*H[2]);
   return KQ("qh","រកកូអរដោនេចំណោលកែង $H$ នៃ $A"+v3(A0)+"$ លើប្លង់ $"+poly([N[0],0]).replace(/0$/,"")+co(N[1],"y")+co(N[2],"z")+sc(d)+"=0$",[0,1,2].map(function(i){return A(H[i],null,"num",["x","y","z"][i]+" =")}),"បន្ទាត់ $AH$ មានវ៉ិចទ័រប្រាប់ទិស $\\vec n"+v3(N.slice(0,3))+"$ ⇒ $t="+(-s)+"$ · ចម្ងាយ $="+Math.abs(s)*N[3]+"$")}]);
/* ===== បន្ថែមពីសៀវភៅលំហាត់ថ្នាក់ទី១២ (គ្រប់មេរៀន) — តែទម្រង់ដែលប្រព័ន្ធមិនទាន់មាន ===== */
function piT(k,d){if(!k)return["0","0"];var g=gcd(k,d);k/=g;d/=g;var a=Math.abs(k),s=k<0?"-":"",c=a===1?"":String(a);
  return[s+c+"pi"+(d===1?"":"/"+d),d===1?s+c+"\\pi":s+"\\frac{"+c+"\\pi}{"+d+"}"]}
function v6(R,x){if(Math.abs(x)<1e-9)return null;var s=x<0?"-":"",a=Math.abs(x);if(Math.abs(a-1)<1e-9)return s+R;var f=fr(R,2);
  if(Math.abs(a-.5)<1e-9)return s+f.t;return s+(f.s==="1"?"":f.t)+"\\sqrt3"}
function w6(R,j){var th=j*Math.PI/6,re=v6(R,Math.cos(th)),im=v6(R,Math.sin(th)),t=re||"";
  if(im){var neg=im[0]==="-",it=im.replace(/^-/,"");t+=(neg?"-":(t?"+":""))+(it==="1"?"":it)+"i"}return t||"0"}
function sqx(v,h){return h?"("+v+sg(-h,0)+")^2":v+"^2"}
function lfx(v,h){return h?"("+v+sg(-h,0)+")":v}
/* ---- ចំនួនកុំផ្លិច ---- */
mix(G[11],2,[
 function(){var p=nz(-4,4),q=nz(-4,4),a=nz(-3,3),b,c;do{b=ri(-3,3);c=nz(-3,3)}while(a*a===b*b+c*c);
   var re=a*p+b*p+c*q,im=a*q+c*p-b*q;
   return KQ("zc","ដោះស្រាយក្នុង $\\mathbb C$ ៖ $"+kx(a,"z")+"+("+cx(b,c)+")\\bar z="+cx(re,im)+"$",[A(cx(p,q),null,"num","z =")],
     "តាង $z=x+yi$ ⇒ $\\bar z=x-yi$ ។ ពន្លាត រួចផ្ទឹមផ្នែកពិត និងផ្នែកនិម្មិត ⇒ ប្រព័ន្ធសមីការពីរនៃ $x, y$ ⇒ $z="+cx(p,q)+"$")},
 function(){var k=pick([2,3,4]),F=pick([["-\\cos A+i\\sin A",12-k],["\\cos A-i\\sin A",-k],["-\\cos A-i\\sin A",k-12],["-\\sin A-i\\cos A",-6-k],["-\\sin A+i\\cos A",6+k],["\\sin A-i\\cos A",k-6],["\\sin A+i\\cos A",6-k]]),
     r=ri(1,3),an=piT(F[1],12),e=F[0].replace(/A/g,"\\frac{\\pi}{"+(12/k)+"}");
   return KQ("zg","សរសេរ $z="+(r>1?r+"\\left("+e+"\\right)":e)+"$ ជាទម្រង់ត្រីកោណមាត្រ $z=r(\\cos\\theta+i\\sin\\theta)$ ដែល $-\\pi<\\theta\\le\\pi$",[A(r,null,"num","r ="),A(an[0],an[1],"num","θ =")],
     "ប្រើ $-\\cos\\alpha=\\cos(\\pi-\\alpha)$ , $\\sin\\alpha=\\cos(\\frac{\\pi}{2}-\\alpha)$ , $\\sin(-\\alpha)=-\\sin\\alpha$ … ⇒ $r="+r+"$ , $\\theta="+an[1]+"$")}],.4);
mix(G[11],3,[
 function(){var a,b,c,d;do{a=ri(-3,3);b=ri(-3,3);c=ri(-3,3);d=ri(-3,3)}while(a===c||b+d===0);
   if(a>c){var t=a;a=c;c=t;t=b;b=d;d=t}
   var S=[a+c,b+d],P=[a*c-b*d,a*d+b*c],D=[(c-a)*(c-a)-(d-b)*(d-b),2*(c-a)*(d-b)];
   return KQ("zk","ដោះស្រាយក្នុង $\\mathbb C$ ៖ $z^2-("+cx(S[0],S[1])+")z+("+cx(P[0],P[1])+")=0$ ។ (យក $z_1$ ជាឫសដែលមានផ្នែកពិតតូចជាង)",[A(cx(a,b),null,"num","z₁ ="),A(cx(c,d),null,"num","z₂ =")],
     "$\\Delta=("+cx(S[0],S[1])+")^2-4("+cx(P[0],P[1])+")="+cx(D[0],D[1])+"=("+cx(c-a,d-b)+")^2$ ⇒ $z=\\dfrac{"+cx(S[0],S[1])+"\\pm("+cx(c-a,d-b)+")}{2}$")},
 function(){var n=pick([2,3,4]),r=pick([1,1,2]),R=Math.pow(r,n),j=pick([1,2,3,4,5,6,7,8,9,10,11]),th=piT(j,6*n),w=piT(j,6)[1];
   return KQ("zn","គេឱ្យ $w="+w6(R,j)+"$ ។ ឫសទី $"+n+"$ នៃ $w$ មានរាង $z_k=r(\\cos\\theta_k+i\\sin\\theta_k)$ ។ រក $r$ និងអាគុយម៉ង់ $\\theta_0$ តូចបំផុតដែល $\\theta_0\\ge0$",[A(r,null,"num","r ="),A(th[0],th[1],"num","θ₀ =")],
     "$w="+R+"\\left(\\cos"+w+"+i\\sin"+w+"\\right)$ ⇒ $r=\\sqrt["+n+"]{"+R+"}="+r+"$ · $\\theta_k=\\dfrac{"+w+"+2k\\pi}{"+n+"}$ ⇒ $\\theta_0="+th[1]+"$")}],.4);
/* ---- លីមីត ---- */
LM2.cr=function(){var m=pick([1,2]),k=ri(-3,6),x0=m*m*m-k,f=fr(1,3*m*m),r="\\sqrt[3]{x"+(k?sg(k,0):"")+"}";
  return LQ("cr",x0,"\\dfrac{"+r+"-"+m+"}{x"+(x0?sg(-x0,0):"")+"}",FA(f),"តាង $t="+r+"\\to"+m+"$ ⇒ $x"+(x0?sg(-x0,0):"")+"=t^3-"+m*m*m+"=(t-"+m+")(t^2+"+(m===1?"":m)+"t+"+m*m+")$ ⇒ $\\frac{1}{"+3*m*m+"}$")};
LM2.ax=function(){var P=[2,3,5,7],a=pick(P),b=pick(P.filter(function(v){return v!==a}));
  return LQ("ax",0,"\\dfrac{"+a+"^x-"+b+"^x}{x}",["ln("+a+")-ln("+b+")","\\ln\\frac{"+a+"}{"+b+"}"],"$\\lim_{x\\to0}\\frac{a^x-1}{x}=\\ln a$ ⇒ $\\ln "+a+"-\\ln "+b+"=\\ln\\frac{"+a+"}{"+b+"}$")};
LM3.pn=function(){var a=pick([1,-1,2]),n=ri(2,5),m;do{m=ri(2,5)}while(m===n||(a===2&&n+m>7));var An=Math.pow(a,n),Am=Math.pow(a,m),f=n>=m?fr(n*Math.pow(a,n-m),m):fr(n,m*Math.pow(a,m-n));
  return LQ("pn",a,"\\dfrac{x^{"+n+"}"+sg(-An,0)+"}{x^{"+m+"}"+sg(-Am,0)+"}",FA(f),"រាង $\\frac00$ · $x^n-a^n=(x-a)(x^{n-1}+ax^{n-2}+\\dots+a^{n-1})$ ⇒ $\\dfrac{n\\,a^{n-1}}{m\\,a^{m-1}}="+f.t+"$")};
LM3.cc=function(){var q=ri(1,4),s;do{s=ri(1,4)}while(s===q);var x0=ri(-2,4),p=q*q-x0,r=s*s-x0,f=fr(s,q),rt=function(c){return"\\sqrt{x"+(c?sg(c,0):"")+"}"};
  return LQ("cc",x0,"\\dfrac{"+rt(p)+"-"+q+"}{"+rt(r)+"-"+s+"}",FA(f),"គុណកន្សោមឆ្លាស់ទាំងភាគយក និងភាគបែង ⇒ $\\dfrac{"+rt(r)+"+"+s+"}{"+rt(p)+"+"+q+"}\\to\\frac{"+2*s+"}{"+2*q+"}="+f.t+"$")};
/* ---- សមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី១ ---- */
mix(G[61],2,[
 function(){var a=nz(-3,3),p=nz(-3,3),q=ri(-3,3),m=a*p,n=p+a*q;
   return KQ("dp","រកចម្លើយពិសេសរាង $y_p=px+q$ នៃសមីការ $y'"+co(a,"y")+"="+polyT([m,n])+"$",[A(p,null,"num","p ="),A(q,null,"num","q =")],
     "$y_p'=p$ ⇒ $p+"+sgp(a)+"(px+q)="+polyT([m,n])+"$ ⇒ $"+a+"p="+m+"$ និង $p+"+sgp(a)+"q="+n+"$ ⇒ $p="+p+"$ , $q="+q+"$")},
 function(){var a=nz(-3,3),b;do{b=nz(-3,3)}while(a+b===0);var C=nz(-3,3),k=C*(a+b),E="e^{"+kx(b)+"}";
   return KQ("dx","រកចម្លើយពិសេសរាង $y_p=C"+E+"$ នៃសមីការ $y'"+co(a,"y")+"="+(k===1?"":k===-1?"-":k)+E+"$",[A(C,null,"num","C =")],
     "$y_p'="+b+"C"+E+"$ ⇒ $("+b+sg(a,0)+")C="+k+"$ ⇒ $C="+C+"$")}],.35);
mix(G[61],3,[
 function(){var a=nz(-3,3),p=nz(-2,2),q=ri(-3,3),m=a*p,n=p+a*q,y0=ri(-3,4),K=y0-q,E="e^{"+kx(-a)+"}";
   return KQ("dg","ដោះស្រាយ $y'"+co(a,"y")+"="+polyT([m,n])+"$ ដែល $y(0)="+y0+"$",[A("("+K+")e^("+(-a)+"x)+("+p+")x+("+q+")",(K?cfT(fr(K,1))+E:"")+co(p,"x",!K)+sc(q),"expr","y =")],
     "ចម្លើយពិសេស $y_p="+polyT([p,q])+"$ · ចម្លើយទូទៅ $y=K"+E+"+"+polyT([p,q])+"$ · $y(0)=K"+sc(q)+"="+y0+"$ ⇒ $K="+K+"$")}],.35);
/* ---- សមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី២ មិនអូម៉ូសែន ---- */
mix(G[62],2,[
 function(){var p=ri(-3,3),q=nz(-4,4),al=nz(-3,3),be=ri(-3,3),m=q*al,n=p*al+q*be;
   return KQ("yn","រកចម្លើយពិសេសរាង $y_p=\\alpha x+\\beta$ នៃ $y''"+co(p,"y'")+co(q,"y")+"="+polyT([m,n])+"$",[A(al,null,"num","α ="),A(be,null,"num","β =")],
     "$y_p'=\\alpha$ , $y_p''=0$ ⇒ $"+q+"\\alpha="+m+"$ និង $"+(p?p+"\\alpha+":"")+q+"\\beta="+n+"$")},
 function(){var p=ri(-3,3),q=ri(-4,4),b,D;do{b=nz(-3,3);D=b*b+p*b+q}while(!D);var C=nz(-3,3),k=C*D,E="e^{"+kx(b)+"}";
   return KQ("ye","រកចម្លើយពិសេសរាង $y_p=C"+E+"$ នៃ $y''"+co(p,"y'")+co(q,"y")+"="+(k===1?"":k===-1?"-":k)+E+"$",[A(C,null,"num","C =")],
     "ជំនួស $y_p$ , $y_p'="+b+"C"+E+"$ , $y_p''="+b*b+"C"+E+"$ ⇒ $C("+b*b+sg(p*b,0)+sg(q,0)+")="+k+"$ ⇒ $C="+C+"$")}],.35);
mix(G[62],3,[
 function(){var p,q;do{p=ri(-3,3);q=ri(-3,5)}while(q===1&&!p);var a=nz(-3,3),b=ri(-3,3),M=(q-1)*a+p*b,N=(q-1)*b-p*a;
   return KQ("ys","រកចម្លើយពិសេសរាង $y_p=a\\cos x+b\\sin x$ នៃ $y''"+co(p,"y'")+co(q,"y")+"="+co(M,"\\cos x",true)+co(N,"\\sin x",!M)+"$",[A(a,null,"num","a ="),A(b,null,"num","b =")],
     "$y_p''=-a\\cos x-b\\sin x$ ⇒ ផ្ទឹមមេគុណ $\\cos x$ ៖ $"+(q-1)+"a"+(p?sg(p,0)+"b":"")+"="+M+"$ · $\\sin x$ ៖ $"+(q-1)+"b"+(p?sg(-p,0)+"a":"")+"="+N+"$")}],.35);
mix(G[62],3,[
 function(){var r1=nz(-3,3),r2,C=nz(-4,4);do{r2=nz(-3,3)}while(r2===r1);var K=C*(r1-r2),E="e^{"+kx(r1)+"}";   /* resonance: yp = C x e^{r1 x} */
   return KQ("rs_res","ដោះស្រាយ $y''"+co(-(r1+r2),"y'")+co(r1*r2,"y")+"="+(K===1?"":K===-1?"-":K)+E+"$ ។ ព្រោះ $"+r1+"$ ជាឫសនៃសមីការសម្គាល់ (ភាពរ៉េហ្សូណង់) គេរកចម្លើយពិសេសរាង $y_p=Cx"+E+"$ ។ រក $C$",[A(C,null,"num","C =")],
     "$y_p'=C"+E+"(1+"+sgp(r1)+"x)$ , $y_p''=C"+E+"("+(2*r1)+"+"+sgp(r1*r1)+"x)$ ⇒ ជំនួស៖ $C("+(r1-r2)+")"+E+"="+K+E+"$ ⇒ $C="+C+"$")},
 function(){var w=ri(1,3),al=nz(-3,3),be=nz(-4,4),A0=nz(-4,4),B0=nz(-3,3),m=w*w*al,n=w*w*be,y0=A0+be,y1=B0*w+al;   /* y''+w²y=mx+n */
   return KQ("rs_ivp","ដោះស្រាយ $y''"+co(w*w,"y")+"="+polyT([m,n])+"$ ដែល $y(0)="+y0+"$ និង $y'(0)="+y1+"$ ។ ចម្លើយទូទៅ $y=A\\cos("+(w===1?"":w)+"x)+B\\sin("+(w===1?"":w)+"x)+y_p$ ដែល $y_p=\\alpha x+\\beta$ ។ រក $A$ និង $B$",[A(A0,null,"num","A ="),A(B0,null,"num","B =")],
     "$y_p=\\alpha x+\\beta$ ⇒ $"+(w*w)+"\\alpha="+m+"$ , $"+(w*w)+"\\beta="+n+"$ ⇒ $y_p="+polyT([al,be])+"$ · $y(0)=A+\\beta="+y0+"$ ⇒ $A="+A0+"$ · $y'(0)="+w+"B+\\alpha="+y1+"$ ⇒ $B="+B0+"$")},
 function(){var al=ri(1,4),w=ri(1,4),A0=ri(2,9),b=2*al,k=al*al+w*w;   /* damped spring x''+2αx'+(α²+ω²)x=0 */
   return KQ("rs_spr","🪀 ស្ព្រីងមួយមានទម្ងន់ចងជាប់ ញ័រស្រុតតាមសមីការ $x''"+co(b,"x'")+co(k,"x")+"=0$ ($x$ គិតជា cm, $t$ គិតជាវិនាទី) ។ ចម្លើយមានរាង $x(t)=e^{-\\alpha t}(A\\cos "+(w===1?"":w)+"t+B\\sin "+(w===1?"":w)+"t)$ ។ ដឹងថា $x(0)="+A0+"$ cm ។ រក មេគុណបន្ថយ $\\alpha$ និងអំព្លីទុតដើម $A$",[A(al,null,"num","α ="),A(A0,null,"num","A =")],
     "$r^2"+co(b,"r")+"+"+k+"=0$ ⇒ $r=-"+al+"\\pm "+(w===1?"":w)+"i$ ⇒ $\\alpha="+al+"$ · $x(0)=A="+A0+"$")}],.6);
/* ---- ដេរីវេ · ភាពជាប់ · បន្ទាត់ប៉ះ · ភាពមានដេរីវេ (បង្កើតចម្លើយមុន) ---- */
function cc(c){return c===1?"":c===-1?"-":String(c)}
mix(G[31],1,[
 function(){var n=ri(2,4),a=nz(-3,3),b=ri(-4,4),x0=ri(-2,2),v=n*a*Math.pow(a*x0+b,n-1);
   return KQ("dv_comp","គណនា $f'("+x0+")$ ដែល $f(x)=("+polyT([a,b])+")^{"+n+"}$",[A(v,null,"num","f'("+x0+") =")],"$f'(x)="+(n*a)+"("+polyT([a,b])+")^{"+(n-1)+"}$ ⇒ $f'("+x0+")="+v+"$")},
 function(){var a=nz(-4,4),b=ri(-4,4),c=nz(-3,3),x0=ri(-2,2),d=ri(-4,4);if(c*x0+d===0)d++;if(a*d-b*c===0)b++;
   var D=a*d-b*c,den=c*x0+d,f=fr(D,den*den);
   return KQ("dv_rat","គណនា $f'("+x0+")$ ដែល $f(x)=\\dfrac{"+polyT([a,b])+"}{"+polyT([c,d])+"}$",[A(f.s,f.t,"num","f'("+x0+") =")],"$f'(x)=\\dfrac{"+a+"\\cdot"+sgp(d)+"-"+sgp(b)+"\\cdot"+sgp(c)+"}{("+polyT([c,d])+")^2}=\\dfrac{"+D+"}{("+polyT([c,d])+")^2}$ ⇒ $f'("+x0+")="+f.t+"$")},
 function(){var m=ri(1,4),a=nz(-4,4),x0=ri(-2,2),b=m*m-a*x0,f=fr(a,2*m);
   return KQ("dv_rad","គណនា $f'("+x0+")$ ដែល $f(x)=\\sqrt{"+polyT([a,b])+"}$",[A(f.s,f.t,"num","f'("+x0+") =")],"$f'(x)=\\dfrac{"+a+"}{2\\sqrt{"+polyT([a,b])+"}}$ · $"+polyT([a,b])+"="+m*m+"$ ត្រង់ $x="+x0+"$ ⇒ $f'("+x0+")="+f.t+"$")},
 function(){var a=nz(-3,3),p=nz(-3,3),q=ri(-4,4),al=a*p,be=a*q+p;
   return KQ("dv_exp","គេឱ្យ $f(x)=("+polyT([p,q])+")e^{"+kx(a)+"}$ ។ ដេរីវេមានរាង $f'(x)=(\\alpha x+\\beta)e^{"+kx(a)+"}$ ។ រក $\\alpha$ និង $\\beta$",[A(al,null,"num","α ="),A(be,null,"num","β =")],"$(uv)'=u'v+uv'$ ⇒ $f'(x)=\\big("+p+"+"+sgp(a)+"("+polyT([p,q])+")\\big)e^{"+kx(a)+"}$ ⇒ $\\alpha="+al+"$ , $\\beta="+be+"$")},
 function(){var a=nz(-4,4),x0=ri(-2,2),c=ri(1,5),b=c-a*x0,f=fr(a,c);
   return KQ("dv_ln","គណនា $f'("+x0+")$ ដែល $f(x)=\\ln("+polyT([a,b])+")$",[A(f.s,f.t,"num","f'("+x0+") =")],"$f'(x)=\\dfrac{"+a+"}{"+polyT([a,b])+"}$ · $"+polyT([a,b])+"="+c+"$ ត្រង់ $x="+x0+"$ ⇒ $f'("+x0+")="+f.t+"$")}],.7);
mix(G[23],2,[
 function(){var x0=nz(-3,3),a=nz(-3,3),p=nz(-2,2),q=a*x0+1-p*x0*x0;
   return KQ("cn_a","រក $a$ ដើម្បីឱ្យ $f(x)=\\begin{cases}ax+1 & x<"+x0+"\\\\ "+polyT([p,0,q])+" & x\\ge "+x0+"\\end{cases}$ ជាប់ត្រង់ $x="+x0+"$",[A(a,null,"num","a =")],"$f("+x0+")="+(p*x0*x0+q)+"$ · $\\lim\\limits_{x\\to "+x0+"^-}f=a\\cdot"+sgp(x0)+"+1$ ⇒ $a="+a+"$")},
 function(){var x0=nz(-3,3),s=nz(-4,4),a=x0+s;
   return KQ("cn_f","រក $a$ ដើម្បីឱ្យ $f(x)=\\begin{cases}\\dfrac{"+polyT([1,s-x0,-s*x0])+"}{"+polyT([1,-x0])+"} & x\\ne "+x0+"\\\\ a & x="+x0+"\\end{cases}$ ជាប់ត្រង់ $x="+x0+"$",[A(a,null,"num","a =")],"$"+polyT([1,s-x0,-s*x0])+"=("+polyT([1,-x0])+")("+polyT([1,s])+")$ ⇒ $\\lim=x"+sg(s,0)+"|_{x="+x0+"}="+a+"$")}],.6);
mix(G[32],2,[
 function(){var p=nz(-2,2),q=ri(-4,4),x0=nz(-2,2),m=3*p*x0*x0+q,b=-2*p*x0*x0*x0;
   return KQ("tg_c","សរសេរសមីការបន្ទាត់ប៉ះនឹងក្រាប $f(x)="+polyT([p,0,q,0])+"$ ត្រង់ $x="+x0+"$ ជាទម្រង់ $y=mx+b$",[A(m,null,"num","m ="),A(b,null,"num","b =")],"$f'(x)="+polyT([3*p,0,q])+"$ ⇒ $m="+m+"$ · $f("+x0+")="+(p*x0*x0*x0+q*x0)+"$ ⇒ $b=f("+x0+")-m\\cdot"+sgp(x0)+"="+b+"$")},
 function(){var k=nz(-4,4),m=ri(1,3),sl=fr(k,2*m),bb=fr(k*m,2);
   return KQ("tg_r","សរសេរសមីការបន្ទាត់ប៉ះនឹងក្រាប $f(x)="+cc(k)+"\\sqrt{x}$ ត្រង់ $x="+m*m+"$ ជាទម្រង់ $y=mx+b$",[A(sl.s,sl.t,"num","m ="),A(bb.s,bb.t,"num","b =")],"$f'(x)=\\dfrac{"+k+"}{2\\sqrt x}$ ⇒ $m=\\dfrac{"+k+"}{"+2*m+"}$ · $f("+m*m+")="+k*m+"$ ⇒ $b="+k*m+"-"+sl.t+"\\cdot"+m*m+"="+bb.t+"$")},
 function(){var k=nz(-3,3),c=nz(-3,3);
   return KQ("tg_l","សរសេរសមីការបន្ទាត់ប៉ះនឹងក្រាប $f(x)="+cc(k)+"\\ln x"+co(c,"x")+"$ ត្រង់ $x=1$ ជាទម្រង់ $y=mx+b$",[A(k+c,null,"num","m ="),A(-k,null,"num","b =")],"$f'(x)=\\dfrac{"+k+"}{x}"+(c?sg(c,0):"")+"$ ⇒ $m="+(k+c)+"$ · $f(1)="+c+"$ ⇒ $b="+c+"-"+sgp(k+c)+"\\cdot1="+(-k)+"$")}],.6);
mix(G[31],3,[
 function(){var k=ri(1,5),c=nz(-3,3);
   return KQ("dv_abs","គេឱ្យ $f(x)="+cc(c)+"|x^2-"+k*k+"|$ ។ គណនាដេរីវេឆ្វេង $f'_g("+k+")$ និងដេរីវេស្ដាំ $f'_d("+k+")$ ។ តើ $f$ មានដេរីវេត្រង់ $x="+k+"$ ឬទេ?",[A(-2*c*k,null,"num","f'_g ="),A(2*c*k,null,"num","f'_d =")],"ត្រង់ $x<"+k+"$ ជិត ៖ $|x^2-"+k*k+"|="+k*k+"-x^2$ ⇒ $f'_g="+(-2*c*k)+"$ · ត្រង់ $x>"+k+"$ ៖ $x^2-"+k*k+"$ ⇒ $f'_d="+(2*c*k)+"$ · ខុសគ្នា ⇒ មិនមានដេរីវេ (ចំណុចជ្រុង)")}],.5);
mix(G[32],3,[
 function(){var m=ri(1,4),Am=ri(1,5)*10;
   return KQ("op_drug","💊 កំហាប់ថ្នាំក្នុងឈាម (mg/L) បន្ទាប់ពី $t$ ម៉ោង គឺ $C(t)="+Am+"t\\,e^{-t/"+m+"}$ ($t\\ge0$) ។ (ក) ក្រោយប៉ុន្មានម៉ោង កំហាប់ខ្ពស់បំផុត? (ខ) កំហាប់ខ្ពស់បំផុតគឺប៉ុន្មាន mg/L? (ទុក $e$)",[A(m,null,"num","(ក) t ="),A(Am*m+"*e^(-1)",Am*m+"e^{-1}","num","(ខ) C =")],"$C'(t)="+Am+"e^{-t/"+m+"}\\left(1-\\dfrac{t}{"+m+"}\\right)=0$ ⇒ $t="+m+"$ · $C("+m+")="+Am*m+"e^{-1}$")},
 function(){var T=ri(2,5),s=ri(1,3),h0=5*s*T,v0=5*(T-s);
   return KQ("op_proj","⚽ បាល់ត្រូវបានគប់ពីកម្ពស់ $"+h0+"$ m ដោយល្បឿនដើម $"+v0+"$ m/s ($h(t)=-5t^2"+co(v0,"t")+"+"+h0+"$) ។ (ក) ក្រោយប៉ុន្មានវិនាទី បាល់ធ្លាក់ដល់ដី? (ខ) គណនាល្បឿនបាល់ $h'(t)$ ពេលធ្លាក់ដល់ដី (m/s)",[A(T,null,"num","(ក) t ="),A(-5*(T+s),null,"num","(ខ) h' =")],"$h(t)=-5(t"+sg(s,0)+")(t-"+T+")$ ⇒ $t="+T+"$ · $h'(t)=-10t"+sg(v0,0)+"$ ⇒ $h'("+T+")="+(-5*(T+s))+"$ m/s")}],.6);
/* ---- អិចស្ប៉ូណង់ស្យែល · លោការីត៖ ដែនកំណត់ · សមីការ · ទម្រង់ត្រីធា · ប្រយោគជីវិតពិត · បន្ទាត់ប៉ះ (បង្កើតចម្លើយមុន) ---- */
function lnOv(m,k){var a=Math.abs(k),t=(a===1?"\\ln "+m:"\\dfrac{\\ln "+m+"}{"+a+"}");return(k<0?"-":"")+t}
function ecT(c,e){if(!c)return"0";return(c===1?"":c===-1?"-":c)+(e===1?"e":"e^{"+e+"}")}
mix(G[42],1,[
 function(){var kk=nz(-3,3),m=ri(2,9);
   return KQ("xe_k","ដោះស្រាយសមីការ $e^{"+kx(kk)+"}="+m+"$",[A("ln("+m+")/("+kk+")",lnOv(m,kk),"num","x =")],"$"+kx(kk)+"=\\ln "+m+"$ ⇒ $x="+lnOv(m,kk)+"$")},
 function(){var kk=nz(-3,3),b=ri(-5,5),m=ri(2,9),f=fr(b,1);
   return KQ("xe_b","ដោះស្រាយសមីការ $e^{"+polyT([kk,b])+"}="+m+"$",[A("(ln("+m+")-("+b+"))/("+kk+")","\\dfrac{\\ln "+m+(b?sg(-b,0):"")+"}{"+kk+"}","num","x =")],"$"+polyT([kk,b])+"=\\ln "+m+"$ ⇒ $x=\\dfrac{\\ln "+m+(b?sg(-b,0):"")+"}{"+kk+"}$")}],.6);
mix(G[43],1,[
 function(){var a=nz(-4,4),b=ri(-6,6),f=fr(-b,a);
   return KQ("xl_d1","ដែនកំណត់នៃ $f(x)=\\ln("+polyT([a,b])+")$ គឺ $x"+(a>0?">":"<")+"\\alpha$ ។ រក $\\alpha$",[A(f.s,f.t,"num","α =")],"$"+polyT([a,b])+">0$ ⇒ $x"+(a>0?">":"<")+f.t+"$")},
 function(){var p=ri(-4,2),q=p+ri(1,4);
   return KQ("xl_d2","ដែនកំណត់នៃ $f(x)=\\ln("+polyT([1,-(p+q),p*q])+")$ គឺ $x<p$ ឬ $x>q$ ($p<q$) ។ រក $p$ និង $q$",[A(p,null,"num","p ="),A(q,null,"num","q =")],"$"+polyT([1,-(p+q),p*q])+"=(x"+sg(-p,0)+")(x"+sg(-q,0)+")>0$ ⇒ $x<"+p+"$ ឬ $x>"+q+"$")},
 function(){var kk=ri(1,7);
   return KQ("xl_d3","ដែនកំណត់នៃ $f(x)=\\ln("+polyT([1,0,-kk*kk])+")$ គឺ $|x|>k$ ។ រក $k>0$",[A(kk,null,"num","k =")],"$x^2>"+kk*kk+"$ ⇒ $|x|>"+kk+"$")},
 function(){var a=nz(-3,3),c=ri(1,3),b=ri(-5,5),num="e^{"+c+"}"+(b?sg(-b,0):""),t=Math.abs(a)===1?(a===1?num:(b?"-("+num+")":"-"+num)):"\\dfrac{"+num+"}{"+a+"}";
   return KQ("xl_e","ដោះស្រាយសមីការ $\\ln("+polyT([a,b])+")="+c+"$",[A("(e^("+c+")-("+b+"))/("+a+")",t,"num","x =")],"$"+polyT([a,b])+"=e^{"+c+"}$ ⇒ $x="+t+"$")},
 function(){var a=nz(-3,3),x=nz(-5,5),bs=pick([2,3,5,10]),n=ri(1,3),b=Math.pow(bs,n)-a*x;
   return KQ("xl_b","ដោះស្រាយសមីការ $\\log_{"+bs+"}("+polyT([a,b])+")="+n+"$",[A(x,null,"num","x =")],"$"+polyT([a,b])+"="+bs+"^{"+n+"}="+Math.pow(bs,n)+"$ ⇒ $x="+x+"$")}],.6);
mix(G[42],2,[
 function(){var p=ri(1,4),q=p+ri(1,4),A0=ri(1,3),B=-A0*(p+q),C=A0*p*q,e2=co(A0,"e^{2x}",true);
   return KQ("xq_e","ដោះស្រាយ $"+e2+co(B,"e^{x}")+sc(C)+"=0$ (សរសេរឫសតូចជាមុន)",[A(p===1?"0":"ln("+p+")",p===1?"0":"\\ln "+p,"num","x₁ ="),A("ln("+q+")","\\ln "+q,"num","x₂ =")],"តាង $t=e^x>0$ ៖ "+(A0>1?"$t^2"+co(-(p+q),"t")+sc(p*q)+"=0$ · ":"")+"$t="+p+"$ ឬ $t="+q+"$ ⇒ $x="+(p===1?"0":"\\ln "+p)+"$ ឬ $x=\\ln "+q+"$")},
 function(){var p=ri(1,5),q=ri(1,4),A0=ri(1,3),B=-A0*(p-q),C=-A0*p*q;   /* ឫស t=p>0 និង t=-q<0 (មិនយក) */
   return KQ("xq_n","ដោះស្រាយ $"+co(A0,"e^{2x}",true)+co(B,"e^{x}")+sc(C)+"=0$",[A(p===1?"0":"ln("+p+")",p===1?"0":"\\ln "+p,"num","x =")],"តាង $t=e^x>0$ ៖ $t="+p+"$ ឬ $t="+(-q)+"$ (មិនយក ព្រោះ $t>0$) ⇒ $x="+(p===1?"0":"\\ln "+p)+"$")},
 function(){var p=ri(2,4),q=p+ri(1,4),A0=ri(1,3),B=-A0*(p+q),C=A0*p*q,neg=Math.random()<.5;
   return KQ("xq_i","វិសមីការ $"+co(A0,"e^{2x}",true)+co(B,"e^{x}")+sc(C)+(neg?"<":">")+"0$ មានចម្លើយ "+(neg?"$\\alpha<x<\\beta$":"$x<\\alpha$ ឬ $x>\\beta$")+" ។ រក $\\alpha$ និង $\\beta$",[A("ln("+p+")","\\ln "+p,"num","α ="),A("ln("+q+")","\\ln "+q,"num","β =")],"តាង $t=e^x>0$ ៖ ឫស $t="+p+"$ , $t="+q+"$ ⇒ $\\alpha=\\ln "+p+"$ , $\\beta=\\ln "+q+"$")}],.6);
mix(G[43],2,[
 function(){var p=nz(-2,2),q,A0=ri(1,3);do{q=nz(-2,3)}while(q<=p);
   return KQ("xq_l","ដោះស្រាយ $"+co(A0,"(\\ln x)^2",true)+co(-A0*(p+q),"\\ln x")+sc(A0*p*q)+"=0$ (ឫសតូចជាមុន)",[A("e^("+p+")",p===1?"e":"e^{"+p+"}","num","x₁ ="),A("e^("+q+")",q===1?"e":"e^{"+q+"}","num","x₂ =")],"តាង $t=\\ln x$ ⇒ $t="+p+"$ ឬ $t="+q+"$ ⇒ $x=e^{"+p+"}$ ឬ $x=e^{"+q+"}$")},
 function(){var a=ri(1,3),b=ri(-4,4),c=ri(1,3),f=fr(1-b,a);   /* ln(ax+b) ≥ 0  ⇔ ax+b ≥ 1 */
   return KQ("xl_i","ដោះស្រាយវិសមីការ $\\ln("+polyT([a,b])+")\\ge 0$ ។ ចម្លើយ $x\\ge\\alpha$ រក $\\alpha$",[A(f.s,f.t,"num","α =")],"$"+polyT([a,b])+">0$ និង $"+polyT([a,b])+"\\ge 1$ ⇒ $x\\ge "+f.t+"$")}],.6);
mix(G[42],3,[
 function(){var m=pick([2,3,4,5]),p=pick([2,4,5,10]),t=fr(100,p);
   return KQ("xw_int","💰 ដាក់ប្រាក់ $P_0$ ក្នុងគណនីការប្រាក់ក្រៅបន្ត $"+p+"\\%$ ក្នុងមួយឆ្នាំ ⇒ $P(t)=P_0e^{"+(p/100)+"t}$ ។ តើក្រោយប៉ុន្មានឆ្នាំ ទើបប្រាក់កើនដល់ $"+m+"P_0$? (ចម្លើយពិតប្រាកដ)",[A(t.s+"*ln("+m+")",(t.d===1?(t.n===1?"":t.n):t.t)+"\\ln "+m,"num","t =")],"$e^{"+(p/100)+"t}="+m+"$ ⇒ $t=\\dfrac{\\ln "+m+"}{"+(p/100)+"}="+(t.d===1?t.n:t.t)+"\\ln "+m+"$")},
 function(){var h=ri(2,9)*5,n=ri(2,4);
   return KQ("xw_dec","☢️ សារធាតុវិទ្យុសកម្មមានពាក់កណ្ដាលអាយុ $"+h+"$ ឆ្នាំ ⇒ $N(t)=N_0e^{-kt}$ ។ (ក) រក $k$ (ខ) ក្រោយប៉ុន្មានឆ្នាំ ទើបសល់ $\\dfrac{1}{"+Math.pow(2,n)+"}N_0$?",[A("ln(2)/"+h,"\\dfrac{\\ln 2}{"+h+"}","num","(ក) k ="),A(n*h,null,"num","(ខ) t =")],"$e^{-"+h+"k}=\\tfrac12$ ⇒ $k=\\dfrac{\\ln 2}{"+h+"}$ · $\\dfrac{1}{"+Math.pow(2,n)+"}=\\left(\\tfrac12\\right)^{"+n+"}$ ⇒ $t="+n+"\\times"+h+"="+n*h+"$")},
 function(){var m=pick([2,3,4]),T=ri(2,6),P0=ri(1,9)*100;
   return KQ("xw_pop","👥 ចំនួនបាក់តេរីមាន $"+P0+"$ ពេល $t=0$ ហើយកើនតាម $P(t)=P_0e^{kt}$ ។ ក្រោយ $"+T+"$ ម៉ោង វាកើនដល់ $"+m*P0+"$ ។ (ក) រក $k$ (ខ) គណនា $P("+2*T+")$",[A("ln("+m+")/"+T,"\\dfrac{\\ln "+m+"}{"+T+"}","num","(ក) k ="),A(P0*m*m,null,"num","(ខ) P =")],"$e^{"+T+"k}="+m+"$ ⇒ $k=\\dfrac{\\ln "+m+"}{"+T+"}$ · $P("+2*T+")=P_0e^{2\\cdot"+T+"k}="+P0+"\\cdot"+m+"^2="+P0*m*m+"$")},
 function(){var a=nz(-3,3),kk=nz(-2,3),m=a*kk*1,c=a,mE=a*kk,bE=a*(1-kk);
   return KQ("xt_e","សរសេរសមីការបន្ទាត់ប៉ះក្រាប $y="+cc(a)+"e^{"+kx(kk)+"}$ ត្រង់ $x=1$ ជាទម្រង់ $y=mx+b$ (ទុកជា $e$)",[A(mE+"*e^("+kk+")",ecT(mE,kk),"num","m ="),A(bE?bE+"*e^("+kk+")":"0",ecT(bE,kk),"num","b =")],"$f'(x)="+cc(mE)+"e^{"+kx(kk)+"}$ ⇒ $m="+ecT(mE,kk)+"$ · $f(1)="+ecT(a,kk)+"$ ⇒ $b=f(1)-m="+ecT(bE,kk)+"$")}],.6);
mix(G[43],3,[
 function(){var a=nz(-3,3),x0=ri(2,5),sl=fr(a,x0);
   return KQ("xt_l","សរសេរសមីការបន្ទាត់ប៉ះក្រាប $y="+cc(a)+"\\ln x$ ត្រង់ $x="+x0+"$ ជាទម្រង់ $y=mx+b$",[A(sl.s,sl.t,"num","m ="),A(a+"*ln("+x0+")-("+a+")",cc(a)+"\\ln "+x0+sg(-a,0),"num","b =")],"$f'(x)=\\dfrac{"+a+"}{x}$ ⇒ $m=\\dfrac{"+a+"}{"+x0+"}$ · $f("+x0+")="+cc(a)+"\\ln "+x0+"$ ⇒ $b=f("+x0+")-m\\cdot"+x0+"="+cc(a)+"\\ln "+x0+sg(-a,0)+"$")}],.5);
/* ---- អាំងតេក្រាល៖ កម្រិត ១ (កំណត់) · ២ (ដោយផ្នែក · ប្ដូរអថេរ) · ៣ (ផ្ទៃរវាងក្រាប · មាឌបដិវត្តន៍) — បង្កើតចម្លើយមុន ---- */
function igPbd(d){return d===1?"\\pi":"\\dfrac{\\pi}{"+d+"}"}
function igPiT(f){return f.n===0?"0":cfT(f)+"\\pi"}
function igPiA(f){return "("+f.s+")*pi"}
mix(G[51],1,[
 function(){var p=ri(-2,1),q=p+ri(1,3),al=3*nz(-2,2),be=2*ri(-3,3),ga=ri(-4,4),v=al/3*(q*q*q-p*p*p)+be/2*(q*q-p*p)+ga*(q-p);
   return IQ("ig_poly","គណនា $\\displaystyle\\int_{"+p+"}^{"+q+"}("+polyT([al,be,ga])+")\\,dx$",[A(v,null,"num","I =")],"$F(x)="+polyT([al/3,be/2,ga,0])+"$ ⇒ $F("+q+")-F("+p+")="+v+"$")},
 function(){var kk=nz(-3,3),c=nz(-4,4),f=fr(c,kk),E=kk===1?"e":"e^{"+kk+"}";
   return IQ("ig_exp","គណនា $\\displaystyle\\int_0^1 "+cc(c)+"e^{"+kx(kk)+"}\\,dx$",[A("("+c+")/("+kk+")*(e^("+kk+")-1)",cfT(f)+"("+E+"-1)","num","I =")],"$\\left[\\dfrac{"+c+"}{"+kk+"}e^{"+kx(kk)+"}\\right]_0^1="+cfT(f)+"("+E+"-1)$")},
 function(){var a=ri(1,3),b=ri(1,3),q=ri(1,3),f=fr(a*q+b,b);
   return IQ("ig_inv","គណនា $\\displaystyle\\int_0^{"+q+"}\\dfrac{dx}{"+polyT([a,b])+"}$",[A("ln("+f.s+")/"+a,(a===1?"":"\\dfrac{1}{"+a+"}")+lnT(f),"num","I =")],"$\\left[\\dfrac{1}{"+a+"}\\ln("+polyT([a,b])+")\\right]_0^{"+q+"}="+(a===1?"":"\\dfrac{1}{"+a+"}")+lnT(f)+"$")},
 function(){var kk=ri(1,3),c=nz(-4,4),t=ri(0,2);
   if(t===0){var sn=Math.random()<.5,f=fr(c,kk);return IQ("ig_trk","គណនា $\\displaystyle\\int_0^{"+igPbd(2*kk)+"}"+cc(c)+"\\"+(sn?"sin":"cos")+" "+kx(kk)+"\\,dx$",[A(f.s,f.t,"num","I =")],"$\\left["+(sn?"-":"")+"\\dfrac{"+c+"}{"+kk+"}\\"+(sn?"cos":"sin")+" "+kx(kk)+"\\right]_0^{"+igPbd(2*kk)+"}="+f.t+"$")}
   if(t===1){var f2=fr(2*c,kk);return IQ("ig_trk","គណនា $\\displaystyle\\int_0^{"+igPbd(kk)+"}"+cc(c)+"\\sin "+kx(kk)+"\\,dx$",[A(f2.s,f2.t,"num","I =")],"$\\left[-\\dfrac{"+c+"}{"+kk+"}\\cos "+kx(kk)+"\\right]_0^{"+igPbd(kk)+"}="+f2.t+"$")}
   var a=nz(-3,3),b=nz(-3,3);return IQ("ig_trk","គណនា $\\displaystyle\\int_0^{\\pi}("+a+co(b,"\\sin x")+")\\,dx$",[A(a+"*pi+"+(2*b),cc(a)+"\\pi"+sg(2*b,0),"num","I =")],"$["+cc(a)+"x"+co(-b,"\\cos x")+"]_0^{\\pi}="+cc(a)+"\\pi"+sg(2*b,0)+"$")}],.55);
mix(G[51],2,[
 function(){var kk=pick([-2,-1,1,2,3]),f1=fr(kk-1,kk*kk),f2=fr(1,kk*kk),E="e^{"+kk+"}";
   return IQ("ig_bpe","គណនាដោយប្រើអាំងតេក្រាលដោយផ្នែក $\\displaystyle\\int_0^1 x\\,e^{"+kx(kk)+"}\\,dx$",[A("("+(kk-1)+")/("+kk*kk+")*e^("+kk+")+1/"+kk*kk,(kk===1?"":cfT(f1)+E+"+")+f2.t,"num","I =")],"$u=x$ , $dv=e^{"+kx(kk)+"}dx$ ⇒ $\\left[\\dfrac{x}{"+kk+"}e^{"+kx(kk)+"}-\\dfrac{1}{"+kk*kk+"}e^{"+kx(kk)+"}\\right]_0^1="+(kk===1?"":cfT(f1)+E+"+")+f2.t+"$")},
 function(){var n=ri(1,3),t=(n===1?"":n)+"e^{"+(n+1)+"}+1",N=(n+1)*(n+1);
   return IQ("ig_bpl","គណនាដោយប្រើអាំងតេក្រាលដោយផ្នែក $\\displaystyle\\int_1^e x"+(n>1?"^{"+n+"}":"")+"\\ln x\\,dx$",[A("("+n+"*e^("+(n+1)+")+1)/"+N,"\\dfrac{"+t+"}{"+N+"}","num","I =")],"$u=\\ln x$ , $dv=x^{"+n+"}dx$ ⇒ $\\left[\\dfrac{x^{"+(n+1)+"}}{"+(n+1)+"}\\ln x-\\dfrac{x^{"+(n+1)+"}}{"+N+"}\\right]_1^e=\\dfrac{"+t+"}{"+N+"}$")},
 function(){var kk=ri(1,3),d=kk*kk;
   return IQ("ig_bps","គណនាដោយប្រើអាំងតេក្រាលដោយផ្នែក $\\displaystyle\\int_0^{"+igPbd(kk)+"}x\\sin "+kx(kk)+"\\,dx$",[A("pi/"+d,igPbd(d),"num","I =")],"$\\left[-\\dfrac{x}{"+kk+"}\\cos "+kx(kk)+"+\\dfrac{1}{"+d+"}\\sin "+kx(kk)+"\\right]_0^{"+igPbd(kk)+"}="+igPbd(d)+"$")},
 function(){var kk=ri(1,3),d=kk*kk;
   return IQ("ig_bpc","គណនាដោយប្រើអាំងតេក្រាលដោយផ្នែក $\\displaystyle\\int_0^{"+igPbd(2*kk)+"}x\\cos "+kx(kk)+"\\,dx$",[A("pi/"+2*d+"-1/"+d,igPbd(2*d)+"-"+(d===1?"1":"\\dfrac{1}{"+d+"}"),"num","I =")],"$\\left[\\dfrac{x}{"+kk+"}\\sin "+kx(kk)+"+\\dfrac{1}{"+d+"}\\cos "+kx(kk)+"\\right]_0^{"+igPbd(2*kk)+"}$")},
 function(){var c=nz(-4,4),f=fr(c,2);
   return IQ("ig_subx","គណនាដោយប្ដូរអថេរ $u=x^2$ ៖ $\\displaystyle\\int_0^1 "+cc(c)+"x\\,e^{x^2}\\,dx$",[A("("+c+"/2)*(e-1)",cfT(f)+"(e-1)","num","I =")],"$du=2x\\,dx$ ⇒ $"+cfT(f)+"\\int_0^1e^u du=" +cfT(f)+"(e-1)$")},
 function(){var n=ri(1,4),f=fr(1,n+1);
   return IQ("ig_subl","គណនាដោយប្ដូរអថេរ $u=\\ln x$ ៖ $\\displaystyle\\int_1^e\\dfrac{"+(n===1?"\\ln x":"(\\ln x)^{"+n+"}")+"}{x}\\,dx$",[A(f.s,f.t,"num","I =")],"$du=\\frac{dx}{x}$ ⇒ $\\int_0^1u^{"+n+"}du=\\dfrac{1}{"+(n+1)+"}$")},
 function(){var T=pick([[4,3,5],[3,4,5],[5,12,13],[12,5,13]]),a=T[0],kk=T[1],h=T[2],f=fr(h*h*h-kk*kk*kk,3);
   return IQ("ig_subs","គណនាដោយប្ដូរអថេរ $u=x^2+"+kk*kk+"$ ៖ $\\displaystyle\\int_0^{"+a+"}x\\sqrt{x^2+"+kk*kk+"}\\,dx$",[A(f.s,f.t,"num","I =")],"$du=2x\\,dx$ ⇒ $\\left[\\dfrac{(x^2+"+kk*kk+")^{3/2}}{3}\\right]_0^{"+a+"}=\\dfrac{"+(h*h*h)+"-"+(kk*kk*kk)+"}{3}="+f.t+"$")}],.55);
mix(G[51],3,[
 function(){var p=ri(-3,1),q=p+ri(1,4),a=nz(-3,3),m=ri(-2,2),n=ri(-3,3),S=fr(Math.abs(a)*Math.pow(q-p,3),6);
   return IQ("ig_ab","គណនាផ្ទៃក្រឡាដែនខណ្ឌដោយក្រាប $f(x)="+polyT([a,m-a*(p+q),n+a*p*q])+"$ និង $g(x)="+polyT([m,n])+"$ ។ រកអាប់ស៊ីសប្រសព្វ $p<q$ និងផ្ទៃ $S$",[A(p,null,"num","p ="),A(q,null,"num","q ="),A(S.s,S.t,"num","S =")],"$f-g="+cc(a)+"(x"+sg(-p,0)+")(x"+sg(-q,0)+")$ ⇒ $x="+p+"$ , $x="+q+"$ · $S=\\dfrac{|"+a+"|("+(q-p)+")^3}{6}="+S.t+"$")},
 function(){var c=nz(-4,4),S=fr(Math.abs(c),2);
   return IQ("ig_ac","គណនាផ្ទៃក្រឡាសរុបនៃដែនខណ្ឌដោយក្រាប $y="+cc(c)+"x^3$ និង $y="+cc(c)+"x$ (ពីអាប់ស៊ីសប្រសព្វតូចបំផុតដល់ធំបំផុត)",[A(S.s,S.t,"num","S =")],"$"+cc(c)+"x^3="+cc(c)+"x$ ⇒ $x=-1,0,1$ · សមមាត្រ ⇒ $S=2\\left|\\int_0^1("+cc(c)+"x-"+cc(c)+"x^3)dx\\right|="+S.t+"$")},
 function(){var kk=ri(1,4),b=ri(1,4),f=fr(kk*b*b,2),bowl=Math.random()<.4;
   return IQ("ig_vs",(bowl?"🥣 ចានមួយមានរាងកើតពីការបង្វិលក្រាប ":"គណនាមាឌនៃសូលីតដែលកើតពីការបង្វិលក្រាប ")+"$y=\\sqrt{"+kx(kk)+"}$ ($0\\le x\\le "+b+"$) ជុំវិញអ័ក្ស $x$ ដោយប្រើ $V=\\pi\\int_0^{"+b+"}[f(x)]^2dx$"+(bowl?" ។ រកមាឌចាន (ទុក $\\pi$)":""),[A(igPiA(f),igPiT(f),"num","V =")],"$V=\\pi\\int_0^{"+b+"}"+kx(kk)+"\\,dx=\\pi\\left["+(kk===1?"":kk)+"\\dfrac{x^2}{2}\\right]_0^{"+b+"}="+igPiT(f)+"$")},
 function(){var c=ri(1,3),b=ri(1,3),f=fr(c*c*Math.pow(b,5),5);
   return IQ("ig_vp","គណនាមាឌនៃសូលីតដែលកើតពីការបង្វិលក្រាប $y="+cc(c)+"x^2$ ($0\\le x\\le "+b+"$) ជុំវិញអ័ក្ស $x$ (ទុក $\\pi$)",[A(igPiA(f),igPiT(f),"num","V =")],"$V=\\pi\\int_0^{"+b+"}"+(c===1?"":c*c)+"x^4dx=\\pi\\left["+(c===1?"":c*c)+"\\dfrac{x^5}{5}\\right]_0^{"+b+"}="+igPiT(f)+"$")},
 function(){var a=ri(1,3),c=ri(0,3),b=ri(1,3),f=fr(Math.pow(a*b+c,3)-Math.pow(c,3),3*a);
   return IQ("ig_vl","គណនាមាឌនៃសូលីតដែលកើតពីការបង្វិលបន្ទាត់ $y="+polyT([a,c])+"$ ($0\\le x\\le "+b+"$) ជុំវិញអ័ក្ស $x$ (ទុក $\\pi$)",[A(igPiA(f),igPiT(f),"num","V =")],"$V=\\pi\\left[\\dfrac{("+polyT([a,c])+")^3}{"+3*a+"}\\right]_0^{"+b+"}=\\pi\\cdot\\dfrac{"+Math.pow(a*b+c,3)+(c?"-"+Math.pow(c,3):"")+"}{"+3*a+"}="+igPiT(f)+"$")}],.55);
/* ---- ចំនួនកុំផ្លិច៖ ដំណើរការ · ឫសការេ · ទម្រង់ត្រីកោណមាត្រ · ដឺម័រ · ឫសទី n · ទីតាំងធរណីមាត្រ (បង្កើតចម្លើយមុន) ---- */
function cpxP(n,d,r){return{n:n,d:d,r:r||1}}
var cpxCS=[[cpxP(1,1),cpxP(0,1)],[cpxP(1,2,3),cpxP(1,2)],[cpxP(1,2),cpxP(1,2,3)],[cpxP(0,1),cpxP(1,1)],[cpxP(-1,2),cpxP(1,2,3)],[cpxP(-1,2,3),cpxP(1,2)],
 [cpxP(-1,1),cpxP(0,1)],[cpxP(-1,2,3),cpxP(-1,2)],[cpxP(-1,2),cpxP(-1,2,3)],[cpxP(0,1),cpxP(-1,1)],[cpxP(1,2),cpxP(-1,2,3)],[cpxP(1,2,3),cpxP(-1,2)]];   /* cos , sin នៃ m·π/6 */
function cpxSc(p,R){return cpxP(p.n*R,p.d,p.r)}
function cpxPT(p){if(!p.n)return"0";var f=fr(p.n,p.d);if(p.r===1)return f.t;
  if(f.d===1)return(f.n===1?"":f.n===-1?"-":f.n)+"\\sqrt{3}";return(f.n<0?"-":"")+"\\dfrac{"+(Math.abs(f.n)===1?"":Math.abs(f.n))+"\\sqrt{3}}{"+f.d+"}"}
function cpxPE(p){return"("+p.n+"/"+p.d+(p.r===3?"*sqrt(3)":"")+")"}
function cpxZT(re,im){var r=cpxPT(re);if(!im.n)return r;var f=fr(im.n,im.d),b=(im.r===1&&Math.abs(f.n)===1&&f.d===1)?(f.n<0?"-":"")+"i":cpxPT(im)+"\\,i";
  return re.n?r+(b[0]==="-"?"":"+")+b:b}
function cpxZE(re,im){return cpxPE(re)+"+"+cpxPE(im)+"*i"}
function cpxAg(m,q){var f=fr(m,q),a=Math.abs(f.n);return f.n===0?"0":(f.n<0?"-":"")+(f.d===1?(a===1?"":a)+"\\pi":"\\dfrac{"+(a===1?"":a)+"\\pi}{"+f.d+"}")}
function cpxAe(m,q){var f=fr(m,q);return f.n===0?"0":"("+f.s+")*pi"}
mix(G[11],1,[
 function(){var p=nz(-5,5),q=nz(-5,5),c=nz(-4,4),d=nz(-4,4);
   return KQ("cpx_div","គណនា $\\dfrac{"+cx(p*c-q*d,p*d+q*c)+"}{"+cx(c,d)+"}$ ជាទម្រង់ $a+bi$",[A(cx(p,q),null,"num","z =")],"គុណភាគយក និងភាគបែងនឹង $"+cx(c,-d)+"$ ⇒ ភាគបែង $="+(c*c+d*d)+"$ ⇒ $z="+cx(p,q)+"$")},
 function(){var a=nz(-5,5),b=nz(-5,5);
   return KQ("cpx_sq","គណនា $("+cx(a,b)+")^2$",[A(cx(a*a-b*b,2*a*b),null,"num","z² =")],"$("+a+")^2+2("+a+")("+b+")i+("+b+")^2i^2="+cx(a*a-b*b,2*a*b)+"$")},
 function(){var a=nz(-9,9),b=nz(-9,9);
   return KQ("cpx_cj","គេឱ្យ $z="+cx(a,b)+"$ ។ រកចំនួនកុំផ្លិចឆ្លាស់ $\\bar z$ និងគណនា $z\\bar z$",[A(cx(a,-b),null,"num","z̄ ="),A(a*a+b*b,null,"num","z·z̄ =")],"$\\bar z="+cx(a,-b)+"$ · $z\\bar z=|z|^2="+(a*a)+"+"+(b*b)+"="+(a*a+b*b)+"$")},
 function(){var a=nz(-3,3),c,x=nz(-4,4),y=nz(-4,4),b1=ri(-4,4),b2=ri(-4,4);do{c=nz(-3,3)}while(Math.abs(c)===Math.abs(a));
   var d1=(a-c)*x+b1,d2=(a+c)*y+b2;
   return KQ("cpx_lin","ដោះស្រាយក្នុង $\\mathbb C$ ៖ $"+kx(a,"z")+"+("+cx(b1,b2)+")="+kx(c,"\\bar z")+"+("+cx(d1,d2)+")$",[A(cx(x,y),null,"num","z =")],"តាង $z=x+yi$ ⇒ $\\bar z=x-yi$ · ផ្នែកពិត ៖ $"+kx(a-c,"x")+"="+(d1-b1)+"$ ⇒ $x="+x+"$ · ផ្នែកនិម្មិត ៖ $"+kx(a+c,"y")+"="+(d2-b2)+"$ ⇒ $y="+y+"$")}],.55);
mix(G[11],2,[
 function(){var al=nz(-4,4),be=ri(1,4),A0=ri(1,3);
   return KQ("cpx_q","ដោះស្រាយក្នុង $\\mathbb C$ ៖ $"+co(A0,"z^2",true)+co(-2*A0*al,"z")+sg(A0*(al*al+be*be),0)+"=0$ (ឫសដែលមានផ្នែកនិម្មិតអវិជ្ជមានជាមុន)",[A(cx(al,-be),null,"num","z₁ ="),A(cx(al,be),null,"num","z₂ =")],"$\\Delta="+(4*A0*A0*al*al-4*A0*A0*(al*al+be*be))+"<0=("+(2*A0*be)+"i)^2$ ⇒ $z=\\dfrac{"+(2*A0*al)+"\\pm "+(2*A0*be)+"i}{"+(2*A0)+"}="+cx(al,be)+"$ ឬ $"+cx(al,-be)+"$")},
 function(){var a=ri(1,5),b=nz(-5,5);
   return KQ("cpx_rt","រកឫសការេនៃ $z="+cx(a*a-b*b,2*a*b)+"$ ដែលមានផ្នែកពិតវិជ្ជមាន (ឧបមា $w=x+yi$ ដែល $w^2=z$)",[A(cx(a,b),null,"num","w =")],"$x^2-y^2="+(a*a-b*b)+"$ , $2xy="+(2*a*b)+"$ , $x^2+y^2=|z|="+(a*a+b*b)+"$ ⇒ $w="+cx(a,b)+"$ (ឬ $"+cx(-a,-b)+"$)")},
 function(){var m=pick([1,2,4,5,7,8,10,11]),r=pick([2,4,6]),re=cpxSc(cpxCS[m][0],r),im=cpxSc(cpxCS[m][1],r),th=cpxAg(m,6);
   return KQ("cpx_ta","សរសេរ $z="+r+"\\left(\\cos"+th+"+i\\sin"+th+"\\right)$ ជាទម្រង់ពិជគណិត $a+bi$ ។ រក $a$ និង $b$",[A(cpxPE(re),cpxPT(re),"num","a ="),A(cpxPE(im),cpxPT(im),"num","b =")],"$\\cos"+th+"="+cpxPT(cpxCS[m][0])+"$ , $\\sin"+th+"="+cpxPT(cpxCS[m][1])+"$ ⇒ $z="+cpxZT(re,im)+"$")},
 function(){var kk=ri(1,3);
   if(Math.random()<.5){var m=pick([1,2,4,5,7,8,10,11]),mm=m>6?m-12:m,re=cpxSc(cpxCS[m][0],2*kk),im=cpxSc(cpxCS[m][1],2*kk);
     return KQ("cpx_at","សរសេរ $z="+cpxZT(re,im)+"$ ជាទម្រង់ត្រីកោណមាត្រ $r(\\cos\\theta+i\\sin\\theta)$ ដែល $-\\pi<\\theta\\le\\pi$ ។ រក $r$ និង $\\theta$",[A(2*kk,null,"num","r ="),A(cpxAe(mm,6),cpxAg(mm,6),"num","θ =")],"$r=\\sqrt{a^2+b^2}="+2*kk+"$ · $\\cos\\theta="+cpxPT(cpxCS[m][0])+"$ , $\\sin\\theta="+cpxPT(cpxCS[m][1])+"$ ⇒ $\\theta="+cpxAg(mm,6)+"$")}
   var sa=pick([1,-1]),sb=pick([1,-1]),q4=sa>0?(sb>0?1:-1):(sb>0?3:-3);
   return KQ("cpx_at","សរសេរ $z="+cx(sa*kk,sb*kk)+"$ ជាទម្រង់ត្រីកោណមាត្រ $r(\\cos\\theta+i\\sin\\theta)$ ដែល $-\\pi<\\theta\\le\\pi$ ។ រក $r$ និង $\\theta$",[A((kk===1?"":kk+"*")+"sqrt(2)",(kk===1?"":kk)+"\\sqrt{2}","num","r ="),A(cpxAe(q4,4),cpxAg(q4,4),"num","θ =")],"$r=\\sqrt{"+kk*kk+"+"+kk*kk+"}="+(kk===1?"":kk)+"\\sqrt2$ · $\\tan\\theta="+(sa*sb)+"$ ⇒ $\\theta="+cpxAg(q4,4)+"$")}],.55);
mix(G[11],3,[
 function(){var m=pick([1,2,4,5,10,11]),n=ri(2,8),R=Math.pow(2,n),i2=(m*n)%12,re=cpxSc(cpxCS[i2][0],R),im=cpxSc(cpxCS[i2][1],R),z0=cpxZT(cpxSc(cpxCS[m][0],2),cpxSc(cpxCS[m][1],2));
   return KQ("cpx_dm","ប្រើរូបមន្តដឺម័រ គណនា $\\left("+z0+"\\right)^{"+n+"}$ ជាទម្រង់ $a+bi$",[A(cpxPE(re),cpxPT(re),"num","a ="),A(cpxPE(im),cpxPT(im),"num","b =")],"$z=2\\left(\\cos"+cpxAg(m,6)+"+i\\sin"+cpxAg(m,6)+"\\right)$ ⇒ $z^{"+n+"}="+R+"\\left(\\cos"+cpxAg(m*n,6)+"+i\\sin"+cpxAg(m*n,6)+"\\right)="+cpxZT(re,im)+"$")},
 function(){var n=ri(2,5)*2,sb=pick([1,-1]),z=[1,0];for(var i=0;i<n;i++)z=[z[0]-sb*z[1],z[0]*sb+z[1]];
   return KQ("cpx_dm1","ប្រើទម្រង់ត្រីកោណមាត្រ និងរូបមន្តដឺម័រ គណនា $("+cx(1,sb)+")^{"+n+"}$",[A(z[0],null,"num","a ="),A(z[1],null,"num","b =")],"$"+cx(1,sb)+"=\\sqrt2\\left(\\cos\\left("+(sb<0?"-":"")+"\\frac{\\pi}{4}\\right)+i\\sin\\left("+(sb<0?"-":"")+"\\frac{\\pi}{4}\\right)\\right)$ ⇒ $z^{"+n+"}=2^{"+n/2+"}(\\cos "+cpxAg(sb*n,4)+"+i\\sin "+cpxAg(sb*n,4)+")="+cx(z[0],z[1])+"$")},
 function(){var n=pick([3,6]),j=n===3?4:2,re=cpxCS[j][0],im=cpxCS[j][1];
   return KQ("cpx_ru","ឫសទី $"+n+"$ នៃ $1$ គឺ $z^{"+n+"}=1$ ។ រកឫសដែលមានអាគុយម៉ង់ $\\dfrac{2\\pi}{"+n+"}$ ជាទម្រង់ $a+bi$",[A(cpxZE(n===3?re:cpxCS[2][0],n===3?im:cpxCS[2][1]),cpxZT(n===3?re:cpxCS[2][0],n===3?im:cpxCS[2][1]),"num","z =")],"$z_k=\\cos\\dfrac{2k\\pi}{"+n+"}+i\\sin\\dfrac{2k\\pi}{"+n+"}$ ⇒ $k=1$ ៖ $z="+cpxZT(n===3?re:cpxCS[2][0],n===3?im:cpxCS[2][1])+"$")},
 function(){var kk=pick([2,4,6]),re=cpxP(-kk,2),im=cpxP(kk,2,3);
   return KQ("cpx_rc","ដោះស្រាយ $z^3="+kk*kk*kk+"$ ក្នុង $\\mathbb C$ ។ សរសេរឫសដែលមានផ្នែកនិម្មិតវិជ្ជមាន",[A(cpxZE(re,im),cpxZT(re,im),"num","z =")],"$z=\\sqrt[3]{"+kk*kk*kk+"}\\left(\\cos\\dfrac{2\\pi}{3}+i\\sin\\dfrac{2\\pi}{3}\\right)="+kk+"\\left(-\\dfrac12+\\dfrac{\\sqrt3}{2}i\\right)="+cpxZT(re,im)+"$")},
 function(){var a1=ri(-4,4),b1=ri(-4,4),r=ri(1,6);
   return KQ("cpx_ci","ក្នុងប្លង់កុំផ្លិច សំណុំចំណុច $M(z)$ ដែល $|z-("+cx(a1,b1)+")|="+r+"$ ជារង្វង់មួយ ។ រកកូអរដោនេផ្ចិត $(x_0;y_0)$ និងកាំ $R$",[A(a1,null,"num","x₀ ="),A(b1,null,"num","y₀ ="),A(r,null,"num","R =")],"$|z-z_A|=R$ ⇒ $M$ ស្ថិតនៅចម្ងាយ $R$ ពី $A("+a1+";"+b1+")$ ⇒ $R="+r+"$")},
 function(){var a1=ri(-3,3),b1=ri(-3,3),a2,b2;do{a2=ri(-3,3);b2=ri(-3,3)}while(b2===b1);
   var m=fr(-(a2-a1),b2-b1),p=fr(a2*a2+b2*b2-a1*a1-b1*b1,2*(b2-b1)),pre=Math.random()<.4?"📡 ស្ថានីយ៍ពីរនៅ $A$ និង $B$ ក្នុងប្លង់កុំផ្លិច ។ ":"";
   return KQ("cpx_bs",pre+"សំណុំចំណុច $M(z)$ ដែល $|z-("+cx(a1,b1)+")|=|z-("+cx(a2,b2)+")|$ ជាបន្ទាត់មួយ (មេដ្យាទ័រនៃអង្កត់ $AB$) ។ សរសេរជា $y=mx+p$ ។ រក $m$ និង $p$",[A(m.s,m.t,"num","m ="),A(p.s,p.t,"num","p =")],"$(x"+sg(-a1,0)+")^2+(y"+sg(-b1,0)+")^2=(x"+sg(-a2,0)+")^2+(y"+sg(-b2,0)+")^2$ ⇒ $"+2*(a2-a1)+"x"+sg(2*(b2-b1),0)+"y="+(a2*a2+b2*b2-a1*a1-b1*b1)+"$ ⇒ $m="+m.t+"$ , $p="+p.t+"$")}],.55);
/* ---- កោនិក (cnk_)៖ ប៉ារ៉ាបូល · អេលីប · អ៊ីពែបូល — បង្កើតធាតុស្អាតមុន រួចពន្លាតជាសមីការទូទៅ ---- */
function cnkSq(v,h){return h?"("+v+sg(-h,0)+")^{2}":v+"^{2}"}
function cnkGen(A0,C0,D0,E0,F0){var t="";[[A0,"x^{2}"],[C0,"y^{2}"],[D0,"x"],[E0,"y"]].forEach(function(p){if(p[0])t+=co(p[0],p[1],!t)});return t+sc(F0)}
mix(G[81],1,[
 function(){var p=nz(-4,4),o=Math.random()<.5;
   return KQ(o?"cnk_p1":"cnk_p1v","ប៉ារ៉ាបូល $"+(o?"y":"x")+"^2="+kx(4*p,o?"x":"y")+"$ មានកំពូល $O$ ។ រកកំណុំ $F"+(o?"(x_F;0)":"(0;y_F)")+"$ និងបន្ទាត់ប្រាប់ទិស $"+(o?"x":"y")+"=d$",[A(p,null,"num",(o?"x_F":"y_F")+" ="),A(-p,null,"num","d =")],"$"+(o?"y":"x")+"^2=4p"+(o?"x":"y")+"$ ⇒ $4p="+4*p+"$ ⇒ $p="+p+"$ · $F"+(o?"("+p+";0)":"(0;"+p+")")+"$ · $"+(o?"x":"y")+"="+(-p)+"$",(o?"y^2=":"x^2=")+(4*p)+(o?"x":"y"))},
 function(){var p=nz(-5,5),o=Math.random()<.5;
   return KQ(o?"cnk_p2":"cnk_p2v","ប៉ារ៉ាបូលមានកំពូល $O$ និងកំណុំ $F"+(o?"("+p+";0)":"(0;"+p+")")+"$ ។ សមីការគឺ $"+(o?"y":"x")+"^2=K"+(o?"x":"y")+"$ ។ រក $K$",[A(4*p,null,"num","K =")],"$K=4p=4\\cdot"+sgp(p)+"="+4*p+"$")}],.55);
mix(G[82],1,[
 function(){var T=pick(ELT),o=Math.random()<.5,a2=T[0]*T[0],b2=T[1]*T[1];
   return KQ(o?"cnk_e1":"cnk_e1y","អេលីប $\\dfrac{x^2}{"+(o?a2:b2)+"}+\\dfrac{y^2}{"+(o?b2:a2)+"}=1$ ($a>b>0$) ។ រក $a$ , $b$ និង $c$",[A(T[0],null,"num","a ="),A(T[1],null,"num","b ="),A(T[2],null,"num","c =")],"$a^2="+a2+"$ , $b^2="+b2+"$ ⇒ $c^2=a^2-b^2="+T[2]*T[2]+"$ ⇒ $c="+T[2]+"$")},
 function(){var T=pick(ELT),e=fr(T[2],T[0]);
   return KQ("cnk_e2","អេលីបមានផ្ចិត $O$ កំពូលធំ $A(\\pm"+T[0]+";0)$ និងចំណាកផ្ចិត $e="+e.t+"$ ។ រក $c$ និង $b^2$",[A(T[2],null,"num","c ="),A(T[1]*T[1],null,"num","b² =")],"$c=ea="+T[2]+"$ · $b^2=a^2-c^2="+T[0]*T[0]+"-"+T[2]*T[2]+"="+T[1]*T[1]+"$")}],.55);
mix(G[83],1,[
 function(){var T=pick(HYT),o=Math.random()<.5,a2=T[0]*T[0],b2=T[1]*T[1];
   return KQ(o?"cnk_h1":"cnk_h1y","អ៊ីពែបូល $"+(o?"\\dfrac{x^2}{"+a2+"}-\\dfrac{y^2}{"+b2+"}":"\\dfrac{y^2}{"+a2+"}-\\dfrac{x^2}{"+b2+"}")+"=1$ ។ រក $a$ , $b$ និង $c$ ($c^2=a^2+b^2$)",[A(T[0],null,"num","a ="),A(T[1],null,"num","b ="),A(T[2],null,"num","c =")],"$a^2="+a2+"$ , $b^2="+b2+"$ ⇒ $c^2="+(a2+b2)+"$ ⇒ $c="+T[2]+"$")},
 function(){var T=pick(HYT),m=fr(T[1],T[0]),e=fr(T[2],T[0]);
   return KQ("cnk_h2","អ៊ីពែបូល $\\dfrac{x^2}{"+T[0]*T[0]+"}-\\dfrac{y^2}{"+T[1]*T[1]+"}=1$ ។ អាស៊ីមតូតមានសមីការ $y=\\pm mx$ ។ រក $m>0$ និងចំណាកផ្ចិត $e$",[A(m.s,m.t,"num","m ="),A(e.s,e.t,"num","e =")],"$m=\\dfrac{b}{a}=\\dfrac{"+T[1]+"}{"+T[0]+"}="+m.t+"$ · $e=\\dfrac{c}{a}=\\dfrac{"+T[2]+"}{"+T[0]+"}="+e.t+"$")}],.55);
mix(G[81],2,[
 function(){var h=nz(-4,4),k=nz(-4,4),p=nz(-3,3);
   return KQ("cnk_ps","ប៉ារ៉ាបូល $"+cnkGen(0,1,-4*p,-2*k,k*k+4*p*h)+"=0$ ។ សរសេរជា $(y-y_S)^2=4p(x-x_S)$ ។ រកកំពូល $S(x_S;y_S)$ និង $p$",[A(h,null,"num","x_S ="),A(k,null,"num","y_S ="),A(p,null,"num","p =")],"$"+cnkSq("y",k)+"="+kx(4*p,"x")+sg(-4*p*h,0)+"="+(4*p)+"("+(h?"x"+sg(-h,0):"x")+")$ ⇒ $S("+h+";"+k+")$ , $p="+p+"$")}],.55);
mix(G[82],2,[
 function(){var T=pick(ELT),a=T[0],b=T[1],c=T[2],h=nz(-3,3),kk=nz(-3,3),o=Math.random()<.5,A0=o?b*b:a*a,C0=o?a*a:b*b;
   var F0=A0*h*h+C0*kk*kk-a*a*b*b;
   return KQ(o?"cnk_es":"cnk_esy","អេលីប $"+cnkGen(A0,C0,-2*A0*h,-2*C0*kk,F0)+"=0$ ។ រកផ្ចិត $I(h;k)$ និងចម្ងាយកំណុំ $c$ (កំណុំម្ខាងពីផ្ចិត)",[A(h,null,"num","h ="),A(kk,null,"num","k ="),A(c,null,"num","c =")],"បំពេញការ៉េ ៖ $"+A0+cnkSq("x",h)+"+"+C0+cnkSq("y",kk)+"="+a*a*b*b+"$ ⇒ $\\dfrac{"+cnkSq("x",h)+"}{"+(o?a*a:b*b)+"}+\\dfrac{"+cnkSq("y",kk)+"}{"+(o?b*b:a*a)+"}=1$ ⇒ $I("+h+";"+kk+")$ · $c^2="+a*a+"-"+b*b+"="+c*c+"$ ⇒ $c="+c+"$")}],.55);
mix(G[83],2,[
 function(){var T=pick(HYT),a=T[0],b=T[1],c=T[2],h=nz(-3,3),kk=nz(-3,3),F0=b*b*h*h-a*a*kk*kk-a*a*b*b;
   return KQ("cnk_hs","អ៊ីពែបូល $"+cnkGen(b*b,-a*a,-2*b*b*h,2*a*a*kk,F0)+"=0$ ។ រកផ្ចិត $I(h;k)$ និងចម្ងាយកំណុំ $c$",[A(h,null,"num","h ="),A(kk,null,"num","k ="),A(c,null,"num","c =")],"បំពេញការ៉េ ៖ $"+b*b+cnkSq("x",h)+"-"+a*a+cnkSq("y",kk)+"="+a*a*b*b+"$ ⇒ $\\dfrac{"+cnkSq("x",h)+"}{"+a*a+"}-\\dfrac{"+cnkSq("y",kk)+"}{"+b*b+"}=1$ ⇒ $I("+h+";"+kk+")$ · $c^2="+a*a+"+"+b*b+"="+c*c+"$ ⇒ $c="+c+"$")}],.55);
mix(G[83],3,[
 function(){var a=ri(1,5),b=ri(1,5),h=nz(-3,3),kk=nz(-3,3),m=fr(b,a),p=fr(a*kk-b*h,a);
   return KQ("cnk_ha","អ៊ីពែបូល $\\dfrac{"+cnkSq("x",h)+"}{"+a*a+"}-\\dfrac{"+cnkSq("y",kk)+"}{"+b*b+"}=1$ មានអាស៊ីមតូតពីរ ។ សរសេរអាស៊ីមតូតដែលមានមេគុណប្រាប់ទិសវិជ្ជមានជា $y=mx+p$ ។ រក $m$ និង $p$",[A(m.s,m.t,"num","m ="),A(p.s,p.t,"num","p =")],"$y"+sg(-kk,0)+"=\\pm\\dfrac{"+b+"}{"+a+"}(x"+sg(-h,0)+")$ ⇒ $m="+m.t+"$ · $p="+kk+"-"+m.t+"\\cdot"+sgp(h)+"="+p.t+"$")}],.55);
mix(G[81],3,[
 function(){var p=nz(-3,3),t=nz(-3,3),x0=p*t*t,y0=2*p*t,m=fr(1,t);
   return KQ("cnk_pt","ប៉ារ៉ាបូល $y^2="+kx(4*p,"x")+"$ ។ សរសេរសមីការបន្ទាត់ប៉ះត្រង់ចំណុច $M("+x0+";"+y0+")$ ជាទម្រង់ $y=mx+b$ ។ រក $m$ និង $b$",[A(m.s,m.t,"num","m ="),A(p*t,null,"num","b =")],"បន្ទាត់ប៉ះ ៖ $y_My="+2*p+"(x+"+sgp(x0)+")$ ⇒ $"+kx(y0,"y")+"="+kx(2*p,"x")+sg(2*p*x0,0)+"$ ⇒ $m="+m.t+"$ , $b="+p*t+"$")},
 function(){var pp=ri(1,5),j=ri(1,3),r=2*pp*j,d=pp*j*j;
   return KQ("cnk_dish","📡 ចានទទួលសញ្ញាផ្កាយរណបមានផ្នែកកាត់ជាប៉ារ៉ាបូល $x^2=4py$ (កំពូលនៅ $O$) ។ ចានមានអង្កត់ផ្ចិត $"+2*r+"$ cm និងជម្រៅ $"+d+"$ cm ។ ត្រូវដាក់ឧបករណ៍ទទួលនៅកំណុំ ។ រកចម្ងាយពីកំពូលដល់កំណុំ $p$ (cm)",[A(pp,null,"num","p =")],"ចំណុចគែមចាន $("+r+";"+d+")$ ⇒ $"+r*r+"=4p\\cdot"+d+"$ ⇒ $p=\\dfrac{"+r*r+"}{"+4*d+"}="+pp+"$ cm")}],.55);
mix(G[82],3,[
 function(){var a=5*ri(1,3),b=5*((a/5+ri(0,1))%3+1),sx=pick([1,-1]),sy=pick([1,-1]),x0=sx*3*a/5,y0=sy*4*b/5,m=fr(-3*b*sx*sy,4*a),bb=fr(5*b*sy,4);
   return KQ(a>=b?"cnk_et":"cnk_ety","អេលីប $\\dfrac{x^2}{"+a*a+"}+\\dfrac{y^2}{"+b*b+"}=1$ ។ សរសេរសមីការបន្ទាត់ប៉ះត្រង់ចំណុច $M("+x0+";"+y0+")$ ជាទម្រង់ $y=mx+b$ ។ រក $m$ និង $b$",[A(m.s,m.t,"num","m ="),A(bb.s,bb.t,"num","b =")],"បន្ទាត់ប៉ះ ៖ $\\dfrac{"+x0+"x}{"+a*a+"}+\\dfrac{"+y0+"y}{"+b*b+"}=1$ ⇒ $m="+m.t+"$ , $b="+bb.t+"$")},
 function(){var T=pick(ELT),K=ri(1,3);
   return KQ("cnk_gal","🏛️ សាលមួយមានជញ្ជាំងរាងអេលីប (Whispering Gallery) ប្រវែង $"+2*T[0]*K+"$ m ទទឹង $"+2*T[1]*K+"$ m ។ មនុស្សពីរនាក់ឈរត្រង់កំណុំទាំងពីរ ទើបឮសំឡេងខ្សឹបគ្នា ។ តើពួកគេឈរឆ្ងាយពីគ្នាប៉ុន្មានម៉ែត្រ?",[A(2*T[2]*K,null,"num","d =")],"$a="+T[0]*K+"$ , $b="+T[1]*K+"$ ⇒ $c=\\sqrt{a^2-b^2}="+T[2]*K+"$ ⇒ $FF'=2c="+2*T[2]*K+"$ m")}],.55);
/* ---- ប្រូបាប (prb_)៖ ចំនួនករណី · លក្ខខណ្ឌ · ប៊ែរនូយី · ប៊េយេស · អថេរចៃដន្យ — បង្កើតចំនួន/ប្រភាគស្អាតមុន ---- */
function prbF(f){return f.d===1?String(f.n):"\\dfrac{"+f.n+"}{"+f.d+"}"}
mix(G[71],1,[
 function(){var r=ri(3,6),b=ri(2,5),t=r+b,f=fr(cnk(r,2)*b,cnk(t,3));
   return KQ("prb_urn","ប្រអប់មួយមានឃ្លីក្រហម $"+r+"$ និងឃ្លីខៀវ $"+b+"$ ។ ចាប់យកព្រមគ្នា $3$ ។ គណនាប្រូបាបដែលបានក្រហម $2$ និងខៀវ $1$",[A(f.s,f.t,"num","P =")],"$n(\\Omega)=C_{"+t+"}^3="+cnk(t,3)+"$ · $n(A)=C_{"+r+"}^2\\cdot C_{"+b+"}^1="+cnk(r,2)*b+"$ ⇒ $P="+f.t+"$")},
 function(){var m=ri(3,6),w=ri(2,5),t=m+w,f=fr(cnk(w,2)*m,cnk(t,3));
   return KQ("prb_com","ក្រុមមួយមានបុរស $"+m+"$ នាក់ និងស្ត្រី $"+w+"$ នាក់ ។ ជ្រើសរើសគណៈកម្មការ $3$ នាក់ដោយចៃដន្យ ។ គណនាប្រូបាបដែលមានស្ត្រីចំនួន $2$ នាក់ ពិតប្រាកដ",[A(f.s,f.t,"num","P =")],"$n(\\Omega)=C_{"+t+"}^3="+cnk(t,3)+"$ · $n(A)=C_{"+w+"}^2\\cdot C_{"+m+"}^1="+cnk(w,2)*m+"$ ⇒ $P="+f.t+"$")},
 function(){var n=ri(5,9),ev=Math.random()<.5;
   if(ev){var f=fr(Math.floor(n/2),n);return KQ("prb_num","បង្កើតចំនួនបីខ្ទង់ដែលខ្ទង់ខុសគ្នា ពីលេខ $1,2,\\dots,"+n+"$ ។ ជ្រើសរើសមួយចំនួនដោយចៃដន្យ ។ គណនាប្រូបាបដែលវាជាចំនួនគូ",[A(f.s,f.t,"num","P =")],"$n(\\Omega)=A_{"+n+"}^3="+n*(n-1)*(n-2)+"$ · ខ្ទង់ឯកគូ ៖ $"+Math.floor(n/2)+"$ វិធី · $n(A)="+Math.floor(n/2)*(n-1)*(n-2)+"$ ⇒ $P="+f.t+"$")}
   var d=ri(1,n-2),g=fr(n-d,n);return KQ("prb_num","បង្កើតចំនួនបីខ្ទង់ដែលខ្ទង់ខុសគ្នា ពីលេខ $1,2,\\dots,"+n+"$ ។ ជ្រើសរើសមួយចំនួនដោយចៃដន្យ ។ គណនាប្រូបាបដែលខ្ទង់រយធំជាង $"+d+"$",[A(g.s,g.t,"num","P =")],"ខ្ទង់រយមាន $"+(n-d)+"$ ជម្រើស ក្នុងចំណោម $"+n+"$ ⇒ $P=\\dfrac{"+(n-d)+"\\cdot"+(n-1)*(n-2)+"}{"+n*(n-1)*(n-2)+"}="+g.t+"$")},
 function(){var n=ri(5,8),f=fr(6,n*(n-1));
   return KQ("prb_arr","មនុស្ស $"+n+"$ នាក់ អង្គុយជួរមួយដោយចៃដន្យ ។ គណនាប្រូបាបដែល $A$ , $B$ និង $C$ អង្គុយជាប់គ្នា (ជាប់ជាមួយគ្នាទាំងបី)",[A(f.s,f.t,"num","P =")],"$n(\\Omega)="+n+"!$ · រាប់ $A,B,C$ ជាប្លុកមួយ ៖ $3!\\cdot("+(n-2)+")!$ ⇒ $P=\\dfrac{6\\cdot"+(n-2)+"!}{"+n+"!}=\\dfrac{6}{"+n*(n-1)+"}="+f.t+"$")}],.55);
mix(G[71],2,[
 function(){var N=pick([20,24,30,40]),nb=ri(5,N-5),nab=ri(2,nb-1),f=fr(nab,nb);
   return KQ("prb_cond","ក្នុងថ្នាក់មួយ $P(B)=\\dfrac{"+nb+"}{"+N+"}$ និង $P(A\\cap B)=\\dfrac{"+nab+"}{"+N+"}$ ។ គណនា $P(A\\mid B)$",[A(f.s,f.t,"num","P =")],"$P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}=\\dfrac{"+nab+"}{"+nb+"}="+f.t+"$")},
 function(){var a=pick([[1,2],[1,3],[2,3],[1,4],[3,4]]),c=pick([[1,5],[2,5],[1,3],[1,2],[3,5]]),pi=fr(a[0]*c[0],a[1]*c[1]),pu=fr(a[0]*c[1]+c[0]*a[1]-a[0]*c[0],a[1]*c[1]);
   return KQ("prb_ind","ព្រឹត្តិការណ៍ $A$ និង $B$ ឯករាជ្យ ដែល $P(A)=\\dfrac{"+a[0]+"}{"+a[1]+"}$ និង $P(B)=\\dfrac{"+c[0]+"}{"+c[1]+"}$ ។ គណនា $P(A\\cap B)$ និង $P(A\\cup B)$",[A(pi.s,pi.t,"num","P(A∩B) ="),A(pu.s,pu.t,"num","P(A∪B) =")],"$P(A\\cap B)=P(A)P(B)="+pi.t+"$ · $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)="+pu.t+"$")},
 function(){var r1=ri(1,5),b1=ri(1,5),r2=ri(1,5),b2=ri(1,5),t1=r1+b1,t2=r2+b2,f=fr(r1*t2+r2*t1,2*t1*t2);
   return KQ("prb_tot","ប្រអប់ទី១ មានឃ្លីក្រហម $"+r1+"$ ខៀវ $"+b1+"$ ។ ប្រអប់ទី២ មានក្រហម $"+r2+"$ ខៀវ $"+b2+"$ ។ ជ្រើសប្រអប់មួយដោយចៃដន្យ (ស្មើគ្នា) រួចចាប់ឃ្លីមួយ ។ គណនាប្រូបាបដែលបានឃ្លីក្រហម",[A(f.s,f.t,"num","P =")],"$P(R)=\\dfrac12\\cdot\\dfrac{"+r1+"}{"+t1+"}+\\dfrac12\\cdot\\dfrac{"+r2+"}{"+t2+"}="+f.t+"$")},
 function(){var pr=pick([[1,2],[1,3],[1,4],[2,3],[3,4]]),n=ri(3,5),q=pr[1]-pr[0];
   if(Math.random()<.5){var f=fr(Math.pow(pr[1],n)-Math.pow(q,n),Math.pow(pr[1],n));
     return KQ("prb_bin","បោះ/ព្យាយាម $"+n+"$ ដងឯករាជ្យ ដែលជោគជ័យម្ដងៗមានប្រូបាប $\\dfrac{"+pr[0]+"}{"+pr[1]+"}$ ។ គណនាប្រូបាបដែលជោគជ័យ យ៉ាងតិចម្ដង",[A(f.s,f.t,"num","P =")],"$P=1-P(X=0)=1-\\left(\\dfrac{"+q+"}{"+pr[1]+"}\\right)^{"+n+"}="+f.t+"$")}
   var kk=ri(1,n-1),g=fr(cnk(n,kk)*Math.pow(pr[0],kk)*Math.pow(q,n-kk),Math.pow(pr[1],n));
   return KQ("prb_bin","អ្នកបាញ់ម្នាក់បាញ់ $"+n+"$ គ្រាប់ឯករាជ្យ ដោយត្រូវម្ដងៗមានប្រូបាប $\\dfrac{"+pr[0]+"}{"+pr[1]+"}$ ។ គណនាប្រូបាបដែលត្រូវ $"+kk+"$ គ្រាប់ ពិតប្រាកដ",[A(g.s,g.t,"num","P =")],"$X\\sim B("+n+";\\frac{"+pr[0]+"}{"+pr[1]+"})$ ⇒ $P(X="+kk+")=C_{"+n+"}^{"+kk+"}\\left(\\dfrac{"+pr[0]+"}{"+pr[1]+"}\\right)^{"+kk+"}\\left(\\dfrac{"+q+"}{"+pr[1]+"}\\right)^{"+(n-kk)+"}="+g.t+"$")}],.55);
mix(G[71],3,[
 function(){var sA=pick([30,40,50,60,70]),dA=ri(1,4),dB=ri(2,6),nA=sA*dA,nB=(100-sA)*dB,pd=fr(nA+nB,10000),pa=fr(nA,nA+nB);
   return KQ("prb_fac","🏭 រោងចក្រមួយមានម៉ាស៊ីន $A$ ផលិត $"+sA+"\\%$ និងម៉ាស៊ីន $B$ ផលិត $"+(100-sA)+"\\%$ នៃផលិតផលសរុប ។ អត្រាខូចរបស់ $A$ គឺ $"+dA+"\\%$ និង $B$ គឺ $"+dB+"\\%$ ។ (ក) គណនា $P(D)$ ប្រូបាបដែលផលិតផលមួយខូច (ខ) ផលិតផលមួយខូច ។ គណនាប្រូបាបដែលវាមកពីម៉ាស៊ីន $A$",[A(pd.s,pd.t,"num","(ក) P(D) ="),A(pa.s,pa.t,"num","(ខ) P(A|D) =")],"$P(D)=\\dfrac{"+sA+"}{100}\\cdot\\dfrac{"+dA+"}{100}+\\dfrac{"+(100-sA)+"}{100}\\cdot\\dfrac{"+dB+"}{100}="+pd.t+"$ · $P(A\\mid D)=\\dfrac{P(A\\cap D)}{P(D)}=\\dfrac{"+nA+"}{"+(nA+nB)+"}="+pa.t+"$")},
 function(){var pv=ri(1,5),se=pick([80,90,95]),sp=pick([90,95]),nS=pv*se,nH=(100-pv)*(100-sp),pp=fr(nS+nH,10000),pr=fr(nS,nS+nH);
   return KQ("prb_med","🩺 ជំងឺមួយមានអ្នកឈឺ $"+pv+"\\%$ ក្នុងប្រជាជន ។ តេស្តរកឃើញអ្នកឈឺត្រូវ $"+se+"\\%$ (សមត្ថភាពរកឃើញ) ហើយអ្នកមិនឈឺបានលទ្ធផលអវិជ្ជមាន $"+sp+"\\%$ ។ (ក) គណនាប្រូបាបដែលតេស្តវិជ្ជមាន (ខ) បុគ្គលម្នាក់ដែលតេស្តវិជ្ជមាន ។ គណនាប្រូបាបដែលគាត់ឈឺពិត",[A(pp.s,pp.t,"num","(ក) P(+) ="),A(pr.s,pr.t,"num","(ខ) P(ឈឺ|+) =")],"$P(+)=\\dfrac{"+pv+"}{100}\\cdot\\dfrac{"+se+"}{100}+\\dfrac{"+(100-pv)+"}{100}\\cdot\\dfrac{"+(100-sp)+"}{100}="+pp.t+"$ · ប៊េយេស ៖ $P(\\text{ឈឺ}\\mid +)=\\dfrac{"+nS+"}{"+(nS+nH)+"}="+pr.t+"$")},
 function(){var N=pick([10,12,20]),xs=[nz(-4,0),ri(1,3),ri(4,8)],cs,c1,c2,c3;
   do{c1=ri(1,N-2);c2=ri(1,N-c1-1);c3=N-c1-c2}while(c3<1);cs=[c1,c2,c3];
   var S=xs[0]*c1+xs[1]*c2+xs[2]*c3,S2=xs[0]*xs[0]*c1+xs[1]*xs[1]*c2+xs[2]*xs[2]*c3,E=fr(S,N),V=fr(S2*N-S*S,N*N),a=fr(c3,N);
   return KQ("prb_dist","អថេរចៃដន្យ $X$ មានតារាងច្បាប់ប្រូបាប ៖ $\\begin{array}{c|ccc}x_i&"+xs[0]+"&"+xs[1]+"&"+xs[2]+"\\\\\\hline P(X=x_i)&\\frac{"+c1+"}{"+N+"}&\\frac{"+c2+"}{"+N+"}&a\\end{array}$ ។ រក $a$ , $E(X)$ និង $V(X)$",[A(a.s,a.t,"num","a ="),A(E.s,E.t,"num","E(X) ="),A(V.s,V.t,"num","V(X) =")],"$a=1-\\dfrac{"+(c1+c2)+"}{"+N+"}="+a.t+"$ · $E(X)=\\sum x_ip_i=\\dfrac{"+S+"}{"+N+"}="+E.t+"$ · $V(X)=E(X^2)-E(X)^2=\\dfrac{"+S2+"}{"+N+"}-\\left("+E.t+"\\right)^2="+V.t+"$")},
 function(){var r=ri(2,5),b=ri(2,5),t=r+b,p1=fr(2*r*b,t*(t-1)),E=fr(2*r,t);
   return KQ("prb_dx","ប្រអប់មួយមានឃ្លីក្រហម $"+r+"$ និងខៀវ $"+b+"$ ។ ចាប់យកព្រមគ្នា $2$ ។ តាង $X$ ជាចំនួនឃ្លីក្រហមដែលចាប់បាន ។ គណនា $P(X=1)$ និង $E(X)$",[A(p1.s,p1.t,"num","P(X=1) ="),A(E.s,E.t,"num","E(X) =")],"$P(X=1)=\\dfrac{C_{"+r+"}^1C_{"+b+"}^1}{C_{"+t+"}^2}="+p1.t+"$ · $E(X)=0\\cdot P_0+1\\cdot P_1+2\\cdot P_2=\\dfrac{2\\cdot"+r+"}{"+t+"}="+E.t+"$")}],.55);
/* ---- កោនិក ---- */
mix(G[81],2,[function(){var h=ri(-3,3),k=ri(-3,3),p=nz(-3,3);
   if(Math.random()<.5)return KQ("pd","ប៉ារ៉ាបូលមានកំពូល $S("+h+";"+k+")$ និងបន្ទាត់ប្រាប់ទិស $y="+(k-p)+"$ ។ សរសេរជា $"+sqx("x",h)+"=K"+lfx("y",k)+"$ រក $K$ និងកំណុំ $F$",[A(4*p,null,"num","K ="),A(h,null,"num","F: x ="),A(k+p,null,"num","F: y =")],
     "$p=y_S-y_d="+p+"$ ⇒ $K=4p="+4*p+"$ · $F(h;k+p)=("+h+";"+(k+p)+")$");
   return KQ("pdx","ប៉ារ៉ាបូលមានកំពូល $S("+h+";"+k+")$ និងបន្ទាត់ប្រាប់ទិស $x="+(h-p)+"$ ។ សរសេរជា $"+sqx("y",k)+"=K"+lfx("x",h)+"$ រក $K$ និងកំណុំ $F$",[A(4*p,null,"num","K ="),A(h+p,null,"num","F: x ="),A(k,null,"num","F: y =")],
     "$p=x_S-x_d="+p+"$ ⇒ $K=4p="+4*p+"$ · $F(h+p;k)=("+(h+p)+";"+k+")$")}],.35);
mix(G[82],2,[function(){var T=pick(TRI),a=T[2],c=T[0],e=fr(c,a);
   return KQ("en","អេលីបផ្ចិត $O$ មានកំពូល $(\\pm"+a+";0)$ និងចំណាកផ្ចិត $e="+e.t+"$ ។ រក $b^2$",[A(a*a-c*c,null,"num","b² =")],"$c=ea="+c+"$ · $b^2=a^2-c^2="+a*a+"-"+c*c+"="+(a*a-c*c)+"$")}],.35);
mix(G[83],2,[function(){var T=pick(TRI),c=T[2],a=T[0],h=ri(-3,6),k=ri(-3,3);
   return KQ("hd","ចំណុច $M$ គ្រប់ចំណុចនៃអ៊ីពែបូលផ្ទៀងផ្ទាត់ $|MF_1-MF_2|="+2*a+"$ ដែល $F_1("+(h-c)+";"+k+")$ , $F_2("+(h+c)+";"+k+")$ ។ សរសេរជា $\\dfrac{(x-h)^2}{a^2}-\\dfrac{(y-k)^2}{b^2}=1$",[A(h,null,"num","h ="),A(k,null,"num","k ="),A(a*a,null,"num","a² ="),A(c*c-a*a,null,"num","b² =")],
     "ផ្ចិតជាចំណុចកណ្ដាលនៃ $[F_1F_2]$ ⇒ $("+h+";"+k+")$ · $2a="+2*a+"$ · $c="+c+"$ · $b^2=c^2-a^2="+(c*c-a*a)+"$")}],.35);
mix(G[83],3,[function(){var T=pick([[3,4,5],[4,3,5]]),a=T[0],b=T[1],c=T[2],h=nz(-3,3),k=nz(-3,3),A2=a*a,B2=b*b,e=fr(c,a);
   return KQ("hc","អ៊ីពែបូល $"+B2+"x^2"+co(-2*B2*h,"x")+"-"+A2+"y^2"+co(2*A2*k,"y")+sc(B2*h*h-A2*k*k-A2*B2)+"=0$ ។ រកផ្ចិត $I(h;k)$ និងចំណាកផ្ចិត $e$",[A(h,null,"num","h ="),A(k,null,"num","k ="),A(e.s,e.t,"num","e =")],
     "បំពេញការេ ⇒ $\\dfrac{"+sqx("x",h)+"}{"+A2+"}-\\dfrac{"+sqx("y",k)+"}{"+B2+"}=1$ · $c=\\sqrt{"+A2+"+"+B2+"}="+c+"$ · $e=\\frac ca="+e.t+"$")}],.35);
/* ---- វ៉ិចទ័រក្នុងលំហ · ស្វ៊ែ · ចម្ងាយពីចំណុចទៅបន្ទាត់ ---- */
mix(G[102],1,[function(){var I=[ri(-3,3),ri(-3,3),ri(-3,3)],R=ri(1,5),d=I[0]*I[0]+I[1]*I[1]+I[2]*I[2]-R*R;
   return KQ("sr","ស្វ៊ែ $(S)\\colon x^2+y^2+z^2"+co(-2*I[0],"x")+co(-2*I[1],"y")+co(-2*I[2],"z")+sc(d)+"=0$ ។ រកផ្ចិត $I$ និងកាំ $R$",[A(I[0],null,"num","x =")].concat([A(I[1],null,"num","y ="),A(I[2],null,"num","z ="),A(R,null,"num","R =")]),
     "បំពេញការេ ⇒ $"+sqx("x",I[0])+"+"+sqx("y",I[1])+"+"+sqx("z",I[2])+"="+R*R+"$")}],.35);
mix(G[102],2,[function(){var A0,B0;do{A0=[ri(-3,4),ri(-3,4),ri(-3,4)];B0=A0.map(function(v){return v+2*ri(-3,3)})}while(A0.join()===B0.join());
   var I=A0.map(function(v,i){return(v+B0[i])/2}),R2=I.reduce(function(s,v,i){return s+(A0[i]-v)*(A0[i]-v)},0);
   return KQ("sd","ស្វ៊ែ $(S)$ មានអង្កត់ផ្ចិត $[AB]$ ដែល $A"+v3(A0)+"$ , $B"+v3(B0)+"$ ។ រកផ្ចិត $I$ និង $R^2$",[A(I[0],null,"num","x ="),A(I[1],null,"num","y ="),A(I[2],null,"num","z ="),A(R2,null,"num","R² =")],
     "$I$ ជាចំណុចកណ្ដាលនៃ $[AB]$ ⇒ $I"+v3(I)+"$ · $R^2=IA^2="+R2+"$ ⇒ $(S)\\colon "+sqx("x",I[0])+"+"+sqx("y",I[1])+"+"+sqx("z",I[2])+"="+R2+"$")}],.35);
mix(G[102],3,[function(){var A0=[ri(-3,3),ri(-3,3),ri(-3,3)],u,M,w,c,n2,u2;
   do{u=[ri(-2,2),ri(-2,2),ri(-2,2)];M=[ri(-3,3),ri(-3,3),ri(-3,3)];w=[0,1,2].map(function(i){return M[i]-A0[i]});c=[w[1]*u[2]-w[2]*u[1],w[2]*u[0]-w[0]*u[2],w[0]*u[1]-w[1]*u[0]];n2=c[0]*c[0]+c[1]*c[1]+c[2]*c[2];u2=u[0]*u[0]+u[1]*u[1]+u[2]*u[2]}while(!u2||!n2);
   var f=fr(n2,u2),t=f.d===1?sqS(f.n)[1]:"\\sqrt{"+f.t+"}",L=function(i){return lnr(A0[i],u[i])||"0"};
   return KQ("dl","គណនាចម្ងាយពីចំណុច $M"+v3(M)+"$ ទៅបន្ទាត់ $(L)\\colon x="+L(0)+"$ , $y="+L(1)+"$ , $z="+L(2)+"$",[A("sqrt("+n2+"/"+u2+")",t,"num","d =")],
     "$A"+v3(A0)+"\\in(L)$ , $\\vec u"+v3(u)+"$ · $\\overrightarrow{AM}\\times\\vec u="+v3(c)+"$ ⇒ $d=\\dfrac{\\|\\overrightarrow{AM}\\times\\vec u\\|}{\\|\\vec u\\|}=\\sqrt{\\frac{"+n2+"}{"+u2+"}}="+t+"$")}],.35);
/* មេរៀន (ថ្នាក់ទី១២ · តាមកម្មវិធីសិក្សា) */

/* ===== ពិពិធកម្មទម្រង់លំហាត់ ថ្នាក់ទី១២ (២០២៦-១១) — បំពេញក្រឡាដែលមានតិចជាង ៤ ទម្រង់ · kd = t…_… =====
   ជ្រើសចម្លើយមុន រួចបង្កើតទិន្នន័យ · vx12(l,lv,[…]) → ទម្រង់ថ្មីនីមួយៗមានឱកាសស្មើទម្រង់ដើម */
function K12(kd,q,a,s,f){var o=Q(q,a,s,f);o.kd=kd;return o}
var VXF={};   /* បញ្ជីរាបស្មើ (flat) ៖ ទម្រង់ដើម + ទម្រង់ vx ទាំងអស់ក្នុងមេរៀន×កម្រិតតែមួយ ជ្រើសស្មើគ្នា — មិនរុំជាន់ៗ (ជាន់ក្នុង ឱកាសធ្លាក់ 1/(n+1)ⁿ) */
function vx12(l,lv,L){if(!G[l])G[l]={};var k=l+"_"+lv,r=VXF[k],cur=G[l][lv];
  if(!r||r.fn!==cur){r={L:cur?[cur]:[],fn:null};r.fn=function(){return r.L[Math.floor(Math.random()*r.L.length)]()};VXF[k]=r;G[l][lv]=r.fn}
  r.L=r.L.concat(L)}
var TR12=[[3,4,5],[6,8,10],[5,12,13],[8,15,17]],QD12=[[1,2,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9]];
function fct(n){var r=1;for(var i=2;i<=n;i++)r*=i;return r}
/* ២.៣ ភាពជាប់ */
vx12(23,1,[function(){var a=nz(-4,4),b=ri(-5,5),c=ri(-5,5),v=a*c*c+b*c;return K12("t23_lim1","$f(x)="+polyT([a,b,0])+"$ ជាប់លើ $\\mathbb R$ ។ គណនា $\\displaystyle\\lim_{x\\to"+c+"}f(x)$",[A(v,null,"num","=")],"ពហុធាជាប់ ⇒ $f("+c+")="+v+"$")}]);
vx12(23,2,[function(){var a=nz(-5,5),b=nz(-5,5);while(a===-b)b++;return K12("t23_rat","រក $k$ ដើម្បីឱ្យ $f(x)=\\begin{cases}\\dfrac{x^2"+co(b-a,"x")+sg(-a*b,0)+"}{x"+sg(-a,0)+"} & x\\ne"+a+"\\\\ k & x="+a+"\\end{cases}$ ជាប់ត្រង់ $x="+a+"$",[A(a+b,null,"num","k =")],"$\\dfrac{(x"+sg(-a,0)+")(x"+sg(b,0)+")}{x"+sg(-a,0)+"}=x"+sg(b,0)+"\\to"+(a+b)+"$")}]);
vx12(23,3,[function(){var a=ri(1,4),c=ri(1,3),b=a*c*c-c;return K12("t23_pc","រក $a$ ដើម្បីឱ្យ $f(x)=\\begin{cases}ax^2 & x\\le"+c+"\\\\ x"+sg(b,0)+" & x>"+c+"\\end{cases}$ ជាប់ត្រង់ $x="+c+"$",[A(a,null,"num","a =")],"$a\\cdot"+(c*c)+"="+c+sg(b,0)+"$ ⇒ $a="+a+"$")}]);
/* ៣.១ ដេរីវេ */
vx12(31,1,[
 function(){var a=nz(-5,5),n=ri(2,6),b=nz(-6,6),i,P=[a];for(i=0;i<n-1;i++)P.push(0);P[n-1]=b;P.push(0);var D=[];for(i=0;i<n;i++)D.push(P[i]*(n-i));return K12("t31_pow","គណនា $f'(x)$ នៃ $f(x)="+polyT(P)+"$",[A(poly(D),polyT(D),"expr","f'(x) =")],"$(x^n)'=nx^{n-1}$ ⇒ $"+polyT(D)+"$")},
 function(){var c=[nz(-3,3),ri(-4,4),ri(-5,5),ri(-6,6)],k=ri(-2,2),v=3*c[0]*k*k+2*c[1]*k+c[2];return K12("t31_val","$f(x)="+polyT(c)+"$ ។ គណនា $f'("+k+")$",[A(v,null,"num","=")],"$f'(x)="+polyT([3*c[0],2*c[1],c[2]])+"$ ⇒ $"+v+"$")},
 function(){var a=nz(-6,6),k=ri(1,5),v=fr(a,2*k);return K12("t31_sqrt","$f(x)="+co(a,"\\sqrt x",true)+"$ ។ គណនា $f'("+(k*k)+")$",[A(v.s,v.t,"num","=")],"$f'(x)=\\dfrac{"+a+"}{2\\sqrt x}$ ⇒ $\\dfrac{"+a+"}{"+(2*k)+"}="+v.t+"$")}]);
vx12(31,2,[
 function(){var a=nz(-6,6);return K12("t31_exp","$f(x)=e^{"+co(a,"x",true)+"}$ ។ គណនា $f'(0)$",[A(a,null,"num","=")],"$f'(x)="+a+"e^{"+co(a,"x",true)+"}$ ⇒ $"+a+"$")},
 function(){var a=nz(-6,6),b=ri(1,9),v=fr(a,b);return K12("t31_ln","$f(x)=\\ln("+poly([a,b])+")$ ។ គណនា $f'(0)$",[A(v.s,v.t,"num","=")],"$f'(x)=\\dfrac{"+a+"}{"+poly([a,b])+"}$ ⇒ $"+v.t+"$")},
 function(){var a=nz(-6,6),f=pick(["sin","tan"]);return K12(f==="tan"?"t31_tan":"t31_sin","$f(x)=\\"+f+"("+co(a,"x",true)+")$ ។ គណនា $f'(0)$",[A(a,null,"num","=")],"$f'(0)="+a+"\\cdot"+(f==="sin"?"\\cos0":"(1+\\tan^20)")+"="+a+"$")}]);
vx12(31,3,[
 function(){var a=ri(-5,5);return K12("t31_prod","$f(x)=(x"+(a?sg(a,0):"")+")e^x$ ។ គណនា $f'(0)$",[A(1+a,null,"num","=")],"$f'(x)=e^x+(x"+(a?sg(a,0):"")+")e^x$ ⇒ $1"+sg(a,0)+"="+(1+a)+"$")},
 function(){var a=nz(-5,5),b=ri(-6,6),c=nz(-4,4),v=fr(a*c-b,c*c);return K12("t31_quot","$f(x)=\\dfrac{"+poly([a,b])+"}{x"+sg(c,0)+"}$ ។ គណនា $f'(0)$",[A(v.s,v.t,"num","=")],"$f'(x)=\\dfrac{"+a+"(x"+sg(c,0)+")-("+poly([a,b])+")}{(x"+sg(c,0)+")^2}$ ⇒ $\\dfrac{"+(a*c-b)+"}{"+(c*c)+"}="+v.t+"$")},
 function(){var a=nz(-3,3),b=nz(-3,3),n=ri(2,5),v=n*a*Math.pow(b,n-1);return K12("t31_chain","$f(x)=("+poly([a,b])+")^{"+n+"}$ ។ គណនា $f'(0)$",[A(v,null,"num","=")],"$f'(x)="+(n*a)+"("+poly([a,b])+")^{"+(n-1)+"}$ ⇒ $"+v+"$")}]);
/* ៣.២ អនុវត្តដេរីវេ */
vx12(32,1,[
 function(){var c=[nz(-3,3),ri(-4,4),ri(-5,5),ri(-5,5)],k=ri(-2,2),m=3*c[0]*k*k+2*c[1]*k+c[2];return K12("t32_slope","រកមេគុណប្រាប់ទិសនៃបន្ទាត់ប៉ះក្រាប $y="+polyT(c)+"$ ត្រង់ $x="+k+"$",[A(m,null,"num","m =")],"$y'("+k+")="+m+"$")},
 function(){var a=ri(1,12),k=ri(1,5);return K12("t32_vel","ចលនាមួយ $s(t)=t^3-"+(a===1?"":a)+"t$ (m) ។ គណនាល្បឿនត្រង់ $t="+k+"$",[A(3*k*k-a,null,"num","v =")],"$v=3t^2-"+a+"$ ⇒ $"+(3*k*k-a)+"$")},
 function(){var a=nz(-3,3);return K12("t32_tanp","សរសេរបន្ទាត់ប៉ះក្រាប $y=x^3$ ត្រង់ $x="+a+"$ ជា $y=mx+p$",[A(3*a*a,null,"num","m ="),A(-2*a*a*a,null,"num","p =")],"$m=3\\cdot"+(a*a)+"="+(3*a*a)+"$ · $p="+(a*a*a)+"-"+(3*a*a)+"\\cdot"+sgp(a)+"="+(-2*a*a*a)+"$")}]);
vx12(32,2,[
 function(){var a=ri(1,5);return K12("t32_dec","$f(x)=x^3-"+(3*a*a)+"x$ ចុះលើចន្លោះ $(\\alpha;\\beta)$ ។ រក $\\alpha$ និង $\\beta$",[A(-a,null,"num","α ="),A(a,null,"num","β =")],"$f'(x)=3(x^2-"+(a*a)+")<0$ ⇔ $-"+a+"<x<"+a+"$")},
 function(){var k=ri(1,9);return K12("t32_minc","រកតម្លៃអប្បបរមានៃ $f(x)=x+\\dfrac{"+(k*k)+"}{x}$ លើ $(0;+\\infty)$",[A(2*k,null,"num","m =")],"$f'(x)=1-\\dfrac{"+(k*k)+"}{x^2}=0$ ⇒ $x="+k+"$ ⇒ $f="+(2*k)+"$")},
 function(){var h=nz(-4,4),k=ri(-6,6),b=-2*h,c=h*h+k;return K12("t32_vmin","ប្រើដេរីវេ រកតម្លៃអប្បបរមានៃ $f(x)=x^2"+co(b,"x")+sg(c,0)+"$",[A(k,null,"num","m =")],"$f'(x)=2x"+sg(b,0)+"=0$ ⇒ $x="+h+"$ ⇒ $f("+h+")="+k+"$")}]);
vx12(32,3,[
 function(){var k=ri(1,5);return K12("t32_cyl","កំប៉ុងរាងស៊ីឡាំងមានមាឌ $"+(2*k*k*k)+"\\pi$ cm³ ។ រកកាំ $r$ ដែលធ្វើឱ្យផ្ទៃក្រឡាសរុបតូចបំផុត",[A(k,null,"num","r =")],"$S=2\\pi r^2+\\dfrac{"+(4*k*k*k)+"\\pi}{r}$ · $S'=0$ ⇒ $r^3="+(k*k*k)+"$ ⇒ $r="+k+"$ (ពេលនោះ $h=2r$)")},
 function(){var s=2*ri(2,20);return K12("t32_sum","ចំនួនពីរមានផលបូក $"+s+"$ ។ ផលគុណធំបំផុតរបស់វា?",[A(s*s/4,null,"num","=")],"$P=x("+s+"-x)$ · $P'=0$ ⇒ $x="+(s/2)+"$ ⇒ $"+(s*s/4)+"$")},
 function(){var h=ri(5,30),M=ri(10,200),b=2*h,c=h*h-M;return K12("t32_profit","ប្រាក់ចំណេញ $P(x)=-x^2+"+b+"x"+sg(-c,0)+"$ (ពាន់រៀល) ពេលលក់ $x$ ឯកតា ។ លក់ប៉ុន្មានឯកតា ចំណេញច្រើនបំផុត ហើយចំណេញប៉ុន្មាន?",[A(h,null,"num","x ="),A(M,null,"num","P =")],"$P'(x)=-2x+"+b+"=0$ ⇒ $x="+h+"$ ⇒ $P="+M+"$")}]);
/* ៤.១ អនុគមន៍សនិទាន */
vx12(41,1,[
 function(){var a=nz(-5,5),b=ri(-6,6),c=nz(-5,5);while(a*c+b===0)b++;return K12("t41_va","រកអាស៊ីមតូតឈរ $x=\\dots$ នៃ $y=\\dfrac{"+poly([a,b])+"}{x"+sg(-c,0)+"}$",[A(c,null,"num","x =")],"ភាគបែង $=0$ ត្រង់ $x="+c+"$ (ភាគយក $\\ne0$)")},
 function(){var a=nz(-6,6),b=ri(-5,5),c=nz(-4,4),d=ri(-5,5),v=fr(a,c);return K12("t41_ha","រកអាស៊ីមតូតដេក $y=\\dots$ នៃ $y=\\dfrac{"+poly([a,b])+"}{"+poly([c,d])+"}$",[A(v.s,v.t,"num","y =")],"$\\lim\\limits_{x\\to\\pm\\infty}=\\dfrac{"+a+"}{"+c+"}="+v.t+"$")},
 function(){var a=ri(1,9);return K12("t41_dom","អនុគមន៍ $y=\\dfrac{1}{x^2-"+(a*a)+"}$ មិនកំណត់ត្រង់ $x=\\pm k$ ។ រក $k>0$",[A(a,null,"num","k =")],"$x^2="+(a*a)+"$ ⇒ $k="+a+"$")}]);
vx12(41,2,[
 function(){var a=ri(-5,5),b=nz(-6,6),c=nz(-4,4);return K12("t41_obl","រកអាស៊ីមតូតទ្រេត $y=mx+p$ នៃ $y=x"+(a?sg(a,0):"")+"+\\dfrac{"+b+"}{x"+sg(-c,0)+"}$",[A(1,null,"num","m ="),A(a,null,"num","p =")],"$\\dfrac{"+b+"}{x"+sg(-c,0)+"}\\to0$ ⇒ $y=x"+(a?sg(a,0):"")+"$")},
 function(){var a=ri(-9,9),b=nz(-4,4),k=ri(-4,4);while(k===b)k++;var v=fr(k*k+a,k-b);return K12("t41_val","$f(x)=\\dfrac{x^2"+(a?sg(a,0):"")+"}{x"+sg(-b,0)+"}$ ។ គណនា $f("+k+")$",[A(v.s,v.t,"num","=")],"$\\dfrac{"+(k*k+a)+"}{"+(k-b)+"}="+v.t+"$")},
 function(){var a=nz(-5,5),b=ri(-6,6),c=nz(-4,4);while(a*c-b===0)b++;return K12("t41_der","$f(x)=\\dfrac{"+poly([a,b])+"}{x"+sg(c,0)+"}$ មាន $f'(x)=\\dfrac{N}{(x"+sg(c,0)+")^2}$ ។ រក $N$",[A(a*c-b,null,"num","N =")],"$N=ad-bc="+a+"\\cdot"+sgp(c)+"-"+sgp(b)+"="+(a*c-b)+"$")}]);
vx12(41,3,[
 function(){var a=nz(-5,5),b=ri(-6,6),c=nz(-4,4);while(a*c+b===0)b++;return K12("t41_cen","រកផ្ចិតឆ្លុះ $I(p;q)$ នៃក្រាប $y=\\dfrac{"+poly([a,b])+"}{x"+sg(-c,0)+"}$",[A(c,null,"num","p ="),A(a,null,"num","q =")],"ប្រសព្វអាស៊ីមតូត $x="+c+"$ , $y="+a+"$")},
 function(){var k=ri(1,8);return K12("t41_ext","$f(x)=\\dfrac{x^2+"+(k*k)+"}{x}$ ($x>0$) ។ រកអប្បបរមាធៀប ៖ $x$ និង $f(x)$",[A(k,null,"num","x ="),A(2*k,null,"num","f =")],"$f'(x)=1-\\dfrac{"+(k*k)+"}{x^2}=0$ ⇒ $x="+k+"$ , $f="+(2*k)+"$")},
 function(){var a=nz(-5,5),b=nz(-8,8),c=nz(-5,5),v=fr(b,c);return K12("t41_yi","ក្រាប $y=\\dfrac{"+poly([a,b])+"}{x"+sg(c,0)+"}$ កាត់អ័ក្ស $Oy$ ត្រង់ $y=\\dots$ ?",[A(v.s,v.t,"num","y =")],"$x=0$ ⇒ $\\dfrac{"+b+"}{"+c+"}="+v.t+"$")}]);
/* ៤.២ ៤.៣ អិចស្ប៉ូណង់ស្យែល លោការីត (កម្រិត៣) */
vx12(42,3,[function(){var a=ri(-5,5);return K12("t42_der","$f(x)="+(a?"(x"+sg(a,0)+")":"x")+"e^{x}$ ។ គណនា $f'(0)$ និងរក $x$ ដែល $f'(x)=0$",[A(1+a,null,"num","f'(0) ="),A(-1-a,null,"num","x =")],"$f'(x)=(x"+sg(a+1,0)+")e^x$ ⇒ $f'(0)="+(1+a)+"$ · $x="+(-1-a)+"$")}]);
vx12(43,3,[function(){var a=ri(-5,5),b=ri(1,9);return K12("t43_ineq","ដោះស្រាយ $\\ln(x"+sg(-a,0)+")<\\ln"+b+"$ ៖ ចម្លើយ $\\alpha<x<\\beta$",[A(a,null,"num","α ="),A(a+b,null,"num","β =")],"$0<x"+sg(-a,0)+"<"+b+"$ ⇒ $"+a+"<x<"+(a+b)+"$")}]);
/* ៦.១ ៦.២ សមីការឌីផេរ៉ង់ស្យែល */
vx12(61,1,[
 function(){var a=nz(-4,4),k=ri(-5,5);return K12("t61_int","$y'="+a+"e^{"+co(a,"x",true)+"}$ និង $y(0)="+k+"$ ។ ចម្លើយ $y=e^{"+co(a,"x",true)+"}+C$ ។ រក $C$",[A(k-1,null,"num","C =")],"$y(0)=1+C="+k+"$ ⇒ $C="+(k-1)+"$")},
 function(){var y0=nz(-5,5),k=nz(-3,3);return K12("t61_exp","$y'="+co(k,"y",true)+"$ និង $y(0)="+y0+"$ ។ គណនា $y(1)$",[A(y0+"*e^("+k+")",(y0===1?"":y0===-1?"-":y0)+"e^{"+k+"}","num","y(1) =")],"$y="+y0+"e^{"+k+"x}$ ⇒ $y(1)="+(y0===1?"":y0===-1?"-":y0)+"e^{"+k+"}$")}]);
vx12(61,3,[function(){var h=pick([2,3,5,8,10]);return K12("t61_half","សារធាតុវិទ្យុសកម្មថយតាម $y'=-ky$ ហើយមានពាក់កណ្ដាលអាយុ $"+h+"$ ឆ្នាំ ។ រក $k$",[A("ln(2)/"+h,"\\dfrac{\\ln2}{"+h+"}","num","k =")],"$e^{-"+h+"k}=\\dfrac12$ ⇒ $k=\\dfrac{\\ln2}{"+h+"}$")}]);
vx12(62,1,[
 function(){var w=ri(1,6);return K12("t62_cx","ចម្លើយទូទៅនៃ $y''"+co(w*w,"y")+"=0$ គឺ $y=C_1\\cos\\omega x+C_2\\sin\\omega x$ ។ រក $\\omega>0$",[A(w,null,"num","ω =")],"$r^2+"+(w*w)+"=0$ ⇒ $r=\\pm"+w+"i$ ⇒ $\\omega="+w+"$")},
 function(){var r1=nz(-5,5),r2=nz(-5,5),b=-(r1+r2),c=r1*r2;return K12("t62_sum","សមីការសម្គាល់នៃ $y''"+co(b,"y'")+(c?co(c,"y"):"")+"=0$ មានឫស $r_1,r_2$ ។ គណនា $r_1+r_2$ និង $r_1r_2$",[A(r1+r2,null,"num","S ="),A(c,null,"num","P =")],"$r^2"+co(b,"r")+(c?sg(c,0):"")+"=0$ ⇒ $S="+(r1+r2)+"$ , $P="+c+"$")}]);
vx12(62,3,[function(){var w=ri(1,4),A0=nz(-5,5),B0=nz(-5,5);return K12("t62_ivp","ដោះស្រាយ $y''"+co(w*w,"y")+"=0$ ដែល $y(0)="+A0+"$ និង $y'(0)="+(B0*w)+"$ ។ សរសេរ $y=C_1\\cos "+(w===1?"":w)+"x+C_2\\sin "+(w===1?"":w)+"x$ រក $C_1,C_2$",[A(A0,null,"num","C₁ ="),A(B0,null,"num","C₂ =")],"$y(0)=C_1="+A0+"$ · $y'(0)="+w+"C_2="+(B0*w)+"$ ⇒ $C_2="+B0+"$")}]);
/* ៧.២ ប្រូបាប */
vx12(71,2,[function(){var n=ri(3,6),k=ri(0,n),p=fr(cnk(n,k),Math.pow(2,n));return K12("t71_bin","បោះកាក់ $"+n+"$ ដង ។ $X$ = ចំនួនដងចេញ «ក្បាល» ។ គណនា $P(X="+k+")$",[A(p.s,p.t,"num","P =")],"ច្បាប់ទ្វេធា ៖ $C_{"+n+"}^{"+k+"}\\left(\\tfrac12\\right)^{"+n+"}="+p.t+"$")}]);
/* ៨.១ ប៉ារ៉ាបូល */
vx12(81,1,[
 function(){var p=nz(-5,5);return K12("t81_x2","ប៉ារ៉ាបូល $x^2="+(4*p)+"y$ ។ រកកំណុំ $F(0;\\dots)$ និងបន្ទាត់ប្រាប់ទិស $y=\\dots$",[A(p,null,"num","F ="),A(-p,null,"num","y =")],"$4p="+(4*p)+"$ ⇒ $p="+p+"$ ⇒ $F(0;"+p+")$ , $y="+(-p)+"$")},
 function(){var p=nz(-5,5);return K12("t81_dir","ប៉ារ៉ាបូល $y^2="+(4*p)+"x$ ។ រកបន្ទាត់ប្រាប់ទិស $x=\\dots$",[A(-p,null,"num","x =")],"$p="+p+"$ ⇒ $x="+(-p)+"$")},
 function(){var a=ri(1,6),k=pick([1,2,3,4])*pick([1,-1]),b=a*k*pick([1,-1]);a=Math.abs(a);var K0=b*b/a;if(K0!==Math.round(K0)){b=2*a;K0=4*a}return K12("t81_k","ប៉ារ៉ាបូល $y^2=kx$ កាត់តាម $("+a+";"+b+")$ ។ រក $k$",[A(K0,null,"num","k =")],"$"+(b*b)+"=k\\cdot"+a+"$ ⇒ $k="+K0+"$")}]);
vx12(81,2,[function(){var p=nz(-6,6);return K12("t81_lr","ប៉ារ៉ាបូល $y^2="+(4*p)+"x$ ។ គណនាប្រវែងអង្កត់កាត់តាមកំណុំ កែងនឹងអ័ក្ស (latus rectum)",[A(4*Math.abs(p),null,"num","=")],"$|4p|="+(4*Math.abs(p))+"$")}]);
vx12(81,3,[
 function(){var p=ri(1,5),x0=ri(1,9);return K12("t81_fd","ចំណុច $M$ នៅលើប៉ារ៉ាបូល $y^2="+(4*p)+"x$ មានអាប់ស៊ីស $"+x0+"$ ។ គណនាចម្ងាយ $MF$ ($F$ កំណុំ)",[A(x0+p,null,"num","MF =")],"$MF$ = ចម្ងាយទៅបន្ទាត់ប្រាប់ទិស $x=-"+p+"$ ⇒ $"+x0+"+"+p+"="+(x0+p)+"$")},
 function(){var h=nz(-4,4),k=ri(-5,5),b=-2*h,c=h*h+k;return K12("t81_vx","ប៉ារ៉ាបូល $y=x^2"+co(b,"x")+sg(c,0)+"$ សរសេរជា $(x-h)^2=y-k$ ។ រកកំពូល $(h;k)$",[A(h,null,"num","h ="),A(k,null,"num","k =")],"បំពេញការេ ⇒ $(x"+sg(-h,0)+")^2=y"+sg(-k,0)+"$")}]);
/* ៨.២ អេលីប */
vx12(82,1,[
 function(){var a=ri(3,9),b=ri(1,a-1);return K12("t82_maj","អេលីប $\\dfrac{x^2}{"+(a*a)+"}+\\dfrac{y^2}{"+(b*b)+"}=1$ ។ គណនាប្រវែងអ័ក្សធំ និងអ័ក្សតូច",[A(2*a,null,"num","2a ="),A(2*b,null,"num","2b =")],"$a="+a+"$ , $b="+b+"$")},
 function(){var a=ri(3,9),b=ri(1,a-1);return K12("t82_vy","អេលីប $\\dfrac{x^2}{"+(a*a)+"}+\\dfrac{y^2}{"+(b*b)+"}=1$ កាត់អ័ក្ស $Oy$ ត្រង់ $(0;\\pm k)$ ។ រក $k$",[A(b,null,"num","k =")],"$x=0$ ⇒ $y^2="+(b*b)+"$ ⇒ $k="+b+"$")},
 function(){var T=pick(TR12);return K12("t82_f","អេលីប $\\dfrac{x^2}{"+(T[2]*T[2])+"}+\\dfrac{y^2}{"+(T[1]*T[1])+"}=1$ ។ រកកំណុំ $(\\pm c;0)$",[A(T[0],null,"num","c =")],"$c=\\sqrt{"+(T[2]*T[2])+"-"+(T[1]*T[1])+"}="+T[0]+"$")}]);
vx12(82,2,[function(){var T=pick(TR12);return K12("t82_a","អេលីបផ្ចិត $O$ អ័ក្សធំលើ $Ox$ មាន $b="+T[1]+"$ និងកំណុំ $(\\pm"+T[0]+";0)$ ។ រក $a$",[A(T[2],null,"num","a =")],"$a^2=b^2+c^2="+(T[2]*T[2])+"$ ⇒ $a="+T[2]+"$")}]);
vx12(82,3,[
 function(){var a=ri(2,9),b=ri(1,a-1);return K12("t82_area","គណនាផ្ទៃក្រឡាអេលីប $\\dfrac{x^2}{"+(a*a)+"}+\\dfrac{y^2}{"+(b*b)+"}=1$ (ទុក $\\pi$)",[A((a*b)+"*pi",(a*b)+"\\pi","num","S =")],"$S=\\pi ab="+(a*b)+"\\pi$")},
 function(){var a=ri(3,12),b=ri(1,a-1);return K12("t82_sum","$M$ ជាចំណុចលើអេលីប $\\dfrac{x^2}{"+(a*a)+"}+\\dfrac{y^2}{"+(b*b)+"}=1$ មានកំណុំ $F_1,F_2$ ។ គណនា $MF_1+MF_2$",[A(2*a,null,"num","=")],"និយមន័យ ⇒ $2a="+(2*a)+"$")}]);
/* ៨.៣ អ៊ីពែបូល */
vx12(83,1,[
 function(){var a=ri(1,9),b=ri(1,9);return K12("t83_a","អ៊ីពែបូល $\\dfrac{x^2}{"+(a*a)+"}-\\dfrac{y^2}{"+(b*b)+"}=1$ មានកំពូល $(\\pm k;0)$ ។ រក $k$",[A(a,null,"num","k =")],"$a="+a+"$")},
 function(){var a=ri(1,9),b=ri(1,9);return K12("t83_ax","គណនាប្រវែងអ័ក្សទទឹង (រវាងកំពូលពីរ) នៃ $\\dfrac{x^2}{"+(a*a)+"}-\\dfrac{y^2}{"+(b*b)+"}=1$",[A(2*a,null,"num","=")],"$2a="+(2*a)+"$")},
 function(){var a=ri(1,9),b=ri(1,9),m=fr(b,a);return K12("t83_asy","រកមេគុណប្រាប់ទិសវិជ្ជមាននៃអាស៊ីមតូតនៃ $\\dfrac{x^2}{"+(a*a)+"}-\\dfrac{y^2}{"+(b*b)+"}=1$",[A(m.s,m.t,"num","m =")],"$y=\\pm\\dfrac ba x$ ⇒ $"+m.t+"$")}]);
vx12(83,2,[function(){var T=pick(TR12);return K12("t83_b2","អ៊ីពែបូល $\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1$ មាន $a="+T[0]+"$ និងកំណុំ $(\\pm"+T[2]+";0)$ ។ រក $b^2$",[A(T[1]*T[1],null,"num","b² =")],"$b^2=c^2-a^2="+(T[2]*T[2])+"-"+(T[0]*T[0])+"="+(T[1]*T[1])+"$")}]);
vx12(83,3,[function(){var a=ri(1,10),b=ri(1,9);return K12("t83_diff","$M$ ជាចំណុចលើអ៊ីពែបូល $\\dfrac{x^2}{"+(a*a)+"}-\\dfrac{y^2}{"+(b*b)+"}=1$ មានកំណុំ $F_1,F_2$ ។ គណនា $|MF_1-MF_2|$",[A(2*a,null,"num","=")],"និយមន័យ ⇒ $2a="+(2*a)+"$")}]);
/* ១០.១ ១០.២ វ៉ិចទ័រ និងប្លង់ក្នុងលំហ */
vx12(101,1,[function(){var u=[ri(-5,5),ri(-5,5),ri(-5,5)],v=[ri(-5,5),ri(-5,5),ri(-5,5)];return K12("t101_sub","$\\vec u"+v3(u)+"$ , $\\vec v"+v3(v)+"$ ។ រក $\\vec u-\\vec v$",[A(u[0]-v[0],null,"num","x ="),A(u[1]-v[1],null,"num","y ="),A(u[2]-v[2],null,"num","z =")],"$"+v3([u[0]-v[0],u[1]-v[1],u[2]-v[2]])+"$")}]);
vx12(101,2,[function(){var u=[ri(-3,3),ri(-3,3),ri(-3,3)],v=[ri(-3,3),ri(-3,3),ri(-3,3)],w=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];return K12("t101_cr","$\\vec u"+v3(u)+"$ , $\\vec v"+v3(v)+"$ ។ រក $\\vec u\\times\\vec v$",[A(w[0],null,"num","x ="),A(w[1],null,"num","y ="),A(w[2],null,"num","z =")],"$"+v3(w)+"$")}]);
vx12(101,3,[
 function(){var a=nz(-6,6),b=nz(-6,6),A0=[ri(-3,3),ri(-3,3),ri(-3,3)],S=fr(Math.abs(a*b),2);return K12("t101_ar","$A"+v3(A0)+"$ , $B"+v3([A0[0]+a,A0[1],A0[2]])+"$ , $C"+v3([A0[0],A0[1]+b,A0[2]])+"$ ។ គណនាផ្ទៃក្រឡាត្រីកោណ $ABC$",[A(S.s,S.t,"num","S =")],"$\\overrightarrow{AB}\\times\\overrightarrow{AC}=(0;0;"+(a*b)+")$ ⇒ $S=\\dfrac{"+Math.abs(a*b)+"}{2}$")},
 function(){var u=[ri(-3,3),ri(-3,3),ri(-3,3)],v=[ri(-3,3),ri(-3,3),ri(-3,3)],w=[ri(-3,3),ri(-3,3),ri(-3,3)],D=u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0]);return K12("t101_mix","គណនាផលគុណចម្រុះ $[\\vec u,\\vec v,\\vec w]=(\\vec u\\times\\vec v)\\cdot\\vec w$ ដែល $\\vec u"+v3(u)+"$ , $\\vec v"+v3(v)+"$ , $\\vec w"+v3(w)+"$",[A(D,null,"num","=")],"ដេទែរមីណង់ $3\\times3$ ⇒ $"+D+"$")}]);
vx12(102,1,[function(){var n=[nz(-4,4),nz(-4,4),nz(-4,4)],P=[ri(-3,3),ri(-3,3),ri(-3,3)],d=n[0]*P[0]+n[1]*P[1]+n[2]*P[2];return K12("t102_pt","ប្លង់ $"+co(n[0],"x",true)+co(n[1],"y")+co(n[2],"z")+"=d$ កាត់តាម $M"+v3(P)+"$ ។ រក $d$",[A(d,null,"num","d =")],"ជំនួស ⇒ $d="+d+"$")}]);
vx12(102,2,[function(){var I=[ri(-4,4),ri(-4,4),ri(-4,4)],R=ri(1,7);return K12("t102_sph","ស្វ៊ែ $(x"+(I[0]?sg(-I[0],0):"")+")^2+(y"+(I[1]?sg(-I[1],0):"")+")^2+(z"+(I[2]?sg(-I[2],0):"")+")^2="+(R*R)+"$ ។ រកផ្ចិត និងកាំ",[A(I[0],null,"num","x ="),A(I[1],null,"num","y ="),A(I[2],null,"num","z ="),A(R,null,"num","R =")],"$I"+v3(I)+"$ , $R="+R+"$")}]);
vx12(102,3,[function(){var q=pick(QD12.slice(0,3)),d1=ri(-9,9),d2=d1+nz(-12,12),D=fr(Math.abs(d1-d2),q[3]);return K12("t102_dp","គណនាចម្ងាយរវាងប្លង់ស្រប $"+co(q[0],"x",true)+co(q[1],"y")+co(q[2],"z")+sg(d1,0)+"=0$ និង $"+co(q[0],"x",true)+co(q[1],"y")+co(q[2],"z")+sg(d2,0)+"=0$",[A(D.s,D.t,"num","=")],"$\\dfrac{|"+d1+"-("+d2+")|}{"+q[3]+"}="+D.t+"$")}]);
Object.keys(G).forEach(function(l){[1,2,3].forEach(function(v){var r=VXF[l+"_"+v],o=r?r.L[0]:G[l][v];if(!o)return;var w=function(){var x=o();if(x&&!x.kd)x.kd="b"+l+"_"+v;return x};if(r&&r.fn===G[l][v])r.L[0]=w;else if(!r)G[l][v]=w})});  /* បញ្ជី vx រក្សាទុក ៖ ដាក់ស្លាក kd លើទម្រង់ដើម (L[0]) មិនរុំ G ឡើងវិញ */

/* ---- ចំណុចរង Phase C2a ៖ ១១·៩.ក/៩.ខ · ១០១·៣.ក · ១០២·១.ក/១.គ/២.ក (ទម្រង់ ១ ក្នុងកម្រិត ១ · ៣ · ៥ = key 1,2,3) ---- */
function c2W(m,q){var t=((m%(2*q))+2*q)%(2*q);return t>q?t-2*q:t}                      /* មុំ mπ/q → (-π;π] */
function c2Tr(r,m,q){var a=cpxAg(m,q);if(m<0)a="\\left("+a+"\\right)";return(r===1?"":r)+"\\left(\\cos"+a+"+i\\sin"+a+"\\right)"}
/* ផលគុណ (s=1) / ផលចែក (s=-1) ៖ ឱ្យជាទម្រង់ត្រីកោណមាត្រ រក r, θ */
function c2Pol(s){var r2=ri(2,4),r1=s>0?ri(2,5):r2*ri(2,4),R=s>0?r1*r2:r1/r2,a=nz(-10,11),b=nz(-10,11),t=c2W(a+s*b,12);
  return K12(s>0?"t11_tmul":"t11_tdiv","គេឱ្យ $z_1="+c2Tr(r1,a,12)+"$ និង $z_2="+c2Tr(r2,b,12)+"$ ។ រកម៉ូឌុល $r$ និងអាគុយម៉ង់ $\\theta\\in(-\\pi;\\pi]$ នៃ $"+(s>0?"z_1z_2":"\\dfrac{z_1}{z_2}")+"$",
    [A(R,null,"num","r ="),A(cpxAe(t,12),cpxAg(t,12),"num","θ =")],(s>0?"$r=r_1r_2="+R+"$ , $\\theta=\\theta_1+\\theta_2":"$r=\\dfrac{r_1}{r_2}="+R+"$ , $\\theta=\\theta_1-\\theta_2")+"="+cpxAg(t,12)+"$ (បូក/ដក $2\\pi$ បើចាំបាច់)")}
/* ផលគុណ/ផលចែក ៖ ឆ្លើយជាទម្រង់ a+bi */
function c2Ab(s){var r2=ri(2,3),r1=s>0?ri(2,4):r2*ri(2,4),R=s>0?r1*r2:r1/r2,n=pick([0,1,2,3,4,5,6,7,8,9,10,11]),b=nz(-5,5),a=c2W(s>0?n-b:n+b,6),
    re=cpxSc(cpxCS[n][0],R),im=cpxSc(cpxCS[n][1],R);
  return K12(s>0?"t11_tmulab":"t11_tdivab","គេឱ្យ $z_1="+c2Tr(r1,a,6)+"$ និង $z_2="+c2Tr(r2,b,6)+"$ ។ សរសេរ $"+(s>0?"z_1z_2":"\\dfrac{z_1}{z_2}")+"$ ជាទម្រង់ $a+bi$ ។ រក $a$ និង $b$",
    [A(cpxPE(re),cpxPT(re),"num","a ="),A(cpxPE(im),cpxPT(im),"num","b =")],"$r="+R+"$ , $\\theta="+cpxAg(c2W(n,6),6)+"$ ⇒ $"+cpxZT(re,im)+"$")}
/* ឱ្យជាទម្រង់ពីជគណិត ៖ ត្រូវប្ដូរជាទម្រង់ត្រីកោណមាត្រមុន */
function c2Alg(s){var m=pick([1,2,4,5,7,8,10,11]),k=ri(1,3),j=ri(1,3),sa=pick([1,-1]),sb=pick([1,-1]),q4=sa>0?(sb>0?1:-1):(sb>0?3:-3),
    z1=cpxZT(cpxSc(cpxCS[m][0],2*k),cpxSc(cpxCS[m][1],2*k)),z2=cx(sa*j,sb*j),m1=c2W(2*m,12),m2=3*q4,t=c2W(m1+s*m2,12),
    /* |z1|=2k · |z2|=j√2 */
    f=s>0?fr(2*k*j,1):fr(k,j),rv=(f.s==="1"?"":"("+f.s+")*")+"sqrt(2)",rt=f.d===1?(f.n===1?"":f.n)+"\\sqrt2":"\\dfrac{"+(f.n===1?"":f.n)+"\\sqrt2}{"+f.d+"}";
  return K12(s>0?"t11_tmulx":"t11_tdivx","គេឱ្យ $z_1="+z1+"$ និង $z_2="+z2+"$ ។ ដោយប្រើទម្រង់ត្រីកោណមាត្រ រកម៉ូឌុល $r$ និងអាគុយម៉ង់ $\\theta\\in(-\\pi;\\pi]$ នៃ $"+(s>0?"z_1z_2":"\\dfrac{z_1}{z_2}")+"$",
    [A(rv,rt,"num","r ="),A(cpxAe(t,12),cpxAg(t,12),"num","θ =")],"$z_1="+c2Tr(2*k,m1,12)+"$ , $z_2="+(j===1?"":j)+"\\sqrt2\\left(\\cos\\theta_2+i\\sin\\theta_2\\right)$ ដែល $\\theta_2="+cpxAg(m2,12)+"$ ⇒ $r="+rt+"$ , $\\theta="+cpxAg(t,12)+"$")}
mix(G[11],1,[function(){return c2Pol(1)},function(){return c2Pol(-1)}],.2);
mix(G[11],2,[function(){return c2Ab(1)},function(){return c2Ab(-1)}],.2);
mix(G[11],3,[function(){return c2Alg(1)},function(){return c2Alg(-1)}],.2);
function c2X(u,v){return[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]}
function c2D(u,v){return u[0]*v[0]+u[1]*v[1]+u[2]*v[2]}
function c2R(a,b){return[ri(a,b),ri(a,b),ri(a,b)]}
function c2P(a,b,s){return a.map(function(v,i){return v+(s==null?1:s)*b[i]})}
/* មាឌប្រលេពីប៉ែត */
mix(G[101],1,[function(){var a=nz(-6,6),b=nz(-6,6),c=nz(-6,6),w=[ri(-4,4),ri(-4,4),c],V=Math.abs(a*b*c);
  return K12("t101_ppb","គណនាមាឌប្រលេពីប៉ែតដែលសង់លើ $\\vec u"+v3([a,0,0])+"$ , $\\vec v"+v3([0,b,0])+"$ , $\\vec w"+v3(w)+"$",[A(V,null,"num","V =")],"$V=|(\\vec u\\times\\vec v)\\cdot\\vec w|=|"+(a*b)+"\\cdot"+sgp(c)+"|="+V+"$")}],.15);
mix(G[101],2,[function(){var u,v,w,D;do{u=c2R(-3,3);v=c2R(-3,3);w=c2R(-3,3);D=c2D(c2X(u,v),w)}while(!D);
  return K12("t101_ppv","គណនាមាឌប្រលេពីប៉ែតដែលសង់លើ $\\vec u"+v3(u)+"$ , $\\vec v"+v3(v)+"$ , $\\vec w"+v3(w)+"$",[A(Math.abs(D),null,"num","V =")],"$\\vec u\\times\\vec v="+v3(c2X(u,v))+"$ ⇒ $V=|(\\vec u\\times\\vec v)\\cdot\\vec w|="+Math.abs(D)+"$")}],.15);
mix(G[101],3,[function(){var u,v,w,n,D;do{u=c2R(-3,3);v=c2R(-3,3);w=c2R(-3,3);n=c2X(u,v);D=Math.abs(c2D(n,w))}while(!D);
  var P=c2R(-3,3),n2=c2D(n,n),k=1,r=n2;for(var i=2;i*i<=r;i++)while(r%(i*i)===0){r/=i*i;k*=i}
  var f=fr(D,k),hv=D+"/sqrt("+n2+")",ht=r===1?f.t:"\\dfrac{"+f.n+"}{"+(f.d===1?"":f.d)+"\\sqrt{"+r+"}}";
  return K12("t101_pph","ប្រលេពីប៉ែត $ABCD.A'B'C'D'$ មាន $A"+v3(P)+"$ , $B"+v3(c2P(P,u))+"$ , $D"+v3(c2P(P,v))+"$ , $A'"+v3(c2P(P,w))+"$ ។ គណនាមាឌ $V$ និងកម្ពស់ $h$ ដែលគូសពី $A'$ ទៅបាត $ABCD$",
    [A(D,null,"num","V ="),A(hv,ht,"num","h =")],"$\\overrightarrow{AB}\\times\\overrightarrow{AD}="+v3(n)+"$ ⇒ $V="+D+"$ · $h=\\dfrac{V}{\\|\\overrightarrow{AB}\\times\\overrightarrow{AD}\\|}="+ht+"$")}],.15);
/* ១.ក សមីការបន្ទាត់ · ១.គ មុំរវាងប្លង់ · ២.ក ចម្ងាយពីរចំណុច */
function c2Pl(n,d){return co(n[0],"x",true)+co(n[1],"y",!n[0])+co(n[2],"z",!n[0]&&!n[1])+(d?sg(d,0):"")+"=0"}
function c2Perm(v,p){return[v[p[0]],v[p[1]],v[p[2]]]}
var C2P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
mix(G[102],1,[
 function(){var P=c2R(-4,4),u;do{u=c2R(-5,5)}while(!c2D(u,u));
  return K12("t102_lab","បន្ទាត់ $(AB)$ កាត់តាម $A"+v3(P)+"$ និង $B"+v3(c2P(P,u))+"$ មានសមីការប៉ារ៉ាម៉ែត្រ $x="+P[0]+"+at$ , $y="+P[1]+"+bt$ , $z="+P[2]+"+ct$ (ត្រង់ $t=1$ បានចំណុច $B$) ។ រក $a,b,c$",
    [A(u[0],null,"num","a ="),A(u[1],null,"num","b ="),A(u[2],null,"num","c =")],"$\\overrightarrow{AB}="+v3(u)+"$")},
 function(){var s=pick([[[1,0,0],[1,1,0],45],[[1,1,0],[0,1,1],60],[[1,0,0],[0,0,1],90],[[1,1,0],[2,1,1],30]]),p=pick(C2P),g=[pick([1,-1]),pick([1,-1]),pick([1,-1])],
    N=s.slice(0,2).map(function(n){return c2Perm(n,p).map(function(v,i){return v*g[i]})}),d1=ri(-6,6),d2=ri(-6,6),T={30:"\\dfrac{\\sqrt3}{2}",45:"\\dfrac{\\sqrt2}{2}",60:"\\dfrac12",90:"0"}[s[2]];
  return K12("t102_angd","រកមុំស្រួច (ឬមុំកែង) $\\theta$ គិតជាដឺក្រេ រវាងប្លង់ $(P)\\colon "+c2Pl(N[0],d1)+"$ និង $(Q)\\colon "+c2Pl(N[1],d2)+"$",[A(s[2],null,"num","θ (°) =")],"$\\cos\\theta=\\dfrac{|\\vec n_1\\cdot\\vec n_2|}{\\|\\vec n_1\\|\\|\\vec n_2\\|}="+T+"$ ⇒ $\\theta="+s[2]+"^\\circ$")},
 function(){var T=pick(TRI3),u=sgn3(c2Perm(T,pick(C2P))),P=c2R(-4,4);
  return K12("t102_dist","គណនាចម្ងាយរវាង $A"+v3(P)+"$ និង $B"+v3(c2P(P,u))+"$",[A(T[3],null,"num","AB =")],"$\\overrightarrow{AB}="+v3(u)+"$ ⇒ $AB=\\sqrt{"+(T[3]*T[3])+"}="+T[3]+"$")}],.3);
mix(G[102],2,[
 function(){var H=[ri(-4,4),ri(-4,4),0],u=[ri(-3,3),ri(-3,3),nz(-3,3)],s=nz(-2,2),s2=s+pick([1,2,-1,-2]),P=c2P(H,u,s),B=c2P(H,u,s2);
  return K12("t102_lz","រកចំណុចប្រសព្វ $I(x;y;0)$ រវាងបន្ទាត់ $(AB)$ និងប្លង់ $xOy$ ដែល $A"+v3(P)+"$ និង $B"+v3(B)+"$",[A(H[0],null,"num","x ="),A(H[1],null,"num","y =")],
    "$\\overrightarrow{AB}="+v3(c2P(B,P,-1))+"$ ⇒ សរសេរសមីការប៉ារ៉ាម៉ែត្រ រួចដាក់ $z=0$ ⇒ $I"+v3(H)+"$")},
 function(){var A1=pick(TRI3),B1=pick(TRI3),u=sgn3(c2Perm(A1,pick(C2P))),v=sgn3(c2Perm(B1,pick(C2P))),d=c2D(u,v),f=fr(Math.abs(d),A1[3]*B1[3]),d1=ri(-6,6),d2=ri(-6,6);
  return K12("t102_angc","គណនា $\\cos\\theta$ ដែល $\\theta$ ជាមុំស្រួច (ឬកែង) រវាងប្លង់ $(P)\\colon "+c2Pl(u,d1)+"$ និង $(Q)\\colon "+c2Pl(v,d2)+"$",[A(f.s,f.t,"num","cos θ =")],
    "$\\cos\\theta=\\dfrac{|\\vec n_1\\cdot\\vec n_2|}{\\|\\vec n_1\\|\\|\\vec n_2\\|}=\\dfrac{"+Math.abs(d)+"}{"+A1[3]+"\\cdot"+B1[3]+"}="+f.t+"$")},
 function(){var z=nz(-6,6),v,w;do{v=c2R(-4,4);w=sgn3(c2Perm(v,pick(C2P)))}while(w[2]===v[2]);var M=[0,0,z],P=c2P(M,v),B=c2P(M,w);
  return K12("t102_deq","រកចំណុច $M(0;0;z)$ លើអ័ក្ស $Oz$ ដែលស្ថិតនៅចម្ងាយស្មើគ្នាពី $A"+v3(P)+"$ និង $B"+v3(B)+"$",[A(z,null,"num","z =")],"$MA^2=MB^2$ ⇒ សមីការដឺក្រេទី១ នៃ $z$ ⇒ $z="+z+"$")}],.3);
mix(G[102],3,[
 function(){var H=c2R(-3,3),u,w;do{u=c2R(-2,2);w=c2X(u,c2R(-2,2))}while(!c2D(w,w));var s=ri(-2,2),P=c2P(H,u,s),M=c2P(H,w),L=function(i){return lnr(P[i],u[i])||"0"};
  return K12("t102_lperp","បន្ទាត់ $(\\Delta)$ កាត់តាម $M"+v3(M)+"$ កាត់ និងកែងនឹងបន្ទាត់ $(L)\\colon x="+L(0)+"$ , $y="+L(1)+"$ , $z="+L(2)+"$ ត្រង់ $H$ ។ រកកូអរដោនេ $H$",
    [A(H[0],null,"num","x ="),A(H[1],null,"num","y ="),A(H[2],null,"num","z =")],"$H\\in(L)$ និង $\\overrightarrow{MH}\\cdot\\vec u=0$ ⇒ $t="+s+"$ ⇒ $H"+v3(H)+"$")},
 function(){var T=pick(TRI3),p=pick(C2P),n=c2Perm(T,p),k=ri(1,2),cut=[n[1]*n[2]*k,n[0]*n[2]*k,n[0]*n[1]*k],i=ri(0,2),name=["yOz","xOz","xOy"][i],f=fr(n[i],T[3]);
  return K12("t102_angx","ប្លង់ $(P)$ កាត់តាម $A("+cut[0]+";0;0)$ , $B(0;"+cut[1]+";0)$ , $C(0;0;"+cut[2]+")$ ។ គណនា $\\cos\\theta$ ដែល $\\theta$ ជាមុំស្រួចរវាងប្លង់ $(P)$ និងប្លង់ $"+name+"$",[A(f.s,f.t,"num","cos θ =")],
    "$(P)\\colon "+c2Pl(n,-n[0]*cut[0])+"$ ⇒ $\\vec n="+v3(n)+"$ ⇒ $\\cos\\theta="+f.t+"$")},
 function(){var I=c2R(-4,4),d;do{d=c2R(-4,4)}while(!c2D(d,d));var P=c2P(I,d),B=c2P(I,d,-1),m=2*c2D(d,d)+2*I[2]*I[2];
  return K12("t102_dmin","គេឱ្យ $A"+v3(P)+"$ និង $B"+v3(B)+"$ ។ រកចំណុច $M(x;y;0)$ ក្នុងប្លង់ $xOy$ ដែល $MA^2+MB^2$ តូចបំផុត ហើយរកតម្លៃតូចបំផុត $m$ នោះ",[A(I[0],null,"num","x ="),A(I[1],null,"num","y ="),A(m,null,"num","m =")],
    "$I"+v3(I)+"$ កណ្ដាល $[AB]$ ⇒ $MA^2+MB^2=2MI^2+\\dfrac{AB^2}{2}$ ⇒ $M$ ជាចំណោលកែងនៃ $I$ ⇒ $m="+m+"$")}],.3);
/* ===== C2b ៖ ៣១·៥.ក ៥.ខ · ៤១·២.ក ២.ខ · ២២·៣ · ៥១·១ (L1/L3/L5 = key 1/2/3) ===== */
/* ៣១·៥.ក ដេរីវេទី២ */
mix(G[31],1,[function(){var a=nz(-3,3),b=ri(-4,4),c=ri(-5,5),x0=ri(-3,3),v=6*a*x0+2*b;
  return K12("t31_d2a","គណនា $f''("+x0+")$ ដែល $f(x)="+polyT([a,b,c,ri(-5,5)])+"$",[A(v,null,"num","f''("+x0+") =")],
    "$f'(x)="+polyT([3*a,2*b,c])+"$ ⇒ $f''(x)="+polyT([6*a,2*b])+"$ ⇒ $f''("+x0+")="+v+"$")}],.12);
mix(G[31],2,[function(){var a=nz(-3,3),p=nz(-3,3),q=ri(-4,4),al=a*a*p,be=a*a*q+2*a*p,E="e^{"+kx(a)+"}";
  return K12("t31_d2b","គេឱ្យ $f(x)=("+polyT([p,q])+")"+E+"$ ។ ដេរីវេទី២ មានរាង $f''(x)=(\\alpha x+\\beta)"+E+"$ ។ រក $\\alpha$ និង $\\beta$",[A(al,null,"num","α ="),A(be,null,"num","β =")],
    "$f'(x)=("+polyT([a*p,a*q+p])+")"+E+"$ ⇒ $f''(x)=("+polyT([al,be])+")"+E+"$")}],.12);
mix(G[31],3,[function(){var r1=nz(-4,3),r2;do{r2=nz(-4,4)}while(r2===r1);var p=-(r1+r2),q=r1*r2;
  return K12("t31_d2c","អនុគមន៍ $y=e^{"+kx(r1)+"}+e^{"+kx(r2)+"}$ ផ្ទៀងផ្ទាត់ $y''+py'+qy=0$ គ្រប់ $x$ ។ រក $p$ និង $q$",[A(p,null,"num","p ="),A(q,null,"num","q =")],
    "គណនា $y'$ , $y''$ ⇒ $r="+r1+"$ និង $r="+r2+"$ ជាឫសនៃ $r^2+pr+q=0$ ⇒ $p=-("+r1+"+"+sgp(r2)+")="+p+"$ , $q="+q+"$")}],.12);
/* ៣១·៥.ខ ដេរីវេលំដាប់ខ្ពស់ */
mix(G[31],1,[function(){var a=nz(-3,3),b=ri(-4,4),x0=ri(-2,2),v=24*a*x0+6*b;
  return K12("t31_hda","គណនា $f'''("+x0+")$ ដែល $f(x)="+polyT([a,b,ri(-4,4),ri(-4,4),ri(-4,4)])+"$",[A(v,null,"num","f'''("+x0+") =")],
    "$f'''(x)="+polyT([24*a,6*b])+"$ ⇒ $f'''("+x0+")="+v+"$")}],.12);
mix(G[31],2,[function(){var a=pick([-3,-2,2,3]),k=nz(-4,4),n=ri(4,5),v=k*Math.pow(a,n);
  return K12("t31_hdb","គេឱ្យ $f(x)="+(k===1?"":k===-1?"-":k)+"e^{"+kx(a)+"}$ ។ គណនាដេរីវេលំដាប់ $"+n+"$ ត្រង់ $x=0$ គឺ $f^{("+n+")}(0)$",[A(v,null,"num","f⁽"+(n===4?"⁴":"⁵")+"⁾(0) =")],
    "$f^{(n)}(x)="+sgp(k)+"\\cdot"+sgp(a)+"^n e^{"+kx(a)+"}$ ⇒ $f^{("+n+")}(0)="+v+"$")}],.12);
mix(G[31],3,[function(){var a=pick([-2,2,3]),n=ri(4,6),al=Math.pow(a,n),be=n*Math.pow(a,n-1),E="e^{"+kx(a)+"}";
  return K12("t31_hdc","គេឱ្យ $f(x)=x"+E+"$ ។ ដេរីវេលំដាប់ $"+n+"$ មានរាង $f^{("+n+")}(x)=(\\alpha x+\\beta)"+E+"$ ។ រក $\\alpha$ និង $\\beta$",[A(al,null,"num","α ="),A(be,null,"num","β =")],
    "$f^{(n)}(x)=("+sgp(a)+"^n x+n\\cdot"+sgp(a)+"^{n-1})"+E+"$ ⇒ $\\alpha="+al+"$ , $\\beta="+be+"$")}],.12);
/* ៤១·២.ក សិក្សា y=(ax²+bx+c)/(dx²+ex+f) */
function c2bF(n,d){return"\\dfrac{"+polyT(n)+"}{"+polyT(d)+"}"}
mix(G[41],1,[function(){var a=nz(-5,5),r1=ri(-5,3),r2=r1+ri(1,4),D=[1,-(r1+r2),r1*r2],N;do{N=[a,ri(-5,5),ri(-6,6)]}while(!(N[0]*r1*r1+N[1]*r1+N[2])||!(N[0]*r2*r2+N[1]*r2+N[2]));
  return K12("t41_qas","គេឱ្យ $y="+c2bF(N,D)+"$ ។ រកអាស៊ីមតូតដេក $y=k$ និងអាស៊ីមតូតឈរ $x=x_1$ , $x=x_2$ ($x_1<x_2$)",[A(a,null,"num","k ="),A(r1,null,"num","x₁ ="),A(r2,null,"num","x₂ =")],
    "$k=\\lim_{x\\to\\pm\\infty}y="+a+"$ · ភាគបែង $=0$ ⇒ $x="+r1+"$ ឬ $x="+r2+"$ (ភាគយកមិនស្មើ $0$)")}],.12);
mix(G[41],2,[function(){var k=ri(1,3),b=nz(-4,4),c=ri(-4,4),x0=ri(-2,2),D0=x0*x0+k,N0=x0*x0+b*x0+c,f=fr((2*x0+b)*D0-N0*2*x0,D0*D0);
  return K12("t41_qder","គណនា $f'("+x0+")$ ដែល $f(x)="+c2bF([1,b,c],[1,0,k])+"$",[A(f.s,f.t,"num","f'("+x0+") =")],
    "$f'(x)=\\dfrac{u'v-uv'}{v^2}$ ដែល $u="+polyT([1,b,c])+"$ , $v="+polyT([1,0,k])+"$ ⇒ $f'("+x0+")="+f.t+"$")}],.12);
mix(G[41],3,[function(){var q=ri(1,3),h=ri(-2,2),a=ri(-3,3),m=ri(1,4),s=pick([1,-1]),b=2*q*m*s,D=[1,-2*h,h*h+q*q],N=[a,-2*a*h+b,a*(h*h+q*q)-b*h];
  return K12("t41_qext","អនុគមន៍ $y="+c2bF(N,D)+"$ មានតម្លៃអតិបរមា $M$ និងអប្បបរមា $m$ ។ រក $M$ និង $m$",[A(a+m,null,"num","M ="),A(a-m,null,"num","m =")],
    "$y="+a+sg(b,0)+"\\cdot\\dfrac{X}{X^2+"+q*q+"}$ ដែល $X=x"+(h?sg(-h,0):"")+"$ ⇒ $y'=0$ ត្រង់ $X=\\pm "+q+"$ ⇒ $M="+(a+m)+"$ , $m="+(a-m)+"$")}],.12);
/* ៤១·២.ខ ដោះស្រាយវិសមីការដោយប្រើក្រាប */
function c2bG(n,d,po,k){var f="y=("+poly(n)+")/("+poly(d)+")",e=[-8].concat(po||[],[8]),o=[];   /* គូរមែកនីមួយៗដាច់ពីគ្នា ៖ គ្មានខ្សែកាត់អាស៊ីមតូតឈរ */
  for(var i=0;i+1<e.length;i++)o.push(po?f+" ["+(e[i]+(i?.02:0))+","+(e[i+1]-(i+2<e.length?.02:0))+"]":f);
  (po||[]).forEach(function(v){o.push("asym x="+v)});if(k)o.push("dash y="+k);return o.join("\n")+"\nwindow x=-8..8 y=-6..8"}
mix(G[41],1,[function(){var r1=ri(-5,2),r2=r1+ri(1,5),k=ri(1,4),N=[1,-(r1+r2),r1*r2];
  return K12("t41_qin1","ក្រាបនៃ $f(x)="+c2bF(N,[1,0,k])+"$ ។ ចម្លើយនៃវិសមីការ $f(x)\\le0$ គឺ $x\\in[\\alpha;\\beta]$ ។ រក $\\alpha$ និង $\\beta$",[A(r1,null,"num","α ="),A(r2,null,"num","β =")],
    "ភាគបែងវិជ្ជមានជានិច្ច · ក្រាបនៅក្រោមអ័ក្ស $Ox$ ចន្លោះឫស ⇒ $["+r1+";"+r2+"]$",c2bG(N,[1,0,k]))}],.12);
mix(G[41],2,[function(){var c=ri(-6,-3),a=c+ri(1,3),b=a+ri(1,3),d=b+ri(1,3),N=[1,-(a+b),a*b],D=[1,-(c+d),c*d],v=(a-c)+(d-b);
  return K12("t41_qin2","ក្រាបនៃ $f(x)="+c2bF(N,D)+"$ ។ តើវិសមីការ $f(x)\\le0$ មានចម្លើយជាចំនួនគត់ប៉ុន្មាន?",[A(v,null,"num","ចំនួន =")],
    "តារាងសញ្ញា ⇒ $x\\in("+c+";"+a+"]\\cup["+b+";"+d+")$ ⇒ ចំនួនគត់ $"+(a-c)+"+"+(d-b)+"="+v+"$",c2bG(N,D,[c,d]))}],.12);
mix(G[41],3,[function(){var c=ri(-6,-3),r1=c+ri(1,2),d=r1+ri(1,3),r2=d+ri(1,3),k=nz(-2,2),m=pick([1,2]),
    D=[1,-(c+d),c*d],N=[k+m,k*D[1]-m*(r1+r2),k*D[2]+m*r1*r2];
  return K12("t41_qin3","ដោះស្រាយវិសមីការ $f(x)\\le "+k+"$ ដែល $f(x)="+c2bF(N,D)+"$ ។ ចម្លើយមានរាង $x\\in(p;\\alpha]\\cup(q;\\beta]$ ។ រក $p,\\alpha,q,\\beta$",[A(c,null,"num","p ="),A(r1,null,"num","α ="),A(d,null,"num","q ="),A(r2,null,"num","β =")],
    "$f(x)-"+sgp(k)+"=\\dfrac{"+(m===1?"":m)+"(x"+sg(-r1,0)+")(x"+sg(-r2,0)+")}{(x"+sg(-c,0)+")(x"+sg(-d,0)+")}\\le0$ ⇒ $x\\in("+c+";"+r1+"]\\cup("+d+";"+r2+"]$",c2bG(N,D,[c,d],k))}],.12);
/* ២២·៣ ប្រមាណវិធីលើលីមីត */
function c2bL(a){return"គេឱ្យ $\\displaystyle\\lim_{x\\to "+a+"}f(x)="}
mix(G[22],1,[function(){var x=ri(-3,3),a=nz(-6,6),b=nz(-6,6),m=nz(-4,4),n=nz(-4,4),v=m*a+n*b;
  return K12("t22_op1",c2bL(x)+a+"$ និង $\\displaystyle\\lim_{x\\to "+x+"}g(x)="+b+"$ ។ គណនា $\\displaystyle\\lim_{x\\to "+x+"}\\big["+co(m,"f(x)",true)+co(n,"g(x)")+"\\big]$",[A(v,null,"num","លីមីត =")],
    "លីមីតនៃផលបូក = ផលបូកលីមីត ⇒ $"+sgp(m)+"\\cdot"+sgp(a)+"+"+sgp(n)+"\\cdot"+sgp(b)+"="+v+"$")}],.12);
mix(G[22],2,[function(){var x=ri(-3,3),a=nz(-6,6),b=nz(-6,6),c=ri(-5,5);while(!(b+c))c++;var v=fr(a*b+a*a,b+c);
  return K12("t22_op2",c2bL(x)+a+"$ និង $\\displaystyle\\lim_{x\\to "+x+"}g(x)="+b+"$ ។ គណនា $\\displaystyle\\lim_{x\\to "+x+"}\\dfrac{f(x)g(x)+[f(x)]^2}{g(x)"+(c?sg(c,0):"")+"}$",[A(v.s,v.t,"num","លីមីត =")],
    "លីមីតភាគបែង $="+(b+c)+"\\ne0$ ⇒ $\\dfrac{"+sgp(a)+"\\cdot"+sgp(b)+"+"+sgp(a)+"^2}{"+(b+c)+"}="+v.t+"$")}],.12);
mix(G[22],3,[function(){var x=ri(-3,3),a=nz(-6,6),b=nz(-6,6),m=ri(2,4),S=a+b,T=m*a-b;
  return K12("t22_op3","ដឹងថា $\\displaystyle\\lim_{x\\to "+x+"}[f(x)+g(x)]="+S+"$ និង $\\displaystyle\\lim_{x\\to "+x+"}["+m+"f(x)-g(x)]="+T+"$ (លីមីតនៃ $f,g$ មាន) ។ រក $L=\\lim f$ , $M=\\lim g$ និង $P=\\lim f(x)g(x)$",
    [A(a,null,"num","L ="),A(b,null,"num","M ="),A(a*b,null,"num","P =")],"$L+M="+S+"$ , $"+m+"L-M="+T+"$ ⇒ $L="+a+"$ , $M="+b+"$ ⇒ $P="+(a*b)+"$")}],.12);
/* ៥១·១ ព្រីមីទីវ */
mix(G[51],1,[function(){var a=nz(-4,4),b=ri(-6,6),c=ri(-6,6),x=nz(-3,3),v=a*x*x+b*x+c;
  return K12("t51_pr1","$F$ ជាព្រីមីទីវនៃ $f(x)="+polyT([2*a,b])+"$ ដែល $F(0)="+c+"$ ។ គណនា $F("+x+")$",[A(v,null,"num","F("+x+") =")],
    "$F(x)="+polyT([a,b,0])+"+C$ · $F(0)=C="+c+"$ ⇒ $F("+x+")="+v+"$")}],.1);
mix(G[51],2,[function(){var a=nz(-3,3),b=nz(-4,4),c=ri(-5,5),x0=nz(-2,2),d=ri(-6,6),y0=a*x0*x0*x0+b*x0*x0+c*x0+d;
  return K12("t51_pr2","រកព្រីមីទីវ $F$ នៃ $f(x)="+polyT([3*a,2*b,c])+"$ ដែលក្រាបរបស់ $F$ កាត់តាមចំណុច $("+x0+";"+y0+")$",[A(poly([a,b,c,d]),polyT([a,b,c,d]),"expr","F(x) =")],
    "$F(x)="+polyT([a,b,c,0])+"+C$ · $F("+x0+")="+y0+"$ ⇒ $C="+d+"$")}],.1);
mix(G[51],3,[function(){var a=nz(-2,2),b=ri(-3,3),c=ri(-5,5),d=ri(-5,5),x0=ri(-2,2),x1=ri(-2,2),F=function(x){return a*x*x*x+b*x*x+c*x+d},p=3*a*x0*x0+2*b*x0+c,q=F(x1),x=3;
  return K12("t51_pr3","អនុគមន៍ $F$ មាន $F''(x)="+polyT([6*a,2*b])+"$ , $F'("+x0+")="+p+"$ និង $F("+x1+")="+q+"$ ។ គណនា $F("+x+")$",[A(F(x),null,"num","F("+x+") =")],
    "$F'(x)="+polyT([3*a,2*b,0])+"+C_1$ ⇒ $C_1="+c+"$ · $F(x)="+polyT([a,b,c,0])+"+C_2$ ⇒ $C_2="+d+"$ ⇒ $F("+x+")="+F(x)+"$")}],.1);

/* ===== C2c ៖ ៣២·២ ៣ · ៤៣·២ · ៧១·១.ក ១.ខ (L1/L3/L5 = key 1/2/3) ===== */
/* ៣២·២ ឌីផេរ៉ង់ស្យែល */
mix(G[32],1,[function(){var a=nz(-3,3),b=ri(-4,4),c=nz(-5,5),x0=ri(-3,3),k=pick([1,2,10]),m=3*a*x0*x0+2*b*x0+c;while(!m){x0++;m=3*a*x0*x0+2*b*x0+c}var f=fr(m*k,100);
  return K12("t32_dfa","គេឱ្យ $y="+polyT([a,b,c,ri(-5,5)])+"$ ។ គណនាឌីផេរ៉ង់ស្យែល $dy$ ត្រង់ $x="+x0+"$ ពេល $dx="+(k/100)+"$",[A(f.s,String(m*k/100),"num","dy =")],
    "$dy=f'(x)\\,dx=("+polyT([3*a,2*b,c])+")dx$ ⇒ $dy="+sgp(m)+"\\cdot"+(k/100)+"="+(m*k/100)+"$")}],.12);
mix(G[32],2,[function(){var n=ri(4,12),d=nz(-3,3),N=n*n+d,f=fr(2*n*n+d,2*n);
  return K12("t32_dfb","ប្រើឌីផេរ៉ង់ស្យែលនៃ $f(x)=\\sqrt{x}$ ដើម្បីគណនាតម្លៃប្រហែលនៃ $\\sqrt{"+N+"}$ (សរសេរជាប្រភាគ)",[A(f.s,f.t,"num","≈")],
    "យក $x="+n*n+"$ , $dx="+d+"$ ៖ $\\sqrt{x+dx}\\approx\\sqrt{x}+\\dfrac{dx}{2\\sqrt{x}}$ ⇒ $"+n+sg(d,0).replace(/(\d+)$/,"\\dfrac{$1}{"+2*n+"}")+"="+f.t+"$")}],.12);
mix(G[32],3,[function(){var a=pick([5,10,20,50]),k=pick([1,2,4,5]),f=fr(3*a*a*k,100),p=fr(3*k,a);
  return K12("t32_dfc","គែមរបស់គូបមួយវាស់បាន $"+a+"$ cm ដោយមានកំហុសមិនលើសពី $"+(k/100)+"$ cm ។ ប្រើឌីផេរ៉ង់ស្យែល រកកំហុសប្រហែលអតិបរមានៃមាឌ $dV$ (cm³) និងកំហុសធៀប $\\dfrac{dV}{V}$ គិតជាភាគរយ",[A(f.s,String(3*a*a*k/100),"num","dV ="),A(p.s,p.t,"num","ភាគរយ =")],
    "$V=x^3$ ⇒ $dV=3x^2dx="+(3*a*a*k/100)+"$ · $\\dfrac{dV}{V}=\\dfrac{3\\,dx}{x}="+p.t+"\\%$")}],.12);
/* ៣២·៣ វិសមភាពកំណើនមានកំណត់ */
mix(G[32],1,[function(){var m=ri(-4,3),M=m+ri(1,5),a=ri(-3,3),h=ri(2,6),b=a+h,c=ri(-8,8),lo=c+m*h,hi=c+M*h;
  return K12("t32_mva","អនុគមន៍ $f$ មានដេរីវេលើ $["+a+";"+b+"]$ ដែល $"+m+"\\le f'(x)\\le "+M+"$ និង $f("+a+")="+c+"$ ។ ប្រើវិសមភាពកំណើនមានកំណត់ រក $\\alpha\\le f("+b+")\\le\\beta$",[A(lo,null,"num","α ="),A(hi,null,"num","β =")],
    "$"+m+"("+b+"-"+sgp(a)+")\\le f("+b+")-f("+a+")\\le "+M+"("+b+"-"+sgp(a)+")$ ⇒ $"+lo+"\\le f("+b+")\\le "+hi+"$")}],.12);
mix(G[32],2,[function(){var p=ri(1,5),q=p+ri(1,4),a=p*p,b=q*q,m=fr(1,2*q),M=fr(1,2*p),lo=fr(b-a,2*q),hi=fr(b-a,2*p);
  return K12("t32_mvb","គេឱ្យ $f(x)=\\sqrt{x}$ លើ $["+a+";"+b+"]$ ។ រក $m,M$ ដែល $m\\le f'(x)\\le M$ (យកតម្លៃតូចបំផុត និងធំបំផុតនៃ $f'$) រួចទាញរក $\\alpha\\le f("+b+")-f("+a+")\\le\\beta$ ដោយវិសមភាពកំណើនមានកំណត់",[A(m.s,m.t,"num","m ="),A(M.s,M.t,"num","M ="),A(lo.s,lo.t,"num","α ="),A(hi.s,hi.t,"num","β =")],
    "$f'(x)=\\dfrac{1}{2\\sqrt{x}}$ ចុះ ⇒ $"+m.t+"\\le f'(x)\\le "+M.t+"$ · គុណនឹង $b-a="+(b-a)+"$ ⇒ $"+lo.t+"\\le f(b)-f(a)\\le "+hi.t+"$")}],.12);
mix(G[32],3,[function(){var a=nz(-4,4),w=ri(2,4),c=nz(-6,6),d=ri(2,6),k=Math.abs(a*w)+Math.abs(c);
  return K12("t32_mvc","គេឱ្យ $f(x)="+co(a,"\\sin "+w+"x",true)+co(c,"x")+"$ ។ រកចំនួន $k$ តូចបំផុតដែល $|f'(x)|\\le k$ គ្រប់ $x\\in\\mathbb{R}$ រួចរក $\\beta=kd$ ក្នុងវិសមភាព $|f(u)-f(v)|\\le\\beta$ ពេល $|u-v|\\le d="+d+"$",[A(k,null,"num","k ="),A(k*d,null,"num","β =")],
    "$f'(x)="+co(a*w,"\\cos "+w+"x",true)+sg(c,0)+"$ ⇒ $\\max|f'(x)|="+Math.abs(a*w)+"+"+Math.abs(c)+"="+k+"$ · $|f(u)-f(v)|\\le k|u-v|\\le "+k*d+"$")}],.12);
/* ៤៣·២ អនុវត្តន៍ ln ៖ ប្រាក់ដើម និងការប្រាក់សមាស */
mix(G[43],1,[function(){var r=pick([2,4,5,6,8,10]),m=pick([2,3,4]),P=ri(1,9)*1000,g=(100+r)/100;
  return K12("t43_ap1","💰 ដាក់ប្រាក់ $"+P+"$ ដុល្លារ ដោយការប្រាក់សមាស $"+r+"\\%$ ក្នុងមួយឆ្នាំ ។ ក្រោយ $t$ ឆ្នាំ ប្រាក់កើនដល់ $"+P*m+"$ ដុល្លារ ។ រក $t$ (ចម្លើយពិតប្រាកដ ជា $\\ln$)",[A("ln("+m+")/ln("+g+")","\\dfrac{\\ln "+m+"}{\\ln "+g+"}","num","t =")],
    "$"+P+"\\cdot"+g+"^t="+P*m+"$ ⇒ $"+g+"^t="+m+"$ ⇒ $t=\\dfrac{\\ln "+m+"}{\\ln "+g+"}$")}],.12);
mix(G[43],2,[function(){var T=pick([[5,2,400],[5,3,8000],[10,2,100],[10,3,1000],[20,2,25],[20,3,125]]),r=T[0],n=T[1],P=T[2]*ri(2,9),g=(100+r)/100,S=Math.round(P*Math.pow(g,n));
  return K12("t43_ap2","💰 តើត្រូវដាក់ប្រាក់ដើម $P$ ប៉ុន្មានដុល្លារ ដោយការប្រាក់សមាស $"+r+"\\%$ ក្នុងមួយឆ្នាំ ដើម្បីឱ្យក្រោយ $"+n+"$ ឆ្នាំ ទទួលបានប្រាក់សរុប $"+S+"$ ដុល្លារ?",[A(P,null,"num","P =")],
    "$P\\cdot"+g+"^{"+n+"}="+S+"$ ⇒ $P=\\dfrac{"+S+"}{"+g+"^{"+n+"}}="+P+"$")}],.12);
mix(G[43],3,[function(){var s=ri(2,6),d=pick([1,2,4,5]),r=s+d,k=pick([2,3,5]),P=ri(1,6)*1000,c=100/d;
  return K12("t43_ap3","💰 សុខដាក់ $"+P+"$ ដុល្លារ អត្រា $"+r+"\\%$ ហើយសៅដាក់ $"+P*k+"$ ដុល្លារ អត្រា $"+s+"\\%$ ក្នុងមួយឆ្នាំ (ការប្រាក់សមាសបន្ត $A=Pe^{rt}$) ។ តើក្រោយប៉ុន្មានឆ្នាំ ប្រាក់អ្នកទាំងពីរស្មើគ្នា? (ចម្លើយពិតប្រាកដ)",[A(c+"*ln("+k+")",c+"\\ln "+k,"num","t =")],
    "$"+P+"e^{"+(r/100)+"t}="+P*k+"e^{"+(s/100)+"t}$ ⇒ $e^{"+(d/100)+"t}="+k+"$ ⇒ $t="+c+"\\ln "+k+"$")}],.12);
/* ៧១·១.ក ព្រឹត្តិការណ៍ */
mix(G[71],1,[function(){var N=ri(12,40),k=ri(2,6),v=Math.floor(N/k);
  return K12("t71_eva","ចាប់យកប័ណ្ណមួយពីប័ណ្ណចុះលេខ $1$ ដល់ $"+N+"$ ។ ព្រឹត្តិការណ៍ $A$ ៖ «បានលេខជាពហុគុណនៃ $"+k+"$» ។ រកចំនួនធាតុ $n(A)$",[A(v,null,"num","n(A) =")],
    "$A=\\{"+k+","+2*k+",\\dots,"+v*k+"\\}$ ⇒ $n(A)="+v+"$")}],.12);
mix(G[71],2,[function(){var T=pick([[2,3],[2,5],[3,4],[3,5]]),p=T[0],q=T[1],N=ri(30,60),a=Math.floor(N/p),b=Math.floor(N/q),i=Math.floor(N/(p*q));
  return K12("t71_evb","ចាប់យកប័ណ្ណមួយពីប័ណ្ណចុះលេខ $1$ ដល់ $"+N+"$ ។ $A$ ៖ «ពហុគុណនៃ $"+p+"$» , $B$ ៖ «ពហុគុណនៃ $"+q+"$» ។ រក $n(A\\cap B)$ និង $n(A\\cup B)$",[A(i,null,"num","n(A∩B) ="),A(a+b-i,null,"num","n(A∪B) =")],
    "$A\\cap B$ = ពហុគុណនៃ $"+p*q+"$ ⇒ $"+i+"$ · $n(A\\cup B)="+a+"+"+b+"-"+i+"="+(a+b-i)+"$")}],.12);
mix(G[71],3,[function(){var s=ri(5,9),k=ri(1,6),i=0,u=0;for(var x=1;x<=6;x++)for(var y=1;y<=6;y++){var a=x+y===s,b=x===k||y===k;if(a&&b)i++;if(a||b)u++}
  return K12("t71_evc","បោះគ្រាប់ឡុកឡាក់ពីរ ។ $A$ ៖ «ផលបូកស្មើ $"+s+"$» , $B$ ៖ «មានយ៉ាងតិចមួយគ្រាប់ចេញលេខ $"+k+"$» ។ រក $n(A\\cap B)$ , $n(A\\cup B)$ និងចំនួនលទ្ធផលដែលគ្មាន $A$ ក៏គ្មាន $B$",[A(i,null,"num","n(A∩B) ="),A(u,null,"num","n(A∪B) ="),A(36-u,null,"num","គ្មានទាំងពីរ =")],
    "រាប់គូ $(x;y)$ ក្នុងចំណោម $36$ ៖ $n(A\\cap B)="+i+"$ , $n(A\\cup B)="+u+"$ ⇒ គ្មានទាំងពីរ $36-"+u+"="+(36-u)+"$")}],.12);
/* ៧១·១.ខ លំហសំណាក */
mix(G[71],1,[function(){var c=ri(1,4),d=ri(1,2),v=Math.pow(2,c)*Math.pow(6,d);
  return K12("t71_spa","បោះកាក់ $"+c+"$ និងគ្រាប់ឡុកឡាក់ $"+d+"$ ព្រមគ្នា ។ រកចំនួនធាតុនៃលំហសំណាក $n(\\Omega)$",[A(v,null,"num","n(Ω) =")],
    "គោលការណ៍គុណ ៖ $n(\\Omega)=2^{"+c+"}\\cdot6^{"+d+"}="+v+"$")}],.12);
mix(G[71],2,[function(){var N=ri(5,9),k=ri(2,3),C=cnk(N,k),P=C*(k===2?2:6),R=Math.pow(N,k);
  return K12("t71_spb","ប្រអប់មួយមានឃ្លី $"+N+"$ ចុះលេខខុសគ្នា ។ យក $"+k+"$ គ្រាប់ ។ រក $n(\\Omega)$ ក្នុងករណី ៖ (ក) ចាប់ព្រមគ្នា (ខ) ចាប់ម្ដងមួយ មិនដាក់ចូលវិញ (គិតលំដាប់) (គ) ចាប់ម្ដងមួយ ដាក់ចូលវិញ",[A(C,null,"num","(ក) ="),A(P,null,"num","(ខ) ="),A(R,null,"num","(គ) =")],
    "$C_{"+N+"}^{"+k+"}="+C+"$ · $A_{"+N+"}^{"+k+"}="+P+"$ · $"+N+"^{"+k+"}="+R+"$")}],.12);
mix(G[71],3,[function(){var m=ri(4,7),T=0,E=0;for(var v=100;v<1000;v++){var s=String(v).split("");if(s[0]!==s[1]&&s[0]!==s[2]&&s[1]!==s[2]&&s.every(function(c){return+c<=m})){T++;if(v%2===0)E++}}
  return K12("t71_spc","គេបង្កើតចំនួនមានលេខ $3$ ខ្ទង់ ដែលមានលេខខុសៗគ្នា ពីលេខ $0,1,\\dots,"+m+"$ រួចចាប់យកមួយ ។ រក $n(\\Omega)$ និងចំនួនធាតុនៃព្រឹត្តិការណ៍ $A$ ៖ «បានចំនួនគូ»",[A(T,null,"num","n(Ω) ="),A(E,null,"num","n(A) =")],
    "ខ្ទង់រយមិនមែន $0$ ៖ $n(\\Omega)="+m+"\\cdot"+m+"\\cdot"+(m-1)+"="+T+"$ · រាប់ចំនួនខ្ទង់រាយគូ (ញែកករណីខ្ទង់រាយ $0$ និងមិនមែន $0$) ⇒ $n(A)="+E+"$")}],.12);

/* 🎯 ចំណុចរងដែលខ្វះលំហាត់ (kd = m12_{មេរៀន}_{ចំណុច}{a|b}) */
function MP(l,pre,f1,f2){[f1,f2].forEach(function(f,i){var kd="m12_"+l+"_"+pre.replace(/ក/,"k").replace(/ខ/,"x").replace(/គ/,"g").replace(/ឃ/,"q")+"ab".charAt(i);vx12(l,i+1,[function(){var r=f(),v=r[1],a=typeof v==="object"?A(v.s,v.t,"num",r[3]||"="):A(v,null,"num",r[3]||"=");return K12(kd,r[0],[a],r[2],r[4])}])})}
function mch(q,ok,bad){var o=[ok].concat(bad).sort(function(){return Math.random()-.5});return[q+" (ឆ្លើយដោយលេខជម្រើស) "+o.map(function(x,i){return"("+(i+1)+") "+x}).join("  "),o.indexOf(ok)+1,"ចម្លើយត្រឹមត្រូវ៖ "+ok,"ជម្រើសទី"]}
function mcq(q,ok,b){return function(){return mch(q,ok,b)}}
function mnm(q,v,s,l){return[q,v,s||"ចម្លើយ $"+(typeof v==="object"?v.t:v)+"$",l]}
function mdf(n,d){return"\\dfrac{"+n+"}{"+d+"}"}
function mr(x){return Math.round(x*1000)/1000}
MP(11,"1",mcq("ឯកតានិមិត្ត $i$ ផ្ទៀងផ្ទាត់៖","$i^2=-1$",["$i^2=1$","$i=-1$","$i^2=0$"]),
 function(){var a=ri(2,12);return mnm("$\\sqrt{-"+a*a+"}=ki$ ។ រក $k$ ។",a,"$\\sqrt{-1}=i$","k =")});
MP(23,"3",function(){var a=nz(-9,9),b=nz(-9,9),k=ri(2,5);return mnm("$f$ និង $g$ ជាប់ត្រង់ $x=c$ ដោយ $f(c)="+a+"$ , $g(c)="+b+"$ ។ រក $\\displaystyle\\lim_{x\\to c}["+k+"f(x)+g(x)]$ ។",k*a+b,"ផលបូកអនុគមន៍ជាប់ ជាអនុគមន៍ជាប់")},
 function(){var a=nz(-6,6),b=nz(-6,6);return mnm("$f$ , $g$ ជាប់ត្រង់ $c$ ដោយ $f(c)="+a*b+"$ , $g(c)="+b+"$ ។ រកតម្លៃត្រង់ $c$ នៃ $h=\\dfrac{f}{g}$ ។",a,"$g(c)\\ne0$ ⇒ $h$ ជាប់ត្រង់ $c$")});
MP(51,"2ក",mcq("$F$ ជាព្រីមីទីវនៃ $f$ នោះ $\\displaystyle\\int f(x)\\,dx$ ស្មើ៖","$F(x)+C$",["$f'(x)+C$","$F(x)\\cdot C$","$f(x)+C$"]),
 function(){var n=ri(1,4),a=ri(2,6);return mnm("$\\displaystyle\\int "+a*(n+1)+"x^{"+n+"}\\,dx=kx^{"+(n+1)+"}+C$ ។ រក $k$ ។",a,"ដេរីវេ $kx^{"+(n+1)+"}$ ត្រូវស្មើអនុគមន៍ក្រោមសញ្ញា","k =")});
var LES=[
  ["ជំពូកទី១ ចំនួនកុំផ្លិច",[[11,"ចំនួនកុំផ្លិច"]]],
  ["ជំពូកទី២ លីមីត",[[22,"លីមីតនៃអនុគមន៍"],[23,"ភាពជាប់នៃអនុគមន៍"]]],
  ["ជំពូកទី៣ ដេរីវេ",[[31,"ដេរីវេ"],[32,"អនុវត្តដេរីវេ"]]],
  ["ជំពូកទី៤ អនុគមន៍",[[41,"អនុគមន៍សនិទាន"],[42,"អនុគមន៍អិចស្ប៉ូណង់ស្យែល"],[43,"អនុគមន៍លោការីត"]]],
  ["ជំពូកទី៥ អាំងតេក្រាល",[[51,"ព្រីមីទីវ និងអាំងតេក្រាល"]]],
  ["ជំពូកទី៦ សមីការឌីផេរ៉ង់ស្យែល",[[61,"សមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី១"],[62,"សមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី២"]]],
  ["ជំពូកទី៧ ប្រូបាប",[[71,"ប្រូបាប"]]],
  ["ជំពូកទី៨ កោនិក",[[81,"ប៉ារ៉ាបូល"],[82,"អេលីប"],[83,"អ៊ីពែបូល"]]],
  ["ជំពូកទី១០ វ៉ិចទ័រក្នុងលំហ",[[101,"ផលគុណនៃពីរវ៉ិចទ័រក្នុងលំហ"],[102,"អនុវត្តនៃផលគុណវ៉ិចទ័រ"]]]
];
/* ៥ កម្រិត + PISA ។ គន្លឹះខាងក្នុងរក្សាដូចដើម (1,2,3 = PISA 4) ដើម្បីកុំឱ្យវិញ្ញាសា/ពានរង្វាន់ចាស់ខូច ៖
   បង្ហាញតាមលំដាប់ LVO = [1,5,2,6,3,4] → កម្រិត ១ (1) · ២ (5 ថ្មី) · ៣ (2) · ៤ (6 ថ្មី) · ៥ (3) · PISA (4) */
var LVO=[1,5,2,6,3,4];
var LV={1:["កម្រិត ១","មូលដ្ឋានគ្រឹះ"],5:["កម្រិត ២","មូលដ្ឋានបន្ថែម"],2:["កម្រិត ៣","មធ្យម"],6:["កម្រិត ៤","កម្រិតខ្ពស់"],3:["កម្រិត ៥","ពិបាក"],4:["🌐 PISA","បញ្ហាជីវិតពិត"]},NQ=6,NQ4=4;
var LVE={1:["Level 1","Foundation"],5:["Level 2","Foundation+"],2:["Level 3","Core"],6:["Level 4","Advanced"],3:["Level 5","Extended"],4:["🌐 Real life","Problem solving"]};
/* 🇬🇧 ថ្នាក់ភាសាអង់គ្លេស (Cambridge) · GR[g].en = true → ផ្ទៃប្រើប្រាស់ជាអង់គ្លេស */
function EN(){return!!(GR[S.g]&&GR[S.g].en)}function T(k,e){return EN()?e:k}function N(n){return EN()?String(n):kn(n)}function lv(k){return(EN()?LVE:LV)[k]}
function gname(g){var t=GR[g]&&GR[g].tab;if(!t)return"ថ្នាក់ទី"+kn(g);var p=t.replace(/^\S+\s/,"").split(" · ");return"<b>"+esc(p[0])+"</b>"+(p[1]?"<small>"+esc(p[1])+"</small>":"")}
/* កម្រិតទី ៤ (PISA) មានតែមេរៀនណាដែលកំណត់ G[l][4] */
function lvls(l){var g=GR[S.g]&&GR[S.g].G[l];return g?LVO.filter(function(k){return!!g[k]}):[1,2,3]}
function nextLv(l,v){var L=lvls(l),i=L.indexOf(v);return i>=0&&i<L.length-1?L[i+1]:0}
/* ថ្នាក់នីមួយៗ៖ GR[ថ្នាក់] = {les:[ជំពូក], G:{មេរៀន:{1,2,3}}} · ថ្នាក់ផ្សេងបន្ថែមដោយ PX.reg() (practice11.js …) */
/* កម្រិតថ្មី ២ (គន្លឹះ 5) និង ៤ (គន្លឹះ 6) ៖ មេរៀនដែលមិនទាន់មានទម្រង់ផ្ទាល់ → យកពីកម្រិតជិតខាង (ពាក់កណ្ដាលៗ)
   5 ← កម្រិត ១/៣ ចាស់ (1|2) · 6 ← កម្រិត ៣/៥ ចាស់ (2|3) · ទម្រង់រក្សា kd ដើម (ម៉ាស៊ីនប្រឡងស្គាល់) */
function fill56(GG){Object.keys(GG).forEach(function(l){var g=GG[l];if(!g||typeof g!=="object")return;
  if(!g[5]&&g[1]&&g[2])g[5]=function(){return(Math.random()<.5?g[1]:g[2])()};
  if(!g[6]&&g[2]&&g[3])g[6]=function(){return(Math.random()<.5?g[2]:g[3])()}});return GG}
var GR={12:{les:LES,G:fill56(G)}};

/* =================== វឌ្ឍនភាព (ក្នុងឧបករណ៍) =================== */
function PK(){return"prac"+S.g}
function prog(){try{return JSON.parse(localStorage.getItem(PK())||"{}")}catch(e){return{}}}
function setProg(l,v){var p=prog();p[l]=p[l]||{};p[l][v]=1;try{localStorage.setItem(PK(),JSON.stringify(p))}catch(e){}if(CL.code&&CL.me&&CL.cls)clSend(l,v)}
function HS(x){return(CL.code?"c="+CL.code+"&":"")+x}   /* hash (រក្សាកូដថ្នាក់) */

/* =================== តារាងហាត់របស់ថ្នាក់ (បើកតាមតំណ #c=កូដ) ===================
   pcls/{កូដ} = {o, cls, g, names:[{k,n}], open} (គ្រូបង្កើត) · prt/{កូដ}_{k} = {c,k,n,g,t:{"មេរៀន-កម្រិត":ms},u} (សិស្សសរសេរ · បន្ថែមបានតែប៉ុណ្ណោះ)
   ទាញ Firebase តែក្នុងរបៀបនេះ */
var CL={code:"",cls:null,me:null,db:null,F:null,off:false,ens:null,why:"",rt:0};
var FBC={apiKey:"AIzaSyAtfudfLGNHCFYUwGxLM8_lfSZ-jYWQ6J8",authDomain:"math-teacher-system-bt.firebaseapp.com",projectId:"math-teacher-system-bt",storageBucket:"math-teacher-system-bt.firebasestorage.app",messagingSenderId:"134725787928",appId:"1:134725787928:web:50343e4b7c7247833c3e6d"};
/* ---------- 💾 ជំនួយ localStorage (សរសេរធំតាម LSG ដើម្បីកុំឱ្យពេញ) ---------- */
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{if(window.LSG&&LSG.set)LSG.set(localStorage,k,v);else localStorage.setItem(k,v)}catch(e){}}
function lsDel(k){try{localStorage.removeItem(k)}catch(e){}}
function jget(k,d){try{var v=JSON.parse(lsGet(k)||"null");return v==null?d:v}catch(e){return d}}
function to(p,ms){return Promise.race([p,new Promise(function(_,j){setTimeout(function(){j({code:"deadline-exceeded"})},ms)})])}
var CODE_RE=/^[A-Za-z0-9_-]{4,40}$/,LAST="pracLast",QK="pracQ2",LAST_TTL=180*864e5;
/* ---------- 🔗 ចងចាំថ្នាក់ដែលបានចូលចុងក្រោយ (រាល់ទ្វារចូល៖ ផ្ទាំងសិស្ស · QR · តំណបំប៉ន · App) ---------- */
function lastGet(){var o=jget(LAST,null);return o&&CODE_RE.test(o.code||"")&&(!o.t||Date.now()-o.t<LAST_TTL)?o:null}
function soloGet(){try{return sessionStorage.getItem("pracSolo")==="1"}catch(e){return false}}
function soloSet(on){try{if(on)sessionStorage.setItem("pracSolo","1");else sessionStorage.removeItem("pracSolo")}catch(e){}}
/* ---------- 📤 ជួរពានរង្វាន់រង់ចាំផ្ញើ (localStorage pracQ2) ----------
   ធាតុនីមួយៗ = {id,c:កូដថ្នាក់,k:គន្លឹះសិស្ស,n,g,l,v,ts,rc?} · ចងជាមួយសិស្ស+ថ្នាក់ពេលទទួលបាន → ឧបករណ៍ជាមួយមិនលាយសិស្ស
   លុបតាម id ដែលបានបញ្ជាក់ប៉ុណ្ណោះ (មិនកាត់តាមចំនួន) */
function newId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
function qOk(e){return!!(e&&typeof e==="object"&&typeof e.id==="string"&&e.id&&CODE_RE.test(e.c||"")&&typeof e.k==="string"&&e.k&&e.k.length<=64&&isFinite(e.l)&&isFinite(e.v)&&isFinite(e.ts))}
function qRead(){var a=jget(QK,[]);return Array.isArray(a)?a.filter(qOk):[]}
function qWrite(a){lsSet(QK,JSON.stringify(a))}
function qAdd(e){var a=qRead();a.push(e);qWrite(a)}
function qRemove(ids){var s={};ids.forEach(function(i){s[i]=1});qWrite(qRead().filter(function(e){return!s[e.id]}))}
function qGroups(a){var m={},o=[];a.forEach(function(e){var k=e.c+"\u0000"+e.k,g=m[k];if(!g){g=m[k]={c:e.c,k:e.k,n:e.n,g:e.g,items:[]};o.push(g)}g.items.push(e);if(e.n)g.n=e.n;if(e.g)g.g=e.g});return o}
/* t = {"មេរៀន-កម្រិត":ms} · rc = {"មេរៀន-កម្រិត":true} តែពេលធាតុទាំងអស់នៃគន្លឹះនោះជា «ស្ដារឡើងវិញ» */
function qBuildT(items){var t={},all={},rc={},n=0;items.forEach(function(e){var k=e.l+"-"+e.v;if(!(k in t)||e.ts>t[k])t[k]=e.ts;if(all[k]==null)all[k]=true;if(!e.rc)all[k]=false});
  Object.keys(all).forEach(function(k){if(all[k]){rc[k]=true;n++}});return{t:t,rc:n?rc:null}}
function qEntry(l,v,rc){var e={id:newId(),c:CL.code,k:String(CL.me.k).slice(0,64),n:String(CL.me.n||"").slice(0,100),g:+(CL.cls&&CL.cls.g)||0,l:+l,v:+v,ts:Date.now()};if(rc)e.rc=true;return e}
/* ជួរចាស់ pracQ_{កូដ} = [[l,v,ts]…] → ជួរថ្មី (ចងនឹងឈ្មោះដែលបានជ្រើសក្នុងកូដនោះ) · មិនស្គាល់សិស្ស → ទុកដដែល */
function qMigrate(){
  var keys=[],n=0;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&/^pracQ_/.test(k))keys.push(k)}}catch(e){return 0}
  keys.forEach(function(key){var code=key.slice(6),old=jget(key,[]),me=jget("pracMe_"+code,null),cc=jget("pracCls_"+code,null);
    if(!Array.isArray(old)||!old.length){lsDel(key);return}
    if(!CODE_RE.test(code)||!me||!me.k)return;
    var a=qRead();old.forEach(function(x){if(!Array.isArray(x)||!isFinite(x[0])||!isFinite(x[1]))return;
      a.push({id:newId(),c:code,k:String(me.k).slice(0,64),n:String(me.n||"").slice(0,100),g:cc&&+cc.g||0,l:+x[0],v:+x[1],ts:+x[2]||Date.now()});n++});
    qWrite(a);lsDel(key)});
  return n}
/* ---------- 📟 ស្ថានភាពភ្ជាប់ + ការផ្ញើ (បង្ហាញជានិច្ចលើអេក្រង់) ---------- */
function statusOf(s){
  var cn=s.cls&&s.cls.cls?String(s.cls.cls):"";
  if(!s.code)return{cls:"off",a:"⚪ មិនទាន់ភ្ជាប់ថ្នាក់",b:s.why||"ពានរង្វាន់រក្សាតែក្នុងឧបករណ៍នេះ · មិនផ្ញើទៅគ្រូ"};
  if(!s.me)return{cls:"wait",a:"🟡 ថ្នាក់ "+cn,b:"មិនទាន់ជ្រើសឈ្មោះ"};
  var a="🟢 បានភ្ជាប់ជាមួយ៖ "+s.me.n+(cn?" · ថ្នាក់ "+cn:"");
  if(s.pending>0)return{cls:"wait",a:a,b:"⏳ កំពុងរង់ចាំបញ្ជូន ("+kn(s.pending)+")"+(s.off?" · គ្មានអ៊ីនធឺណិត":s.why?" · "+s.why:"")};
  return{cls:"ok",a:a,b:s.off?"📴 គ្មានអ៊ីនធឺណិត · ពានរង្វាន់ថ្មីនឹងរង់ចាំបញ្ជូន":"✅ បានបញ្ជូនរួច"}}
function pendingOf(code,k){var n=0;qRead().forEach(function(e){if(e.c===code&&e.k===k)n++});return n}
var FL={busy:false,again:false};
function calcSync(){if(window.CALC&&CALC.sync)CALC.sync(CALC.allowed(CL.cls))}   /* 🧮 គ្រូបិទ (calc:false) → លាក់ប៊ូតុង + ថត */
function clStatus(){
  calcSync();
  var el=$("clst");if(!el)return;
  var s=statusOf({code:CL.code,cls:CL.cls,me:CL.me,pending:CL.me&&CL.code?pendingOf(CL.code,CL.me.k):0,off:CL.off,why:CL.why});
  el.className="clst "+s.cls;
  el.innerHTML="<b>"+esc(s.a)+"</b> <span>"+esc(s.b)+"</span>"+(CL.code?" <button type=button data-leave=1>"+T("🚪 ចាកចេញពីថ្នាក់","🚪 Leave class")+"</button>":" <button type=button data-join=1>"+T("🔗 ភ្ជាប់ថ្នាក់","🔗 Join class")+"</button>");
}
function clBar(){
  var app=$("app");if(!app||$("clst")||!app.parentNode)return;
  var st=document.createElement("style");st.textContent=".clst{position:sticky;top:0;z-index:30;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;justify-content:center;padding:6px 10px;font-size:.82rem;line-height:1.5;border-bottom:2px solid #cbd5e1;background:#f1f5f9;color:#0f172a}.clst.ok{background:#dcfce7;border-color:#86efac}.clst.wait{background:#fef3c7;border-color:#fcd34d}.clst button{font:inherit;font-size:.78rem;border:1px solid #94a3b8;background:#fff;border-radius:999px;padding:1px 10px;cursor:pointer}";
  document.head.appendChild(st);
  var el=document.createElement("div");el.id="clst";el.setAttribute("role","status");el.className="clst off";app.parentNode.insertBefore(el,app);
  el.addEventListener("click",function(e){if(e.target.closest("[data-leave]"))clLeave();else if(e.target.closest("[data-join]"))clJoin()});clStatus();
}
/* 🔗 អេបដែលបានដំឡើងគ្មានរបារអាសយដ្ឋាន → សិស្សបិទភ្ជាប់តំណ (ឬកូដ) ថ្នាក់នៅទីនេះ ម្ដងគត់ */
function joinCode(s){s=String(s||"").trim();var m=/[#&?]c=([A-Za-z0-9_-]{4,40})/.exec(s);return m?m[1]:CODE_RE.test(s)?s:""}
function clJoin(){
  var v=prompt(T("បិទភ្ជាប់ (Paste) តំណថ្នាក់ដែលគ្រូផ្ញើឱ្យ៖","Paste the class link from your teacher:"));
  if(v==null)return;var code=joinCode(v);
  if(!code){alert(T("តំណមិនត្រឹមត្រូវ · សូមចម្លងតំណថ្នាក់ទាំងមូលពីគ្រូ","That is not a class link"));return}
  soloSet(false);location.hash="c="+code;if(CL.code!==code)clInit(code,false);
}
function clLeave(){
  if(!confirm(T("ចាកចេញពីថ្នាក់នេះ? ពានរង្វាន់ដែលមិនទាន់ផ្ញើ នៅតែរង់ចាំក្នុងឧបករណ៍ ហើយនឹងផ្ញើនៅពេលភ្ជាប់ម្ដងទៀត។","Leave this class? Unsent trophies stay queued on this device and are sent when you join again.")))return;
  lsDel(LAST);clearTimeout(CL.rt);CL.code="";CL.cls=null;CL.me=null;CL.off=false;CL.why="";soloSet(true);location.hash="";clStatus();route2();
}
/* ---------- 🔥 Firebase (ផ្ទុកតាមតម្រូវការ · តែម្ដង) ---------- */
function clEnsure(){
  if(CL.db)return Promise.resolve();
  if(CL.ens)return CL.ens;
  var B="https://www.gstatic.com/firebasejs/10.8.0/";
  CL.ens=to(Promise.all([import(B+"firebase-app.js"),import(B+"firebase-firestore.js"),Promise.race([import(B+"firebase-app-check.js"),new Promise(function(r){setTimeout(function(){r(null)},4000)})]).catch(function(){return null})]),15000).then(function(m){var app=m[0].initializeApp(FBC,"prac");var AC=m[2];if(AC){try{AC.initializeAppCheck(app,{provider:new AC.ReCaptchaEnterpriseProvider("6LcBTk0uAAAAACjKqpX59ci6Mx3jfW3BsTzub8n-"),isTokenAutoRefreshEnabled:true})}catch(e){try{console.warn("App Check:",e&&e.message)}catch(e2){}}}CL.F=m[1];CL.db=m[1].getFirestore(app)},function(e){CL.ens=null;throw e});
  return CL.ens;
}
function clAdopt(code,c){
  CL.cls=c;CL.off=false;CL.why="";if(GR[+c.g])S.g=+c.g;
  lsSet("pracCls_"+code,JSON.stringify({cls:String(c.cls||""),g:+c.g||0,guest:c.guest===true,calc:c.calc!==false}));
  lsSet(LAST,JSON.stringify({code:code,g:+c.g||0,cls:String(c.cls||""),t:Date.now()}));
  CL.me=null;var me=jget("pracMe_"+code,null);
  if(me&&me.k&&((c.names||[]).some(function(x){return x.k===me.k})||(c.guest===true&&me.gu&&/^g_[0-9a-f]{12}$/.test(me.k))))CL.me=me;
}
/* បរាជ័យភ្ជាប់ → true = បន្តហាត់ (គ្មានអ៊ីនធឺណិតតែស្គាល់ថ្នាក់+ឈ្មោះ · ឬចូលស្វ័យប្រវត្តិមិនបាន → ហាត់ម្នាក់ឯង) · false = បង្ហាញទំព័រកំហុស */
function clFail(code,auto,e){
  console.error(e);var net=e!=="nf"&&e!=="closed";
  if(net){var cc=jget("pracCls_"+code,null),me=jget("pracMe_"+code,null);
    if(cc&&cc.cls&&me&&me.k){CL.cls={cls:cc.cls,g:+cc.g||0,guest:cc.guest===true,calc:cc.calc!==false,names:[],open:true};CL.me=me;CL.off=true;if(GR[+cc.g])S.g=+cc.g;clRetry();return true}}
  if(e==="nf")lsDel(LAST);
  var why=e==="closed"?"តំណថ្នាក់បានបិទ · ពានរង្វាន់នៅរក្សាក្នុងឧបករណ៍":e==="nf"?"រកមិនឃើញតំណថ្នាក់":"មិនអាចភ្ជាប់ថ្នាក់បាន";
  if(auto){CL.code="";CL.cls=null;CL.me=null;CL.why=why;return true}
  CL.code="";CL.why=why;return false;
}
function clInit(code,auto){
  CL.code=code;CL.off=false;CL.why="";CL.cls=null;CL.me=null;clearTimeout(CL.rt);clStatus();
  $("app").innerHTML="<p style='text-align:center;margin-top:40px'>កំពុងភ្ជាប់ថ្នាក់…</p>";
  return clEnsure().then(function(){return to(CL.F.getDoc(CL.F.doc(CL.db,"pcls",code)),12000)}).then(function(d){
    if(!d.exists())throw"nf";var c=d.data();if(!c.open)throw"closed";return c;
  }).then(function(c){clAdopt(code,c);return true},function(e){return clFail(code,auto,e)}).then(function(ok){
    clStatus();
    if(ok===false){
      var e=CL.why;$("app").innerHTML="<div class=hero><h1>⚠️ "+esc(e)+"</h1><p>"+(/បិទ|រកមិនឃើញ/.test(e)?"សូមសួរគ្រូរបស់អ្នក។":"សូមពិនិត្យអ៊ីនធឺណិត ហើយបើកម្ដងទៀត។")+" អ្នកនៅតែអាចហាត់បាន (ពានរង្វាន់មិនផ្ញើទៅគ្រូទេ)។</p><div class=gtabs><button type=button data-a=solo>ហាត់ដោយមិនភ្ជាប់ថ្នាក់ ›</button></div></div>";return}
    if(CL.code&&!CL.me&&!/[#&]px=1/.test(location.hash))return pickMe();
    clFlush();route2();setTimeout(clOffer,400);
  });
}
/* គ្មានអ៊ីនធឺណិតពេលបើក → ហាត់បន្តតាមថ្នាក់ដែលចងចាំ · ព្យាយាមភ្ជាប់វិញរៀងរាល់ ៣០ វិនាទី និងពេលអ៊ីនធឺណិតត្រឡប់មកវិញ */
function clRetry(){clearTimeout(CL.rt);CL.rt=setTimeout(clReconnect,30000)}
function clReconnect(){
  if(!CL.off||!CL.code)return;var code=CL.code;
  clEnsure().then(function(){return to(CL.F.getDoc(CL.F.doc(CL.db,"pcls",code)),12000)}).then(function(d){
    if(!d.exists())throw"nf";var c=d.data();if(!c.open)throw"closed";
    var me=CL.me;clAdopt(code,c);if(me&&!CL.me&&c.guest!==true){CL.me=me}   /* ឈ្មោះចាស់នៅដដែលទោះបញ្ជីប្ដូរ */
    clStatus();clFlush();
  }).catch(function(e){if(e==="nf"||e==="closed"){CL.off=false;CL.why=e==="closed"?"តំណថ្នាក់បានបិទ":"រកមិនឃើញតំណថ្នាក់";clStatus()}else clRetry()});
}
function pickMe(){
  var c=CL.cls;
  $("app").innerHTML="<div class=hero><h1>👋 ថ្នាក់ "+esc(c.cls)+"</h1><p>ជ្រើសឈ្មោះរបស់អ្នក (ម្ដងគត់) · ពានរង្វាន់ដែលអ្នកទទួលបាន នឹងផ្ញើទៅគ្រូ</p></div>"+
    "<input id=meQ class=meq placeholder='🔍 ស្វែងរកឈ្មោះ…' autocomplete=off><div class=mel>"+c.names.map(function(x){return"<button type=button data-me='"+esc(x.k)+"'>"+esc(x.n)+"</button>"}).join("")+"</div>"+(c.guest===true?"<div class=card style='margin:12px 0;padding:12px;border:2px solid #86efac'><b>🟢 🌐 សិស្សក្រៅប្រព័ន្ធ (Guest)</b><input id=gnm maxlength=50 placeholder='👤 ឈ្មោះពេញ (ចាំបាច់)' autocomplete=off style='width:100%;margin-top:6px'><input id=grf maxlength=20 placeholder='🏫 សាលា / លេខសម្គាល់ / ទូរស័ព្ទ (ជាជម្រើស)' autocomplete=off style='width:100%;margin-top:6px'><button type=button data-a=pgst style='margin-top:8px;background:#166534;color:#fff;width:100%'>✅ ចាប់ផ្តើមហាត់ជាភ្ញៀវ</button></div>":"")+(exOn()?"<p style='text-align:center'><button type=button data-a=pex style='background:#1e3a8a;color:#fff'>🏁 ប្រឡង ៦ កម្រិត (សិស្សក្រៅបញ្ជី ក៏បាន)</button></p>":"");
  $("meQ").oninput=function(){var q=this.value.trim().toLowerCase();[].forEach.call($("app").querySelectorAll("[data-me]"),function(b){b.hidden=q&&b.textContent.toLowerCase().indexOf(q)<0})};
}
function attrSet(g,l,v,code,k){var a=jget("pracAttr",{});a[g+"|"+l+"|"+v]=code+"|"+k;lsSet("pracAttr",JSON.stringify(a))}
function clSend(l,v){qAdd(qEntry(l,v));attrSet(S.g,l,v,CL.code,CL.me.k);clStatus();clFlush()}
/* ផ្ញើពានរង្វាន់ដែលនៅសល់ (ទាំងអស់ក្នុងឧបករណ៍ · ចងតាមកូដ+សិស្សរៀងៗខ្លួន) · ១ ការសរសេរក្នុងមួយក្រុម · លុបតាម id ដែលបានបញ្ជាក់ប៉ុណ្ណោះ
   ហៅជាន់គ្នា → រង់ចាំរហូតដល់ការផ្ញើបច្ចុប្បន្នចប់ រួចផ្ញើម្ដងទៀត (មិនលុបធាតុដែលមិនទាន់បញ្ជាក់) */
function clSendGroup(g){
  var c=jget("pracCls_"+g.c,null),gr=+g.g||(c&&+c.g)||(CL.code===g.c&&CL.cls?+CL.cls.g:0);if(!gr)return Promise.resolve();
  var b=qBuildT(g.items),ids=g.items.map(function(e){return e.id}),F=CL.F;
  function send(withRc){var d={c:g.c,k:g.k,n:g.n||"",g:gr,t:b.t,u:F.serverTimestamp()};if(withRc&&b.rc)d.rc=b.rc;return to(F.setDoc(F.doc(CL.db,"prt",g.c+"_"+g.k),d,{merge:true}),15000)}
  return send(true).catch(function(e){if(b.rc&&e&&e.code==="permission-denied")return send(false);throw e}).then(function(){qRemove(ids);if(g.c===CL.code)CL.why=""},function(e){
    console.warn("prt:",e);if(g.c===CL.code)CL.why=e&&e.code==="permission-denied"?"គ្រូបានបិទតំណ ឬគ្មានសិទ្ធិ":"";});
}
function clFlush(){
  if(FL.busy){FL.again=true;return Promise.resolve()}
  if(!qRead().length){clStatus();return Promise.resolve()}
  FL.busy=true;clStatus();
  return clEnsure().then(function(){return Promise.all(qGroups(qRead()).map(clSendGroup))}).catch(function(e){console.warn("prt:",e)}).then(function(){
    FL.busy=false;clStatus();if(FL.again){FL.again=false;return clFlush()}});
}
window.addEventListener("online",function(){if(CL.off)clReconnect();else clFlush()});
document.addEventListener("visibilitychange",function(){if(!document.hidden&&qRead().length)clFlush()});
/* ---------- 🏆 ពានរង្វាន់ចាស់ក្នុងឧបករណ៍ (prac{ថ្នាក់}) មុនភ្ជាប់ថ្នាក់ → សុំបញ្ជាក់ឈ្មោះ មុនបញ្ជូន · ស្លាក rc (ស្ដារឡើងវិញ) ---------- */
function recList(g){
  var p=jget("prac"+g,{}),at=jget("pracAttr",{}),out=[];
  Object.keys(p).forEach(function(l){var q=p[l];if(!q||typeof q!=="object")return;Object.keys(q).forEach(function(v){
    if(q[v]&&GR[g]&&GR[g].G[l]&&GR[g].G[l][v]&&!at[g+"|"+l+"|"+v])out.push([+l,+v])})});
  return out}
function recSig(L){return L.map(function(x){return x[0]+"-"+x[1]}).sort().join(",")}
function clOffer(){
  if(!CL.code||!CL.me||!CL.cls||CL.off)return;
  var g=+CL.cls.g;if(!GR[g])return;
  var L=recList(g);if(!L.length)return;
  var rk="pracRec_"+CL.code+"_"+CL.me.k,sig=recSig(L),ss=null;try{ss=sessionStorage.getItem(rk)}catch(e){}
  if(ss===sig)return;   /* បានបដិសេធឈុតនេះរួចហើយក្នុងវគ្គនេះ · វគ្គថ្មី → សួរម្ដងទៀត (ចុចខុសមិនបាត់ជារៀងរហូត) */
  var ok=confirm("🏆 ឧបករណ៍នេះមានពានរង្វាន់ "+kn(L.length)+" ដែលទទួលបានមុនពេលភ្ជាប់ថ្នាក់។\n\nតើពានរង្វាន់ទាំងនេះជារបស់ «"+CL.me.n+"» មែនទេ?\n\n• យល់ព្រម → បញ្ជូនទៅគ្រូ (ដាក់ស្លាក «ស្ដារឡើងវិញ»)\n• បោះបង់ → មិនបញ្ជូន (ជារបស់អ្នកផ្សេង)");
  if(!ok){try{sessionStorage.setItem(rk,sig)}catch(e){}return}
  L.forEach(function(x){qAdd(qEntry(x[0],x[1],true));attrSet(g,x[0],x[1],CL.code,CL.me.k)});
  try{sessionStorage.removeItem(rk)}catch(e){}clStatus();clFlush();
}
/* 🏁 ប្រឡង ៦ កម្រិត (ថ្នាក់ទី ៩ · តាមតំណ #c= · គ្រូបើកក្នុង pcls.ex) · pexam.js ផ្ទុកតាមតម្រូវការ */
function exLs(){var e=CL.cls&&CL.cls.ex,a=e&&Array.isArray(e.ls)&&e.ls.length?e.ls:(e&&+e.l>0?[e.l]:[]);return a.map(Number).filter(function(x){return x>0&&x%1===0}).slice(0,30)}
function exOn(){var e=CL.cls&&CL.cls.ex;return !!(e&&e.on===true&&+e.g>=7&&+e.g<=12&&+e.g%1===0&&exLs().length&&!(typeof e.t==="number"&&Date.now()>=e.t))}
function exBtn(l){return S.g===+(CL.cls&&CL.cls.ex&&CL.cls.ex.g)&&exOn()&&exLs().indexOf(l)>=0?"<button type=button data-a=pex style='background:#1e3a8a;color:#fff;font-weight:700'>🏁 ប្រឡង ៦ កម្រិត</button>":""}
function pexLoad(){return window.PEXAM?Promise.resolve():new Promise(function(ok,no){var s=document.createElement("script");s.src="pexam.js?v=14";s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function pexGo(auto){
  var e=CL.cls&&CL.cls.ex;if(!e||!CL.code)return home();
  var eg=+e.g>=7&&+e.g<=12?+e.g:9;S.g=eg;location.hash=HS("g="+eg+"&l="+(exLs()[0]||+e.l||0)+"&px=1");
  $("app").innerHTML="<p style='text-align:center;margin-top:40px'>កំពុងផ្ទុកប្រឡង…</p>";
  pexLoad().then(function(){PEXAM.enter({cls:CL.cls,code:CL.code,me:CL.me,auto:!!auto,onExit:function(){home()},send:function(d){return CL.F.setDoc(CL.F.doc(CL.db,"pcert",d.id),Object.assign({u:CL.F.serverTimestamp()},d.data))}})},function(){alert("មិនអាចផ្ទុកប្រឡងបានទេ · សូមពិនិត្យអ៊ីនធឺណិត");home()});
}
function cupHtml(l){var p=prog()[l]||{};return lvls(l).map(function(v){return"<i class='cup"+(p[v]?" on":"")+" l"+v+"' title='"+lv(v)[0]+"'>🏆</i>"}).join("")}

/* =================== បង្ហាញ =================== */
var S={g:12,l:0,v:1,qs:[],done:false,pt:null,ptOn:false};
/* 🎯 ហាត់តែចំណុចរងមួយ (#…&p=N · តារាងក្នុង ptmap.js) · S.pt={g,l,p} · S.ptOn = កម្រិតនេះមានទម្រង់របស់ចំណុចនោះ
   ❗ ឈុតតែមួយចំណុច មិនផ្ដល់ពានរង្វាន់មេរៀនទេ (ពានរង្វាន់ចូលពិន្ទុប្រចាំខែ) */
var PTHAS={};
function ptSet(l){return S.pt&&S.pt.g===S.g&&S.pt.l===l&&window.PTMAP?PTMAP.set(S.g,l,S.pt.p):null}
function ptGen(f,set){for(var i=0;i<120;i++){var q=f();if(q&&q.kd&&set[q.kd])return q}return null}
function ptHas(l,v,set){var k=S.g+"|"+l+"|"+v+"|"+S.pt.p;if(PTHAS[k]==null){var f=GR[S.g].G[l]&&GR[S.g].G[l][v];PTHAS[k]=!!(f&&ptGen(f,set))}return PTHAS[k]}
/* កម្រិតដែលចង់បានគ្មានទម្រង់ → យកកម្រិតជិតបំផុតតាមលំដាប់ LVO */
function ptLevel(l,v){
  var set=ptSet(l);if(!set||ptHas(l,v,set))return v;
  var at=LVO.indexOf(v),L=LVO.filter(function(k){return k!==4&&ptHas(l,k,set)});
  L.sort(function(a,b){return Math.abs(LVO.indexOf(a)-at)-Math.abs(LVO.indexOf(b)-at)});
  return L.length?L[0]:v;
}
function ptBar(l){
  if(!ptSet(l))return"";
  var o=PTMAP.get(S.g,l,S.pt.p);
  return"<div class=ptbar style='border:2px solid #6366f1;border-radius:12px;padding:8px 12px;margin:8px 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between'><span>"+
    (S.ptOn?"🎯 កំពុងហាត់តែចំណុច៖ <b>"+kn(S.pt.p)+". "+esc(o.n)+"</b>"+(S.done?"<br>✅ ត្រូវទាំងអស់! ចង់បានពានរង្វាន់ 🏆 សូមហាត់ទាំងមេរៀន":""):
      "⚠️ កម្រិតនេះគ្មានលំហាត់សម្រាប់ចំណុច «"+esc(o.n)+"» ទេ · កំពុងបង្ហាញ<b>ទាំងមេរៀន</b>")+
    "</span><button type=button data-a=ptall>📘 ហាត់ទាំងមេរៀន</button></div>";
}
function grades(){return Object.keys(GR).map(Number).sort(function(a,b){return a-b})}
function math(el){if(window.renderMathInElement)try{renderMathInElement(el,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false})}catch(e){}}
function home(){
  S.l=0;S.pt=null;S.ptOn=false;location.hash=HS("g="+S.g);document.documentElement.lang=T("km","en");
  var tot=0,got=0,p=prog();
  var h="<div class=hero><h1>"+T("🧮 ហ្វឹកហាត់បន្ថែម គណិតវិទ្យា ថ្នាក់ទី"+kn(S.g),"🧮 Mathematics Practice · "+esc(GR[S.g].title||""))+"</h1><p>"+T("ជ្រើសមេរៀន · ជ្រើសកម្រិត · ដោះស្រាយ · ចុច «ពិនិត្យ» · ឆ្លើយត្រូវទាំងអស់ ទទួលបានពានរង្វាន់ 🏆","Choose a topic · choose a level · solve · press «Check» · get everything right to win a trophy 🏆")+"</p>"+
    (CL.me?"<div class=gtabs><span class=me>👤 "+esc(CL.me.n)+" · "+T("ថ្នាក់ ","Class ")+esc(CL.cls.cls)+"</span><button type=button data-a=chme>"+T("ប្ដូរឈ្មោះ","Change name")+"</button></div>":
    "<div class=cur><button type=button data-cur=km"+(EN()?"":" class=on")+">🇰🇭 កម្មវិធីសិក្សាខ្មែរ</button><button type=button data-cur=en"+(EN()?" class=on":"")+">🇬🇧 Cambridge (English)</button></div>"+
    "<div class=gtabs>"+grades().filter(function(g){return!!GR[g].en===EN()}).map(function(g){return"<button type=button data-g="+g+(g===S.g?" class=on":"")+">"+gname(g)+"</button>"}).join("")+"</div>")+"</div>";
  GR[S.g].les.forEach(function(ch){
    h+="<section class=ch><h2>"+esc(ch[0])+"</h2><div class=cards>"+ch[1].map(function(l){var L=lvls(l[0]),q=p[l[0]]||{};tot+=L.length;L.forEach(function(v){if(q[v])got++});
      return"<button type=button class=card data-l="+l[0]+"><b>"+esc(l[1])+"</b><span class=cups>"+cupHtml(l[0])+"</span></button>"}).join("")+"</div></section>";
  });
  h+="<p class=tot>🏆 "+T("ពានរង្វាន់សរុប៖","Trophies:")+" <b>"+N(got)+"</b> / "+N(tot)+(got?" · <button type=button class=link data-a=reset>"+T("លុបវឌ្ឍនភាព","Reset progress")+"</button>":"")+"</p>";
  $("app").innerHTML=h;
}
function lname(l){var n="";GR[S.g].les.forEach(function(c){c[1].forEach(function(x){if(x[0]===l)n=x[1]})});return n}
function open(l,v){
  S.l=l;S.v=v||1;S.done=false;S.qs=[];
  var seen={};
  var kind={};   /* ទម្រង់ដូចគ្នា៖ ព្យាយាមកុំឱ្យជាន់ (១) · បើទម្រង់មិនគ្រប់ អនុញ្ញាត ២ */
  if(!GR[S.g].G[l][S.v])S.v=1;var nq=S.v===4||(GR[S.g].en&&l>30)?NQ4:NQ;   /* exam-style (មេរៀន ៣១+) = ៤ សំណួរ */
  if(S.pt&&(S.pt.g!==S.g||S.pt.l!==l))S.pt=null;
  var PS=ptSet(l);S.ptOn=!!(PS&&ptHas(l,S.v,PS));
  for(var i=0,tries=0;i<nq&&tries<80;tries++){var q=S.ptOn?ptGen(GR[S.g].G[l][S.v],PS):GR[S.g].G[l][S.v]();if(!q)continue;var k=q.q,t=q.kd?"kd:"+q.kd:k.replace(/\$[^$]*\$/g,"").slice(0,24)+(q.q.match(/\\(ln|sin|cos|sqrt|log)|e\^/)||[""])[0];
    if(seen[k]||(kind[t]>=(tries<40?1:2)&&tries<60))continue;seen[k]=1;kind[t]=(kind[t]||0)+1;q.tries=0;S.qs.push(q);i++}
  location.hash=HS("g="+S.g+"&l="+l+"&v="+S.v+(S.pt?"&p="+S.pt.p:""));
  draw();window.scrollTo(0,0);
}
/* ⏱ ដំណោះស្រាយបើកតែក្រោយ៖ (១) ព្យាយាមឆ្លើយយ៉ាងតិច ១ ដង និង (២) គិតលើលំហាត់នោះគ្រប់រយៈពេលតាមកម្រិត
   គិតម៉ោងពីពេលសិស្សចាប់ផ្ដើមវាយចម្លើយលំហាត់នោះ (q.t0) · ឆ្លើយត្រូវ → មើលបានភ្លាម */
var SOLT={1:120,5:180,2:240,6:300,3:360,4:360};
function solT(){var t=SOLT[S.v]||180;return S.g<=9?Math.round(t*.75):t}
function solLeft(q){return q.t0?Math.max(0,Math.ceil(solT()-(Date.now()-q.t0)/1000)):solT()}
function mmss(s){return N(Math.floor(s/60)+":"+("0"+s%60).slice(-2))}
function solBtn(q,i){
  if(q.show||q.st==="ok"||(q.tries>=1&&solLeft(q)<=0))return"<button type=button class=sol-b data-sol="+i+">💡 "+(q.show?T("លាក់ដំណោះស្រាយ","Hide solution"):T("មើលដំណោះស្រាយ","Show solution"))+"</button>";
  if(q.tries>=1)return"<button type=button class='sol-b lk' disabled data-lk="+i+">🔒 "+T("ដំណោះស្រាយបើកក្នុង","Solution unlocks in")+" <b>"+mmss(solLeft(q))+"</b> · "+T("សាកគិតម្ដងទៀត","try again")+" 💪</button>";
  return"";
}
function draw(){
  var l=S.l,v=S.v;
  var h=document.documentElement.lang=T("km","en");
  var h="<div class=bar><button type=button data-a=home>‹ "+T("មេរៀនទាំងអស់","All topics")+"</button><h1>"+esc(lname(l))+"</h1><span class=cups>"+cupHtml(l)+"</span><button type=button data-a=qr title='"+T("តំណ/QR សម្រាប់ចែករំលែក","Link / QR code")+"'>📱</button>"+exBtn(l)+"</div>"+
    "<div class=lv style='--n:"+lvls(l).length+"'>"+lvls(l).map(function(k){return"<button type=button class='l"+k+(k===v?" on":"")+"' data-v="+k+">"+lv(k)[0]+"<small>"+lv(k)[1]+"</small></button>"}).join("")+"</div>"+ptBar(l)+(window.HUB?HUB.html(S.g,l,v,lname(l),EN()):"")+"<ol class=qs>";
  S.qs.forEach(function(q,i){
    h+="<li class='q"+(q.st?" "+q.st:"")+"' id=q"+i+"><div class=qt>"+mathSafe(q.q)+"</div>"+(q.fig&&window.FIG?FIG.svg(q.fig):"")+"<div class=ans>"+
      q.a.map(function(a,j){return"<label class=in>"+(a.l?"<span class=lb>"+esc(a.l)+"</span>":"")+"<input data-q="+i+" data-p="+j+" autocomplete=off autocapitalize=off spellcheck=false inputmode=text value='"+esc(a.u||"")+"'"+(q.st==="ok"?" readonly":"")+"><span class=mk>"+(a.r==null?"":a.r?"✅":"❌")+"</span><span class=pv id=pv"+i+"_"+j+"></span></label>"}).join("")+
      "</div>"+solBtn(q,i)+
      (q.show?"<div class=sol><b>"+T("ចម្លើយ៖","Answer:")+"</b> "+q.a.map(function(a){return(a.l?esc(a.l)+" ":"")+"$"+a.t+"$"}).join(" · ")+(q.s?"<br>"+mathSafe(q.s):"")+"</div>":"")+"</li>";
  });
  var ok=S.qs.filter(function(q){return q.st==="ok"}).length;
  h+="</ol><div class=foot><button type=button class=check data-a=check>✔ "+T("ពិនិត្យចម្លើយ","Check answers")+"</button><span class=score>"+N(ok)+" / "+N(S.qs.length)+T(" ត្រូវ"," correct")+"</span><button type=button data-a=new>🔄 "+T("លំហាត់ថ្មី","New questions")+"</button></div>";
  $("app").innerHTML=h;math($("app"));
  [].forEach.call($("app").querySelectorAll("input[data-q]"),function(inp){preview(inp)});
  if(window.HUB)try{HUB.after(S.g,l,v,lname(l),EN(),math)}catch(e){}   /* 📚 ផ្ទាំងសិក្សា៖ ទាញកំណែគ្រូនៅពីក្រោយ (មិនប៉ះលំហាត់) */
}
function preview(inp){
  var pv=$("pv"+inp.dataset.q+"_"+inp.dataset.p);if(!pv)return;
  var v=inp.value.trim();if(!v){pv.innerHTML="";return}
  try{var t=parse(v);if(window.katex)katex.render(tex(t),pv,{throwOnError:false});else pv.textContent=v;pv.classList.remove("err")}
  catch(e){pv.textContent="⚠️ "+(EN()?"invalid":typeof e==="string"?e:"");pv.classList.add("err")}
}
function doCheck(){
  var all=true,any=false;
  S.qs.forEach(function(q){
    if(q.st==="ok")return;
    var ok=true,blank=true;
    q.a.forEach(function(a){if(a.u&&a.u.trim())blank=false});
    if(blank){q.st="";ok=false;all=false;return}
    any=true;if(!q.t0)q.t0=Date.now();
    q.a.forEach(function(a){var r=a.u&&a.u.trim()?check(a.u,a.v,a.k):{ok:false};a.r=r.ok;if(!r.ok)ok=false});
    q.st=ok?"ok":"bad";if(!ok){q.tries++;all=false}
  });
  if(!any&&!S.qs.every(function(q){return q.st==="ok"})){alert(T("សូមសរសេរចម្លើយយ៉ាងតិចមួយ","Please write at least one answer"));return}
  draw();
  var n=S.qs.filter(function(q){return q.st==="ok"}).length;
  if(n===S.qs.length&&!S.done){S.done=true;if(S.ptOn)draw();else{setProg(S.l,S.v);trophy()}}
}
function trophy(){
  var d=document.createElement("div");d.className="tro";d.innerHTML="<div class=tro-in><div class=big>🏆</div><h2>"+T("អស្ចារ្យណាស់!","Excellent!")+"</h2><p>"+T("អ្នកឆ្លើយត្រូវទាំងអស់ ","You answered everything correctly · ")+esc(lv(S.v)[0])+"<br>"+esc(lname(S.l))+"</p>"+(nextLv(S.l,S.v)?"<button type=button data-next>"+T("បន្តទៅ ","Go on to ")+lv(nextLv(S.l,S.v))[0]+" ›</button>":"<button type=button data-home>"+T("ជ្រើសមេរៀនផ្សេង","Choose another topic")+"</button>")+"</div>";
  document.body.appendChild(d);
  d.onclick=function(e){if(e.target.closest("[data-next]"))open(S.l,nextLv(S.l,S.v));else if(e.target.closest("[data-home]"))home();d.remove();if(!e.target.closest("button"))draw()};
  draw();
}
function qr(){
  var u=location.origin+location.pathname+"#"+HS("g="+S.g+"&l="+S.l+"&v="+S.v+(S.pt?"&p="+S.pt.p:"")),d=document.createElement("div");d.className="tro";
  d.innerHTML="<div class=tro-in><h2>📱 "+T("ចែករំលែកលំហាត់នេះ","Share this exercise")+"</h2><div id=qrb class=qrb></div><input value='"+esc(u)+"' readonly onclick='this.select()'><button type=button data-x>"+T("បិទ","Close")+"</button></div>";
  document.body.appendChild(d);d.onclick=function(e){if(e.target===d||e.target.closest("[data-x]"))d.remove()};
  var go=function(){try{new QRCode($("qrb"),{text:u,width:220,height:220})}catch(e){}};
  if(window.QRCode)go();else{var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";s.onload=go;document.head.appendChild(s)}
}
/* ---------- ក្ដារចុចនិមិត្តសញ្ញាគណិត ---------- */
var KEYS=[["√","√("],["∛","∛("],["π","π"],["i","i"],["x","x"],["^","^"],["²","^2"],["⁄","/"],["(","("],[")",")"],["e","e"],["ln","ln("],["∞","∞"],["sin","sin("],["cos","cos("],["−","-"],["⌫","BS"]];
var lastInp=null;
function kb(){
  var k=document.createElement("div");k.id="kb";k.className="kb";k.hidden=true;
  k.innerHTML=KEYS.map(function(x){return"<button type=button data-k='"+esc(x[1])+"'>"+x[0]+"</button>"}).join("");
  document.body.appendChild(k);
  k.addEventListener("mousedown",function(e){e.preventDefault()});   /* កុំឱ្យបាត់ focus ពីប្រអប់ចម្លើយ */
  k.addEventListener("click",function(e){
    var b=e.target.closest("[data-k]");if(!b||!lastInp||lastInp.readOnly)return;var t=b.dataset.k,i=lastInp;
    var s=i.selectionStart==null?i.value.length:i.selectionStart,en=i.selectionEnd==null?s:i.selectionEnd;
    if(t==="BS"){if(s===en&&s>0)s--;i.value=i.value.slice(0,s)+i.value.slice(en);i.setSelectionRange(s,s)}
    else{i.value=i.value.slice(0,s)+t+i.value.slice(en);i.setSelectionRange(s+t.length,s+t.length)}
    i.dispatchEvent(new Event("input",{bubbles:true}));i.focus();
  });
}
/* ---------- ព្រឹត្តិការណ៍ ---------- */
function bind(){
  var app=$("app");
  app.addEventListener("click",function(e){
    var b=e.target.closest("button");if(!b)return;
    if(b.dataset.me!=null){var x=CL.cls.names.filter(function(n){return n.k===b.dataset.me})[0];if(!x)return;CL.me=x;lsSet("pracMe_"+CL.code,JSON.stringify(x));clStatus();clFlush();home();setTimeout(clOffer,300);return}
    if(b.dataset.g){S.g=+b.dataset.g;try{localStorage.setItem("pracG",S.g);localStorage.setItem("pracG_"+(EN()?"en":"km"),S.g)}catch(x){}return home()}
    if(b.dataset.cur){var cu=b.dataset.cur,lg=0;try{lg=+localStorage.getItem("pracG_"+cu)||0}catch(x){}var gs=grades().filter(function(g){return!!GR[g].en===(cu==="en")});
      S.g=gs.indexOf(lg)>=0?lg:cu==="en"?(gs.indexOf(110)>=0?110:gs[0]):(gs.indexOf(12)>=0?12:gs[gs.length-1]);try{localStorage.setItem("pracG",S.g)}catch(x){}return home()}
    if(b.dataset.l)return open(+b.dataset.l,1);
    if(b.dataset.v)return open(S.l,+b.dataset.v);
    if(b.dataset.sol!=null){var q=S.qs[+b.dataset.sol];q.show=!q.show;return draw()}
    var a=b.dataset.a;
    if(a==="pgst"&&CL.cls&&CL.cls.guest===true){   /* 🌐 Guest៖ k = g_ + ១២ តួនៃ rmp_dev_id */
      var gn=(($("gnm")||{}).value||"").replace(/\s+/g," ").trim().slice(0,50),gr=(($("grf")||{}).value||"").replace(/\s+/g," ").trim().slice(0,20);
      if(!gn){alert("សូមវាយឈ្មោះពេញរបស់អ្នក");return}
      var dv="";try{dv=localStorage.getItem("rmp_dev_id")||"";if(dv.length<16){var ar=new Uint8Array(16);crypto.getRandomValues(ar);dv=Array.from(ar,function(x){return x.toString(16).padStart(2,"0")}).join("");localStorage.setItem("rmp_dev_id",dv)}}catch(x){}
      if(dv.length<16){alert("កម្មវិធីរុករកមិនអនុញ្ញាតឱ្យរក្សាទុកទិន្នន័យ");return}
      var gm={k:"g_"+dv.slice(0,12),n:gn+(gr?" ("+gr+")":"")+" [ភ្ញៀវ]",gu:1};CL.me=gm;lsSet("pracMe_"+CL.code,JSON.stringify(gm));clStatus();clFlush();home();setTimeout(clOffer,300);return}
    if(a==="chme"){if(CL.off||!CL.cls||!(CL.cls.names||[]).length){alert(T("ត្រូវការអ៊ីនធឺណិតដើម្បីប្ដូរឈ្មោះ","An internet connection is needed to change the name"));return}if(confirm(T("ប្ដូរឈ្មោះ? (សូមជ្រើសតែឈ្មោះរបស់ខ្លួនឯងប៉ុណ្ណោះ)","Change name? (choose only your own name)"))){CL.me=null;lsDel("pracMe_"+CL.code);clStatus();pickMe()}return}
    if(a==="solo"){soloSet(true);location.hash="";clStatus();return route()}
    if(a==="pex")return pexGo(false);
    if(a==="ptall"){S.pt=null;return open(S.l,S.v)}
    if(a==="home")home();else if(a==="check")doCheck();else if(a==="new")open(S.l,S.v);else if(a==="qr")qr();
    else if(a==="reset"){if(confirm(T("លុបពានរង្វាន់ថ្នាក់ទី"+kn(S.g)+" ទាំងអស់នៅលើឧបករណ៍នេះ?","Delete all trophies for "+gname(S.g)+" on this device?"))){try{localStorage.removeItem(PK())}catch(x){}home()}}
  });
  app.addEventListener("input",function(e){
    var t=e.target;if(t.dataset.q==null)return;var qq=S.qs[+t.dataset.q];if(!qq.t0)qq.t0=Date.now();var a=qq.a[+t.dataset.p];a.u=t.value;a.r=null;
    var mk=t.parentNode.querySelector(".mk");if(mk)mk.textContent="";preview(t);
  });
  setInterval(function(){[].forEach.call(document.querySelectorAll("[data-lk]"),function(b){var i=+b.dataset.lk,q=S.qs[i];if(!q)return;var l=solLeft(q);
    if(l<=0)b.outerHTML="<button type=button class=sol-b data-sol="+i+">💡 "+T("មើលដំណោះស្រាយ","Show solution")+"</button>";else{var x=b.querySelector("b");if(x)x.textContent=mmss(l)}})},1000);
  app.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.dataset.q!=null){e.preventDefault();doCheck()}});
  document.addEventListener("focusin",function(e){var t=e.target;if(t.dataset&&t.dataset.q!=null){lastInp=t;$("kb").hidden=false}});
  document.addEventListener("focusout",function(e){setTimeout(function(){var a=document.activeElement;if(!a||a.dataset.q==null)$("kb").hidden=true},150)});
}
function route(){
  var c=/c=([A-Za-z0-9_-]{4,40})/.exec(location.hash);
  if(c&&c[1]!==CL.code){soloSet(false);return clInit(c[1],false)}
  /* 🔗 គ្មាន #c= (ផ្ទាំងសិស្ស · QR · តំណបំប៉ន · App) → ចូលថ្នាក់ចុងក្រោយដែលចងចាំដោយស្វ័យប្រវត្តិ (លុះត្រាតែសិស្សបានជ្រើស «ហាត់ម្នាក់ឯង» / «ចាកចេញ») */
  if(!c&&!CL.code&&!soloGet()){var L=lastGet(),hg=/[#&]g=(\d+)/.exec(location.hash);
    if(L&&(!hg||+hg[1]===+L.g))return clInit(L.code,true)}
  route2();
}
function route2(){
  if(CL.cls&&/[#&]px=1/.test(location.hash))return pexGo(true);   /* Refresh កណ្តាលប្រឡង → បន្តដោយស្វ័យប្រវត្តិ */
  var g=/g=(\d+)/.exec(location.hash),m=/l=(\d+)(?:&v=(\d))?/.exec(location.hash),lg=0;try{lg=+localStorage.getItem("pracG")||0}catch(x){}
  S.g=CL.cls&&GR[+CL.cls.g]?+CL.cls.g:g&&GR[+g[1]]?+g[1]:GR[lg]?lg:12;
  var p=/[#&]p=(\d+)/.exec(location.hash);
  if(m&&GR[S.g].G[+m[1]]){
    var l=+m[1],v=+m[2]||1;
    S.pt=p&&window.PTMAP&&PTMAP.get(S.g,l,+p[1])?{g:S.g,l:l,p:+p[1]}:null;
    open(l,S.pt?ptLevel(l,v):v);
  }else home();
}
window.PRACT={parse:parse,check:check,tex:tex,G:G,S:S,GR:GR,
  /* 🏆 ជួរផ្ញើពានរង្វាន់ + ស្ថានភាព (tests/pracsync.js) */
  TQ:{CL:CL,qRead:qRead,qAdd:qAdd,qRemove:qRemove,qGroups:qGroups,qBuildT:qBuildT,qEntry:qEntry,qMigrate:qMigrate,statusOf:statusOf,flush:clFlush,send:clSend,recList:recList,offer:clOffer,adopt:clAdopt,fail:clFail,lastGet:lastGet,setProg:setProg,route:route,init:clInit,leave:clLeave},
  /* 🏁 ជំនួយសម្រាប់ម៉ូដប្រឡង (pexam.js) · មិនប្តូរអាកប្បកិរិយាហាត់ធម្មតា */
  X:{esc:esc,mathSafe:mathSafe,kn:kn,T:T,N:N,EN:EN,lv:lv,lvls:lvls,lname:lname,LVO:LVO,math:math,open:open,home:home,
    kbFocus:function(i){lastInp=i;var k=$("kb");if(k)k.hidden=false},
    pv:function(v,el){v=String(v||"").trim();if(!el)return;if(!v){el.innerHTML="";return}
      try{var t=parse(v);if(window.katex)katex.render(tex(t),el,{throwOnError:false});else el.textContent=v;el.classList.remove("err")}
      catch(e){el.textContent="⚠️ "+(EN()?"invalid":typeof e==="string"?e:"");el.classList.add("err")}}}};
/* ជំនួយសម្រាប់ឯកសារថ្នាក់ផ្សេង (practice11.js …) */
window.PX={LIM11:LIM11,Q:Q,A:A,ri:ri,nz:nz,pick:pick,fr:fr,sg:sg,co:co,poly:poly,polyT:polyT,cx:cx,cxf:cxf,cxT:cxT,cnk:cnk,sgp:sgp,v3:v3,gcd:gcd,G12:G,
  reg:function(g,o){fill56(o.G);GR[g]=o},start:function(){qMigrate();kb();bind();clBar();if(window.CALC&&CALC.mount)CALC.mount({en:EN});calcSync();route();clFlush()}};
})();
