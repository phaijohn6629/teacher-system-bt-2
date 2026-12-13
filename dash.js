/* ========================================================================
   🏠 ទំព័រដើម (Dynamic Look)៖ កាតអណ្តែត · រង្វង់/របារ SVG · ប្លង់តាមតួនាទី
   - ផៃ ចន (T001) = ទិដ្ឋភាពសាលា · ម៉េត បញ្ញារិទ្ធ (T002) = អ្នកដឹកនាំ (តែការសង្កេតដែលខ្លួនធ្វើ) · គ្រូផ្សេង = ផ្ទាំងផ្ទាល់ខ្លួន
     ប្លង់តាមលេខសម្គាល់ · ឧបករណ៍ Admin (Backup) តាមតួនាទី Admin
   - ប្រើទិន្នន័យក្នុង memory ស្រាប់ · អានបន្ថែមតែ ២–៤ ឯកសារ (cache ៣០ នាទី · ttlGet)៖
       sched/{ខ្លួន} · pgpsub/{ឆ្នាំ}_summary · (ក្រៅពី T001) pgpsub/{ឆ្នាំ}_{ខ្លួន} · pgpcon where t==ខ្លួន
   - ❗ អានតែប៉ុណ្ណោះ មិនសរសេរអ្វីទាំងអស់ · របាយការណ៍ការងារ (wr) ប៉ះតែពេល wrCan() ហើយតែរបស់ខ្លួន
   ផ្ទុកក្រោយ script.js
   ======================================================================== */
