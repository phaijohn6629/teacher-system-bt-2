/* 🎞️ ថ្នាក់ទី១២ · ជំពូកទី៣ ដេរីវេ ៖ ស្លាយសង្ខេប + ក្រាប + អន្តរកម្ម · ផ្ទុកបន្ទាប់ពី lsg7.js (LSKIT) និង lsx12.js (LSIA) */
(function(){
"use strict";
var K=window.LSKIT,LS=window.LSUM,IA=window.LSIA;if(!K||!LS||!IA)return;
var R=String.raw,BL="#1f5fae",OR="#d9731a",GR="#0f6b55",RD="#b83a2e",GY="#667";
var S=K.S,D=K.D,E=K.E,A=K.A,T=K.T,M=K.M,F=K.F,flow=K.flow;
/* ក្រាប ៖ win=[x0,x1,y0,y1] · cs=[[f,a,b,ពណ៌,ដាច់ៗ]] · o={pt:[[x,y,ពណ៌]],hole:[[x,y]],lab:[[x,y,អក្សរ,ពណ៌]],xt:[[x,អក្សរ]],yt:[[y,អក្សរ]],seg:[[x1,y1,x2,y2,ពណ៌,ដាច់ៗ]]} */
function plot(win,cs,o){o=o||{};var x0=win[0],x1=win[1],y0=win[2],y1=win[3],
  X=function(x){return +(30+(x-x0)/(x1-x0)*340).toFixed(1)},Y=function(y){return +(275-(y-y0)/(y1-y0)*250).toFixed(1)},
  ax=Y(Math.min(Math.max(0,y0),y1)),ay=X(Math.min(Math.max(0,x0),x1));
  function line(a,b,c,d,col,w,dash){return"<line x1='"+a+"' y1='"+b+"' x2='"+c+"' y2='"+d+"' stroke='"+col+"' stroke-width='"+w+"'"+(dash?" stroke-dasharray='6 5'":"")+"/>"}
  function txt(x,y,t,col,z,an){return"<text x='"+x+"' y='"+y+"' font-size='"+(z||15)+"' text-anchor='"+(an||"middle")+"' style='fill:"+(col||"#1c2b27")+"'>"+t+"</text>"}
  var s=line(22,ax,382,ax,"#333",2)+line(ay,284,ay,14,"#333",2)+txt(390,ax-6,o.xl||"x")+txt(ay+12,18,o.yl||"y")+txt(ay-10,ax+16,"O",GY,13);
  (o.xt||[]).forEach(function(t){s+=line(X(t[0]),ax-4,X(t[0]),ax+4,"#333",2)+txt(X(t[0]),ax+19,t[1],null,14)});
  (o.yt||[]).forEach(function(t){s+=line(ay-4,Y(t[0]),ay+4,Y(t[0]),"#333",2)+txt(ay-8,Y(t[0])+5,t[1],null,14,"end")});
  (o.fill||[]).forEach(function(q){var d="M"+X(q[1])+" "+Y(0),k,x,low=q[4];for(k=0;k<=80;k++){x=q[1]+(q[2]-q[1])*k/80;d+="L"+X(x)+" "+Y(Math.max(y0,Math.min(y1,q[0](x))))}
    if(low)for(k=80;k>=0;k--){x=q[1]+(q[2]-q[1])*k/80;d+="L"+X(x)+" "+Y(low(x))}else d+="L"+X(q[2])+" "+Y(0);s+="<path d='"+d+"Z' fill='"+(q[3]||"rgba(31,95,174,.2)")+"' stroke='none'/>"});
  (o.rect||[]).forEach(function(r){s+="<rect x='"+X(r[0])+"' y='"+Y(r[2])+"' width='"+(X(r[1])-X(r[0])).toFixed(1)+"' height='"+(Y(0)-Y(r[2])).toFixed(1)+"' fill='rgba(217,115,26,.25)' stroke='"+OR+"'/>"});
  cs.forEach(function(c){var d="",on=false,k,x,y;for(k=0;k<=240;k++){x=c[1]+(c[2]-c[1])*k/240;y=c[0](x);
    if(!isFinite(y)||y<y0||y>y1){on=false;continue}d+=(on?"L":"M")+X(x)+" "+Y(y);on=true}
    s+="<path d='"+d+"' fill='none' stroke='"+(c[3]||BL)+"' stroke-width='3.5'"+(c[4]?" stroke-dasharray='8 6'":"")+"/>"});
  (o.seg||[]).forEach(function(g){s+=line(X(g[0]),Y(g[1]),X(g[2]),Y(g[3]),g[4]||GY,g[5]?2:3,g[5])});
  (o.hole||[]).forEach(function(p){s+="<circle cx='"+X(p[0])+"' cy='"+Y(p[1])+"' r='6' fill='#fff' stroke='"+RD+"' stroke-width='3'/>"});
  (o.pt||[]).forEach(function(p){s+="<circle cx='"+X(p[0])+"' cy='"+Y(p[1])+"' r='6' fill='"+(p[2]||RD)+"'/>"});
  (o.lab||[]).forEach(function(l){s+=txt(X(l[0]),Y(l[1]),l[2],l[3],16)});
  return"<svg viewBox='0 0 400 300' role='img'>"+s+"</svg>"}
window.LSPLOT=plot;
function g(win,cs,o){return function(){return plot(win,cs,o)}}
function L(t,m,s){return{t:t,m:m,s:s}}
function n(x){var v=Math.round(x*100)/100;return String(v===0?0:v).replace("-","−")}
function sq(x){return x*x}
/* ---- អន្តរកម្ម ៖ បន្ទាត់ប៉ះ ---- [f, f', win, x0 min, x0 max, តម្លៃដើម, ឈ្មោះ] */
var FN={
 sq:[sq,function(x){return 2*x},[-4,4,-3,10],-3,3,1,"f(x) = x²"],
 cub:[function(x){return x*x*x-3*x},function(x){return 3*x*x-3},[-3,3,-6,6],-2.2,2.2,0.5,"f(x) = x³ − 3x"],
 sin:[Math.sin,Math.cos,[-7,7,-2,2],-6,6,1,"f(x) = sin x"],
 exp:[Math.exp,Math.exp,[-3,3,-1,8],-2,2,0,"f(x) = eˣ"],
 ln:[Math.log,function(x){return 1/x},[-1,7,-3,3],0.3,6,1,"f(x) = ln x"],
 area:[function(x){return x*(10-x)},function(x){return 10-2*x},[-1,11,-4,32],0.5,9.5,2,"S(x) = x(10 − x)"]
};
IA.LAB.tan=function(key){var q=FN[key];return[[["x","x₀",q[3],q[4],q[5],0.1]],function(v){var a=v.x,y=q[0](a),m=q[1](a),w=q[2];
  return{svg:plot(w,[[q[0],w[0],w[1],BL],[function(x){return y+m*(x-a)},w[0],w[1],OR]],{pt:[[a,y]]}),
   out:[q[6],"x₀ = "+n(a)+" · តម្លៃ = "+n(y),"មេគុណប្រាប់ទិសបន្ទាត់ប៉ះ = "+n(m),"បន្ទាត់ប៉ះ ៖ y = "+n(m)+"(x − ("+n(a)+")) + ("+n(y)+")",
    Math.abs(m)<0.05?"➡️ បន្ទាត់ប៉ះដេក":m>0?"📈 អនុគមន៍កើនត្រង់នេះ":"📉 អនុគមន៍ចុះត្រង់នេះ"]}}]};
IA.LAB.side=function(){return[[["h","h",-2,2,1,0.1]],function(v){var h=v.h,m=h?Math.abs(h)/h:0;
  return{svg:plot([-3,3,-1,3],[[Math.abs,-3,3,BL],[function(x){return m*x},-3,3,OR,1]],{pt:h?[[0,0],[h,Math.abs(h)]]:[[0,0]]}),
   out:["f(x) = |x| ត្រង់ x₀ = 0",h?"(f(h) − f(0))/h = "+n(m):"h = 0 ៖ ផលធៀបគ្មានន័យ","ឆ្វេង = −1 · ស្ដាំ = 1 ⇒ គ្មានដេរីវេត្រង់ 0"]}}]};
IA.LAB.diff=function(){return[[["h","Δx",0.1,2,1,0.1]],function(v){var h=v.h,dy=2*h,Dy=sq(1+h)-1;
  return{svg:plot([-.5,3.5,-1,10],[[sq,-.5,3.5,BL],[function(x){return 1+2*(x-1)},-.5,3.5,OR]],{pt:[[1,1],[1+h,sq(1+h)],[1+h,1+dy,OR]],seg:[[1,1,1+h,1,GY,1],[1+h,1,1+h,sq(1+h),RD,1]]}),
   out:["f(x) = x² ត្រង់ x₀ = 1","Δy = "+n(Dy),"dy = f′(1)·Δx = "+n(dy),"លម្អៀង Δy − dy = "+n(Dy-dy)]}}]};
/* ---- សំណួររហ័ស ---- */
function quiz(list){IA.Q.push(list);return"quiz:"+(IA.Q.length-1)}
function ia(lab,qs){return[{h:"🎮 សាកល្បង ៖ អូសគ្រាប់រំកិល",b:[{k:"ia",h:"",b:lab}]},{h:"❓ សំណួររហ័ស",b:[{k:"ia",h:"",b:quiz(qs)}]}]}

var l1=L("ដេរីវេត្រង់មួយចំណុច និងបន្ទាត់ប៉ះ","5Es · Think-Pair-Share",[
 S("និយមន័យ",D(R`$\displaystyle f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$`),E(R`$f(x)=x^2$ ត្រង់ $x_0=1$`),A(R`$\dfrac{(1+h)^2-1}{h}=2+h\to 2$`),
  F(g([-1,3,-1,6],[[sq,-1,3],[function(x){return 3*x-2},-1,3,GY,1],[function(x){return 2*x-1},-1,3,OR]],{pt:[[1,1],[2,4]],xt:[[1,"1"],[2,"2"]],lab:[[2.6,3.4,"ប៉ះ",OR]]}),"ខ្សែកាត់ (ដាច់ៗ) ខិតទៅជាបន្ទាត់ប៉ះ")),
 S("សមីការបន្ទាត់ប៉ះ",M(R`$y=f'(x_0)(x-x_0)+f(x_0)$`),E(R`$f(x)=x^2$ ត្រង់ $x_0=2$`),A(R`$y=4(x-2)+4=4x-4$`),
  F(g([-1,4,-2,10],[[sq,-1,4],[function(x){return 4*x-4},-1,4,OR]],{pt:[[2,4]],xt:[[2,"2"]],yt:[[4,"4"]]})))
].concat(ia("tan:sq",[["$f(x)=x^2$ ៖ $f'(3)=?$",["$9$","$6$","$3$"],1,"$f'(x)=2x$"],["$f'(x_0)$ គឺជា?",["មេគុណប្រាប់ទិសបន្ទាត់ប៉ះ","តម្លៃអនុគមន៍","អាស៊ីមតូត"],0,"ចំណោទបន្ទាត់ប៉ះ"]])));
var l2=L("ភាពមានដេរីវេ និងភាពជាប់","Think-Pair-Share",[
 S("ទំនាក់ទំនង",D(R`បើ $f$ មានដេរីវេត្រង់ $x_0$ នោះ $f$ ជាប់ត្រង់ $x_0$`),T(R`ច្រាសមិនពិត ៖ ជាប់ មិនប្រាកដថាមានដេរីវេទេ`),E(R`$f(x)=|x|$ ត្រង់ $0$`),A(R`ជាប់ តែដេរីវេឆ្វេង $-1\ne1$ ដេរីវេស្ដាំ`),
  F(g([-3,3,-1,3],[[Math.abs,-3,3]],{pt:[[0,0]],lab:[[-1.5,2.2,"មេគុណ −1",OR],[1.6,2.2,"មេគុណ 1",GR]]}),"ក្រាបមានមុំស្រួចត្រង់ O"))
].concat(ia("side",[["$f$ មានដេរីវេត្រង់ $x_0$ ⇒ $f$ ?",["ជាប់ត្រង់ $x_0$","ដាច់ត្រង់ $x_0$","ថេរ"],0,"ទ្រឹស្ដីបទ"],["$f(x)=|x-2|$ គ្មានដេរីវេត្រង់?",["$0$","$-2$","$2$"],2,"មុំស្រួចត្រង់ $x=2$"]])));
var l3=L("រូបមន្តដេរីវេ និងអនុគមន៍បណ្ដាក់","រកឃើញដោយមានការណែនាំ",[
 S("រូបមន្តគ្រឹះ",M(R`$(k)'=0$ · $(x^n)'=nx^{n-1}$ · $(\sqrt x)'=\dfrac{1}{2\sqrt x}$ · $\left(\dfrac1x\right)'=-\dfrac{1}{x^2}$`),E(R`$f(x)=x^3-3x$`),A(R`$f'(x)=3x^2-3$`),
  F(g([-3,3,-6,6],[[function(x){return x*x*x-3*x},-3,3],[function(x){return 3*x*x-3},-3,3,OR]],{lab:[[-2.3,-4.5,"f",BL],[2.1,5,"f ′",OR]]}))),
 S("ផលគុណ និងផលចែក",M(R`$(uv)'=u'v+uv'$
$\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$`),E(R`$y=\dfrac{x}{x+1}$`),A(R`$y'=\dfrac{1}{(x+1)^2}$`),
  F(flow(["u = x ⇒ u′ = 1","v = x + 1 ⇒ v′ = 1","u′v − uv′ = (x + 1) − x = 1","y′ = 1/(x + 1)²"]))),
 S("អនុគមន៍បណ្ដាក់",M(R`$\big[f(u)\big]'=u'\cdot f'(u)$ · $(u^n)'=nu^{n-1}u'$`),E(R`$y=(x^2+1)^3$`),A(R`$y'=6x(x^2+1)^2$`),
  F(flow(["u = x² + 1","y = u³","y′ = 3u² · u′","y′ = 6x(x² + 1)²"])))
].concat(ia("tan:cub",[["$(x^5)'=?$",["$x^4$","$5x^4$","$5x^6$"],1,"$(x^n)'=nx^{n-1}$"],["$\\big[(2x+1)^4\\big]'=?$",["$4(2x+1)^3$","$2(2x+1)^3$","$8(2x+1)^3$"],2,"គុណនឹង $u'=2$"]])));
var l4=L("ដេរីវេនៃអនុគមន៍ត្រីកោណមាត្រ","5Es · ក្រុមសហការ",[
 S("រូបមន្ត",M(R`$(\sin x)'=\cos x$ · $(\cos x)'=-\sin x$
$(\tan x)'=1+\tan^2x$ · $(\cot x)'=-(1+\cot^2x)$`),E(R`$y=\sin 3x$`),A(R`$y'=3\cos 3x$`),
  F(g([-7,7,-2,2],[[Math.sin,-7,7],[Math.cos,-7,7,OR]],{lab:[[1.6,1.5,"sin x",BL],[-1.2,1.5,"cos x",OR]],yt:[[1,"1"],[-1,"−1"]]})))
].concat(ia("tan:sin",[["$(\\cos x)'=?$",["$-\\sin x$","$\\sin x$","$-\\cos x$"],0,"រូបមន្តគ្រឹះ"],["$(\\sin 2x)'=?$",["$\\cos 2x$","$2\\cos 2x$","$-2\\cos 2x$"],1,"$u'=2$"]])));
var l5=L("ដេរីវេអិចស្ប៉ូណង់ស្យែល និងលោការីតនេពែ","5Es · Think-Pair-Share",[
 S("អិចស្ប៉ូណង់ស្យែល",M(R`$(e^x)'=e^x$ · $(e^u)'=u'e^u$`),E(R`$y=e^{2x+1}$`),A(R`$y'=2e^{2x+1}$`),
  F(g([-3,3,-1,8],[[Math.exp,-3,3],[function(x){return x+1},-3,3,OR]],{pt:[[0,1]],yt:[[1,"1"]],lab:[[1,6,"y = eˣ",BL]]}),"ត្រង់ x = 0 បន្ទាត់ប៉ះគឺ y = x + 1")),
 S("លោការីតនេពែ",M(R`$(\ln x)'=\dfrac1x$ · $(\ln u)'=\dfrac{u'}{u}$`),E(R`$y=\ln(x^2+1)$`),A(R`$y'=\dfrac{2x}{x^2+1}$`),
  F(g([-1,7,-3,3],[[Math.log,.02,7],[function(x){return x-1},-1,7,OR]],{pt:[[1,0]],xt:[[1,"1"]],lab:[[5,2.3,"y = ln x",BL]]})))
].concat(ia("tan:exp",[["$(e^{3x})'=?$",["$e^{3x}$","$3e^{3x}$","$3xe^{3x-1}$"],1,"$(e^u)'=u'e^u$"],["$(\\ln 5x)'=?$",["$\\dfrac1x$","$\\dfrac{1}{5x}$","$\\dfrac5x$"],0,"$\\dfrac{5}{5x}=\\dfrac1x$"]])));
var l6=L("ដេរីវេលំដាប់ខ្ពស់ និងដេរីវេអាប់ភ្លីស៊ីត","រកឃើញដោយមានការណែនាំ",[
 S("ដេរីវេលំដាប់ខ្ពស់",D(R`$f''=(f')'$ · $f^{(n)}=\big(f^{(n-1)}\big)'$`),E(R`$f(x)=x^4$`),A(R`$f'=4x^3,\ f''=12x^2,\ f'''=24x$`),
  F(flow(["f(x) = x⁴","f′(x) = 4x³","f″(x) = 12x²","f‴(x) = 24x"]))),
 S("ដេរីវេអាប់ភ្លីស៊ីត",T(R`ដេរីវេអង្គទាំងពីរធៀប $x$ ដោយ $y$ ជាអនុគមន៍នៃ $x$`),E(R`$x^2+y^2=25$ ត្រង់ $(3,4)$`),A(R`$2x+2yy'=0$ ⇒ $y'=-\dfrac xy=-\dfrac34$`),
  F(g([-8,8,-6,6],[[function(x){return Math.sqrt(25-x*x)},-5,5],[function(x){return -Math.sqrt(25-x*x)},-5,5],[function(x){return 4-.75*(x-3)},-8,8,OR]],{pt:[[3,4]],lab:[[4.6,4.6,"(3, 4)",RD]]})))
].concat(ia("tan:ln",[["$f(x)=x^3$ ៖ $f''(x)=?$",["$3x^2$","$6x$","$6$"],1,"$f'=3x^2$"],["$(y^2)'$ ធៀប $x$ ស្មើ?",["$2yy'$","$2y$","$y'$"],0,"$y$ ជាអនុគមន៍នៃ $x$"]])));
var l7=L("អថេរភាព និងតម្លៃបរមា","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("សញ្ញាដេរីវេ",D(R`$f'>0$ ⇒ $f$ កើន · $f'<0$ ⇒ $f$ ចុះ
$f'$ ប្ដូរសញ្ញាត្រង់ $x_0$ ⇒ មានបរមាត្រង់ $x_0$`),E(R`$f(x)=x^3-3x$`),A(R`បរមាធៀប $f(-1)=2$ · អប្បបរមាធៀប $f(1)=-2$`),
  F(g([-3,3,-4,4],[[function(x){return x*x*x-3*x},-3,3]],{pt:[[-1,2],[1,-2]],seg:[[-1.7,2,-.3,2,OR],[.3,-2,1.7,-2,OR]],xt:[[-1,"−1"],[1,"1"]]}))),
 S("ចំណោទបរមា",T(R`- កំណត់អថេរ និងដែនកំណត់
- សរសេរអនុគមន៍
- ដោះ $f'(x)=0$ រួចពិនិត្យសញ្ញា`),E(R`ចតុកោណកែងបរិមាត្រ $20$ ផ្ទៃក្រឡាធំបំផុត`),A(R`$S=x(10-x)$, $S'=10-2x=0$ ⇒ $x=5$, $S=25$`),
  F(g([-1,11,-4,32],[[function(x){return x*(10-x)},0,10]],{pt:[[5,25]],seg:[[5,0,5,25,GY,1]],xt:[[5,"5"],[10,"10"]],yt:[[25,"25"]]})))
].concat(ia("tan:area",[["បើ $f'(x)<0$ លើចន្លោះ នោះ $f$ ?",["កើន","ថេរ","ចុះ"],2,"ដេរីវេអវិជ្ជមាន"],["$f(x)=x^2-4x$ មានអប្បបរមាត្រង់ $x=?$",["$2$","$4$","$0$"],0,"$f'=2x-4=0$"]])));
var l8=L("ឌីផេរ៉ង់ស្យែល និងវិសមភាពកំណើនមានកំណត់","5Es · Think-Pair-Share",[
 S("ឌីផេរ៉ង់ស្យែល",D(R`$dy=f'(x_0)\,dx$ · $f(x_0+h)\approx f(x_0)+f'(x_0)h$`),E(R`$\sqrt{4.04}$`),A(R`$\approx 2+\dfrac14(0.04)=2.01$`),
  F(g([0,9,-.5,3.5],[[Math.sqrt,0,9],[function(x){return 2+(x-4)/4},0,9,OR]],{pt:[[4,2]],xt:[[4,"4"]],yt:[[2,"2"]],lab:[[7,2.2,"y = √x",BL]]}),"ជិត x = 4 ខ្សែកោង និងបន្ទាត់ប៉ះស្ទើរត្រួតគ្នា")),
 S("វិសមភាពកំណើនមានកំណត់",D(R`បើ $m\le f'(x)\le M$ លើ $[a,b]$ នោះ $m(b-a)\le f(b)-f(a)\le M(b-a)$`),E(R`$|\sin b-\sin a|$`),A(R`$|\cos x|\le1$ ⇒ $|\sin b-\sin a|\le|b-a|$`),
  F(g([-.5,4,-.5,5],[[function(x){return 1+x+.3*Math.sin(2*x)},0,3.5],[function(x){return 1+.4*x},0,3.5,GY,1],[function(x){return 1+1.6*x},0,3.5,GY,1]],{lab:[[3.2,1.8,"មេគុណ m",GY],[1.5,4.3,"មេគុណ M",GY]]}),"ក្រាបស្ថិតចន្លោះបន្ទាត់ពីរ"))
].concat(ia("diff",[["$dy$ នៃ $y=x^2$ ស្មើ?",["$2x\\,dx$","$x^2dx$","$2\\,dx$"],0,"$dy=f'(x)dx$"],["$\\sqrt{9.06}\\approx?$",["$3.06$","$3.01$","$3.03$"],1,"$3+\\dfrac{0.06}{6}=3.01$"]])));
LS[12].push({ch:3,t:"ដេរីវេ",ls:[l1,l2,l3,l4,l5,l6,l7,l8]});
})();
