const $=i=>document.getElementById(i);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const vidOf=u=>(u.match(/(?:v=|shorts\/|youtu\.be\/)([\w-]{11})/)||[])[1];
/* one player for every video. A list of ids plays one after another */
function play(ids,title){ids=[].concat(ids);const f=el('iframe');f.src='https://www.youtube.com/embed/'+ids[0]+'?autoplay=1&rel=0&playsinline=1'+(ids.length>1?'&playlist='+ids.slice(1).join(','):'');f.title=title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
document.querySelectorAll('video').forEach(v=>v.pause());$('fr').replaceChildren(f);$('cap').textContent=title;$('yt').href='https://www.youtube.com/watch?v='+ids[0];$('dlg').showModal()}
$('x').onclick=()=>$('dlg').close();$('dlg').addEventListener('close',()=>$('fr').replaceChildren());$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});
function card(ids,title,sub,len){const c=el('button','vc');c.type='button';const t=el('span','th');const i=new Image();i.loading='lazy';i.alt='';i.onerror=()=>i.remove();i.src='https://i.ytimg.com/vi/'+ids[0]+'/mqdefault.jpg';t.append(i,el('i'));if(len)t.append(el('em','',len));const x=el('span','tx');x.append(el('b','',title));if(sub)x.append(el('small','',sub));c.append(t,x);c.setAttribute('aria-label','Play video: '+title+(sub?', '+sub:''));c.onclick=()=>play(ids,title+(sub?', '+sub:''));return c}
const fill=(id,L)=>{if($(id))$(id).append(...L.map(v=>card([v.id],v.title,'',v.length)))};
fill('tour',VIDEOS.instituteTour);fill('hw',VIDEOS.howPlacementHappens);fill('ms',VIDEOS.moreStudentVideos);fill('vc',VIDEOS.learningVideos);fill('ab',VIDEOS.aboutVideos);
document.querySelectorAll('[data-img]').forEach(d=>{const i=new Image();i.onload=()=>{d.textContent='';d.style.backgroundImage='url("'+d.dataset.img+'")';d.setAttribute('role','img');d.setAttribute('aria-label',d.dataset.alt)};i.src=d.dataset.img});
if($('g')){let m=24;const b=$('b'),q=$('q');const draw=()=>{const s=q.value.trim().toLowerCase(),v=b.getAttribute('aria-pressed')==='true';
const L=STUDENTS.filter(x=>x.show&&(!v||x.video)&&(!s||[x.name,x.placedCompany,x.companyToday,x.college,x.place].join(' ').toLowerCase().includes(s)));$('more').hidden=L.length<=m;
$('g').replaceChildren(...L.slice(0,m).map(x=>{const c=el('article','c'),t=el('div','top');let p;if(x.photo){p=el('img','ph');p.src=x.photo;p.alt=x.name;p.loading='lazy'}else p=el('div','ph in',x.initials);
const d=el('div');d.append(el('h3','',x.name),el('div','co','Placed in '+x.placedCompany));t.append(p,d);c.append(t);
if(x.companyToday&&x.companyToday!==x.placedCompany)c.append(el('div','pk','Now at '+x.companyToday+''));
if(x.salaryToday)c.append(el('div','sal','Salary today: '+x.salaryToday+' LPA'));
if(x.journey.length)c.append(el('div','mt','Journey: '+x.journey.join(' \u2192 ')));
const k=[x.college,x.place].filter(Boolean);if(k.length){const e=el('div','mt');k.forEach((z,j)=>e.append(el('div','',j||!x.college?'From '+z:z)));c.append(e)}
if(x.testimonial)c.append(el('blockquote','','\u201c'+x.testimonial+'\u201d'));
const bt=el('div','bt');const id=x.video&&vidOf(x.video);if(id){const a=el('button','v','\u25b6 Watch video');a.type='button';a.setAttribute('aria-label','Watch video of '+x.name);a.onclick=()=>play([id],x.name);bt.append(a)}if(window.story&&(x.wishes||x.letters||x.testimonial)){const z=el('button','v full','Full story');z.type='button';z.onclick=()=>story(x);bt.append(z)}if(bt.children.length)c.append(bt);return c}))};
q.oninput=()=>{m=24;draw()};b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');m=24;draw()};$('more').onclick=()=>{m+=48;draw()};draw()}
