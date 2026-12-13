/* ========================================================================
   🎓 ថ្នាក់និទស្សន៍ (ផ្ទាំង p4)៖ កាលវិភាគ · វិលជុំ · ជៀសថ្ងៃបុណ្យ + តាមកាលវិភាគបង្រៀន · របាយការណ៍
   - exrows/rNN                : ជួរកាលវិភាគ (មានស្រាប់) · cfg/ex.skip = គ្រូមិនចូលវិលជុំ
   - exrpt/{YYYY-MM}_{គ្រូ}     : របាយការណ៍ថ្នាក់និទស្សន៍ (ដាច់ដោយឡែកពី obsrows ទាំងស្រុង) · cfg/exrpt.th
   ផ្ទុកបន្ទាប់ពី script.js និង sched.js · ប្រើទិន្នន័យរួម (OC OL TM) តែអាន មិនប៉ះទិន្នន័យសង្កេតថ្នាក់
   ======================================================================== */
(function(){
"use strict";
/*@CORE*/
/* តក្កវិជ្ជាសុទ្ធ (តេស្តដោយ tests/demo.js) — មិនប៉ះ DOM ឬអថេរសកល */
var DEF_SKIP=["T009","T011"];   /* តម្លៃលំនាំដើម ពេល cfg/ex.skip មិនទាន់មាន · Admin ប្ដូរបានក្នុងផ្ទាំង */
function z2(n){return(n<10?"0":"")+n}
function ymd(d){return d.getFullYear()+"-"+z2(d.getMonth()+1)+"-"+z2(d.getDate())}
function wd(d){return(d.getDay()+6)%7}   /* ច័ន្ទ = 0 … អាទិត្យ = 6 */
function dayOk(d,hol){return wd(d)<5&&!hol(d.getFullYear(),d.getMonth()+1,d.getDate())}
/* កាលវិភាគបង្រៀន [ថ្ងៃ,ម៉ោង,ថ្នាក់,បន្ទប់,ប្រភេទ] → slot ច័ន្ទ–សុក្រ (មិនរាប់ប្រចាំការ D និងថ្ងៃសៅរ៍) */
function slotsOf(list,tms){
  var a=[];(list||[]).forEach(function(s){
    if(!s||s[4]==="D"||!(s[0]>=0&&s[0]<5)||!s[2]||!tms[s[1]-1])return;
    a.push({d:s[0],p:s[1],sc:/^M-/.test(s[2])?s[2]:"M-"+s[2],tm:tms[s[1]-1],rm:s[3]||""})});
  return a.sort(function(x,y){return x.d-y.d||x.p-y.p});
}
function bestSlot(day,sc,tm){
  return day.filter(function(s){return s.sc===sc&&s.tm===tm})[0]||day.filter(function(s){return s.sc===sc})[0]||day.filter(function(s){return s.tm===tm})[0]||day[0]||null;
}
function monIdx(d){return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()-wd(d)))/6048e5)}
/* ជួរអនាគតមួយ → null (នៅត្រឹមត្រូវ) · {dt,sc,tm} (ត្រូវកែ) · {warn:"nodate"} (ពេញខែគ្មានថ្ងៃសម)
   លំដាប់ជ្រើស៖ សប្ដាហ៍ដដែល (ថ្ងៃជិតបំផុត) → សប្ដាហ៍បន្ទាប់ → សប្ដាហ៍មុន · រង្វិលជុំកំណត់ត្រឹមថ្ងៃក្នុងខែ */
function planRow(o){
  var cur=o.cur,S=o.slots||[],inM=cur.getFullYear()===o.y&&cur.getMonth()+1===o.m;
  var curOk=inM&&ymd(cur)>o.today&&dayOk(cur,o.hol);
  if(curOk){
    if(!S.length)return null;
    var s=bestSlot(S.filter(function(x){return x.d===wd(cur)}),o.sc,o.tm);
    if(s)return s.sc===o.sc&&s.tm===o.tm?null:{dt:ymd(cur),sc:s.sc,tm:s.tm};
  }
  var anc=inM?cur:new Date(o.y,o.m-1,1),pref=wd(anc)<5?wd(anc):(o.pref||0),c=[],n=new Date(o.y,o.m,0).getDate();
  for(var i=1;i<=n;i++){
    var d=new Date(o.y,o.m-1,i);
    if(ymd(d)<=o.today||!dayOk(d,o.hol))continue;
    if(S.length&&!S.some(function(x){return x.d===wd(d)}))continue;
    var k=monIdx(d)-monIdx(anc);
    c.push({d:d,k:k===0?0:k>0?k:100-k,g:Math.abs(wd(d)-pref)});
  }
  if(!c.length)return{warn:"nodate"};
  c.sort(function(a,b){return a.k-b.k||a.g-b.g||a.d-b.d});
  var best=c[0].d;
  if(!S.length)return{dt:ymd(best)};
  var t=bestSlot(S.filter(function(x){return x.d===wd(best)}),o.sc,o.tm);
  return{dt:ymd(best),sc:t.sc,tm:t.tm};
}
function eligibleIds(teachers,skip){
  return(teachers||[]).filter(function(t){return t&&t.id&&t.en!==false&&skip.indexOf(t.id)<0}).map(function(t){return t.id});
}
/* វិលជុំ៖ ជួរជាប់ (កន្លងហើយ/មានរបាយការណ៍) មិនប្ដូរ · ជួរទំនេររក្សាគ្រូដដែលបើគាត់មិនទាន់មានវេន · នៅសល់ → គ្រូដែលមានវេនតិចបំផុត តាមលំដាប់បញ្ជី */
function rotate(cur,locked,order,elig){
  var out=cur.slice(),cnt={},done=[];
  elig.forEach(function(id){cnt[id]=0});
  order.forEach(function(i){if(locked[i]){done[i]=1;if(cur[i] in cnt)cnt[cur[i]]++}});
  if(!elig.length)return out;
  order.forEach(function(i){if(!done[i]&&cnt[cur[i]]===0){done[i]=1;cnt[cur[i]]=1}});
  order.forEach(function(i){
    if(done[i])return;
    var b=elig[0];elig.forEach(function(id){if(cnt[id]<cnt[b])b=id});
    out[i]=b;cnt[b]++;
  });
  return out;
}
function repId(m,t){return m+"_"+t}
function inYear(m,y){return m>=y+"-11"&&m<=(y+1)+"-10"}   /* ឆ្នាំសិក្សា៖ វិច្ឆិកា y → តុលា y+1 */
/*@END*/

