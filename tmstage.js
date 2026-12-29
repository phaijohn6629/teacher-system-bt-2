/* ===== 🎬 ផ្ទាំងថ្នាក់រៀនចលនា (Classroom Simulation Stage) · ឃ្លាំងវិធីសាស្ត្របង្រៀន p22 =====
   SVG viewBox 760×300 · គ្មានបណ្ណាល័យខាងក្រៅ · គ្មាន emoji/<defs>/id ក្នុង SVG (បោះពុម្ពមិនបាក់)
   Scene = TMSTAGE.scene(key) → {actors:[{id,art}], steps:[{pos:{id:[x,y,scale,opacity]}, from, under, over, cap:[បន្ទាត់…], tour}]}
   - from (ស្រេចចិត្ត) = ទីតាំងចាប់ផ្ដើម ដែល actors រអិលចេញពីទីនោះពេលចូលជំហាន (បោះពុម្ពមិនប្រើ)
   - actors (សិស្ស · គ្រូ · កាត · id កាតផ្ដើមដោយ «c») នៅដដែលក្នុង DOM ហើយ «រអិល» តាម CSS transform រវាងជំហាន
   - under/over = ផ្ទៃខាងក្រោម/លើ actors ដែលប្ដូរតាមជំហាន
   TMSTAGE.frame(key,i) = រូបនឹង (សម្រាប់បោះពុម្ព) · TMSTAGE.mount(host,key,opts) = ផ្ទាំងចលនា */
