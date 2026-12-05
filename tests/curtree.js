/* 🌳 curtree.js ៖ គ្រប់បន្ទាត់ «1.» «1.1» «ក.» ក្នុង curriculum7–12 ត្រូវក្លាយជាចំណុចដែលជ្រើសបាន · key ចាស់ g_l#n មិនប្ដូរ — ដំណើរការ៖ jsc tests/curtree.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var window=this;load("khcal.js");[7,8,9,10,11,12].forEach(function(g){load("curriculum"+g+".js")});load("curtree.js");
var T=CURTREE,total=0,nested=0,deep=0;
[7,8,9,10,11,12].forEach(function(g){var C=CUR[g];Object.keys(C.LS).forEach(function(l){
  var R=T.get(C,l),seen={};
  R.list.forEach(function(N){total++;if(N.d>1)nested++;if(N.d>2)deep++;
    ok(!seen[N.k],g+"·"+l+" duplicate key "+N.k);seen[N.k]=1;
    ok(N.d>=1&&N.d<=3&&!!N.t,g+"·"+l+" "+N.k+" depth 1–3 with text");
    ok(N.d===1?!N.p:R.by[N.p]&&R.by[N.p].d===N.d-1,g+"·"+l+" "+N.k+" parent");
    ok(N.d===1||T.anc(N.k)[0]===N.p.replace(/~\d+/g,""),g+"·"+l+" "+N.k+" ancestor key")});
  var old=[];(C.W||[]).forEach(function(w){(w.x||[]).forEach(function(s){if(s.t!=="L"||+s.n!==+l)return;(s.s||[]).forEach(function(line){
    var u=line.trim(),m=/^(\d+)\s*[.)]\s*(?!\d)(.+)$/.exec(u);
    if(m&&old.indexOf(m[1])<0)old.push(m[1]);
    var x=/^(?:\d+\.\d+|\d+\s*[.)]|[ក-អ]\s*[.)])\s*[.)]?\s*(.+)$/.exec(u);
    if(x)ok(R.list.some(function(N){return N.t===T.norm(x[1])}),g+"·"+l+" line is selectable: "+u)})})});
  ok(old.every(function(k){return R.by[k]&&R.by[k].d===1}),g+"·"+l+" old main keys kept");
});});
var a=T.get(CUR[8],12);ok(a.by["1.2.ក"]&&a.by["1.3.ក"]&&a.by["1.2.ក"].d===3&&a.by["1.2.ក"].t!==a.by["1.3.ក"].t,"grade 8 lesson 12 has three levels");
var b=T.get(CUR[12],22);ok(["4","4.ក","4.ខ","4.គ","4.ឃ","5.ក","5.ខ","5.គ"].every(function(k){return b.by[k]}),"12·22 nested keys across weeks");
ok(T.get(CUR[11],33).by["3"].notes.length===2,"«-» lines are notes under their point");
ok(T.anc("1.2.ក").join()==="1.2,1"&&T.anc("4").length===0&&T.lab("12.3.ខ")==="១២.៣.ខ","anc · lab");
ok(nested>=386,"nested entries selectable: "+nested);
print("curtree: points "+total+" nested "+nested+" level3 "+deep+" checks "+n+" bad "+bad);
