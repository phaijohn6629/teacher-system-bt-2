window.addEventListener("load",function(){renderLp();setTimeout(function(){
 var h=decodeURIComponent(location.hash.slice(1)).split("@"),c=h[0].split("+"),d=h[1]||"45";
 Object.keys(LP_DB).forEach(function(x){lessonPlanDB[x]=LP_DB[x]});
 var m=/^(\d+)_(\d+)#/.exec(c[0]);$("lpG").value=m[1];lpLessons();$("lpL").value=m[2];lpSubs();lpTreeSet(c.map(function(x){return x.split("#")[1]}));$("lpDu").value=d;lpDur();lpGenDo();lpPaginate();
 document.title="SHEETS="+document.querySelectorAll(".lp-sheet").length;
 lpPrintMark();
},1500)});
