/* Connected players, 3D videos, student stories. Loads after app.js */
{const D=$('dlg');
/* one row of videos: Previous and Next move inside the row */
window.chain=(L,i,list)=>{const go=n=>{i=n;const x=L[i];play(L.slice(i).map(v=>v.id),x.t+(x.s?', '+x.s:''));if(list)$('yt').href='https://www.youtube.com/watch?v='+x.id+'&list='+list;let b=$('nv');if(!b){b=el('div');b.id='nv';$('cap').after(b)}const p=el('button','','\u2190 Previous'),q=el('button','','Next \u2192');p.type=q.type='button';p.disabled=!i;q.disabled=i===L.length-1;p.onclick=()=>{D.close();go(i-1)};q.onclick=()=>{D.close();go(i+1)};b.replaceChildren(p,q)};go(i)};
D.addEventListener('close',()=>{const b=$('nv');if(b)b.remove();$('fr').classList.remove('st')});
const rail=(id,cards)=>{const r=$(id);if(!r)return;r.append(...cards);const n=el('div','rb');for(const[t,d]of[['\u2190',-1],['\u2192',1]]){const b=el('button','',t);b.type='button';b.setAttribute('aria-label',d<0?'Scroll back':'Scroll forward');b.onclick=()=>r.scrollBy({left:d*r.clientWidth*.8,behavior:'smooth'});n.append(b)}r.after(n)};
const face=(x,on)=>{const c=el('button','fc');c.type='button';if(x.photo){const i=new Image();i.src=x.photo;i.alt='';i.loading='lazy';i.width=i.height=150;c.append(i)}else c.append(el('span','ini',x.name.split(/\s+/).map(w=>w[0]).slice(0,2).join('')));c.append(el('b','',x.name),el('small','',x.college||''),el('em','','\u25b6 Feedback'));c.setAttribute('aria-label','Play feedback of '+x.name+(x.college?', '+x.college:''));c.onclick=on;return c};
const FB=INTERNS.map(x=>({id:x.videos[0],t:x.name,s:x.college}));
rail('fbrow',INTERNS.map((x,i)=>face(x,()=>chain(FB,i,'PLTEW9EvjltsME1Pan9W-8s4BA1c3Tj_b-'))));
if($('fball'))$('fball').onclick=()=>chain(FB,0,'PLTEW9EvjltsME1Pan9W-8s4BA1c3Tj_b-');
const CL=VIDEOS.internshipClasses.map(v=>({id:v.id,t:v.title,s:''}));
rail('clrow',CL.map((v,i)=>{const c=el('button','dy');c.type='button';c.append(el('b','',v.t.replace('Internship class, ','').replace('day','Day')),el('em','','\u25b6 Watch'));c.onclick=()=>chain(CL,i,'PLTEW9EvjltsOV7_m6FrIU8LEFWt24cSeh');return c}));
/* videos stored on this website */
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const v=el('video');v.src=b.dataset.v;v.controls=v.autoplay=v.playsInline=true;v.muted=true;document.querySelectorAll('video').forEach(x=>x.pause());$('fr').replaceChildren(v);$('cap').textContent=b.dataset.t;$('yt').hidden=true;D.addEventListener('close',()=>$('yt').hidden=false,{once:true});D.showModal()});
/* everything about one placed student in one place */
window.story=x=>{const f=el('div','sty'),h=el('div','sh');if(x.photo){const i=new Image();i.src=x.photo;i.alt=x.name;h.append(i)}else h.append(el('span','ini',x.initials));const d=el('div');d.append(el('h3','',x.name),el('p','pco',x.journey.length?x.journey.join(' \u2192 '):x.placedCompany));if(x.college)d.append(el('p','',x.college));if(x.place)d.append(el('p','','From '+x.place));h.append(d);f.append(h);
if(x.testimonial)f.append(el('h4','','In the student\u2019s words'),el('blockquote','','\u201c'+x.testimonial+'\u201d'));
if(x.letters){f.append(el('h4','','Call letter and offer letter'));const l=el('div','ls');x.letters.forEach(k=>{const i=new Image();i.src='letters/'+k+'.jpg';i.alt='Letter received by '+x.name+', private details hidden';i.loading='lazy';l.append(i)});f.append(l)}
if(x.wishes){f.append(el('h4','','Wishes from our student group'));const w=el('div','ws');x.wishes.forEach(t=>w.append(el('i','',t)));f.append(w)}
const id=x.video&&vidOf(x.video);if(id){const b=el('button','v','\u25b6 Watch video feedback');b.type='button';b.onclick=()=>{D.close();play([id],x.name)};f.append(b)}
$('fr').classList.add('st');$('fr').replaceChildren(f);$('cap').textContent='';$('yt').hidden=true;D.addEventListener('close',()=>$('yt').hidden=false,{once:true});D.showModal();D.scrollTop=0};
/* call letters wall */
if($('lwall')){let all=false;const dr=()=>{$('lwall').replaceChildren(...LETTERS.slice(0,all?999:innerWidth<700?6:12).map(([k,c,w])=>{const f=el('figure'),i=new Image();i.src='letters/'+k+'.jpg';i.alt=c+', '+w;i.loading='lazy';f.append(i);const p=el('figcaption');p.append(el('b','',c),el('span','',w));f.append(p);return f}));$('lmore').hidden=all};dr();$('lmore').onclick=()=>{all=true;dr()}}}
/* redraw the student cards, now that the full stories are ready */
if($('q'))$('q').oninput();
