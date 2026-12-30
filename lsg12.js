/* 🎞️ ថ្នាក់ទី១២ · ជំពូកទី២ លីមីត និងភាពជាប់ ៖ ស្លាយសង្ខេប + ក្រាប · ប្រើឧបករណ៍ពី lsg7.js (LSKIT) */
(function(){
"use strict";
var K=window.LSKIT,LS=window.LSUM;if(!K||!LS)return;
var R=String.raw,BL="#1f5fae",OR="#d9731a",GR="#0f6b55",RD="#b83a2e",GY="#667",INK="#1c2b27";
var S=K.S,D=K.D,E=K.E,A=K.A,T=K.T,M=K.M,W=K.W,F=K.F,tx=K.tx,ln=K.ln,pa=K.pa,box=K.box,dot=K.dot,svg=K.svg,flow=K.flow;
/* ក្រាបអនុគមន៍ ៖ win=[x0,x1,y0,y1] · fs=[[f,a,b,ពណ៌]] · o={v:[x ឈរ],h:[y ដេក],hole:[[x,y]],pt:[[x,y]],lab:[[x,y,អក្សរ,ពណ៌]],xt:[[x,អក្សរ]],yt:[[y,អក្សរ]]} */
function graph(win,fs,o){o=o||{};return function(){
  var x0=win[0],x1=win[1],y0=win[2],y1=win[3],
  X=function(x){return +(30+(x-x0)/(x1-x0)*340).toFixed(1)},Y=function(y){return +(275-(y-y0)/(y1-y0)*250).toFixed(1)},
  ax=Y(Math.min(Math.max(0,y0),y1)),ay=X(Math.min(Math.max(0,x0),x1)),
  s=ln(22,ax,382,ax,"#333",0,2)+ln(ay,284,ay,14,"#333",0,2)+tx(390,ax-6,"x",0)+tx(ay+12,18,"y",0)+tx(ay-10,ax+16,"O",0,GY,13);
  (o.xt||[]).forEach(function(t){s+=ln(X(t[0]),ax-4,X(t[0]),ax+4,"#333",0,2)+tx(X(t[0])+((o.v||[]).indexOf(t[0])<0?0:11),ax+19,t[1],0,INK,14)});
  (o.yt||[]).forEach(function(t){s+=ln(ay-4,Y(t[0]),ay+4,Y(t[0]),"#333",0,2)+tx(ay-8,Y(t[0])+((o.h||[]).indexOf(t[0])<0?5:-5),t[1],0,INK,14,"end")});
  function dash(a,b,c,d){return"<path d='M"+a+" "+b+"L"+c+" "+d+"' fill=none stroke='"+GY+"' stroke-width=2 stroke-dasharray='6 5'/>"}
  (o.v||[]).forEach(function(x){s+=dash(X(x),280,X(x),18)});
  (o.h||[]).forEach(function(y){s+=dash(26,Y(y),378,Y(y))});
  fs.forEach(function(f,i){var d="",on=false,k,x,y;for(k=0;k<=240;k++){x=f[1]+(f[2]-f[1])*k/240;y=f[0](x);
    if(!isFinite(y)||y<y0||y>y1){on=false;continue}d+=(on?"L":"M")+X(x)+" "+Y(y);on=true}
    s+=pa(d,f[3]||BL,i+1,3.5)});
  (o.hole||[]).forEach(function(p){s+="<circle cx='"+X(p[0])+"' cy='"+Y(p[1])+"' r=6 fill='#fff' stroke='"+RD+"' stroke-width=3 />"});
  (o.pt||[]).forEach(function(p){s+=dot(X(p[0]),Y(p[1]),RD,3,6)});
  (o.lab||[]).forEach(function(l){s+=tx(X(l[0]),Y(l[1]),l[2],4,l[3]||INK,16)});
  return svg(s)}}
function table(rows,hi){return function(){var h=Math.min(48,260/rows.length),w=340/rows[0].length,y0=150-h*rows.length/2,s="";rows.forEach(function(r,i){r.forEach(function(c,j){var on=hi&&hi(i,j);
  s+=box(30+j*w+1,y0+i*h+1,w-2,h-2,i===0?"#cfe0f7":on?"#fde3c8":"#f5f7f6",(i+j)*.2,"#999")+tx(30+j*w+w/2,y0+i*h+h/2+6,c,(i+j)*.2,INK,15)})});return svg(s)}}
function L(t,m,s){return{t:t,m:m,s:s}}

var sense=[
 S("លីមីតត្រង់ចំនួនកំណត់",D(R`$\displaystyle\lim_{x\to a}f(x)=L$ ៖ ពេល $x$ ខិតជិត $a$ (មិនចាំបាច់ស្មើ $a$) នោះ $f(x)$ ខិតជិត $L$`),E(R`$\displaystyle\lim_{x\to1}\frac{x^2-1}{x-1}$`),A(R`$\dfrac{x^2-1}{x-1}=x+1\to 2$ ទោះ $f(1)$ មិនកំណត់`),
  F(graph([-2,4,-1,5],[[function(x){return x+1},-2,4]],{hole:[[1,2]],xt:[[1,"1"]],yt:[[2,"2"]],lab:[[2.6,2.7,"y = f(x)",BL]]}),"រន្ធត្រង់ (1 , 2)")),
 S("លីមីតឆ្វេង និងលីមីតស្ដាំ",D(R`$\displaystyle\lim_{x\to a}f(x)=L\iff\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$`),E(R`$f(x)=\dfrac{|x|}{x}$ ត្រង់ $0$`),A(R`ឆ្វេង $=-1$ · ស្ដាំ $=1$ ⇒ គ្មានលីមីត`),
  F(graph([-4,4,-2,2],[[function(){return -1},-4,0,OR],[function(){return 1},0,4,BL]],{hole:[[0,-1],[0,1]],yt:[[1,"1"]],lab:[[.55,-1,"−1",INK]]}))),
 S("លីមីតអនន្ត",D(R`$f(x)$ ធំ (ឬតូច) ឥតកំណត់ពេល $x\to a$ ៖ បន្ទាត់ $x=a$ ជាអាស៊ីមតូតឈរ`),E(R`$f(x)=\dfrac{3}{x-2}$`),A(R`$\displaystyle\lim_{x\to2^-}f=-\infty,\ \lim_{x\to2^+}f=+\infty$`),
  F(graph([-2,6,-10,10],[[function(x){return 3/(x-2)},-2,1.98],[function(x){return 3/(x-2)},2.02,6]],{v:[2],xt:[[2,"2"]],lab:[[3,8,"x = 2",GY]]})))];
var infty=[
 S("ស្វ័យគុណត្រង់អនន្ត",M(R`$n\in\mathbb N^*$ ៖ $\displaystyle\lim_{x\to+\infty}x^n=+\infty$
$\displaystyle\lim_{x\to-\infty}x^n=+\infty$ បើ $n$ គូ · $-\infty$ បើ $n$ សេស`),E(R`$\displaystyle\lim_{x\to-\infty}x^3$ និង $\displaystyle\lim_{x\to-\infty}x^2$`),A(R`$-\infty$ និង $+\infty$`),
  F(graph([-3,3,-8,8],[[function(x){return x*x},-3,3,OR],[function(x){return x*x*x},-3,3,BL]],{lab:[[-2,6,"y = x²",OR],[-1,-6,"y = x³",BL]]}))),
 S("ច្រាសនៃស្វ័យគុណត្រង់អនន្ត",M(R`$\displaystyle\lim_{x\to\pm\infty}\frac{1}{x^n}=0$`),E(R`$\displaystyle\lim_{x\to+\infty}\left(3+\frac{5}{x^2}\right)$`),A(R`$3+0=3$ ៖ បន្ទាត់ $y=3$ ជាអាស៊ីមតូតដេក`),
  F(graph([-8,8,0,10],[[function(x){return 3+5/(x*x)},-8,-.6],[function(x){return 3+5/(x*x)},.6,8]],{h:[3],yt:[[3,"3"]]}))),
 S("ច្រាសនៃស្វ័យគុណត្រង់ 0",M(R`$\displaystyle\lim_{x\to0^+}\frac{1}{x^n}=+\infty$
$\displaystyle\lim_{x\to0^-}\frac{1}{x^n}=+\infty$ បើ $n$ គូ · $-\infty$ បើ $n$ សេស`),E(R`$\displaystyle\lim_{x\to0^-}\frac{1}{x}$`),A(R`$-\infty$`),
  F(graph([-4,4,-6,6],[[function(x){return 1/x},-4,-.1],[function(x){return 1/x},.1,4],[function(x){return 1/(x*x)},-4,-.1,OR],[function(x){return 1/(x*x)},.1,4,OR]],{lab:[[2.4,1.6,"1/x",BL],[-1.9,1.6,"1/x²",OR]]})))];
var oper=[
 S("ប្រមាណវិធីលើលីមីត",M(R`បើ $\lim f=L,\ \lim g=L'$ ៖
$\lim(f+g)=L+L'$ · $\lim(fg)=LL'$
$\lim\dfrac fg=\dfrac{L}{L'}\ (L'\ne0)$`),E(R`$\displaystyle\lim_{x\to2}\left(x^2+3x\right)$`),A(R`$4+6=10$`),F(table([["f","g","f + g"],["L","L'","L + L'"],["+∞","L","+∞"],["−∞","L","−∞"],["+∞","+∞","+∞"]]))),
 S("លីមីតអនុគមន៍បណ្ដាក់",D(R`បើ $\displaystyle\lim_{x\to a}g(x)=L$ និង $f$ ជាប់ត្រង់ $L$ នោះ $\displaystyle\lim_{x\to a}f(g(x))=f(L)$`),E(R`$\displaystyle\lim_{x\to+\infty}\sqrt{\frac{2x-3}{x+2}}$`),A(R`ខាងក្នុង $\to 2$ ⇒ លទ្ធផល $\sqrt2$`),
  F(flow(["x → +∞","u = (2x − 3)/(x + 2) → 2","√u → √2"]))),
 S("ទ្រឹស្ដីបទប្រៀបធៀប",D(R`បើ $h(x)\le g(x)\le f(x)$ និង $\lim h=\lim f=L$ នោះ $\lim g=L$`),E(R`$\displaystyle\lim_{x\to+\infty}\frac{2x-\cos x}{x}$`),A(R`$2-\dfrac1x\le g(x)\le 2+\dfrac1x$ ⇒ លីមីត $=2$`),
  F(graph([1,20,.8,3.2],[[function(x){return 2+1/x},1,20,OR],[function(x){return 2-Math.cos(x)/x},1,20,BL],[function(x){return 2-1/x},1,20,GR]],{h:[2],yt:[[2,"2"],[3,"3"]]}),"g(x) ស្ថិតចន្លោះខ្សែកោងពីរ"))];
var indet=[
 S("រាងមិនកំណត់ 0/0 ៖ ពហុធា",T(R`បំបែកកត្តា រួចសម្រួល $(x-a)$`),E(R`$\displaystyle\lim_{x\to2}\frac{x^3-8}{x-2}$`),A(R`$\displaystyle\lim_{x\to2}(x^2+2x+4)=12$`),
  F(flow(["ជំនួស x = 2 ៖ 0/0","x³ − 8 = (x − 2)(x² + 2x + 4)","សម្រួល (x − 2)","លីមីត = 12"]))),
 S("រាងមិនកំណត់ 0/0 ៖ រ៉ាឌីកាល់",T(R`គុណភាគយក និងភាគបែងនឹងកន្សោមឆ្លាស់`),E(R`$\displaystyle\lim_{x\to0}\frac{2-\sqrt{4-x}}{x}$`),A(R`$\displaystyle\lim_{x\to0}\frac{1}{2+\sqrt{4-x}}=\frac14$`),
  F(flow(["ជំនួស x = 0 ៖ 0/0","គុណនឹង 2 + √(4 − x)","ភាគយក = 4 − (4 − x) = x","លីមីត = 1/4"]))),
 S("រាងមិនកំណត់ ∞/∞",T(R`ដាក់ស្វ័យគុណធំជាងគេជាកត្តា`),E(R`$\displaystyle\lim_{x\to+\infty}\frac{3x^2+x}{x^2-5}$`),A(R`$\displaystyle\lim\frac{3+\frac1x}{1-\frac5{x^2}}=3$`),
  F(table([["ដឺក្រេ","លីមីត"],["ភាគយក < ភាគបែង","0"],["ស្មើគ្នា","ផលធៀបមេគុណ"],["ភាគយក > ភាគបែង","±∞"]],function(i){return i===2}))),
 S("រាងមិនកំណត់ ∞ − ∞",T(R`ដាក់កត្តារួម ឬគុណកន្សោមឆ្លាស់`),E(R`$\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+2x}-x\right)$`),A(R`$\displaystyle\lim\frac{2x}{\sqrt{x^2+2x}+x}=1$`),
  F(graph([0,20,0,1.4],[[function(x){return Math.sqrt(x*x+2*x)-x},0,20]],{h:[1],yt:[[1,"1"]]}))),
 S("រាងមិនកំណត់ 1^∞",M(R`$\displaystyle\lim_{x\to\pm\infty}\left(1+\frac1x\right)^{x}=e$
$\displaystyle\lim_{x\to0}(1+x)^{\frac1x}=e$`),E(R`$\displaystyle\lim_{x\to+\infty}\left(1+\frac3x\right)^{x}$`),A(R`$\left[\left(1+\dfrac3x\right)^{\frac x3}\right]^3\to e^3$`),
  F(graph([0,20,0,3.4],[[function(x){return Math.pow(1+1/x,x)},.05,20]],{h:[Math.E],yt:[[1,"1"],[Math.E,"e"]]})))];
var trans=[
 S("អនុគមន៍ត្រីកោណមាត្រ",M(R`$\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$ · $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x}=0$
($x$ គិតជារ៉ាដ្យង់)`),E(R`$\displaystyle\lim_{x\to0}\frac{\sin 4x}{\sin 3x}$`),A(R`$\dfrac{\sin4x}{4x}\cdot\dfrac{3x}{\sin3x}\cdot\dfrac43\to\dfrac43$`),
  F(graph([-12,12,-.5,1.4],[[function(x){return Math.sin(x)/x},-12,-.01],[function(x){return Math.sin(x)/x},.01,12]],{hole:[[0,1]],yt:[[1,"1"]],lab:[[6,.6,"y = sin x / x",BL]]}))),
 S("អនុគមន៍អិចស្ប៉ូណង់ស្យែល",M(R`$\displaystyle\lim_{x\to-\infty}e^x=0$ · $\displaystyle\lim_{x\to+\infty}e^x=+\infty$
$\displaystyle\lim_{x\to0}\frac{e^x-1}{x}=1$ · $\displaystyle\lim_{x\to+\infty}\frac{e^x}{x^n}=+\infty$`),E(R`$\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{x}$`),A(R`$2\cdot\dfrac{e^{2x}-1}{2x}\to 2$`),
  F(graph([-4,3,-1,8],[[Math.exp,-4,3]],{yt:[[1,"1"]],lab:[[1,5,"y = eˣ",BL]]}))),
 S("អនុគមន៍លោការីតនេពែ",M(R`$\displaystyle\lim_{x\to0^+}\ln x=-\infty$ · $\displaystyle\lim_{x\to+\infty}\ln x=+\infty$
$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$ · $\displaystyle\lim_{x\to0}\frac{\ln(1+x)}{x}=1$`),E(R`$\displaystyle\lim_{x\to0}\frac{\ln(1+5x)}{x}$`),A(R`$5\cdot\dfrac{\ln(1+5x)}{5x}\to 5$`),
  F(graph([-1,8,-4,3],[[Math.log,.01,8]],{xt:[[1,"1"],[Math.E,"e"]],yt:[[1,"1"]],lab:[[5,2.3,"y = ln x",BL]]})))];
var point=[
 S("សញ្ញាណភាពជាប់",D(R`$f$ ជាប់លើចន្លោះមួយ ពេលក្រាបគូសបានដោយមិនលើកប៊ិច · ក្រាបដាច់អាចមាន រន្ធ លោត ឬអាស៊ីមតូតឈរ`),E(R`$h(x)=x$ បើ $x<0$ · $h(x)=x+2$ បើ $x\ge0$`),A(R`លោតត្រង់ $0$ ⇒ ដាច់ត្រង់ $0$`),
  F(graph([-3,3,-3,5],[[function(x){return x},-3,0],[function(x){return x+2},0,3,OR]],{hole:[[0,0]],pt:[[0,2]],yt:[[2,"2"]]}))),
 S("ជាប់ត្រង់មួយចំណុច",M(R`$f$ ជាប់ត្រង់ $x_0$ លុះត្រាតែ ៖
- $f(x_0)$ កំណត់
- $\displaystyle\lim_{x\to x_0}f(x)$ មាន
- $\displaystyle\lim_{x\to x_0}f(x)=f(x_0)$`),E(R`$f(x)=\dfrac{x^2-4}{x-2}$ បើ $x\ne2$ · $f(2)=3$`),A(R`$\lim_{x\to2}f=4\ne f(2)=3$ ⇒ ដាច់`),
  F(graph([-2,5,-1,7],[[function(x){return x+2},-2,5]],{hole:[[2,4]],pt:[[2,3]],xt:[[2,"2"]],yt:[[3,"3"],[4,"4"]]}))),
 S("រកប៉ារ៉ាម៉ែត្រឲ្យជាប់",T(R`ដាក់ លីមីតឆ្វេង $=$ លីមីតស្ដាំ $=f(x_0)$`),E(R`$f(x)=2x+a$ បើ $x<1$ · $f(x)=x^2+3$ បើ $x\ge1$`),A(R`$2+a=4$ ⇒ $a=2$`),
  F(graph([-2,3,-1,10],[[function(x){return 2*x+2},-2,1],[function(x){return x*x+3},1,3,OR]],{pt:[[1,4]],xt:[[1,"1"]],yt:[[4,"4"]]}),"ពេល a = 2 ក្រាបតភ្ជាប់គ្នា"))];
var prop=[
 S("ប្រមាណវិធីលើអនុគមន៍ជាប់",M(R`បើ $f,g$ ជាប់ត្រង់ $x_0$ នោះ $f+g,\ f-g,\ fg,\ kf$ ជាប់ត្រង់ $x_0$
$\dfrac fg$ ជាប់ត្រង់ $x_0$ បើ $g(x_0)\ne0$`),E(R`$h(x)=x^2+\sin x$`),A(R`ជាប់លើ $\mathbb R$`),F(flow(["x² ជាប់ · sin x ជាប់","បូកគ្នា","x² + sin x ជាប់លើ ℝ"]))),
 S("សំណុំភាពជាប់",T(R`ពហុធា $\sin,\ \cos,\ e^x$ ជាប់លើ $\mathbb R$ · អនុគមន៍ផ្សេងជាប់លើដែនកំណត់របស់វា`),E(R`$y=\dfrac{\sqrt{6-x}}{x+2}$`),A(R`$(-\infty,-2)\cup(-2,6]$`),
  F(table([["អនុគមន៍","លក្ខខណ្ឌ"],["P(x)/Q(x)","Q(x) ≠ 0"],["√u","u ≥ 0"],["ln u","u > 0"]]))),
 S("អនុគមន៍បណ្ដាក់ជាប់",D(R`បើ $g$ ជាប់ត្រង់ $x_0$ និង $f$ ជាប់ត្រង់ $g(x_0)$ នោះ $f\circ g$ ជាប់ត្រង់ $x_0$`),E(R`$y=\ln(x^2-4)$`),A(R`ជាប់លើ $(-\infty,-2)\cup(2,+\infty)$`),
  F(graph([-6,6,-4,4],[[function(x){return Math.log(x*x-4)},-6,-2.001],[function(x){return Math.log(x*x-4)},2.001,6]],{v:[-2,2],xt:[[-2,"−2"],[2,"2"]]})))];
var inter=[
 S("ជាប់លើចន្លោះ",D(R`ជាប់លើ $(a,b)$ ៖ ជាប់ត្រង់គ្រប់ $x\in(a,b)$
ជាប់លើ $[a,b]$ ៖ ជាប់លើ $(a,b)$ ជាប់ស្ដាំត្រង់ $a$ និងជាប់ឆ្វេងត្រង់ $b$`),E(R`$f(x)=\sqrt{4-x^2}$`),A(R`ជាប់លើ $[-2,2]$`),
  F(graph([-3,3,-1,3],[[function(x){return Math.sqrt(4-x*x)},-2,2]],{pt:[[-2,0],[2,0]],xt:[[-2,"−2"],[2,"2"]],yt:[[2,"2"]]}))),
 S("ទ្រឹស្ដីបទតម្លៃកណ្ដាល",D(R`បើ $f$ ជាប់លើ $[a,b]$ ហើយ $k$ នៅចន្លោះ $f(a)$ និង $f(b)$ នោះមាន $c\in[a,b]$ ដែល $f(c)=k$`),E(R`$f(x)=x^2$ លើ $[0,2]$ និង $k=2$`),A(R`$c=\sqrt2$`),
  F(graph([-.5,2.5,-.5,4.5],[[function(x){return x*x},0,2]],{h:[2],v:[Math.SQRT2],pt:[[0,0],[2,4],[Math.SQRT2,2]],xt:[[Math.SQRT2,"c"],[2,"b"]],yt:[[2,"k"],[4,"f(b)"]]}))),
 S("វិបាក ៖ អត្ថិភាពឫស",T(R`បើ $f$ ជាប់លើ $[a,b]$ និង $f(a)\cdot f(b)<0$ នោះ $f(x)=0$ មានឫសយ៉ាងតិចមួយក្នុង $(a,b)$`),E(R`$x^3+x-1=0$ លើ $(0,1)$`),A(R`$f(0)=-1<0,\ f(1)=1>0$ ⇒ មានឫស`),
  F(graph([-.3,1.3,-1.5,1.5],[[function(x){return x*x*x+x-1},0,1]],{pt:[[0,-1],[1,1],[.6823,0]],xt:[[1,"1"]],yt:[[1,"1"],[-1,"−1"]],lab:[[.66,.25,"ឫស",RD]]})))];

LS[12].push({ch:2,t:"លីមីត និងភាពជាប់",ls:[
 L("សញ្ញាណនៃលីមីត","Think-Pair-Share",sense),
 L("លីមីតត្រង់អនន្ត និងត្រង់ 0","Think-Pair-Share",infty),
 L("ប្រមាណវិធីលើលីមីត","រកឃើញដោយមានការណែនាំ",oper),
 L("លីមីតរាងមិនកំណត់","រកឃើញដោយមានការណែនាំ",indet),
 L("លីមីតអនុគមន៍ត្រីកោណមាត្រ អិចស្ប៉ូណង់ស្យែល លោការីត","5Es · ក្រុមសហការ",trans),
 L("ភាពជាប់ត្រង់មួយចំណុច","5Es · Think-Pair-Share",point),
 L("លក្ខណៈនៃអនុគមន៍ជាប់","5Es · ក្រុមសហការ",prop),
 L("ភាពជាប់លើចន្លោះ","5Es · Think-Pair-Share",inter)]});
})();