(function(root){
"use strict";
var HEAD="T001",DEPUTY="T002";
function roleOf(id){return id===HEAD?"head":id===DEPUTY?"deputy":"staff"}
function pc(a,b){return b?Math.max(0,Math.min(100,Math.round(a*100/b))):null}
function K(v){return kn(v)}
/* ១៥៥៤ → ១,៥៥៤ · dec = ចំនួនខ្ទង់ក្រោយក្បៀស */
function fmt(v,dec){var s=(+v).toFixed(dec||0).split(".");s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,",");return K(s.join("."))}

/* ---------- ទិន្នន័យពី Cloud (អានតែ) ---------- */
function json(s){if(typeof s!=="string")return s&&typeof s==="object"?s:null;try{var o=JSON.parse(s);return o&&typeof o==="object"?o:null}catch(e){return null}}
function num(v){v=Math.floor(+v);return v>0?Math.min(v,9999):0}
/* ចំនួនសរុបគ្មានឈ្មោះ · ខូច ឬទទេ → null (មិនបង្ហាញ NaN%) */
function cleanSum(d){
  var o=d&&json(d.j);if(!o||!o.plan||!o.rec||!o.con||!num(o.all))return null;
  return{all:num(o.all),plan:{ok:num(o.plan.ok),rev:num(o.plan.rev),none:num(o.plan.none)},rec:{ok:num(o.rec.ok),more:num(o.rec.more),none:num(o.rec.none)},con:{done:num(o.con.done),times:num(o.con.times)},u:String(d.u||"").slice(0,10)};
}
/* ស្ថានភាពគន្លងអាជីពរបស់ខ្លួន · d = pgpsub/{ឆ្នាំ}_{ខ្លួន} (ឬ null) · cons = pgpcon របស់ខ្លួន */
function myCareer(d,cons,y,me){
  var r=d&&json(d.j)||{},g=d&&json(d.lg)||{};
  var plan=r.s1==="ok"||r.s2==="ok"?"ok":r.s1==="rev"?"mid":"no",rec=g.s==="ok"?"ok":g.s==="more"?"mid":"no";
  var n=(cons||[]).filter(function(c){return c&&c.t===me&&String(c.y)===y}).length;
  return{plan:plan,rec:rec,con:n,done:(plan==="ok"?1:0)+(rec==="ok"?1:0)+(n?1:0)};
}

/* ---------- SVG ---------- */
function ring(p,label,small){
  var txt=p==null?"—":K(p)+"%";
  /* កាតធំ (មិនមែន small)៖ អក្សរពណ៌ gradient + ស្រមោល 3D · dh-gid ត្រូវបានប្ដូរជា id តាមពណ៌កាតក្នុង kpi() */
  var num=small?"<text x=60 y=69>"+txt+"</text>":
    "<defs><linearGradient id=dh-gid x1=0 y1=0 x2=0 y2=1><stop class=dh-s1 offset=0.2 /><stop class=dh-s2 offset=0.55 /><stop class=dh-s3 offset=0.85 /></linearGradient></defs>"+
    "<text class=dh-tsh x=60 y=70.5 aria-hidden=true>"+txt+"</text><text class=dh-tx x=60 y=69 style='fill:url(#dh-gid)'>"+txt+"</text>";
  return"<svg class='dh-ring"+(small?" dh-sm":"")+"'"+(small||p==null?"":" data-v="+p)+" viewBox='0 0 120 120' role=img aria-label='"+esc(label+" "+(p==null?"គ្មានទិន្នន័យ":K(p)+"%"))+"'><circle class=dh-track cx=60 cy=60 r=48 />"+
    (p>0?"<circle class=dh-val cx=60 cy=60 r=48 pathLength=100 stroke-dasharray='"+p+" 100' transform='rotate(-90 60 60)' />":"")+num+"</svg>";
}
var BN={good:"ល្អ",mid:"ត្រូវពង្រឹង",weak:"ខ្សោយ",none:"គ្មានពិន្ទុ"};
function donut(segs,center,sub){
  var on=segs.filter(function(s){return s.n});
  return"<div class=dh-dwrap><svg class=dh-donut viewBox='0 0 140 140' role=img aria-label='"+esc(on.map(function(s){return BN[s.k]+" "+K(s.n)}).join(" · "))+"'><circle class=dh-track cx=70 cy=70 r=54 />"+
    on.map(function(s){return"<circle class='dh-seg dh-"+s.k+"' cx=70 cy=70 r=54 pathLength=100 stroke-dasharray='"+s.pct.toFixed(2)+" "+(100-s.pct).toFixed(2)+"' stroke-dashoffset='"+(-s.off).toFixed(2)+"' transform='rotate(-90 70 70)' />"}).join("")+
    "<text class=dh-dn x=70 y=74>"+center+"</text><text class=dh-dl x=70 y=92>"+sub+"</text></svg><ul class=dh-leg>"+
    segs.filter(function(s){return s.k!=="none"||s.n}).map(function(s){return"<li><i class='dh-"+s.k+"'></i>"+BN[s.k]+" <b>"+K(s.n)+"</b></li>"}).join("")+"</ul></div>";
}
function stack(title,segs,all){
  return"<div class=dh-bar><b>"+title+"</b><div class=dh-stack>"+segs.filter(function(g){return g[1]}).map(function(g){return"<i class=dh-"+g[0]+" style='width:"+(g[1]*100/(all||1)).toFixed(2)+"%'></i>"}).join("")+"</div><div class=dh-leg>"+
    segs.map(function(g){return"<span><i class=dh-"+g[0]+"></i>"+g[2]+" <b>"+K(g[1])+"</b></span>"}).join("")+"</div></div>";
}
function chip(tone,text){return"<span class='dh-chip dh-"+tone+"'>"+text+"</span>"}
function note(t){return"<p class='note dh-note'>"+t+"</p>"}
/* go = "" → កាតមិនអាចចុច */
function link(go){return go?" data-go="+go+" role=button tabindex=0":""}
function kpi(go,tone,title,visual,sub){return"<div class='an-card dh-kpi dh-t-"+tone+"' data-k="+tone+link(go)+"><b class=dh-kt>"+title+"</b>"+visual.replace(/dh-gid/g,"dhg-"+tone)+"<small>"+sub+"</small></div>"}
/* v = លេខ (រត់ពី ០) ឬ អក្សរ «…» «—» · data-final រក្សាទទឹងថេរពេលលេខកំពុងរត់ */
function big(v,u){
  var n=typeof v==="number",t=n?fmt(v):v;
  return"<span class=dh-big><span class=dh-num"+(n?" data-v="+v:"")+" data-final='"+t+"'><span class=dh-fill>"+t+"</span></span>"+(u?" <em>"+u+"</em>":"")+"</span>";
}
function card(id,go,title,body,wide){return"<div class='an-card dh-card"+(wide?" dh-wide":"")+"' data-card="+id+link(go)+"><h3 class=an-ct>"+title+(go?"<span class=dh-go aria-hidden=true>›</span>":"")+"</h3>"+body+"</div>"}
function chipBtn(go,v,label){return"<button type=button class=dh-stat data-go="+go+"><b>"+v+"</b> "+label+"</button>"}

/* ---------- ស្ថានភាព + ការអាន ---------- */
var D={key:"",v:{}};
function nowY(){return String(parseInt(syStart(),10))}
function yearLabel(y){return K(+y)+" - "+K(+y+1)}
function visible(){return!!who&&who.role!=="monitor"}
function ready(k){return!!(typeof sy!=="undefined"&&sy.first&&sy.first[k])}
function reset(){
  var key=who.id+"|"+nowY()+"|"+(sy.gen||0);
  if(D.key!==key)D={key:key,v:{}};   /* ប្ដូរគណនី → មិនសល់ទិន្នន័យអ្នកមុន */
}
/* បញ្ជីអានទាំងអស់ដែល Dashboard ធ្វើ (មានតែប៉ុណ្ណេះ) */
function wanted(){
  var me=who.id,y=nowY(),F=root.FB,db=root.db;
  var L=[{k:"sum",id:"pgpsub/"+y+"_summary",doc:1,ref:function(){return F.doc(db,"pgpsub",y+"_summary")}}];
  if(roleOf(me)!=="head"){
    L.push({k:"row",id:"pgpsub/"+y+"_"+me,doc:1,ref:function(){return F.doc(db,"pgpsub",y+"_"+me)}});
    L.push({k:"con",id:"pgpcon?t="+me,doc:0,ref:function(){return F.query(F.collection(db,"pgpcon"),F.where("t","==",me))}});
  }
  if(!ready("sched"))L.push({k:"sch",id:"sched/"+me,doc:1,ref:function(){return F.doc(db,"sched",me)}});   /* កាលវិភាគផ្ទុករួចហើយ → មិនអាន */
  return L;
}
function load(force){
  if(!visible()||!sy.started||!root.FB||!root.db)return;
  reset();
  var key=D.key,now=Date.now();
  wanted().forEach(function(w){
    var s=D.v[w.k]||(D.v[w.k]={st:"load",at:0,val:null,busy:false});
    if(s.busy||(!force&&s.at&&now-s.at<TTL_MS))return;
    s.busy=true;s.at=now;
    var done=function(){if(D.key!==key)return false;s.busy=false;return true};
    ttlGet("dash:"+w.id,w.ref(),!!w.doc,force).then(function(r){
      if(!done())return;
      var sn=r.sn;
      if(w.doc)s.val=sn.exists()?sn.data():null;
      else{var a=[];sn.forEach(function(d){a.push(d.data())});s.val=a}
      s.st="ok";paint();
    },function(e){
      if(!done())return;
      console.warn("dash:",w.id,e&&e.code);s.at=Date.now()-TTL_MS+60000;   /* សាកម្ដងទៀតក្រោយ ១ នាទី */
      if(s.st!=="ok")s.st="err";paint();
    });
  });
}
function got(k){var s=D.v[k];return s?s.st:"load"}
function val(k){var s=D.v[k];return s?s.val:null}
var WAIT="<p class='note dh-note'>⏳ កំពុងផ្ទុក…</p>";
var FAIL="<p class='note dh-note'>⚠️ មិនអាចទាញពី Cloud បានទេ <button type=button class=dh-btn data-dh=retry>↻ សាកម្ដងទៀត</button></p>";
function state(keys){
  if(keys.some(function(k){return got(k)==="err"}))return"err";
  return keys.every(function(k){return got(k)==="ok"})?"ok":"load";
}

/* ---------- ការសង្កេតថ្នាក់ (ពី ob ក្នុង memory) ---------- */
/* kind៖ all (T001) · mine = ខ្ញុំជាអ្នកសង្កេត · me = ខ្ញុំជាគ្រូត្រូវសង្កេត · តែឆ្នាំសិក្សានេះ */
function obsRowsFor(kind){
  var s0=syStart(),out=[];
  ob.r.forEach(function(r,i){
    if(!r||r.hid||!obsVis(r))return;
    if(kind==="all"&&!obsAll())return;
    if(kind==="mine"&&!obsMine(r))return;
    if(kind==="me"&&r.t!==who.id)return;
    if(!r.t)return;
    var d=isoOf(odt(i));if(!(d>=s0))return;
    out.push({id:orid(r,i),t:obsTid(r.t),d:d,sc:r.sc||[],status:r.status});
  });
  return out;
}
function isoOf(d){return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate())}
function scored(r){return Array.prototype.some.call(r.sc,function(v){return v!==""&&v!=null&&isFinite(+v)})}
function obsStats(kind){
  var rows=obsRowsFor(kind),sc=rows.filter(scored);
  var sizes=OC.map(function(g){return g.items.length}),A=root.OBSAN?OBSAN.analyze(sc,sizes):null;
  return{n:sc.length,pending:rows.filter(function(r){return r.status==="pending_consultation"}).length,A:A,p:A&&A.avg!=null?Math.floor(A.avg*20+1e-6):null};   /* បង្គត់ចុះ ដូច p6 */
}
function obsTexts(){var a=[];OC.forEach(function(g){g.items.forEach(function(q){a.push(q)})});return a}
function obsBody(o,weak,empty){
  if(!ready("obs"))return WAIT;
  var wait=o.pending?"<p class=dh-note>"+chip("mid","⏳ រង់ចាំពិគ្រោះ "+K(o.pending))+"</p>":"";
  if(!o.n||!o.A)return note(empty)+wait;
  var h=donut(OBSAN.bandSegs(o.A),K(o.p)+"%","មធ្យមរួម")+note("ការសង្កេតមានពិន្ទុ "+K(o.n)+" ដង · រាប់ចំនួនសូចនាករតាមកម្រិត");
  if(weak){
    var T=obsTexts(),W=OBSAN.weakList(o.A,3);
    if(W.length)h+="<b class=dh-sub>ត្រូវពង្រឹងជាងគេ</b><ol class=dh-weak>"+W.map(function(x){return"<li><span>"+esc(T[x.k])+"</span><b>"+K(Math.floor(x.avg*20+1e-6))+"%</b></li>"}).join("")+"</ol>";
  }
  return h+wait;
}

