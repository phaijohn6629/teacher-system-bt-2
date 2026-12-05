/* 🧪 ឃ្លាំងវិធីសាស្ត្រ p22 + ផ្ទាំងថ្នាក់រៀនចលនា (tmstage.js) · ដំណើរការ៖ jsc tests/teachmethods.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var window=this,document={addEventListener:function(){},getElementById:function(){return null}};
var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")};
eval(read("tmstage.js"));eval(read("teachmethods.js"));
var S=window.TMSTAGE,L=window.TMLIB.list;
ok(L.length===20&&S.keys.length===20,"20 methods, 20 scenes");
L.forEach(function(m){
  var sc=S.scene(m.svg);
  ok(sc.steps.length===m.phases.length,m.id+" steps = phases");
  var ids=sc.actors.map(function(a){return a.id});
  ok(new Set(ids).size===ids.length,m.id+" unique actor ids");
  sc.steps.forEach(function(st,i){
    var tag=m.id+" step "+(i+1),vis=[];
    ids.forEach(function(id){var p=st.pos[id];if(!p){ok(false,tag+" no position "+id);return}
      if(p[3]!==0){vis.push([id,p]);ok(p[0]>=12&&p[0]<=748&&p[1]>=12&&p[1]<=240,tag+" "+id+" inside stage "+p)}});
    var ppl=vis.filter(function(v){return v[0].charAt(0)!=="c"}),clash=[];
    ppl.forEach(function(a,x){ppl.slice(x+1).forEach(function(b){if(Math.hypot(a[1][0]-b[1][0],a[1][1]-b[1][1])<21)clash.push(a[0]+"/"+b[0])})});
    ok(!clash.length,tag+" tokens overlap "+clash.join(" "));
    ok(st.cap.length>=1&&st.cap.length<=2&&st.cap.every(function(c){return /[ក-៿]/.test(c)&&c.length<=95}),tag+" Khmer caption fits");
    var f=S.frame(m.svg,i,m.n);
    ok(!/undefined|NaN|\[object/.test(f),tag+" clean SVG");
    ok(!/class="tms-svg tms-live"|style="transform|<marker|<defs| id=/.test(f),tag+" print frame is static, no ids");
    ok(!/[☀-➿]|[\uD800-\uDBFF]/.test(f.replace(/★/g,"")),tag+" no emoji in SVG");
    ok(f.split("<g").length===f.split("</g>").length,tag+" balanced groups");
    ok(f.indexOf(st.cap[0])>=0,tag+" caption in banner");
  });
  var h=window.TMLIB.printHtml(m,1);
  ok(h.indexOf("ជំហានទី 2")>=0&&h.indexOf("<svg")>=0&&h.indexOf(window.TMLIB.rich(m.phases[m.phases.length-1].d))>=0,m.id+" print: current step + full step list");
});
/* ប្រភេទ · ចំនួនជំហាន · «ពេលណាគួរប្រើ» */
var WANT={pbl:["explore",5],prbl:["group",5],discover:["explore",4],deduct:["modern",4],combo:["explore",4],direct:["modern",4],tps:["group",4],kwl:["explore",4],coop:["group",4],gallery:["group",4],carousel:["group",4],recip:["group",4],qa:["modern",4],polya:["explore",4]};
Object.keys(WANT).forEach(function(id){var m=L.filter(function(x){return x.id===id})[0];ok(m&&m.cat===WANT[id][0]&&m.phases.length===WANT[id][1]&&m.math.length===3&&m.caution.length>=3,id+" category / steps / examples")});
ok(new Set(L.map(function(m){return m.id})).size===20,"unique method ids");
L.forEach(function(m){if(!m.when)return;var h=window.TMLIB.printHtml(m,0);ok(h.indexOf("ពេលណាគួរប្រើ")>=0&&(!m.when.rows||(h.indexOf("<table")>=0&&m.when.rows.every(function(r){return r.length===m.when.cols.length}))),m.id+" when-to-use printed")});
ok(L.filter(function(m){return m.when}).map(function(m){return m.id}).join()==="deduct,combo","when-to-use on deductive + combined");
ok(window.TMLIB.rich("aᵐ⁺ⁿ <b>")==="a<sup>m+n</sup> &lt;b&gt;","rich: superscripts as <sup>, text escaped");
/* លទ្ធផលគណិតក្នុងឧទាហរណ៍ */
ok(4*8===Math.pow(2,5)&&9*81===Math.pow(3,6)&&5*125===Math.pow(5,4)&&Math.pow(2,4+3)===128&&Math.pow(3,1+3)===81&&8*9!==Math.pow(6,5),"combo exponent facts");
function S2(x){return x*(40-2*x)}ok(S2(10)===200&&S2(5)===150&&S2(15)===150&&-900+60*30-500===400&&20*2000+20*1000===60000,"pbl facts");
ok(Math.abs(20*Math.tan(35*Math.PI/180)+1.5-15.5)<0.05&&101*101===10201&&103*103===10609&&2*6+5===17&&3*5-4===11&&5*5+2===27&&4*4-7===9&&12/3+1===5,"prbl / deductive / direct facts");
/* Think-Pair-Share៖ គូរំកិលចូលជិតគ្នា · គូដែលជ្រើសឡើងចែករំលែក */
var TP=S.scene("tps");
function gap(i,k){return Math.abs(TP.steps[i].pos["s"+(2*k)][0]-TP.steps[i].pos["s"+(2*k+1)][0])}
for(var q=0;q<4;q++)ok(gap(2,q)<gap(1,q),"tps pair "+q+" glides closer");
ok(TP.steps[3].pos.s2[1]<160&&TP.steps[3].pos.s6[1]<160&&TP.steps[3].pos.s0[1]>180,"tps selected pairs share");
ok(2-2===0&&Math.pow(2-2,2)+1===1&&8-2*3===2,"tps facts");
/* KWL៖ កាតរអិលចូលជួរ K → W → L */
var KW=S.scene("kwl"),CD=KW.actors.filter(function(a){return a.kind==="card"});
function shown(i){return CD.filter(function(a){return KW.steps[i].pos[a.id][3]===1}).map(function(a){return a.id}).join()}
ok(CD.length===6&&shown(0)==="ck0,ck1"&&shown(1)==="ck0,ck1,cw0,cw1"&&shown(2)===shown(1)&&shown(3)==="ck0,ck1,cw0,cw1,cl0,cl1","kwl cards fill K, W, L");
ok(CD.every(function(a){return KW.steps[0].from[a.id][3]===0&&KW.steps[0].from[a.id][1]>180}),"kwl cards start at desks");
/* ក្រុមសហការ៖ ៣ ក្រុម × តួនាទី ៤ · អ្នករាយការណ៍ឡើងមុខ */
var CO=S.scene("coop"),cs=CO.actors.filter(function(a){return a.kind==="student"});
ok(cs.length===12&&["ប្រធាន","កត់ត្រា","គណនា","រាយការណ៍"].every(function(r){var x=cs.filter(function(a){return a.role===r});return x.length===3&&new Set(x.map(function(a){return a.color})).size===1}),"coop 4 coloured roles x 3");
cs.forEach(function(a){var m=CO.steps[3].pos[a.id],b=CO.steps[2].pos[a.id];ok(a.role==="រាយការណ៍"?m[1]<b[1]-60:String(m)===String(b),"coop "+a.id+" report move")});
ok(CO.steps[1].tour&&CO.steps[0].from&&2+3===5&&2*3===6&&7+3===10&&7-3===4,"coop tour, glide-in, facts");
/* Gallery Walk៖ ផ្លាស់តាមទ្រនិចនាឡិកា ហើយត្រឡប់ទីដើម */
var GW=S.scene("gallery");
function station(p){return p[1]<126?(p[0]<380?0:1):(p[0]<380?3:2)}
for(var gg=0;gg<4;gg++)for(var gk=0;gk<3;gk++)ok([0,1,2,3].map(function(i){return station(GW.steps[i].pos["s"+gg+gk])}).join()===[gg,(gg+1)%4,(gg+2)%4,gg].join(),"gallery s"+gg+gk+" rotation");
/* from ត្រូវមានគ្រប់ actor */
S.keys.forEach(function(k){var sc=S.scene(k);sc.steps.forEach(function(st,i){if(st.from)ok(sc.actors.every(function(a){return st.from[a.id]}),k+" from step "+(i+1)+" complete")})});
/* Jigsaw៖ ក្រុមដើមពណ៌ចម្រុះ · ក្រុមជំនាញពណ៌ដូចគ្នា · ត្រឡប់ទីដើម */
var J=S.scene("jigsaw"),st=J.actors.filter(function(a){return a.kind==="student"});
ok(st.length===16,"jigsaw 16 students");
function groups(i){var g={};st.forEach(function(a){var p=J.steps[i].pos[a.id],k=Math.round((p[0]-95)/190)+","+(p[1]>126);(g[k]=g[k]||[]).push(a.color)});return Object.keys(g).map(function(k){return g[k]})}
ok(groups(0).length===4&&groups(0).every(function(g){return g.length===4&&new Set(g).size===4}),"jigsaw home groups mixed");
ok(groups(1).length===4&&groups(1).every(function(g){return g.length===4&&new Set(g).size===1}),"jigsaw expert groups same colour");
ok(JSON.stringify(J.steps[2].pos)===JSON.stringify(J.steps[0].pos),"jigsaw returns home");
/* World Café៖ ម្ចាស់ផ្ទះនៅដដែល (ជុំ 1–3) · ភ្ញៀវផ្លាស់តាមទ្រនិចនាឡិកា */
var K=S.scene("cafe"),TB=[[150,174],[380,102],[610,174]];
ok(K.actors.filter(function(a){return a.badge==="host"}).length===3&&K.actors.length===12,"cafe 3 hosts + 9 guests");
function table(p){var b=0;TB.forEach(function(t,i){if(Math.hypot(p[0]-t[0],p[1]-t[1])<Math.hypot(p[0]-TB[b][0],p[1]-TB[b][1]))b=i});return b}
for(var t=0;t<3;t++){
  ok(String(K.steps[0].pos["h"+t])===String(K.steps[1].pos["h"+t])&&String(K.steps[1].pos["h"+t])===String(K.steps[2].pos["h"+t]),"cafe host "+t+" anchored");
  for(var g=0;g<3;g++)for(var r=0;r<4;r++)ok(table(K.steps[r].pos["g"+t+g])===(t+(r<3?r:0))%3,"cafe guest g"+t+g+" step "+(r+1));
}
/* Flipped៖ ផ្ទះ → ថ្នាក់ */
var F=S.scene("flip");
F.actors.filter(function(a){return a.kind==="student"}).forEach(function(a){ok(F.steps[0].pos[a.id][0]<216&&F.steps[1].pos[a.id][0]<216&&F.steps[2].pos[a.id][0]>226&&F.steps[3].pos[a.id][0]>226,"flip "+a.id+" home then class")});
ok(F.steps[2].tour&&F.steps[2].tour.pts.length===3,"flip teacher tours 3 tables");
/* Carousel៖ ផ្លាស់តាមទ្រនិចនាឡិកា ២ ជុំ ហើយត្រឡប់ស្ថានីយដើម */
var CR=S.scene("carousel");
function at(p){return p[1]<126?(p[0]<380?0:1):(p[0]<380?3:2)}
for(var cg=0;cg<4;cg++)for(var ci=0;ci<3;ci++)ok([0,1,2,3].map(function(i){return at(CR.steps[i].pos["s"+cg+ci])}).join()===[cg,(cg+1)%4,(cg+2)%4,cg].join(),"carousel s"+cg+ci+" rotation");
ok(CR.steps[0].from&&4-8+3===-1&&(1-1)*(1-3)===0&&9-12+3===0&&16-16+3===3,"carousel glide-in + quadratic facts");
/* Reciprocal៖ ស្លាកតួនាទីផ្លាស់ទៅសិស្សបន្ទាប់តាមទ្រនិចនាឡិកា · សិស្សនៅកន្លែងដដែល */
var RT=S.scene("recip");
for(var rt=0;rt<2;rt++)for(var rk=0;rk<4;rk++){
  var a=RT.steps[1].pos["cr"+rt+rk],b=RT.steps[2].pos["cr"+rt+rk],nx=RT.steps[1].pos["cr"+rt+((rk+1)%4)];
  ok(String(a)===String(RT.steps[0].pos["cr"+rt+rk])&&String(b)===String(nx)&&String(RT.steps[3].pos["cr"+rt+rk])===String(b),"recip badge "+rt+rk+" rotates once");
  ok(String(RT.steps[0].pos["s"+rt+rk])===String(RT.steps[3].pos["s"+rt+rk])&&a[0]===RT.steps[0].pos["s"+rt+rk][0],"recip student "+rt+rk+" seated with badge");
}
ok(RT.steps[3].pos.T[1]<90&&40*3+30*3===210&&12+8===20&&2000*12+3000*8===48000&&5000+9*2000===23000,"recip teacher to board + facts");
/* Pólya៖ សិស្សរំកិលតាមតំបន់ ១→៤ · កាតយុទ្ធវិធីរអិលចូលកណ្ដាល */
var PY=S.scene("polya");
ok([1,2,3].every(function(i){return PY.steps[i].pos.s0[0]>PY.steps[i-1].pos.s0[0]}),"polya students advance");
ok(PY.steps[1].pos.cv[0]===380&&PY.steps[1].pos.cv[3]===1&&PY.steps[1].from.cv[1]>PY.steps[1].pos.cv[1]&&[0,2,3].every(function(i){return PY.steps[i].pos.cv[3]===0}),"polya strategy card glides to centre");
ok(2*(7+11)===36&&11-7===4&&7*11===77&&4*8+2*12===56&&2*Math.pow(12-4,2)===128&&1-4===-3,"polya / Q&A facts");
ok(S.scene("qa").steps.every(function(s){return String(s.pos.s4)===String(S.scene("qa").steps[0].pos.s4)}),"qa students stay seated");
ok(/tm:\["tmstage\.js\?v=\d+","teachmethods\.js\?v=\d+"\]/.test(read("script.js")),"tmstage.js lazy-loaded before teachmethods.js");
ok(/namespaceURI==="http:\/\/www\.w3\.org\/2000\/svg"\)return/.test(read("khseg.js")),"khseg skips SVG text (PDF download keeps labels)");
print("teachmethods: checks "+n+" bad "+bad);
