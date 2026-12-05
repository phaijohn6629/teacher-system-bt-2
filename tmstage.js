/* ===== 🎬 ផ្ទាំងថ្នាក់រៀនចលនា (Classroom Simulation Stage) · ឃ្លាំងវិធីសាស្ត្របង្រៀន p22 =====
   SVG viewBox 760×300 · គ្មានបណ្ណាល័យខាងក្រៅ · គ្មាន emoji/<defs>/id ក្នុង SVG (បោះពុម្ពមិនបាក់)
   Scene = TMSTAGE.scene(key) → {actors:[{id,art}], steps:[{pos:{id:[x,y,scale,opacity]}, under, over, cap:[បន្ទាត់…], tour}]}
   - actors (សិស្ស · គ្រូ · កាត) នៅដដែលក្នុង DOM ហើយ «រអិល» តាម CSS transform រវាងជំហាន
   - under/over = ផ្ទៃខាងក្រោម/លើ actors ដែលប្ដូរតាមជំហាន
   TMSTAGE.frame(key,i) = រូបនឹង (សម្រាប់បោះពុម្ព) · TMSTAGE.mount(host,key,opts) = ផ្ទាំងចលនា */
(function(){
"use strict";
var W=760,H=300;
var COL=["#2563eb","#16a34a","#d97706","#dc2626"];
var NAVY="#1e3a8a",INK="#1e293b",MUTE="#64748b",GREEN="#16a34a",GOLD="#f59e0b";
function es(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function n1(v){return Math.round(v*10)/10}

/* ---------- រូបមូលដ្ឋាន ---------- */
function T(x,y,s,o){o=o||{};return '<text x="'+n1(x)+'" y="'+n1(y)+'" text-anchor="'+(o.a||"middle")+'" font-size="'+(o.f||11)+'"'+(o.b?' font-weight="700"':'')+' fill="'+(o.c||INK)+'">'+es(s)+'</text>'}
function R(x,y,w,h,fill,stroke,o){o=o||{};return '<rect x="'+n1(x)+'" y="'+n1(y)+'" width="'+n1(w)+'" height="'+n1(h)+'" rx="'+(o.r===undefined?8:o.r)+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'" stroke-width="'+(o.sw||1.5)+'"':'')+(o.d?' stroke-dasharray="'+o.d+'"':'')+(o.cls?' class="'+o.cls+'"':'')+'/>'}
function C(x,y,r,fill,stroke,o){o=o||{};return '<circle cx="'+n1(x)+'" cy="'+n1(y)+'" r="'+r+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'" stroke-width="'+(o.sw||1.5)+'"':'')+(o.d?' stroke-dasharray="'+o.d+'"':'')+(o.cls?' class="'+o.cls+'"':'')+(o.dl?' style="animation-delay:'+o.dl+'s"':'')+'/>'}
function E(x,y,rx,ry,fill,stroke){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"/>'}
function P(d,stroke,o){o=o||{};return '<path d="'+d+'" fill="'+(o.fill||"none")+'" stroke="'+stroke+'" stroke-width="'+(o.sw||2)+'" stroke-linecap="round" stroke-linejoin="round"'+(o.d?' stroke-dasharray="'+o.d+'"':'')+(o.cls?' class="'+o.cls+'"':'')+(o.op?' opacity="'+o.op+'"':'')+'/>'}
/* បង្ហាញយឺត (ក្រោយ actors រអិលដល់) */
function POP(dl,inner){return '<g class="tms-pop" style="animation-delay:'+dl+'s">'+inner+'</g>'}
/* ព្រួញកោង (ក្បាលព្រួញគូរផ្ទាល់ មិនប្រើ marker) */
function ARC(x1,y1,cx,cy,x2,y2,c,o){
  o=o||{};
  var a=Math.atan2(y2-cy,x2-cx),L=9,s=.45;
  return P("M"+x1+" "+y1+"Q"+cx+" "+cy+" "+x2+" "+y2,c,{sw:o.sw||2.5,d:o.d===undefined?"7 5":o.d,cls:o.cls===undefined?"tms-flow":o.cls})+
    P("M"+n1(x2-L*Math.cos(a-s))+" "+n1(y2-L*Math.sin(a-s))+"L"+x2+" "+y2+"L"+n1(x2-L*Math.cos(a+s))+" "+n1(y2-L*Math.sin(a+s)),c,{sw:o.sw||2.5});
}
function CHECK(x,y,dl,r){r=r||9;return POP(dl,C(x,y,r,GREEN,"#fff")+P("M"+n1(x-r*.45)+" "+y+"l"+n1(r*.3)+" "+n1(r*.35)+"l"+n1(r*.6)+" "+n1(-r*.7),"#fff",{sw:2.2}))}
function CROSS(x,y,dl){return POP(dl,C(x,y,9,"#dc2626","#fff")+P("M"+(x-3.5)+" "+(y-3.5)+"l7 7M"+(x+3.5)+" "+(y-3.5)+"l-7 7","#fff",{sw:2.2}))}
function QM(x,y,dl,r){r=r||9;return POP(dl,C(x,y,r,"#fff","#7c3aed")+T(x,y+r*.45,"?",{f:r*1.35,b:1,c:"#7c3aed"}))}
function BULB(x,y,dl){return POP(dl,'<g class="tms-bob">'+C(x,y,7,"#fde047","#ca8a04")+R(x-3,y+6,6,5,"#94a3b8",null,{r:1})+P("M"+x+" "+(y-13)+"v3M"+(x-12)+" "+(y-6)+"l3 2M"+(x+12)+" "+(y-6)+"l-3 2","#ca8a04",{sw:1.5})+'</g>')}
function STAR(x,y,r,fill){var p=[],i,a,q;for(i=0;i<10;i++){a=(-90+36*i)*Math.PI/180;q=i%2?r*.45:r;p.push(n1(x+q*Math.cos(a))+","+n1(y+q*Math.sin(a)))}return '<polygon points="'+p.join(" ")+'" fill="'+fill+'" stroke="#fff" stroke-width="1"/>'}
function RING(x,y,dl){return C(x,y,14,"none",GOLD,{sw:2.5,cls:"tms-speak",dl:dl})}

/* ---------- actors ---------- */
function PERSON(c,o){
  o=o||{};
  var s=C(0,0,11,c,"#fff")+'<circle cx="0" cy="-3" r="3.6" fill="#fff"/><path d="M-6.4 7.2C-6 2.2-3.4 1.6 0 1.6S6 2.2 6.4 7.2C4.6 8.8 2.4 9.5 0 9.5S-4.6 8.8-6.4 7.2Z" fill="#fff"/>';
  if(o.badge==="host")s+=C(9,-9,7,"#fff",GOLD)+STAR(9,-9,5.6,GOLD);
  if(o.badge==="teacher")s='<g transform="scale(1.25)">'+s+'</g>'+'<path d="M-13 -13L0 -19L13 -13L0 -7Z" fill="#0f172a" stroke="#fff" stroke-width="1"/><path d="M10 -12v8" stroke="'+GOLD+'" stroke-width="2"/>'+R(-15,16,30,15,"#fff",NAVY,{r:7,sw:1})+T(0,27,"គ្រូ",{f:9,b:1,c:NAVY});
  return s;
}
function stu(id,c,o){return {id:id,kind:"student",color:c,badge:o&&o.badge||"",art:PERSON(c,o)}}
function teacher(){return {id:"T",kind:"teacher",art:PERSON("#0f172a",{badge:"teacher"})}}

/* ---------- ១. Jigsaw ---------- */
function jigsaw(){
  var X=[95,285,475,665],HY=184,EY=68,SEAT=[[-40,-17],[40,-17],[-40,21],[40,21]];
  var A=[],home={},expert={},quiz={},h,c,id;
  for(h=0;h<4;h++)for(c=0;c<4;c++){
    id="s"+h+c;A.push(stu(id,COL[c]));
    home[id]=[X[h]+SEAT[c][0],HY+SEAT[c][1]];
    expert[id]=[X[c]+SEAT[h][0],EY+SEAT[h][1]];
    quiz[id]=[56+(h*4+c)%8*92.5,h<2?78:174];
  }
  function homes(){var o="";for(var i=0;i<4;i++)o+=E(X[i],HY+2,28,19,"#fef3c7","#d6a756")+T(X[i],HY+6,"ក្រុម "+(i+1),{f:10,b:1,c:"#92400e"})+T(X[i],HY+54,"ក្រុមដើមទី "+(i+1),{f:10,c:MUTE});return o}
  function experts(on){var o="";for(var i=0;i<4;i++)o+=(on?C(X[i],EY+2,57,"none",COL[i],{sw:1.8,d:"6 5",cls:"tms-spin"}):"")+E(X[i],EY+2,26,17,on?"#fff":"#f1f5f9",on?COL[i]:"#cbd5e1")+T(X[i],EY+6,on?"ផ្នែក "+(i+1):"ជំនាញ",{f:10,b:on,c:on?COL[i]:"#94a3b8"});return o}
  function rings(){var o="",h,c;for(h=0;h<4;h++)for(c=0;c<4;c++)o+=POP(.9,RING(home["s"+h+c][0],home["s"+h+c][1],c*.9));return o}
  var qd="",qc="",k,x,y;
  for(k=0;k<16;k++){x=56+k%8*92.5;y=k<8?78:174;qd+=R(x-25,y+15,50,34,"#fff","#cbd5e1",{r:4})+P("M"+(x-17)+" "+(y+25)+"h34M"+(x-17)+" "+(y+32)+"h34M"+(x-17)+" "+(y+39)+"h20","#cbd5e1",{sw:1.5});qc+=CHECK(x+19,y+43,n1(1+k*.1),8)}
  return {actors:A,steps:[
    {pos:home,under:experts(false)+homes(),over:"",cap:["សិស្ស ៤ នាក់ពណ៌ផ្សេងគ្នា អង្គុយជុំវិញតុក្រុមដើមនីមួយៗ","ម្នាក់ៗទទួលផ្នែកមេរៀនមួយ (ពណ៌ = ផ្នែក)"]},
    {pos:expert,under:experts(true)+homes(),over:"",cap:["សិស្សពណ៌ដូចគ្នាពីគ្រប់ក្រុម ផ្លាស់ទៅជួបគ្នានៅតុជំនាញ","រៀនផ្នែករបស់ខ្លួនឱ្យស្ទាត់ ហើយរៀបចំរបៀបបង្រៀន"]},
    {pos:home,under:experts(false)+homes(),over:rings(),cap:["អ្នកជំនាញត្រឡប់ទៅក្រុមដើមវិញ","ម្នាក់ម្ដងបង្រៀនផ្នែករបស់ខ្លួនដល់មិត្តក្នុងក្រុម"]},
    {pos:quiz,under:POP(.4,qd),over:qc,cap:["សិស្សអង្គុយដាច់ពីគ្នា ធ្វើតេស្តខ្លីបុគ្គល","គ្រូពិនិត្យចម្លើយ សង្ខេប និងកែការយល់ច្រឡំ"]}
  ]};
}

/* ---------- ២. World Café ---------- */
function cafe(){
  var TB=[[150,174],[380,102],[610,174]],TC=["#2563eb","#16a34a","#9333ea"];
  var HOST=[0,-45],G=[[-47,2],[47,2],[0,44]],BACK=[[-48,34],[0,46],[48,34]];
  var A=[],t,g;
  for(t=0;t<3;t++){A.push(stu("h"+t,TC[t],{badge:"host"}));for(g=0;g<3;g++)A.push(stu("g"+t+g,TC[t]))}
  function seats(rot){var o={},t,g,d;for(t=0;t<3;t++){o["h"+t]=[TB[t][0]+HOST[0],TB[t][1]+HOST[1]];d=(t+rot)%3;for(g=0;g<3;g++)o["g"+t+g]=[TB[d][0]+G[g][0],TB[d][1]+G[g][1]]}return o}
  function facing(){var o={},t,g;for(t=0;t<3;t++){o["h"+t]=[TB[t][0]+(t===2?-42:42),TB[t][1]-30];for(g=0;g<3;g++)o["g"+t+g]=[TB[t][0]+BACK[g][0],TB[t][1]+BACK[g][1]]}return o}
  function tables(notes){var o="",i,k;for(i=0;i<3;i++){var x=TB[i][0],y=TB[i][1];o+=C(x,y,29,"#fef3c7","#d97706")+R(x-16,y-12,32,24,"#fff","#cbd5e1",{r:3,sw:1});for(k=0;k<notes;k++)o+=P("M"+(x-11)+" "+(y-6+k*6)+"h"+(k%2?18:22),TC[(i-k+3)%3],{sw:2.2});o+=T(x+(i===2?46:-46),y-(i===1?24:32),"តុ "+(i+1),{f:11,b:1,c:TC[i]})}return o}
  function arrows(){return POP(.5,ARC(150,100,165,58,288,62,NAVY)+ARC(472,62,595,58,610,100,NAVY)+ARC(520,224,380,252,240,224,NAVY))}
  var board=R(230,8,300,30,"#14532d","#a16207",{r:4,sw:3})+T(380,28,"ក្តារខៀន · សង្ខេបគំនិតរួម",{f:12,b:1,c:"#fff"});
  var conv=POP(.9,ARC(150,98,170,24,222,24,TC[0])+ARC(380,72,398,58,380,42,TC[1])+ARC(610,98,590,24,538,24,TC[2]))+BULB(200,52,1.3)+BULB(446,60,1.5)+BULB(560,52,1.7);
  var link=POP(.8,P("M184 154L346 118M414 118L576 154M186 184L574 184",GOLD,{sw:7,op:.28})+P("M184 154L346 118M414 118L576 154M186 184L574 184",GOLD,{sw:2.5,d:"7 5",cls:"tms-flow"}))+BULB(265,121,1.2)+BULB(495,121,1.4)+BULB(380,168,1.6);
  return {actors:A,steps:[
    {pos:seats(0),under:tables(1),over:BULB(150,154,.6)+BULB(404,84,.9)+BULB(610,154,1.2),cap:["ម្ចាស់ផ្ទះ (ផ្កាយមាស) ១ នាក់ និងភ្ញៀវ ៣ នាក់ក្នុងមួយតុ","ពិភាក្សាសំណួររបស់តុ ហើយកត់គំនិតលើក្រដាសធំ"]},
    {pos:seats(1),under:tables(2),over:arrows(),cap:["ម្ចាស់ផ្ទះនៅតុដដែល · ភ្ញៀវផ្លាស់ទៅតុបន្ទាប់តាមទ្រនិចនាឡិកា","ម្ចាស់ផ្ទះសង្ខេបគំនិតមុន រួចភ្ញៀវថ្មីបន្ថែម"]},
    {pos:seats(2),under:link+tables(3),over:arrows(),cap:["ភ្ញៀវផ្លាស់តុម្ដងទៀតតាមទ្រនិចនាឡិកា","គំនិតពីតុទាំងបីចាប់ផ្ដើមភ្ជាប់គ្នា"]},
    {pos:facing(),under:board+tables(3),over:conv,cap:["សមាជិកត្រឡប់តុដើម ហើយបែរមុខទៅក្តារខៀន","តំណាងតុរាយការណ៍ · គ្រូបូកសរុបគំនិតពីតុទាំងបី"]}
  ]};
}

/* ---------- ៣. 5E ---------- */
function e5(){
  var X=[76,228,380,532,684],Y=[68,104,68,104,68],EC=["#2563eb","#16a34a","#d97706","#9333ea","#dc2626"];
  var N=[["Engage","ទាក់ទាញ"],["Explore","រុករក"],["Explain","ពន្យល់"],["Elaborate","ពង្រីក"],["Evaluate","វាយតម្លៃ"]];
  var CAP=[["គ្រូបង្ហាញបញ្ហាគួរឱ្យឆ្ងល់ ដើម្បីបញ្ឆេះការចង់ដឹង","សិស្សភ្ជាប់ទៅនឹងចំណេះដឹងចាស់"],["ក្រុមសិស្សផ្លាស់ទៅស្ថានីយរុករក","វាស់ គូរ គណនា ដោយខ្លួនឯង មុនពេលគ្រូពន្យល់"],["សិស្សបង្ហាញអ្វីដែលរកឃើញនៅក្តារ","គ្រូណែនាំពាក្យបច្ចេកទេស និយមន័យ និងរូបមន្ត"],["ក្រុមយកគំនិតថ្មីទៅអនុវត្តក្នុងបរិបទថ្មី","ដោះស្រាយបញ្ហាពិបាកជាងមុន"],["វាយតម្លៃទាំងបុគ្គល និងក្រុម (Exit ticket)","សិស្សឆ្លុះបញ្ចាំងអំពីអ្វីដែលបានរៀន"]];
  function icon(i,x,y,c){
    if(i===0)return STAR(x,y,16,c)+P("M"+(x+14)+" "+(y-14)+"l4 -4M"+(x-14)+" "+(y-14)+"l-4 -4",c);
    if(i===1)return C(x-4,y-4,10,"none",c,{sw:3.5})+P("M"+(x+4)+" "+(y+4)+"l10 10",c,{sw:4.5});
    if(i===2)return R(x-16,y-13,32,22,"none",c,{r:3,sw:3})+P("M"+(x-9)+" "+(y-6)+"h18M"+(x-9)+" "+(y+1)+"h12M"+x+" "+(y+9)+"v7M"+(x-8)+" "+(y+16)+"h16",c,{sw:2.2});
    if(i===3){var g="",a,k,q=[[x-6,y-3,8],[x+9,y+9,5.5]];for(k=0;k<2;k++){for(a=0;a<8;a++){var r=a*Math.PI/4,b=q[k];g+=P("M"+n1(b[0]+Math.cos(r)*b[2])+" "+n1(b[1]+Math.sin(r)*b[2])+"L"+n1(b[0]+Math.cos(r)*(b[2]+4))+" "+n1(b[1]+Math.sin(r)*(b[2]+4)),c,{sw:3})}g+=C(q[k][0],q[k][1],q[k][2],"none",c,{sw:3})}return g}
    return P("M"+(x-13)+" "+(y+1)+"l9 10l17 -20",c,{sw:5});
  }
  var A=[],k,SEAT=[[-14,0],[14,0],[-14,26],[14,26]];
  for(k=0;k<4;k++)A.push(stu("s"+k,COL[k]));
  function pos(i){var o={};for(var k=0;k<4;k++)o["s"+k]=[X[i]+SEAT[k][0],Y[i]+88+SEAT[k][1]];return o}
  function stations(cur){
    var o="",i,d="M"+X[0]+" "+Y[0];
    for(i=1;i<5;i++)d+="C"+(X[i-1]+76)+" "+Y[i-1]+" "+(X[i]-76)+" "+Y[i]+" "+X[i]+" "+Y[i];
    o+=P(d,"#cbd5e1",{sw:10})+P(d,"#fff",{sw:2,d:"6 7",cls:"tms-flow"});
    for(i=0;i<5;i++){
      var on=i===cur,seen=i<cur,x=X[i],y=Y[i];
      if(on)o+=C(x,y,37,"none",GOLD,{sw:3,cls:"tms-glow"});
      o+=C(x,y,30,on?"#fffbeb":"#fff",on?GOLD:seen?EC[i]:"#cbd5e1",{sw:on?3:2})+icon(i,x,y,on||seen?EC[i]:"#94a3b8")+
        R(x-45,y+37,90,31,on?EC[i]:"#fff",on?EC[i]:"#e2e8f0",{r:7,sw:1})+T(x,y+50,N[i][0],{f:11,b:1,c:on?"#fff":INK})+T(x,y+63,N[i][1],{f:9.5,c:on?"#fff":MUTE});
      if(seen)o+=C(x+23,y-23,8,GREEN,"#fff")+P("M"+(x+19.5)+" "+(y-23)+"l3 3l5 -6","#fff",{sw:2});
    }
    return o;
  }
  return {actors:A,steps:CAP.map(function(c,i){
    var x=X[i],y=Y[i];
    var over=i===0?QM(x+38,y+82,1,10):i===1?QM(x-40,y+92,1,8)+BULB(x+40,y+94,1.3):i===2?BULB(x+40,y+90,1):i===3?BULB(x-40,y+90,1)+BULB(x+40,y+90,1.2):CHECK(x-34,y+88,1)+CHECK(x+34,y+88,1.2)+CHECK(x-34,y+114,1.4)+CHECK(x+34,y+114,1.6);
    return {pos:pos(i),under:stations(i),over:over,cap:c};
  })};
}

/* ---------- ៤. Flipped Classroom ---------- */
function flip(){
  var HS=[],k;for(k=0;k<9;k++)HS.push([50+k%3*60,156+Math.floor(k/3)*34]);
  var TB=[[336,170],[498,170],[660,170]],SEAT=[[-36,0],[36,0],[0,40]];
  var i,A=[];
  for(i=0;i<9;i++)A.push(stu("s"+i,COL[i%3]));
  A.push(teacher());
  function atHome(){var o={};for(var i=0;i<9;i++)o["s"+i]=HS[i];o.T=[498,96];return o}
  /* ក្រុមទី g = សិស្ស g · g+3 · g+6 (ពណ៌ដូចក្រុម) */
  function inClass(){var o={};for(var i=0;i<9;i++){var g=i%3,k=Math.floor(i/3);o["s"+i]=[TB[g][0]+SEAT[k][0],TB[g][1]+SEAT[k][1]]}o.T=[TB[0][0],98];return o}
  var END=[];for(k=0;k<9;k++)END.push(k<5?[290+k*98,162]:[339+(k-5)*98,206]);
  function wrap(){var o={};for(var k=0;k<9;k++)o["s"+k]=END[k];o.T=[498,100];return o}
  function zones(home){return R(10,10,206,236,home?"#fffbeb":"#fefce8",home?GOLD:"#fde68a",{sw:home?2.5:1.5})+R(226,10,524,236,home?"#f8fafc":"#eff6ff",home?"#cbd5e1":"#3b82f6",{sw:home?1.5:2.5})+T(113,29,"នៅផ្ទះ (At Home)",{f:12,b:1,c:"#92400e"})+T(488,29,"ក្នុងថ្នាក់ (In Class)",{f:12,b:1,c:NAVY})}
  function screen(run){return R(43,40,140,86,"#0f172a","#475569",{r:6,sw:3})+'<polygon points="101,62 101,94 129,78" fill="'+(run?"#fff":"#64748b")+'"/>'+R(54,110,118,6,"#334155",null,{r:3})+R(54,110,118,6,"#ef4444",null,{r:3,cls:run?"tms-bar":""})+P("M113 126v10M88 137h50","#475569",{sw:3})}
  function board(t){return R(398,40,200,30,"#14532d","#a16207",{r:4,sw:3})+T(498,60,t,{f:11,b:1,c:"#fff"})}
  function tables(){var o="";for(var i=0;i<3;i++)o+=E(TB[i][0],TB[i][1]+4,24,17,"#fef3c7","#d6a756")+T(TB[i][0],236,"ក្រុម "+(i+1),{f:10,c:MUTE});return o}
  var notes="",ex="",ck="";
  for(i=0;i<9;i++){
    notes+=POP(n1(.3+i*.15),R(HS[i][0]+10,HS[i][1]-3,13,16,"#fff",MUTE,{r:2,sw:1})+P("M"+(HS[i][0]+13)+" "+(HS[i][1]+2)+"h7M"+(HS[i][0]+13)+" "+(HS[i][1]+7)+"h5",NAVY,{sw:1.3}));
    if(i%2===0)notes+=QM(HS[i][0]-18,HS[i][1]-6,n1(.6+i*.15),8);
    ck+=CHECK(END[i][0]+14,END[i][1]+13,n1(1+i*.12),9);
  }
  for(i=0;i<3;i++)ex+=POP(n1(1+i*.2),R(TB[i][0]-15,TB[i][1]-8,30,22,"#fff",COL[i],{r:3})+T(TB[i][0],TB[i][1]+7,["★","★★","★★★"][i],{f:i===2?9:11,b:1,c:COL[i]}));
  return {actors:A,steps:[
    {pos:atHome(),under:zones(true)+screen(true)+board("ថ្នាក់រៀន")+tables(),over:"",cap:["មុនចូលថ្នាក់ សិស្សមើលវីដេអូមេរៀនខ្លីនៅផ្ទះ","រៀនតាមល្បឿនខ្លួន ផ្អាក ឬមើលឡើងវិញបាន"]},
    {pos:atHome(),under:zones(true)+screen(false)+board("ថ្នាក់រៀន")+tables(),over:notes,cap:["សិស្សកត់ចំណាំខ្លីៗ ហើយសរសេរសំណួរដែលមិនទាន់យល់","យកសំណួរទាំងនេះមកថ្នាក់"]},
    {pos:inClass(),under:zones(false)+screen(false)+board("ឆ្លើយសំណួរ · អនុវត្ត")+tables(),over:ex,tour:{id:"T",pts:TB.map(function(t){return [t[0],98]})},cap:["សិស្សចូលថ្នាក់ ហើយបង្កើតក្រុមដោះស្រាយលំហាត់","គ្រូដើរពីតុមួយទៅតុមួយ ដើម្បីណែនាំ"]},
    {pos:wrap(),under:zones(false)+screen(false)+board("សង្ខេបរួម · ឆ្លុះបញ្ចាំង"),over:ck,cap:["ថ្នាក់ទាំងមូលសង្ខេបមេរៀនជាមួយគ្នា","សិស្សឆ្លុះបញ្ចាំង ហើយទទួលលំហាត់បន្ថែមតាមកម្រិត"]}
  ]};
}

/* ---------- ៥. Inductive ---------- */
function induct(){
  var EX=["1 + 3 = 4","1 + 3 + 5 = 9","1+3+5+7 = 16","1+3+5+7+9 = 25"],SQ=["= 2²","= 3²","= 4²","= 5²"],CX=[101,287,473,659];
  var A=[],i,k;
  for(k=0;k<4;k++)A.push({id:"c"+k,kind:"card",art:R(-76,-22,152,44,"#eff6ff","#60a5fa")+T(0,5,EX[k],{f:13,b:1})});
  for(i=0;i<8;i++)A.push(stu("s"+i,COL[Math.floor(i/2)]));
  function pos(sy,sdx,cards){var o={},k;for(k=0;k<4;k++){o["c"+k]=cards==="up"?[380,52,.25,0]:[CX[k],cards,1,1];o["s"+(2*k)]=[CX[k]-sdx,sy];o["s"+(2*k+1)]=[CX[k]+sdx,sy]}return o}
  function labels(){var o="";for(var k=0;k<4;k++)o+=T(CX[k],156,"ឧទាហរណ៍ "+(k+1),{f:10,c:MUTE});return o}
  function ghost(){var o="";for(var k=0;k<4;k++)o+=R(CX[k]-76,188,152,44,"none","#cbd5e1",{d:"5 4"});return o}
  var empty=R(230,12,300,70,"#f8fafc","#cbd5e1",{d:"6 5"})+T(380,52,"ច្បាប់ទូទៅ = ?",{f:14,c:"#94a3b8"});
  var rule=function(dl){return POP(dl,R(224,8,312,78,"none",GOLD,{r:12,sw:5,cls:"tms-glow"})+R(230,14,300,66,"#dcfce7",GREEN,{r:9,sw:2})+T(380,39,"ច្បាប់ទូទៅ (n ចំនួនសេសដំបូង)",{f:11,c:"#166534"})+T(380,66,"1 + 3 + … + (2n−1) = n²",{f:17,b:1,c:"#14532d"}))};
  var cmp="";
  for(k=0;k<3;k++)cmp+=POP(n1(.4+k*.35),ARC(CX[k]+20,186,(CX[k]+CX[k+1])/2,142,CX[k+1]-20,185,GOLD));
  for(k=0;k<4;k++)cmp+=POP(n1(1.2+k*.2),R(CX[k]-24,236,48,13,"#fef9c3","#facc15",{r:6,sw:1})+T(CX[k],246,SQ[k],{f:11,b:1,c:"#92400e"}));
  var up="";for(k=0;k<4;k++)up+=POP(.2,ARC(CX[k],188,CX[k],110,380+(k-1.5)*70,90,GREEN));
  var apply=POP(.7,R(190,182,380,56,"#fff",NAVY,{sw:2})+T(380,204,"បញ្ហាថ្មី៖ 1 + 3 + 5 + … + 19 = ?",{f:13,b:1})+T(380,227,"n = 10  ដូច្នេះ  ផលបូក = 10² = 100",{f:13,b:1,c:GREEN}))+POP(.9,ARC(380,88,396,134,380,178,GREEN));
  var ap={};for(k=0;k<4;k++)ap["c"+k]=[380,52,.25,0];
  [[70,170],[118,150],[148,196],[96,214],[612,196],[642,150],[690,170],[664,214]].forEach(function(p,i){ap["s"+i]=p});
  var ck="";["s1","s2","s4","s5"].forEach(function(id,j){ck+=CHECK(ap[id][0]+13,ap[id][1]-12,n1(1.5+j*.2),8)});
  return {actors:A,steps:[
    {pos:pos(122,18,210),under:empty+labels(),over:"",cap:["គ្រូដាក់កាតឧទាហរណ៍ជាក់លាក់ចំនួន ៤","សិស្សគណនា និងសង្កេតកាតរបស់ក្រុមខ្លួន"]},
    {pos:pos(122,40,210),under:empty,over:cmp,cap:["ប្រៀបធៀបកាតទាំងអស់៖ តើអ្វីដូចគ្នា? អ្វីប្ដូរ?","ផលបូកចំនួនសេសតាមលំដាប់ តែងជាការេនៃចំនួនតួ"]},
    {pos:pos(180,30,"up"),under:ghost(),over:up+rule(.9),cap:["ឧទាហរណ៍ទាំងអស់រួមចូលគ្នាជាច្បាប់ទូទៅមួយ","សិស្សសរសេរជាពាក្យខ្លួនឯង រួចជាសញ្ញាគណិតវិទ្យា"]},
    {pos:ap,under:"",over:rule(0)+apply+ck,cap:["សាកល្បងច្បាប់ជាមួយបញ្ហាថ្មី","អនុវត្តរូបមន្ត ហើយផ្ទៀងផ្ទាត់លទ្ធផល"]}
  ]};
}

/* ---------- ៦. Inquiry ---------- */
function inquiry(){
  var A=[],i,g,k;
  for(i=0;i<9;i++)A.push(stu("s"+i,COL[Math.floor(i/3)]));
  var CX=[140,380,620],ST=[[-40,0],[0,12],[40,0]];
  function bygroup(y){var o={},i;for(i=0;i<9;i++){var g=Math.floor(i/3);o["s"+i]=[CX[g]+ST[i%3][0],y+ST[i%3][1]]}return o}
  var q={};[[190,70],[190,140],[230,208],[310,222],[380,214],[450,222],[530,208],[570,140],[570,70]].forEach(function(p,i){q["s"+i]=p});
  var test={};[[216,196],[258,214],[300,196],[342,214],[384,196],[426,214],[468,196],[510,214],[552,196]].forEach(function(p,i){test["s"+i]=p});
  var show={};[[274,112],[130,186],[238,186],[346,186],[454,186],[562,186],[184,224],[400,224],[616,224]].forEach(function(p,i){show["s"+i]=p});
  show.s7=[400,224];
  function bigQ(x,y,r){return C(x,y,r+8,"none",GOLD,{sw:3,cls:"tms-glow"})+C(x,y,r,"#ede9fe","#7c3aed",{sw:2.5})+T(x,y+r*.38,"?",{f:r*1.15,b:1,c:"#6d28d9"})}
  var hy="";["សម្មតិកម្ម ក","សម្មតិកម្ម ខ","សម្មតិកម្ម គ"].forEach(function(t,g){hy+=R(CX[g]-70,70,140,62,"#fff",COL[g])+T(CX[g],92,t,{f:11,b:1,c:COL[g]})+P("M"+(CX[g]-48)+" 106h96M"+(CX[g]-48)+" 118h66","#cbd5e1")});
  function lab(g,name,art){var x=CX[g];return R(x-82,34,164,112,"#f0f9ff","#38bdf8",{sw:1.5})+T(x,52,name,{f:11,b:1,c:"#075985"})+art+R(x-70,130,140,9,"#cbd5e1",null,{r:3})}
  var ruler=R(88,82,104,20,"#fde68a","#b45309",{r:3})+P("M100 82v9M114 82v6M128 82v9M142 82v6M156 82v9M170 82v6","#b45309",{sw:1.5});
  var table=R(340,68,80,50,"#fff","#64748b",{r:2})+P("M340 85h80M340 101h80M367 68v50M394 68v50","#64748b",{sw:1.2});
  var graph=P("M585 66v54h74","#475569")+P("M590 112L606 100L620 104L636 84L654 74","#16a34a",{sw:3});
  var clue=function(x,y,dl){return POP(dl,C(x,y,8,"#fff","#b45309",{sw:2.5})+P("M"+(x+6)+" "+(y+6)+"l7 7","#b45309",{sw:3}))};
  var res="";[0,1,2].forEach(function(g){res+=R(CX[g]-90,44,180,94,"#fff",COL[g])+T(CX[g],66,"សម្មតិកម្ម "+["ក","ខ","គ"][g],{f:11,b:1,c:COL[g]})+T(CX[g],88,"ប្រៀបធៀបនឹងទិន្នន័យ",{f:10,c:MUTE})});
  var verdict=CHECK(140,115,1,13)+CROSS(380,115,1.3)+CHECK(620,115,1.6,13);
  var brd=R(330,14,300,128,"#14532d","#a16207",{r:5,sw:4})+T(480,38,"ក្តារបង្ហាញភស្តុតាង",{f:12,b:1,c:"#fff"})+P("M356 58v66h110","#a7f3d0")+P("M362 114L386 98L406 102L430 78L458 68","#fde047",{sw:3})+P("M492 68h112M492 88h112M492 108h76","#d1fae5",{sw:2.5})+R(92,52,150,26,"#fff","#7c3aed",{r:13})+T(167,70,"អ្នកបង្ហាញលទ្ធផល",{f:10,b:1,c:"#6d28d9"});
  return {actors:A,steps:[
    {pos:q,under:bigQ(380,112,52)+T(380,186,"សំណួរធំ (Big Question)",{f:12,b:1,c:"#6d28d9"}),over:QM(216,54,.8,9)+QM(544,54,1.1,9)+QM(272,190,1.4,9),cap:["ថ្នាក់ចាប់ផ្ដើមពីសំណួរបើកចំហមួយ","សិស្សសួរ និងជ្រើសសំណួរដែលអាចស៊ើបអង្កេតបាន"]},
    {pos:bygroup(172),under:bigQ(380,34,17)+hy,over:BULB(70,158,1)+BULB(310,158,1.2)+BULB(550,158,1.4),cap:["ក្រុមនីមួយៗព្យាករណ៍ចម្លើយជាសម្មតិកម្ម","រៀបផែនការ៖ ត្រូវការទិន្នន័យអ្វី? រកដោយវិធីណា?"]},
    {pos:bygroup(176),under:lab(0,"ស្ថានីយវាស់វែង",ruler)+lab(1,"ស្ថានីយតារាងទិន្នន័យ",table)+lab(2,"ស្ថានីយក្រាប",graph),over:clue(206,64,1)+clue(446,64,1.3)+clue(686,64,1.6),cap:["សិស្សទៅស្ថានីយពិសោធន៍ ដើម្បីប្រមូលទិន្នន័យ និងតម្រុយ","គ្រូសួរសំណួរណែនាំ ដោយមិនប្រាប់ចម្លើយ"]},
    {pos:test,under:res+E(384,206,214,36,"#fef9c3","#facc15"),over:verdict,cap:["សាកល្បងសម្មតិកម្ម ដោយប្រៀបធៀបជាមួយទិន្នន័យ","ទទួលយក ឬបដិសេធ ហើយសន្និដ្ឋានដោយមានហេតុផល"]},
    {pos:show,under:brd,over:POP(.9,RING(274,112,0))+QM(676,66,1.5,15)+T(676,100,"សំណួរថ្មី",{f:10,b:1,c:"#6d28d9"}),cap:["តំណាងក្រុមបង្ហាញភស្តុតាងនៅក្តារ ថ្នាក់ចោទសួរដោយគោរព","សំណួរថ្មីកើតឡើង ហើយវដ្តស៊ើបអង្កេតចាប់ផ្ដើមម្ដងទៀត"]}
  ]};
}

var MAKE={jigsaw:jigsaw,cafe:cafe,e5:e5,flip:flip,induct:induct,inquiry:inquiry},CACHE={};
function scene(k){return CACHE[k]||(CACHE[k]=MAKE[k]())}

/* ---------- ការផ្គុំ SVG ---------- */
function xf(p){return "translate("+n1(p[0])+" "+n1(p[1])+")"+(p[2]!==undefined&&p[2]!==1?" scale("+p[2]+")":"")}
function css(p){return "translate("+n1(p[0])+"px,"+n1(p[1])+"px) scale("+(p[2]===undefined?1:p[2])+")"}
function op(p){return p[3]===undefined?1:p[3]}
function banner(st,i,n){
  return R(0,252,W,48,NAVY,null,{r:0})+C(26,276,13,"#fff")+T(26,281,String(i+1),{f:14,b:1,c:NAVY})+
    T(398,271,st.cap[0],{f:12.5,b:1,c:"#fff"})+T(398,291,st.cap[1]||"",{f:11.5,c:"#dbeafe"})+T(W-12,292,(i+1)+" / "+n,{a:"end",f:10,c:"#bfdbfe"});
}
function open(cls,label){return '<svg class="'+cls+'" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+es(label)+'" font-family="\'Khmer OS Battambang\',\'Battambang\',serif" xmlns="http://www.w3.org/2000/svg">'+
  R(0,0,W,H,"#f8fafc",null,{r:0})+P("M0 50H760M0 100H760M0 150H760M0 200H760","#eef2f7",{sw:1})}
function actorsHtml(sc,st,live){
  return sc.actors.map(function(a){
    var p=st.pos[a.id];
    return '<g class="tms-a tms-'+a.kind+'" data-a="'+a.id+'" transform="'+xf(p)+'"'+(live?' style="transform:'+css(p)+';opacity:'+op(p)+'"':' opacity="'+op(p)+'"')+'>'+a.art+'</g>';
  }).join("");
}
/* រូបនឹងមួយជំហាន (បោះពុម្ព/PDF)៖ ប្រើ attribute ប៉ុណ្ណោះ មិនពឹងលើ CSS animation */
function frame(k,i,label){
  var sc=scene(k),n=sc.steps.length;i=Math.max(0,Math.min(n-1,i|0));var st=sc.steps[i];
  return open("tms-svg",label||"")+'<g>'+st.under+'</g><g>'+actorsHtml(sc,st,false)+'</g><g>'+st.over+'</g>'+banner(st,i,n)+'</svg>';
}

/* ---------- ផ្ទាំងចលនា ---------- */
var DUR=4600,TOUR=1500;
function mount(host,k,o){
  o=o||{};
  var sc=scene(k),n=sc.steps.length,i=0,timer=null,tour=null,playing=false;
  var names=o.names||[];
  var still=false;try{still=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
  host.innerHTML='<div class="tms-stage">'+open("tms-svg tms-live",o.label||"")+'<g class="tms-under"></g><g class="tms-actors">'+actorsHtml(sc,sc.steps[0],true)+'</g><g class="tms-over"></g><g class="tms-ban"></g></svg></div>'+
    '<p class="tms-cap" aria-live="polite"></p>'+
    '<div class="tms-ctl"><button type="button" data-tms="prev">◀ ជំហានមុន</button><button type="button" id="tmPlay" class="primary" data-tms="play">▶ មើលចលនាជំហាន</button><button type="button" data-tms="next">ជំហានបន្ទាប់ ▶</button>'+
    '<span class="tms-pills" role="group" aria-label="ជ្រើសជំហាន">'+sc.steps.map(function(s,j){return '<button type="button" data-tms="'+j+'" aria-label="ជំហានទី '+(j+1)+(names[j]?" "+es(names[j]):"")+'">'+(j+1)+'</button>'}).join("")+'</span>'+
    '<button type="button" id="tmPrint">🖨️ បោះពុម្ព / រក្សាទុក PDF</button></div>';
  var q=function(s){return host.querySelector(s)},els={};
  [].forEach.call(host.querySelectorAll(".tms-a"),function(g){els[g.getAttribute("data-a")]=g});
  function move(id,p){var g=els[id];g.setAttribute("transform",xf(p));g.style.transform=css(p);g.style.opacity=op(p)}
  function stopTour(){if(tour){clearInterval(tour);tour=null}}
  function go(j){
    i=Math.max(0,Math.min(n-1,j));var st=sc.steps[i];stopTour();
    q(".tms-under").innerHTML='<g class="tms-fade">'+st.under+'</g>';
    q(".tms-over").innerHTML=st.over;
    q(".tms-ban").innerHTML=banner(st,i,n);
    sc.actors.forEach(function(a){move(a.id,st.pos[a.id])});
    q(".tms-cap").textContent=(i+1)+". "+st.cap.join(" · ");
    [].forEach.call(host.querySelectorAll(".tms-pills button"),function(b,x){if(x===i)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current")});
    q("[data-tms=prev]").disabled=i===0;q("[data-tms=next]").disabled=i===n-1;
    if(st.tour&&!still){var t=0;tour=setInterval(function(){t=(t+1)%st.tour.pts.length;move(st.tour.id,st.tour.pts[t])},TOUR)}
    if(o.onStep)o.onStep(i);
  }
  function label(){var b=q("[data-tms=play]");b.textContent=playing?"⏸ ផ្អាក":"▶ មើលចលនាជំហាន";b.setAttribute("aria-pressed",String(playing))}
  function pause(){if(timer){clearTimeout(timer);timer=null}playing=false;label()}
  function tick(){timer=setTimeout(function(){go(i+1);if(i<n-1)tick();else timer=setTimeout(pause,DUR)},DUR)}
  function play(){
    if(playing)return pause();
    playing=true;label();
    if(i===n-1){go(0);tick()}else{go(i+1);if(i<n-1)tick();else timer=setTimeout(pause,DUR)}
  }
  function act(a){if(a==="play")return play();pause();go(a==="prev"?i-1:a==="next"?i+1:+a)}
  host.onclick=function(e){var b=e.target.closest("[data-tms]");if(b)act(b.getAttribute("data-tms"))};
  go(0);
  return {go:function(j){pause();go(j)},act:act,step:function(){return i},destroy:function(){pause();stopTour();host.onclick=null}};
}
window.TMSTAGE={scene:scene,frame:frame,mount:mount,keys:Object.keys(MAKE),W:W,H:H};
})();
