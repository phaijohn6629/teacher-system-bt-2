window.addEventListener("load",function(){
 var CJ=window.LPCASES,CASES=Array.isArray(CJ)?CJ:(CJ&&CJ.cases)||[["12_11#3"]],ALIAS=(CJ&&CJ.alias)||{}; /* alias ៖ {"12_32#3":"12_32#_marginal"} សម្រាប់ផែនការដែលមិនបានភ្ជាប់ចំណុចរង */
 var only=(location.hash||"").slice(1); if(only)CASES=CASES.filter(function(c){return c.join("+")===only});
 renderLp();
 window.LP_DB&&Object.keys(LP_DB).forEach(function(k){lessonPlanDB[k]=LP_DB[k]});Object.keys(ALIAS).forEach(function(k){lessonPlanDB[k]=LP_DB[ALIAS[k]]});
 var jobs=[];CASES.forEach(function(c){(c.length>1?[90]:[45,90]).forEach(function(d){jobs.push([c,d])})});
 var out=[],ji=0;
 function brSplit(root){var n=0,tot=0;[].forEach.call(root.querySelectorAll("br"),function(b){var p=b.previousSibling,q=b.nextSibling;
   if(!p||!q||p.nodeType!==3||q.nodeType!==3)return;var a=p.nodeValue,c=q.nodeValue;if(!/[ក-៿]/.test(a.slice(-1)+c.charAt(0)))return;tot++;
   if(/[ា-៑៓៝]/.test(c.charAt(0))||/្$/.test(a)||/^្/.test(c))n++});return[n,tot]}
 function misal(sheets){var bad=0,empty=0;sheets.forEach(function(s,si){[].forEach.call(s.querySelectorAll(".lp-tb tr.lp-rk,.lp-tb tr.lp-rp,.lp-tb tr.lp-rt"),function(tr){if(tr.classList.contains("lp-cont")||(si>0&&!tr.previousElementSibling&&!tr.classList.contains("lp-rk")))return;var tds=tr.children;if(tds.length!==3){bad++;return}
    [].forEach.call(tds,function(td){if(!td.textContent.replace(/[​\s]/g,"").length&&!td.querySelector("svg,img")){empty++;(window.EMP=window.EMP||[]).push(tr.className+"|"+[].map.call(tr.children,function(x){return x.textContent.slice(0,30)}).join(" // "))}});
    var tops=[].map.call(tds,function(td){var f=td.firstElementChild;return f?Math.round(f.getBoundingClientRect().top):null}).filter(function(x){return x!==null});
    if(tops.length>1&&Math.max.apply(0,tops)-Math.min.apply(0,tops)>2)bad++})});return[bad,empty]}
 function one(c,d,done){
  var m=/^(\d+)_(\d+)#/.exec(c[0]);var r={k:c.join("+"),d:d};
  $("lpG").value=m[1];lpLessons();$("lpL").value=m[2];lpSubs();
  var ok=lpTreeSet(c.map(function(x){return x.split("#")[1]}));if(!ok){r.err="nosub";return done(r)}
  $("lpDu").value=String(d);lpDur();lpGenDo();lpPaginate();
  var sh=[].slice.call(document.querySelectorAll(".lp-sheet"));r.sheets=sh.length;r.cut=0;r.kerr=document.querySelectorAll(".lp-sheet .katex-error").length;r.txt=($("lpSt").textContent||"").slice(0,60);
  sh.forEach(function(s){var bd=s.querySelector(".lp-shb");if(bd.scrollHeight>bd.clientHeight+1)r.cut++});
  var ma=misal(sh);r.misal=ma[0];r.empty=ma[1];
  r.emp=(window.EMP||[]).slice(-3);window.EMP=[];r.sq=(JSON.stringify(c.map(function(x){return lessonPlanDB[x]})).match(/\\\\square/g)||[]).length;
  /* PDF clone */
  var hold=document.createElement("div");hold.className="pdfhold";document.body.appendChild(hold);
  var P=sh.map(function(s){return lpPdfPage(s,hold)});
  Promise.all([].map.call(hold.querySelectorAll("svg"),lpSvgPng)).then(function(){
    r.fit=P.map(lpPdfFit);r.pcut=0;P.forEach(function(p){var bd=p.querySelector(".lp-shb");if(bd.scrollHeight>bd.clientHeight+1)r.pcut++});
    r.pages=P.length;var b=brSplit(hold);r.split=b[0];r.brs=b[1];r.pk=hold.querySelectorAll(".katex-error").length;
    hold.remove();done(r)});
 }
 function next(){
  if(ji>=jobs.length){var pre=document.createElement("pre");pre.id="out";pre.textContent=JSON.stringify({errs:errs,out:out});document.body.appendChild(pre);document.title="DONE "+out.length;return}
  var j=jobs[ji++];document.title="RUN "+ji;
  try{one(j[0],j[1],function(r){out.push(r);setTimeout(next,0)})}catch(e){out.push({k:j[0].join("+"),d:j[1],err:String(e).slice(0,120)});setTimeout(next,0)}
 }
 setTimeout(next,2500);
});
