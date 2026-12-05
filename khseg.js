/* khseg.js — បំបែកពាក្យខ្មែរតាមវចនានុក្រម (ស្រាល) · ដាក់ ZWSP (U+200B) ត្រឹមចន្លោះពាក្យដែលស្គាល់ទាំងសងខាងប៉ុណ្ណោះ
   - មិនកាត់កណ្ដាលពាក្យ · មិនកាត់មុនស្រៈ/ជើង/សញ្ញា · មិនកាត់ក្រោយ ្ (coeng) · ផ្នែកដែលមិនស្គាល់ទុកនៅដដែល
   - KHSEG.text(s) → string · KHSEG.html(h) → HTML string (កែតែ text node; រំលង script/style/textarea) · KHSEG.add([…]) បន្ថែមពាក្យ
   - ប្រើក្នុង script.js realPrint/savePdf (ឯកសារបោះពុម្ពរដ្ឋបាល) */
(function(){
  var W=("លោកគ្រូ អ្នកគ្រូ គ្រូ សិស្ស សាលា សាលារៀន វិទ្យាល័យ បឹងត្របែក ថ្នាក់ មេរៀន កិច្ចតែងការ បង្រៀន រៀន ការងារ របាយការណ៍ រដ្ឋបាល គណៈគ្រប់គ្រង គណៈកម្មការ ប្រធាន អនុប្រធាន ក្រុម បច្ចេកទេស ក្រុមបច្ចេកទេស សមាជិក អ្នករៀបចំ អ្នកកត់ត្រា ហត្ថលេខា ឈ្មោះ ឯកភាព ត្រួតពិនិត្យ បានឃើញ និង ឬ ដែល ក្នុង នៃ របស់ ជា ការ ពី ដល់ ទៅ មាន គឺ ត្រូវ អាច ដោយ តាម ចំពោះ ក៏ ទាំង ទាំងអស់ ផ្សេង ផ្សេងៗ ឯកសារ សង្គ្រាម ប្រជុំ កិច្ចប្រជុំ កំណត់ហេតុ របៀបវារៈ អង្គប្រជុំ សន្និសីទ វគ្គ បំប៉ន សមត្ថភាព កិច្ចសន្យា ផ្ទាល់ខ្លួន ប្រចាំខែ ប្រចាំឆ្នាំ ប្រចាំសប្ដាហ៍ ប្រចាំថ្ងៃ ឆមាស ឆ្នាំសិក្សា ខែ ថ្ងៃ ឆ្នាំ សប្ដាហ៍ ម៉ោង នាទី វិភាគ កាលវិភាគ តារាង តារាងម៉ោង ម៉ោងបង្រៀន វត្តមាន អវត្តមាន ចូលរួម សកម្មភាព ភារកិច្ច តួនាទី លទ្ធផល ពិន្ទុ ពិន្ទុសរុប មធ្យមភាគ ចំណាត់ថ្នាក់ មុខវិជ្ជា គណិតវិទ្យា លេខ ចំនួន ចំនួនពិត ចំនួនកុំផ្លិច សមីការ វិសមីការ អនុគមន៍ ដេរីវេ អាំងតេក្រាល លីមីត ស៊ីត ស្វ៊ីត ស្វ័យគុណ ឫស ឫសការេ ពហុធា ប្រភាគ សនិទាន អសនិទាន សំណុំ តក្កវិទ្យា ត្រីកោណមាត្រ ត្រីកោណ ចតុកោណ ពហុកោណ រង្វង់ មុំ បន្ទាត់ ចំណុច យន្តហោះ ធរណីមាត្រ ក្រាហ្វិក ក្រាប ក្រឡាផ្ទៃ បរិមាត្រ មាឌ ផ្ទៃក្រឡា ស្ថិតិ ប្រូបាប៊ីលីតេ ប្រូបាប ការវិភាគ វិញ្ញាសា ប្រឡង តេស្ត លំហាត់ ចម្លើយ សំណួរ ដំណោះស្រាយ ឧទាហរណ៍ និយមន័យ ទ្រឹស្តីបទ រូបមន្ត លក្ខណៈ លក្ខខណ្ឌ គោលបំណង វត្ថុបំណង ចំណេះដឹង បំណិន ចរិយា សម្ភារ ឧបទេស វិធី បង្រៀនវិធី ដំណើរការ ជំហាន សិក្សា ហ្វឹកហាត់ បោះពុម្ព ទំព័រ ព្រះរាជាណាចក្រ កម្ពុជា ជាតិ សាសនា ព្រះមហាក្សត្រ រាជធានី ភ្នំពេញ ខេត្ត បាត់ដំបង ក្រសួង អប់រំ យុវជន កីឡា សាលារៀនជំនាន់ថ្មី កម្មវិធី កម្មវិធីសិក្សា គោលការណ៍ គោលនយោបាយ ការអនុវត្ត អនុវត្ត ការសិក្សា ការបង្រៀន ការរៀន ការវាយតម្លៃ វាយតម្លៃ ការត្រួតពិនិត្យ សង្ខេប ទូទៅ ជាក់លាក់ ពិសេស សំខាន់ ចាំបាច់ ត្រឹមត្រូវ ខុស ត្រូវ ល្អ ល្អប្រសើរ មធ្យម ខ្សោយ ខ្លាំង ពិបាក ងាយ ថ្មី ចាស់ ធំ តូច ច្រើន តិច ទាំងពីរ នីមួយៗ ម្នាក់ ជាមួយ ជាមួយនឹង ឬក៏ ប៉ុន្តែ ហើយ ពេល ពេលវេលា ទី កន្លែង ទីតាំង ចាប់ផ្ដើម បញ្ចប់ បន្ត បន្ទាប់ មុន ក្រោយ ខាងលើ ខាងក្រោម ឆ្វេង ស្ដាំ កណ្ដាល ដំបូង ចុងក្រោយ សរុប សរុបមក ចំនួនសិស្ស សិស្សានុសិស្ស ស្រី ប្រុស អាយុ ភេទ លេខរៀង ល.រ កាលបរិច្ឆេទ បរិយាយ ភាគីពាក់ព័ន្ធ ពាក់ព័ន្ធ អ្នក អ្នកធ្វើរបាយការណ៍ ធ្វើ បង្កើត រៀបចំ រៀបចំកម្មវិធី ប្រើប្រាស់ ការប្រើប្រាស់ បញ្ជី បញ្ជីឈ្មោះ ទិន្នន័យ ព័ត៌មាន ពិនិត្យ ផ្ទៀងផ្ទាត់ បញ្ជាក់ ណែនាំ អនុញ្ញាត យល់ព្រម ឯកភាពយល់ព្រម កំណត់ ចំណាំ សម្គាល់ ផ្សេងទៀត").split(/\s+/);
  var D={},MX=1;
  function add(a){for(var i=0;i<a.length;i++){var w=a[i];if(w){D[w]=1;if(w.length>MX)MX=w.length}}}
  add(W);
  /* កូដ​ស្តង់ដារ៖ ព្យញ្ជនៈ + ស្រៈឯករាជ្យ = ចាប់ផ្ដើមពាក្យបាន · U+17D2 = coeng */
  function st(c){return c>=0x1780&&c<=0x17B3}
  function isK(c){return c>=0x1780&&c<=0x17FF}
  function seg(run){
    var n=run.length,cost=new Array(n+1),nx=new Array(n+1),kn=new Array(n+1),i,j,w,b,t;
    cost[n]=0;
    for(i=n-1;i>=0;i--){
      cost[i]=1e9;
      if(!(st(run.charCodeAt(i))&&(i===0||run.charCodeAt(i-1)!==0x17D2))){continue}
      for(j=Math.min(n,i+MX);j>i;j--){
        w=run.slice(i,j);
        if(D[w]===1&&cost[j]<1e9){t=cost[j]+1;if(t<cost[i]){cost[i]=t;nx[i]=j;kn[i]=1}}
      }
      /* ផ្នែកមិនស្គាល់៖ ឆ្លងទៅចំណុចចាប់ផ្ដើមបន្ទាប់ (ទោសធ្ងន់) */
      for(j=i+1;j<=n;j++){
        if(j<n&&!(st(run.charCodeAt(j))&&run.charCodeAt(j-1)!==0x17D2))continue;
        if(cost[j]<1e9){t=cost[j]+50;if(t<cost[i]){cost[i]=t;nx[i]=j;kn[i]=0}}
        break;
      }
    }
    if(cost[0]>=1e9)return {};
    var br={},prevK=false;i=0;
    while(i<n){j=nx[i];b=kn[i];if(prevK&&b)br[i]=1;prevK=!!b;i=j}
    return br;
  }
  /* ព្រំដែនពាក្យរបស់ browser (ICU, Intl.Segmenter km) — html2canvas (PDF) មិនស្គាល់ការបំបែកពាក្យខ្មែររបស់ browser ហើយកាត់តាមតួអក្សរ
     (ដ|ែល · ោយ · ៀន) → ដាក់ ZWSP គ្រប់ព្រំដែនទាំងនោះ ដើម្បីឱ្យ chunk នីមួយៗ = ពាក្យមួយ */
  var SG=null;try{if(window.Intl&&Intl.Segmenter)SG=new Intl.Segmenter("km",{granularity:"word"})}catch(e){}
  function icu(run,br){
    if(!SG)return;
    var it=SG.segment(run)[Symbol.iterator](),r;
    while(!(r=it.next()).done){var x=r.value.index;if(x>0&&st(run.charCodeAt(x))&&run.charCodeAt(x-1)!==0x17D2)br[x]=1}
  }
  function mark(run){
    var br=seg(run),o="",last=0,k,idx=[];
    icu(run,br);
    for(k in br)idx.push(+k);idx.sort(function(a,b){return a-b});
    for(k=0;k<idx.length;k++){o+=run.slice(last,idx[k])+"\u200B";last=idx[k]}
    return o+run.slice(last);
  }
  function text(s){
    s=String(s==null?"":s);if(s.length<2||s.indexOf("\u200B")>=0)return s;
    return s.replace(/[\u1780-\u17FF]{2,}/g,mark);
  }
  /* boxes=true (PDF/html2canvas)៖ ZWSP ធ្វើឱ្យ html2canvas គូរអក្សរជាន់គ្នា → រុំពាក្យនីមួយៗក្នុង <span inline-block> (ចំណុចបំបែកបន្ទាត់ = រវាង span) */
  function html(h,boxes){
    var t=document.createElement("template");t.innerHTML=h;
    var w=document.createTreeWalker(t.content,NodeFilter.SHOW_TEXT,null),a=[],n;
    while((n=w.nextNode()))a.push(n);
    a.forEach(function(x){
      var p=x.parentNode,tg=p&&p.nodeName;
      if(tg==="SCRIPT"||tg==="STYLE"||tg==="TEXTAREA")return;
      if(p&&p.namespaceURI==="http://www.w3.org/2000/svg")return;   /* <span> ក្នុង <text> ធ្វើឱ្យអក្សរធ្លាក់ចេញពីរូប */
      var v=x.nodeValue,r=text(v);
      if(!boxes){if(r!==v)x.nodeValue=r;return}
      if(r.indexOf("\u200B")<0||!/[\u1780-\u17FF]/.test(r))return;   /* ZWSP តែឯង (KaTeX .vlist-s កំណត់បន្ទាត់គោលប្រភាគ/លីមីត) មិនត្រូវលុប — Safari រុញរូបមន្តខុសកន្លែង */
      var f=document.createDocumentFragment(),last=0,re=/[\u1780-\u17FF\u200B]+/g,m;
      function put(tx){if(tx)f.appendChild(document.createTextNode(tx))}
      while((m=re.exec(r))){
        put(r.slice(last,m.index));last=re.lastIndex;
        m[0].split("\u200B").forEach(function(wd){if(!wd)return;var sp=document.createElement("span");sp.style.display="inline-block";sp.textContent=wd;f.appendChild(sp)});
      }
      put(r.slice(last));p.replaceChild(f,x);
    });
    return t.innerHTML;
  }
  window.KHSEG={text:text,html:html,add:add,_dict:D};
})();
