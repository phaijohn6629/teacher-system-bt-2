/* 🧪 អថេរសកលជាន់គ្នា៖ ឯកសារ JS ផ្សេង មិនត្រូវសរសេរជាន់ឈ្មោះកម្រិតកំពូលរបស់ script.js (ឧ. window.TM ក្នុង teachmethods.js
   ធ្លាប់ជាន់បញ្ជីម៉ោង TM → តារាងថ្នាក់និទស្សន៍ និងសង្កេតថ្នាក់ទទេ) + តម្រងខែ និងជួរឈរលទ្ធផលសង្កេត · ដំណើរការ៖ jsc tests/globals.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
/* ស្កេនតួកូដ៖ រំលង comment · string · regex → បញ្ជីឈ្មោះដែលប្រកាសនៅជម្រៅ 0 (var/let/const/function) និងការផ្ដល់តម្លៃ window.X / root.X */
function lex(s){var t=[],i=0,L=s.length,m,re=/[A-Za-z_$\u0080-\uffff][\w$\u0080-\uffff]*|\d[\w.]*|===|!==|==|!=|<=|>=|=>|\+\+|--|&&|\|\||[+\-*\/%&|^]=|\S/y;
  function regexOk(){if(!t.length)return true;var p=t[t.length-1];return/^(return|typeof|case|in|of|delete|void|throw|new|else|do)$/.test(p)||!/^([\w$\u0080-\uffff"].*|\)|\]|\})$/.test(p)}
  while(i<L){var c=s[i];
    if(/\s/.test(c)){i++;continue}
    if(c==="/"&&s[i+1]==="/"){var e=s.indexOf("\n",i);i=e<0?L:e;continue}
    if(c==="/"&&s[i+1]==="*"){i=s.indexOf("*/",i+2)+2;continue}
    if(c==='"'||c==="'"||c==="`"){for(i++;i<L&&s[i]!==c;i++)if(s[i]==="\\")i++;i++;t.push('"');continue}
    if(c==="/"&&regexOk()){var cl=false;for(i++;i<L;i++){var d=s[i];if(d==="\\")i++;else if(d==="[")cl=true;else if(d==="]")cl=false;else if(d==="/"&&!cl)break}i++;while(i<L&&/[a-z]/.test(s[i]))i++;t.push('"');continue}
    re.lastIndex=i;m=re.exec(s);t.push(m[0]);i=re.lastIndex}
  return t}
function scan(s){var t=lex(s),dep=0,vars=[],fns=[],win=[];
  for(var i=0;i<t.length;i++){var x=t[i];
    if(x==="{"||x==="("||x==="[")dep++;else if(x==="}"||x===")"||x==="]")dep--;
    if((x==="window"||x==="root")&&t[i+1]==="."&&t[i+3]==="=")win.push(t[i+2]);
    if(dep!==0)continue;
    if(x==="function"&&t[i+1]!=="(")fns.push(t[i+1]);
    if(x==="var"||x==="let"||x==="const"){var d=0,want=true;
      for(var j=i+1;j<t.length;j++){var y=t[j];
        if(want){vars.push(y);want=false;continue}
        if(y==="{"||y==="("||y==="[")d++;else if(y==="}"||y===")"||y==="]"){if(!d)break;d--}
        else if(!d&&y===",")want=true;else if(!d&&(y===";"||y==="var"||y==="function"))break}}}
  return{dep:dep,vars:vars,fns:fns,win:win}}
var S=read("script.js"),core=scan(S);
ok(core.dep===0,"script.js scanned to depth 0 (got "+core.dep+")");
["TM","XM","DY","OC","OL","CL","MAP","data","ex","ob","om","who","sy"].forEach(function(k){ok(core.vars.indexOf(k)>=0,"scanner sees script.js var "+k)});
/* ឯកសារដែលទំព័រ index.html ផ្ទុក (ថេរ + lazy + កិច្ចតែងការ) */
var H=read("index.html"),files={},m,r1=/<script[^>]*\ssrc="([\w\-]+\.js)\?v=\d+"/g,r2=/"([\w\-]+\.js)\?v=\d+"/g;
while((m=r1.exec(H)))files[m[1]]=1;while((m=r2.exec(S)))files[m[1]]=1;delete files["script.js"];
ok(files["teachmethods.js"]&&files["monitor.js"]&&files["sched.js"],"file list found");
var WRAP={"monitor.js":["push","startSync","renderP"],"att.js":["renderP"]};   /* ការរុំអនុគមន៍ដោយចេតនា */
Object.keys(files).forEach(function(f){var x=scan(read(f)),al=WRAP[f]||[];
  x.win.concat(x.vars,x.fns).forEach(function(k){
    if(core.vars.indexOf(k)>=0)ok(false,f+" overwrites script.js variable «"+k+"»");
    else if(core.fns.indexOf(k)>=0&&al.indexOf(k)<0)ok(false,f+" overwrites script.js function «"+k+"»")});
  ok(true,f)});
/* ស្កេនរកឃើញកំហុសចាស់ពិត */
ok(scan("(function(){window.TM={a:/x{/,b:'}'};})();").win[0]==="TM","detects window.TM inside IIFE");
/* តម្រងខែ + ជួរឈរលទ្ធផលសង្កេត */
var XM=[11,12,1,2,3,4,5,6,7,8,9,10],a=S.indexOf("function obsMonthIdx"),b=S.indexOf("function defO()");eval(S.slice(a,b));
[[11,0],[12,1],[1,2],[7,8],[8,-1],[9,-1],[10,-1]].forEach(function(p){ok(obsMonthIdx(p[0])===p[1],"month "+p[0]+" → "+p[1])});
ok(S.indexOf('t+"/165 · <b>"+lvl(t/165)+"</b>"')>0,"result column shows grade level");
print("globals: checks "+n+" bad "+bad);
