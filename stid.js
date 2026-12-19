/* ========================================================================
   🆔 អត្តលេខសិស្ស (Student ID) — តក្កវិជ្ជារួម (មិនប៉ះ DOM · តេស្តបាន៖ tests/monthly_io.js)
   - STID.norm(id)      លេខខ្មែរ → ឡាតាំង
   - STID.sid(s,i)      លេខសម្គាល់ពី ID (គ្មាន ID → n+លេខលំដាប់ = ចាស់ · ប្រើ STID.sids(c) សម្រាប់ថ្នាក់ទាំងមូល)
   - STID.sids(c)       គន្លឹះតេស្ត/ប្រឡង/ហ្វឹកហាត់៖ គ្មាន ID = h+hash(ឈ្មោះ) មិនអាស្រ័យលេខលំដាប់
   - STID.key(s)        គន្លឹះទិន្នន័យ "i:ID" | "n:ឈ្មោះ" (ពិន្ទុប្រចាំខែ · ក្រុម · កៅអី · វត្តមាន)
   - STID.edit(...)     កែ ID/ឈ្មោះ ដោយផ្ទេរទិន្នន័យតាមគន្លឹះ · រារាំង ID ជាន់
   - STID.rosterPlan()  ផ្គូផ្គងបញ្ជីនាំចូលជាមួយសិស្សដែលមានស្រាប់ (មិនបង្កើតស្ទួន)
   ត្រូវផ្ទុកមុន script.js
   ======================================================================== */
