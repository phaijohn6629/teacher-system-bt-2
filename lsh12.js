/* 🎞️ ថ្នាក់ទី១២ · ជំពូកទី៦ សមីការឌីផេរ៉ង់ស្យែល ៖ ស្លាយសង្ខេប + ក្រាប + អន្តរកម្ម · ផ្ទុកបន្ទាប់ពី lsd12.js (LSPLOT) */
(function(){
"use strict";
var K=window.LSKIT,LS=window.LSUM,IA=window.LSIA,plot=window.LSPLOT;if(!K||!LS||!IA||!plot)return;
var R=String.raw,BL="#1f5fae",OR="#d9731a",GR="#0f6b55",RD="#b83a2e",GY="#667",PL="#c3d2ea";
var S=K.S,D=K.D,E=K.E,A=K.A,T=K.T,M=K.M,F=K.F,flow=K.flow,ex=Math.exp,co=Math.cos,si=Math.sin;
function g(win,cs,o){return function(){return plot(win,cs,o)}}
function L(t,m,s){return{t:t,m:m,s:s}}
function n(x){var v=Math.round(x*100)/100;return String(v===0?0:v).replace("-","−")}
function range(name,label,min,max,val,step){return[name,label,min,max,val,step]}
/* y″ + p·y′ + q·y = 0 ជាមួយ y(0) = 1 , y′(0) = 0 */
function solve(p,q){var d=p*p-4*q,r1,r2,r,a,b;
  if(d>1e-9){r1=(-p-Math.sqrt(d))/2;r2=(-p+Math.sqrt(d))/2;return{d:d,f:function(x){return(r2*ex(r1*x)-r1*ex(r2*x))/(r2-r1)},root:"r₁ = "+n(r1)+" , r₂ = "+n(r2),form:"y = C₁e^(r₁x) + C₂e^(r₂x)"}}
  if(d<-1e-9){a=-p/2;b=Math.sqrt(-d)/2;return{d:d,f:function(x){return ex(a*x)*(co(b*x)-a/b*si(b*x))},root:"r = "+n(a)+" ± "+n(b)+"i",form:"y = e^(αx)(C₁cos βx + C₂sin βx)"}}
  r=-p/2;return{d:0,f:function(x){return(1-r*x)*ex(r*x)},root:"ឫសឌុប r = "+n(r),form:"y = (C₁ + C₂x)e^(rx)"}}
/* ---- អន្តរកម្ម ---- */
IA.LAB.ode1=function(key){var hom=key!=="b";return[[range("a","a",hom?-1:0.5,2,1,0.25),range("y","y(0)",-3,5,hom?2:0,0.5)].concat(hom?[]:[range("b","b",-4,4,2,1)]),function(v){
  var a=v.a,y0=v.y,l=hom?0:v.b/a,f=function(x){return(y0-l)*ex(-a*x)+l},cs=[[f,-1,5,BL]];if(!hom)cs.push([function(){return l},-1,5,GR,1]);
  return{svg:plot([-1,5,-5,7],cs,{pt:[[0,y0]]}),out:hom?["y′ + ay = 0 , a = "+n(a),"y = "+n(y0)+"·e^("+n(-a)+"x)",a>0?"a > 0 ៖ y ខិតទៅ 0":a<0?"a < 0 ៖ |y| កើនឥតកំណត់":"a = 0 ៖ y ថេរ"]
    :["y′ + ay = b , a = "+n(a)+" , b = "+n(v.b),"ដំណោះស្រាយពិសេស y = b/a = "+n(l),"y = C·e^("+n(-a)+"x) + "+n(l)+" , C = "+n(y0-l),"x → +∞ ៖ y ខិតទៅ "+n(l)]}}]};
IA.LAB.char=function(key){var d={two:[3,2],dbl:[2,1],cx:[1,4]}[key]||[3,2];return[[range("p","p",-1,5,d[0],0.5),range("q","q",0,6,d[1],0.25)],function(v){var s=solve(v.p,v.q);
  return{svg:plot([-.5,8,-2.5,2.5],[[s.f,0,8,BL]],{pt:[[0,1]]}),out:["y″ + ("+n(v.p)+")y′ + ("+n(v.q)+")y = 0","Δ = p² − 4q = "+n(s.d),s.root,s.form,"ក្រាប ៖ y(0) = 1 , y′(0) = 0"]}}]};
function quiz(list){IA.Q.push(list);return"quiz:"+(IA.Q.length-1)}
function ia(lab,qs){return[{h:"🎮 សាកល្បង ៖ អូសគ្រាប់រំកិល",b:[{k:"ia",h:"",b:lab}]},{h:"❓ សំណួររហ័ស",b:[{k:"ia",h:"",b:quiz(qs)}]}]}

var l1=L("សញ្ញាណសមីការឌីផេរ៉ង់ស្យែលលំដាប់ទី១","5Es · Think-Pair-Share",[
 S("និយមន័យ",D(R`សមីការដែលមានអនុគមន៍មិនស្គាល់ $y$ និងដេរីវេ $y'$`),T(R`ដំណោះស្រាយ គឺអនុគមន៍ដែលផ្ទៀងផ្ទាត់សមីការ`),E(R`ផ្ទៀងថា $y=3e^{2x}$ ជាចម្លើយនៃ $y'=2y$`),A(R`$y'=6e^{2x}=2\cdot3e^{2x}=2y$ ✓`),
  F(g([-2,1.5,-6,9],[[function(x){return -2*ex(2*x)},-2,1.5,PL],[function(x){return -ex(2*x)},-2,1.5,PL],[function(x){return ex(2*x)},-2,1.5,PL],[function(x){return 3*ex(2*x)},-2,1.5,BL]],{pt:[[0,3]],lab:[[-1.9,3.2,"y = Ce²ˣ",BL]]})))
].concat(ia("ode1",[["លំដាប់នៃសមីការ $y'+y=x$ គឺ?",["$2$","$1$","$0$"],1,"ដេរីវេខ្ពស់បំផុតគឺ $y'$"],["ចម្លើយនៃ $y'=y$ គឺ?",["$e^x$","$x^2$","$\\ln x$"],0,"$(e^x)'=e^x$"]])));
var l2=L("លំដាប់ទី១ អូម៉ូសែន","រកឃើញដោយមានការណែនាំ",[
 S("ទម្រង់ និងចម្លើយ",M(R`$y'+ay=0$ ⇒ $y=Ce^{-ax}$`),E(R`$y'+2y=0$ ដែល $y(0)=3$`),A(R`$y=Ce^{-2x}$, $C=3$ ⇒ $y=3e^{-2x}$`),
  F(g([-1,3,-1,6],[[function(x){return 3*ex(-2*x)},-.4,3]],{pt:[[0,3]],lab:[[.55,3.2,"(0, 3)",RD]]})))
].concat(ia("ode1",[["ចម្លើយទូទៅនៃ $y'-4y=0$?",["$Ce^{-4x}$","$4x+C$","$Ce^{4x}$"],2,"$a=-4$"],["$y'+5y=0$, $y(0)=2$ ⇒ $y=?$",["$2e^{-5x}$","$2e^{5x}$","$5e^{-2x}$"],0,"$C=2$"]])));
var l3=L("លំដាប់ទី១ មិនអូម៉ូសែន","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("ចម្លើយទូទៅ",M(R`$y'+ay=b$ ($a\ne0$) ⇒ $y=Ce^{-ax}+\dfrac ba$`),E(R`$y'+2y=6$ ដែល $y(0)=1$`),A(R`$y=Ce^{-2x}+3$, $C=-2$ ⇒ $y=3-2e^{-2x}$`),
  F(g([-1,4,-2,5],[[function(x){return 3-2*ex(-2*x)},-.4,4],[function(){return 3},-1,4,GR,1]],{pt:[[0,1]],lab:[[2.4,3.4,"y = 3",GR]]}))),
 S("ជំហានដោះស្រាយ",T(R`ចម្លើយទូទៅ = ចម្លើយអូម៉ូសែន + ចម្លើយពិសេស`),F(flow(["y′ + 2y = 0 ⇒ Ce⁻²ˣ","ចម្លើយពិសេស y = 3","y = Ce⁻²ˣ + 3","ប្រើ y(0) រក C"])))
].concat(ia("ode1:b",[["ចម្លើយពិសេសថេរនៃ $y'+3y=12$?",["$3$","$4$","$12$"],1,"$3y=12$"],["$y'+y=5$ ៖ $x\\to+\\infty$ នោះ $y\\to$?",["$5$","$0$","$+\\infty$"],0,"$Ce^{-x}\\to0$"]])));
var l4=L("លំដាប់ទី២ ៖ សមីការសម្គាល់","5Es · Think-Pair-Share",[
 S("ទម្រង់",D(R`$y''+py'+qy=0$`),M(R`សមីការសម្គាល់ ៖ $r^2+pr+q=0$, $\Delta=p^2-4q$`),E(R`$y''-5y'+6y=0$`),A(R`$r^2-5r+6=0$ ⇒ $r=2,\ 3$`),
  F(flow(["y″ − 5y′ + 6y = 0","r² − 5r + 6 = 0","(r − 2)(r − 3) = 0","r₁ = 2 , r₂ = 3"]))),
 S("បីករណី",M(R`$\Delta>0$ ៖ ឫសពីរផ្សេងគ្នា
$\Delta=0$ ៖ ឫសឌុប
$\Delta<0$ ៖ ឫសកុំផ្លិចឆ្លាស់`),F(flow(["គណនា Δ = p² − 4q","Δ > 0 ៖ ឫសពីរ","Δ = 0 ៖ ឫសឌុប","Δ < 0 ៖ ឫសកុំផ្លិច"])))
].concat(ia("char:two",[["សមីការសម្គាល់នៃ $y''+3y'-4y=0$?",["$r^2+3r-4=0$","$r^2-3r+4=0$","$r^2+3r=0$"],0,"ជំនួស $y''\\to r^2$"],["$y''+2y'+5y=0$ ៖ $\\Delta$ ស្មើ?",["$24$","$0$","$-16$"],2,"$4-20$"]])));
var l5=L("ករណី Δ > 0","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("ឫសពីរផ្សេងគ្នា",M(R`$y=C_1e^{r_1x}+C_2e^{r_2x}$`),E(R`$y''-3y'+2y=0$, $y(0)=2$, $y'(0)=3$`),A(R`$r=1,2$ ⇒ $C_1+C_2=2$, $C_1+2C_2=3$
$y=e^x+e^{2x}$`),
  F(g([-3,1.2,-1,9],[[function(x){return ex(x)+ex(2*x)},-3,1.2]],{pt:[[0,2]],lab:[[-.6,2.8,"(0, 2)",RD]]})))
].concat(ia("char:two",[["ឫស $r=1,\\ -2$ ⇒ $y=?$",["$(C_1+C_2x)e^x$","$C_1e^x+C_2e^{-2x}$","$C_1e^{-x}+C_2e^{2x}$"],1,"ដាក់ឫសក្នុងនិទស្សន្ត"],["ចម្លើយនៃ $y''-y=0$?",["$C_1e^x+C_2e^{-x}$","$C_1\\cos x+C_2\\sin x$","$C_1x+C_2$"],0,"$r=\\pm1$"]])));
var l6=L("ករណី Δ = 0","រកឃើញដោយមានការណែនាំ",[
 S("ឫសឌុប",M(R`$y=(C_1+C_2x)e^{rx}$`),E(R`$y''-4y'+4y=0$, $y(0)=1$, $y'(0)=3$`),A(R`$r=2$ ⇒ $C_1=1$, $2C_1+C_2=3$
$y=(1+x)e^{2x}$`),
  F(g([-3,1,-1,6],[[function(x){return(1+x)*ex(2*x)},-3,1]],{pt:[[0,1],[-1,0]],lab:[[-.6,1.8,"(0, 1)",RD]]})))
].concat(ia("char:dbl",[["$y''+6y'+9y=0$ ៖ ឫសឌុប $r=?$",["$3$","$-3$","$9$"],1,"$(r+3)^2=0$"],["ឫសឌុប $r=5$ ⇒ $y=?$",["$(C_1+C_2x)e^{5x}$","$C_1e^{5x}+C_2e^{5x}$","$C_1e^{5x}$"],0,"ត្រូវមាន $x$"]])));
var l7=L("ករណី Δ < 0","រកឃើញដោយមានការណែនាំ",[
 S("ឫសកុំផ្លិច",M(R`$r=\alpha\pm i\beta$ ⇒ $y=e^{\alpha x}\big(C_1\cos\beta x+C_2\sin\beta x\big)$`),E(R`$y''+2y'+5y=0$`),A(R`$r=-1\pm2i$ ⇒ $y=e^{-x}(C_1\cos2x+C_2\sin2x)$`),
  F(g([-.3,5,-1.2,1.2],[[function(x){return ex(-x/2)*co(4*x)},0,5],[function(x){return ex(-x/2)},0,5,GY,1],[function(x){return -ex(-x/2)},0,5,GY,1]],{pt:[[0,1]],lab:[[1.4,.75,"±eᵅˣ",GY]]})))
].concat(ia("char:cx",[["ចម្លើយនៃ $y''+9y=0$?",["$C_1e^{3x}+C_2e^{-3x}$","$C_1\\cos3x+C_2\\sin3x$","$(C_1+C_2x)e^{3x}$"],1,"$r=\\pm3i$"],["$r=2\\pm i$ ⇒ $y=?$",["$e^{2x}(C_1\\cos x+C_2\\sin x)$","$e^{x}(C_1\\cos 2x+C_2\\sin 2x)$","$C_1e^{2x}+C_2e^{x}$"],0,"$\\alpha=2,\\ \\beta=1$"]])));
var l8=L("លំដាប់ទី២ មិនអូម៉ូសែន","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("វិធីដោះស្រាយ",M(R`$y''+py'+qy=f(x)$ ⇒ $y=y_h+y_p$`),T(R`$y_p$ មានទម្រង់ដូច $f(x)$ ៖ ចំនួនថេរ ឬ ពហុធា`),F(flow(["ដោះអូម៉ូសែន រក y_h","ទាយទម្រង់ y_p","ជំនួសរកមេគុណ","y = y_h + y_p"]))),
 S("ឧទាហរណ៍",E(R`$y''-3y'+2y=2x$`),A(R`$y_p=ax+b$ ⇒ $-3a+2ax+2b=2x$ ⇒ $a=1,\ b=\dfrac32$
$y=C_1e^x+C_2e^{2x}+x+\dfrac32$`),
  F(g([-3,2,-2,7],[[function(x){return x+1.5},-3,2,GR,1],[function(x){return x+1.5-.5*ex(x)+.2*ex(2*x)},-3,2,BL]],{lab:[[-2.8,2,"y = x + 3/2",GR]]})))
].concat([{h:"❓ សំណួររហ័ស",b:[{k:"ia",h:"",b:quiz([["ចម្លើយពិសេសថេរនៃ $y''+4y=8$?",["$8$","$4$","$2$"],2,"$4y=8$"],["$f(x)=x^2$ ៖ គួរតាង $y_p=?$",["$ax^2+bx+c$","$ax^2$","$ae^{x}$"],0,"ពហុធាដឺក្រេ ២ ពេញ"]])}]}]));
LS[12].push({ch:6,t:"សមីការឌីផេរ៉ង់ស្យែល",ls:[l1,l2,l3,l4,l5,l6,l7,l8]});
})();