/* ---------- គន្លងអាជីព ---------- */
function sumBody(){
  var st=state(["sum"]);if(st!=="ok")return{ok:false,h:st==="err"?FAIL:WAIT};
  var s=cleanSum(val("sum"));
  if(!s)return{ok:false,empty:true,h:roleOf(who.id)==="head"?
    "<p class=dh-empty>📭 មិនទាន់មានចំនួនសរុបសម្រាប់ឆ្នាំសិក្សា "+yearLabel(nowY())+"<br><b>👉 ចុចទីនេះ ដើម្បីបើក «ផែនការគន្លងអាជីព»</b><small>ចំនួនសរុបនឹងបង្កើតឡើងស្វ័យប្រវត្តិ ពេលមានកំណត់ត្រាដំបូង</small></p>":
    "<p class=dh-empty>📭 ប្រធានក្រុមមិនទាន់ធ្វើបច្ចុប្បន្នភាពចំនួនសរុបសម្រាប់ឆ្នាំនេះទេ</p>"};
  return{ok:true,s:s,h:stack("ផែនការ",[["ok",s.plan.ok,"ឯកភាពរួច"],["mid",s.plan.rev,"រង់ចាំកែ"],["no",s.plan.none,"មិនទាន់ដាក់"]],s.all)+
    stack("កំណត់ត្រា",[["ok",s.rec.ok,"ឯកភាពរួច"],["mid",s.rec.more,"ត្រូវបំពេញ"],["no",s.rec.none,"មិនទាន់ដាក់"]],s.all)+
    stack("ការប្រឹក្សា",[["ok",s.con.done,"បានប្រឹក្សា"],["no",Math.max(0,s.all-s.con.done),"មិនទាន់"]],s.all)+
    note("សរុប "+K(s.all)+" នាក់ · គ្មានឈ្មោះ"+(s.u?" · ធ្វើបច្ចុប្បន្នភាព "+K(s.u.split("-").reverse().join("/")):""))};
}
function mine(){
  var st=state(["row","con"]);
  return st==="ok"?{ok:true,c:myCareer(val("row"),val("con"),nowY(),who.id)}:{ok:false,h:st==="err"?FAIL:WAIT};
}
var PLAN={ok:"ឯកភាពរួច",mid:"រង់ចាំកែសម្រួល",no:"មិនទាន់ដាក់"},REC={ok:"ឯកភាពរួច",mid:"ត្រូវបំពេញបន្ថែម",no:"មិនទាន់ដាក់"};
function myCareerBody(){
  var m=mine();if(!m.ok)return m.h;var c=m.c;
  return"<div class=dh-chips>"+chip(c.plan,"ផែនការ៖ "+PLAN[c.plan])+chip(c.rec,"កំណត់ត្រា៖ "+REC[c.rec])+chip(c.con?"ok":"no","ប្រឹក្សា "+K(c.con)+" ដង")+"</div>"+note("ឆ្នាំសិក្សា "+yearLabel(nowY()));
}
function myCareerKpi(){
  var m=mine();
  return kpi("p23","violet","🧭 គន្លងអាជីពរបស់ខ្ញុំ",m.ok?ring(pc(m.c.done,3),"គន្លងអាជីព"):ring(null,"គន្លងអាជីព"),m.ok?"រួចរាល់ "+K(m.c.done)+" ក្នុង ៣ ផ្នែក":got("row")==="err"||got("con")==="err"?"មិនអាចទាញបាន":"កំពុងផ្ទុក…");
}

