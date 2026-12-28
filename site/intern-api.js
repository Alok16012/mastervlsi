/* Free internship: talks to the server address in config.js (INTERN_API, or FORM_API if that is empty).
   Without an address the page tells people to call the office. In the preview a sample server runs inside the browser. */
window.MVI=(()=>{
const C=window.MV||{},URL_=C.INTERN_API||C.FORM_API||'',SAMPLE=!URL_&&!!C.sample;
const mem={},keep={get:k=>{try{return localStorage.getItem(k)}catch{return mem[k]||null}},set:(k,v)=>{mem[k]=v;try{localStorage.setItem(k,v)}catch{}},del:k=>{delete mem[k];try{localStorage.removeItem(k)}catch{}}};
const mob=v=>String(v||'').replace(/[\s-]/g,'').replace(/^\+?91(?=\d{10}$)/,'');
const pass=(n,m)=>String(n).toLowerCase().replace(/[^a-z]/g,'').slice(0,4)+mob(m).slice(-4);
const day=t=>new Date(t).toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'}),nice=t=>new Date(t).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'long',year:'numeric'});
const N=VIDEOS.internshipClasses.length;
/* ---- sample server, only in the preview ---- */
const db=()=>JSON.parse(keep.get('mv-sample')||'{}'),put=d=>keep.set('mv-sample',JSON.stringify(d)),now=()=>Date.now()+Number(keep.get('mv-shift')||0);
const me=v=>{const d=v.done,full=d.length>=N;return{...v,pw:undefined,mobile:undefined,total:N,complete:full,over:!v.profile&&now()>v.ends,open:!!v.profile&&!full&&(!d.length||day(d[d.length-1])!==day(now()))}};
const fake=o=>{const d=db(),a=o.intern;
if(a==='start'){const m=mob(o.mobile);if(d[m])return{ok:false,have:true};const r=crypto.getRandomValues(new Uint8Array(6)),A='ABCDEFGHJKMNPQRSTUVWXYZ23456789';d[m]={no:'TEST-'+new Date().getFullYear()+'-'+[...r].map(x=>A[x%31]).join(''),name:o.name,usn:o.usn,college:o.college,cplace:o.cplace,course:o.course,sem:o.sem,start:now(),ends:now()+864e5,profile:false,done:[],course_asked:false,marks:'',given:''};put(d);return{ok:true,token:m,me:me(d[m])}}
if(a==='login'){const m=mob(o.mobile),v=d[m];return v&&o.pw.toLowerCase().replace(/\s/g,'')===pass(v.name,m)?{ok:true,token:m,me:me(v)}:{ok:false}}
const v=d[o.token];if(!v)return{ok:false,out:true};
if(a==='renew')v.ends=now()+864e5;if(a==='profile'){if(me(v).over)return{ok:false,over:true,me:me(v)};v.profile=true;if(o.usn)v.usn=o.usn}
if(a==='done'){if(!me(v).open)return{ok:false,me:me(v)};v.done.push(now())}if(a==='convert')v.course_asked=true;put(d);return{ok:true,me:me(v)}};
const call=async(intern,o={})=>{const b={intern,...o};if(!['start','login'].includes(intern))b.token=keep.get('mv-token')||'';
if(!URL_){if(!SAMPLE)throw new Error('off');return fake(b)}
const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(b)});if(!r.ok)throw new Error('net');return r.json()};
const why=e=>e&&e.message==='off'?'The free internship opens here soon. Please call 90192 32425.':'No connection. Please try again, or call 90192 32425.';
return{call,why,keep,mob,pass,nice,day,now:()=>SAMPLE?now():Date.now(),SAMPLE,skip:()=>keep.set('mv-shift',Number(keep.get('mv-shift')||0)+864e5)}})();
