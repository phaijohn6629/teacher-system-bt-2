/* 🇰🇭 គំរូប្រឡងទម្រង់បើក · ថ្នាក់ទី១២ មេរៀន ៣១ ដេរីវេ (ផ្ទុកក្រោយ exgen.js) */
(function(){
"use strict";
var BASE=window.EXGEN;if(!BASE||BASE.has("12|31"))return;
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function nz(a,b){var v;do{v=ri(a,b)}while(!v);return v}
function sg(v){return v?(v<0?String(v):"+"+v):""}
function pn(v){return v<0?"("+v+")":String(v)}
/* ពហុធា៖ មេគុណពីស្វ័យគុណខ្ពស់ទៅទាប */
function P(c){var n=c.length-1,s="";c.forEach(function(a,i){if(!a)return;var d=n-i,v=d>1?"x^"+d:d?"x":"",m=Math.abs(a);s+=(a<0?"-":s?"+":"")+(m===1&&v?"":m)+v});return s||"0"}
function K(k){return k===1?"":k===-1?"-":String(k)}   /* មេគុណមុខកន្សោម */
function AL(r){return"$$\\begin{aligned}"+r.join("\\\\")+"\\end{aligned}$$"}
/* chk = [f, f'] សម្រាប់ផ្ទៀងផ្ទាត់ដោយលេខក្នុងតេស្ត */
function Q(q,ans,sol,chk){return{q:q,ans:ans,sol:sol,chk:chk}}
function T(id,t,f){return{id:id,t:t,lv:2,f:f}}
var R=[
T("dvpt","ដេរីវេត្រង់មួយចំណុច · សមីការបន្ទាត់ប៉ះ",function(){
  var a=ri(1,3),b=nz(-5,5),c=nz(-6,6),p=nz(-3,3),f=function(x){return a*x*x+b*x+c},d=function(x){return 2*a*x+b},m=d(p),n=f(p)-m*p;
  return{inst:"គេឱ្យអនុគមន៍ $f(x)="+P([a,b,c])+"$ ។",it:[
    Q("ដោយប្រើនិយមន័យ គណនា $f'("+p+")$ ។","$f'("+p+")="+m+"$",AL(["f'("+p+")&=\\lim_{h\\to0}\\dfrac{f("+p+"+h)-f("+p+")}{h}","&=\\lim_{h\\to0}\\left("+K(a)+"h"+sg(m)+"\\right)="+m]),[f,d,p]),
    Q("សរសេរសមីការបន្ទាត់ប៉ះនឹងក្រាបនៃ $f$ ត្រង់ចំណុចមានអាប់ស៊ីស $x="+p+"$ ។","$y="+P([m,n])+"$",AL(["y&=f'("+p+")(x-"+pn(p)+")+f("+p+")","&="+P([m,n])])),
    Q("គណនា $f'(x)$ រួចដោះស្រាយសមីការ $f'(x)="+(2*a+b)+"$ ។","$f'(x)="+P([2*a,b])+"$ , $x=1$",AL(["f'(x)&="+P([2*a,b]),P([2*a,b])+"&="+(2*a+b),"x&=1"]),[f,d])]}}),
T("dvcont","ភាពមានដេរីវេ និងភាពជាប់ (អនុគមន៍ច្រើនកន្សោម)",function(){
  var c=nz(-3,3),ok=Math.random()<.5,m=ok?2*c:2*c+nz(-3,3),n=c*c-m*c,L=2*c,v=c*c;
  return{inst:"គេឱ្យអនុគមន៍ $f(x)=\\begin{cases}x^2 & \\text{បើ } x<"+c+"\\\\ "+P([m,n])+" & \\text{បើ } x\\ge "+c+"\\end{cases}$ ។",it:[
    Q("បង្ហាញថា $f$ ជាប់ត្រង់ $x="+c+"$ ។","$\\lim\\limits_{x\\to "+c+"^-}f(x)=\\lim\\limits_{x\\to "+c+"^+}f(x)=f("+c+")="+v+"$",AL(["\\lim_{x\\to "+c+"^-}x^2&="+v,"\\lim_{x\\to "+c+"^+}\\left("+P([m,n])+"\\right)&="+v,"f("+c+")&="+v])),
    Q("គណនាដេរីវេខាងឆ្វេង និងដេរីវេខាងស្ដាំនៃ $f$ ត្រង់ $x="+c+"$ ។","$f'_-("+c+")="+L+"$ , $f'_+("+c+")="+m+"$",AL(["f'_-("+c+")&=\\lim_{x\\to "+c+"^-}\\dfrac{f(x)-f("+c+")}{x-"+pn(c)+"}="+L,"f'_+("+c+")&=\\lim_{x\\to "+c+"^+}\\dfrac{f(x)-f("+c+")}{x-"+pn(c)+"}="+m])),
    Q("តើ $f$ មានដេរីវេត្រង់ $x="+c+"$ ដែរឬទេ ? ចូរបញ្ជាក់ហេតុផល ។",ok?"មានដេរីវេ ហើយ $f'("+c+")="+L+"$":"គ្មានដេរីវេ ព្រោះដេរីវេឆ្វេង និងស្ដាំមិនស្មើគ្នា",AL(["f'_-("+c+")&="+L,"f'_+("+c+")&="+m,ok?"f'("+c+")&="+L:"f'_-("+c+")&\\ne f'_+("+c+")"]))]}}),
T("dvcomp","ដេរីវេនៃអនុគមន៍បណ្ដាក់",function(){
  var a=ri(2,4),b=nz(-5,5),n=ri(3,5),m=ri(1,9),p=ri(1,3),q=nz(-4,4),r=ri(1,3),s=nz(-4,4);while(p*s===q*r)s=nz(-5,5);
  var D=p*s-q*r,u=P([a,b]),den=P([r,s]);
  return{inst:"គណនាដេរីវេនៃអនុគមន៍ខាងក្រោម ៖",it:[
    Q("$y=("+u+")^"+n+"$","$y'="+n*a+"("+u+")^"+(n-1)+"$",AL(["y'&="+n+"("+u+")^"+(n-1)+"("+u+")'","&="+n*a+"("+u+")^"+(n-1)]),[function(x){return Math.pow(a*x+b,n)},function(x){return n*a*Math.pow(a*x+b,n-1)}]),
    Q("$y=\\sqrt{x^2+"+m+"}$","$y'=\\dfrac{x}{\\sqrt{x^2+"+m+"}}$",AL(["y'&=\\dfrac{(x^2+"+m+")'}{2\\sqrt{x^2+"+m+"}}","&=\\dfrac{x}{\\sqrt{x^2+"+m+"}}"]),[function(x){return Math.sqrt(x*x+m)},function(x){return x/Math.sqrt(x*x+m)}]),
    Q("$y=\\dfrac{"+P([p,q])+"}{"+den+"}$","$y'=\\dfrac{"+D+"}{("+den+")^2}$",AL(["y'&=\\dfrac{("+P([p,q])+")'("+den+")-("+P([p,q])+")("+den+")'}{("+den+")^2}","&=\\dfrac{"+D+"}{("+den+")^2}"]),[function(x){return(p*x+q)/(r*x+s)},function(x){return D/Math.pow(r*x+s,2)}])]}}),
T("dvtrig","ដេរីវេនៃអនុគមន៍ត្រីកោណមាត្រ",function(){
  var a=ri(2,5),b=ri(2,4),c=ri(2,5),n=ri(2,4);
  var pw=n===2?"":"^"+(n-1);
  return{inst:"គណនាដេរីវេនៃអនុគមន៍ខាងក្រោម ៖",it:[
    Q("$y="+a+"\\sin "+b+"x+"+c+"\\cos x$","$y'="+a*b+"\\cos "+b+"x-"+c+"\\sin x$",AL(["y'&="+a+"("+b+"x)'\\cos "+b+"x-"+c+"\\sin x","&="+a*b+"\\cos "+b+"x-"+c+"\\sin x"]),[function(x){return a*Math.sin(b*x)+c*Math.cos(x)},function(x){return a*b*Math.cos(b*x)-c*Math.sin(x)}]),
    Q("$y=\\tan "+b+"x-"+a+"\\cot x$","$y'=\\dfrac{"+b+"}{\\cos^2 "+b+"x}+\\dfrac{"+a+"}{\\sin^2 x}$",AL(["y'&=\\dfrac{("+b+"x)'}{\\cos^2 "+b+"x}-"+a+"\\left(-\\dfrac{1}{\\sin^2 x}\\right)","&=\\dfrac{"+b+"}{\\cos^2 "+b+"x}+\\dfrac{"+a+"}{\\sin^2 x}"]),[function(x){return Math.tan(b*x)-a/Math.tan(x)},function(x){return b/Math.pow(Math.cos(b*x),2)+a/Math.pow(Math.sin(x),2)}]),
    Q("$y=\\sin^"+n+" x$","$y'="+n+"\\sin"+pw+" x\\cos x$",AL(["y'&="+n+"\\sin"+pw+" x\\,(\\sin x)'","&="+n+"\\sin"+pw+" x\\cos x"]),[function(x){return Math.pow(Math.sin(x),n)},function(x){return n*Math.pow(Math.sin(x),n-1)*Math.cos(x)}])]}}),
T("dvexp","ដេរីវេនៃអនុគមន៍អិចស្ប៉ូណង់ស្យែល និងលោការីតនេពែ",function(){
  var a=ri(1,3),b=nz(-4,4),k=nz(-5,5),j=ri(2,4),m=ri(1,9),n=ri(2,4),u=P([a,b,0]),lin=P([j,j*k+1]),xn=n===2?"x":"x^"+(n-1);
  return{inst:"គណនាដេរីវេនៃអនុគមន៍ខាងក្រោម ៖",it:[
    Q("$y=e^{"+u+"}$","$y'=("+P([2*a,b])+")e^{"+u+"}$",AL(["y'&=("+u+")'e^{"+u+"}","&=("+P([2*a,b])+")e^{"+u+"}"]),[function(x){return Math.exp(a*x*x+b*x)},function(x){return(2*a*x+b)*Math.exp(a*x*x+b*x)}]),
    Q("$y=("+P([1,k])+")e^{"+j+"x}$","$y'=("+lin+")e^{"+j+"x}$",AL(["y'&=e^{"+j+"x}+"+j+"("+P([1,k])+")e^{"+j+"x}","&=("+lin+")e^{"+j+"x}"]),[function(x){return(x+k)*Math.exp(j*x)},function(x){return(j*x+j*k+1)*Math.exp(j*x)}]),
    Q("$y=\\ln(x^2+"+m+")$","$y'=\\dfrac{2x}{x^2+"+m+"}$",AL(["y'&=\\dfrac{(x^2+"+m+")'}{x^2+"+m+"}","&=\\dfrac{2x}{x^2+"+m+"}"]),[function(x){return Math.log(x*x+m)},function(x){return 2*x/(x*x+m)}]),
    Q("$y=x^"+n+"\\ln x$ ដែល $x>0$","$y'="+xn+"("+n+"\\ln x+1)$",AL(["y'&="+n+xn+"\\ln x+x^"+n+"\\cdot\\dfrac1x","&="+xn+"("+n+"\\ln x+1)"]),[function(x){return Math.pow(x,n)*Math.log(x)},function(x){return Math.pow(x,n-1)*(n*Math.log(x)+1)}])]}}),
T("dvhigh","ដេរីវេទី២ និងដេរីវេលំដាប់ខ្ពស់",function(){
  var a=ri(1,3),b=nz(-4,4),c=nz(-6,6),k=ri(2,4),A=ri(1,5),B=ri(1,5),j=ri(2,3);
  var f=P([a,b,0,c,0]),y=A+"\\cos "+k+"x+"+B+"\\sin "+k+"x";
  return{inst:"គេឱ្យអនុគមន៍ $f(x)="+f+"$ , $g(x)=e^{"+k+"x}$ និង $y="+y+"$ ។",it:[
    Q("គណនា $f''(x)$ ។","$f''(x)="+P([12*a,6*b,0])+"$",AL(["f'(x)&="+P([4*a,3*b,0,c]),"f''(x)&="+P([12*a,6*b,0])]),[function(x){return 4*a*x*x*x+3*b*x*x+c},function(x){return 12*a*x*x+6*b*x}]),
    Q("គណនា $f'''(x)$ ។","$f'''(x)="+P([24*a,6*b])+"$",AL(["f''(x)&="+P([12*a,6*b,0]),"f'''(x)&="+P([24*a,6*b])]),[function(x){return 12*a*x*x+6*b*x},function(x){return 24*a*x+6*b}]),
    Q("រកដេរីវេលំដាប់ $n$ គឺ $g^{(n)}(x)$ ។","$g^{(n)}(x)="+k+"^n e^{"+k+"x}$",AL(["g'(x)&="+k+"e^{"+k+"x}","g''(x)&="+k+"^2e^{"+k+"x}","g^{(n)}(x)&="+k+"^ne^{"+k+"x}"])),
    Q("បង្ហាញថា $y''+"+k*k+"y=0$ ។","$y''=-"+k*k+"y$ ដូច្នេះ $y''+"+k*k+"y=0$",AL(["y'&=-"+A*k+"\\sin "+k+"x+"+B*k+"\\cos "+k+"x","y''&=-"+A*k*k+"\\cos "+k+"x-"+B*k*k+"\\sin "+k+"x=-"+k*k+"y"]))]}})];
var has=BASE.has,list=BASE.list,make=BASE.make;
BASE._g31=R;
BASE.has=function(k){return k==="12|31"||has(k)};
BASE.list=function(k){return k==="12|31"?R.map(function(x){return{id:x.id,t:x.t,lv:x.lv}}):list(k)};
BASE.make=function(k,id){if(k!=="12|31")return make(k,id);var t=R.filter(function(x){return x.id===id})[0]||R[0],o=t.f();return{inst:o.inst,it:o.it.map(function(x){return{q:x.q,fig:"",ans:x.ans,sol:x.sol,kfig:""}})}};
})();