(function(root){
"use strict";
var MSC=["a","t1","t2","h","b","c","o"];
function norm(v){return String(v==null?"":v).replace(/[​-‍﻿]/g,"").replace(/[០-៩]/g,function(d){return"០១២៣៤៥៦៧៨៩".indexOf(d)}).trim()}
/* កម្រិតថ្នាក់ពីឈ្មោះថ្នាក់ · លេខខ្មែរ ឬឡាតាំង («12NGS-B» · «១២ NGSB» · «ថ្នាក់ទី១០») → លេខដំបូង · គ្មានលេខ = 0 */
function grade(name){var m=norm(name).match(/^\D*?(\d+)/);return m?+m[1]:0}
function nameKey(s){return String(s==null?"":s).replace(/[\s​-‍﻿]+/g,"")}
/* ID ឡាតាំង/លេខ → ដូចទម្រង់ចាស់ (សញ្ញា ASCII → "_") · អក្សរមិនមែន ASCII → "u<កូដ>" ដើម្បីកុំឱ្យ ID ផ្សេងគ្នាក្លាយជា "___" ដូចគ្នា */
function sid(s,i){return String(norm(s&&s.id)||("n"+(i+1))).replace(/[^A-Za-z0-9_-]/g,function(c){var n=c.charCodeAt(0);return n<128?"_":"u"+n.toString(16)}).slice(0,64)}
/* 🔑 គន្លឹះស្ថិរភាពរបស់សិស្សគ្មាន ID៖ "h"+hash(ឈ្មោះ) (មិនអាស្រ័យលេខលំដាប់ក្នុងបញ្ជី → ចូល/រៀបបញ្ជីឡើងវិញ មិនប្ដូរ)
   ឈ្មោះដូចគ្នា (ឬ hash ជាន់) → ដាក់ "-2" "-3" តាមលំដាប់ · គ្មានឈ្មោះ → "n"+លេខលំដាប់ (ចាស់) · សិស្សមាន ID → ដូចមុន
   សិស្សប្ដូរឈ្មោះ → គន្លឹះថ្មី · គន្លឹះចាស់ត្រូវរក្សាជា keyAliases (ឈ្មោះចាស់ s.pn + លេខលំដាប់ n១ n២…) */
var HKEY=/^h[0-9a-f]{16}(-\d+)?$/;
function hash16(t){
  var a=0x811c9dc5,b=0x9747b28c;
  for(var i=0;i<t.length;i++){var c=t.charCodeAt(i);a^=c;a=Math.imul(a,0x01000193)>>>0;b=Math.imul(b^c,0x85ebca6b)>>>0;b^=b>>>13}
  return("00000000"+a.toString(16)).slice(-8)+("00000000"+b.toString(16)).slice(-8);
}
function nameSid(n){var k=nameKey(norm(n));return k?"h"+hash16(k):""}
function sids(c){
  var st=(c&&c.st)||[],out=[],seen={};
  st.forEach(function(s,i){if(norm(s&&s.id)){var k=sid(s,i);out[i]=k;seen[k.toLowerCase()]=1}});
  st.forEach(function(s,i){
    if(out[i]!=null)return;
    var b=nameSid(s&&s.n);if(!b){out[i]=sid(s||{},i);return}
    var k=b,j=1;while(seen[k]){j++;k=b+"-"+j}
    seen[k]=1;out[i]=k});
  return out;
}
/* គន្លឹះផ្សេងទៀតដែលអាចជារបស់សិស្សនេះ ៖ ឈ្មោះចាស់ (pn) + លេខលំដាប់ចាស់ n១ n២…
   ⚠ គ្រាន់តែជាសំណូម៖ ត្រូវផ្ទៀងផ្ទាត់ជាមួយឈ្មោះក្នុងកំណត់ត្រា (លេខលំដាប់ប្ដូរបាន) */
function keyAliases(c,i){
  var s=c.st[i],cur=sids(c)[i],a=[];
  function add(k){if(k&&k!==cur&&a.indexOf(k)<0)a.push(k)}
  if(!norm(s.id)){(s.pn||[]).forEach(function(n){add(nameSid(n))});add("n"+(i+1))}
  else{
    /* ID លេខសុទ្ធ ដែលបាត់ «0» នាំមុខ (ឧ. 109305 ↔ 0109305) → ជា alias ប៉ុណ្ណោះបើមិនជាន់នឹង ID សិស្សផ្សេង · ការផ្ទៀងផ្ទាត់ឈ្មោះនៅធ្វើដោយអ្នកហៅ */
    var z=cur.replace(/^0+(?=\d)/,"");
    if(z!==cur&&/^\d+$/.test(cur)&&sids(c).every(function(k,j){return j===i||k.toLowerCase()!==z.toLowerCase()}))add(z);
  }
  return a;
}
/* គន្លឹះក្នុងទិន្នន័យជាប្រភេទ «មិនមែន ID» (n3 ចាស់ ឬ hash ថ្មី)? */
function isAnon(k){return /^n\d+$/i.test(k)||HKEY.test(k)}
function key(s){return s.id?"i:"+s.id:"n:"+s.n}
function sameId(x,y){x=norm(x);y=norm(y);if(!x||!y)return false;return x.toLowerCase()===y.toLowerCase()||sid({id:x},0).toLowerCase()===sid({id:y},0).toLowerCase()}
/* ក្រុមសិស្សដែល ID ជាន់គ្នា៖ [[i,j,…],…] */
function dups(c){
  var seen={},out=[];
  (c&&c.st||[]).forEach(function(s,i){if(!norm(s.id))return;var k=sid(s,i).toLowerCase();(seen[k]=seen[k]||[]).push(i)});
  Object.keys(seen).forEach(function(k){if(seen[k].length>1)out.push(seen[k])});
  return out;
}
function dupText(c){return dups(c).map(function(g){return"ID «"+c.st[g[0]].id+"» ៖ "+g.map(function(i){return c.st[i].n||"(គ្មានឈ្មោះ)"}).join(" · ")}).join("\n")}
function holders(c,k,except){return c.st.filter(function(s){return s!==except&&key(s)===k})}
/* មានទិន្នន័យក្រោមគន្លឹះនេះឬទេ */
function hasData(c,k){
  if(c.ms&&Object.keys(c.ms).some(function(m){var r=c.ms[m]&&c.ms[m].r;return r&&r[k]&&Object.keys(r[k]).length}))return true;
  var o=c.org;if(o&&((o.r&&o.r[k]&&(o.r[k].g||o.r[k].ro))||(o.ph&&o.ph[k])))return true;
  return !!(c.seat&&Array.isArray(c.seat.s)&&c.seat.s.indexOf(k)>=0);
}
/* បញ្ចូលកំណត់ត្រាពិន្ទុ ២ (from មានអាទិភាពតាមជួរឈរ · ជួរដែល from ទទេ យកពី to) */
function mergeRec(to,from){
  var out={};
  MSC.forEach(function(col){
    var src=from&&from[col]!=null?from:to&&to[col]!=null?to:null;if(!src)return;
    [col,col+"m",col+"f",col+"i",col+"x"].concat(col==="c"?["cs"]:[]).forEach(function(f){if(src[f]!=null)out[f]=src[f]});
  });
  return out;
}
/* ផ្ទេរទិន្នន័យក្នុងថ្នាក់ពីគន្លឹះ from → to */
function move(c,from,to){
  if(from===to)return;
  Object.keys(c.ms||{}).forEach(function(m){var r=c.ms[m]&&c.ms[m].r;if(r&&r[from]){r[to]=r[to]?mergeRec(r[to],r[from]):r[from];delete r[from]}});
  var o=c.org;if(o)["r","ph"].forEach(function(f){if(o[f]&&o[f][from]!=null){o[f][to]=o[f][from];delete o[f][from]}});
  var S=c.seat;if(S){
    if(Array.isArray(S.s)&&S.s.indexOf(from)>=0)S.s=S.s.map(function(k){return k===from?to:k===to?null:k});
    if(S.abMap&&S.abMap[from]!=null){S.abMap[to]=S.abMap[from];delete S.abMap[from]}
  }
}
/* គន្លឹះចាស់ (s.pk) → គន្លឹះបច្ចុប្បន្ន · គន្លឹះចាស់ដែលសិស្សផ្សេងកំពុងប្រើ មិនរាប់ */
function aliasMap(c){
  var held={},m={};c.st.forEach(function(s){held[key(s)]=1});
  c.st.forEach(function(s){(s.pk||[]).forEach(function(k){if(!held[k])m[k]=key(s)})});
  return m;
}
function remapSeat(S,m){
  if(!S)return S;
  if(Array.isArray(S.s))S.s=S.s.map(function(k){return k&&m[k]||k});
  if(S.abMap)Object.keys(S.abMap).forEach(function(k){if(m[k]){S.abMap[m[k]]=S.abMap[k];delete S.abMap[k]}});
  return S;
}
function remember(s,f,v){if(!v)return;var a=(s[f]||[]).filter(function(x){return x!==v});a.push(v);s[f]=a.slice(-5)}
/* កែ ID ("id") ឬឈ្មោះ ("n") របស់សិស្ស c.st[i]
   → {ok:true, value, moved:[from,to]|null, warn} | {ok:false, error} | {ok:false, confirm} (ហៅម្ដងទៀតដោយ opt.merge) */
function edit(c,i,field,value,opt){
  var s=c.st[i];if(!s)return{ok:false,error:"រកសិស្សមិនឃើញ"};
  var old=String(s[field]||""),v=field==="id"?norm(value):String(value==null?"":value).trim();
  if(v===old)return{ok:true,value:v,moved:null};
  if(field==="id"&&v){
    var other=c.st.filter(function(q){return q!==s&&sameId(q.id,v)})[0];
    if(other)return{ok:false,error:"ID «"+v+"» ជាន់នឹងសិស្ស «"+(other.n||"(គ្មានឈ្មោះ)")+"» ក្នុងថ្នាក់នេះ។ សិស្សម្នាក់ៗត្រូវមាន ID ខុសគ្នា។"};
  }
  var from=key(s),to=key({id:field==="id"?v:s.id,n:field==="n"?v:s.n}),moved=null,warn="";
  if(from!==to){
    var shared=holders(c,from,s).length>0;
    if(to==="n:"){if(!shared&&hasData(c,from))return{ok:false,error:"សិស្សនេះមានទិន្នន័យ (ពិន្ទុ/ក្រុម/កៅអី) ដូច្នេះត្រូវមានឈ្មោះ ឬ ID។"}}
    else if(holders(c,to,s).length&&(hasData(c,from)||hasData(c,to)))return{ok:false,error:"មានសិស្សផ្សេងឈ្មោះ «"+s.n+(field==="n"?"» → «"+v:"")+"» ដូចគ្នា ហើយគ្មាន ID។ សូមដាក់ ID ឱ្យសិស្សជាមុន។"};
    else if(!shared&&hasData(c,to)&&!(opt&&opt.merge))return{ok:false,confirm:"មានទិន្នន័យចាស់ (ពិន្ទុ/ក្រុម/កៅអី) រក្សាទុកក្រោម «"+to.slice(2)+"» ដែលគ្មានសិស្សណាប្រើ។\n\nចុច OK បើវាជារបស់សិស្ស «"+(s.n||v)+"» (បញ្ចូលគ្នា)។ ចុច Cancel បើមិនប្រាកដ (មិនកែ)។"};
    if(shared){if(hasData(c,from))warn="ទិន្នន័យចាស់ត្រូវបានប្រើរួមដោយសិស្សច្រើននាក់ ដូច្នេះនៅជាមួយសិស្សដែលនៅសល់។ សូមពិនិត្យពិន្ទុរបស់សិស្ស «"+(field==="n"?v:s.n)+"»។"}
    else if(to!=="n:"&&!holders(c,to,s).length&&(from!=="n:"||hasData(c,from)))moved=[from,to];
  }
  if(field==="n"&&!/^សិស្ស \d+$/.test(old))remember(s,"pn",old);
  s[field]=v;
  if(moved){
    move(c,from,to);remember(s,"pk",from);
    s.pk=(s.pk||[]).filter(function(k){return k!==to});
    (c.km=c.km||[]).push([from,to,Date.now()]);   /* វត្តមានតាមម៉ោង (Firestore att/…) → att.js ផ្ទេរបន្ត */
  }
  return{ok:true,value:v,moved:moved,warn:warn};
}
/* ផ្គូផ្គងជួរនាំចូល [{id,n,row,…}] ជាមួយសិស្ស៖ ID មុន → ឈ្មោះ
   opt.strictName: ID ត្រូវតែឈ្មោះខុស → បដិសេធ (នាំចូលពិន្ទុ) · បើមិនដូច្នោះ → កែឈ្មោះ ដោយព្រមាន (នាំចូលបញ្ជី)
   → {upd:[{i,o,by:"id"|"name"}], add:[o], errs:[], warns:[]} */
function rosterPlan(c,rows,opt){
  opt=opt||{};
  var st=c.st||[],out={upd:[],add:[],errs:[],warns:[]},seenId={},taken={},byId={},fileIds=rows.map(function(o){return norm(o.id)});
  function L(o){return(o.row!=null?"ជួរទី "+o.row+"៖ ":"")+(o.n||"")+(o.id?" ("+o.id+")":"")}
  function named(n){var k=nameKey(n),a=[];if(k)st.forEach(function(s,i){if(nameKey(s.n)===k)a.push(i)});return a}
  rows.forEach(function(o){
    o=Object.assign({},o);if(o.id!=null)o.id=norm(o.id);
    var i=-1,by="",hit=[];
    if(o.id){
      var lk=sid(o,0).toLowerCase();
      if(seenId[lk]){out.errs.push(L(o)+" · ID ជាន់គ្នាក្នុងឯកសារ — រំលង");return}seenId[lk]=1;
      st.forEach(function(s,k){if(sameId(s.id,o.id))hit.push(k)});
      if(hit.length>1){out.errs.push(L(o)+" · ID នេះជាន់គ្នាលើសិស្ស "+hit.length+" នាក់ក្នុងថ្នាក់ — សូមកែ ID ជាមុន");return}
      if(hit.length){
        i=hit[0];by="id";
        if(o.n&&st[i].n&&nameKey(o.n)!==nameKey(st[i].n)){
          if(opt.strictName){out.errs.push(L(o)+" · ID នេះជារបស់ «"+st[i].n+"» ក្នុងថ្នាក់ — ឈ្មោះមិនត្រូវគ្នា · រំលង");return}
          out.warns.push("ID «"+o.id+"» ៖ ឈ្មោះ «"+st[i].n+"» → «"+o.n+"» (សូមប្រាកដថាជាមនុស្សតែមួយ)");
        }
      }else{
        hit=named(o.n).filter(function(k){return!fileIds.some(function(x){return sameId(x,st[k].id)})});   /* ដកអ្នកដែលជួរផ្សេងផ្គូផ្គងតាម ID */
        if(hit.length===1&&!norm(st[hit[0]].id)){i=hit[0];by="name";out.warns.push("«"+st[i].n+"» (គ្មាន ID) → ដាក់ ID «"+o.id+"»");
          if(hasData(c,"i:"+o.id)&&!holders(c,"i:"+o.id).length)out.warns.push("ID «"+o.id+"» មានទិន្នន័យចាស់ដែលគ្មានម្ចាស់ — នឹងបញ្ចូលគ្នាជាមួយ «"+st[i].n+"»")}
        else if(hit.length>1){out.errs.push(L(o)+" · មានសិស្សឈ្មោះដូចគ្នាច្រើននាក់ — មិនអាចដឹងថាជាអ្នកណា · រំលង");return}
        else if(hit.length){out.errs.push(L(o)+" · ក្នុងថ្នាក់ ឈ្មោះនេះមាន ID «"+st[hit[0]].id+"» រួចហើយ — រំលង (កែ ID ក្នុងបញ្ជីថ្នាក់ បើចង់ប្ដូរ)");return}
      }
    }else{
      hit=named(o.n);
      if(hit.length>1){out.errs.push(L(o)+" · មានសិស្សឈ្មោះដូចគ្នាច្រើននាក់ — ត្រូវមាន ID · រំលង");return}
      if(hit.length){i=hit[0];by="name"}
      else{if(byId[nameKey(o.n)]){out.errs.push(L(o)+" · ឈ្មោះជាន់គ្នាក្នុងឯកសារ ហើយគ្មាន ID — រំលង");return}byId[nameKey(o.n)]=1}
    }
    if(i<0){out.add.push(o);return}
    if(taken[i]){out.errs.push(L(o)+" · ជួរមួយទៀតបានផ្គូផ្គងនឹង «"+st[i].n+"» រួចហើយ — រំលង");return}
    taken[i]=1;out.upd.push({i:i,o:o,by:by});
  });
  return out;
}
/* អនុវត្តផែនការ rosterPlan · mk(o) = បង្កើតសិស្សថ្មី · fields = វាលដែលធ្វើបច្ចុប្បន្នភាព (ក្រៅពី id/n) */
function rosterApply(c,P,mk,fields){
  var res={upd:[],add:[],errs:[]};
  P.upd.forEach(function(u){
    var s=c.st[u.i],o=u.o,bad=false;if(!s)return;
    ["id","n"].forEach(function(f){
      if(bad||!o[f]||String(s[f]||"")===o[f])return;
      if(f==="id"?sameId(s.id,o.id)&&norm(s.id)===String(s.id):nameKey(s.n)===nameKey(o.n))return;
      var r=edit(c,u.i,f,o[f],{merge:true});if(!r.ok){bad=true;res.errs.push((o.n||s.n)+" · "+r.error)}
    });
    if(bad)return;
    (fields||[]).forEach(function(f){if(o[f]!=null&&o[f]!=="")s[f]=o[f]});
    res.upd.push({s:s,o:o});
  });
  P.add.forEach(function(o){var s=mk(o);(fields||[]).forEach(function(f){if(o[f]!=null&&o[f]!=="")s[f]=o[f]});c.st.push(s);res.add.push({s:s,o:o})});
  return res;
}
/* វត្តមានតាមម៉ោង d = {"DD":{"ម៉ោង":{r:{គន្លឹះ:"L"|"E"|"U"},tx,at}}} ៖ ប្ដូរគន្លឹះតាមបញ្ជី [from,to,ពេល] · → true បើមានការកែ */
function renameAtt(d,list,st){
  var held={},nm={},TX={L:"L",E:"P",U:"A"},any=false;
  st.forEach(function(s){held[key(s)]=1});
  Object.keys(d||{}).forEach(function(dd){Object.keys(d[dd]||{}).forEach(function(p){
    var rec=d[dd][p],r=rec&&rec.r,ch=false;if(!r)return;
    list.forEach(function(m){var from=m[0],to=m[1];if(r[from]==null||(held[from]&&rec.at>m[2]))return;r[to]=r[from];delete r[from];ch=true});
    if(ch){any=true;rec.tx=st.filter(function(s){return r[key(s)]}).map(function(s){return s.n+"("+TX[r[key(s)]]+")"}).join(", ")}
  })});
  return any;
}
/* 🏆 កំណត់ត្រាហ្វឹកហាត់ (prt) → តាមឈ្មោះក្នុងតំណ · ភ្ញៀវ (g_…) · «មិនទាន់ផ្គូផ្គង» (គន្លឹះចាស់ n1 n2… ឬ ID ប្ដូរក្រោយ)
   hint = សិស្សតែមួយក្នុងបញ្ជីដែលមានឈ្មោះដូចគ្នា (បង្ហាញជាសំណូមពរ · មិនបញ្ចូលស្វ័យប្រវត្តិ) */
function pracSplit(names,docs){
  var by={},nm={},o={rows:{},guests:[],loose:[]};
  (names||[]).forEach(function(e){if(!e||typeof e.k!=="string")return;by[e.k]=e;var q=nameKey(e.n);if(q)(nm[q]=nm[q]||[]).push(e)});
  (docs||[]).forEach(function(d){
    if(!d||typeof d.k!=="string")return;
    if(by[d.k]){(o.rows[d.k]=o.rows[d.k]||[]).push(d);return}
    if(/^g_/.test(d.k)){o.guests.push(d);return}
    var c=nm[nameKey(d.n)];o.loose.push({d:d,hint:c&&c.length===1?c[0]:null})});
  return o}
/* កំណត់ត្រាច្រើនតំណ/គន្លឹះចាស់ របស់សិស្សម្នាក់ → {n, t:{"មេរៀន-កម្រិត":ms ថ្មីជាងគេ}, rc:{…:true បើគ្រប់កំណត់ត្រាដែលមានពានរង្វាន់នោះជា «ស្ដារឡើងវិញ»}} */
function pracMerge(list){
  var t={},has={},flag={},rc={},n="";
  (list||[]).forEach(function(d){if(!d)return;if(d.n&&!n)n=d.n;var r=d.rc&&typeof d.rc==="object"?d.rc:{};
    Object.keys(d.t||{}).forEach(function(q){var v=+d.t[q]||0;if(!(q in t)||v>t[q])t[q]=v;has[q]=1;if(r[q]!==true)flag[q]=1})});
  Object.keys(has).forEach(function(q){if(!flag[q])rc[q]=true});
  return{n:n,t:t,rc:rc}}
root.STID={pracSplit:pracSplit,pracMerge:pracMerge,grade:grade,renameAtt:renameAtt,norm:norm,nameKey:nameKey,sid:sid,sids:sids,nameSid:nameSid,keyAliases:keyAliases,isAnon:isAnon,key:key,sameId:sameId,dups:dups,dupText:dupText,hasData:hasData,move:move,aliasMap:aliasMap,remapSeat:remapSeat,edit:edit,rosterPlan:rosterPlan,rosterApply:rosterApply};
})(this);
