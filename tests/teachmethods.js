/* 🧪 ឃ្លាំងវិធីសាស្ត្រ p22 + ផ្ទាំងថ្នាក់រៀនចលនា (tmstage.js) · ដំណើរការ៖ jsc tests/teachmethods.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var window=this,document={addEventListener:function(){},getElementById:function(){return null}};
var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")};
eval(read("tmstage.js"));eval(read("teachmethods.js"));
var S=window.TMSTAGE,L=window.TMLIB.list;
ok(L.length===12&&S.keys.length===12,"12 methods, 12 scenes");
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
var WANT={pbl:["explore",5],prbl:["group",5],discover:["explore",4],deduct:["modern",4],combo:["explore",4],direct:["modern",4]};
Object.keys(WANT).forEach(function(id){var m=L.filter(function(x){return x.id===id})[0];ok(m&&m.cat===WANT[id][0]&&m.phases.length===WANT[id][1]&&m.math.length===3&&m.caution.length>=3,id+" category / steps / examples")});
ok(new Set(L.map(function(m){return m.id})).size===12,"unique method ids");
L.forEach(function(m){if(!m.when)return;var h=window.TMLIB.printHtml(m,0);ok(h.indexOf("ពេលណាគួរប្រើ")>=0&&(!m.when.rows||(h.indexOf("<table")>=0&&m.when.rows.every(function(r){return r.length===m.when.cols.length}))),m.id+" when-to-use printed")});
ok(L.filter(function(m){return m.when}).map(function(m){return m.id}).join()==="deduct,combo","when-to-use on deductive + combined");
ok(window.TMLIB.rich("aᵐ⁺ⁿ <b>")==="a<sup>m+n</sup> &lt;b&gt;","rich: superscripts as <sup>, text escaped");
/* លទ្ធផលគណិតក្នុងឧទាហរណ៍ */
ok(4*8===Math.pow(2,5)&&9*81===Math.pow(3,6)&&5*125===Math.pow(5,4)&&Math.pow(2,4+3)===128&&Math.pow(3,1+3)===81&&8*9!==Math.pow(6,5),"combo exponent facts");
function S2(x){return x*(40-2*x)}ok(S2(10)===200&&S2(5)===150&&S2(15)===150&&-900+60*30-500===400&&20*2000+20*1000===60000,"pbl facts");
ok(Math.abs(20*Math.tan(35*Math.PI/180)+1.5-15.5)<0.05&&101*101===10201&&103*103===10609&&2*6+5===17&&3*5-4===11&&5*5+2===27&&4*4-7===9&&12/3+1===5,"prbl / deductive / direct facts");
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
ok(/tm:\["tmstage\.js\?v=\d+","teachmethods\.js\?v=\d+"\]/.test(read("script.js")),"tmstage.js lazy-loaded before teachmethods.js");
ok(/namespaceURI==="http:\/\/www\.w3\.org\/2000\/svg"\)return/.test(read("khseg.js")),"khseg skips SVG text (PDF download keeps labels)");
print("teachmethods: checks "+n+" bad "+bad);
