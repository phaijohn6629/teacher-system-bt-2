/* ========================================================================
   💾 កិច្ចតែងការ (p21)៖ រក្សាទុក · បើក · ប្រវត្តិ · ចម្លង · លុប — Firestore lpsaved/{ID គ្រូ}_{…}
   - ឯកសារ = {o,n,g,l,k,du,cl,d,j,r,u,cr} · j = JSON {v:1,ctx,ctl,P} · P = ខ្លឹមសារពេញដូចលើអេក្រង់ (រួមការកែ និងលំហាត់ស្វ័យប្រវត្តិ)
   - ឯកជន៖ ម្ចាស់អាន/កែ · Admin អាន (Backup) និងលុប (firestore.rules)
   - សរសេរក្នុង transaction ពិនិត្យលេខកំណែ r · ឯកសារមានស្រាប់ → tx.update
   - ការកែចាស់ក្នុងឧបករណ៍ (localStorage «lpEdit») នាំចូលតាមការបញ្ជាក់របស់គ្រូ · មិនលុបទិន្នន័យចាស់
   ======================================================================== */
(function(root){
"use strict";
/*@CORE*/
var COL="lpsaved",MAXC=480000,MAXB=900000,MIGK="lpEditMig",MIG_TAG=" (នាំចូលពីឧបករណ៍)",COPY_TAG=" (ចម្លង)";
function h(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function kh(n){return String(n).replace(/\d/g,function(d){return"០១២៣៤៥៦៧៨៩"[d]})}
function str(v,n){return typeof v==="string"?v.slice(0,n):""}
function utf8(s){var n=0,i,c;for(i=0;i<s.length;i++){c=s.charCodeAt(i);if(c<128)n++;else if(c<2048)n+=2;else if(c>=0xd800&&c<0xdc00){n+=4;i++}else n+=3}return n}
function tooBig(j){return j.length>MAXC||utf8(j)>MAXB}
function hash(s){var a=2166136261,b=5381,i,c;for(i=0;i<s.length;i++){c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b,33)^c}return(a>>>0).toString(36)+(b>>>0).toString(36)}
function newId(uid,now,rnd){return uid+"_"+now.toString(36)+rnd.toString(36).slice(2,7)}
/* id នាំចូល = តាមខ្លឹមសារ → នាំចូលម្ដងទៀត (ឬពីឧបករណ៍ទី២ ដែលមានអត្ថបទដូចគ្នា) មិនបង្កើតស្ទួន */
function migId(uid,key,edit){return uid+"_m"+hash(key+"|"+JSON.stringify(edit))}
function parseKey(k){var m=/^(\d{1,2})_(\d{1,4})#(.*)$/.exec(k);if(!m||+m[1]<7||+m[1]>12)return null;return{g:m[1],l:m[2],keys:m[3].split("+").filter(Boolean)}}
/* ការកែចាស់ដែលមិនទាន់នាំចូល (ឬបានកែបន្ថែមក្រោយនាំចូល) */
function pendingMig(edits,done){return Object.keys(edits||{}).sort().filter(function(k){return parseKey(k)&&(done||{})[k]!==hash(JSON.stringify(edits[k]))})}
function skeleton(names){return{title:"",obj:{knowledge:[],skills:[],attitude:[]},mat:{st:[],tc:[]},steps:[3,5,23,9,5].map(function(t,i){return{n:names[i],t:t,tc:[],ct:[],st:[]}})}}
/* ខ្លឹមសារមូលដ្ឋានស្វ័យប្រវត្តិបង្កើតលំហាត់ចៃដន្យ → រូបគូរអាចមិនត្រូវនឹងអត្ថបទដែលបានកែ → ដកចេញ */
function noFigs(P){return Object.assign({},P,{steps:P.steps.map(function(S){var o=Object.assign({},S);delete o.fg;delete o.pfg;return o})})}
function cleanSel(a){return(Array.isArray(a)?a:[]).slice(0,12).map(function(x){x=x||{};return{n:str(x.n,40),lab:str(x.lab,60),t:str(x.t,600),up:(Array.isArray(x.up)?x.up:[]).map(function(u){return str(u,600)}),fb:str(x.fb,40)}}).filter(function(x){return x.n})}
function strs(a){return(Array.isArray(a)?a:[]).map(function(x){return String(x==null?"":x)})}
/* ម៉ោងសិក្សា · វត្តមាន · ការវាយតម្លៃ · ការឆ្លុះបញ្ចាំង (ឯកសារចាស់គ្មាន → ទទេ) */
function cleanX(x){x=x||{};var n=Array.isArray(x.n)?x.n:[],r=Array.isArray(x.rf)?x.rf:[];
  return{pd:str(x.pd,30),n:[0,1,2,3].map(function(i){return/^\d{1,3}$/.test(n[i]||"")?String(n[i]):""}),ev:str(x.ev,1500),rf:[0,1,2].map(function(i){return str(r[i],1500)})}}
/* ផ្ទៀងផ្ទាត់ j មុនបង្ហាញ · ទិន្នន័យខូច → null */
function parseSnap(j){
  var o;try{o=JSON.parse(j)}catch(e){return null}
  if(!o||o.v!==1||!o.ctx||!o.P||!Array.isArray(o.P.steps))return null;
  var g=String(o.ctx.g),l=String(o.ctx.l);if(!/^(7|8|9|10|11|12)$/.test(g)||!/^\d{0,4}$/.test(l))return null;
  var c=o.ctl||{};
  o.P.title=String(o.P.title||"");
  o.P.steps=o.P.steps.map(function(S){if(!S)return S;S.tc=strs(S.tc);S.ct=strs(S.ct);S.st=strs(S.st);if(S.n!=null)S.n=String(S.n);if(S.t!=null)S.t=+S.t||0;return S});
  return{v:1,ctx:{g:g,l:l,sel:cleanSel(o.ctx.sel),miss:strs(o.ctx.miss),nows:strs(o.ctx.nows)},
    ctl:{m:str(c.m,40),t:str(c.t,40),du:+c.du===90?90:45,d:/^\d{4}-\d{2}-\d{2}$/.test(c.d||"")?c.d:"",w:/^([1-9]|1\d|20)$/.test(c.w||"")?c.w:"",th:str(c.th,40),cl:str(c.cl,30),x:cleanX(c.x)},P:o.P};
}
function fields(name,s){return{n:str(name,200),g:s.ctx.g,l:s.ctx.l,k:s.ctx.sel.map(function(x){return x.n}).join("+").slice(0,200),du:s.ctl.du,cl:s.ctl.cl,d:s.ctl.d,j:JSON.stringify(s)}}
function newDoc(uid,f,now){return Object.assign({o:uid},f,{r:1,u:now,cr:now})}
function dmy(d){return/^\d{4}-\d{2}-\d{2}$/.test(d||"")?kh(d.split("-").reverse().join("/")):""}
function rowMeta(x){return["ថ្នាក់ទី"+kh(x.g),x.cl,x.l!==""?"មេរៀន "+kh(x.l):"",x.k?"ចំណុច "+kh(x.k.split("+").join(", ")):"ទាំងមេរៀន",kh(x.du)+" នាទី",x.d?"បង្រៀន "+dmy(x.d):""].filter(Boolean).join(" · ")}
function matchRow(x,q){q=String(q||"").trim().toLowerCase();return!q||(x.n+" "+rowMeta(x)+" "+x.k+" "+x.d+" ថ្នាក់ទី"+x.g).toLowerCase().indexOf(q)>=0}
function sortRows(a){return a.sort(function(p,q){return String(q.u).localeCompare(String(p.u))})}
function listHtml(rows,q,openId){
  var a=rows.filter(function(x){return matchRow(x,q)});
  if(!a.length)return"<p class=note>"+(rows.length?"រកមិនឃើញទេ":"មិនទាន់មានកិច្ចតែងការដែលបានរក្សាទុកទេ")+"</p>";
  return a.map(function(x){var id=h(x.id),u=String(x.u||"");
    return"<div class='lp-hr"+(x.id===openId?" on":"")+"'><div class=lp-hi><b>"+h(x.n)+"</b><span>"+h(rowMeta(x))+"</span><small>កែចុងក្រោយ "+h(dmy(u.slice(0,10)))+(x.id===openId?" · កំពុងបើក":"")+"</small></div>"+
      "<div class=lp-hb><button type=button class=primary data-h=open data-id='"+id+"'>📂 បើក</button><button type=button data-h=dup data-id='"+id+"'>📄 ចម្លង</button><button type=button class=danger data-h=del data-id='"+id+"' aria-label='លុប "+h(x.n)+"'>🗑️</button></div></div>"}).join("");
}
/*@END*/

/* ======================== Browser ======================== */
var S={cur:null,busy:false,lost:false,rows:[],st:"idle",err:"",q:"",mig:""};   /* cur = {id,r,n,sig} · lost = មានអត្ថបទកែដែលមិនទាន់ចូល Cloud */
function F(){return root.FB}
function ok(){return!!(F()&&root.db&&who&&who.id)}
function now(){return new Date().toISOString()}
function say(m){if(typeof notify==="function")notify(m)}
function errText(e){
  var c=e&&e.code||"";
  if(/permission-denied/.test(c))return"Cloud បដិសេធ (permission-denied)៖ Admin ត្រូវ Publish «firestore.rules» ថ្មីក្នុង Firebase Console";
  if(/unavailable|offline|network/.test(c))return"មិនអាចភ្ជាប់ Cloud បានទេ · សូមពិនិត្យអ៊ីនធឺណិត";
  return"កំហុស Cloud៖ "+(c||e&&e.message||e);
}
function ref(id){return F().doc(root.db,COL,id)}
function cls(){var e=$("lpK");return e?e.value.trim().slice(0,30):""}
/* ស្ថានភាពលើអេក្រង់ → snapshot */
function build(){
  var X=lpDone;
  return{v:1,ctx:{g:String(X.g),l:String(X.l),sel:cleanSel(X.sel),miss:strs(X.miss),nows:strs(X.nows)},
    ctl:{m:lpPick("lpM"),t:lpPick("lpT"),du:lpDu(),d:$("lpD").value,w:$("lpW").value,th:$("lpTh").value,cl:cls(),x:lpXG()},P:lpLast};
}
function ready(){return!!lpDone&&!lpBlock()}
function dirty(){if(!S.cur)return false;if(S.lost)return true;return!lpDone||JSON.stringify(build())!==S.cur.sig}
function paint(){
  var e=$("lpDocSt"),b=$("lpSv");if(!e)return;
  if(b){b.disabled=S.busy;b.textContent=S.busy?"⏳ កំពុងរក្សាទុក…":S.cur?"💾 រក្សាទុកការកែ":"💾 រក្សាទុក"}
  e.textContent=S.cur?"📄 «"+S.cur.n+"» · "+(dirty()?"● មានការកែមិនទាន់រក្សាទុក":"✓ បានរក្សាទុកក្នុង Cloud"):ready()?"○ មិនទាន់រក្សាទុកក្នុង Cloud":"";
}
function fillClasses(){
  var d=$("lpKs");if(!d)return;var g=+$("lpG").value;
  var v=((typeof rs!=="undefined"&&rs&&rs.c&&who&&rs.c[who.id])||[]).filter(function(c){return c&&parseInt(c.n,10)===g}).map(function(c){return"<option value='"+h(c.n)+"'>"}).join("");
  if(d.dataset.v!==v){d.dataset.v=v;d.innerHTML=v}
}
function xsig(){return JSON.stringify(lpXG())}
function keep(){return!(S.lost||S.cur&&S.cur.x!==xsig())||confirm("មានអត្ថបទកែដែលមិនទាន់ចូល Cloud · បោះបង់ហើយបន្ត?")}
/* «✨ បង្កើត» = កិច្ចតែងការថ្មី (ការរក្សាទុកលើកក្រោយ មិនសរសេរជាន់ឯកសារដែលធ្លាប់បើក) */
function reset(){S.cur=null;S.lost=false;paint()}
/* សរសេរ ៖ cur → update (ពិនិត្យ r) · គ្មាន cur → ឯកសារថ្មី */
function put(id,f,base){
  return F().runTransaction(root.db,function(tx){
    var rf=ref(id);
    return tx.get(rf).then(function(sn){
      if(base===null){if(sn.exists())return{exists:true};tx.set(rf,newDoc(who.id,f,now()));return{r:1}}
      if(!sn.exists()||(sn.data().r|0)!==base)throw{lpConflict:true};
      tx.update(rf,Object.assign({},f,{r:base+1,u:now()}));return{r:base+1};
    });
  });
}
function save(){
  if(S.busy)return Promise.resolve(false);
  if(!ready()){lpState();alert(lpBlock()||"សូមចុច «✨ បង្កើតកិច្ចតែងការ» ជាមុនសិន");return Promise.resolve(false)}
  if(!ok()){alert("មិនទាន់ភ្ជាប់ Cloud");return Promise.resolve(false)}
  var s=build(),cur=S.cur,name=cur?cur.n:s.P.title;
  if(!cur){name=prompt("ឈ្មោះកិច្ចតែងការ (សម្រាប់រកក្នុងប្រវត្តិ)៖",s.P.title+(s.ctl.cl?" · "+s.ctl.cl:""));if(name===null)return Promise.resolve(false);name=name.trim()||s.P.title}
  var f=fields(name,s);
  if(tooBig(f.j)){alert("កិច្ចតែងការនេះធំពេក មិនអាចរក្សាទុកក្នុងឯកសារតែមួយបានទេ · សូមកាត់អត្ថបទ ឬបំបែកចំណុចរង");return Promise.resolve(false)}
  var id=cur?cur.id:newId(who.id,Date.now(),Math.random()),sig=f.j;
  S.busy=true;paint();
  return put(id,f,cur?cur.r:null).then(function(res){
    S.busy=false;if(res.exists)throw{lpConflict:true};
    S.cur={id:id,r:res.r,n:f.n,sig:sig,x:JSON.stringify(s.ctl.x)};S.lost=false;paint();say("✅ បានរក្សាទុក «"+f.n+"»");return true;
  }).catch(function(e){
    S.busy=false;paint();
    if(e&&e.lpConflict){
      if(cur&&confirm("កិច្ចតែងការនេះត្រូវបានកែ ឬលុបពីឧបករណ៍ផ្សេង។\n\nOK = រក្សាទុកអ្វីដែលនៅលើអេក្រង់ជាច្បាប់ថ្មី\nCancel = កុំរក្សាទុក")){S.cur=null;return save()}
      return false;
    }
    console.error("lpsaved save:",e);alert("មិនបានរក្សាទុកទេ (អត្ថបទនៅលើអេក្រង់ដដែល)\n\n"+errText(e));return false;
  });
}
/* ✏️ កែសម្រួលពេលកំពុងបើកឯកសារ ៖ កែលើខ្លឹមសារនៃឯកសារនោះ (មិនបង្កើតឡើងវិញពីដើម) ហើយរក្សាទុកភ្លាម */
function applyEdit(o){lpRender(lpOverlay(lpLast,o));lpMeta();lpState();S.lost=true;paint();return save()}
function show(snap){
  var X=snap.ctx,c=snap.ctl;
  $("lpG").value=X.g;
  return lpLoadDB(X.g).then(function(){
    $("lpC").dataset.g="";lpLessons();$("lpL").value=X.l;lpSubs();
    var keys=X.sel.map(function(x){return x.n}),all=lpTreeSet(keys);
    [["lpM",c.m],["lpT",c.t],["lpDu",String(c.du)],["lpD",c.d],["lpW",c.w]].forEach(function(p){$(p[0]).value=p[1]});
    if($("lpK"))$("lpK").value=c.cl;
    lpXS(c.x);lpPeople();if([].some.call($("lpTh").options,function(op){return op.value===c.th}))$("lpTh").value=c.th;
    lpEKey=lpEKeyFor(X.g,X.l,keys);lpDone={g:X.g,l:X.l,sel:X.sel,miss:X.miss,nows:X.nows};
    lpDur();lpRender(snap.P);lpHeader();lpFooter();lpMeta();lpState("");lpBadges();fillClasses();
    return all;
  });
}
function open(id){
  var x=S.rows.filter(function(r){return r.id===id})[0];if(!x||!keep())return;
  var snap=parseSnap(x.j);if(!snap){alert("ឯកសារនេះខូចទ្រង់ទ្រាយ មិនអាចបើកបានទេ");return}
  close();S.cur=null;S.lost=false;
  show(snap).then(function(all){
    S.cur={id:x.id,r:x.r,n:x.n,sig:JSON.stringify(build()),x:xsig()};paint();
    $("lpSt").textContent=all?"📂 បានបើក «"+x.n+"»":"⚠️ បានបើក «"+x.n+"» ប៉ុន្តែចំណុចរងខ្លះមិនមានក្នុងកម្មវិធីសិក្សាបច្ចុប្បន្ន";
    $("lpA4").scrollIntoView({block:"start"});
  }).catch(function(e){console.error("lpsaved open:",e);alert("មិនអាចបើកបានទេ\n\n"+(e&&e.message||e))});
}
function load(){
  if(!ok()){S.st="error";S.err="មិនទាន់ភ្ជាប់ Cloud";drawList();return Promise.resolve()}
  S.st="loading";drawList();
  return F().getDocs(F().query(F().collection(root.db,COL),F().where("o","==",who.id))).then(function(sn){
    var a=[];sn.forEach(function(d){var v=d.data();a.push({id:d.id,n:String(v.n||""),g:String(v.g||""),l:String(v.l||""),k:String(v.k||""),du:v.du|0,cl:String(v.cl||""),d:String(v.d||""),u:String(v.u||""),r:v.r|0,j:v.j})});
    S.rows=sortRows(a);S.st="ready";drawList();
  },function(e){console.error("lpsaved list:",e);S.st="error";S.err=errText(e);drawList()});
}
function duplicate(id){
  var x=S.rows.filter(function(r){return r.id===id})[0];if(!x||S.busy||!ok())return;
  var snap=parseSnap(x.j);if(!snap){alert("ឯកសារនេះខូចទ្រង់ទ្រាយ");return}
  var f=fields(x.n.slice(0,200-COPY_TAG.length)+COPY_TAG,snap);S.busy=true;
  put(newId(who.id,Date.now(),Math.random()),f,null).then(function(){S.busy=false;say("📄 បានចម្លង");load()},
    function(e){S.busy=false;alert("មិនអាចចម្លងបានទេ\n\n"+errText(e))});
}
function remove(id){
  var x=S.rows.filter(function(r){return r.id===id})[0];if(!x||S.busy||!ok())return;
  if(!confirm("លុប «"+x.n+"» ជាអចិន្ត្រៃយ៍?"))return;
  S.busy=true;
  F().deleteDoc(ref(id)).then(function(){
    S.busy=false;S.rows=S.rows.filter(function(r){return r.id!==id});
    if(S.cur&&S.cur.id===id)reset();
    drawList();say("🗑️ បានលុប");
  },function(e){S.busy=false;alert("មិនអាចលុបបានទេ\n\n"+errText(e))});
}
/* ---------- 📥 នាំចូលការកែចាស់ (localStorage «lpEdit») ---------- */
function migDone(){try{var o=JSON.parse(localStorage.getItem(MIGK)||"{}");return o&&typeof o==="object"?o:{}}catch(e){return{}}}
function migMark(k,e){var o=migDone();o[k]=hash(JSON.stringify(e));lsSet(MIGK,JSON.stringify(o))}
function pending(){return pendingMig(lpELoad(),migDone())}
function migOne(key){
  var K=parseKey(key),E=lpELoad()[key];
  return lpLoadDB(K.g).then(function(){
    if(LPF[+K.g]&&!LPP[+K.g])throw new Error("មិនអាចផ្ទុកទិន្នន័យថ្នាក់ទី"+kh(K.g));
    var T=CURTREE.get(root.CUR&&root.CUR[+K.g],K.l);
    var sel=K.keys.map(function(k){var N=T.by[k];return{n:k,lab:CURTREE.lab(k),t:N?N.t:k,up:N?lpUp(N,T.by):[],fb:""}});
    var need=sel.filter(function(x){var r=lpRes(K.g,K.l,x.n);return!r.P||r.P.auto});
    return(need.length?lpAutoBuild(K.g,K.l,need).catch(function(){}):Promise.resolve()).then(function(){
      var CB=lpCombine(K.g,K.l,sel),P=CB.P||skeleton(LPS);
      sel.forEach(function(x){x.fb=CB.fall[x.n]||""});
      if(P.auto||CB.parts.some(function(p){return p.P.auto}))P=noFigs(P);
      P=lpOverlay(P,E);
      var L=root.CUR&&root.CUR[+K.g]&&root.CUR[+K.g].LS[K.l];
      var snap={v:1,ctx:{g:K.g,l:K.l,sel:cleanSel(sel),miss:[],nows:[]},ctl:{m:lpTmId(E.mt&&E.mt[0]||""),t:lpTmId(E.mt&&E.mt[1]||""),du:45,d:"",w:"",th:"",cl:""},P:P};
      var f=fields(String(P.title||L&&L[0]||key).slice(0,200-MIG_TAG.length)+MIG_TAG,snap);
      if(tooBig(f.j))throw new Error("ធំពេក");
      return put(migId(who.id,key,E),f,null).then(function(){migMark(key,E)});
    });
  });
}
function migrate(){
  var ks=pending();if(!ks.length||S.busy||!ok())return;
  if(!confirm("នាំចូលការកែចាស់ "+kh(ks.length)+" កិច្ចតែងការ ពីឧបករណ៍នេះ ទៅក្នុងគណនី «"+who.name+"»?\n\n⚠️ បើឧបករណ៍នេះប្រើរួមគ្នា សូមប្រាកដថាជាការកែរបស់អ្នក។\nទិន្នន័យចាស់ក្នុងឧបករណ៍ មិនត្រូវបានលុបទេ។"))return;
  var good=0,bad=[];S.busy=true;S.mig="⏳ កំពុងនាំចូល…";drawList();
  ks.reduce(function(p,k){return p.then(function(){return migOne(k).then(function(){good++},function(e){console.error("lpsaved import:",k,e);bad.push(k+" ៖ "+(e&&e.code?errText(e):e&&e.message||e))})})},Promise.resolve()).then(function(){
    S.busy=false;S.mig="";say("📥 បាននាំចូល "+kh(good)+"/"+kh(ks.length));
    if(bad.length)alert("នាំចូលមិនបាន "+kh(bad.length)+" (អាចព្យាយាមម្ដងទៀត)៖\n"+bad.slice(0,6).join("\n"));
    load();
  });
}
/* ---------- ផ្ទាំងប្រវត្តិ ---------- */
function dlg(){
  var d=$("lpHd");if(d)return d;
  d=document.createElement("dialog");d.id="lpHd";d.className="wide";
  d.innerHTML="<div class=dlgb><h3 style='margin-top:0'>📚 ប្រវត្តិកិច្ចតែងការរបស់ខ្ញុំ</h3><div id=lpHm></div><input type=search id=lpHq placeholder='🔍 ស្វែងរកតាមឈ្មោះ · ថ្នាក់ · មេរៀន · កាលបរិច្ឆេទ' aria-label='ស្វែងរក' style='width:100%'><div id=lpHl class=lp-hl aria-live=polite></div></div><div class=dlgf><button type=button data-h=reload>↻ ទាញពី Cloud</button><span style='flex:1'></span><button type=button data-h=close>បិទ</button></div>";
  document.body.appendChild(d);
  d.addEventListener("click",function(e){var b=e.target.closest("[data-h]");if(!b)return;var a=b.dataset.h,id=b.dataset.id;
    if(a==="close")close();else if(a==="reload")load();else if(a==="open")open(id);else if(a==="dup")duplicate(id);else if(a==="del")remove(id);else if(a==="mig")migrate()});
  $("lpHq").oninput=function(){S.q=this.value;drawList()};
  return d;
}
function drawList(){
  var l=$("lpHl");if(!l)return;
  var n=pending().length;
  $("lpHm").innerHTML=S.mig?"<p class=note>"+h(S.mig)+"</p>":n?"<div class=lp-hm><span>មានការកែចាស់ "+kh(n)+" កិច្ចតែងការ ដែលនៅតែក្នុងឧបករណ៍នេះ</span><button type=button data-h=mig>📥 នាំចូលទៅ Cloud</button></div>":"";
  l.innerHTML=S.st==="loading"?"<p class=note>⏳ កំពុងទាញពី Cloud…</p>":S.st==="error"?"<p class=note>⚠️ "+h(S.err)+"</p>":listHtml(S.rows,S.q,S.cur&&S.cur.id);
}
function history(){var d=dlg();if(!d.open){if(d.showModal)d.showModal();else d.setAttribute("open","")}load()}
function close(){var d=$("lpHd");if(!d)return;if(d.close)d.close();else d.removeAttribute("open")}
var mounted=false;
function mount(){
  if(!$("lpSv"))return;
  fillClasses();
  if(mounted)return;mounted=true;
  $("lpSv").onclick=function(){save()};$("lpHi").onclick=history;
  $("lpK").oninput=function(){lpHeader();lpPages();paint()};
  var c=$("p21").querySelector(".lp-ctl");
  c.addEventListener("input",function(e){if(e.target.closest("#lpXd"))paint()});
  c.addEventListener("change",function(e){if(e.target.id==="lpG"){$("lpK").value="";lpHeader();fillClasses()}paint()});
  paint();
}
root.LPDOC={mount:mount,reset:reset,paint:paint,keep:keep,applyEdit:applyEdit,isOpen:function(){return!!S.cur},save:save,history:history,state:S};
})(window);