var rpt={r:{},th:[90,75,50]},xv=1,cur="",yf="y",syncT=0;
var GL=["ដំណើរការទូទៅនៃការបង្រៀន","១. ចំណុចល្អ — អ្នកសង្កេត","១. ចំណុចល្អ — គ្រូបង្រៀន","២. ចំណុចគួរអភិវឌ្ឍ — អ្នកសង្កេត","២. ចំណុចគួរអភិវឌ្ឍ — គ្រូបង្រៀន","៣. ផែនការកែលម្អសម្រាប់បង្រៀនពេលក្រោយ"];
function normR(x,id){
  var r=normObsRow(x);delete r.x;
  if(typeof r.m!=="string"||!/^\d{4}-\d{2}$/.test(r.m))r.m=String(id||"").slice(0,7);
  if(typeof r.tnm!=="string")r.tnm="";
  return r;
}
function normTh(v){return Array.isArray(v)&&v.length>=3?v.slice(0,3).map(function(x){return+x||0}):[90,75,50]}
MAP.exrpt={
  docs:function(){var o={"cfg/exrpt":{th:rpt.th.slice()}};Object.keys(rpt.r).forEach(function(id){o["exrpt/"+id]=jcl(rpt.r[id])});return o},
  load:function(c){var cf=c["cfg/exrpt"]||{},r={},m=pick(c,"exrpt/");Object.keys(m).forEach(function(id){r[id]=normR(jcl(m[id]),id)});rpt={r:r,th:cf.th?normTh(cf.th):rpt.th}}
};
function saveR(){push("exrpt")}

/* ---------- ជំនួយ ---------- */
function skipList(){return Array.isArray(ex.skip)?ex.skip:DEF_SKIP}
function today(){return ymd(new Date())}
function hol(y,m,d){return window.SCHX?SCHX.holOf(y,m,d):""}
function teacherSlots(id){return window.SCHX?slotsOf(SCHX.schOf(id),TM):[]}
function rowYm(i){return ymd(xdate(i)).slice(0,7)}
function repOf(i){return rpt.r[repId(rowYm(i),ex.r[i].t)]||null}
function locked(i){return!!repOf(i)||ymd(xdate(i))<=today()}
function name(id,snap){return tn(id)||snap||id||"—"}
function dstr(s){var p=String(s||"").split("-");return p.length===3?new Date(+p[0],+p[1]-1,+p[2]):null}
function eff(i){   /* តម្លៃដែលបង្ហាញ/នាំចេញ៖ បើមានរបាយការណ៍ → យកតាមរបាយការណ៍ */
  var r=ex.r[i],p=repOf(i),d=p&&dstr(p.dt);
  return{d:d||xdate(i),tm:p?p.tm:r.tm,sc:p?p.cl:r.sc};
}
function scored(r){return r.sc.filter(function(v){return v!==null&&v!==""&&v!==undefined}).length}
function sumG(r,g){var s=0,n=0,k=0;for(var a=0;a<g;a++)k+=OC[a].items.length;OC[g].items.forEach(function(_,j){var v=r.sc[k+j];if(v!==null&&v!==""&&v!==undefined){s+=+v;n++}});return n?s:""}
function total(r){var s=0,n=0;OC.forEach(function(_,g){var v=sumG(r,g);if(v!==""){s+=v;n++}});return n?s:""}
function level(p){return p>=rpt.th[0]/100?OL[0]:p>=rpt.th[1]/100?OL[1]:p>=rpt.th[2]/100?OL[2]:OL[3]}
function totHTML(r){var T=total(r);return T===""?"សរុប៖ —":"សរុប៖ <b>"+T+" / 165</b> ("+(T/165*100).toFixed(1)+"%) · <b>"+level(T/165)+"</b>"}
function canSee(r){return!!r&&(canK()||(!!who&&(r.t===who.id||r.o===who.id)))}
function canEd(r){return canK()||!!(who&&r&&who.id===r.o)}
function ids(){return Object.keys(rpt.r).filter(function(id){return canSee(rpt.r[id])&&sjSees(rpt.r[id].t)}).sort()}
/* កុំសរសេរ innerHTML ដដែលម្ដងទៀត (refreshView ត្រូវបានហៅរាល់ពេល Sync → ប្រអប់ជ្រើសដែលបើកមិនត្រូវបិទ) */
function put(el,h){if(el&&el._h!==h){el.innerHTML=h;el._h=h}}
function redo(){["xt","xs","xf","xrl","x3t","x3h","xth","xd","xw","xi"].forEach(function(k){var e=$(k);if(e)e._h=null});render()}

/* ---------- 🔄 អាប់ដេតជួរអនាគតតាមកាលវិភាគបង្រៀន + ថ្ងៃបុណ្យ ---------- */
function ready(){return!!who&&who.role!=="monitor"&&!!window.SCHX&&inputsReady(["teachers","ex","sched","exrpt"])}
function sync(){
  if(!ready())return 0;
  if(pickerBusy()){later();return 0}
  var t=today(),sk=skipList(),n=0;
  ex.r.forEach(function(r,i){
    if(!(isAdm()||r.t===who.id)||locked(i)||sk.indexOf(r.t)>=0||!tn(r.t))return;
    var m=xm(i),p=planRow({y:xyr(m),m:m,cur:xdate(i),pref:ex.d,today:t,hol:hol,slots:teacherSlots(r.t),sc:r.sc,tm:r.tm});
    if(!p||p.warn)return;
    var ch=false;
    if(p.dt!==ymd(xdate(i))){r.dt=p.dt;ch=true}
    if(p.sc!==undefined&&(r.sc!==p.sc||r.tm!==p.tm)){r.sc=p.sc;r.tm=p.tm;ch=true}
    if(ch)n++;
  });
  if(n){savX();if(!$("p4").hidden)render();notify("🎓 ថ្នាក់និទស្សន៍៖ បានកែ "+kn(n)+" ជួរ តាមកាលវិភាគបង្រៀន និងថ្ងៃឈប់សម្រាក")}
  return n;
}
function later(){clearTimeout(syncT);syncT=setTimeout(sync,2500)}

