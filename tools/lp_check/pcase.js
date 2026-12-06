window.addEventListener("load",function(){renderLp();setTimeout(function(){
 var h=decodeURIComponent(location.hash.slice(1)).split("@"),c=h[0].split("+"),d=h[1]||"45";
 Object.keys(LP_DB).forEach(function(x){lessonPlanDB[x]=LP_DB[x]});var CJ=window.LPCASES;Object.keys((CJ&&CJ.alias)||{}).forEach(function(k){lessonPlanDB[k]=LP_DB[CJ.alias[k]]});
 var m=/^(\d+)_(\d+)#/.exec(c[0]);$("lpG").value=m[1];lpLessons();$("lpL").value=m[2];lpSubs();lpTreeSet(c.map(function(x){return x.split("#")[1]}));$("lpDu").value=d;lpDur();lpGenDo();lpPaginate();
 /* រង់ចាំពុម្ពអក្សរ KaTeX/ខ្មែរ ផ្ទុកចប់ មុនវាស់ឡើងវិញ ហើយបោះពុម្ព (ដូចអ្នកប្រើពិត) */
 (document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){setTimeout(function(){lpPaginate();setTimeout(function(){lpPaginate();document.title="SHEETS="+document.querySelectorAll(".lp-sheet").length;lpPrintMark()},1500)},3000)});
},1500)});
