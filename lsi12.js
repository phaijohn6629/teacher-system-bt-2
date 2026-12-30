/* 🎞️ ថ្នាក់ទី១២ · ជំពូកទី៧ ប្រូបាប ៖ ស្លាយសង្ខេប + ដ្យាក្រាម + អន្តរកម្ម · ផ្ទុកបន្ទាប់ពី lsd12.js (LSPLOT) */
(function(){
"use strict";
var K=window.LSKIT,LS=window.LSUM,IA=window.LSIA,plot=window.LSPLOT;if(!K||!LS||!IA||!plot)return;
var R=String.raw,BL="#1f5fae",OR="#d9731a",GR="#0f6b55",RD="#b83a2e",GY="#667",INK="#1c2b27";
var S=K.S,D=K.D,E=K.E,A=K.A,T=K.T,M=K.M,F=K.F,flow=K.flow,tx=K.tx,ln=K.ln,dot=K.dot,svg=K.svg;
function L(t,m,s){return{t:t,m:m,s:s}}
function n(x){return String(Math.round(x*1000)/1000).replace("-","−")}
function range(name,label,min,max,val,step){return[name,label,min,max,val,step]}
function fig(f){var a=Array.prototype.slice.call(arguments,1);return function(){return f.apply(null,a)}}
/* ---- គំនូរ ---- */
function venn(a,m,b,o){return svg("<rect x='20' y='30' width='360' height='240' rx='10' fill='none' stroke='#333' stroke-width='2'/>"
  +"<circle cx='160' cy='150' r='85' fill='rgba(31,95,174,.2)' stroke='"+BL+"' stroke-width='3'/><circle cx='250' cy='150' r='85' fill='rgba(217,115,26,.2)' stroke='"+OR+"' stroke-width='3'/>"
  +tx(100,62,"A",0,BL,22)+tx(310,62,"B",0,OR,22)+tx(40,52,"Ω",0,INK,20)+tx(122,156,a,0,INK,19)+tx(205,156,m,0,INK,19)+tx(289,156,b,0,INK,19)+tx(352,255,o,0,INK,19))}
/* ដើមឈើពីរដំណាក់កាល ៖ p = ស្លាកមែកទី១ (2) · q = ស្លាកមែកទី២ (4) */
function tree(n1,n2,p,q,leaf){var s="",Y=[40,120,180,260],M2=[80,220],i;
  for(i=0;i<2;i++){s+=ln(30,150,150,M2[i],BL,i)+tx(78,(150+M2[i])/2+(i?22:-12),p[i],i,RD,16)+tx(168,M2[i]+6,n1[i],i,BL,20)}
  for(i=0;i<4;i++){var y=M2[i>>1];s+=ln(186,y,292,Y[i],OR,2+i)+tx(232,(y+Y[i])/2+(i%2?17:-7),q[i],2+i,RD,15)+tx(306,Y[i]+6,n2[i],2+i,OR,19)+tx(370,Y[i]+6,leaf[i],2+i,INK,16)}
  return svg(s+dot(30,150,INK,0))}
/* តារាងឡុកឡាក់ពីរ ៖ បន្លិចផលបូក k */
function dice(k){var s="",i,j,hit;for(i=1;i<=6;i++){s+=tx(70+i*40,30,i,0,BL,17)+tx(66,32+i*40,i,0,OR,17);
  for(j=1;j<=6;j++){hit=i+j===k;s+="<rect x='"+(52+i*40)+"' y='"+(8+j*40)+"' width='36' height='36' rx='5' fill='"+(hit?"#f6c58f":"#eef2f8")+"'/>"+tx(70+i*40,31+j*40,i+j,0,hit?RD:INK,15)}}
  return svg(s)}
function fact(a){var r=1;while(a>1)r*=a--;return r}
/* ---- អន្តរកម្ម ---- */
IA.LAB.dice=function(){return[[range("k","ផលបូក k",2,12,7,1)],function(v){var c=6-Math.abs(v.k-7);
  return{svg:dice(v.k),out:["ឡុកឡាក់ពីរគ្រាប់ ៖ n(Ω) = 36","A ៖ ផលបូកស្មើ "+v.k,"n(A) = "+c,"P(A) = "+c+"/36 ≈ "+n(c/36)]}}]};
IA.LAB.freq=function(){return[[range("N","N (ចំនួនដងបោះ)",10,1000,50,10)],function(v){var s=7,h=0,f=[0],i;for(i=1;i<=v.N;i++){s=(s*48271)%2147483647;if(s/2147483647<.5)h++;f.push(h/i)}
  return{svg:plot([0,v.N,0,1],[[function(x){return f[Math.max(1,Math.round(x))]},1,v.N,BL],[function(){return .5},0,v.N,OR,1]],{xt:[[v.N,String(v.N)]],yt:[[.5,"0.5"],[1,"1"]],xl:"N",yl:"f"}),
   out:["បោះកាក់សាកល្បងដោយកុំព្យូទ័រ","ចេញក្បាល "+h+" ដង ក្នុង "+v.N+" ដង","ប្រេកង់ធៀប = "+n(h/v.N),"N ធំ ៖ ខិតជិត 0.5"]}}]};
IA.LAB.venn=function(){return[[range("a","P(A)",0,1,0.5,0.05),range("b","P(B)",0,1,0.4,0.05),range("m","P(A∩B)",0,1,0.2,0.05)],function(v){
  var i=Math.max(Math.min(v.m,v.a,v.b),v.a+v.b-1),u=v.a+v.b-i;
  return{svg:venn(n(v.a-i),n(i),n(v.b-i),n(1-u)),out:["P(A∩B) ដែលអាចមាន = "+n(i),"P(A∪B) = "+n(v.a)+" + "+n(v.b)+" − "+n(i)+" = "+n(u),"ក្រៅ A និង B = "+n(1-u)]}}]};
IA.LAB.count=function(key){var comb=key==="c";return[[range("n","n",2,8,5,1),range("k","k",1,8,2,1)],function(v){var k=Math.min(v.k,v.n),p=fact(v.n)/fact(v.n-k),c=p/fact(k),s="",i,w=Math.min(48,340/v.n);
  for(i=0;i<v.n;i++)s+=dot(200-(v.n-1)*w/2+i*w,70,i<k?OR:BL,0,Math.min(18,w/2.4));
  s+=tx(200,130,"ជ្រើស "+k+" ពី "+v.n,0,INK,20)+tx(200,185,comb?"មិនគិតលំដាប់":"គិតលំដាប់",0,GY,18)+tx(200,250,(comb?"C = ":"A = ")+(comb?c:p),0,RD,34);
  return{svg:svg(s),out:["k = "+k+" (k ≤ n)","A(n,k) = n!/(n−k)! = "+p,"C(n,k) = A(n,k)/k! = "+c,"k! = "+fact(k)+" លំដាប់ ក្នុងក្រុមនីមួយៗ"]}}]};
IA.LAB.bag=function(){return[[range("r","ឃ្លីក្រហម",1,6,3,1),range("b","ឃ្លីខៀវ",1,6,2,1)],function(v){var r=v.r,b=v.b,t=r+b;
  function f(a,c){return a+"/"+c}
  return{svg:tree(["ក្រ","ខ"],["ក្រ","ខ","ក្រ","ខ"],[f(r,t),f(b,t)],[f(r-1,t-1),f(b,t-1),f(r,t-1),f(b-1,t-1)],["","","",""]),
   out:["ចាប់ពីរដង មិនដាក់ចូលវិញ","P(ក្រហម, ក្រហម) = "+n(r*(r-1)/t/(t-1)),"P(ពណ៌ខុសគ្នា) = "+n(2*r*b/t/(t-1)),"P(ខៀវ, ខៀវ) = "+n(b*(b-1)/t/(t-1))]}}]};
function quiz(list){IA.Q.push(list);return"quiz:"+(IA.Q.length-1)}
function Q(qs){return{h:"❓ សំណួររហ័ស",b:[{k:"ia",h:"",b:quiz(qs)}]}}
function ia(lab,qs){return[{h:"🎮 សាកល្បង ៖ អូសគ្រាប់រំកិល",b:[{k:"ia",h:"",b:lab}]},Q(qs)]}

var l1=L("លំហសំណាក និងព្រឹត្តិការណ៍","5Es · Think-Pair-Share",[
 S("និយមន័យ",D(R`លំហសំណាក $\Omega$ ៖ សំណុំលទ្ធផលដែលអាចកើតទាំងអស់`),D(R`ព្រឹត្តិការណ៍ ៖ សំណុំរងនៃ $\Omega$`),E(R`បោះកាក់ពីរដង`),A(R`$\Omega=\{HH,HT,TH,TT\}$, $n(\Omega)=4$`),
  F(fig(tree,["H","T"],["H","T","H","T"],["",""],["","","",""],["HH","HT","TH","TT"])))
].concat(ia("dice",[["ឡុកឡាក់មួយគ្រាប់ ៖ $n(\\Omega)=?$",["$2$","$6$","$36$"],1,"លេខ $1$ ដល់ $6$"],["ព្រឹត្តិការណ៍ «ចេញលេខ $7$» លើឡុកឡាក់មួយ ជា?",["មិនអាចកើតមាន","ប្រាកដ","ងាយ"],0,"$\\emptyset$"]])));
var l2=L("ប្រមាណវិធីលើព្រឹត្តិការណ៍","រកឃើញដោយមានការណែនាំ",[
 S("ប្រជុំ ប្រសព្វ ផ្ទុយ",M(R`$A\cup B$ ៖ $A$ ឬ $B$ · $A\cap B$ ៖ $A$ និង $B$
$\bar A$ ៖ $A$ មិនកើត`),E(R`$A=\{2,4,6\}$, $B=\{4,5,6\}$`),A(R`$A\cup B=\{2,4,5,6\}$, $A\cap B=\{4,6\}$`),F(fig(venn,"2","4, 6","5","1, 3"))),
 S("មិនចុះសម្រុងគ្នា",D(R`$A\cap B=\emptyset$`),E(R`«លេខគូ» និង «លេខ $3$»`),A(R`មិនអាចកើតព្រមគ្នា`),
  F(function(){return svg("<rect x='20' y='30' width='360' height='240' rx='10' fill='none' stroke='#333' stroke-width='2'/><circle cx='120' cy='150' r='75' fill='rgba(31,95,174,.2)' stroke='"+BL+"' stroke-width='3'/><circle cx='290' cy='150' r='65' fill='rgba(217,115,26,.2)' stroke='"+OR+"' stroke-width='3'/>"+tx(120,156,"2, 4, 6",0,INK,19)+tx(290,156,"3",0,INK,19)+tx(120,62,"A",0,BL,22)+tx(290,72,"B",0,OR,22)+tx(210,255,"1, 5",0,INK,19))}))
,Q([["$A=\\{1,2\\}$, $B=\\{2,3\\}$ ៖ $A\\cap B=?$",["$\\{1,2,3\\}$","$\\{2\\}$","$\\emptyset$"],1,"ធាតុរួម"],["$\\Omega=\\{1,2,3,4\\}$, $A=\\{1,3\\}$ ៖ $\\bar A=?$",["$\\{2,4\\}$","$\\{1,3\\}$","$\\Omega$"],0,"ធាតុដែលមិននៅក្នុង $A$"]])]);
var l3=L("និយមន័យប្រូបាប","5Es · Think-Pair-Share",[
 S("ស្មើលទ្ធភាព",M(R`$P(A)=\dfrac{n(A)}{n(\Omega)}$, $0\le P(A)\le1$`),E(R`ថង់មានឃ្លីក្រហម $4$ ខៀវ $6$ ចាប់មួយ`),A(R`$P(\text{ក្រហម})=\dfrac{4}{10}=\dfrac25$`),
  F(function(){var s="<rect x='60' y='60' width='280' height='180' rx='40' fill='#eef2f8' stroke='#333' stroke-width='3'/>",i;for(i=0;i<10;i++)s+=dot(108+(i%5)*46,115+(i>4?70:0),i<4?RD:BL,i,19);return svg(s)}))
].concat(ia("freq",[["បោះឡុកឡាក់មួយ ៖ $P(\\text{លេខគូ})=?$",["$\\dfrac16$","$\\dfrac13$","$\\dfrac12$"],2,"$\\dfrac36$"],["តម្លៃណាមិនអាចជាប្រូបាប?",["$1.2$","$0$","$1$"],0,"$0\\le P\\le1$"]])));
var l4=L("លក្ខណៈនៃប្រូបាប","រកឃើញដោយមានការណែនាំ",[
 S("ផ្ទុយ និងរូបមន្តបូក",M(R`$P(\bar A)=1-P(A)$
$P(A\cup B)=P(A)+P(B)-P(A\cap B)$`),E(R`កាតលេខ $1$ ដល់ $20$ · $A$ «គូ» · $B$ «ពហុគុណ $5$»`),A(R`$\dfrac{10}{20}+\dfrac{4}{20}-\dfrac{2}{20}=\dfrac35$`),F(fig(venn,"8","2","2","8")))
].concat(ia("venn",[["$P(A)=0.3$ ៖ $P(\\bar A)=?$",["$0.3$","$0.7$","$1.3$"],1,"$1-0.3$"],["$A,B$ មិនចុះសម្រុងគ្នា ៖ $P(A\\cup B)=?$",["$P(A)+P(B)$","$P(A)\\cdot P(B)$","$P(A)-P(B)$"],0,"$P(A\\cap B)=0$"]])));
var l5=L("គណនាប្រូបាបដោយប្រើចម្លាស់","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("ចម្លាស់ (គិតលំដាប់)",M(R`$A_n^k=\dfrac{n!}{(n-k)!}$`),E(R`សិស្ស $5$ នាក់ (មានសុខ) ជ្រើសប្រធាន និងអនុប្រធាន ។ រក $P$ «សុខជាប្រធាន»`),A(R`$n(\Omega)=A_5^2=20$, $n(A)=4$ ⇒ $P=\dfrac15$`),
  F(flow(["ប្រធាន ៖ 5 ជម្រើស","អនុប្រធាន ៖ 4 ជម្រើស","n(Ω) = 5 × 4 = 20","សុខជាប្រធាន ៖ 4 ⇒ P = 4/20"])))
].concat(ia("count:a",[["$A_4^2=?$",["$6$","$8$","$12$"],2,"$4\\times3$"],["តម្រៀបសៀវភៅ $3$ ក្បាល មានប៉ុន្មានរបៀប?",["$6$","$3$","$9$"],0,"$3!=6$"]])));
var l6=L("គណនាប្រូបាបដោយប្រើបន្សំ","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("បន្សំ (មិនគិតលំដាប់)",M(R`$C_n^k=\dfrac{n!}{k!\,(n-k)!}$`),E(R`ឃ្លីក្រហម $4$ ខៀវ $3$ ចាប់ $2$ ព្រមគ្នា ។ រក $P$ «ក្រហមទាំងពីរ»`),A(R`$P=\dfrac{C_4^2}{C_7^2}=\dfrac{6}{21}=\dfrac27$`),
  F(function(){var s="",i;for(i=0;i<7;i++)s+=dot(65+i*45,80,i<4?RD:BL,i,19);return svg(s+tx(200,160,"គ្រប់ករណី ៖ C(7,2) = 21",1,INK,20)+tx(200,205,"ក្រហមទាំងពីរ ៖ C(4,2) = 6",2,RD,20)+tx(200,260,"P = 6/21 = 2/7",3,GR,24))}))
].concat(ia("count:c",[["$C_5^2=?$",["$20$","$10$","$5$"],1,"$\\dfrac{5\\times4}{2}$"],["ជ្រើសតំណាង $2$ នាក់ (តួនាទីដូចគ្នា) ប្រើ?",["បន្សំ","ចម្លាស់","$n!$"],0,"មិនគិតលំដាប់"]])));
var l7=L("ប្រូបាបមានលក្ខខណ្ឌ","5Es · Think-Pair-Share",[
 S("និយមន័យ",D(R`$P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$, $P(A)>0$`),E(R`ឡុកឡាក់ចេញលេខគូ ។ រកប្រូបាបដែលលេខនោះធំជាង $3$`),A(R`$\{2,4,6\}$ មាន $\{4,6\}$ ⇒ $\dfrac23$`),
  F(fig(venn,"2","4, 6","5","1, 3")))
].concat(ia("bag",[["$P(A)=0.5$, $P(A\\cap B)=0.2$ ៖ $P(B\\mid A)=?$",["$0.1$","$0.4$","$0.7$"],1,"$\\dfrac{0.2}{0.5}$"],["ថង់ ក្រហម $3$ ខៀវ $2$ ។ ចាប់បានក្រហមហើយ (មិនដាក់វិញ) $P$ ក្រហមទៀត?",["$\\dfrac12$","$\\dfrac35$","$\\dfrac25$"],0,"នៅសល់ក្រហម $2$ ក្នុង $4$"]])));
var l8=L("ក្បួនគុណ និងព្រឹត្តិការណ៍មិនទាក់ទងគ្នា","ដោះស្រាយបញ្ហា · ក្រុម",[
 S("ក្បួនគុណ",M(R`$P(A\cap B)=P(A)\cdot P(B\mid A)$`),E(R`ក្រហម $3$ ខៀវ $2$ ចាប់ពីរដង មិនដាក់ចូលវិញ`),A(R`$P(\text{ក្រហមទាំងពីរ})=\dfrac35\cdot\dfrac24=\dfrac3{10}$`),
  F(fig(tree,["ក្រ","ខ"],["ក្រ","ខ","ក្រ","ខ"],["3/5","2/5"],["2/4","2/4","3/4","1/4"],["3/10","3/10","3/10","1/10"]))),
 S("មិនទាក់ទងគ្នា",D(R`$P(A\cap B)=P(A)\cdot P(B)$`),E(R`បោះកាក់ពីរដង ចេញ $H$ ទាំងពីរ`),A(R`$\dfrac12\cdot\dfrac12=\dfrac14$`),
  F(fig(tree,["H","T"],["H","T","H","T"],["1/2","1/2"],["1/2","1/2","1/2","1/2"],["1/4","1/4","1/4","1/4"])))
].concat(ia("bag",[["$A,B$ មិនទាក់ទងគ្នា $P(A)=0.5$, $P(B)=0.4$ ៖ $P(A\\cap B)=?$",["$0.9$","$0.1$","$0.2$"],2,"$0.5\\times0.4$"],["ចាប់ហើយដាក់ចូលវិញ ៖ ការចាប់ពីរដង ជា?",["មិនទាក់ទងគ្នា","ទាក់ទងគ្នា","មិនចុះសម្រុងគ្នា"],0,"ថង់នៅដដែល"]])));
LS[12].push({ch:7,t:"ប្រូបាប",ls:[l1,l2,l3,l4,l5,l6,l7,l8]});
})();