/* ---------- 📅 កាលវិភាគ ---------- */
function opts(list,v,ph){
  var h="<option value=''>"+ph+"</option>",has=!v;
  list.forEach(function(x){if(x===v)has=true;h+="<option"+(x===v?" selected":"")+">"+esc(x)+"</option>"});
  return h+(has?"":"<option selected>"+esc(v)+"</option>");
}
function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i})}
function repCell(i){
  var r=ex.r[i],p=repOf(i),lead=canK(),own=!!who&&who.id===r.t;
  if(p&&canSee(p)){
    var T=total(p),c=scored(p),st=c>=33?"🟢 <b>"+T+"/165</b> · "+level(T/165):c?"🟡 មិនទាន់ពេញ ("+kn(c)+"/៣៣)":"🟡 មិនទាន់ដាក់ពិន្ទុ";
    return"<div class=xst>"+st+"</div><button type=button data-xopen='"+esc(repId(rowYm(i),r.t))+"'>"+(canEd(p)||own?"👁 មើល / ✏️ កែ":"👁 មើល")+"</button>";
  }
  if(lead)return"<div class=xst>⚪ មិនទាន់មាន</div><button type=button class=primary data-xnew="+i+">➕ បញ្ចូលរបាយការណ៍</button>";
  return"<div class=xst>"+(own?"⚪ មិនទាន់មាន":"—")+"</div>";
}
function render1(){
  put($("xd"),DY.map(function(d,i){return"<option value="+i+(i===ex.d?" selected":"")+">"+d+"</option>"}).join(""));
  put($("xw"),[0,1,2,3].map(function(i){return"<option value="+i+(i===ex.w?" selected":"")+">សប្ដាហ៍ទី"+"១២៣៤"[i]+"</option>"}).join(""));
  if(document.activeElement!==$("xy"))$("xy").value=ex.y;
  var other=viewSj()!=="math";
  if(other){$("xrn").textContent="";put($("xrl"),"");put($("xs"),"");put($("xt"),"<tbody><tr><td class=empty>📚 "+esc(sjName(viewSj()))+"៖ មិនទាន់មានកាលវិភាគថ្នាក់និទស្សន៍ទេ (វិលជុំនេះជារបស់ក្រុមគណិតវិទ្យា)</td></tr></tbody>");return}
  var adm=isAdm(),sk=skipList(),t=today();
  var el=eligibleIds(sjPeers("math"),sk);   /* កាលវិភាគនិទស្សន៍នេះជារបស់ក្រុមគណិតវិទ្យា */
  $("xrn").textContent="("+kn(el.length)+" នាក់)";
  put($("xrl"),"<p class=note style='margin:6px 0'>ធីកគ្រូដែល <b>មិនចូល</b> វិលជុំថ្នាក់និទស្សន៍ (មិនប៉ះគណនី ឬផ្នែកផ្សេងទេ)។ គណនីដែលបានបិទ មិនចូលវិលជុំដោយស្វ័យប្រវត្តិ។</p><div class=xchk>"+
    peers().map(function(u){return"<label><input type=checkbox class=chk data-skip='"+esc(u.id)+"'"+(sk.indexOf(u.id)>=0?" checked":"")+(adm?"":" disabled")+"> "+esc(u.name)+(u.en===false?" <small>(គណនីបិទ)</small>":"")+"</label>"}).join("")+"</div>"+
    (adm?"<button type=button class=primary data-rot=1>🔄 រៀបវិលជុំឡើងវិញ</button>":""));
  var h="<thead><tr><th>ល.រ</th><th>ខែ</th><th>គ្រូបង្រៀន</th><th>របាយការណ៍</th><th>កាលបរិច្ឆេទ</th><th>ម៉ោង</th><th>មុខវិជ្ជា / ថ្នាក់</th><th>កំណត់ចំណាំ</th></tr></thead><tbody>";
  ex.r.forEach(function(r,i){
    var own=adm||(!!who&&who.id===r.t),p=repOf(i),v=eff(i),past=ymd(xdate(i))<=t,S=teacherSlots(r.t),day=S.filter(function(s){return s.d===wd(v.d)});
    var strict=!past&&!p&&S.length,lk=!!p,w=[],tw="";
    if(sk.indexOf(r.t)>=0&&!past)tw="<small class=xw>⚠️ មិនចូលវិលជុំ</small>";
    if(!past){
      var hc=hol(v.d.getFullYear(),v.d.getMonth()+1,v.d.getDate());
      if(hc)w.push("⚠️ ថ្ងៃបុណ្យ");
      if(window.SCHX&&inputsReady(["sched"])){
        if(!S.length)w.push("⚠️ គ្មានកាលវិភាគបង្រៀន");
        else if(!p&&!day.some(function(s){return s.sc===r.sc&&s.tm===r.tm}))w.push("⚠️ មិនស្របកាលវិភាគ");
      }
    }
    var dis=function(x){return x?"":" disabled"};
    var tmo=strict?opts(uniq(day.map(function(s){return s.tm})),v.tm,"— ជ្រើសរើសម៉ោង —"):tmop(v.tm);
    var sco=strict?opts(uniq(day.map(function(s){return s.sc})),v.sc,"— ជ្រើសរើសថ្នាក់ —"):sop(v.sc);
    var to=data.filter(function(u){return u.id===r.t||el.indexOf(u.id)>=0}).map(function(u){return"<option value='"+esc(u.id)+"'"+(u.id===r.t?" selected":"")+">"+esc(u.name)+"</option>"}).join("");
    if(!tn(r.t))to="<option value='"+esc(r.t)+"' selected>"+esc(name(r.t,p&&p.tnm))+"</option>"+to;
    h+="<tr><td data-l='ល.រ'>"+(i+1)+"</td><td data-l='ខែ'><select data-x='"+i+"|m' aria-label='ខែ'"+dis(own&&!lk)+">"+mop(xm(i))+"</select></td>"+
      "<td data-l='គ្រូបង្រៀន'><select data-x='"+i+"|t' aria-label='គ្រូបង្រៀន'"+dis(adm&&!lk)+">"+to+"</select>"+tw+"</td>"+
      "<td data-l='របាយការណ៍' class=xrp>"+repCell(i)+"</td>"+
      "<td data-l='កាលបរិច្ឆេទ'><input type=date data-x='"+i+"|dt' aria-label='កាលបរិច្ឆេទ' value='"+ymd(v.d)+"'"+(own&&!lk?"":" readonly")+">"+(w.length?"<small class=xw>"+w.join(" · ")+"</small>":"")+"</td>"+
      "<td data-l='ម៉ោង'><select data-x='"+i+"|tm' aria-label='ម៉ោង'"+dis(own&&!lk)+">"+tmo+"</select></td>"+
      "<td data-l='ថ្នាក់'><select data-x='"+i+"|sc' aria-label='ថ្នាក់'"+dis(own&&!lk)+">"+sco+"</select></td>"+
      "<td data-l='ចំណាំ'><input data-x='"+i+"|nt' value='"+esc(r.nt)+"' placeholder='កំណត់ចំណាំ...'"+(own?"":" readonly")+"></td></tr>";
  });
  put($("xt"),h+"</tbody>");
  var rows=data.filter(function(u){return el.indexOf(u.id)>=0||ex.r.some(function(r){return r.t===u.id})});
  put($("xs"),"<thead><tr><th>គ្រូបង្រៀន</th>"+ex.r.map(function(r,i){return"<th>"+M[xm(i)-1]+"</th>"}).join("")+"<th>សរុប</th></tr></thead><tbody>"+rows.map(function(u){
    var c=0,cl=ex.r.map(function(r,i){if(r.t===u.id){c++;return"<td class=hit>"+pd(eff(i).d)+"</td>"}return"<td></td>"}).join("");
    return"<tr><td class=nm>"+esc(u.name)+"</td>"+cl+"<td><b>"+c+"</b></td></tr>"}).join("")+"</tbody>");
}
/* កែជួរកាលវិភាគ · ត្រឡប់ "" បើបាន ឬសារបដិសេធ */
function edit(i,f,v){
  var r=ex.r[i];
  if(!isAdm()&&!(who&&who.id===r.t))return"លោកគ្រូអាចកែប្រែបានតែកាលវិភាគផ្ទាល់ខ្លួនប៉ុណ្ណោះ!";
  if(f==="nt"){r.nt=v;return""}
  if(repOf(i))return"ជួរនេះមានរបាយការណ៍រួចហើយ — សូមកែក្នុងទម្រង់របាយការណ៍ (ឬលុបរបាយការណ៍ជាមុន)។";
  var past=ymd(xdate(i))<=today();
  if(f==="t"){
    if(!isAdm())return"មានតែ Admin ទេដែលអាចប្ដូរគ្រូ!";
    r.t=v;if(!past){r.dt="";r.tm="";r.sc=""}return"";
  }
  if(f==="m"){r.m=+v;r.dt="";return""}
  var S=teacherSlots(r.t);
  if(f==="dt"){
    if(v){
      var d=dstr(v);if(!d)return"កាលបរិច្ឆេទមិនត្រឹមត្រូវ";
      if(wd(d)>4)return"សូមជ្រើសថ្ងៃច័ន្ទ ដល់ថ្ងៃសុក្រ ប៉ុណ្ណោះ!";
      if(hol(d.getFullYear(),d.getMonth()+1,d.getDate()))return"ថ្ងៃនេះជាថ្ងៃបុណ្យ/ថ្ងៃឈប់សម្រាក សូមជ្រើសថ្ងៃផ្សេង។";
      if(v>today()&&S.length){
        var s=bestSlot(S.filter(function(x){return x.d===wd(d)}),r.sc,r.tm);
        if(!s)return"គ្រូនេះគ្មានម៉ោងបង្រៀននៅថ្ងៃនោះទេ (តាមកាលវិភាគបង្រៀន)។";
        r.sc=s.sc;r.tm=s.tm;
      }
    }
    r.dt=v;return"";
  }
  r[f]=v;
  if(v&&!past&&S.length){   /* ម៉ោង ↔ ថ្នាក់ ត្រូវជាគូតែមួយក្នុងកាលវិភាគ */
    var day=S.filter(function(x){return x.d===wd(xdate(i))}),p=day.filter(function(x){return x[f]===v&&(f==="tm"?x.sc===r.sc:x.tm===r.tm)})[0]||day.filter(function(x){return x[f]===v})[0];
    if(p){r.sc=p.sc;r.tm=p.tm}
  }
  return"";
}
/* មុនប្ដូរថ្ងៃ/សប្ដាហ៍ទូទៅ៖ ជួរកន្លងហើយ/មានរបាយការណ៍ ត្រូវរក្សាថ្ងៃដដែល */
function resetDates(set){
  var keep=ex.r.map(function(r,i){return locked(i)?ymd(xdate(i)):""});
  set();ex.r.forEach(function(r,i){r.dt=keep[i]});savX();redo();later();
}
function rotateNow(){
  if(!isAdm())return;
  if(!ready()){notify("⏳ ទិន្នន័យមិនទាន់ផ្ទុកពី Cloud គ្រប់ សូមរង់ចាំបន្តិច");return}
  if(viewSj()!=="math"){alert("វិលជុំនេះសម្រាប់ក្រុមគណិតវិទ្យាប៉ុណ្ណោះ");return}
  var el=eligibleIds(sjPeers("math"),skipList());if(!el.length){alert("គ្មានគ្រូក្នុងវិលជុំទេ");return}
  var order=ex.r.map(function(_,i){return i}).sort(function(a,b){return xdate(a)-xdate(b)||a-b});
  var old=ex.r.map(function(r){return r.t}),nw=rotate(old,ex.r.map(function(_,i){return locked(i)}),order,el);
  var ch=order.filter(function(i){return old[i]!==nw[i]});
  if(!ch.length){alert("វិលជុំត្រឹមត្រូវរួចហើយ — គ្មានអ្វីត្រូវប្ដូរ");return}
  if(!confirm("ប្ដូរ "+ch.length+" ជួរ (តែជួរអនាគតដែលគ្មានរបាយការណ៍)៖\n\n"+ch.map(function(i){return M[xm(i)-1]+"៖ "+name(old[i])+" → "+name(nw[i])}).join("\n")+"\n\nកំណត់ចំណាំរបស់ជួរទាំងនេះនឹងត្រូវសម្អាត។ បន្ត?"))return;
  ch.forEach(function(i){var r=ex.r[i];r.t=nw[i];r.dt="";r.tm="";r.sc="";r.nt=""});
  savX();sync();redo();notify("✅ បានរៀបវិលជុំឡើងវិញ");
}