(function(){
"use strict";
var W=760,H=300;
var COL=["#2563eb","#16a34a","#d97706","#dc2626"];
var NAVY="#1e3a8a",INK="#1e293b",MUTE="#64748b",GREEN="#16a34a",GOLD="#f59e0b";
function es(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function n1(v){return Math.round(v*10)/10}
/* π ក្នុងពុម្ពខ្មែរមើលដូច Π → ប្រើពុម្ព serif */
function gk(s){return es(s).replace(/π/g,'<tspan font-family="Times New Roman,serif" font-size="115%">π</tspan>')}

/* ---------- រូបមូលដ្ឋាន ---------- */
function T(x,y,s,o){o=o||{};return '<text x="'+n1(x)+'" y="'+n1(y)+'" text-anchor="'+(o.a||"middle")+'" font-size="'+(o.f||11)+'"'+(o.b?' font-weight="700"':'')+' fill="'+(o.c||INK)+'">'+gk(s)+'</text>'}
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

/* ---------- ជំនួយសម្រាប់ scene ៧–១២ ---------- */
/* អត្ថបទគណិត៖ «a^{m+n}» → និទស្សន្តជា tspan (មិនពឹងលើតួអក្សរ superscript) */
function MT(x,y,s,o){
  o=o||{};var f=o.f||11,up=n1(f*.42),h="",back=false;
  String(s).split(/\^\{([^}]*)\}/).forEach(function(t,i){
    if(i%2){h+='<tspan dy="'+(back?0:-up)+'" font-size="'+n1(f*.72)+'">'+gk(t)+'</tspan>';back=true}
    else if(t){h+=back?'<tspan dy="'+up+'">'+gk(t)+'</tspan>':gk(t);back=false}
  });
  return '<text x="'+n1(x)+'" y="'+n1(y)+'" text-anchor="'+(o.a||"middle")+'" font-size="'+f+'"'+(o.b?' font-weight="700"':'')+' fill="'+(o.c||INK)+'">'+h+'</text>';
}
/* លើកឡើងពីក្រោម (ច្បាប់ «ហោះ» ទៅក្ដារ) */
function RISE(dl,inner){return '<g class="tms-rise" style="animation-delay:'+dl+'s">'+inner+'</g>'}
function BOARD(x,y,w,h){return R(x,y,w,h,"#14532d","#a16207",{r:5,sw:4})}
function PILL(x,y,w,t,fill,c){return R(x,y,w,22,fill,null,{r:11})+T(x+w/2,y+15,t,{f:10.5,b:1,c:c||"#fff"})}
/* ប្រអប់មានចំណងជើង + បន្ទាត់ */
function BOX(x,y,w,h,col,title,lines,o){
  o=o||{};var s=R(x,y,w,h,o.fill||"#fff",col,{sw:o.sw||1.8}),cx=x+w/2,gap=o.gap||18;
  if(title)s+=T(cx,y+17,title,{f:11,b:1,c:col});
  lines.forEach(function(l,i){s+=MT(cx,y+(title?36:18)+i*gap,l,{f:o.f||11,b:o.b,c:o.c||INK})});
  return s;
}
function TABLE(x,y,rx){return E(x,y,rx||26,17,"#fef3c7","#d6a756")}
/* ក្រុម ៣ តុ · សិស្ស ៣ នាក់ក្នុងមួយក្រុម */
var G3=[140,380,620];
function nine(){var A=[],i;for(i=0;i<9;i++)A.push(stu("s"+i,COL[Math.floor(i/3)]));return A}
function round(y){var o={},i,S=[[-44,0],[0,24],[44,0]];for(i=0;i<9;i++)o["s"+i]=[G3[Math.floor(i/3)]+S[i%3][0],y+S[i%3][1]];return o}
function tables3(y,label){var s="",g;for(g=0;g<3;g++)s+=TABLE(G3[g],y+2)+(label===false?"":T(G3[g],y-21,"ក្រុម "+(g+1),{f:10,b:1,c:"#92400e"}));return s}
function withT(o,x,y){o.T=[x,y];return o}

/* ---------- ៧. Problem-Based Learning ---------- */
function pbl(){
  var A=nine();A.push(teacher());
  var plan=P("M152 36h96","#fde68a",{sw:6})+R(160,40,80,38,"none","#fff",{r:1,sw:2})+T(200,30,"ជញ្ជាំង",{f:9,c:"#fde68a"})+MT(151,63,"x",{f:12,b:1,c:"#fde047"})+MT(250,63,"x",{f:12,b:1,c:"#fde047"})+MT(200,92,"y",{f:12,b:1,c:"#fde047"});
  var b1=BOARD(130,8,500,96)+plan+T(445,34,"បញ្ហាជីវិតពិត",{f:12,b:1,c:"#fde047"})+T(445,58,"មានរបង 40 m ព័ទ្ធសួនចតុកោណកែងជាប់ជញ្ជាំង",{f:11,c:"#fff"})+T(445,76,"(ព័ទ្ធតែ 3 ជ្រុង)",{f:10.5,c:"#d1fae5"})+T(445,95,"តើវិមាត្រណាឱ្យផ្ទៃក្រឡាធំបំផុត?",{f:11.5,b:1,c:"#fff"});
  var strip=BOARD(190,6,380,26)+T(380,24,"បញ្ហា៖ របង 40 m · រកផ្ទៃសួនធំបំផុត",{f:11,b:1,c:"#fff"});
  var kn=BOX(140,40,235,92,GREEN,"ដឹងហើយ",["របងសរុប 40 m","ព័ទ្ធ 3 ជ្រុង (ជញ្ជាំង 1)","សួនរាងចតុកោណកែង"],{fill:"#f0fdf4"})+
         BOX(385,40,235,92,"#d97706","ត្រូវរក",["ទំនាក់ទំនងរវាង x និង y","ផ្ទៃ S ជាអនុគមន៍នៃ x","តម្លៃ x ដែល S ធំបំផុត"],{fill:"#fffbeb"});
  var work=BOX(50,40,180,84,COL[0],"តារាងសាកល្បង",["x = 5  →  S = 150","x = 10  →  S = 200","x = 15  →  S = 150"],{gap:16,f:10.5})+
    BOX(290,40,180,84,COL[1],"សរសេរអនុគមន៍",["2x + y = 40","S = x(40 − 2x)","S = −2x^{2} + 40x"],{gap:16,f:10.5})+
    BOX(530,40,180,84,COL[2],"គូរក្រាប",[],{})+P("M566 66v48h112","#475569")+P("M572 112Q620 36 668 112",COL[2],{sw:2.5})+C(620,74,3.5,"#dc2626")+T(654,72,"(10 ; 200)",{f:9.5,b:1});
  var sol=BOARD(220,8,320,130)+T(380,30,"ដំណោះស្រាយរបស់ក្រុម",{f:12,b:1,c:"#fde047"})+MT(380,56,"S = x(40 − 2x) = −2(x − 10)^{2} + 200",{f:12.5,c:"#fff"})+MT(380,84,"x = 10 m  ,  y = 20 m",{f:13,b:1,c:"#fff"})+MT(380,114,"ផ្ទៃធំបំផុត  S = 200 m^{2}",{f:13.5,b:1,c:"#bbf7d0"});
  var sum=R(180,8,400,130,"#fff",NAVY,{sw:2})+T(380,30,"ឆ្លុះបញ្ចាំង និងសង្ខេប",{f:12,b:1,c:NAVY}),ck="";
  ["បកប្រែបញ្ហាពិតជាអនុគមន៍ដឺក្រេទី 2","រកតម្លៃអតិបរមាត្រង់កំពូលប៉ារ៉ាបូល","ផ្ទៀងផ្ទាត់ចម្លើយជាមួយស្ថានភាពពិត"].forEach(function(t,i){sum+=T(232,62+i*28,t,{a:"start",f:11.5});ck+=CHECK(206,58+i*28,n1(.6+i*.35),9)});
  var s4=round(180);s4.s1=[186,70];s4.s4=[186,118];s4.s7=[574,118];
  var done="",p5=round(180),k;for(k=0;k<9;k++)done+=CHECK(p5["s"+k][0]+12,p5["s"+k][1]-11,n1(1.4+k*.08),7);
  return {actors:A,steps:[
    {pos:withT(round(180),690,66),under:b1+tables3(180),over:QM(76,142,.8,9)+QM(262,142,1.1,9)+QM(502,142,1.4,9),cap:["គ្រូបង្ហាញបញ្ហាជីវិតពិតដែលគ្មានចម្លើយភ្លាមៗ","សិស្សអានបញ្ហា ហើយបកស្រាយជាពាក្យរបស់ខ្លួន"]},
    {pos:withT(round(180),690,80),under:strip+tables3(180),over:POP(.5,kn)+POP(.9,ARC(104,152,92,104,134,92,GREEN)+ARC(656,152,668,104,626,92,"#d97706")),cap:["ក្រុមបែងចែក «ដឹងហើយ» និង «ត្រូវរក»","ចែកការងារ ហើយកំណត់សំណួរដែលត្រូវស្រាវជ្រាវ"]},
    {pos:withT(round(184),260,150),under:work+tables3(184,false),over:"",tour:{id:"T",pts:[[260,150],[500,150],[716,150]]},cap:["ក្រុមស្រាវជ្រាវ និងគណនាតាមវិធីផ្សេងៗ","គ្រូដើរសួរសំណួរណែនាំ ដោយមិនប្រាប់ចម្លើយ"]},
    {pos:withT(s4,690,66),under:tables3(180)+sol,over:POP(.8,RING(186,70,0))+BULB(574,70,1.2),cap:["តំណាងក្រុមស្នើដំណោះស្រាយលើក្ដារខៀន","ថ្នាក់ប្រៀបធៀបវិធី និងចោទសួរហេតុផល"]},
    {pos:withT(p5,654,74),under:sum+tables3(180),over:ck+done,cap:["ឆ្លុះបញ្ចាំង៖ អ្វីដែលបានរៀន និងវិធីដែលបានប្រើ","គ្រូសង្ខេប ហើយភ្ជាប់ទៅបញ្ហាស្រដៀងគ្នា"]}
  ]};
}

/* ---------- ៨. Project-Based Learning ---------- */
function prbl(){
  var A=nine();A.push(teacher());
  var DX=[-52,0,52],ROLE=["ប្រធាន","គណនា","រចនា"];
  function row(y){var o={},i;for(i=0;i<9;i++)o["s"+i]=[G3[Math.floor(i/3)]+DX[i%3],y];return o}
  function desks(y){var s="",g;for(g=0;g<3;g++)s+=R(G3[g]-80,y-8,160,28,"#fef3c7","#d6a756",{r:14})+T(G3[g],y+46,"ក្រុម "+(g+1),{f:10,c:MUTE});return s}
  function roles(y){var s="",i;for(i=0;i<9;i++){var x=G3[Math.floor(i/3)]+DX[i%3];s+=POP(n1(.5+i*.08),R(x-23,y+14,46,17,"#fff",NAVY,{r:8,sw:1})+T(x,y+26,ROLE[i%3],{f:9,b:1,c:NAVY}))}return s}
  function school(x,y){var s=R(x,y,62,58,"#e0f2fe","#0369a1",{r:2})+P("M"+(x-5)+" "+y+"L"+(x+31)+" "+(y-17)+"L"+(x+67)+" "+y,"#0369a1",{fill:"#bae6fd"}),i,j;for(i=0;i<3;i++)for(j=0;j<2;j++)s+=R(x+8+i*18,y+9+j*20,10,12,"#fff","#0369a1",{r:1,sw:1});return s}
  var q1=R(130,8,500,104,"#fff",NAVY,{sw:2})+school(156,40)+T(428,34,"សំណួរគន្លឹះនៃគម្រោង",{f:12,b:1,c:NAVY})+T(428,60,"តើអគារសាលាយើងខ្ពស់ប៉ុន្មានម៉ែត្រ",{f:12,b:1})+T(428,80,"ដោយមិនបាច់ឡើងដល់ដំបូល?",{f:12,b:1})+T(428,101,"ផលិតផល៖ ឧបករណ៍វាស់មុំ + ផ្ទាំងរបាយការណ៍",{f:10.5,c:MUTE});
  var pl=T(380,26,"ផែនការគម្រោង (2 សប្ដាហ៍)",{f:12,b:1,c:NAVY}),arr="";
  [["វាស់ទីវាល","ថ្ងៃទី 1–3"],["គណនា","ថ្ងៃទី 4–5"],["ផលិតស្នាដៃ","ថ្ងៃទី 6–9"],["បង្ហាញ","ថ្ងៃទី 10"]].forEach(function(t,i){var x=68+i*166;pl+=BOX(x,40,126,52,"#2563eb",t[0],[t[1]],{f:10.5});if(i<3)arr+=ARC(x+130,66,x+145,58,x+162,66,GOLD,{sw:2})});
  var tri=R(56,6,648,100,"#fff","#cbd5e1")+school(250,38)+P("M80 96H312","#475569")+P("M92 92L250 22","#dc2626",{sw:2,d:"6 4"})+P("M92 92H250","#2563eb",{sw:2})+P("M130 92Q130 82 126 77","#dc2626")+T(150,86,"35°",{f:10,b:1,c:"#dc2626"})+T(180,104,"d = 20 m",{f:10,b:1,c:"#2563eb"})+C(92,92,4,NAVY)+T(520,36,"ត្រីកោណមាត្រក្នុងជីវិតពិត",{f:11.5,b:1,c:NAVY})+T(520,62,"h = d · tan 35° + កម្ពស់ភ្នែក",{f:11.5})+T(520,88,"h ≈ 20 × 0.70 + 1.5 = 15.5 m",{f:12,b:1,c:GREEN});
  var bars="";[70,55,85].forEach(function(v,g){var x=G3[g]-70;bars+=T(G3[g],119,"វឌ្ឍនភាព "+v+"%",{f:10,b:1,c:COL[g]})+R(x,124,140,9,"#e2e8f0",null,{r:4})+R(x,124,v*1.4,9,COL[g],null,{r:4,cls:"tms-bar1"})});
  function poster(g,y,h,title,line){var x=G3[g];return R(x-72,y,144,h,"#fff",COL[g],{sw:2})+T(x,y+18,title,{f:11,b:1,c:COL[g]})+P("M"+(x-48)+" "+(y+h-10)+"V"+(y+30)+"L"+(x-6)+" "+(y+h-10)+"Z","#64748b",{sw:1.5})+T(x+28,y+h-16,line,{f:10,b:1})}
  var posters="",fb="",tk=["វាស់ 3 ដង រកមធ្យម","បន្ថែមកម្ពស់ភ្នែក","គូររូបឱ្យច្បាស់ជាងនេះ"],g;
  for(g=0;g<3;g++){posters+=poster(g,66,66,"ព្រាងទី 2","h ≈ ?");fb+=POP(n1(.8+g*.3),R(G3[g]-80,10,160,30,"#fef9c3","#ca8a04",{r:15})+P("M"+(G3[g]-10)+" 40l8 14l12 -14","#ca8a04",{fill:"#fef9c3",sw:1.5})+T(G3[g],30,tk[g],{f:10.5,b:1,c:"#854d0e"}))}
  var p4=row(196),i;for(i=0;i<3;i++)p4["s"+(i*3+2)]=[G3[(i+1)%3]+52,152];
  var show=R(150,4,460,28,NAVY,null,{r:14})+T(380,23,"ថ្ងៃតាំងពិព័រណ៍គម្រោង · អញ្ជើញភ្ញៀវ",{f:11.5,b:1,c:"#fff"}),guests="",stars="";
  ["h ≈ 15.5 m","h ≈ 15.3 m","h ≈ 15.6 m"].forEach(function(t,g){show+=poster(g,42,84,"ស្នាដៃក្រុម "+(g+1),t);stars+=POP(n1(1+g*.25),STAR(G3[g]+70,46,13,GOLD))});
  var p5={};for(i=0;i<3;i++){p5["s"+(i*3)]=[G3[i]-98,100];p5["s"+(i*3+1)]=[G3[i]-36,164];p5["s"+(i*3+2)]=[G3[i]+36,164]}
  [92,200,320,440,560,668].forEach(function(x){guests+='<g transform="translate('+x+' 216)">'+PERSON("#94a3b8")+'</g>'});
  guests+=T(380,244,"ឪពុកម្ដាយ · គ្រូ · សិស្សថ្នាក់ផ្សេង",{f:10,c:MUTE});
  return {actors:A,steps:[
    {pos:withT(row(180),694,70),under:q1+desks(180),over:QM(78,150,.8,9)+QM(260,146,1.1,9)+QM(500,146,1.4,9),cap:["ចាប់ផ្ដើមពីសំណួរគន្លឹះដែលភ្ជាប់នឹងជីវិតពិត","គ្រូបញ្ជាក់ផលិតផល និងលក្ខណៈវិនិច្ឆ័យជាមុន"]},
    {pos:withT(row(172),380,124),under:pl+arr+desks(172),over:roles(172),cap:["ក្រុមរៀបចំផែនការ កាលវិភាគ និងចែកតួនាទី","ប្រធាន · អ្នកគណនា · អ្នករចនា ទទួលខុសត្រូវរៀងខ្លួន"]},
    {pos:withT(row(192),260,160),under:tri+bars+desks(192),over:"",tour:{id:"T",pts:[[260,160],[500,160],[724,160]]},cap:["វាស់មុំ និងចម្ងាយ គណនា ហើយផលិតស្នាដៃ","គ្រូធ្វើជាអ្នកប្រឹក្សា តាមដានវឌ្ឍនភាពក្រុមនីមួយៗ"]},
    {pos:withT(p4,732,100),under:posters+desks(196),over:fb+POP(.5,ARC(222,150,260,128,298,150,NAVY)+ARC(462,150,500,128,538,150,NAVY)),cap:["មិត្តពីក្រុមផ្សេងមកផ្ដល់មតិយោបល់","ក្រុមកែលម្អស្នាដៃតាមមតិ មុនថ្ងៃបង្ហាញ"]},
    {pos:withT(p5,732,196),under:show+guests,over:stars+POP(.6,RING(42,100,0)+RING(282,100,.9)+RING(522,100,1.8)),cap:["ក្រុមបង្ហាញផលិតផលជាសាធារណៈ ហើយឆ្លើយសំណួរ","វាយតម្លៃទាំងផលិតផល ដំណើរការ និងការសហការ"]}
  ]};
}

/* ---------- ៩. Discovery Learning ---------- */
function discover(){
  var A=nine();A.push(teacher());
  function lid(x,y,r){return C(x,y,r,"#fecaca","#b91c1c",{sw:2})+C(x,y,2,"#b91c1c")}
  var things="",g;
  for(g=0;g<3;g++){var x=G3[g],r=[11,15,19][g];things+=lid(x-24,132,r)+P("M"+(x+4)+" 126q10 -16 18 0t18 0","#7c3aed",{sw:2.5})+R(x+2,138,46,9,"#fde68a","#b45309",{r:2,sw:1})+P("M"+(x+10)+" 138v5M"+(x+20)+" 138v4M"+(x+30)+" 138v5M"+(x+40)+" 138v4","#b45309",{sw:1})}
  var b1=BOARD(190,14,380,62)+T(380,40,"ពិសោធន៍៖ គម្របមូល · ខ្សែ · បន្ទាត់",{f:12,b:1,c:"#fff"})+T(380,63,"តើមានអ្វីគួរឱ្យចាប់អារម្មណ៍?",{f:11,c:"#d1fae5"});
  var data="",mag="";
  [["d = 7 cm","C ≈ 22 cm"],["d = 10 cm","C ≈ 31.4 cm"],["d = 14 cm","C ≈ 44 cm"]].forEach(function(t,g){var x=G3[g];data+=BOX(x-72,40,144,80,COL[g],"ក្រុម "+(g+1),[t[0],t[1]],{gap:17})+R(x-54,96,108,19,"#fef9c3","#facc15",{r:9,sw:1})+T(x,110,"C ÷ d ≈ 3.14",{f:10.5,b:1,c:"#92400e"});
    mag+=POP(n1(.8+g*.25),'<g class="tms-bob">'+C(x+78,50,13,"none",NAVY,{sw:3})+P("M"+(x+87)+" 60l12 13",NAVY,{sw:5})+'</g>')});
  var pat=POP(1.5,P("M196 105H324M436 105H564",GOLD,{sw:2.5,d:"6 5",cls:"tms-flow"}));
  function law(dl){return RISE(dl,R(214,8,332,82,"none",GOLD,{r:12,sw:5,cls:"tms-glow"})+BOARD(220,14,320,70)+T(380,37,"ទ្រឹស្ដីដែលរកឃើញ",{f:11,b:1,c:"#fde047"})+T(380,68,"C = π · d    (π ≈ 3.14)",{f:17,b:1,c:"#fff"}))}
  var up=POP(.3,ARC(140,150,130,80,208,58,GREEN)+ARC(380,148,372,124,380,96,GREEN)+ARC(620,150,630,80,552,58,GREEN));
  var ver=BOX(170,104,420,50,NAVY,"ផ្ទៀងផ្ទាត់ និងអនុវត្ត",["កង់មាន d = 60 cm  ៖  C ≈ 3.14 × 60 = 188.4 cm"],{});
  var p4=round(184),ck="",i;for(i=0;i<9;i++)ck+=CHECK(p4["s"+i][0]+12,p4["s"+i][1]-11,n1(1.2+i*.08),7);
  return {actors:A,steps:[
    {pos:withT(round(180),692,50),under:b1+tables3(180,false),over:POP(.5,things),cap:["គ្រូផ្ដល់សម្ភារៈពិសោធន៍ដល់តុនីមួយៗ","សិស្សប៉ះពាល់ សាកលេង ហើយស្មានជាមុន"]},
    {pos:withT(round(180),692,148),under:data+tables3(180),over:mag+pat,cap:["សិស្សវាស់ សាកល្បង កត់ត្រា និងសង្កេតយ៉ាងល្អិត","ប្រៀបធៀបលទ្ធផលរវាងក្រុម ដើម្បីរកលំនាំ"]},
    {pos:withT(round(184),692,50),under:tables3(184),over:up+law(.4)+BULB(180,30,1)+BULB(580,30,1.2)+BULB(204,150,1.4)+BULB(444,150,1.6),cap:["ភ្លឺស្វាង! សិស្សរកឃើញច្បាប់ដោយខ្លួនឯង","ច្បាប់ដែលរកឃើញ ត្រូវសរសេរឡើងលើក្ដារ"]},
    {pos:withT(p4,692,50),under:law(0)+tables3(184)+ver,over:ck,cap:["សាកល្បងច្បាប់ជាមួយវត្ថុថ្មីដែលមិនទាន់វាស់","អនុវត្តរូបមន្ត ហើយផ្ទៀងផ្ទាត់លទ្ធផល"]}
  ]};
}

/* ---------- ១០. Deductive Learning (ច្បាប់ → ឧទាហរណ៍) ---------- */
function deduct(){
  var A=[],i,DXs=[110,290,470,650];
  for(i=0;i<8;i++)A.push(stu("s"+i,COL[Math.floor(i/2)]));
  A.push(teacher());
  function pairs(y,dx){var o={},i;for(i=0;i<8;i++)o["s"+i]=[DXs[Math.floor(i/2)]+(i%2?dx:-dx),y];return o}
  function desks(y){var s="",k;for(k=0;k<4;k++)s+=R(DXs[k]-46,y+14,92,13,"#fef3c7","#d6a756",{r:4});return s}
  function law(dl){return POP(dl,R(204,6,352,78,"none",GOLD,{r:12,sw:5,cls:"tms-glow"})+BOARD(210,12,340,66)+T(380,33,"ច្បាប់ / រូបមន្ត (ប្រាប់មុន)",{f:11,b:1,c:"#fde047"})+MT(380,63,"(a + b)^{2} = a^{2} + 2ab + b^{2}",{f:17,b:1,c:"#fff"}))}
  var ex=POP(.5,ARC(250,82,180,82,185,108,NAVY)+ARC(510,82,580,82,575,108,NAVY))+
    POP(.9,BOX(60,112,290,60,"#2563eb","ឧទាហរណ៍គំរូ 1",["(x + 3)^{2} = x^{2} + 6x + 9"],{f:12.5,b:1}))+
    POP(1.2,BOX(410,112,290,60,"#9333ea","ឧទាហរណ៍គំរូ 2",["101^{2} = 10000 + 200 + 1 = 10201"],{f:12.5,b:1}));
  var guide="",gx=["(x + 5)^{2} = ?","(2x + 1)^{2} = ?","(a + 4)^{2} = ?","52^{2} = ?"],k;
  for(k=0;k<4;k++)guide+=POP(n1(.3+k*.15),ARC(290+k*60,82,380+(k-1.5)*150,96,DXs[k],124,GOLD))+POP(n1(.8+k*.15),R(DXs[k]-60,128,120,32,"#fff",NAVY)+MT(DXs[k],149,gx[k],{f:12,b:1}));
  var solo="",ck="",sx=[["(3x + 2)^{2} =","9x^{2} + 12x + 4"],["(x + 7)^{2} =","x^{2} + 14x + 49"],["(2a + 5)^{2} =","4a^{2} + 20a + 25"],["103^{2} =","10609"]];
  for(k=0;k<4;k++){solo+=R(DXs[k]-66,104,132,58,"#fff","#cbd5e1")+MT(DXs[k],127,sx[k][0],{f:12})+MT(DXs[k],149,sx[k][1],{f:12,b:1,c:"#14532d"});ck+=CHECK(DXs[k]+62,106,n1(1+k*.25),10)}
  return {actors:A,steps:[
    {pos:withT(pairs(198,24),160,50),under:desks(198),over:law(.2),cap:["គ្រូបង្ហាញច្បាប់ ឬរូបមន្តជាមុននៅលើក្ដារ","ពន្យល់អត្ថន័យនិមិត្តសញ្ញា និងលក្ខខណ្ឌប្រើ"]},
    {pos:withT(pairs(206,24),702,50),under:desks(206),over:law(0)+ex,cap:["ច្បាប់បំបែកចុះក្រោមជាឧទាហរណ៍គំរូពីរ","គ្រូបង្ហាញការជំនួសតម្លៃចូលរូបមន្តម្ដងមួយជំហាន"]},
    {pos:withT(pairs(194,24),200,194),under:desks(194),over:law(0)+guide,tour:{id:"T",pts:[[200,194],[380,194],[560,194]]},cap:["អនុវត្តដឹកនាំ៖ សិស្សធ្វើជាគូនៅតុ","គ្រូដើរពិនិត្យ និងកែកំហុសភ្លាមៗ"]},
    {pos:withT(pairs(194,34),702,50),under:desks(194)+solo,over:law(0)+ck,cap:["សិស្សអនុវត្តលំហាត់ដោយឯករាជ្យ","ពិនិត្យចម្លើយ ហើយសង្ខេបកំហុសញឹកញាប់"]}
  ]};
}

/* ---------- ១១. Combined Inductive–Deductive ---------- */
function combo(){
  var CS=["2^{2} · 2^{3} = 32 = 2^{5}","3^{2} · 3^{4} = 729 = 3^{6}","5^{1} · 5^{3} = 625 = 5^{4}"],A=[],k,i;
  for(k=0;k<3;k++)A.push({id:"c"+k,kind:"card",art:R(-90,-19,180,38,"#eff6ff","#60a5fa")+MT(0,6,CS[k],{f:13,b:1})});
  A=A.concat(nine());A.push(teacher());
  function pos(y,tx,ty,cards){var o=round(y),k;for(k=0;k<3;k++)o["c"+k]=cards?[G3[k],cards,1,1]:[380,50,.25,0];return withT(o,tx,ty)}
  function phase(n){return PILL(8,10,150,n===1?"① អនុមានរួម":n===2?"↔ ស្ពានភ្ជាប់":"② អនុមានញែក",n===1?"#2563eb":n===2?"#9333ea":GREEN)}
  var ghost=R(220,10,320,70,"#f8fafc","#cbd5e1",{d:"6 5"})+T(380,50,"ច្បាប់រួម = ?",{f:14,c:"#94a3b8"});
  function law(dl){return POP(dl,R(214,4,332,82,"none",GOLD,{r:12,sw:5,cls:"tms-glow"})+R(220,10,320,70,"#dcfce7",GREEN,{r:9,sw:2})+T(380,33,"ច្បាប់រួមដែលសិស្សរកឃើញ",{f:11,c:"#166534"})+MT(380,64,"a^{m} · a^{n} = a^{m+n}",{f:19,b:1,c:"#14532d"}))}
  var up=POP(.2,ARC(140,156,120,60,212,46,GREEN)+ARC(380,154,372,120,380,92,GREEN)+ARC(620,156,640,60,548,46,GREEN));
  var form=BOARD(200,8,360,92)+T(380,29,"រូបមន្តផ្លូវការ",{f:11,b:1,c:"#fde047"})+MT(380,58,"a^{m} · a^{n} = a^{m+n}",{f:18,b:1,c:"#fff"})+T(380,86,"លក្ខខណ្ឌ៖ គោលដូចគ្នា · m, n ជាចំនួនគត់វិជ្ជមាន",{f:10.5,c:"#d1fae5"});
  var ext=BOX(42,110,320,48,"#9333ea","ពង្រីក",["បើ a ≠ 0 ពិតចំពោះ m, n ជាចំនួនគត់"],{})+BOX(398,110,320,48,"#dc2626","ប្រយ័ត្ន! គោលខុសគ្នា",["2^{3} · 3^{2} = 72 ≠ 6^{5}"],{});
  var pr=[["2^{x} · 2^{3} = 128","x = 4"],["x^{5} · x^{−2} = x^{3}","(x ≠ 0)"],["3^{x} · 3^{x+2} = 81","x = 1"]],br="",ck="";
  for(k=0;k<3;k++){br+=POP(n1(.3+k*.2),ARC(300+k*80,88,380+(k-1)*200,92,G3[k],108,GREEN))+POP(n1(.8+k*.2),R(G3[k]-84,112,168,48,"#fff",NAVY)+MT(G3[k],132,pr[k][0],{f:12,b:1})+MT(G3[k],152,pr[k][1],{f:11.5,b:1,c:GREEN}));ck+=CHECK(G3[k]+82,114,n1(1.6+k*.25),10)}
  var p4=pos(188,694,46);
  for(i=0;i<9;i+=3)ck+=CHECK(p4["s"+(i+1)][0]+14,p4["s"+(i+1)][1]-4,n1(2.2+i*.05),8);
  return {actors:A,steps:[
    {pos:pos(188,694,46,140),under:ghost+phase(1)+tables3(188,false),over:QM(190,45,1,10)+QM(570,45,1.3,10),cap:["សង្កេតឧទាហរណ៍ជាក់ស្ដែង ៣ ករណីនៅតុ","សិស្សគណនា ហើយប្រៀបធៀបនិទស្សន្ត"]},
    {pos:pos(188,694,46),under:phase(1)+tables3(188),over:up+law(.9)+BULB(190,30,1.5)+BULB(570,30,1.7),cap:["ករណីទាំងបីរួមចូលគ្នាជាច្បាប់រួមតែមួយ","សិស្សនិយាយច្បាប់ជាពាក្យរបស់ខ្លួនសិន"]},
    {pos:pos(196,612,54),under:form+phase(2)+tables3(196),over:POP(.6,ext)+POP(.9,RING(612,54,0)),cap:["គ្រូបញ្ជាក់រូបមន្ត លក្ខខណ្ឌ និងពង្រីកច្បាប់","បង្ហាញករណីដែលមិនអាចប្រើច្បាប់បាន"]},
    {pos:p4,under:phase(3)+tables3(188,false),over:law(0)+br+ck,cap:["ច្បាប់បែកសាខាចុះទៅតុ ដើម្បីដោះស្រាយលំហាត់ថ្មី","អនុវត្តលំហាត់កម្រិតខ្ពស់ និងកម្រិតប្រឡង"]}
  ]};
}

/* ---------- ១២. Direct Instruction (I Do · We Do · You Do) ---------- */
function direct(){
  var A=[],i,CXd=[150,303,457,610];
  for(i=0;i<8;i++)A.push(stu("s"+i,COL[i%4]));
  A.push(teacher());
  function rows(y1,y2,tx,ty){var o={},i;for(i=0;i<8;i++)o["s"+i]=[CXd[i%4],i<4?y1:y2];return withT(o,tx,ty)}
  function desks(y1,y2){var s="",i;for(i=0;i<8;i++)s+=R(CXd[i%4]-30,(i<4?y1:y2)+13,60,10,"#fef3c7","#d6a756",{r:3});return s}
  function bar(k){var s="";["I Do","We Do","You Do"].forEach(function(t,j){s+=PILL(8,10+j*28,86,t,j===k?NAVY:"#e2e8f0",j===k?"#fff":MUTE)});return s}
  var b1=BOARD(200,8,360,112)+T(380,32,"គោលបំណងថ្ងៃនេះ",{f:12,b:1,c:"#fde047"})+T(380,54,"ដោះស្រាយសមីការរាង ax + b = c",{f:12,c:"#fff"})+P("M230 68h300","#4ade80",{sw:1,d:"4 4"})+T(380,87,"រំលឹកមេរៀនចាស់",{f:11,b:1,c:"#fde047"})+T(380,108,"x + 4 = 9   →   x = 5",{f:12,c:"#fff"});
  var b2=BOARD(200,8,360,112)+T(380,30,"គ្រូធ្វើគំរូ (និយាយគំនិតឱ្យឮ)",{f:11,b:1,c:"#fde047"})+T(380,54,"2x + 5 = 17",{f:13.5,b:1,c:"#fff"})+T(380,76,"2x = 17 − 5 = 12      (ដក 5 ទាំងសងខាង)",{f:11.5,c:"#fff"})+T(380,98,"x = 12 ÷ 2 = 6",{f:13,b:1,c:"#bbf7d0"})+T(380,115,"ផ្ទៀងផ្ទាត់៖ 2(6) + 5 = 17",{f:9.5,c:"#d1fae5"});
  var b3=BOARD(200,8,360,92)+T(380,30,"ធ្វើរួមគ្នា",{f:11,b:1,c:"#fde047"})+T(380,55,"3x − 4 = 11",{f:14,b:1,c:"#fff"})+T(380,80,"ជំហានបន្ទាប់ត្រូវធ្វើអ្វី?",{f:11,c:"#d1fae5"});
  var talk=POP(.4,ARC(230,102,150,106,150,138,NAVY)+ARC(530,102,610,106,610,138,NAVY))+POP(1,ARC(303,148,296,128,314,104,GREEN)+ARC(457,148,464,128,446,104,GREEN))+
    POP(1.3,R(180,114,100,22,"#fff",GREEN,{r:11})+T(230,129,"3x = 15",{f:11,b:1,c:"#14532d"})+R(480,114,100,22,"#fff",GREEN,{r:11})+T(530,129,"x = 5",{f:11,b:1,c:"#14532d"}));
  var b4=BOARD(150,8,460,70)+T(380,32,"លំហាត់ឯករាជ្យ",{f:11,b:1,c:"#fde047"})+T(380,60,"① 5x + 2 = 27     ② 4x − 7 = 9     ③ x/3 + 1 = 5",{f:12.5,b:1,c:"#fff"});
  var p4=rows(124,198,226,160),ck="",sh="";
  for(i=0;i<8;i++){var x=p4["s"+i][0],y=p4["s"+i][1];sh+=R(x+17,y-7,15,19,"#fff",MUTE,{r:2,sw:1})+P("M"+(x+20)+" "+(y-2)+"h9M"+(x+20)+" "+(y+3)+"h9M"+(x+20)+" "+(y+8)+"h6",NAVY,{sw:1.2});ck+=CHECK(x+31,y+13,n1(1.2+i*.15),7)}
  return {actors:A,steps:[
    {pos:rows(158,210,146,66),under:b1+desks(158,210),over:"",cap:["គ្រូប្រាប់គោលបំណង ហើយរំលឹកមេរៀនចាស់","ពិនិត្យថាសិស្សមានមូលដ្ឋានគ្រប់គ្រាន់"]},
    {pos:rows(158,210,602,66),under:b2+bar(0)+desks(158,210),over:POP(.9,RING(602,66,0)),cap:["I Do៖ គ្រូពន្យល់ និងដោះស្រាយគំរូ","និយាយពីហេតុផលនៃជំហាននីមួយៗឱ្យសិស្សឮ"]},
    {pos:rows(158,210,602,66),under:b3+bar(1)+desks(158,210),over:talk,cap:["We Do៖ គ្រូ និងសិស្សដោះស្រាយរួមគ្នា","សួរទៅតុ សិស្សឆ្លើយត្រឡប់មកក្ដារវិញ"]},
    {pos:p4,under:b4+bar(2)+desks(124,198),over:sh+ck,tour:{id:"T",pts:[[226,160],[380,160],[534,160]]},cap:["You Do៖ សិស្សអនុវត្តដោយឯករាជ្យ","គ្រូដើរតាមដាន និងជួយអ្នកដែលនៅជាប់"]}
  ]};
}

/* ---------- ១៣. Think-Pair-Share ---------- */
function tps(){
  var A=[],i,PX=[110,290,470,650];
  for(i=0;i<8;i++)A.push(stu("s"+i,COL[Math.floor(i/2)]));
  A.push(teacher());
  function seats(y,dx){var o={},i;for(i=0;i<8;i++)o["s"+i]=[PX[Math.floor(i/2)]+(i%2?dx:-dx),y];return o}
  function desks(y,dx){var s="",i;for(i=0;i<8;i++)s+=R(PX[Math.floor(i/2)]+(i%2?dx:-dx)-22,y+14,44,11,"#fef3c7","#d6a756",{r:3});return s}
  var q=BOARD(170,8,420,104)+T(380,31,"សំណួរគិត",{f:12,b:1,c:"#fde047"})+MT(380,57,"y = x^{2}  និង  y = (x − 2)^{2} + 1",{f:14,b:1,c:"#fff"})+T(380,82,"ក្រាបទាំងពីរដូចគ្នា និងខុសគ្នាត្រង់ណា?",{f:11.5,c:"#fff"})+T(380,103,"រកកំពូល ហើយពន្យល់ការរំកិល",{f:10.5,c:"#d1fae5"});
  var small=BOARD(200,8,360,42)+MT(380,35,"y = x^{2}  និង  y = (x − 2)^{2} + 1",{f:13,b:1,c:"#fff"});
  var think="",talk="",k;
  for(k=0;k<8;k++){var x=PX[Math.floor(k/2)]+(k%2?44:-44);think+=POP(n1(.5+k*.12),C(x+7,168,2.5,"#fff",MUTE,{sw:1})+C(x+12,157,3.5,"#fff",MUTE,{sw:1})+'<g class="tms-bob">'+R(x-8,128,40,22,"#fff",MUTE,{r:11,sw:1})+C(x+2,139,2.5,MUTE)+C(x+12,139,2.5,MUTE)+C(x+22,139,2.5,MUTE)+'</g>')}
  for(k=0;k<4;k++){var c=PX[k];talk+=POP(n1(.8+k*.15),ARC(c-24,170,c,148,c+24,170,NAVY,{sw:2})+ARC(c+24,214,c,234,c-24,214,GREEN,{sw:2})+R(c-34,112,68,24,"#fff",COL[k],{r:12})+T(c,128,"ពិភាក្សា",{f:10.5,b:1,c:COL[k]}))}
  var ans=BOARD(150,8,460,104)+T(380,30,"គំនិតសំខាន់ពីគូសិស្ស",{f:12,b:1,c:"#fde047"}),ck="";
  [["រាងប៉ារ៉ាបូលដូចគ្នា (a = 1)",""],["កំពូល (0 ; 0) ទៅ (2 ; 1)",""],["រំកិលស្ដាំ 2 ឯកតា · ឡើងលើ 1 ឯកតា",""]].forEach(function(t,j){ans+=T(206,55+j*22,t[0],{a:"start",f:12,c:"#fff"});ck+=CHECK(184,51+j*22,n1(1+j*.35),8)});
  var p4=seats(202,44);p4.s2=[104,106];p4.s3=[104,150];p4.s6=[656,106];p4.s7=[656,150];
  var share=POP(.7,RING(104,106,0)+RING(104,150,.45)+RING(656,106,.9)+RING(656,150,1.35)+ARC(122,100,134,76,146,66,GOLD)+ARC(638,100,626,76,614,66,GOLD));
  return {actors:A,steps:[
    {pos:withT(seats(204,44),664,56),under:q+desks(204,44),over:QM(122,70,.9,11),cap:["គ្រូដាក់សំណួរដែលត្រូវការគិត នៅលើក្ដារ","ប្រាប់ពេលវេលា និងអ្វីដែលសិស្សត្រូវឆ្លើយ"]},
    {pos:withT(seats(204,44),664,56),under:small+desks(204,44),over:think,cap:["គិត (Think)៖ សិស្សម្នាក់ៗគិតដោយស្ងៀមស្ងាត់","សរសេរចម្លើយ ឬគំនូសព្រាងរបស់ខ្លួនមុន"]},
    {pos:withT(seats(186,24),700,66),under:small+desks(186,24),over:talk,cap:["ផ្គូផ្គង (Pair)៖ សិស្សរំកិលចូលជាគូ","ប្ដូរគំនិត ប្រៀបធៀបចម្លើយ ហើយកែលម្អរួមគ្នា"]},
    {pos:withT(p4,706,52),under:ans+desks(202,44),over:share+ck,cap:["ចែករំលែក (Share)៖ គូដែលបានជ្រើសបង្ហាញចម្លើយ","គ្រូកត់គំនិតសំខាន់លើក្ដារ និងបញ្ជាក់ចំណុចត្រឹមត្រូវ"]}
  ]};
}

/* ---------- ១៤. KWL ---------- */
function kwl(){
  var A=[],i,SX=[],KX=[137,380,623],KC=[COL[0],"#9333ea",GREEN];
  for(i=0;i<6;i++){SX.push(105+i*110);A.push(stu("s"+i,COL[i%4]))}
  function note(id,t,col,fill){A.push({id:id,kind:"card",art:R(-101,-13,202,26,fill,col,{r:6})+MT(0,4,t,{f:10.5,b:1})})}
  note("ck0","ផលបូកមុំក្នុង = 180°",COL[0],"#eff6ff");note("ck1","ពីតាហ្គរ៖ a^{2} + b^{2} = c^{2}",COL[0],"#eff6ff");
  note("cw0","? បើមិនកែង រកជ្រុងយ៉ាងណា",KC[1],"#faf5ff");note("cw1","? ពីតាហ្គរប្រើបានទេ",KC[1],"#faf5ff");
  note("cl0","ទ្រឹស្ដីបទកូស៊ីនុស រកជ្រុងបាន",GREEN,"#f0fdf4");note("cl1","ពីតាហ្គរ ប្រើតែត្រីកោណកែង",GREEN,"#f0fdf4");
  A.push(teacher());
  /* កាត៖ show = ជួរដែលបានដាក់ក្នុងតារាង · from = សិស្សម្ចាស់កាត */
  var OWN={ck0:0,ck1:1,cw0:2,cw1:3,cl0:4,cl1:5},COLN={ck:0,cw:1,cl:2};
  function cards(o,n){Object.keys(OWN).forEach(function(id){var k=COLN[id.slice(0,2)],j=+id.charAt(2);o[id]=k<n?[KX[k],70+j*34,1,1]:[SX[OWN[id]],196,.2,0]});return o}
  function pos(n,y,tx,ty){var o={},i;for(i=0;i<6;i++)o["s"+i]=[SX[i],y];return withT(cards(o,n),tx,ty)}
  function board(on){var s="";[["K · ដឹងហើយ"],["W · ចង់ដឹង"],["L · បានរៀន"]].forEach(function(t,k){var x=KX[k]-117,h=k===on;s+=R(x,6,234,132,"#fff",h?KC[k]:"#cbd5e1",{sw:h?3:1.5})+R(x+4,10,226,30,h?KC[k]:"#f1f5f9",null,{r:6})+T(KX[k],30,t[0],{f:12.5,b:1,c:h?"#fff":KC[k]})});return s}
  function desks(y){var s="",i;for(i=0;i<6;i++)s+=R(SX[i]-28,y+14,56,11,"#fef3c7","#d6a756",{r:3});return s}
  function fly(k){var s="",j;for(j=0;j<2;j++){var x=SX[k*2+j];s+=ARC(x,186,x,162,KX[k]+(j?40:-40),143,KC[k],{sw:2})}return POP(.7,s)}
  var work="",p3=pos(2,214,SX[0],164),k;
  for(k=0;k<6;k++)work+=POP(n1(.3+k*.12),R(SX[k]+17,205,16,20,"#fff",MUTE,{r:2,sw:1})+P("M"+(SX[k]+20)+" 211h10M"+(SX[k]+20)+" 216h10M"+(SX[k]+20)+" 221h6",NAVY,{sw:1.2}));
  var lesson=BOARD(150,144,460,36)+MT(380,167,"c^{2} = a^{2} + b^{2} − 2ab cos C",{f:13.5,b:1,c:"#fff"});
  var link="",ck="";
  for(k=0;k<2;k++){link+=POP(n1(1+k*.3),ARC(521,70+k*34,502,58+k*34,483,70+k*34,GREEN,{sw:2.2}));ck+=CHECK(KX[2]+108,70+k*34,n1(1.3+k*.3),9)+CHECK(KX[1]-108,70+k*34,n1(1.7+k*.3),9)}
  return {actors:A,steps:[
    {pos:pos(1,202,712,166),from:pos(0,202,712,166),under:board(0)+desks(202),over:fly(0),cap:["K៖ សិស្សប្រាប់អ្វីដែលដឹងហើយអំពីត្រីកោណ","គ្រូកត់គ្រប់គំនិតក្នុងជួរ K ដោយមិនទាន់កែ"]},
    {pos:pos(2,202,712,166),under:board(1)+desks(202),over:fly(1)+QM(40,168,1.2,10),cap:["W៖ សិស្សសរសេរសំណួរដែលចង់ដឹង","ឧ. តើរកជ្រុងដែលបាត់ ក្នុងត្រីកោណមិនកែង ដោយរបៀបណា?"]},
    {pos:pos(2,214,60,162),under:board(-1)+lesson+desks(214),over:work,tour:{id:"T",pts:[[60,162],[105,166],[655,166],[710,162]]},cap:["រៀន និងស្រាវជ្រាវ ដើម្បីឆ្លើយសំណួរក្នុងជួរ W","គ្រូបង្រៀន ណែនាំសកម្មភាព ហើយតាមដានសិស្សនៅតុ"]},
    {pos:pos(3,202,712,166),under:board(2)+desks(202),over:link+ck,cap:["L៖ សិស្សសរសេរអ្វីដែលបានរៀន ដាក់ក្នុងជួរ L","ភ្ជាប់ត្រឡប់ទៅសំណួរក្នុង W ថាឆ្លើយបានឬនៅ"]}
  ]};
}

/* ---------- ១៥. Cooperative Learning (តួនាទី ៤ ក្នុងក្រុម) ---------- */
function coop(){
  var ROLE=["ប្រធាន","កត់ត្រា","គណនា","រាយការណ៍"],SEAT=[[-62,-30],[62,-30],[-62,30],[62,30]],TY=158,A=[],g,r;
  for(g=0;g<3;g++)for(r=0;r<4;r++){var a=stu("s"+g+r,COL[r]);a.role=ROLE[r];a.art+=R(-24,12,48,15,"#fff",COL[r],{r:7,sw:1.5})+T(0,23,ROLE[r],{f:9,b:1,c:COL[r]});A.push(a)}
  A.push(teacher());
  function seats(tx,ty){var o={},g,r;for(g=0;g<3;g++)for(r=0;r<4;r++)o["s"+g+r]=[G3[g]+SEAT[r][0],TY+SEAT[r][1]];return withT(o,tx,ty)}
  function scatter(){var o={},k;for(k=0;k<12;k++)o["s"+Math.floor(k/4)+k%4]=[50+(k*5%12)*60,k%2?222:100];return withT(o,712,44)}
  function tables(){var s="",g;for(g=0;g<3;g++)s+=E(G3[g],TY+2,48,40,"#fef3c7","#d6a756")+T(G3[g],236,"ក្រុម "+(g+1),{f:10,b:1,c:"#92400e"});return s}
  function sheet(a,b){var s="",g;for(g=0;g<3;g++){var x=G3[g];s+=R(x-34,TY-20,68,44,"#fff",MUTE,{r:3,sw:1});if(a)s+=MT(x,TY-3,a,{f:9.5,b:1})+MT(x,TY+15,b,{f:9.5,b:1,c:GREEN});else s+=P("M"+(x-24)+" "+(TY-8)+"h48M"+(x-24)+" "+(TY+2)+"h48M"+(x-24)+" "+(TY+12)+"h30","#cbd5e1",{sw:1.5})}return s}
  var task=BOARD(160,8,440,70)+T(380,32,"ភារកិច្ចរួមរបស់ក្រុម",{f:12,b:1,c:"#fde047"})+MT(380,61,"ដោះស្រាយ  x^{2} − 5x + 6 = 0",{f:14,b:1,c:"#fff"});
  var s1=seats(712,44),lit="",ring="",ck="",g2,r2;
  for(g2=0;g2<3;g2++)for(r2=0;r2<4;r2++){var p=s1["s"+g2+r2],d=n1(1+g2*.2+r2*.1);lit+=POP(d,R(p[0]-27,p[1]+9,54,21,"none",GOLD,{r:10,sw:2.5,cls:"tms-glow"}));ring+=POP(n1(.4+r2*.2),RING(p[0],p[1],r2*.6));ck+=CHECK(p[0]+15,p[1]-11,n1(1+g2*.25+r2*.15),8)}
  var think="",g3;for(g3=0;g3<3;g3++)think+=BULB(G3[g3],112,n1(.8+g3*.3));
  var p4=seats(736,160),show="",stars="";
  for(g=0;g<3;g++){
    var x=G3[g];p4["s"+g+"3"]=[x-46,58];
    show+=BOX(x-14,42,96,48,NAVY,"ក្រុម "+(g+1),["x = 2 ; x = 3"],{f:10.5,b:1});
    stars+=POP(n1(1+g*.3),STAR(x+14,22,11,GOLD)+STAR(x+40,18,13,GOLD)+STAR(x+66,22,11,GOLD))+CHECK(x+82,44,n1(1.5+g*.3),9)+POP(.9,RING(x-46,58,g*.9));
  }
  return {actors:A,steps:[
    {pos:s1,from:scatter(),under:task+tables()+sheet(),over:lit,cap:["បែងចែកជាក្រុម 4 នាក់ ហើយកំណត់តួនាទី","ប្រធាន · កត់ត្រា · គណនា (ពិនិត្យ) · រាយការណ៍"]},
    {pos:seats(260,150),under:task+tables()+sheet("(x−2)(x−3)=0","x = 2 ; 3"),over:think,tour:{id:"T",pts:[[260,150],[500,150],[736,150]]},cap:["សមាជិកទាំង ៤ ដោះស្រាយរួមគ្នាលើសន្លឹកកិច្ចការ","គ្រូដើរសង្កេតតាមតុ និងស្ដាប់ការពិភាក្សា"]},
    {pos:seats(712,44),under:task+tables()+sheet("2+3 = 5","2 × 3 = 6"),over:ring+ck,cap:["ពិនិត្យគ្នា៖ គ្រប់សមាជិកត្រូវពន្យល់ចម្លើយបាន","គ្រូហៅសិស្សណាម្នាក់ក៏បាន (ទទួលខុសត្រូវបុគ្គល)"]},
    {pos:p4,under:show+tables()+sheet("(x−2)(x−3)=0","x = 2 ; 3"),over:stars,cap:["អ្នករាយការណ៍ឡើងមុខ បង្ហាញលទ្ធផលក្រុម","វាយតម្លៃក្រុម ផ្ដល់ផ្កាយ និងមតិយោបល់"]}
  ]};
}

/* ---------- ១៦. Gallery Walk (ផ្ទាំង ៤ · ផ្លាស់តាមទ្រនិចនាឡិកា) ---------- */
function gallery(){
  /* ស្ថានី ០–៣ តាមទ្រនិចនាឡិកា៖ លើឆ្វេង → លើស្ដាំ → ក្រោមស្ដាំ → ក្រោមឆ្វេង */
  var PS=[[14,8],[556,8],[556,142],[14,142]],GC=[[244,56],[516,56],[516,192],[244,192]],W3=[[-14,-22],[14,0],[-14,22]],A=[],g,k;
  for(g=0;g<4;g++)for(k=0;k<3;k++)A.push(stu("s"+g+k,COL[g]));
  A.push(teacher());
  var TXT=[["x^{2} − 5x + 6 = 0","x = 2 ; x = 3"],["x + y = 7 , x − y = 1","x = 4 ; y = 3"],["ផ្ទៃរង្វង់ r = 3","S = πr^{2} = 9π"],["ត្រីកោណកែង 3 , 4","c = 5"]];
  function walk(rot,tx,ty){var o={},g,k;for(g=0;g<4;g++){var c=GC[(g+rot)%4];for(k=0;k<3;k++)o["s"+g+k]=[c[0]+W3[k][0],c[1]+W3[k][1]]}return withT(o,tx,ty)}
  function posters(fresh){var s="",i;for(i=0;i<4;i++){var x=PS[i][0],y=PS[i][1],body=MT(x+95,y+40,TXT[i][0],{f:11.5})+MT(x+95,y+60,TXT[i][1],{f:12,b:1,c:"#14532d"});
    s+=R(x,y,190,96,"#fff",COL[i],{sw:2.5})+R(x+4,y+4,182,19,COL[i],null,{r:5})+T(x+95,y+18,"ផ្ទាំងទី "+["១","២","៣","៤"][i],{f:11,b:1,c:"#fff"})+(fresh?POP(n1(.5+i*.2),body):body)}return s}
  /* ក្រដាសមតិ៖ ជួរទី j · ពណ៌គែម = ក្រុមអ្នកសរសេរ (ក្រុមដែលមកដល់ជុំនោះ) */
  function note(i,j,dl){var x=PS[i][0]+50+j*34,y=PS[i][1]+68,from=(i-j-1+4)%4,q=(i+j)%2===1;
    var h=R(x,y,22,22,q?"#f3e8ff":"#fef9c3",COL[from],{r:3,sw:2})+T(x+11,y+16,q?"?":"+",{f:14,b:1,c:q?"#6d28d9":"#15803d"});return dl===0?h:POP(dl,h)}
  function notes(old,add){var s="",i,j;for(i=0;i<4;i++){for(j=0;j<old;j++)s+=note(i,j,0);if(add)s+=note(i,old,n1(1+i*.15))}return s}
  function arrows(){return POP(.4,ARC(310,30,380,6,450,30,NAVY)+ARC(516,98,540,124,516,150,NAVY)+ARC(450,222,380,246,310,222,NAVY)+ARC(244,150,220,124,244,98,NAVY))}
  function mid(a,b){return PILL(300,62,160,a,NAVY)+T(380,196,b,{f:10.5,c:MUTE})}
  var done="",i;for(i=0;i<4;i++)done+=CHECK(PS[i][0]+172,PS[i][1]+79,n1(1.2+i*.2),11);
  return {actors:A,steps:[
    {pos:walk(0,380,130),under:posters(true)+mid("ផលិតផ្ទាំងស្នាដៃ","ក្រុមនីមួយៗនៅផ្ទាំងរបស់ខ្លួន"),over:BULB(298,56,1)+BULB(462,56,1.2)+BULB(462,192,1.4)+BULB(298,192,1.6),cap:["ក្រុមទាំង ៤ ផលិតផ្ទាំងដំណោះស្រាយរបស់ខ្លួន","សរសេរវិធី ជំហាន និងចម្លើយឱ្យមើលច្បាស់"]},
    {pos:walk(1,380,130),under:posters()+mid("ដើរទស្សនាជុំទី ១","+ ចំណុចល្អ   ·   ? សំណួរ"),over:arrows()+notes(0,true),cap:["គ្រប់ក្រុមផ្លាស់ទៅផ្ទាំងបន្ទាប់ តាមទ្រនិចនាឡិកា","អាន ហើយបិទក្រដាសមតិ (+ ចំណុចល្អ · ? សំណួរ)"]},
    {pos:walk(2,380,130),under:posters()+mid("ដើរទស្សនាជុំទី ២","បន្ថែមមតិថ្មី មិនសរសេរស្ទួន"),over:arrows()+notes(1,true),cap:["ផ្លាស់តាមទ្រនិចនាឡិកាម្ដងទៀត ទៅផ្ទាំងថ្មី","អានមតិមុន រួចបន្ថែមក្រដាសមតិរបស់ក្រុម"]},
    {pos:walk(0,380,130),under:posters()+mid("ត្រឡប់ពិនិត្យ · សង្ខេប","កែលម្អតាមមតិមិត្ត"),over:notes(2,false)+done,cap:["ក្រុមត្រឡប់មកផ្ទាំងដើម អានមតិរបស់មិត្ត","ឆ្លើយសំណួរ កែលម្អដំណោះស្រាយ រួចគ្រូសង្ខេប"]}
  ]};
}

/* ---------- ១៧. Carousel (ស្ថានីយ ៤ · សន្លឹកសរសេរបន្តគ្នា) ---------- */
function carousel(){
  /* ស្ថានី ០–៣ តាមទ្រនិចនាឡិកា៖ លើឆ្វេង → លើស្ដាំ → ក្រោមស្ដាំ → ក្រោមឆ្វេង · ក្រុម g ចាប់ផ្ដើមនៅស្ថានី g */
  var PS=[[8,8],[530,8],[530,140],[8,140]],GC=[[258,58],[502,58],[502,192],[258,192]],W3=[[-14,-22],[14,0],[-14,22]],A=[],g,k;
  for(g=0;g<4;g++)for(k=0;k<3;k++)A.push(stu("s"+g+k,COL[g]));
  A.push(teacher());
  var NM=["ស្ថានីយ ១ · កំពូល","ស្ថានីយ ២ · ប្រសព្វអ័ក្ស","ស្ថានីយ ៣ · អ័ក្សឆ្លុះ","ស្ថានីយ ៤ · ក្រាប"];
  var LN=[["x = −b ÷ 2a = 2","y = f(2) = −1","កំពូល V(2 ; −1)"],
    ["x = 0  →  y = 3","(x − 1)(x − 3) = 0","(1 ; 0) , (3 ; 0) , (0 ; 3)"],
    ["f(0) = f(4) = 3","(0 + 4) ÷ 2 = 2","អ័ក្សឆ្លុះ  x = 2"],
    ["x : 0 , 1 , 2 , 3 , 4","y : 3 , 0 , −1 , 0 , 3","a > 0 ប៉ារ៉ាបូលបែរឡើង"]];
  function walk(rot,tx,ty){var o={},g,k;for(g=0;g<4;g++){var c=GC[(g+rot)%4];for(k=0;k<3;k++)o["s"+g+k]=[c[0]+W3[k][0],c[1]+W3[k][1]]}return withT(o,tx,ty)}
  function start(){var o={},k;for(k=0;k<12;k++)o["s"+Math.floor(k/3)+k%3]=[300+(k%4)*53,96+Math.floor(k/4)*34];return withT(o,380,216)}
  function clock(x,y,r){return C(x,y,r,"#fff",NAVY,{sw:1.5})+P("M"+x+" "+(y-r*.65)+"V"+y+"l"+n1(r*.45)+" "+n1(r*.3),NAVY,{sw:1.5})}
  /* n = ចំនួនជួរដែលបានសរសេរ · fresh = ជួរថ្មី (-1 គ្មាន) · ពណ៌ជួរ = ក្រុមអ្នកសរសេរ */
  function sheets(n,fresh){var s="",i,j;for(i=0;i<4;i++){var x=PS[i][0],y=PS[i][1];
    s+=R(x,y,222,104,"#fff",COL[i],{sw:2.5})+R(x+4,y+4,214,20,COL[i],null,{r:5})+T(x+94,y+18,NM[i],{f:10.5,b:1,c:"#fff"})+clock(x+205,y+14,8);
    for(j=0;j<n;j++){var from=(i-j+4)%4,ly=y+44+j*23,h=R(x+10,ly-11,6,15,COL[from],null,{r:2})+MT(x+116,ly,LN[i][j],{f:11,b:1,c:COL[from]});s+=j===fresh?POP(n1(.9+i*.18),h):h}}
    return s}
  function arrows(){return POP(.4,ARC(292,30,380,8,468,30,NAVY)+ARC(502,100,524,125,502,150,NAVY)+ARC(468,222,380,244,292,222,NAVY)+ARC(258,150,236,125,258,100,NAVY))}
  function mid(a){return PILL(300,50,160,a,NAVY)}
  function ring(){return POP(.2,'<g class="tms-bob">'+C(380,114,17,"#fffbeb",GOLD,{sw:3})+clock(380,114,11)+P("M357 100l-7 -6M403 100l7 -6M354 114h-8M406 114h8",GOLD,{sw:2.5})+'</g>')+T(380,148,"ដល់ម៉ោង! ផ្លាស់ស្ថានីយ",{f:10,b:1,c:"#92400e"})}
  var done="",i;for(i=0;i<4;i++)done+=CHECK(PS[i][0]+208,PS[i][1]+90,n1(1.1+i*.25),11)+POP(n1(.6+i*.2),R(PS[i][0]+6,PS[i][1]+76,190,22,"none",GREEN,{r:6,sw:2}));
  return {actors:A,steps:[
    {pos:walk(0,380,170),from:start(),under:sheets(1,0)+mid("y = x² − 4x + 3")+T(380,112,"៤ ស្ថានីយ · ៤ ចំណុចសិក្សា",{f:10.5,c:MUTE}),over:"",cap:["ក្រុមទាំង ៤ ទៅស្ថានីយដំបូងរបស់ខ្លួន","សរសេរជំហានដំបូងនៃដំណោះស្រាយ ដោយប៊ិចពណ៌ក្រុម"]},
    {pos:walk(1,380,184),under:sheets(2,1)+mid("រង្វិលជុំទី ១"),over:arrows()+ring(),cap:["កណ្ដឹងរោទ៍! គ្រប់ក្រុមផ្លាស់តាមទ្រនិចនាឡិកា","អានការងារក្រុមមុន ពិនិត្យ ហើយបន្ថែមជំហានបន្ទាប់"]},
    {pos:walk(2,380,184),under:sheets(3,2)+mid("រង្វិលជុំទី ២"),over:arrows()+ring(),cap:["ផ្លាស់តាមទ្រនិចនាឡិកាម្ដងទៀត","បន្តលើដំណោះស្រាយចម្រុះពណ៌ រហូតបានចម្លើយ"]},
    {pos:walk(0,380,160),under:sheets(3,-1)+mid("ត្រឡប់ស្ថានីយដើម")+T(380,112,"ផ្ទៀងផ្ទាត់ និងបង្ហាញ",{f:10.5,c:MUTE}),over:done,cap:["ក្រុមត្រឡប់ទៅស្ថានីយដើម ពិនិត្យអ្វីដែលមិត្តបន្ថែម","បង្ហាញលទ្ធផលចុងក្រោយដែលបានផ្ទៀងផ្ទាត់"]}
  ]};
}

/* ---------- ១៨. Reciprocal Teaching (តួនាទី ៤ បង្វិលជុំ) ---------- */
function recip(){
  /* កៅអីតាមទ្រនិចនាឡិកា៖ លើ → ស្ដាំ → ក្រោម → ឆ្វេង · ស្លាកតួនាទី (id «c…») រអិលបន្ទាប់ពីជំហានទី ៣ */
  var TX=[170,590],TY=168,SEAT=[[0,-50],[78,0],[0,42],[-78,0]],ROLE=["ទស្សន៍ទាយ","សួរសំណួរ","បកស្រាយ","សង្ខេប"],RC=["#2563eb","#16a34a","#d97706","#9333ea"],A=[],t,k;
  for(t=0;t<2;t++)for(k=0;k<4;k++)A.push(stu("s"+t+k,"#475569"));
  for(t=0;t<2;t++)for(k=0;k<4;k++){var a={id:"cr"+t+k,kind:"card",art:R(-29,-8.5,58,17,RC[k],"#fff",{r:8,sw:1.5})+T(0,3.5,ROLE[k],{f:9,b:1,c:"#fff"})};a.role=ROLE[k];A.push(a)}
  A.push(teacher());
  function pos(rot,show,tx,ty){var o={},t,k;for(t=0;t<2;t++)for(k=0;k<4;k++){var p=SEAT[k],q=SEAT[(k+rot)%4];o["s"+t+k]=[TX[t]+p[0],TY+p[1]];o["cr"+t+k]=show?[TX[t]+q[0],TY+q[1]+19,1,1]:[380,96,.4,0]}return withT(o,tx,ty)}
  function tables(){var s="",t;for(t=0;t<2;t++)s+=E(TX[t],TY,44,21,"#fef3c7","#d6a756")+R(TX[t]-17,TY-12,34,24,"#fff",MUTE,{r:2,sw:1})+P("M"+(TX[t]-11)+" "+(TY-5)+"h22M"+(TX[t]-11)+" "+(TY+1)+"h22M"+(TX[t]-11)+" "+(TY+7)+"h14","#94a3b8",{sw:1.3})+T(t?716:44,112,"ក្រុម "+(t+1),{f:10,b:1,c:"#92400e"});return s}
  function board(title,l1,l2){return BOARD(150,8,460,78)+T(380,29,title,{f:11.5,b:1,c:"#fde047"})+MT(380,53,l1,{f:12,b:1,c:"#fff"})+MT(380,75,l2,{f:12,b:1,c:"#fff"})}
  function legend(on){var s="",k;for(k=0;k<4;k++){var y=96+k*21,h=R(326,y,108,17,on?RC[k]:"#fff",RC[k],{r:8,sw:1.2})+T(380,y+12.5,(k+1)+". "+ROLE[k],{f:9.5,b:1,c:on?"#fff":RC[k]});s+=on?POP(n1(.3+k*.9),h):h}return s}
  var turn="",t2,k2;
  for(t2=0;t2<2;t2++)for(k2=0;k2<4;k2++){var x=TX[t2]+SEAT[k2][0],y=TY+SEAT[k2][1];turn+=POP(n1(.3+k2*.9),RING(x,y,k2*.9)+C(x,y,15,"none",RC[k2],{sw:2.5})+C(x+17,y-10,7.5,RC[k2],"#fff")+T(x+17,y-6.5,String(k2+1),{f:9.5,b:1,c:"#fff"}))}
  var spin="",t3;
  for(t3=0;t3<2;t3++){var c=TX[t3];spin+=POP(.5,ARC(c+20,TY-56,c+66,TY-52,c+76,TY-20,GOLD)+ARC(c+78,TY+30,c+66,TY+54,c+34,TY+56,GOLD)+ARC(c-34,TY+56,c-66,TY+54,c-78,TY+30,GOLD)+ARC(c-76,TY-20,c-66,TY-52,c-20,TY-56,GOLD))}
  var P1=["ឡានពីរចម្ងាយ 210 km បើកទល់មុខគ្នា","ល្បឿន 40 និង 30 km/h · ជួបគ្នាក្រោយប៉ុន្មានម៉ោង?"];
  var sol=BOARD(150,6,430,92)+T(365,27,"ចម្លើយរួម · គ្រូផ្ទៀងផ្ទាត់",{f:11.5,b:1,c:"#fde047"})+MT(350,50,"x + y = 20 ,  2000x + 3000y = 48000",{f:11.5,c:"#fff"})+MT(350,70,"x = 12 ,  y = 8",{f:13,b:1,c:"#bbf7d0"})+MT(350,90,"12 + 8 = 20  ·  24000 + 24000 = 48000",{f:10.5,c:"#d1fae5"});
  var ck=CHECK(558,47,1,9)+CHECK(558,67,1.3,9)+CHECK(558,87,1.6,9);
  return {actors:A,steps:[
    {pos:pos(0,true,380,208),from:pos(0,false,380,208),under:board("បញ្ហារួមរបស់ក្រុម",P1[0],P1[1])+legend(false)+tables(),over:"",cap:["សិស្ស ៤ នាក់អង្គុយជុំវិញតុ ជាមួយបញ្ហាពាក្យមួយ","ម្នាក់ៗទទួលស្លាកតួនាទីមួយក្នុងចំណោម ៤"]},
    {pos:pos(0,true,380,208),under:board("និយាយតាមលំដាប់តួនាទី","① ប្រហែល 3 ម៉ោង   ② ចម្ងាយសរុបបានពីណា?","③ 40t + 30t = 210   ④ t = 210 ÷ 70 = 3 ម៉ោង")+legend(true)+tables(),over:turn,cap:["ដឹកនាំម្ដងម្នាក់៖ ទស្សន៍ទាយ → សួរសំណួរ","→ បកស្រាយ → សង្ខេប (សមាជិកផ្សេងស្ដាប់ និងបន្ថែម)"]},
    {pos:pos(1,true,380,208),from:pos(0,true,380,208),under:board("បញ្ហាថ្មី · តួនាទីថ្មី","លក់សំបុត្រ 20 សន្លឹក បាន 48000 រៀល","តម្លៃ 2000 និង 3000 រៀល · មួយប្រភេទប៉ុន្មានសន្លឹក?")+legend(false)+tables(),over:spin,cap:["ស្លាកតួនាទីផ្លាស់តាមទ្រនិចនាឡិកាទៅសិស្សបន្ទាប់","ដោះស្រាយបញ្ហាថ្មី ដើម្បីឱ្យគ្រប់គ្នាបានសាកគ្រប់តួនាទី"]},
    {pos:pos(1,true,646,50),under:sol+tables(),over:ck,cap:["គ្រូឡើងមកក្ដារ សង្ខេប និងផ្ទៀងផ្ទាត់ចម្លើយរួម","ក្រុមប្រៀបធៀបចម្លើយ និងកែចំណុចខ្វះ"]}
  ]};
}

/* ---------- ១៩. សំណួរ-ចម្លើយ និងពិភាក្សា (សិស្សអង្គុយពាក់កណ្ដាលរង្វង់) ---------- */
function qa(){
  var PT=[[62,126],[100,170],[170,204],[272,220],[380,224],[488,220],[590,204],[660,170],[698,126]],A=[],i;
  for(i=0;i<9;i++)A.push(stu("s"+i,COL[i%4]));
  A.push(teacher());
  function arc(tx,ty){var o={},i;for(i=0;i<9;i++)o["s"+i]=PT[i].slice();return withT(o,tx,ty)}
  function board(h){return BOARD(150,8,440,h)+T(370,30,"សំណួរគន្លឹះ",{f:11.5,b:1,c:"#fde047"})+T(370,53,"តើសមីការដឺក្រេទី 2 អាចគ្មានឫសពិតនៅពេលណា?",{f:12,b:1,c:"#fff"})}
  var eq=MT(370,74,"ax^{2} + bx + c = 0   (a ≠ 0)",{f:12,c:"#d1fae5"});
  var think="",k;
  for(k=0;k<9;k++){var x=PT[k][0],y=PT[k][1]-24,d="";[0,1,2].forEach(function(j){d+='<g class="tms-bob" style="animation-delay:'+n1(j*.25)+'s">'+C(x-8+j*8,y,2.8,"#7c3aed")+'</g>'});think+=POP(n1(.2+k*.05),R(x-16,y-8,32,16,"#fff","#c4b5fd",{r:8,sw:1})+d)}
  var wait=T(380,114,"ពេលគិត (Wait Time) 5–10 វិនាទី",{f:12,b:1,c:"#6d28d9"})+R(280,124,200,9,"#ede9fe",null,{r:4})+R(280,124,200,9,"#7c3aed",null,{r:4,cls:"tms-bar1"});
  ["5","4","3","2","1"].forEach(function(t,j){wait+=POP(n1(.3+j*.7),C(312+j*34,156,12,"#fff","#7c3aed")+T(312+j*34,160.5,t,{f:12,b:1,c:"#6d28d9"}))});
  function say(x,y,w,who,t,col){return R(x,y,w,38,"#fff",col,{r:10,sw:2})+T(x+w/2,y+15,who,{f:9.5,b:1,c:col})+MT(x+w/2,y+31,t,{f:10.5,b:1})}
  var talk=POP(.3,say(130,108,172,"សិស្ស A","ពេល Δ < 0",COL[2])+ARC(168,190,150,172,168,149,COL[2])+ARC(240,106,248,92,282,84,COL[2]))+
    POP(1.4,say(450,108,188,"សិស្ស B · បន្ថែម","ក្រាបមិនកាត់អ័ក្ស x",COL[1])+ARC(458,84,500,90,520,106,COL[1])+ARC(592,190,606,172,590,149,COL[1]))+
    POP(2.5,say(276,160,208,"សិស្ស C · ជំទាស់","បើ a < 0 ក៏កើតបានដែរ?",COL[3])+ARC(470,148,462,152,448,158,COL[3])+ARC(286,158,262,154,238,148,COL[3])+RING(380,224,0));
  var sum=BOARD(150,8,440,126)+T(370,30,"សំយោគចម្លើយរួមរបស់ថ្នាក់",{f:11.5,b:1,c:"#fde047"}),ck="";
  ["Δ = b^{2} − 4ac < 0","ក្រាបមិនប្រសព្វអ័ក្ស x","ពិតទាំងពេល a > 0 និង a < 0","ឧ. x^{2} + x + 1 = 0  មាន Δ = −3"].forEach(function(t,j){sum+=POP(n1(.5+j*.35),MT(214,55+j*22,t,{a:"start",f:12,b:j===0,c:"#fff"}));ck+=CHECK(190,51+j*22,n1(.9+j*.35),8)});
  var join=POP(.2,ARC(104,152,96,116,146,100,GREEN)+ARC(180,188,176,154,212,138,GREEN)+ARC(380,208,372,176,370,141,GREEN)+ARC(580,188,584,154,528,138,GREEN)+ARC(656,152,664,116,594,100,GREEN));
  return {actors:A,steps:[
    {pos:arc(642,52),under:board(80)+eq,over:QM(380,132,.7,22),cap:["គ្រូដាក់សំណួរគន្លឹះបែបបើកចំហនៅលើក្ដារ","សិស្សអង្គុយជាពាក់កណ្ដាលរង្វង់ ហើយមើលឃើញគ្នា"]},
    {pos:arc(642,52),under:board(80)+eq+wait,over:think,cap:["ពេលគិត៖ គ្មាននរណាឆ្លើយភ្លាមៗទេ","សិស្សគ្រប់រូបរៀបចំគំនិតរបស់ខ្លួន 5–10 វិនាទី"]},
    {pos:arc(642,52),under:board(74),over:talk,cap:["សិស្ស A ឆ្លើយ · B បន្ថែម · C ចោទសួរត្រឡប់","គ្រូភ្ជាប់គំនិតពីសិស្សម្នាក់ទៅម្នាក់ មិនមែនតែគ្រូ–សិស្ស"]},
    {pos:arc(642,70),under:sum,over:join+ck,cap:["គំនិតសំខាន់ៗរួមចូលគ្នានៅលើក្ដារ","គ្រូសំយោគចម្លើយ ហើយបញ្ជាក់ចំណុចត្រឹមត្រូវ"]}
  ]};
}

/* ---------- ២០. ដោះស្រាយបញ្ហា (Pólya ៤ ជំហាន) ---------- */
function polya(){
  var ZX=[98,286,474,662],ZC=["#2563eb","#9333ea","#d97706",GREEN],ZN=["១. យល់បញ្ហា","២. រៀបផែនការ","៣. អនុវត្ត","៤. ផ្ទៀងផ្ទាត់"],ZS=["ដឹង P = 36 · រកផ្ទៃ","តាងអញ្ញាត x","ទទួល x = 7","ចម្លើយត្រឹមត្រូវ"],A=[],i;
  /* កាតយុទ្ធវិធី */
  [["cd","គូសរូប"],["cv","តាងអញ្ញាត x"],["cp","រកលំនាំ"]].forEach(function(c){A.push({id:c[0],kind:"card",art:R(-62,-18,124,36,"#faf5ff","#9333ea",{r:8,sw:2})+T(0,5,c[1],{f:12,b:1,c:"#6b21a8"})})});
  for(i=0;i<4;i++)A.push(stu("s"+i,COL[i]));
  A.push(teacher());
  function pos(z,cards,tx,ty){var o={},i;for(i=0;i<4;i++)o["s"+i]=[ZX[z]-54+i*36,222];
    if(cards===1){o.cd=[190,112,.9,.45];o.cv=[380,112,1.3,1];o.cp=[570,112,.9,.45]}
    else{o.cd=[286,44,.3,0];o.cv=[286,44,.3,0];o.cp=[286,44,.3,0]}
    return withT(o,tx,ty)}
  var row={};(function(){var p=pos(1,1,716,128),k;for(k in p)row[k]=p[k];row.cd=[190,178,.9,1];row.cv=[380,178,.9,1];row.cp=[570,178,.9,1]})();
  function zones(cur,end){var s="",i;for(i=0;i<4;i++){var x=ZX[i]-90,on=i===cur,seen=i<cur||(end&&on);
    if(on)s+=R(x-2,4,184,62,"none",GOLD,{r:11,sw:4,cls:"tms-glow"});
    s+=R(x,6,180,58,on?"#fffbeb":"#fff",on?GOLD:seen?ZC[i]:"#cbd5e1",{sw:on?2.5:1.5})+R(x+4,10,172,24,on||seen?ZC[i]:"#f1f5f9",null,{r:6})+T(ZX[i],27,ZN[i],{f:11.5,b:1,c:on||seen?"#fff":MUTE})+T(ZX[i],53,seen?ZS[i]:on?"កំពុងធ្វើ…":"—",{f:10,c:seen?INK:MUTE});
    if(i<3)s+=P("M"+(x+181)+" 35l6 0M"+(x+183.5)+" 31l4 4l-4 4",seen?ZC[i]:"#94a3b8",{sw:1.8})}
    return s}
  /* ទិន្នន័យសំខាន់ជា tspan ពណ៌ (មិនពឹងលើទទឹងពុម្ពអក្សរ) */
  function hl(y,a,key,b){return '<text x="380" y="'+y+'" text-anchor="middle" font-size="12" font-weight="700" fill="'+INK+'">'+es(a)+'<tspan fill="#dc2626" text-decoration="underline">'+es(key)+'</tspan>'+es(b)+'</text>'}
  var card=R(120,74,520,116,"#fff",NAVY,{sw:2})+
    hl(97,"ចតុកោណកែងមួយមានបរិមាត្រស្មើ ","36 cm","")+hl(119,"ប្រវែងវែងជាងទទឹង ","4 cm"," · រកផ្ទៃក្រឡា")+
    P("M140 132h480","#cbd5e1",{sw:1,d:"4 4"})+T(380,153,"ទិន្នន័យ៖ បរិមាត្រ 36 cm · ប្រវែង = ទទឹង + 4",{f:11.5,c:"#1d4ed8"})+T(380,176,"អញ្ញាត៖ ទទឹង ប្រវែង និងផ្ទៃក្រឡា",{f:11.5,c:"#b45309"});
  var lens=POP(.6,'<g class="tms-bob">'+C(590,92,15,"none",NAVY,{sw:3.5})+P("M601 103l13 14",NAVY,{sw:5.5})+'</g>');
  function rect(x,y){return R(x,y,128,64,"#fef9c3","#b45309",{r:2,sw:2})+MT(x+64,y+80,"x + 4",{f:12,b:1,c:"#92400e"})+MT(x-14,y+37,"x",{f:13,b:1,c:"#92400e"})}
  var plan=T(380,84,"ជ្រើសយុទ្ធវិធី",{f:11,b:1,c:"#6b21a8"})+POP(1,T(380,166,"តាង x = ទទឹង  ដូច្នេះ  ប្រវែង = x + 4",{f:12,b:1})+T(380,184,"បរិមាត្រ = 2 × (ទទឹង + ប្រវែង)",{f:11,c:MUTE}));
  var work=rect(92,88)+BOARD(270,74,340,118),w="";
  ["2(x + x + 4) = 36","4x + 8 = 36","4x = 28   ,   x = 7","ប្រវែង 11 cm · ផ្ទៃ 7 × 11 = 77 cm^{2}"].forEach(function(t,j){w+=POP(n1(.4+j*.6),MT(440,99+j*26,t,{f:12.5,b:j===3,c:j===3?"#bbf7d0":"#fff"}))});
  var ver=R(110,74,540,116,"#f0fdf4",GREEN,{sw:2}),ck="";
  ["បរិមាត្រ៖ 2 × (7 + 11) = 36 cm","ផលដក៖ 11 − 7 = 4 cm","ចម្លើយ៖ ផ្ទៃក្រឡា 77 cm^{2}","ឆ្លុះបញ្ចាំង៖ តើមានវិធីផ្សេងទៀតទេ?"].forEach(function(t,j){ver+=MT(172,98+j*26,t,{a:"start",f:12,b:j===2});if(j<3)ck+=CHECK(146,94+j*26,n1(.5+j*.45),9);else ck+=QM(146,94+j*26,n1(.5+j*.45),9)});
  return {actors:A,steps:[
    {pos:pos(0,0,712,128),under:zones(0)+card,over:lens,cap:["យល់បញ្ហា៖ សិស្សអាន ហើយគូសចំណាំទិន្នន័យ","កំណត់ថាអ្វីដែលដឹង និងអ្វីជាអញ្ញាតត្រូវរក"]},
    {pos:pos(1,1,716,128),from:row,under:zones(1)+plan,over:BULB(472,94,1),cap:["រៀបផែនការ៖ ពិចារណាយុទ្ធវិធី គូសរូប · រកលំនាំ","ក្រុមជ្រើស «តាងអញ្ញាត» ហើយរៀបជំហាន"]},
    {pos:pos(2,0,712,128),under:zones(2)+work,over:w,cap:["អនុវត្តផែនការ៖ សរសេរសមីការ ហើយដោះស្រាយម្ដងមួយជំហាន","ពិនិត្យជំហាននីមួយៗ មុនបន្តទៅជំហានបន្ទាប់"]},
    {pos:pos(3,0,712,128),under:zones(3,true)+ver,over:ck+CHECK(740,52,2,9),cap:["ផ្ទៀងផ្ទាត់៖ ជំនួសចម្លើយត្រឡប់ទៅលក្ខខណ្ឌដើម","ឆ្លុះបញ្ចាំងលើវិធី និងរកវិធីផ្សេងទៀត"]}
  ]};
}

/* ---------- ជំនួយសម្រាប់ scene ២១–២៦ ---------- */
function four(mixed){var A=[],g,r;for(g=0;g<3;g++)for(r=0;r<4;r++)A.push(stu("s"+g+r,COL[mixed?r:g]));return A}
var S4=[[-48,-6],[48,-6],[-24,28],[24,28]];
function groups4(y,tx,ty){var o={},g,r;for(g=0;g<3;g++)for(r=0;r<4;r++)o["s"+g+r]=[G3[g]+S4[r][0],y+S4[r][1]];return withT(o,tx,ty)}
function desk4(y){var s="",g;for(g=0;g<3;g++)s+=TABLE(G3[g],y+2,30)+T(G3[g],y+56,"ក្រុម "+(g+1),{f:10,b:1,c:"#92400e"});return s}
function paper(x,y){return R(x-11,y-11,22,24,"#fff",MUTE,{r:2,sw:1})+P("M"+(x-7)+" "+(y-5)+"h14M"+(x-7)+" "+(y+1)+"h14M"+(x-7)+" "+(y+7)+"h9",NAVY,{sw:1.2})}
function note(t1,t2,h){return BOARD(180,8,400,h||70)+T(380,34,t1,{f:12,b:1,c:"#fde047"})+MT(380,60,t2,{f:12.5,b:1,c:"#fff"})}

/* ---------- ២១. STAD ---------- */
function stad(){
  var A=four(true);A.push(teacher());
  function rows(tx,ty){var o={},k;for(k=0;k<12;k++)o["s"+Math.floor(k/4)+k%4]=[150+(k%6)*92,k<6?160:212];return withT(o,tx,ty)}
  function solo(tx,ty){var o={},k;for(k=0;k<12;k++)o["s"+Math.floor(k/4)+k%4]=[72+(k%6)*122,k<6?80:178];return withT(o,tx,ty)}
  var sheet="",test="",ck="",talk="",score="",g,k;
  for(g=0;g<3;g++){sheet+=paper(G3[g],172);talk+=POP(n1(.6+g*.3),ARC(G3[g]-44,146,G3[g],118,G3[g]+44,146,GOLD,{sw:2}))+QM(G3[g]-62,142,n1(.9+g*.2),8)+BULB(G3[g]+64,142,n1(1.3+g*.2));
    score+=POP(n1(.4+g*.35),BOX(G3[g]-82,30,164,68,COL[g],"ក្រុម "+(g+1),["ពិន្ទុរីកចម្រើន","+"+[18,26,21][g]],{gap:17,b:1}))}
  for(k=0;k<12;k++){var x=72+(k%6)*122,y=k<6?80:178;test+=paper(x,y+30);ck+=CHECK(x+17,y+38,n1(1+k*.12),7)}
  return {actors:A,steps:[
    {pos:rows(652,56),under:note("គ្រូបង្ហាញមេរៀន","2x + 3 = 11   →   2x = 8   →   x = 4",82),over:QM(96,120,1,10),cap:["គ្រូពន្យល់ខ្លឹមសារ និងធ្វើឧទាហរណ៍គំរូ","សិស្សស្ដាប់ កត់ត្រា និងសួរចម្ងល់"]},
    {pos:groups4(172,260,92),under:note("រៀនជាក្រុមចម្រុះ","ពន្យល់គ្នា រហូតគ្រប់រូបយល់",62)+desk4(172),over:sheet+talk,tour:{id:"T",pts:[[260,92],[500,92],[724,92]]},cap:["ក្រុមចម្រុះ 4 នាក់ ធ្វើសន្លឹកកិច្ចការរួមគ្នា","អ្នកយល់មុន ជួយពន្យល់មិត្ត"]},
    {pos:solo(728,128),under:test,over:ck,cap:["តេស្តខ្លីបុគ្គល៖ ម្នាក់ៗធ្វើដោយខ្លួនឯង","មិនជួយគ្នា ដើម្បីឃើញការរីកចម្រើនពិត"]},
    {pos:groups4(182,724,128),under:desk4(182),over:score+POP(1.5,STAR(380,20,16,GOLD)+STAR(352,27,10,GOLD)+STAR(408,27,10,GOLD))+POP(1.7,RING(332,176,0)+RING(428,176,.5)),cap:["បូកពិន្ទុរីកចម្រើនរបស់សមាជិកជាពិន្ទុក្រុម","សរសើរក្រុមដែលរីកចម្រើនខ្លាំង"]}
  ]};
}

/* ---------- ២២. TGT ---------- */
function tgt(){
  var A=four(false);A.push(teacher());
  var TX=[95,285,475,665],TS=[[-42,0],[42,0],[0,40]];
  function tour(tx,ty){var o={},g,r;for(g=0;g<3;g++)for(r=0;r<4;r++)o["s"+g+r]=[TX[r]+TS[g][0],150+TS[g][1]];return withT(o,tx,ty)}
  var cards="",tb="",bars="",win="",g,t;
  for(g=0;g<3;g++){cards+=POP(n1(.4+g*.2),paper(G3[g],172));
    bars+=POP(n1(.4+g*.35),BOX(G3[g]-78,32,156,66,COL[g],"ក្រុម "+(g+1),["ពិន្ទុសរុប "+[14,19,16][g]],{gap:17,b:1}))}
  for(t=0;t<4;t++){tb+=E(TX[t],154,26,19,"#fef3c7","#d6a756")+T(TX[t],232,"តុទី "+(t+1),{f:10,b:1,c:"#92400e"});
    win+=POP(n1(.4+t*.25),R(TX[t]-10,142,20,26,"#fff",NAVY,{r:3,sw:1.5})+T(TX[t],160,"?",{f:14,b:1,c:"#6d28d9"}))}
  return {actors:A,steps:[
    {pos:groups4(176,650,52),under:note("ច្បាប់ប្រកួត","ចាប់បណ្ណ → ឆ្លើយ → ផ្ទៀងផ្ទាត់ → បានពិន្ទុ",74)+desk4(176),over:QM(78,130,1,10),cap:["គ្រូបង្ហាញមេរៀន និងពន្យល់ច្បាប់ប្រកួត","សិស្សនៅជាមួយក្រុមរបស់ខ្លួន (ពណ៌ = ក្រុម)"]},
    {pos:groups4(172,260,92),under:note("ហ្វឹកហាត់ជាក្រុម","(−3) × (+4) = −12    ·    (−5) + (+8) = 3",72)+desk4(172),over:cards+BULB(76,120,1.2)+BULB(316,120,1.4)+BULB(556,120,1.6),tour:{id:"T",pts:[[260,104],[500,104],[724,104]]},cap:["ក្រុមជួយគ្នាត្រៀមសមាជិកគ្រប់រូប","ហ្វឹកហាត់លំហាត់គំរូមុនប្រកួត"]},
    {pos:tour(718,44),under:note("ការប្រកួតតាមតុ","(−6) × (−7) = ?",70)+tb,over:win+POP(1.4,RING(53,150,0)+RING(327,150,.5)+RING(475,190,1)+RING(623,150,1.5)),cap:["មួយតុមានសិស្សកម្រិតប្រហាក់ប្រហែលពីក្រុមផ្សេងគ្នា","ចាប់បណ្ណសំណួរ ហើយឆ្លើយវេនគ្នា"]},
    {pos:groups4(182,724,128),under:desk4(182),over:bars+POP(1.5,STAR(380,20,16,GOLD)+STAR(352,27,10,GOLD)+STAR(408,27,10,GOLD))+CHECK(455,40,1.8,10),cap:["សមាជិកនាំពិន្ទុត្រឡប់មកបូកជាពិន្ទុក្រុម","ប្រកាសក្រុមឈ្នះ ហើយកែចម្លើយដែលខុស"]}
  ]};
}

/* ---------- ២៣. Numbered Heads Together ---------- */
function nht(){
  var A=four(true);A.forEach(function(a,i){a.art+=C(10,-10,7.5,"#fff",NAVY,{sw:1.5})+T(10,-6.5,String(i%4+1),{f:10,b:1,c:NAVY})});A.push(teacher());
  var tri=BOARD(180,8,400,104)+P("M232 92V34L312 92Z","#fde047",{sw:2.5})+R(232,82,10,10,"none","#fde047",{r:1,sw:1.2})+T(218,68,"6",{f:12,b:1,c:"#fff"})+T(270,107,"8",{f:12,b:1,c:"#fff"})+T(283,58,"c = ?",{f:12,b:1,c:"#fff"})+T(455,48,"សំណួរ",{f:12,b:1,c:"#fde047"})+T(455,74,"រកប្រវែងអ៊ីប៉ូតេនុស c",{f:12,c:"#fff"});
  var talk="",g;for(g=0;g<3;g++)talk+=POP(n1(.4+g*.3),ARC(G3[g]-46,150,G3[g],118,G3[g]+46,150,GREEN,{sw:2}))+BULB(G3[g],112,n1(1+g*.3))+paper(G3[g],174);
  var p4=groups4(188,690,64),ring="";for(g=0;g<3;g++){p4["s"+g+"2"]=[G3[g],118];ring+=RING(G3[g],118,g*.7)}
  return {actors:A,steps:[
    {pos:groups4(172,660,54),under:note("ចែកក្រុម និងលេខ","ក្រុម 4 នាក់ · លេខ 1 · 2 · 3 · 4",72)+desk4(172),over:"",cap:["សិស្សម្នាក់ៗទទួលលេខរៀងខ្លួនក្នុងក្រុម","ចាំលេខរបស់ខ្លួនឱ្យច្បាស់"]},
    {pos:groups4(186,690,64),under:tri+desk4(186),over:QM(80,146,1,10)+QM(320,146,1.2,10)+QM(560,146,1.4,10),cap:["គ្រូដាក់សំណួរ ហើយកំណត់ពេល","សិស្សគិតម្នាក់ៗមួយភ្លែតមុនពិភាក្សា"]},
    {pos:groups4(176,260,64),under:note("ក្បាលរួមគ្នា","ធ្វើឱ្យសមាជិកគ្រប់រូបពន្យល់បាន",62)+desk4(176),over:talk,tour:{id:"T",pts:[[84,64],[380,96],[676,64]]},cap:["ក្រុមពិភាក្សា ហើយព្រមព្រៀងលើចម្លើយ","ពិនិត្យថាគ្រប់លេខអាចពន្យល់បាន"]},
    {pos:p4,under:note("គ្រូហៅ៖ លេខ 3 !","c^{2} = 36 + 64 = 100   →   c = 10 cm",72)+desk4(188),over:POP(.8,ring)+CHECK(170,108,1.4,10)+CHECK(410,108,1.7,10)+CHECK(650,108,2,10),cap:["លេខដែលត្រូវបានហៅ ក្រោកឡើងឆ្លើយ","ពន្យល់ហេតុផលជំនួសក្រុមទាំងមូល"]}
  ]};
}

/* ---------- ២៤. Game-Based Learning ---------- */
function game(){
  var A=nine();A.push(teacher());
  var NUM=[8,16,25,32,9,27,4,36,49],HIT={0:1,2:1,4:1};
  function grid(x,y,w,h,mark,dl){var s="",i;for(i=0;i<9;i++){var cx=x+(i%3)*w,cy=y+Math.floor(i/3)*h;s+=R(cx,cy,w-3,h-3,"#fff","#7c3aed",{r:4,sw:1.2})+T(cx+(w-3)/2,cy+h/2+3,String(NUM[i]),{f:12,b:1})}
    if(mark)for(i=0;i<9;i++)if(HIT[i])s+=POP(n1(dl+i*.3),C(x+(i%3)*w+(w-3)/2,y+Math.floor(i/3)*h+(h-3)/2,h*.42,"rgba(245,158,11,.35)",GOLD,{sw:2.5}));
    return s}
  var three="",g;for(g=0;g<3;g++)three+=grid(G3[g]-48,66,33,27,true,.6+g*.2);
  var sum=BOARD(190,8,380,130)+T(380,32,"យើងបានរៀនអ្វី?",{f:12,b:1,c:"#fde047"})+MT(380,60,"2^{3} = 2 × 2 × 2 = 8",{f:13,b:1,c:"#fff"})+MT(380,88,"3^{2} = 3 × 3 = 9",{f:13,b:1,c:"#fff"})+MT(380,116,"5^{2} = 5 × 5 = 25",{f:13,b:1,c:"#fff"});
  return {actors:A,steps:[
    {pos:withT(round(190),680,64),under:note("ល្បែងប៊ីងហ្គោស្វ័យគុណ","គ្រូអានស្វ័យគុណ · សិស្សគូសចម្លើយ · គ្រប់ 3 ក្នុងមួយជួរ",90)+tables3(190),over:QM(80,130,.8,10)+QM(680,140,1.1,10),cap:["គ្រូប្រាប់គោលដៅ និងច្បាប់ល្បែង","សិស្សសួរបញ្ជាក់ មុនចាប់ផ្ដើម"]},
    {pos:withT(round(196),640,70),under:grid(314,42,45,33,false)+T(380,30,"ជុំសាកល្បង៖ 2³ = ?",{f:13,b:1,c:NAVY})+tables3(196),over:POP(1,C(335,57,15,"rgba(245,158,11,.35)",GOLD,{sw:2.5}))+CHECK(470,56,1.5,11),cap:["លេងសាកមួយជុំ ដើម្បីយល់ច្បាប់","2³ = 8 ដូច្នេះគូសប្រអប់លេខ 8"]},
    {pos:withT(round(188),260,50),under:MT(380,34,"គ្រូអាន៖  2^{3} , 3^{2} , 5^{2}",{f:15,b:1,c:NAVY})+tables3(188,false),over:three+POP(2,STAR(620,62,14,GOLD))+POP(2.2,R(576,40,88,22,"#dc2626",null,{r:11})+T(620,55,"BINGO!",{f:12,b:1,c:"#fff"})),tour:{id:"T",pts:[[72,110],[260,50],[500,50],[716,110]]},cap:["សិស្សលេងជាក្រុម គណនា ហើយគូសលើកាត","គ្រូសង្កេត និងសម្របសម្រួល"]},
    {pos:withT(round(190),680,64),under:sum+tables3(190),over:CHECK(230,56,.8,10)+CHECK(230,84,1.1,10)+CHECK(230,112,1.4,10),cap:["សង្ខេបចំណុចគណិតវិទ្យាដែលបានប្រើក្នុងល្បែង","ស្វ័យគុណ គឺការគុណកត្តាដដែលៗ"]}
  ]};
}

/* ---------- ២៥. Mind Mapping ---------- */
function mindmap(){
  var A=[],i,NM=["ប្រលេឡូក្រាម","ចតុកោណកែង","ចតុកោណស្មើ","ការេ"],CL=["#2563eb","#16a34a","#d97706","#9333ea"],BP=[[150,44],[610,44],[150,160],[610,160]],SX=[];
  A.push({id:"c0",kind:"card",art:R(-70,-22,140,44,"#1e3a8a",GOLD,{r:22,sw:3})+T(0,5,"ចតុកោណ",{f:15,b:1,c:"#fff"})});
  for(i=0;i<4;i++)A.push({id:"c"+(i+1),kind:"card",art:R(-72,-17,144,34,"#fff",CL[i],{r:10,sw:2.5})+T(0,5,NM[i],{f:12,b:1,c:CL[i]})});
  for(i=0;i<8;i++){SX.push(70+i*88);A.push(stu("s"+i,COL[Math.floor(i/2)]))}
  A.push(teacher());
  function pos(show,tx,ty){var o={},i;o.c0=[380,104,1,1];for(i=0;i<4;i++)o["c"+(i+1)]=show?[BP[i][0],BP[i][1],1,1]:[SX[i*2],222,.2,0];for(i=0;i<8;i++)o["s"+i]=[SX[i],222];return withT(o,tx,ty)}
  function lines(){var s="",i;for(i=0;i<4;i++){var x=BP[i][0],y=BP[i][1],ex=x<380?x+72:x-72;s+=P("M380 104Q"+(x<380?292:468)+" "+y+" "+ex+" "+y,CL[i],{sw:4})}return s}
  var PR=["ជ្រុងឈមស្រប និងស្មើគ្នា","មុំកែង 4 · អង្កត់ទ្រូងស្មើ","ជ្រុង 4 ស្មើគ្នា","ជ្រុងស្មើ និងមុំកែង"];
  function props(anim){var s="",i;for(i=0;i<4;i++){var h=R(BP[i][0]-82,BP[i][1]+22,164,20,"#fef9c3","#facc15",{r:10,sw:1})+T(BP[i][0],BP[i][1]+36,PR[i],{f:10,b:1});s+=anim?POP(n1(.3+i*.35),h):h}return s}
  var ck="";for(i=0;i<4;i++)ck+=CHECK(BP[i][0]+70,BP[i][1]-16,n1(.6+i*.3),10);
  return {actors:A,steps:[
    {pos:pos(false,690,60),under:C(380,104,82,"none",GOLD,{sw:2,d:"6 5",cls:"tms-spin"}),over:QM(276,70,.8,10)+QM(484,70,1.1,10)+QM(380,178,1.4,10),cap:["សរសេរប្រធានបទនៅកណ្ដាលក្រដាស","សួរ៖ តើមានចតុកោណប្រភេទណាខ្លះ?"]},
    {pos:pos(true,380,190),from:pos(false,380,190),under:lines(),over:BULB(286,30,1.2)+BULB(474,30,1.4),cap:["គូរមែកធំសម្រាប់ប្រភេទនីមួយៗ","ប្រើពណ៌ផ្សេងគ្នា ដើម្បីងាយចងចាំ"]},
    {pos:pos(true,380,190),under:lines(),over:props(true),tour:{id:"T",pts:[[268,186],[380,190],[492,186]]},cap:["បន្ថែមមែកតូច៖ លក្ខណៈ និងឧទាហរណ៍","ប្រើពាក្យគន្លឹះខ្លីៗ"]},
    {pos:pos(true,380,178),under:lines()+props(false),over:ck+POP(1.6,ARC(196,70,238,108,200,152,CL[3],{sw:2})+ARC(564,70,522,108,560,152,CL[3],{sw:2}))+POP(1.8,RING(70,222,0)+RING(686,222,.8)),cap:["ក្រុមបង្ហាញផែនទីគំនិត ហើយកែលម្អ","ឃើញទំនាក់ទំនង៖ ការេ ជាចតុកោណកែងផង ចតុកោណស្មើផង"]}
  ]};
}

/* ---------- ២៦. CPA ---------- */
function cpa(){
  var A=nine();A.push(teacher());
  function strip(x,y,w,h,n,anim){var s=R(x,y,w,h,"#fff","#b45309",{r:2,sw:2}),i,d="";s+=R(x,y,w/2,h,"#fbbf24","#b45309",{r:2,sw:1});for(i=1;i<n;i++)d+="M"+n1(x+i*w/n)+" "+y+"v"+h;s+=P(d,"#b45309",{sw:1.5,d:"4 3"});return anim===undefined?s:POP(anim,s)}
  var real="",g;for(g=0;g<3;g++){var n=[2,4,8][g];real+=strip(G3[g]-70,104,140,34,n,.4+g*.3)+POP(n1(.8+g*.3),T(G3[g],96,["បត់ 1 ដង","បត់ 2 ដង","បត់ 3 ដង"][g],{f:10.5,b:1,c:"#92400e"}))}
  var pic=BOARD(180,8,400,132),j;for(j=0;j<3;j++){var y=20+j*40;pic+=strip(214,y,240,28,[2,4,8][j],.3+j*.4)+POP(n1(.5+j*.4),MT(520,y+19,["1/2","2/4","4/8"][j],{f:15,b:1,c:"#fff"}))}
  var abs=BOARD(160,8,440,124)+T(380,32,"និមិត្តសញ្ញា",{f:12,b:1,c:"#fde047"})+MT(380,66,"1/2 = 2/4 = 4/8",{f:19,b:1,c:"#fff"})+MT(380,92,"1/2 = (1 × 4)/(2 × 4) = 4/8",{f:13,c:"#d1fae5"})+MT(380,118,"a/b = (a × n)/(b × n)   (b ≠ 0 , n ≠ 0)",{f:13,b:1,c:"#bbf7d0"});
  var ex="",ck="";[["2/3 = ?/12","? = 8"],["3/5 = 9/?","? = 15"],["6/8 = 3/?","? = 4"]].forEach(function(t,g){ex+=BOX(G3[g]-78,48,156,72,COL[g],t[0],[t[1]],{b:1,f:13,gap:20});ck+=CHECK(G3[g]+76,50,n1(.8+g*.4),11)});
  return {actors:A,steps:[
    {pos:withT(round(190),690,54),under:T(380,44,"រូបវត្ថុ (Concrete)",{f:15,b:1,c:NAVY})+T(380,68,"បត់ក្រដាស ហើយផាត់ពណ៌ពាក់កណ្ដាល",{f:11.5,c:MUTE})+tables3(190),over:real,cap:["សិស្សបត់ក្រដាសពិត ហើយផាត់ពណ៌","ពណ៌ដដែល ទោះចែកជាចំណែកច្រើនជាង"]},
    {pos:withT(round(192),680,74),under:pic+tables3(192),over:BULB(80,142,1.6)+BULB(680,150,1.8),tour:{id:"T",pts:[[680,74],[84,74]]},cap:["រូបភាព (Pictorial)៖ គូររូបតំណាងអ្វីដែលបានធ្វើ","ប្រៀបធៀបផ្នែកផាត់ពណ៌ទាំងបី"]},
    {pos:withT(round(190),684,58),under:abs+tables3(190),over:BULB(110,60,1)+CHECK(578,92,1.4,10),cap:["អរូបី (Abstract)៖ សរសេរជានិមិត្តសញ្ញា","រកច្បាប់៖ គុណភាគយក និងភាគបែងដោយចំនួនដូចគ្នា"]},
    {pos:withT(round(184),716,152),under:T(380,28,"អនុវត្តលើលំហាត់ថ្មី",{f:14,b:1,c:NAVY})+ex+tables3(184,false),over:ck+POP(1.8,STAR(230,24,12,GOLD)+STAR(530,24,12,GOLD)),cap:["ដោះស្រាយលំហាត់ថ្មីដោយប្រើច្បាប់","អ្នកជាប់គាំង អាចត្រឡប់ទៅប្រើក្រដាសបត់"]}
  ]};
}

var MAKE={jigsaw:jigsaw,cafe:cafe,e5:e5,flip:flip,induct:induct,inquiry:inquiry,pbl:pbl,prbl:prbl,discover:discover,deduct:deduct,combo:combo,direct:direct,tps:tps,kwl:kwl,coop:coop,gallery:gallery,carousel:carousel,recip:recip,qa:qa,polya:polya,stad:stad,tgt:tgt,nht:nht,game:game,mindmap:mindmap,cpa:cpa},CACHE={};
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
    if(st.from&&!still){
      sc.actors.forEach(function(a){els[a.id].style.transition="none";move(a.id,st.from[a.id])});
      void host.offsetWidth;
      sc.actors.forEach(function(a){els[a.id].style.transition=""});
    }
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
