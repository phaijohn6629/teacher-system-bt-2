/* 🧪 ម៉ាស៊ីនគិតលេខ (calc.js)៖ ម៉ាស៊ីនគណនា · DEG/RAD · កំហុស · ទង់ calc របស់គ្រូ · ដំណើរការ៖ jsc tests/calc.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
var window=this;eval(read("calc.js"));
var C=window.CALC;
function ev(s,o){return C.evaluate(s,o)}
function val(s,want,o,m){var r=ev(s,o);n++;if(!r.ok||r.text!==want){bad++;print("FAIL "+s+" → "+(r.ok?r.text:"err:"+r.err)+" want "+want)}}
function err(s,code,o){var r=ev(s,o);n++;if(r.ok||r.err!==code){bad++;print("FAIL "+s+" → "+(r.ok?r.text:r.err)+" want err "+code)}}

/* ១ លំដាប់ប្រមាណវិធី */
val("2+3×4","14");val("(2+3)×4","20");val("10-4-3","3");val("2^3^2","512");val("-2^2","-4");val("(-2)^2","4");val("2^-1","0.5");
val("100÷4÷5","5");val("2×-3","-6");val("7-(-2)","9");val("1+2×3^2","19");val("6÷2(1+2)","9");val("2π","6.28318530718");
val("3(4+1)","15");val("5%","0.05");val("50×10%","5");val("3²+4²","25");val("2^(1+1)","4");err("12+","syntax");err("","empty");err("2++","syntax");err("(1+2))","syntax");err("1.2.3","syntax");err("abc","syntax");err("*3","syntax");
val("(1+2","3");val("2×(3+4","14");                       /* ")" ខ្វះនៅចុង → បិទស្វ័យប្រវត្តិ */
val("០.៥+១","1.5");val("1,5+1","2.5");val("1/4","0.25");val("1−2","-1");
/* ២ ខ្ទង់ floating-point */
val("0.1+0.2","0.3");val("0.3-0.1","0.2");val("1.1×1.1","1.21");val("4.35×100","435");
/* ៣ DEG */
val("sin(30)","0.5");val("sin(90)","1");val("sin(180)","0");val("sin(360)","0");val("cos(60)","0.5");val("cos(90)","0");val("cos(180)","-1");
val("tan(45)","1");val("tan(0)","0");val("tan(180)","0");val("sin(-30)","-0.5");val("sin(390)","0.5");val("cos(270)","0");
val("sin(45)","0.707106781187");val("tan(60)","1.73205080757");val("2sin(30)+1","2");val("sin(30)²","0.25");
err("tan(90)","domain");err("tan(270)","domain");
val("asin(0.5)","30");val("acos(0.5)","60");val("atan(1)","45");val("acos(0)","90");err("asin(2)","domain");err("acos(-1.5)","domain");
/* ៤ RAD */
var R={deg:false};
val("sin(π)","0",R);val("cos(π)","-1",R);val("sin(π÷2)","1",R);val("cos(π÷2)","0",R);val("tan(π÷4)","1",R);val("sin(π÷6)","0.5",R);val("sin(2π)","0",R);
err("tan(π÷2)","domain",R);val("atan(1)","0.785398163397",R);val("asin(1)","1.57079632679",R);val("sin(30)","-0.988031624093",R);
/* ៥ log · ln · e · √ */
val("log(100)","2");val("log(1000)","3");val("log(0.001)","-3");val("log(2)","0.301029995664");val("ln(e)","1");val("ln(1)","0");val("ln(10)","2.30258509299");
val("e","2.71828182846");val("e^(1)","2.71828182846");val("e^(0)","1");val("e^(2)","7.38905609893");val("ln(e^(3))","3");val("log(10^5)","5");
err("log(0)","domain");err("log(-1)","domain");err("ln(0)","domain");err("ln(-5)","domain");
val("√(16)","4");val("√9","3");val("√(2)","1.41421356237");val("√(4)+√(9)","5");val("2√(9)","6");val("√(0)","0");err("√(-4)","domain");val("√(16)²","16");
/* ៦ x! · x² · xʸ · % */
val("0!","1");val("1!","1");val("5!","120");val("10!","3628800");val("3!+2!","8");val("(2+3)!","120");val("170!","7.25741561531×10^306");
err("171!","overflow");err("(-3)!","domain");err("2.5!","domain");val("2^3!","64");
val("2^10","1024");val("9^0.5","3");val("8^(1÷3)","2");val("0^5","0");err("0^0","domain");err("0^-1","div0");err("(-8)^(1÷3)","domain");val("5²","25");val("(-5)²","25");val("1.5²","2.25");
/* ៧ ចែកនឹងសូន្យ */
err("1÷0","div0");err("5÷(3-3)","div0");err("0÷0","div0");val("0÷5","0");
/* ៨ លេខធំ/តូច */
val("2^70","1.18059162072×10^21");val("10^12","1×10^12");val("999999999999","999999999999");val("0.000001","0.000001");val("0.0000001","1×10^-7");val("1÷3","0.333333333333");
val("123456789×987654321","1.21932631113×10^17");err("10^400","overflow");err("9^9^9","overflow");
/* ៩ Ans (UI៖ លទ្ធផលបន្ទាប់ពី = មិនត្រូវគណនាឡើងវិញដោយ Ans ថ្មី) */
ok(/paint\(true,null,r\)/.test(read("calc.js")),"paint(final) ប្រើលទ្ធផលទើបគណនា");
val("Ans+1","6",{ans:5});val("Ans×2","0");val("2Ans","20",{ans:10});
/* ១០ ឧទាហរណ៍ថ្នាក់ទី ៩–១២ */
val("sin(30)+cos(60)","1");val("√(3²+4²)","5");val("log(8)÷log(2)","3");val("ln(e^(2))÷2","1");val("(1+0.05)^10","1.62889462678");
/* ១១ ត្រីកោណមាត្រពិសេសគ្រប់មុំ 0..360 ជំហាន 15 (DEG) ត្រូវតម្លៃពិត */
for(var a=0;a<=360;a+=15){var rs=ev("sin("+a+")"),want=Math.sin(a*Math.PI/180);ok(rs.ok&&Math.abs(rs.value-want)<1e-12,"sin "+a);var rc=ev("cos("+a+")"),wc=Math.cos(a*Math.PI/180);ok(rc.ok&&Math.abs(rc.value-wc)<1e-12,"cos "+a)}
/* ១២ គ្មាន eval · កូដឆ្មាញ់ត្រូវបដិសេធ */
err("alert(1)","syntax");err("1;2","syntax");err("process","syntax");err("constructor","syntax");err("this","syntax");err("2**3","syntax");
ok(!/\beval\s*\(|new\s+Function/.test(read("calc.js").replace(/\/\*[\s\S]*?\*\//g,"")),"calc.js មិនប្រើ eval/Function");

/* ១៣ ទង់ calc របស់គ្រូ */
ok(C.allowed(null)===true,"គ្មានថ្នាក់ (ហាត់ម្នាក់ឯង) → បើក");ok(C.allowed(undefined)===true,"undefined → បើក");
ok(C.allowed({cls:"12A"})===true,"តំណចាស់គ្មានវាល calc → បើក");ok(C.allowed({calc:true})===true,"calc:true → បើក");
ok(C.allowed({calc:false})===false,"calc:false → បិទ");ok(C.allowed({calc:0})===true,"តម្លៃមិនមែន false ច្បាស់លាស់ → បើក");ok(C.allowed({calc:"false"})===true,"string 'false' → បើក (មានតែ boolean false)");
/* ១៤ ទង់ឆ្លងកាត់ practice.js (ចងចាំក្នុងឧបករណ៍ · ភ្ជាប់វិញពេលគ្មានអ៊ីនធឺណិត) */
var src=read("practice.js"),qz=read("quiz.js"),html=read("practice.html");
ok(/guest:c\.guest===true,calc:c\.calc!==false/.test(src),"clAdopt ចងចាំ calc");
ok(/guest:cc\.guest===true,calc:cc\.calc!==false/.test(src),"clFail (offline) ស្ដារ calc");
ok(/function clStatus\(\)\{\s*calcSync\(\)/.test(src),"clStatus ហៅ calcSync");
ok(/CALC\.sync\(CALC\.allowed\(CL\.cls\)\)/.test(src),"calcSync ប្រើ CALC.allowed(CL.cls)");
ok(/CALC\.mount\(\{en:EN\}\)/.test(src),"practice.js mount ម៉ាស៊ីន");
ok(/data-qa=pccl/.test(qz)&&/updateDoc\(FB\.doc\(db,"pcls",p\.id\),\{calc:cv\}\)/.test(qz),"quiz.js មានប៊ូតុងគ្រូ + សរសេរ calc");
ok(/អនុញ្ញាតម៉ាស៊ីនគិតលេខ/.test(qz),"ស្លាកខ្មែរ");
ok(/p\.calc===false\?/.test(qz),"តំណចាស់ (គ្មាន calc) បង្ហាញជា «បើក»");
ok(/calc\.css\?v=\d+/.test(html)&&/calc\.js\?v=\d+/.test(html),"practice.html ផ្ទុក calc.js/css");
ok(html.indexOf("calc.js")<html.indexOf("PX.start()"),"calc.js ផ្ទុកមុន PX.start");
print("calc: "+n+" checks, bad "+bad);