/* ---------- 📝 ទម្រង់របាយការណ៍ ---------- */
function create(i){
  if(!canK())return;
  var r=ex.r[i],m=rowYm(i),id=repId(m,r.t);
  if(!inputsReady(["exrpt"])){notify("⏳ របាយការណ៍មិនទាន់ផ្ទុកពី Cloud សូមរង់ចាំបន្តិច");return}
  if(!rpt.r[id]){
    /* ជួរអនាគតដែលម្ចាស់/Admin មិនទាន់បានអាប់ដេត (ប្រធានក្រុមមិនអាចសរសេរ exrows) → គណនាពីកាលវិភាគសម្រាប់របាយការណ៍ */
    var S=teacherSlots(r.t),p=locked(i)||!inputsReady(["sched"])?null:planRow({y:xyr(xm(i)),m:xm(i),cur:xdate(i),pref:ex.d,today:today(),hol:hol,slots:S,sc:r.sc,tm:r.tm});
    if(p&&p.warn)p=null;
    var dt=p?p.dt:ymd(xdate(i)),sc=p&&p.sc!==undefined?p.sc:r.sc,tm=p&&p.tm!==undefined?p.tm:r.tm;
    var s=S.filter(function(x){return x.d===wd(dstr(dt))&&x.sc===sc&&x.tm===tm})[0];
    id=repId(dt.slice(0,7),r.t);
    rpt.r[id]=normR({t:r.t,o:"",sub:sjName(subjOf(r.t)),cl:sc||"",tm:tm||"",rm:s?s.rm:"",dt:dt,m:dt.slice(0,7),tnm:tn(r.t)},id);
    if(isAdm()||(who&&who.id===r.t)){r.dt=dt;r.sc=sc||"";r.tm=tm||"";savX()}   /* ចាក់សោថ្ងៃរបស់ជួរ */
    saveR();
  }
  open(id);
}
function open(id){cur=id;xv=2;redo();window.scrollTo(0,0)}
function del(id){
  var r=rpt.r[id];if(!r||!canK())return;
  if(!confirm("លុបរបាយការណ៍ថ្នាក់និទស្សន៍ខែ "+r.m+" របស់ "+name(r.t,r.tnm)+"?"+(total(r)!==""?"\n⚠️ របាយការណ៍នេះមានពិន្ទុរួចហើយ។":"")))return;
  delete rpt.r[id];if(cur===id)cur="";saveR();redo();later();
}
function lbl(r){var p=r.m.split("-");return M[+p[1]-1]+" "+p[0]+" — "+name(r.t,r.tnm)}
function render2(){
  var V=ids();
  if(V.indexOf(cur)<0)cur=V[V.length-1]||"";
  put($("xi"),V.map(function(k){return"<option value='"+esc(k)+"'"+(k===cur?" selected":"")+">"+esc(lbl(rpt.r[k]))+"</option>"}).join(""));
  $("xdel").hidden=!canK()||!cur;$("xpr").hidden=$("xpv").hidden=$("xnx").hidden=$("xi").hidden=!cur;
  if(!cur){put($("xf"),"<div class=card><p class=note>មិនទាន់មានរបាយការណ៍ថ្នាក់និទស្សន៍ទេ។"+(canK()?" ចូល «📅 កាលវិភាគ» រួចចុច «➕ បញ្ចូលរបាយការណ៍»។":"")+"</p></div>");return}
  var r=rpt.r[cur],lead=canK(),ce=canEd(r),me=!!who&&who.id===r.t;
  function F(l,x){return"<div><label>"+l+"</label>"+x+"</div>"}
  function I(f,ty){return"<input "+(ty?"type="+ty+" ":"")+"data-rf='"+f+"' value='"+esc(r[f])+"' "+((ce||(me&&OBT.indexOf(f)>=0))?"":"readonly")+">"}
  var oo="<option value=''>— ជ្រើសរើសអ្នកសង្កេត —</option>"+data.filter(function(u){return u.id!==r.t&&(u.id===r.o||lead&&subjOf(u.id)===subjOf(r.t))}).map(function(u){return"<option value='"+esc(u.id)+"'"+(u.id===r.o?" selected":"")+">"+esc(u.name)+"</option>"}).join("");
  var h="<div class=card><h3>ផ្នែកទី១ ៖ សាវតាទូទៅ</h3><div class=fg>"+
    F("គ្រូបង្រៀននិទស្សន៍","<input value='"+esc(name(r.t,r.tnm))+"' readonly title='ដើម្បីប្ដូរគ្រូ សូមលុបរបាយការណ៍ ហើយបង្កើតថ្មី'>")+
    F("អ្នកសង្កេត","<select data-rf='o' "+(lead?"":"disabled")+">"+oo+"</select>")+F("មុខវិជ្ជា",I("sub"))+
    F("ថ្នាក់","<select data-rf='cl' "+(ce?"":"disabled")+">"+sop(r.cl)+"</select>")+
    F("កាលបរិច្ឆេទ","<input type=date data-rf='dt' value='"+esc(r.dt)+"' "+(lead?"":"readonly")+">")+
    F("ម៉ោង","<select data-rf='tm' "+(ce?"":"disabled")+">"+tmop(r.tm)+"</select>")+F("បន្ទប់",I("rm"))+F("សិស្សសរុប (នាក់)",I("n","number"))+F("អវត្តមាន (នាក់)",I("ab","number"))+F("ជំពូកទី",I("ch"))+F("មេរៀនទី",I("ls"))+F("ខ្លឹមសារ",I("ct"))+"</div></div>";
  h+="<div class=card><h3>ផ្នែកទី២ ៖ លក្ខណៈវិនិច្ឆ័យការសង្កេត</h3><p class=note style='margin:0 0 8px'>០ = គ្មាន · ១ = មិនទាន់បានល្អ · ២–៤ = មធ្យម · ៥ = បានល្អប្រសើរ</p>";
  var k0=0;
  OC.forEach(function(g,gi){var s=sumG(r,gi);h+="<details open><summary><b>"+(gi+1)+". "+esc(g.t)+"</b> <span class=sub id=xgs"+gi+">"+(s===""?"—":s)+" / "+g.max+"</span></summary>";
    g.items.forEach(function(q,j){var k=k0+j,v=r.sc[k];h+="<div class=it><div><b>"+(k+1)+".</b> "+esc(q)+"</div><div class=sc>"+[0,1,2,3,4,5].map(function(n){return"<button type=button data-rsc='"+k+"|"+n+"'"+(v===n?" class=on":"")+(ce?"":" disabled")+">"+n+"</button>"}).join("")+"</div><input class=cm data-rcm='"+k+"' placeholder='កំណត់ត្រា / យោបល់' value='"+esc(r.cm[k]||"")+"' "+(ce?"":"readonly")+"></div>"});
    k0+=g.items.length;h+="</details>"});
  h+="<div class=tot id=xtot>"+totHTML(r)+"</div></div>";
  h+="<div class=card><h3>ផ្នែកទី៣ ៖ កំណត់ហេតុនៃការសង្កេត</h3><div class=fg>"+GL.map(function(l,j){return"<div"+(j===0||j===5?" class=full":"")+"><label>"+l+"</label><textarea rows=3 data-rg='"+j+"' "+(ce||me?"":"readonly")+">"+esc(r.g[j])+"</textarea></div>"}).join("")+"</div></div>";
  var el=$("xf"),key=cur+"|"+ce+"|"+lead+"|"+data.length;
  /* ពេលកំពុងវាយ៖ ទម្រង់ដដែល + ទិន្នន័យដែលបង្ហាញត្រូវនឹង memory → មិនគូរឡើងវិញ */
  if(el._k===key&&el._h!=null&&same(el,r))return;
  el._k=key;put(el,h);
}
function same(el,r){
  var ok=[].every.call(el.querySelectorAll("[data-rf],[data-rcm],[data-rg]"),function(x){var d=x.dataset;return x.value===String(d.rf?r[d.rf]:d.rcm!=null?r.cm[+d.rcm]||"":r.g[+d.rg])});
  return ok&&[].every.call(el.querySelectorAll("[data-rsc]"),function(b){var a=b.dataset.rsc.split("|");return(b.className==="on")===(r.sc[+a[0]]===+a[1])});
}
function upd(){var r=rpt.r[cur];OC.forEach(function(g,gi){var s=sumG(r,gi);$("xgs"+gi).textContent=(s===""?"—":s)+" / "+g.max});$("xtot").innerHTML=totHTML(r)}
function field(t){
  var r=rpt.r[cur],d=t.dataset;if(!r)return;
  var ce=canEd(r),me=!!who&&who.id===r.t;
  if(d.rf){
    var f=d.rf;
    if((f==="o"||f==="dt")&&!canK()){alert("មានតែ Admin · ប្រធាន · អនុប្រធាន ទេដែលអាចប្ដូរអ្នកសង្កេត ឬកាលបរិច្ឆេទ!");redo();return}
    if(!ce&&!(me&&OBT.indexOf(f)>=0)){alert("អ្នកមិនមានសិទ្ធិកែប្រែទិន្នន័យនេះទេ!");redo();return}
    if(f==="dt"){
      if(!(t.value>="2000"))return;var x=dstr(t.value);
      if(!wkday(t.value)||hol(x.getFullYear(),x.getMonth()+1,x.getDate())){alert("សូមជ្រើសថ្ងៃច័ន្ទ–សុក្រ ដែលមិនមែនថ្ងៃបុណ្យ!");redo();return}
      if(t.value.slice(0,7)!==r.m){alert("កាលបរិច្ឆេទត្រូវនៅក្នុងខែ "+r.m+" (ខែរបស់របាយការណ៍)។");redo();return}
    }
    r[f]=t.value;
  }else if(d.rcm!=null){if(!ce){alert("មានតែអ្នកសង្កេតការណ៍ ឬ Admin ទេដែលអាចកែប្រែកំណត់ត្រាយោបល់!");redo();return}r.cm[+d.rcm]=t.value}
  else if(d.rg!=null){if(!ce&&!me){alert("អ្នកមិនមានសិទ្ធិកែប្រែចំណាំនេះទេ!");redo();return}r.g[+d.rg]=t.value}
  else return;
  saveR();
}

