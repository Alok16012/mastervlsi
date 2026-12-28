/* Shows the coming Monday, India time. On a Monday it shows today. Nothing to update by hand.
   Use <span data-batch></span> anywhere on the website. */
(()=>{const d=new Date(Date.now()+19800000);d.setUTCDate(d.getUTCDate()+(8-d.getUTCDay())%7);
const s=d.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
document.querySelectorAll('[data-batch]').forEach(e=>e.textContent=s)})();
