/* ========================================================================
   ☁️ បង្ហោះលទ្ធផលសិស្សទៅ App (ខាងគ្រូ · ប្រើដោយ analysis.js · p24)
   - stkey/{ID គ្រូ} = {o, j, r, u} · ឯកជន (គ្រូម្ចាស់/Admin) · j = {v:1,
       s:{កូដ:{c:ថ្នាក់, k:គន្លឹះសិស្ស, n:ឈ្មោះ, h:"ឈ្មោះ|ថ្នាក់" ដែលបានសរសេរទៅ stres/{កូដ}}},
       p:{"ថ្នាក់|YYYY-MM":{at, h:{កូដ:ស្នាមម្រាមដៃពិន្ទុ ("" = សរសេរមិនទាន់ចប់)}}},
       x:[កូដចាស់ដែលត្រូវលុបឯកសារ]}
   - stres/{កូដ} = {o,name,cls,months:{YYYY-MM:ម៉ោង},u} · stres/{កូដ}_{YYYY-MM} = {o,mo,j,u} (j = កំណត់ត្រា STL.clean)
   - កូដ ១០ តួចៃដន្យ (មិនបង្កើតពីឈ្មោះ/អត្តលេខ) · អចិន្ត្រៃយ៍ · ផ្គូផ្គងតាម ថ្នាក់+ID (ឬឈ្មោះ) · តាមការកែ ID/ឈ្មោះ (s.pk)
   - រាល់ការសរសេរ = transaction · stkey មានលេខកំណែ r
   តេស្ត៖ tests/stcloud.js
   ======================================================================== */