/* ---------- 📊 សង្ខេប / ប្រវត្តិ ---------- */
function listed(){return ids().filter(function(k){return yf==="all"||inYear(rpt.r[k].m,ex.y)})}
function sumTable(){
  var L=listed().map(function(k){return rpt.r[k]}),cols=[[],[],[],[],[],[],[]],c1=0,c2=0,c3=0,b="";
  var who2=canK()?peers().filter(function(u){return eligibleIds(data,skipList()).indexOf(u.id)>=0||L.some(function(r){return r.t===u.id||r.o===u.id})}):data.filter(function(u){return!!who&&u.id===who.id});
  who2.forEach(function(u){
    var mine=L.filter(function(r){return r.t===u.id}),by=L.filter(function(r){return r.o===u.id}).length,sc=mine.filter(function(r){return total(r)>0}).length;
    c1+=mine.length;c2+=by;c3+=sc;
    var av=OC.map(function(_,g){var v=mine.map(function(r){return sumG(r,g)}).filter(function(x){return x!==""});return v.length?ss(v)/v.length:""});
    var tv=mine.map(total).filter(function(x){return x!==""}),ta=tv.length?ss(tv)/tv.length:"";
    av.push(ta);av.forEach(function(v,k){if(v!=="")cols[k].push(v)});
    b+="<tr><td class=nm>"+esc(u.name)+"</td><td>"+mine.length+"</td><td>"+by+"</td><td>"+sc+"</td>"+av.map(function(v){return"<td>"+(v===""?"":v.toFixed(1))+"</td>"}).join("")+"<td>"+(ta===""?"":(ta/165*100).toFixed(1)+"% · <b>"+level(ta/165)+"</b>")+"</td></tr>";
  });
  var tr=cols.map(function(a){return a.length?ss(a)/a.length:""});
  if(canK())b+="<tr class=tr><td>សរុប / មធ្យម</td><td>"+c1+"</td><td>"+c2+"</td><td>"+c3+"</td>"+tr.map(function(v){return"<td>"+(v===""?"":v.toFixed(1))+"</td>"}).join("")+"<td>"+(tr[6]===""?"":(tr[6]/165*100).toFixed(1)+"%")+"</td></tr>";
  return"<thead><tr><th>គ្រូបង្រៀន</th><th>បង្រៀននិទស្សន៍ (ដង)</th><th>បានសង្កេតគេ (ដង)</th><th>ដាក់ពិន្ទុរួច (ដង)</th>"+OC.map(function(g){return"<th>"+esc(g.t)+" (/"+g.max+")</th>"}).join("")+"<th>មធ្យមសរុប (/165)</th><th>ភាគរយ · និទ្ទេស</th></tr></thead><tbody>"+b+"</tbody>";
}
function render3(){
  $("xyf").value=yf;
  put($("x3t"),sumTable());
  var L=listed();
  put($("x3h"),"<thead><tr><th>ខែ</th><th>គ្រូបង្រៀន</th><th>អ្នកសង្កេត</th><th>កាលបរិច្ឆេទ</th><th>ថ្នាក់</th><th>លទ្ធផល</th><th></th></tr></thead><tbody>"+(L.length?L.map(function(k){var r=rpt.r[k],T=total(r),d=dstr(r.dt),p=r.m.split("-");
    return"<tr><td>"+esc(M[+p[1]-1]+" "+p[0])+"</td><td class=nm>"+esc(name(r.t,r.tnm))+"</td><td>"+esc(r.o?name(r.o):"—")+"</td><td>"+(d?pd(d):"—")+"</td><td>"+esc(r.cl||"—")+"</td><td>"+(T===""?"—":T+"/165 · <b>"+level(T/165)+"</b>")+"</td><td><button type=button data-xopen='"+esc(k)+"'>បើកទម្រង់</button>"+(canK()?" <button type=button class=danger data-xdel='"+esc(k)+"' aria-label='លុប'>🗑</button>":"")+"</td></tr>"}).join(""):"<tr><td colspan=7>មិនទាន់មានរបាយការណ៍</td></tr>")+"</tbody>");
  put($("xth"),"<div class=bar>"+[0,1,2].map(function(k){return"<label>"+OL[k]+" ≥ (%)</label><input type=number data-xth='"+k+"' value='"+rpt.th[k]+"' style='flex:0 0 80px;width:80px' "+(isAdm()?"":"disabled")+">"}).join("")+"</div>");
}

