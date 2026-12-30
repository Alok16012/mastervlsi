/* New batch every Monday, India time. Nothing to update by hand: the list always starts with the coming Monday.
   <span data-batch></span> shows the next one. <span data-batch-s></span> is the short date. <div data-batches></div> becomes the list of the coming Mondays */
(()=>{const d=new Date(Date.now()+19800000);d.setUTCDate(d.getUTCDate()+(8-d.getUTCDay())%7);const f=(x,o)=>x.toLocaleDateString('en-IN',{timeZone:'UTC',day:'numeric',month:'short',...o}),$=(q,t)=>document.querySelectorAll(q).forEach(e=>e.textContent=t);
$('[data-batch]',f(d,{weekday:'long',month:'long',year:'numeric'}));$('[data-batch-s]',f(d));
const L=Array.from({length:8},(_,i)=>new Date(+d+i*6048e5));window.BATCHES=L.map(x=>({v:x.toISOString().slice(0,10),t:f(x,{year:'numeric'})}));
document.querySelectorAll('[data-batches]').forEach(e=>e.append(...BATCHES.map((b,i)=>{const a=document.createElement('a');a.href='register.html#course:'+(e.dataset.batches||'')+':'+b.v;a.textContent=b.t;if(!i)a.className='n1_';return a})))})();
