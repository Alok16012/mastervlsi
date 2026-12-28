/* Moving chip on the first screen. Stops for people who turn off motion */
(()=>{const c=document.getElementById('chip');if(!c)return;const x=c.getContext('2d');let W,H,s,ox,oy;
const size=()=>{const r=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0);const m=W<760;s=m?W/21:Math.min(W/33,31);ox=m?W/2:W*.735;oy=m?150:H*.43};
const P=(a,b,z=0)=>[ox+(a-b)*.866*s,oy+(a+b)*.5*s-z*s];
const poly=(p,f,l)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();if(f){x.fillStyle=f;x.fill()}if(l){x.strokeStyle=l;x.stroke()}};
const slab=(r,z,h,t,a,b)=>{poly([P(-r,r,z),P(r,r,z),P(r,r,z+h),P(-r,r,z+h)],a);poly([P(r,-r,z),P(r,r,z),P(r,r,z+h),P(r,-r,z+h)],b);poly([P(-r,-r,z+h),P(r,-r,z+h),P(r,r,z+h),P(-r,r,z+h)],t)};
const T=[];for(let i=-3;i<=3;i++){const k=i*1.05,o=Math.sign(i)*(Math.abs(i)*1.1);for(const d of[1,-1]){T.push([[4*d,k],[6*d,k],[(6+Math.abs(o)*.6)*d,k+o*.6],[26*d,k+o*.6]]);T.push([[k,4*d],[k,6*d],[k+o*.6,(6+Math.abs(o)*.6)*d],[k+o*.6,26*d]])}}
const B=[[-2.6,-2.6,2.4,1.5,'RTL'],[0,-2.6,2.6,1.5,'UVM'],[-2.6,-.9,1.6,1.7,'AXI'],[-.9,-.9,1.6,1.7,'SoC'],[.8,-.9,1.8,1.7,'PCIe'],[-2.6,1,2.4,1.6,'DDR'],[0,1,2.6,1.6,'AI']];
const at=(p,u)=>{let L=0;const g=p.slice(1).map((q,i)=>{const l=Math.hypot(q[0]-p[i][0],q[1]-p[i][1]);L+=l;return l});u*=L;for(let i=0;i<g.length;i++){if(u<=g[i]){const f=u/g[i];return[p[i][0]+(p[i+1][0]-p[i][0])*f,p[i][1]+(p[i+1][1]-p[i][1])*f]}u-=g[i]}return p[p.length-1]};
window.drawChip=t=>{x.clearRect(0,0,W,H);x.lineCap='round';x.lineJoin='round';
T.forEach((p,i)=>{x.lineWidth=s*.09;x.strokeStyle='#3a3f86';x.beginPath();p.forEach((q,k)=>k?x.lineTo(...P(...q)):x.moveTo(...P(...q)));x.stroke();
const y=i%4===0,u=((t*.1+i*.137)%1);x.strokeStyle=y?'#fdbf23':'#9d8cff';x.lineWidth=s*.13;x.beginPath();for(let k=0;k<=8;k++){const v=Math.max(0,u-k*.012);const q=P(...at(p,v));k?x.lineTo(...q):x.moveTo(...q)}x.stroke();const e=P(...at(p,u));x.fillStyle=x.strokeStyle;x.beginPath();x.arc(e[0],e[1],s*.15,0,7);x.fill()});
const f=.18*Math.sin(t*1.1);slab(4,0,.45,'#262b63','#1b1f4c','#15183e');
for(let i=-3;i<=3;i++){for(const d of[1,-1]){const k=i*1.05;poly([P(4*d,k-.2,.1),P(4.7*d,k-.2,0),P(4.7*d,k+.2,0),P(4*d,k+.2,.1)],'#fdbf23');poly([P(k-.2,4*d,.1),P(k-.2,4.7*d,0),P(k+.2,4.7*d,0),P(k+.2,4*d,.1)],'#fdbf23')}}
slab(3.5,1.3+f*.5,.3,'#4a3cc0','#372b9b','#2c227f');const z=2.7+f,h=.35;slab(3,z,h,'#f4f1ff','#c9c0f7','#b3a7f0');
B.forEach(([a,b,w,q,n],i)=>{const on=Math.max(0,Math.sin(t*1.4-i*.9)),g=.12,Z=z+h;poly([P(a+g,b+g,Z),P(a+w-g,b+g,Z),P(a+w-g,b+q-g,Z),P(a+g,b+q-g,Z)],on>.35?'#fdbf23':'#5b45dc');const m=P(a+w/2,b+q/2,Z);x.save();x.setTransform(...(()=>{const r=c.width/W;return[.866*r,.5*r,-.866*r,.5*r,m[0]*r,m[1]*r]})());x.fillStyle=on>.35?'#141a3c':'#fff';x.font='800 '+s*(n.length>3?.5:.62)+'px Archivo,Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,0,0);x.restore()});
if(W>=760){const g=x.createLinearGradient(0,0,W*.56,0);g.addColorStop(0,'#0f1433');g.addColorStop(.72,'#0f1433e0');g.addColorStop(1,'#0f143300');x.fillStyle=g;x.fillRect(0,0,W*.56,H)}else{const g=x.createLinearGradient(0,250,0,330);g.addColorStop(0,'#0f143300');g.addColorStop(1,'#0f1433');x.fillStyle=g;x.fillRect(0,250,W,H)}};
size();let go=true;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;addEventListener('resize',()=>{size();drawChip(2)});drawChip(2);
if(!still&&!window.noLoop){new IntersectionObserver(e=>{go=e[0].isIntersecting;if(go)requestAnimationFrame(loop)}).observe(c);let last=0;const loop=n=>{if(!go)return;if(n-last>32){last=n;drawChip(n/1000)}requestAnimationFrame(loop)}}})();