/* ---------- 🖨️ បោះពុម្ព ---------- */
function head(title){var I=inf();return"<div class=hd><div class=moul>ព្រះរាជាណាចក្រកម្ពុជា</div><div class=moul style='font-size:11pt'>ជាតិ សាសនា ព្រះមហាក្សត្រ</div></div>"+
  "<div class=hl><div style='display:flex;align-items:center;gap:10px'><img src='"+LOGOBT()+"' class=logo style='border-radius:50%' alt=''><div><b>"+esc(I.school)+"</b><br>កម្មវិធីសាលារៀនជំនាន់ថ្មី</div></div><div style='text-align:right'>ឆ្នាំសិក្សា៖ <b>"+esc(I.year)+"</b></div></div>"+
  "<h2 class=moul style='text-align:center;font-size:14pt;margin:6px 0 10px'>"+title+"</h2>"}
function printHTML(id){
  var r=rpt.r[id],d=dstr(r.dt)||new Date(),T=total(r),k0=0,rows="",tnm=name(r.t,r.tnm),onm=r.o?name(r.o):"";
  function cell(l,v){return"<td><span class=opl>"+l+"៖</span> <b>"+esc(v==null||v===""?"—":v)+"</b></td>"}
  OC.forEach(function(g,gi){var s=sumG(r,gi);rows+="<tr class=og><td colspan=2>"+(gi+1)+". "+esc(g.t)+"</td><td>"+(s===""?"—":s)+" / "+g.max+"</td><td></td></tr>";
    g.items.forEach(function(q,j){var k=k0+j,v=r.sc[k];rows+="<tr><td>"+(k+1)+"</td><td class=oq>"+esc(q)+"</td><td><b>"+(v==null||v===""?"":v)+"</b></td><td class=oq>"+esc(r.cm[k]||"")+"</td></tr>"});
    k0+=g.items.length});
  return"<div class='pg opr'>"+head("ទម្រង់របាយការណ៍ថ្នាក់និទស្សន៍")+
   "<h4>ផ្នែកទី១ ៖ សាវតាទូទៅ</h4><table class='ct opi'><tbody>"+
    "<tr>"+cell("គ្រូបង្រៀននិទស្សន៍",tnm)+cell("អ្នកសង្កេត",onm)+cell("មុខវិជ្ជា",r.sub)+"</tr>"+
    "<tr>"+cell("ថ្នាក់",r.cl)+cell("កាលបរិច្ឆេទ","ថ្ងៃ"+DAYF[d.getDay()]+" "+kn(d.getDate())+" "+M[d.getMonth()]+" "+kn(d.getFullYear()))+cell("ម៉ោង",r.tm)+"</tr>"+
    "<tr>"+cell("បន្ទប់",r.rm)+cell("សិស្សសរុប (នាក់)",r.n)+cell("អវត្តមាន (នាក់)",r.ab)+"</tr>"+
    "<tr>"+cell("ជំពូកទី",r.ch)+cell("មេរៀនទី",r.ls)+cell("ខ្លឹមសារ",r.ct)+"</tr></tbody></table>"+
   "<h4>ផ្នែកទី២ ៖ លក្ខណៈវិនិច្ឆ័យការសង្កេត <span style='font-weight:400;font-size:9pt'>(០ = គ្មាន · ១ = មិនទាន់បានល្អ · ២–៤ = មធ្យម · ៥ = បានល្អប្រសើរ)</span></h4>"+
   "<table class='ct ops'><colgroup><col style='width:6%'><col style='width:52%'><col style='width:12%'><col style='width:30%'></colgroup><thead><tr><th>ល.រ</th><th>លក្ខណៈវិនិច្ឆ័យ</th><th>ពិន្ទុ (០–៥)</th><th>កំណត់ត្រា / យោបល់</th></tr></thead><tbody>"+rows+
   "<tr class=og><td colspan=2>សរុប</td><td>"+(T===""?"—":T)+" / 165</td><td>"+(T===""?"":(T/165*100).toFixed(1)+"% · និទ្ទេស៖ "+level(T/165))+"</td></tr></tbody></table>"+
   "<h4>ផ្នែកទី៣ ៖ កំណត់ហេតុនៃការសង្កេត</h4><table class='ct opn'><tbody>"+GL.map(function(l,j){return"<tr><th>"+l+"</th><td>"+esc(r.g[j]||"").replace(/\n/g,"<br>")+"</td></tr>"}).join("")+"</tbody></table>"+
   "<div class=sig><div>បានឃើញ និងឯកភាព<br><b>ជ.គណៈគ្រប់គ្រងសាលារៀនជំនាន់ថ្មី</b><br><br><br><br>&nbsp;</div><div>&nbsp;<br>គ្រូបង្រៀននិទស្សន៍<br><br><br><br><b>"+esc(tnm)+"</b></div><div><span style='white-space:nowrap'>រាជធានីភ្នំពេញ ថ្ងៃទី "+kn(d.getDate())+" ខែ "+M[d.getMonth()]+" ឆ្នាំ"+kn(d.getFullYear())+"</span><br>អ្នកសង្កេត<br><br><br><br><b>"+esc(onm)+"</b></div></div></div>";
}
function sumHTML(){
  return"<div class='pg opr osum'>"+head("របាយការណ៍សង្ខេបថ្នាក់និទស្សន៍")+"<table class='ct ost'>"+sumTable()+"</table>"+
   "<p style='font-size:9pt;margin:4px 0 0'>កម្រិតនិទ្ទេស (ភាគរយនៃ ១៦៥)៖ "+[0,1,2].map(function(k){return esc(OL[k])+" ≥ "+kn(rpt.th[k])+"%"}).join(" · ")+" · "+esc(OL[3])+" ក្រោម "+kn(rpt.th[2])+"%</p>"+
   wpFoot(who.id,who.name,"អ្នករៀបចំ")+"</div>";
}

