/* What is new, version by version. For a new version: add a line at the top. v: website version, t: name, x: one short line, go: the tab in the app, u: the page on the website.
   A student sees everything that came after the last version he saw, on 3 visits. The website itself does the same with this browser */
window.MVNEW=[
{v:'8.7',t:'New offer letter: please download it again',x:'The letter is now 5 pages: your letter, terms and conditions, your trainer and CEO, how to reach us and PGs, and VLSI companies near us. Give this one to your college.',go:'Letters'},
{v:'8.6',t:'Choose your start date and end date',x:'Free and paid: choose both dates as per your availability, till your internship starts. VTU needs 3 to 4 months, or 90 working days. Download the new offer letter after a change.',go:'Letters'},
{v:'8.5',t:'Tell us whom you paid',x:'Paid internship: in the payment form, choose VTU portal or MasterVLSI office. So our office checks your payment in the right place.',go:'Convert',f:1},
{v:'8.4',t:'Payment slip is read at once',x:'Paid internship: attach the payment slip, and the boxes are filled from it. You check them, and see Match or Mismatch.',go:'Convert',f:1},
{v:'8.4',t:'PG, how to reach and VLSI companies',x:'PGs near us with phone numbers, walking distance from each station, and the VLSI companies around us. It is also in your offer letter PDF, after the letter.',go:'Stay',u:'location.html'},
{v:'8.3',t:'Compare DV brochures',x:'Type any institute. Its website opens, and its design verification (DV) brochure and ours come together.',go:'Compare'},
{v:'7.10',t:'Compare institutes in one press',x:'Type any institute. Its brochure and our brochure come together.',go:'Compare'},
{v:'7.7',t:'See who joined from your college',x:'Select your college in the form. You see how many students joined, and you can refer your friends.',go:'Mates',u:'internship.html'},
{v:'7.6',t:'Correct your USN by yourself',x:'If your USN has a mistake, correct it in your profile.',go:'Profile'},
{v:'7.5',t:'Correct your name by yourself',x:'If your name has a mistake, correct it in your profile.',go:'Profile'},
{v:'7.4',t:'Your own start date and end date',x:'The offer letter starts on 15 January 2027, for 4 months. You can change the start date and the end date by yourself.',go:'Letters',u:'internship.html'},
{v:'7.3',t:'Your college friends on the website',x:'Type your college on the registration page, and see who joined this batch. Say yes in the app, and your name and photo come there too.',go:'Mates',u:'internship.html#form'},
{v:'7.2',t:'Change your profile any number of times',x:'Till 7 January 2027. Check all the details. After that, your profile is locked.',go:'Profile',u:'intern.html#profile'},
{v:'7.1',t:'Interested in a job with stipend?',x:'Mark Yes, and we inform you here when there is an opening.',go:'Home',u:'intern.html'},
{v:'7.1',t:'Choose your start date, see your end date',x:'Any day from Monday to Friday. The end date comes by itself, and your new offer letter prints both. Download it again.',go:'Letters',u:'letter.html'},
{v:'6.10',t:'See which college friends joined',x:'See how many joined. Say yes once, and your friends can see your name. You see theirs.',go:'Mates',u:'intern.html'},
{v:'6.10',t:'Register only once',x:'Your phone number is already with us. Just sign in. Free to paid also needs no new registration.',go:'Home'},
{v:'6.9',t:'VTU portal: confirm again',x:'If students of your college gave us different answers about the VTU portal, the app asks you once more.',go:'Home'},
{v:'6.8',t:'Offer letter downloads by itself',x:'Complete your profile and save. The letter with seal and signature downloads at once.',go:'Letters',u:'letter.html'},
{v:'6.8',t:'Offer letter says 4 months (90 working days)',x:'Did you download it before? Download the new one.',go:'Letters',u:'letter.html'},
{v:'6.6',t:'Got the VTU offer? Accept it now',x:'Then send the screenshot in the app. The seats are limited.',go:'Home',f:1,u:'intern.html'},
{v:'6.5',t:'Your photo on the offer letter',x:'Add your photo once. It is printed on the letter with seal.',go:'Profile'},
{v:'6.5',t:'Compare institutes yourself',x:'Type any institute name. Both brochures download, and you compare them yourself.',go:'Compare',u:'compare-institutes.html'}];
window.MVNEW.newer=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);return x[0]!==y[0]?x[0]>y[0]:(x[1]||0)>(y[1]||0)};
{const N=window.MVNEW,V=N[0].v,L=localStorage,m=document.getElementById('main');if(m&&!document.getElementById('ap'))try{
let b=L.getItem('mv-wv');if(!b){b=L.getItem('mv-b')||L.getItem('mv-token')?'6.1':V;if(b===V)L.setItem('mv-wv',V)}const U=N.filter(x=>x.u&&N.newer(x.v,b));
if(U.length&&!sessionStorage.getItem('mv-wx')){let[w,c]=(L.getItem('mv-wn')||'|0').split('|');c=(w===V?Number(c):0)+1;if(!sessionStorage.getItem('mv-ws')){sessionStorage.setItem('mv-ws',1);L.setItem('mv-wn',V+'|'+c);if(c>2)L.setItem('mv-wv',V)}
const E=(t,p,...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e},s=E('section',{className:'nw_'}),x=E('button',{type:'button',textContent:'OK, I have seen these',onclick:()=>{sessionStorage.setItem('mv-wx',1);s.remove()}});s.setAttribute('aria-label','New on this website');
s.append(E('style',{textContent:'.nw_{background:#fdbf23;color:#141a3c;padding:18px}.nw_>div{max-width:1180px;margin:auto}.nw_ b.h{font-size:22px;display:block}.nw_ ul{list-style:none;margin:10px 0;padding:0;display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}.nw_ li{background:#fff;border-radius:12px;padding:12px 14px;margin:0;line-height:1.35}.nw_ a{color:#141a3c;font-weight:800;display:block}.nw_ button{font:inherit;font-weight:700;border:0;border-radius:12px;padding:12px 18px;background:#141a3c;color:#fff;cursor:pointer}'}),E('div',{},E('b',{className:'h',textContent:'New since your last visit'}),E('ul',{},...U.slice(0,3).map(q=>E('li',{},E('a',{href:q.u,textContent:q.t}),q.x))),x));m.prepend(s)}}catch{}}
