/* 🌳 ដើមឈើចំណុចរងនៃមេរៀន ពីកម្មវិធីសិក្សាលម្អិត CUR[g].W · ៣ កម្រិត «1.» → «1.1» → «ក.»  (window.CURTREE · ផ្ទុកមុន script.js)
   key ៖ «4» · «1.2» · «4.ក» · «1.2.ក» (key កម្រិតទី១ ដូចចាស់ → g_l#n មិនប្ដូរ) · មេរៀនមួយរាយពេញច្រើនសប្ដាហ៍ ៖ «ក.» នៅសប្ដាហ៍ក្រោយ ភ្ជាប់ទៅចំណុចមុនគេ
   គ្មានការដាក់លេខឡើងវិញ ៖ បង្ហាញទិន្នន័យដូចដើម · បន្ទាត់ «-» «+» ជាកំណត់ចំណាំក្រោមចំណុច (ធីកមិនបាន) · បន្ទាត់គ្មានលេខ មិនក្លាយជាចំណុចទេ */
(function(){
"use strict";
var KD="០១២៣៤៥៦៧៨៩",CACHE={};
function norm(t){return String(t).replace(/\s*\(\s*(?:ត|តចប់)\s*\)\s*$/,"").replace(/\s+/g," ").trim()}
function build(C,l){
  var roots=[],by={},cur=null,sub=null,last=null,head="";
  function add(parent,base,text,depth){   /* ចំណុចដដែល (សរសេរម្ដងទៀតនៅសប្ដាហ៍ក្រោយ) → តែមួយ · key ដូចគ្នាតែអត្ថបទផ្សេង → «~2» */
    var k=base,i=1,t=norm(text);
    while(by[k]){if(by[k].t===t)return by[k];k=base+"~"+(++i)}
    var N={k:k,d:depth,t:t,p:parent?parent.k:"",kids:[],notes:[],head:""};by[k]=N;(parent?parent.kids:roots).push(N);return N}
  function main(n,text){var N=by[n];if(N){if(!N.t)N.t=norm(text);return N}return add(null,n,text,1)}   /* លេខកម្រិតទី១ ដដែល = ចំណុចតែមួយ */
  ((C&&C.W)||[]).forEach(function(w){(w.x||[]).forEach(function(s){
    if(s.t!=="L"||+s.n!==+l)return;
    (s.s||[]).forEach(function(line){
      var u=String(line).trim(),m;if(!u)return;
      if((m=/^(\d+)\.(\d+)\s*[.)]?\s*(.+)$/.exec(u))){
        cur=by[m[1]]||main(m[1],"");sub=last=add(cur,m[1]+"."+m[2],m[3],2);head="";
      }else if((m=/^(\d+)\s*[.)]\s*(.+)$/.exec(u))){
        cur=last=main(String(+m[1]),m[2]);sub=null;head="";
      }else if((m=/^([ក-អ])\s*[.)]\s*(.+)$/.exec(u))){
        var P=sub||cur;
        last=add(P,(P?P.k+".":"")+m[1],m[2],P?P.d+1:1);if(head&&!last.head)last.head=head;
      }else if(/^[-–+]\s*/.test(u)){
        var x=u.replace(/^[-–+]\s*/,"");if(last&&last.notes.indexOf(x)<0)last.notes.push(x);
      }else if(u.indexOf("លំហាត់")<0)head=u;
    });
  })});
  roots.sort(function(a,b){return parseInt(a.k,10)-parseInt(b.k,10)});
  roots.forEach(function(R){if(R.kids.every(function(c){return c.d===2&&/^\d+\.\d+/.test(c.k)}))R.kids.sort(function(a,b){return parseInt(a.k.split(".")[1],10)-parseInt(b.k.split(".")[1],10)})});
  var list=[];(function walk(a){a.forEach(function(N){list.push(N);walk(N.kids)})})(roots);
  return{roots:roots,list:list,by:by};
}
function get(C,l){
  if(!C)return{roots:[],list:[],by:{}};
  var key=(C.name||"")+"|"+l;
  if(!CACHE[key]||CACHE[key].C!==C)CACHE[key]={C:C,T:build(C,l)};
  return CACHE[key].T;
}
/* ចំណុចមេ ជិតបំផុតមុន ៖ «1.2.ក» → ["1.2","1"] */
function anc(k){var o=[],s=String(k).replace(/~\d+/g,"");while(s.indexOf(".")>0){s=s.slice(0,s.lastIndexOf("."));o.push(s)}return o}
function lab(k){return String(k).replace(/~\d+/g,"′").replace(/\d/g,function(d){return KD[+d]})}
window.CURTREE={get:get,anc:anc,lab:lab,norm:norm};
})();