function render(){
  [1,2,3].forEach(function(n){$("xv"+n).hidden=n!==xv});
  [].forEach.call(document.querySelectorAll("#xseg button"),function(b){b.setAttribute("aria-selected",+b.dataset.xv===xv)});
  if(xv===1)render1();if(xv===2)render2();if(xv===3)render3();
}

/* ---------- ព្រឹត្តិការណ៍ ---------- */
$("xseg").onclick=function(e){var b=e.target.closest("button");if(b){xv=+b.dataset.xv;redo()}};
$("xt").oninput=function(e){
  var p=e.target.dataset.x;if(!p)return;
  if(e.target.type==="date"&&!(e.target.value>="2000"))return;   /* កំពុងវាយកាលបរិច្ឆេទមិនទាន់ចប់ */
  var a=p.split("|"),msg=edit(+a[0],a[1],e.target.value);
  if(msg){alert(msg);redo();return}
  savX();
  if(e.target.tagName==="SELECT"||e.target.type==="date"){redo();if(a[1]==="t"||a[1]==="m")sync()}
  else $("xt")._h=null;
};
$("xt").onclick=$("x3h").onclick=function(e){
  var b=e.target.closest("button");if(!b)return;
  if(b.dataset.xnew!=null)create(+b.dataset.xnew);else if(b.dataset.xopen)open(b.dataset.xopen);else if(b.dataset.xdel)del(b.dataset.xdel);
};
$("xrl").onchange=function(e){
  var id=e.target.dataset.skip;if(id==null)return;
  if(!isAdm()){redo();return}
  var s=skipList().filter(function(x){return x!==id});if(e.target.checked)s.push(id);
  ex.skip=s;savX();redo();
};
$("xrl").onclick=function(e){if(e.target.closest("button[data-rot]"))rotateNow()};
$("xd").onchange=function(){
  if(!isAdm()){alert("មានតែអ្នកគ្រប់គ្រង (Admin) ទេដែលអាចប្ដូរការកំណត់ថ្ងៃប្រចាំខែ!");redo();return}
  var v=+this.value;resetDates(function(){ex.d=v});
};
$("xw").onchange=function(){
  if(!isAdm()){alert("មានតែអ្នកគ្រប់គ្រង (Admin) ទេដែលអាចប្ដូរសប្ដាហ៍!");redo();return}
  var v=+this.value;resetDates(function(){ex.w=v});
};
$("xy").onchange=function(){
  if(!isAdm()){alert("មានតែអ្នកគ្រប់គ្រង (Admin) ទេដែលអាចប្ដូរឆ្នាំ!");this.value=ex.y;return}
  ex.y=+this.value||2026;ex.r.forEach(function(r){r.dt=""});savX();redo();later();   /* ឆ្នាំថ្មី · របាយការណ៍ចាស់នៅក្នុងប្រវត្តិ */
};
$("xi").onchange=function(){cur=this.value;redo()};
$("xpv").onclick=$("xnx").onclick=function(){var V=ids();if(!V.length)return;var q=V.indexOf(cur),s=this.id==="xpv"?-1:1;cur=V[(q+s+V.length)%V.length];redo()};
$("xdel").onclick=function(){del(cur)};
$("xf").oninput=function(e){field(e.target)};
$("xf").onclick=function(e){
  var b=e.target.closest("button[data-rsc]");if(!b)return;
  var r=rpt.r[cur];if(!r)return;
  if(!canEd(r)){alert("មានតែអ្នកសង្កេតការណ៍ ឬ Admin · ប្រធាន · អនុប្រធាន ទេដែលអាចដាក់ពិន្ទុបាន!");return}
  var a=b.dataset.rsc.split("|"),k=+a[0],n=+a[1];
  r.sc[k]=r.sc[k]===n?null:n;[].forEach.call(b.parentNode.children,function(x){x.className=""});if(r.sc[k]===n)b.className="on";saveR();upd();
};
$("xyf").onchange=function(){yf=this.value;render3()};
$("xth").onchange=function(e){
  if(!isAdm()){alert("មានតែអ្នកគ្រប់គ្រង (Admin) ទេដែលអាចកែប្រែភាគរយនិទ្ទេស!");redo();return}
  var k=e.target.dataset.xth;if(k==null)return;rpt.th[+k]=+e.target.value||0;saveR();redo();
};
$("xpr").onclick=function(){if(!canSee(rpt.r[cur]))return;SCHX.fontsOk().then(function(){doPrint(printHTML(cur))})};
$("x3pr").onclick=function(){SCHX.fontsOk().then(function(){doPrint(sumHTML())})};

window.DEMO={render:render,later:later,sync:sync,eff:eff,
  payload:function(){return{r:jcl(rpt.r),th:rpt.th.slice()}},
  /* Restore = បញ្ចូលរួម៖ បន្ថែម/សរសេរជាន់របាយការណ៍ក្នុងឯកសារ · មិនលុបរបាយការណ៍ផ្សេង */
  restore:function(v){
    if(!v||!v.r||typeof v.r!=="object")return 0;var n=0;
    Object.keys(v.r).forEach(function(id){if(/^\d{4}-\d{2}_[A-Za-z0-9_-]{1,20}$/.test(id)&&v.r[id]&&typeof v.r[id]==="object"){rpt.r[id]=normR(jcl(v.r[id]),id);n++}});
    if(v.th)rpt.th=normTh(v.th);saveR();return n;
  }};
})();
