/* 🎞️ ថ្នាក់ទី១២ · ជំពូកទី៤ អនុគមន៍ ៖ ស្លាយសង្ខេប + ក្រាប + អន្តរកម្ម · ផ្ទុកបន្ទាប់ពី lsd12.js (LSPLOT) */
(function(){
"use strict";
var K=window.LSKIT,LS=window.LSUM,IA=window.LSIA,plot=window.LSPLOT;if(!K||!LS||!IA||!plot)return;
var R=String.raw,BL="#1f5fae",OR="#d9731a",GR="#0f6b55",RD="#b83a2e",GY="#667";
var S=K.S,D=K.D,E=K.E,A=K.A,T=K.T,M=K.M,F=K.F,flow=K.flow;
function g(win,cs,o){return function(){return plot(win,cs,o)}}
function L(t,m,s){return{t:t,m:m,s:s}}
function n(x){var v=Math.round(x*100)/100;return String(v===0?0:v).replace("-","−")}
function rat(x){return x+2/(x-1)}
function rat2(x){return(x*x+1)/(x*x-4)}
/* ខ្សែកោងមានអាស៊ីមតូតឈរ ៖ គូរជាបំណែក */
function parts(f,cuts,lo,hi,col){var p=[lo].concat(cuts,[hi]),out=[],i;for(i=0;i<p.length-1;i++)out.push([f,p[i]+(i?.02:0),p[i+1]-(i<p.length-2?.02:0),col||BL]);return out}
var RW=[-5,7,-8,10];
/* ---- អន្តរកម្ម ---- */
function range(name,label,min,max,val,step){return[name,label,min,max,val,step]}
IA.LAB.rat=function(){return[[range("a","a",-6,6,2,1)],function(v){var a=v.a,f=function(x){return x+a/(x-1)};
  return{svg:plot(RW,parts(f,[1],-5,7).concat([[function(x){return x},-5,7,GY,1]]),{seg:[[1,-8,1,10,GY,1]]}),
   out:["y = x + a/(x − 1) , a = "+n(a),a?"អាស៊ីមតូតឈរ x = 1 · ទ្រេត y = x":"a = 0 ៖ បន្ទាត់ y = x មានរន្ធត្រង់ x = 1",
    a>0?"បរមាពីរ ត្រង់ x = 1 ± "+n(Math.sqrt(a)):a<0?"កើនជានិច្ចលើចន្លោះនីមួយៗ":""]}}]};
IA.LAB.hline=function(){return[[range("k","k",-6,9,4,0.5)],function(v){var k=v.k,d=(k+1)*(k+1)-4*(k+2),pts=[],s;
  if(d>1e-9)s=[(k+1-Math.sqrt(d))/2,(k+1+Math.sqrt(d))/2];else if(d>-1e-9)s=[(k+1)/2];else s=[];s.forEach(function(x){pts.push([x,k])});
  return{svg:plot(RW,parts(rat,[1],-5,7).concat([[function(){return k},-5,7,OR]]),{pt:pts,seg:[[1,-8,1,10,GY,1]]}),
   out:["f(x) = x + 2/(x − 1) និង y = "+n(k),"ចំនួនឫសនៃ f(x) = k ៖ "+s.length,s.length?"x ≈ "+s.map(n).join(" ; "):"ខ្សែកោងមិនកាត់បន្ទាត់"]}}]};
function ptlab(f,df,win,lo,hi,val,name){return function(){return[[range("x","x₀",lo,hi,val,0.1)],function(v){var a=v.x,y=f(a),m=df(a);
  return{svg:plot(win,[[f,win[0]+.02,win[1],BL],[function(x){return y+m*(x-a)},win[0],win[1],OR]],{pt:[[a,y]]}),
   out:[name,"x₀ = "+n(a)+" · y = "+n(y),"មេគុណប្រាប់ទិសបន្ទាត់ប៉ះ = "+n(m),Math.abs(m)<.04?"➡️ បន្ទាត់ប៉ះដេក (បរមា)":m>0?"📈 កើន":"📉 ចុះ"]}}]}}
IA.LAB.xex=ptlab(function(x){return x*Math.exp(x)},function(x){return(x+1)*Math.exp(x)},[-5,2,-2,6],-4,1.3,-1,"y = x·eˣ");
IA.LAB.lnx=ptlab(function(x){return x>0?Math.log(x)/x:NaN},function(x){return(1-Math.log(x))/(x*x)},[0,10,-1,1],0.6,9,2.7,"y = ln x / x");
IA.LAB.base=function(){return[[range("a","a (គោល)",0.2,4,2,0.1)],function(v){var a=v.a;
  return{svg:plot([-4,4,-1,8],[[function(x){return Math.pow(a,x)},-4,4,BL]],{pt:[[0,1],[1,a]]}),
   out:["y = a^x , a = "+n(a),"កាត់ (0 , 1) និង (1 , "+n(a)+")",Math.abs(a-1)<1e-9?"a = 1 ៖ អនុគមន៍ថេរ":a>1?"📈 a > 1 ៖ កើន":"📉 0 < a < 1 ៖ ចុះ"]}}]};
IA.LAB.half=function(){return[[range("T","T (ឆ្នាំ)",2,8,5,1),range("t","t (ឆ្នាំ)",0,20,10,1)],function(v){var f=function(t){return 80*Math.pow(.5,t/v.T)},y=f(v.t);
  return{svg:plot([0,21,0,90],[[f,0,20,BL]],{pt:[[v.t,y]],seg:[[v.t,0,v.t,y,GY,1],[0,y,v.t,y,GY,1]],xt:[[v.T,"T"],[20,"20"]],yt:[[40,"40"],[80,"80"]],xl:"t",yl:"N"}),
   out:["N₀ = 80 ក្រាម · ពាក់កណ្ដាលជីវិត T = "+v.T+" ឆ្នាំ","N("+v.t+") ≈ "+n(y)+" ក្រាម","ចំនួនវដ្ត t/T ≈ "+n(v.t/v.T)]}}]};
IA.LAB.money=function(){return[[range("r","r (% ក្នុងមួយឆ្នាំ)",1,12,5,1),range("t","t (ឆ្នាំ)",0,30,10,1)],function(v){var r=v.r/100,f=function(t){return 1000*Math.pow(1+r,t)},y=f(v.t),top=Math.max(2500,f(30));
  return{svg:plot([0,32,0,top*1.08],[[f,0,30,BL]],{pt:[[v.t,y]],seg:[[0,2000,30,2000,OR,1]],yt:[[1000,"1k"],[2000,"2k"]],xt:[[30,"30"]],xl:"t",yl:"A"}),
   out:["ប្រាក់ដើម 1000 $ · ការប្រាក់សមាស","A = 1000(1 + "+n(r)+")^"+v.t+" ≈ "+n(y)+" $","ប្រាក់កើនទ្វេដងក្រោយ ≈ "+n(Math.log(2)/Math.log(1+r))+" ឆ្នាំ"]}}]};
function quiz(list){IA.Q.push(list);return"quiz:"+(IA.Q.length-1)}
function ia(lab,qs){return[{h:"🎮 សាកល្បង ៖ អូសគ្រាប់រំកិល",b:[{k:"ia",h:"",b:lab}]},{h:"❓ សំណួររហ័ស",b:[{k:"ia",h:"",b:quiz(qs)}]}]}

var l1=L("អនុគមន៍ y = (ax² + bx + c)/(dx + e)","5Es · ក្រុមសហការ",[
 S("អាស៊ីមតូត",M(R`ចែកពហុធា ៖ $y=px+q+\dfrac{r}{dx+e}$
- ឈរ ៖ $x=-\dfrac ed$
- ទ្រេត ៖ $y=px+q$`),E(R`$y=\dfrac{x^2-x+2}{x-1}$`),A(R`$y=x+\dfrac{2}{x-1}$ ⇒ $x=1$ និង $y=x$`),
  F(g(RW,parts(rat,[1],-5,7).concat([[function(x){return x},-5,7,GY,1]]),{seg:[[1,-8,1,10,GY,1]],xt:[[1,"1"]],lab:[[5.2,3.6,"y = x",GY]]}))),
 S("អថេរភាព",T(R`- ដែនកំណត់ · លីមីត · អាស៊ីមតូត
- ដេរីវេ និងសញ្ញា
- តារាងអថេរភាព រួចសង់ក្រាប`),E(R`$y=x+\dfrac{2}{x-1}$`),A(R`$y'=1-\dfrac{2}{(x-1)^2}=0$ ⇒ $x=1\pm\sqrt2$
បរមាធៀប $1-2\sqrt2$ · អប្បបរមាធៀប $1+2\sqrt2$`),
  F(g(RW,parts(rat,[1],-5,7),{seg:[[1,-8,1,10,GY,1]],pt:[[1-Math.SQRT2,1-2*Math.SQRT2],[1+Math.SQRT2,1+2*Math.SQRT2]]})))
].concat(ia("rat",[["អាស៊ីមតូតឈរនៃ $y=\\dfrac{x^2+1}{x-3}$?",["$x=-3$","$y=3$","$x=3$"],2,"ភាគបែង $=0$"],["$y=2x+1+\\dfrac{4}{x}$ មានអាស៊ីមតូតទ្រេត?",["$y=2x+1$","$y=4x$","$y=1$"],0,"$\\dfrac4x\\to0$"]])));
var l2=L("អនុគមន៍ y = (ax² + bx + c)/(dx² + ex + f)","5Es · ក្រុមសហការ",[
 S("ដែនកំណត់ និងអាស៊ីមតូត",M(R`ឈរ ៖ ឫសនៃភាគបែង (ដែលភាគយកមិនសូន្យ)
ដេក ៖ $y=\dfrac ad$`),E(R`$y=\dfrac{x^2+1}{x^2-4}$`),A(R`$x=-2,\ x=2$ · $y=1$`),
  F(g([-7,7,-5,6],parts(rat2,[-2,2],-7,7),{seg:[[-2,-5,-2,6,GY,1],[2,-5,2,6,GY,1],[-7,1,7,1,GY,1]],xt:[[-2,"−2"],[2,"2"]],yt:[[1,"1"]]}))),
 S("ដេរីវេ និងបរមា",T(R`$y'$ មានភាគបែងវិជ្ជមាន ដូច្នេះសិក្សាសញ្ញាភាគយក`),E(R`$y=\dfrac{x^2+1}{x^2-4}$`),A(R`$y'=\dfrac{-10x}{(x^2-4)^2}$ ⇒ បរមាធៀបត្រង់ $x=0$ គឺ $-\dfrac14$`),
  F(flow(["x < 0 ៖ y′ > 0 ⇒ កើន","x = 0 ៖ y = −1/4","x > 0 ៖ y′ < 0 ⇒ ចុះ","(លើកលែង x = ±2)"])))
].concat(ia("rat",[["អាស៊ីមតូតដេកនៃ $y=\\dfrac{3x^2-1}{x^2+x+5}$?",["$y=1$","$y=3$","$y=0$"],1,"$\\dfrac ad=3$"],["ដែនកំណត់នៃ $y=\\dfrac{x}{x^2-9}$ ដកចេញ?",["$\\pm3$","$9$","$0$"],0,"$x^2-9=0$"]])));
var l3=L("ដោះស្រាយវិសមីការដោយប្រើក្រាប","Think-Pair-Share",[
 S("គោលការណ៍",D(R`$f(x)>k$ ៖ យក $x$ ដែលក្រាបនៅ**លើ**បន្ទាត់ $y=k$`.replace(/\*\*/g,"")),E(R`$x+\dfrac{2}{x-1}>4$`),A(R`ប្រសព្វត្រង់ $x=2,\ x=3$ ⇒ $(1,2)\cup(3,+\infty)$`),
  F(g(RW,parts(rat,[1],-5,7).concat([[function(){return 4},-5,7,OR]]),{seg:[[1,-8,1,10,GY,1]],pt:[[2,4],[3,4]],xt:[[1,"1"],[2,"2"],[3,"3"]],yt:[[4,"4"]]})))
].concat(ia("hline",[["$f(x)<k$ គឺយកផ្នែកក្រាបនៅ?",["លើបន្ទាត់ $y=k$","ក្រោមបន្ទាត់ $y=k$","ខាងឆ្វេង"],1,"តូចជាង = ទាបជាង"],["ឫសនៃ $f(x)=k$ គឺ?",["អាប់ស៊ីសចំណុចប្រសព្វ","អរដោនេចំណុចប្រសព្វ","អាស៊ីមតូត"],0,"អានតម្លៃ $x$"]])));
var l4=L("អនុគមន៍អិចស្ប៉ូណង់ស្យែល","5Es · Think-Pair-Share",[
 S("និយមន័យ និងលក្ខណៈ",D(R`$y=a^x\ (a>0,\ a\ne1)$ · ដែន $\mathbb R$ · $y>0$`),M(R`$a>1$ កើន · $0<a<1$ ចុះ
$a^u=a^v\iff u=v$`),E(R`$2^{x+1}=8$`),A(R`$x+1=3$ ⇒ $x=2$`),
  F(g([-4,4,-1,8],[[function(x){return Math.pow(2,x)},-4,4],[function(x){return Math.pow(.5,x)},-4,4,OR]],{pt:[[0,1]],yt:[[1,"1"]],lab:[[2.9,6,"2ˣ",BL],[-2.9,6,"(1/2)ˣ",OR]]})))
].concat(ia("base",[["$y=(0.7)^x$ ជាអនុគមន៍?",["កើន","ថេរ","ចុះ"],2,"$0<a<1$"],["$3^{2x}=81$ ⇒ $x=?$",["$2$","$4$","$27$"],0,"$81=3^4$"]])));
var l5=L("សិក្សាអនុគមន៍អិចស្ប៉ូណង់ស្យែល","រកឃើញដោយមានការណែនាំ",[
 S("លីមីតត្រូវចាំ",M(R`$\displaystyle\lim_{x\to-\infty}xe^x=0$ · $\displaystyle\lim_{x\to+\infty}\frac{e^x}{x}=+\infty$
$(e^u)'=u'e^u$`),E(R`$y=xe^x$`),A(R`$y'=(x+1)e^x$ ⇒ អប្បបរមា $y(-1)=-\dfrac1e$`),
  F(g([-5,2,-2,6],[[function(x){return x*Math.exp(x)},-5,2]],{pt:[[-1,-1/Math.E]],lab:[[-1,.55,"x = −1",RD],[-3.4,1.5,"អាស៊ីមតូត y = 0",GY]]})))
].concat(ia("xex",[["$\\displaystyle\\lim_{x\\to-\\infty}xe^x=?$",["$-\\infty$","$0$","$1$"],1,"$e^x$ ខិតទៅ $0$ លឿនជាង"],["$(xe^x)'=?$",["$(x+1)e^x$","$e^x$","$xe^x$"],0,"ដេរីវេផលគុណ"]])));
var l6=L("អនុវត្តន៍អនុគមន៍អិចស្ប៉ូណង់ស្យែល","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("កំណើន និងតំហាយ",M(R`$N(t)=N_0e^{kt}$ ($k>0$ កើន · $k<0$ ថយ)
ពាក់កណ្ដាលជីវិត ៖ $N(t)=N_0\left(\dfrac12\right)^{t/T}$`),E(R`$N_0=80$ ក្រាម, $T=5$ ឆ្នាំ, រក $N(10)$`),A(R`$80\left(\dfrac12\right)^2=20$ ក្រាម`),
  F(g([0,21,0,90],[[function(t){return 80*Math.pow(.5,t/5)},0,20]],{pt:[[0,80],[5,40],[10,20]],xt:[[5,"5"],[10,"10"]],yt:[[20,"20"],[40,"40"],[80,"80"]],xl:"t",yl:"N"})))
].concat(ia("half",[["ក្រោយ $3T$ នៅសល់ប៉ុន្មានភាគ?",["$\\dfrac13$","$\\dfrac16$","$\\dfrac18$"],2,"$\\left(\\dfrac12\\right)^3$"],["$N=N_0e^{kt}$ ជាមួយ $k>0$ គឺ?",["កំណើន","តំហាយ","ថេរ"],0,"អនុគមន៍កើន"]])));
var l7=L("សិក្សាអនុគមន៍លោការីតនេពែ","5Es · Think-Pair-Share",[
 S("លក្ខណៈ",D(R`$y=\ln x$ · ដែន $(0,+\infty)$ · កើន · $\ln1=0$ · $\ln e=1$`),M(R`$(\ln u)'=\dfrac{u'}{u}$ · $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=0$ · $\displaystyle\lim_{x\to0^+}x\ln x=0$`),E(R`$y=\dfrac{\ln x}{x}$`),A(R`$y'=\dfrac{1-\ln x}{x^2}$ ⇒ អតិបរមា $\dfrac1e$ ត្រង់ $x=e$`),
  F(g([0,10,-1,1],[[function(x){return Math.log(x)/x},.05,10]],{pt:[[Math.E,1/Math.E]],seg:[[Math.E,0,Math.E,1/Math.E,GY,1]],xt:[[1,"1"],[Math.E,"e"]]})))
].concat(ia("lnx",[["ដែនកំណត់នៃ $\\ln(x-2)$?",["$x\\ge2$","$x>2$","$\\mathbb R$"],1,"ក្នុង $\\ln$ ត្រូវវិជ្ជមាន"],["$\\ln e^3=?$",["$3$","$e^3$","$1$"],0,"$\\ln e^u=u$"]])));
var l8=L("អនុវត្តន៍អនុគមន៍លោការីតនេពែ","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("រកពេលវេលា",M(R`$A=P(1+r)^t$ ⇒ $t=\dfrac{\ln(A/P)}{\ln(1+r)}$`),E(R`ប្រាក់កើនទ្វេដង ពេល $r=5\%$`),A(R`$t=\dfrac{\ln2}{\ln1.05}\approx14.2$ ឆ្នាំ`),
  F(flow(["2P = P(1.05)ᵗ","2 = (1.05)ᵗ","ln 2 = t · ln 1.05","t ≈ 14.2 ឆ្នាំ"])))
].concat(ia("money",[["$e^t=7$ ⇒ $t=?$",["$\\ln7$","$7e$","$e^7$"],0,"យក $\\ln$ អង្គទាំងពីរ"],["$\\ln a+\\ln b=?$",["$\\ln(a+b)$","$\\ln(ab)$","$\\ln a\\cdot\\ln b$"],1,"លក្ខណៈលោការីត"]])));
LS[12].push({ch:4,t:"អនុគមន៍",ls:[l1,l2,l3,l4,l5,l6,l7,l8]});
})();