/* ---------- ថ្ងៃរបស់ខ្ញុំ (ពីកាលវិភាគប្រចាំសប្ដាហ៍) ---------- */
function mySlots(){
  if(ready("sched")&&root.SCHX)return{ok:true,s:SCHX.schOf(who.id)};
  var st=state(["sch"]);if(st!=="ok")return{ok:false,h:st==="err"?FAIL:WAIT};
  var d=val("sch"),v=d&&decO(d);
  return{ok:true,s:v&&Array.isArray(v.s)?v.s:[]};
}
/* ម៉ោងជាប់គ្នា ថ្នាក់/បន្ទប់/ប្រភេទដូចគ្នា → ជួរតែមួយ */
function todayList(slots,wd){
  var a=wd?slots.filter(function(s){return s[0]===wd-1}).sort(function(x,y){return x[1]-y[1]}):[],out=[];
  a.forEach(function(s){
    var p=out[out.length-1];
    if(p&&p.cls===s[2]&&p.room===s[3]&&p.type===s[4]&&p.to===s[1]-1)p.to=s[1];else out.push({from:s[1],to:s[1],cls:s[2],room:s[3],type:s[4]});
  });
  return out;
}
function dayCard(){
  var m=mySlots(),body;
  if(!m.ok)body=m.h;
  else if(!m.s.length||!root.SCHX)body=note("មិនទាន់មានកាលវិភាគបង្រៀនទេ។ បញ្ចូលនៅ «កាលវិភាគបង្រៀន»។");
  else{
    var S=SCHX.splitSlots(m.s),now=new Date(),hol=SCHX.holOf(now.getFullYear(),now.getMonth()+1,now.getDate()),L=todayList(m.s,now.getDay());
    var t=function(p,end){return String(SCHX.PT[p]||"").split(" - ")[end?1:0]||""};
    body="<div class=dh-day><div class=dh-hours>"+ring(pc(S.b,SCHX.NORM),"ម៉ោងមូលដ្ឋាន",true)+"<div><b>"+K(S.b)+" / "+K(SCHX.NORM)+"</b> ម៉ោងមូលដ្ឋាន"+
      (S.i+S.o?"<br>លើស <b>"+K(S.i+S.o)+"</b> ម៉ោង":"")+(S.u?"<br>ប្រចាំការ <b>"+K(S.u)+"</b> ម៉ោង":"")+"<br><small>ក្នុងមួយសប្ដាហ៍ · គិតពីកាលវិភាគ</small></div></div><div class=dh-today><b class=dh-sub>ថ្ងៃនេះ</b>"+
      (hol?note("🎉 "+esc(SCHX.holLbl(hol))):"")+
      (L.length?"<ul>"+L.map(function(x){return"<li><span>"+K(t(x.from)+" – "+t(x.to,true))+"</span><b>"+esc(x.cls||(x.type==="D"?"ប្រចាំការ":"—"))+"</b>"+(x.room?"<small>"+esc(x.room)+"</small>":"")+"</li>"}).join("")+"</ul>":note("គ្មានម៉ោងបង្រៀនថ្ងៃនេះ"))+"</div></div>";
  }
  return card("day",state(["sch"])==="err"&&!ready("sched")?"":"p13","🗓️ ថ្ងៃរបស់ខ្ញុំ",body);
}

