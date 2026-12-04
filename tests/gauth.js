/* 🧪 ចូល/ភ្ជាប់ Google (gauth.js)៖ គណនីមិនទាន់ភ្ជាប់ត្រូវលុប/ចាកចេញ មិនបើកកម្មវិធី · ដំណើរការ៖ jsc tests/gauth.js */
var bad=0,n=0;function ok(c,m){n++;if(!c){bad++;print("FAIL "+m)}}
function el(){return{hidden:true,disabled:false,textContent:"",kids:{},querySelector:function(s){return this.kids[s]||(this.kids[s]=el())}}}
var E,LOG,S,window=this,console={warn:function(){}},localStorage={d:{},setItem:function(k,v){this.d[k]=v},removeItem:function(k){delete this.d[k]},getItem:function(k){return this.d[k]}};
var document={querySelectorAll:function(){return[]}};
function $(i){return E[i]||(E[i]=el())}
var who=null,pfFor="";function notify(){LOG.push("notify")}function enterApp(u){LOG.push("enter:"+u.uid+(GAUTH.busy()?":busy":""))}
function user(uid,ps){return{uid:uid,providerData:ps.map(function(p){return{providerId:p,email:p+"@x.test"}}),reload:function(){LOG.push("reload");return Promise.resolve()}}}
function reset(o){E={};LOG=[];localStorage.d={};S=o||{};who=null}
function GP(){this.setCustomParameters=function(){}}
window.db={};
window.FB={auth:{currentUser:null},GoogleAuthProvider:GP,
  signInWithPopup:function(){LOG.push("popup:"+(GAUTH.busy()?"busy":"free"));return S.err?Promise.reject({code:S.err}):Promise.resolve({user:S.u})},
  linkWithPopup:function(u){if(S.err)return Promise.reject({code:S.err});u.providerData.push({providerId:"google.com",email:"g@x.test"});return Promise.resolve({user:u})},
  getAdditionalUserInfo:function(){return{isNewUser:!!S.isNew}},doc:function(a,b,c){return c},
  getDocFromServer:function(){LOG.push("read");return S.offline?Promise.reject({code:"unavailable"}):Promise.resolve({exists:function(){return!!S.profile}})},
  deleteUser:function(u){LOG.push("delete:"+u.uid);return Promise.resolve()},signOut:function(){LOG.push("signout");return Promise.resolve()},
  setRemember:function(r){LOG.push("remember:"+r);return Promise.resolve()}};
E={};LOG=[];
load("gauth.js");
function run(o,f){reset(o);var d=false;f().then(function(){d=true},function(e){print(e)});drainMicrotasks();ok(d,"settles")}
function has(x){return LOG.indexOf(x)>=0}
function entered(){return LOG.some(function(x){return x.indexOf("enter:")===0})}
var NO="គណនី Google នេះមិនទាន់បានភ្ជាប់";
/* គណនី Google ថ្មី */
run({u:user("new",["google.com"]),isNew:true},GAUTH.signIn);
ok(has("popup:busy"),"busy during popup");ok(has("delete:new")&&has("signout"),"new account deleted + signed out");
ok(!entered(),"new account never enters");ok($("gLoginMsg").textContent.indexOf(NO)===0&&!$("gLoginMsg").hidden,"Khmer refusal shown");ok(!GAUTH.busy(),"released");
/* គណនីចាស់គ្មាន profile ពី Google តែប៉ុណ្ណោះ → លុប · មានលេខសម្ងាត់ → ចាកចេញតែប៉ុណ្ណោះ */
run({u:user("orph",["google.com"])},GAUTH.signIn);ok(has("delete:orph")&&!entered(),"orphan deleted");
run({u:user("pwd",["password","google.com"])},GAUTH.signIn);ok(!has("delete:pwd")&&has("signout")&&!entered(),"password account without profile: sign out only");
/* ផ្ទៀងផ្ទាត់មិនបាន */
run({u:user("t",["password","google.com"]),offline:true},GAUTH.signIn);ok(!has("delete:t")&&has("signout")&&!entered(),"offline: blocked, not deleted");
/* គ្រូបានភ្ជាប់ */
run({u:user("t",["password","google.com"]),profile:true},function(){$("loginRem").checked=true;return GAUTH.signIn()});
ok(has("enter:t")&&!has("signout")&&!has("delete:t"),"linked teacher enters after release");ok(has("remember:true")&&localStorage.d.remUntil,"remember me kept");
run({err:"auth/popup-closed-by-user"},GAUTH.signIn);ok(!entered()&&!$("gLoginMsg").hidden&&!GAUTH.busy(),"popup closed");
/* reject() ពី goApp */
reset();ok(GAUTH.reject(user("p",["password"]))===false&&!LOG.length,"password user not handled");
reset();ok(GAUTH.reject(user("g",["google.com"]))===true,"google-only handled");drainMicrotasks();ok(has("delete:g"),"google-only removed");
/* ភ្ជាប់ */
function session(ps,o,role){reset(o);who={id:"T999",role:role||"member"};window.FB.auth.currentUser=user("me",ps)}
session(["password"]);GAUTH.paint();ok(!$("gLink").hidden&&!$("gLink").querySelector("[data-glink]").hidden,"offer when not linked");
GAUTH.link();drainMicrotasks();ok(!$("gLink").querySelector(".g-ok").hidden&&$("gLink").querySelector("[data-glink]").hidden,"success replaces button");
ok(!$("pfGoogle").querySelector(".g-badge").hidden,"profile badge");
session(["password","google.com"]);window.FB.auth.currentUser.uid="old";GAUTH.paint();ok($("gLink").hidden,"no banner when already linked");
session(["password"],{err:"auth/credential-already-in-use"});GAUTH.link();drainMicrotasks();
ok($("gLink").querySelector(".g-err").textContent.indexOf("ភ្ជាប់ជាមួយគណនីផ្សេង")>0&&!$("gLink").querySelector("[data-glink]").hidden,"already in use message, button stays");
session(["password"],{},"monitor");GAUTH.paint();ok($("gLink").hidden&&$("pfGoogle").hidden,"monitor sees nothing");
session(["password"]);pfFor="T001";GAUTH.paint();ok($("pfGoogle").hidden,"hidden on another teacher's profile");pfFor="";
print("gauth: "+n+" checks, bad "+bad);