(function(root){
"use strict";
var PER_PAGE=10,PARALLEL=4;
function STL(){return root.STL}
function now(){return new Date().toISOString()}
function copy(o){return JSON.parse(JSON.stringify(o))}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function kn(n){return String(n).replace(/\d/g,function(d){return"០១២៣៤៥៦៧៨៩"[d]})}

/* ===================== តក្កវិជ្ជាសុទ្ធ ===================== */
function parse(j){
  var K=null;try{K=JSON.parse(j||"")}catch(e){}
  if(!K||typeof K!=="object")K={};
  return{v:1,s:K.s&&typeof K.s==="object"?K.s:{},p:K.p&&typeof K.p==="object"?K.p:{},x:Array.isArray(K.x)?K.x:[]};
}
/* ៣២ តួ → បៃ & 31 មិនលំអៀង */
function newCode(taken){
  var A=STL().ALPHA,b=new Uint8Array(10);
  for(var t=0;t<20;t++){
    root.crypto.getRandomValues(b);
    var c="";for(var i=0;i<10;i++)c+=A.charAt(b[i]&31);
    if(!taken[c])return c;
  }
  throw new Error("code");
}
function nameKey(s){return String(s||"").replace(/[\s​-‍﻿]+/g,"")}
/* ផ្គូផ្គងកូដនឹងសិស្សក្នុងថ្នាក់ · កែ K ផ្ទាល់
   o = {cls, roster:[{key,name,pk}], rosters:{ថ្នាក់:{គន្លឹះ:ឈ្មោះ}}, answers:{គន្លឹះ:true=មនុស្សដដែល|false=សិស្សផ្សេង}, make:បង្កើតកូដថ្មី (false = មើលតែប៉ុណ្ណោះ)}
   → {codes:{គន្លឹះ:កូដ}, conflicts:[{key,code,old,name}], created:[កូដ], changed} */
function assign(K,o){
  var cls=o.cls,ans=o.answers||{},rosters=o.rosters||{},out={codes:{},conflicts:[],created:[],changed:false};
  var held={};o.roster.forEach(function(s){held[s.key]=1});
  Object.keys(rosters[cls]||{}).forEach(function(k){held[k]=1});
  var used={},all=Object.keys(K.s).sort();
  function find(test){for(var i=0;i<all.length;i++){var c=all[i];if(!used[c]&&K.s[c]&&test(K.s[c]))return c}return""}
  function take(s,code){
    var e=K.s[code];
    /* កូដផ្សេងដែលកាន់គន្លឹះដដែលក្នុងថ្នាក់នេះ (សិស្សចាស់) → ដកចេញពីការផ្គូផ្គង */
    all.forEach(function(c){var x=K.s[c];if(c!==code&&!used[c]&&x&&x.c===cls&&x.k===s.key){x.k="";out.changed=true}});
    if(e.c!==cls||e.k!==s.key||e.n!==s.name){e.c=cls;e.k=s.key;e.n=s.name;out.changed=true}
    used[code]=1;out.codes[s.key]=code;
  }
  function pass(f){o.roster.forEach(function(s){if(!out.codes[s.key]&&!s.skip)f(s)})}
  /* ១. គន្លឹះ + ឈ្មោះដូចគ្នា */
  pass(function(s){var c=find(function(e){return e.c===cls&&e.k===s.key&&nameKey(e.n)===nameKey(s.name)});if(c)take(s,c)});
  /* ២. គ្រូបានកែ ID/ឈ្មោះ (គន្លឹះចាស់ s.pk ដែលគ្មានសិស្សផ្សេងកំពុងប្រើ) */
  pass(function(s){(s.pk||[]).some(function(p){
    if(held[p])return false;
    var c=find(function(e){return e.c===cls&&e.k===p});if(c)take(s,c);return!!c;
  })});
  /* ៣. ID ដដែល តែឈ្មោះផ្សេង → សួរគ្រូ (កុំឱ្យសិស្សម្នាក់ឃើញលទ្ធផលអ្នកផ្សេង) */
  pass(function(s){
    var c=find(function(e){return e.c===cls&&e.k===s.key});if(!c)return;
    if(ans[s.key]===true)take(s,c);
    else if(ans[s.key]===false){K.s[c].k="";out.changed=true}
    else{out.conflicts.push({key:s.key,code:c,old:K.s[c].n,name:s.name});s.skip=true}
  });
  /* ៤. ថ្នាក់ប្ដូរឈ្មោះ ឬសិស្សប្ដូរថ្នាក់៖ ត្រូវគ្នាទាំង ID និងឈ្មោះ ហើយថ្នាក់ចាស់លែងមានសិស្សនេះ */
  pass(function(s){
    if(s.key.indexOf("i:")!==0)return;
    var c=find(function(e){return e.c!==cls&&e.k===s.key&&nameKey(e.n)===nameKey(s.name)&&!(rosters[e.c]&&rosters[e.c][s.key])});
    if(c)take(s,c);
  });
  /* ៥. សិស្សថ្មី */
  if(o.make)pass(function(s){
    var c=o.make(K.s);
    K.s[c]={c:cls,k:s.key,n:s.name};all.push(c);used[c]=1;out.codes[s.key]=c;out.created.push(c);out.changed=true;
  });
  o.roster.forEach(function(s){delete s.skip});
  return out;
}
/* ស្នាមម្រាមដៃនៃពិន្ទុ · មិនរាប់ឈ្មោះមេរៀន (អាស្រ័យលើឯកសារដែលផ្ទុកតាមក្រោយ) */
function hash(r){
  function list(a,f){return(a||[]).map(function(x){return JSON.stringify(f(x))}).sort()}
  var paper=[];(r.paper||[]).forEach(function(p){(p.items||[]).forEach(function(w){paper.push(w)})});
  var s=JSON.stringify([r.name,r.cls,r.band,r.pct,r.score,
    list(r.tests,function(t){return[t.kind,t.right,t.total]}),
    list(r.lessons,function(x){return[x.right,x.total,x.rate,x.avg]}),
    list(r.weak,function(w){return[w.right,w.total,w.state,w.go]}),
    list(paper,function(w){return[w.rn,w.score,w.state,w.go]})]);
  var h=2166136261;
  for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
  return(h>>>0).toString(36);
}
function pubKey(cls,mo){return cls+"|"+mo}
/* ស្ថានភាពបង្ហោះ · items = [{key,rec}] ឬ null (ទិន្នន័យមិនទាន់មកដល់) · codes = ពី assign
   → {state:"none"|"partial"|"ok"|"changed", at, n, diff} */
function status(K,cls,mo,items,codes){
  var p=K.p[pubKey(cls,mo)];
  if(!p)return{state:"none",at:"",n:0,diff:0};
  var hs=Object.keys(p.h||{}),out={state:"ok",at:p.at||"",n:hs.length,diff:0};
  if(!p.at||hs.some(function(c){return!p.h[c]})){out.state="partial";return out}
  if(items){
    items.forEach(function(x){var c=codes[x.key];if(!c||p.h[c]!==hash(x.rec))out.diff++});
    if(out.diff)out.state="changed";
  }
  return out;
}
/* ក្រដាសកូដ A4 · ១០ សន្លឹកតូចក្នុងមួយទំព័រ · o = {school,cls,url,list:[{name,code,qr}]} */
function slipsHtml(o){
  var src=typeof root.safeSrc==="function"?root.safeSrc:function(u){return/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(u)?u:""};
  function slip(x){
    var q=src(x.qr||"");
    return"<td><div class=sl-h>"+esc(o.school)+" · ថ្នាក់ "+esc(o.cls)+"</div><div class=sl-n>"+esc(x.name)+"</div>"+
      "<table class=sl-b><tr><td class=sl-q>"+(q?"<img src='"+q+"' alt=''>":"")+"</td><td class=sl-t>"+
      "<div>កូដផ្ទាល់ខ្លួន៖</div><div class=sl-c>"+esc(STL().fmtCode(x.code))+"</div>"+
      "<div class=sl-s>ស្កេន QR ឬបើក<br>"+esc(String(o.url).replace(/^https?:\/\//,""))+"<br>«លទ្ធផល &amp; បំប៉ន» រួចវាយកូដ</div></td></tr></table>"+
      "<div class=sl-w>កូដនេះដូចលេខសម្ងាត់ · កុំឱ្យអ្នកផ្សេង</div></td>";
  }
  var h="";
  for(var i=0;i<o.list.length;i+=PER_PAGE){
    var page=o.list.slice(i,i+PER_PAGE),rows="";
    for(var j=0;j<page.length;j+=2)rows+="<tr>"+slip(page[j])+(page[j+1]?slip(page[j+1]):"<td class=sl-no></td>")+"</tr>";
    h+="<div class='pg anr anr-slips'><table class=sl>"+rows+"</table></div>";
  }
  return h;
}
function errText(e){
  var c=e&&(e.code||e.message)||"";
  if(c==="permission-denied")return"គ្មានសិទ្ធិ · សូម Admin Publish firestore.rules កំណែថ្មី (មាន stkey និង stres)";
  if(c==="roster")return"បញ្ជីសិស្សបានប្ដូរពេលកំពុងរក្សាទុក · សូមចុចម្ដងទៀត";
  if(c==="resource-exhausted")return"អស់កូតា Firestore សម្រាប់ថ្ងៃនេះ · សូមសាកម្ដងទៀតថ្ងៃស្អែក";
  return"មិនអាចភ្ជាប់ Cloud បានទេ · សូមពិនិត្យអ៊ីនធឺណិត រួចសាកម្ដងទៀត";
}

/* ===================== Cloud ===================== */
function F(){return root.FB}
function ref(col,id){return F().doc(root.db,col,id)}
function load(tid){
  return F().getDoc(ref("stkey",tid)).then(function(d){return parse(d.exists()?d.data().j:"")});
}
/* កែ stkey ក្នុង transaction · fn(K) → false = មិនបាច់សរសេរ · → K ថ្មី */
function mutate(tid,fn){
  var K;
  return F().runTransaction(root.db,function(tx){
    var r=ref("stkey",tid);
    return tx.get(r).then(function(d){
      var old=d.exists()?d.data():null;K=parse(old&&old.j);
      if(fn(K)===false)return;
      var body={o:tid,j:JSON.stringify(K),r:old?(old.r||0)+1:1,u:now()};
      if(old)tx.update(r,body);else tx.set(r,body);
    });
  }).then(function(){return K});
}
/* ធ្វើជាបន្តបន្ទាប់ ម្ដង PARALLEL · បរាជ័យមួយ → ឈប់ ហើយបោះកំហុស */
function pool(list,f){
  var i=0,failed=null;
  function next(){
    if(failed||i>=list.length)return Promise.resolve();
    var x=list[i++];
    return f(x).then(next,function(e){failed=failed||e});
  }
  var w=[];for(var n=0;n<PARALLEL;n++)w.push(next());
  return Promise.all(w).then(function(){if(failed)throw failed});
}
function makeHead(tid,code,e){
  return F().runTransaction(root.db,function(tx){
    var r=ref("stres",code);
    return tx.get(r).then(function(d){
      var name=String(e.n).slice(0,80),cls=String(e.c).slice(0,40);
      if(!d.exists())tx.set(r,{o:tid,name:name,cls:cls,months:{},u:now()});
      else if(d.data().name!==name||d.data().cls!==cls)tx.update(r,{name:name,cls:cls,u:now()});
    });
  });
}
/* លុបឯកសាររបស់កូដចាស់ (ក្រោយចេញកូដថ្មី) · បរាជ័យ → នៅក្នុង x សាកលើកក្រោយ */
function dropCode(code){
  return F().runTransaction(root.db,function(tx){
    var h=ref("stres",code);
    return tx.get(h).then(function(d){
      if(!d.exists())return;
      var mos=Object.keys(d.data().months||{});
      return Promise.all(mos.map(function(mo){var r=ref("stres",code+"_"+mo);return tx.get(r).then(function(m){return m.exists()?r:null})})).then(function(refs){
        refs.forEach(function(r){if(r)tx.delete(r)});tx.delete(h);
      });
    });
  });
}
function purge(tid,K){
  if(!K.x.length)return Promise.resolve(K);
  var done=[];
  return pool(K.x.slice(),function(c){return dropCode(c).then(function(){done.push(c)})}).then(function(){return null},function(e){return e}).then(function(err){
    return mutate(tid,function(k){k.x=k.x.filter(function(c){return done.indexOf(c)<0})}).then(function(k){if(err)throw err;return k});
  });
}
/* ធានាថាសិស្សគ្រប់រូបក្នុងថ្នាក់មានកូដ និងឯកសារ stres/{កូដ} · a = {tid,cls,roster,rosters,answers}
   → {K, codes} */
function ensure(a){
  var res;
  return mutate(a.tid,function(K){
    res=assign(K,{cls:a.cls,roster:a.roster,rosters:a.rosters,answers:a.answers,make:newCode});
    if(res.conflicts.length)throw{code:"roster"};
    return res.changed;
  }).then(function(K){return purge(a.tid,K)}).then(function(K){
    var todo=a.roster.map(function(s){return res.codes[s.key]}).filter(function(c){var e=K.s[c];return e&&(!e.h||e.h!==e.n+"|"+e.c)});
    if(!todo.length)return{K:K,codes:res.codes};
    var made={};
    return pool(todo,function(c){var e=K.s[c];return makeHead(a.tid,c,e).then(function(){made[c]=e.n+"|"+e.c})}).then(function(){return null},function(e){return e}).then(function(err){
      return mutate(a.tid,function(k){Object.keys(made).forEach(function(c){if(k.s[c])k.s[c].h=made[c]})}).then(function(k){if(err)throw err;return{K:k,codes:res.codes}});
    });
  });
}
function writeMonth(tid,code,mo,rec,at){
  return F().runTransaction(root.db,function(tx){
    var h=ref("stres",code),m=ref("stres",code+"_"+mo);
    return Promise.all([tx.get(h),tx.get(m)]).then(function(d){
      var months=Object.assign({},d[0].exists()?d[0].data().months:{});months[mo]=at;
      var head={o:tid,name:rec.name,cls:rec.cls,months:months,u:at},body={o:tid,mo:mo,j:JSON.stringify(rec),u:at};
      if(d[0].exists())tx.update(h,head);else tx.set(h,head);
      if(d[1].exists())tx.update(m,body);else tx.set(m,body);
    });
  });
}
/* a = {tid,cls,mo,roster,rosters,answers,items:[{key,rec}]} · step(បានប៉ុន្មាន,សរុប) → ចំនួនដែលបានបង្ហោះ */
function publish(a,step){
  var key=pubKey(a.cls,a.mo),codes,at=now(),n=0;
  return ensure(a).then(function(x){
    codes=x.codes;
    if(a.items.some(function(i){return!codes[i.key]}))throw{code:"roster"};
    /* កត់ជាមុនថា «កំពុងសរសេរ» → ដាច់ពាក់កណ្ដាលនៅតែដកចេញបាន ហើយផ្ទាំងប្រាប់ឱ្យបង្ហោះម្ដងទៀត */
    return mutate(a.tid,function(K){
      var p=K.p[key]||(K.p[key]={at:"",h:{}});
      a.items.forEach(function(i){p.h[codes[i.key]]=""});
    });
  }).then(function(){
    return pool(a.items,function(i){return writeMonth(a.tid,codes[i.key],a.mo,i.rec,at).then(function(){if(step)step(++n,a.items.length)})});
  }).then(function(){
    return mutate(a.tid,function(K){
      var p=K.p[key]||(K.p[key]={at:"",h:{}});
      a.items.forEach(function(i){p.h[codes[i.key]]=hash(i.rec)});
      /* សិស្សដែលបានដកចេញពីបញ្ជី តែការសរសេរលើកមុនមិនចប់ → កុំឱ្យជាប់ «មិនទាន់ចប់» ជារៀងរហូត */
      Object.keys(p.h).forEach(function(c){if(!p.h[c])p.h[c]="-"});
      p.at=at;
    });
  }).then(function(){return a.items.length});
}
function removeMonth(code,mo){
  return F().runTransaction(root.db,function(tx){
    var h=ref("stres",code),m=ref("stres",code+"_"+mo);
    return Promise.all([tx.get(h),tx.get(m)]).then(function(d){
      if(d[1].exists())tx.delete(m);
      if(d[0].exists()&&d[0].data().months&&d[0].data().months[mo]){
        var months=Object.assign({},d[0].data().months);delete months[mo];
        tx.update(h,{months:months,u:now()});
      }
    });
  });
}
/* ដកលទ្ធផលខែមួយរបស់ថ្នាក់មួយ → ចំនួនសិស្ស */
function unpublish(tid,cls,mo){
  var key=pubKey(cls,mo),codes=[];
  return load(tid).then(function(K){
    codes=Object.keys((K.p[key]||{}).h||{}).filter(function(c){return K.s[c]});
    return pool(codes,function(c){return removeMonth(c,mo)});
  }).then(function(){return mutate(tid,function(K){delete K.p[key]})}).then(function(){return codes.length});
}
/* ចេញកូដថ្មី៖ ចម្លងលទ្ធផលដែលបានបង្ហោះទៅកូដថ្មី រួចលុបឯកសារកូដចាស់ → {code, copied} (copied=false → ត្រូវបង្ហោះម្ដងទៀត) */
function reissue(tid,old){
  var nc,e;
  return mutate(tid,function(K){
    e=K.s[old];if(!e)throw{code:"roster"};
    nc=newCode(K.s);
    K.s[nc]={c:e.c,k:e.k,n:e.n};delete K.s[old];
    Object.keys(K.p).forEach(function(k){var h=K.p[k].h;if(h&&old in h){h[nc]=h[old];delete h[old]}});
    K.x.push(old);
  }).then(function(){
    return F().getDoc(ref("stres",old)).then(function(d){
      var months=d.exists()?d.data().months||{}:{};
      return makeHead(tid,nc,e).then(function(){
        /* ម្ដងមួយខែ ព្រោះទាំងអស់កែឯកសារ head តែមួយ */
        return Object.keys(months).sort().reduce(function(p,mo){return p.then(function(){
          return F().getDoc(ref("stres",old+"_"+mo)).then(function(m){
            if(!m.exists())return;
            return writeMonth(tid,nc,mo,JSON.parse(m.data().j),now());
          });
        })},Promise.resolve());
      });
    }).then(function(){return true},function(err){console.warn("stres copy:",err);return false});
  }).then(function(copied){
    return mutate(tid,function(K){
      if(!K.s[nc])return false;
      if(copied)K.s[nc].h=K.s[nc].n+"|"+K.s[nc].c;
      else Object.keys(K.p).forEach(function(k){if(K.p[k].h&&nc in K.p[k].h)K.p[k].h[nc]=""});
    }).then(function(K){return purge(tid,K)}).then(function(){return{code:nc,copied:copied,oldGone:true}},
      function(err){console.warn("stres purge:",err);return{code:nc,copied:copied,oldGone:false}});
  });
}

root.STC={parse:parse,newCode:newCode,assign:assign,hash:hash,status:status,pubKey:pubKey,slipsHtml:slipsHtml,errText:errText,
  load:load,ensure:ensure,publish:publish,unpublish:unpublish,reissue:reissue,copy:copy,kn:kn};
})(typeof window!=="undefined"?window:this);