/* ---------- លទ្ធផលសិក្សា (និទ្ទេស) ---------- */
var PN=["","ឆមាសទី១","ឆមាសទី២","ប្រចាំឆ្នាំ"];
function gradeCard(school){
  var cls=allCls(school?peers().map(function(t){return t.id}):[who.id]),per=0;
  [3,2,1].forEach(function(p){if(!per&&cls.some(function(x){var o=cnt(x.c,p);return o.A+o.B+o.C+o.D+o.E+o.F>0}))per=p});
  var sum=function(list){var o={A:0,B:0,C:0,D:0,E:0,F:0};list.forEach(function(x){var q=cnt(x.c,per);for(var g in q)o[g]+=q[g]});return o};
  var title="📊 "+(school?"លទ្ធផលសិក្សាទូទាំងក្រុម":"លទ្ធផលថ្នាក់របស់ខ្ញុំ")+(per?" — "+PN[per]:"");
  var h;
  if(!ready("rs"))h=WAIT;
  else if(!per)h=note("មិនទាន់មានទិន្នន័យពិន្ទុគ្រប់គ្រាន់ទេ។ សូមចូលទៅ «បញ្ចូលពិន្ទុសិស្ស»។");
  else{
    h=lgd();
    if(school)peers().forEach(function(t){h+=stackBar(t.name,sum(allCls([t.id])))});else cls.forEach(function(x){h+=stackBar(x.c.n,cnt(x.c,per))});
    var tot=sum(cls),n=tot.A+tot.B+tot.C+tot.D+tot.E+tot.F;
    h+=note("អត្រាជាប់ (A–E)៖ <b>"+(n?K(((n-tot.F)/n*100).toFixed(1))+"%":"—")+"</b> · សិស្សមាននិទ្ទេស "+K(n)+" នាក់");
  }
  return card("grade","p5",title,h);
}

