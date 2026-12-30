/* 🎞️ ថ្នាក់ទី១២ · ជំពូកទី៥ អាំងតេក្រាល ៖ ស្លាយសង្ខេប + ក្រាប + អន្តរកម្ម · ផ្ទុកបន្ទាប់ពី lsd12.js (LSPLOT) */
(function(){
"use strict";
var K=window.LSKIT,LS=window.LSUM,IA=window.LSIA,plot=window.LSPLOT;if(!K||!LS||!IA||!plot)return;
var R=String.raw,BL="#1f5fae",OR="#d9731a",GR="#0f6b55",RD="#b83a2e",GY="#667";
var S=K.S,D=K.D,E=K.E,A=K.A,T=K.T,M=K.M,F=K.F,flow=K.flow;
function g(win,cs,o){return function(){return plot(win,cs,o)}}
function L(t,m,s){return{t:t,m:m,s:s}}
function n(x){var v=Math.round(x*1000)/1000;return String(v===0?0:v).replace("-","−")}
function sq(x){return x*x}
function id(x){return x}
function range(name,label,min,max,val,step){return[name,label,min,max,val,step]}
/* ---- អន្តរកម្ម ---- */
IA.LAB.fam=function(){return[[range("c","c",-3,5,1,0.5),range("x","x₀",-2,2,1,0.1)],function(v){var c=v.c,a=v.x,cs=[-3,-1,1,3,5].map(function(k){return[function(x){return x*x+k},-3,3,"#c3d2ea"]});
  cs.push([function(x){return x*x+c},-3,3,BL],[function(x){return a*a+c+2*a*(x-a)},-3,3,OR]);
  return{svg:plot([-3,3,-4,10],cs,{pt:[[a,a*a+c]]}),out:["F(x) = x² + c , c = "+n(c),"មេគុណបន្ទាត់ប៉ះត្រង់ x₀ = "+n(2*a),"c ប្ដូរ ៖ ក្រាបរំកិលឡើងចុះ តែមេគុណមិនប្ដូរ"]}}]};
IA.LAB.riemann=function(){return[[range("n","n (ចំនួនចតុកោណ)",1,40,4,1)],function(v){var h=2/v.n,s=0,rs=[],i,y;for(i=0;i<v.n;i++){y=sq((i+.5)*h);s+=y*h;rs.push([i*h,(i+1)*h,y])}
  return{svg:plot([-.4,2.5,-.5,4.5],[[sq,-.4,2.2,BL]],{rect:rs,xt:[[2,"2"]],yt:[[4,"4"]]}),out:["ក្រោម y = x² ពី 0 ដល់ 2","ផលបូកផ្ទៃចតុកោណ ≈ "+n(s),"តម្លៃពិត = 8/3 ≈ 2.667","លម្អៀង ≈ "+n(Math.abs(8/3-s))]}}]};
IA.LAB.under=function(){return[[range("b","b",-2,3,2,0.5)],function(v){var b=v.b,f=function(x){return x},I=b*b/2;
  return{svg:plot([-3,4,-3,4],[[f,-3,4,BL]],{fill:[[f,Math.min(0,b),Math.max(0,b)]],pt:[[b,b]]}),out:["f(x) = x","អាំងតេក្រាលពី 0 ដល់ b = b²/2 = "+n(I),b<0?"b < 0 ៖ ប្ដូរព្រំដែន សញ្ញាប្ដូរពីរដង ⇒ វិជ្ជមាន":"b ≥ 0 ៖ ស្មើផ្ទៃត្រីកោណ"]}}]};
IA.LAB.between=function(){return[[range("m","m",0.5,3,2,0.5)],function(v){var m=v.m,l=function(x){return m*x};
  return{svg:plot([-.5,3.5,-1,9.5],[[sq,-.5,3.2,BL],[l,-.3,3.2,OR]],{fill:[[l,0,m,null,sq]],pt:[[0,0],[m,m*m]]}),out:["ចន្លោះ y = "+n(m)+"x និង y = x²","ប្រសព្វត្រង់ x = 0 និង x = "+n(m),"ផ្ទៃក្រឡា = m³/6 ≈ "+n(m*m*m/6)]}}]};
IA.LAB.vol=function(){return[[range("b","b",1,6,4,0.5)],function(v){var b=v.b,f=Math.sqrt,h=function(x){return -Math.sqrt(x)};
  return{svg:plot([-.5,7,-3,3],[[f,0,6,BL],[h,0,6,BL,1]],{fill:[[f,0,b,null,h]],seg:[[b,-f(b),b,f(b),OR]],xt:[[b,"b"]]}),out:["បង្វិល y = √x ជុំវិញអ័ក្ស x ពី 0 ដល់ b = "+n(b),"V = π∫x dx = πb²/2","V ≈ "+n(Math.PI*b*b/2)+" ឯកតាមាឌ"]}}]};
/* ព្រីមីទីវ F និងអនុគមន៍ f ៖ មេគុណបន្ទាត់ប៉ះនៃ F ស្មើ f(x₀) */
var CHK={
 cos:[Math.cos,Math.sin,[-7,7,-2.5,2.5],-6,6,1,"f = cos x · F = sin x"],
 sub:[function(x){return 2*x*Math.pow(x*x+1,3)},function(x){return Math.pow(x*x+1,4)/4},[-1.5,1.5,-12,12],-1,1,0.5,"f = 2x(x² + 1)³ · F = (x² + 1)⁴/4"],
 parts:[function(x){return x*Math.exp(x)},function(x){return(x-1)*Math.exp(x)},[-4,2,-3,8],-3,1.4,0.5,"f = x·eˣ · F = (x − 1)eˣ"],
 rat:[function(x){return x>-1?(2*x+3)/(x+1):NaN},function(x){return x>-1?2*x+Math.log(x+1):NaN},[-1.5,5,-4,13],-0.5,4,1,"f = (2x + 3)/(x + 1) · F = 2x + ln(x + 1)"]
};
IA.LAB.chk=function(key){var q=CHK[key];return[[range("x","x₀",q[3],q[4],q[5],0.1)],function(v){var a=v.x,y=q[1](a),m=q[0](a),w=q[2];
  return{svg:plot(w,[[q[0],w[0]+.02,w[1],BL],[q[1],w[0]+.02,w[1],GR,1],[function(x){return y+m*(x-a)},w[0],w[1],OR]],{pt:[[a,y],[a,m,BL]]}),
   out:[q[6],"x₀ = "+n(a),"f(x₀) = "+n(m),"មេគុណបន្ទាត់ប៉ះនៃ F ត្រង់ x₀ = "+n(m),"✅ ស្មើគ្នា ព្រោះ F′ = f"]}}]};
function quiz(list){IA.Q.push(list);return"quiz:"+(IA.Q.length-1)}
function ia(lab,qs){return[{h:"🎮 សាកល្បង ៖ អូសគ្រាប់រំកិល",b:[{k:"ia",h:"",b:lab}]},{h:"❓ សំណួររហ័ស",b:[{k:"ia",h:"",b:quiz(qs)}]}]}

var l1=L("ព្រីមីទីវ","5Es · Think-Pair-Share",[
 S("និយមន័យ",D(R`$F$ ជាព្រីមីទីវនៃ $f$ ⇔ $F'(x)=f(x)$`),M(R`ព្រីមីទីវទាំងអស់ ៖ $F(x)+c$`),E(R`$f(x)=2x$ ហើយ $F(1)=3$`),A(R`$F(x)=x^2+c$, $1+c=3$ ⇒ $F(x)=x^2+2$`),
  F(g([-3,3,-3,9],[[function(x){return x*x-2},-3,3,GY,1],[sq,-3,3,GY,1],[function(x){return x*x+2},-3,3]],{pt:[[1,3]],lab:[[1.8,2,"(1, 3)",RD]]}),"ក្រុមខ្សែកោង y = x² + c"))
].concat(ia("fam",[["ព្រីមីទីវនៃ $3x^2$ គឺ?",["$6x+c$","$x^3+c$","$3x^3+c$"],1,"$(x^3)'=3x^2$"],["$F$ និង $G$ ជាព្រីមីទីវនៃ $f$ ៖ $F-G$ ជា?",["ចំនួនថេរ","អនុគមន៍ $f$","សូន្យជានិច្ច"],0,"$(F-G)'=0$"]])));
var l2=L("រូបមន្តគ្រឹះអាំងតេក្រាលមិនកំណត់","រកឃើញដោយមានការណែនាំ",[
 S("ស្វ័យគុណ អិចស្ប៉ូណង់ស្យែល",M(R`$\displaystyle\int x^n\,dx=\frac{x^{n+1}}{n+1}+c\ (n\ne-1)$
$\displaystyle\int\frac{dx}{x}=\ln|x|+c$ · $\displaystyle\int e^x\,dx=e^x+c$`),E(R`$\displaystyle\int(3x^2+2x)\,dx$`),A(R`$x^3+x^2+c$`),
  F(flow(["∫(3x² + 2x) dx","= 3·x³/3 + 2·x²/2 + c","= x³ + x² + c","ផ្ទៀងដោយធ្វើដេរីវេ"]))),
 S("ត្រីកោណមាត្រ",M(R`$\displaystyle\int\cos x\,dx=\sin x+c$ · $\displaystyle\int\sin x\,dx=-\cos x+c$
$\displaystyle\int\frac{dx}{\cos^2x}=\tan x+c$`),E(R`$\displaystyle\int\cos 3x\,dx$`),A(R`$\dfrac13\sin3x+c$`),
  F(g([-7,7,-2,2],[[Math.cos,-7,7],[Math.sin,-7,7,OR]],{lab:[[-1.2,1.5,"f = cos x",BL],[2.6,1.5,"F = sin x",OR]]})))
].concat(ia("chk:cos",[["$\\displaystyle\\int x^4\\,dx=?$",["$4x^3+c$","$x^5+c$","$\\dfrac{x^5}{5}+c$"],2,"$n=4$"],["$\\displaystyle\\int\\sin x\\,dx=?$",["$-\\cos x+c$","$\\cos x+c$","$-\\sin x+c$"],0,"$(-\\cos x)'=\\sin x$"]])));
var l3=L("អាំងតេក្រាលដោយប្រើអថេរជំនួយ","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("វិធីប្ដូរអថេរ",M(R`តាង $u=g(x)$, $du=g'(x)\,dx$
$\displaystyle\int f(g(x))g'(x)\,dx=\int f(u)\,du$`),E(R`$\displaystyle\int 2x(x^2+1)^3\,dx$`),A(R`$\dfrac{(x^2+1)^4}{4}+c$`),
  F(flow(["u = x² + 1","du = 2x dx","∫u³ du = u⁴/4 + c","= (x² + 1)⁴/4 + c"])))
].concat(ia("chk:sub",[["$\\displaystyle\\int e^{2x}dx=?$",["$2e^{2x}+c$","$\\dfrac12e^{2x}+c$","$e^{2x}+c$"],1,"$u=2x$"],["$\\displaystyle\\int\\frac{2x}{x^2+3}dx=?$",["$\\ln(x^2+3)+c$","$\\dfrac{1}{x^2+3}+c$","$2\\ln x+c$"],0,"$du=2x\\,dx$"]])));
var l4=L("អាំងតេក្រាលដោយផ្នែក","រកឃើញដោយមានការណែនាំ",[
 S("រូបមន្ត",M(R`$\displaystyle\int u\,dv=uv-\int v\,du$`),T(R`ជ្រើស $u$ តាមលំដាប់ ៖ លោការីត → ពហុធា → អិចស្ប៉ូ ឬ ត្រីកោណមាត្រ`),E(R`$\displaystyle\int xe^x\,dx$`),A(R`$u=x,\ dv=e^xdx$ ⇒ $(x-1)e^x+c$`),
  F(flow(["u = x ⇒ du = dx","dv = eˣ dx ⇒ v = eˣ","x·eˣ − ∫eˣ dx","= (x − 1)eˣ + c"])))
].concat(ia("chk:parts",[["ក្នុង $\\int x\\ln x\\,dx$ គួរតាង $u=?$",["$x$","$\\ln x$","$dx$"],1,"លោការីតមុនគេ"],["$\\displaystyle\\int\\ln x\\,dx=?$",["$x\\ln x-x+c$","$\\dfrac1x+c$","$x\\ln x+c$"],0,"$u=\\ln x,\\ dv=dx$"]])));
var l5=L("អាំងតេក្រាលអនុគមន៍សនិទាន","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("ចែកពហុធា",T(R`បើដឺក្រេភាគយក ≥ ដឺក្រេភាគបែង ត្រូវចែកពហុធាមុន`),E(R`$\displaystyle\int\frac{2x+3}{x+1}\,dx$`),A(R`$\displaystyle\int\left(2+\frac1{x+1}\right)dx=2x+\ln|x+1|+c$`),
  F(flow(["(2x + 3)/(x + 1)","= 2 + 1/(x + 1)","∫ = 2x + ln|x + 1| + c"]))),
 S("បំបែកជាប្រភាគងាយ",M(R`$\dfrac{1}{x^2-1}=\dfrac12\left(\dfrac1{x-1}-\dfrac1{x+1}\right)$`),E(R`$\displaystyle\int\frac{dx}{x^2-1}$`),A(R`$\dfrac12\ln\left|\dfrac{x-1}{x+1}\right|+c$`),
  F(flow(["x² − 1 = (x − 1)(x + 1)","A/(x − 1) + B/(x + 1)","A = 1/2 , B = −1/2"])))
].concat(ia("chk:rat",[["$\\displaystyle\\int\\frac{dx}{x+5}=?$",["$\\ln|x+5|+c$","$\\dfrac{-1}{(x+5)^2}+c$","$\\ln|x|+5+c$"],0,"$u=x+5$"],["$\\dfrac{x+2}{x+1}$ ស្មើ?",["$1+\\dfrac{2}{x+1}$","$1+\\dfrac{1}{x+1}$","$2$"],1,"$x+2=(x+1)+1$"]])));
var l6=L("អាំងតេក្រាលកំណត់","5Es · Think-Pair-Share",[
 S("និយមន័យ",D(R`$\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$`),E(R`$\displaystyle\int_0^2x^2\,dx$`),A(R`$\left[\dfrac{x^3}{3}\right]_0^2=\dfrac83$`),
  F(g([-.4,2.5,-.5,4.5],[[sq,-.4,2.2]],{fill:[[sq,0,2]],xt:[[2,"2"]],yt:[[4,"4"]]}))),
 S("លក្ខណៈ",M(R`$\displaystyle\int_a^a f=0$ · $\displaystyle\int_b^a f=-\int_a^b f$
$\displaystyle\int_a^c f=\int_a^b f+\int_b^c f$`),E(R`$\displaystyle\int_0^3 f=7,\ \int_0^1 f=2$, រក $\displaystyle\int_1^3 f$`),A(R`$7-2=5$`),
  F(g([-.5,4,-.5,4],[[function(x){return 2+Math.sin(x*1.6)},0,3.5]],{fill:[[function(x){return 2+Math.sin(x*1.6)},0,1],[function(x){return 2+Math.sin(x*1.6)},1,3,"rgba(217,115,26,.28)"]],xt:[[1,"b"],[3,"c"]],lab:[[.15,.3,"a",GY]]})))
].concat(ia("riemann",[["$\\displaystyle\\int_1^3 2x\\,dx=?$",["$4$","$6$","$8$"],2,"$[x^2]_1^3=9-1$"],["$\\displaystyle\\int_2^2 f(x)\\,dx=?$",["$0$","$2$","$f(2)$"],0,"ព្រំដែនស្មើគ្នា"]])));
var l7=L("ផ្ទៃក្រឡាតាមអាំងតេក្រាលកំណត់","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("រូបមន្ត",M(R`ផ្ទៃក្រឡាចន្លោះ $f\ge g$ លើ $[a,b]$ ៖ $\displaystyle S=\int_a^b\big(f(x)-g(x)\big)dx$
ក្រាបនៅក្រោមអ័ក្ស $x$ ៖ យក $|f|$`),E(R`ចន្លោះ $y=x$ និង $y=x^2$`),A(R`$\displaystyle\int_0^1(x-x^2)\,dx=\frac16$`),
  F(g([-.4,1.6,-.2,1.6],[[sq,-.4,1.3],[id,-.2,1.5,OR]],{fill:[[id,0,1,null,sq]],pt:[[0,0],[1,1]],xt:[[1,"1"]],yt:[[1,"1"]]})))
].concat(ia("between",[["ផ្ទៃចន្លោះ $y=2$ និង $y=0$ លើ $[0,3]$?",["$5$","$6$","$3$"],1,"ចតុកោណ $2\\times3$"],["បើ $f\\le0$ លើ $[a,b]$ ផ្ទៃក្រឡាស្មើ?",["$-\\displaystyle\\int_a^b f$","$\\displaystyle\\int_a^b f$","$0$"],0,"ផ្ទៃត្រូវវិជ្ជមាន"]])));
var l8=L("មាឌសូលីត","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("មាឌសូលីតបរិវត្ត",M(R`បង្វិលជុំវិញអ័ក្ស $x$ ៖ $\displaystyle V=\pi\int_a^b\big[f(x)\big]^2dx$`),E(R`$y=\sqrt x$ លើ $[0,4]$`),A(R`$\displaystyle V=\pi\int_0^4x\,dx=8\pi$`),
  F(g([-.5,5,-3,3],[[Math.sqrt,0,4.5],[function(x){return -Math.sqrt(x)},0,4.5,BL,1]],{fill:[[Math.sqrt,0,4,null,function(x){return -Math.sqrt(x)}]],seg:[[4,-2,4,2,OR]],xt:[[4,"4"]],yt:[[2,"2"],[-2,"−2"]]})))
].concat(ia("vol",[["បង្វិល $y=2$ លើ $[0,3]$ បានមាឌ?",["$6\\pi$","$12\\pi$","$18\\pi$"],1,"ស៊ីឡាំង $\\pi\\cdot2^2\\cdot3$"],["រូបមន្តមាឌប្រើ?",["$[f(x)]^2$","$f(x)$","$f'(x)$"],0,"ផ្ទៃថាស $\\pi r^2$"]])));
LS[12].push({ch:5,t:"អាំងតេក្រាល",ls:[l1,l2,l3,l4,l5,l6,l7,l8]});
})();