/* ---------- ចំនួនថ្នាក់ · សិស្ស · កិច្ចតែងការ · ស្នាដៃ ---------- */
function classTotals(school){
  if(school){var G=pxGroups();return{cls:G.length,stu:G.reduce(function(s,g){return s+g.tot},0)}}
  var c=allCls([who.id]);return{cls:c.length,stu:c.reduce(function(s,x){return s+x.c.st.length},0)};
}
function planCount(id,mk){var t=tasks[id],n=0;((t&&t.w&&t.w[mk])||[]).forEach(function(r){(r||[]).forEach(function(x){n+=+x||0})});return n}
function achCount(ids){var s0=syStart();return ids.reduce(function(s,id){return s+(ah.r[id]||[]).filter(function(e){return(e.d||"")>=s0}).length},0)}
/* 🔒 ហៅតែពេល wrCan() · តែរបស់ខ្លួន */
function reportCount(){var d=new Date(),ym=d.getFullYear()+"-"+pad2(d.getMonth()+1);return(wr.r[who.id]||[]).filter(function(e){return!e.t&&(e.d||"").slice(0,7)===ym}).length}

/* ---------- ប្លង់តាមតួនាទី ---------- */
function build(){
  var role=roleOf(who.id),adm=isAdm(),mk=curMK(),ids=peers().map(function(t){return t.id});
  var kp=[],viz=[],stats=[];
  var teacherStats=function(){
    stats.push(chipBtn("p1",K(peers().length),"គ្រូសរុប"),chipBtn("p1",K(peers().filter(function(t){return t.stt==="កំពុងបម្រើការងារ"}).length),"កំពុងបំពេញការងារ"));
  };
  var plans=mk<0?null:planCount(who.id,mk);
  var plansTxt=!ready("tasks")?"…":plans==null?"—":K(plans);
  if(role==="head"){
    var T=classTotals(true),all=obsStats("all"),sb=sumBody();
    kp.push(kpi("p8","sky","🧑‍🎓 សិស្ស និងថ្នាក់",big(ready("rs")?T.stu:"…","សិស្ស"),K(T.cls)+" ថ្នាក់ទូទាំងក្រុម"));
    kp.push(kpi("p6","indigo","🔍 សង្កេតថ្នាក់",ring(all.p,"មធ្យមសង្កេតថ្នាក់"),!ready("obs")?"កំពុងផ្ទុក…":all.n?"មធ្យមពី "+K(all.n)+" ដង":"មិនទាន់មានពិន្ទុ"));
    kp.push(kpi("p23","violet","🧭 ផែនការគន្លងអាជីព",ring(sb.ok?pc(sb.s.plan.ok+sb.s.plan.rev,sb.s.all):null,"ផែនការបានដាក់"),sb.ok?"បានដាក់ "+K(sb.s.plan.ok+sb.s.plan.rev)+" / "+K(sb.s.all)+" នាក់":sb.empty?"👉 ចុចដើម្បីបង្កើត":got("sum")==="err"?"មិនអាចទាញបាន":"កំពុងផ្ទុក…"));
    var done=mk<0?0:ids.filter(function(id){return planCount(id,mk)>0}).length;
    kp.push(kpi("p2","pink","📋 កិច្ចតែងការខែនេះ",ring(mk<0||!ready("tasks")?null:pc(done,ids.length),"គ្រូបានបញ្ចូលកិច្ចតែងការ"),mk<0?"ខែនេះនៅក្រៅឆ្នាំសិក្សា":"គ្រូបានបញ្ចូល "+K(done)+" / "+K(ids.length)+" នាក់"));
    teacherStats();
    stats.push(chipBtn("p10",K(achCount(ids)),"ស្នាដៃឆ្នាំសិក្សានេះ"));
    viz.push(gradeCard(true));
    viz.push(card("career",sb.ok||sb.empty?"p23":"","🧭 គន្លងអាជីព៖ ផែនការ · កំណត់ត្រា · ប្រឹក្សា",sb.h));
    viz.push(card("obs","p6","🔍 សង្កេតថ្នាក់ឆ្នាំសិក្សានេះ",obsBody(all,true,"មិនទាន់មានការសង្កេតដែលបានដាក់ពិន្ទុក្នុងឆ្នាំសិក្សានេះ")));
    viz.push(dayCard());
  }else{
    var own=classTotals(false),ofMe=obsStats("me");
    if(role==="deputy"){
      var did=obsStats("mine");
      kp.push(kpi("p6","indigo","🔍 ការសង្កេតដែលខ្ញុំបានធ្វើ",big(ready("obs")?did.n:"…","ដង"),did.pending?"រង់ចាំពិគ្រោះ "+K(did.pending):"ឆ្នាំសិក្សានេះ"));
      kp.push(kpi("p6","sky","⭐ មធ្យមពិន្ទុដែលខ្ញុំបានដាក់",ring(did.p,"មធ្យមការសង្កេតដែលខ្ញុំធ្វើ"),did.n?"ពីការសង្កេត "+K(did.n)+" ដង":"មិនទាន់មានពិន្ទុ"));
      kp.push(myCareerKpi());
      stats.push(chipBtn("p8",K(own.cls),"ថ្នាក់របស់ខ្ញុំ"),chipBtn("p8",K(own.stu),"សិស្សរបស់ខ្ញុំ"),chipBtn("p2",plansTxt,"កិច្ចតែងការខែនេះ"));
    }else{
      kp.push(kpi("p8","sky","🧑‍🎓 សិស្សរបស់ខ្ញុំ",big(ready("rs")?own.stu:"…","សិស្ស"),K(own.cls)+" ថ្នាក់"));
      kp.push(kpi("p2","pink","📋 កិច្ចតែងការខែនេះ",big(!ready("tasks")?"…":plans==null?"—":plans),mk<0?"ខែនេះនៅក្រៅឆ្នាំសិក្សា":"របស់ខ្ញុំ"));
      kp.push(myCareerKpi());
      kp.push(kpi("p6","indigo","🔍 ការសង្កេតលើខ្ញុំ",ring(ofMe.p,"មធ្យមការសង្កេតលើខ្ញុំ"),!ready("obs")?"កំពុងផ្ទុក…":ofMe.n?"មធ្យមពី "+K(ofMe.n)+" ដង":"មិនទាន់មានពិន្ទុ"));
    }
    if(wrCan()){var rep=reportCount();kp.push(kpi("p9","teal","📝 របាយការណ៍ការងាររបស់ខ្ញុំ",big(ready("wr")?rep:"…","សកម្មភាព"),!ready("wr")?"កំពុងផ្ទុក…":rep?"ក្នុងខែនេះ":"⚠️ មិនទាន់មានក្នុងខែនេះ"))}
    if(adm){teacherStats();var sch=classTotals(true);stats.push(chipBtn("p8",K(sch.cls),"ថ្នាក់ទូទាំងក្រុម"),chipBtn("p8",K(sch.stu),"សិស្សទូទាំងក្រុម"))}
    stats.push(chipBtn("p10",K(achCount([who.id])),"ស្នាដៃរបស់ខ្ញុំ"));
    var sm=sumBody(),mineCard=card("mycareer","p23","🧭 គន្លងអាជីពរបស់ខ្ញុំ",myCareerBody()),sumCard=card("career",sm.ok||sm.empty?"p23":"","📊 គន្លងអាជីពរួមក្នុងក្រុម",sm.h);
    var ofMeCard=card("obsme","p6","👁 ការសង្កេតលើខ្ញុំ",obsBody(ofMe,false,"មិនទាន់មានការសង្កេតលើអ្នកដែលបានដាក់ពិន្ទុក្នុងឆ្នាំសិក្សានេះ"));
    if(role==="deputy")viz.push(card("obs","p6","🔍 ការសង្កេតដែលខ្ញុំបានធ្វើ",obsBody(obsStats("mine"),true,"មិនទាន់មានការសង្កេតដែលអ្នកបានដាក់ពិន្ទុក្នុងឆ្នាំសិក្សានេះ")),mineCard,ofMeCard,sumCard,dayCard(),gradeCard(false));
    else viz.push(dayCard(),mineCard,gradeCard(false),ofMeCard,sumCard);
  }
  if(role==="head"&&wrCan()){
    var r=reportCount();
    viz.push(card("report","p9","📝 របាយការណ៍ការងាររបស់ខ្ញុំ",!ready("wr")?WAIT:"<div class=dh-chips>"+(r?chip("ok","ខែនេះមាន "+K(r)+" សកម្មភាព"):chip("mid","⚠️ មិនទាន់មានរបាយការណ៍ខែនេះ"))+"</div>"));
  }
  return{role:role,kpi:kp.join(""),stats:stats.join(""),viz:viz.join(""),tools:adm?toolsHtml():""};
}
/* 💾 ឧបករណ៍ Admin៖ ចុចប៊ូតុងដើមនៅលើក្បាលទំព័រ (មុខងារដដែល) */
function toolsHtml(){
  var t=bkLast(),days=t?Math.floor((Date.now()-t)/864e5):null,late=!t||days>7;
  return"<div class='an-card dh-tools'><div><h3 class=an-ct>💾 ការបម្រុងទុកទិន្នន័យ (Admin)</h3><p class=dh-note>"+chip(late?"mid":"ok",!t?"មិនទាន់ធ្លាប់ Backup ពីឧបករណ៍នេះ":days?"Backup ចុងក្រោយ "+K(days)+" ថ្ងៃមុន":"បាន Backup ថ្ងៃនេះ")+"</p></div>"+
    "<div class=dh-acts><button type=button class=dh-btn data-dh=backup>💾 Backup</button><button type=button class=dh-btn data-dh=drive>☁️ Backup ទៅ Drive</button></div></div>";
}
/* ---------- 🔢 លេខរត់ (តែជួរកាតខាងលើ) ---------- */
/* AN[ពណ៌កាត] = {from,to,cur,t0} · refreshView គូរឡើងវិញក៏មិនរត់ពីដើមទេ បើលេខដដែល · លេខប្ដូរ → រត់ពីតម្លៃកំពុងបង្ហាញ */
var AN={},RAF=0,DUR=850;
function ease(t){return 1-Math.pow(1-t,3)}
function still(){
  if(!root.requestAnimationFrame||document.hidden)return true;
  if(document.documentElement.classList.contains("no-motion"))return true;
  return!!(root.matchMedia&&root.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function drawNum(e,v,done){
  var to=e.getAttribute("data-v"),dec=(to.split(".")[1]||"").length;
  if(e.nodeName.toLowerCase()!=="svg"){e.firstChild.textContent=fmt(done?+to:v,dec);return}
  var t=K(Math.round(done?+to:v))+"%",c=e.querySelector(".dh-val");
  Array.prototype.forEach.call(e.querySelectorAll("text"),function(x){x.textContent=t});
  if(c){c.setAttribute("stroke-dasharray",(done?+to:v).toFixed(2)+" 100");c.style.opacity=!done&&v<.5?"0":""}   /* ០ → មិនបង្ហាញចំណុចមូល */
}
function tick(){
  if(RAF){root.cancelAnimationFrame(RAF);RAF=0}
  var box=$("dKpi");if(!box||!box.querySelectorAll)return;
  var now=Date.now(),off=still(),more=false;
  Array.prototype.forEach.call(box.querySelectorAll("[data-v]"),function(e){
    var k=e.closest("[data-k]").getAttribute("data-k"),to=+e.getAttribute("data-v"),s=AN[k];
    if(!s)s=AN[k]={from:0,to:to,cur:0,t0:now};
    else if(s.to!==to){s.from=s.cur;s.to=to;s.t0=now}
    var t=off?1:Math.min(1,(now-s.t0)/DUR);
    s.cur=s.from+(to-s.from)*ease(t);
    if(t<1)more=true;
    drawNum(e,s.cur,t>=1);
  });
  if(more)RAF=root.requestAnimationFrame(tick);
}
function replay(){AN={};tick()}
/* គូរតែពេលខ្លឹមសារប្ដូរ (refreshView ហៅញឹកញាប់) */
function set(id,h){var e=$(id);if(!e||e._h===h)return;e._h=h;e.innerHTML=h}
function paint(){
  if(!visible()||$("p0").hidden)return;
  reset();
  var m=build();
  var box=$("p0");if(box.dataset)box.dataset.role=m.role;
  set("dKpi",m.kpi);set("dStats",m.stats);set("dViz",m.viz);set("dTools",m.tools);
  tick();
}
function render(){load(false);paint()}
function refresh(){if(!visible())return;AN={};load(true);paint()}
function stop(){D={key:"",v:{}};AN={};["dKpi","dStats","dViz","dTools"].forEach(function(id){set(id,"")})}

if(typeof document!=="undefined"&&document.getElementById&&$("p0"))$("p0").addEventListener("click",function(e){
  var b=e.target.closest("[data-dh]");if(!b)return;
  var a=b.dataset.dh;
  if(a==="retry")refresh();
  else if(a==="backup")$("btnBackup").click();
  else if(a==="drive")$("btnBackupD").click();
});

/* បើកទំព័រដើមម្ដងទៀត → លេខរត់ពី ០ */
if(root.MutationObserver&&$("p0"))new root.MutationObserver(function(){if(!$("p0").hidden)replay()}).observe($("p0"),{attributes:true,attributeFilter:["hidden"]});

root.DASH={render:render,refresh:refresh,stop:stop,build:build,roleOf:roleOf,cleanSum:cleanSum,myCareer:myCareer,todayList:todayList,pc:pc};
})(window);
