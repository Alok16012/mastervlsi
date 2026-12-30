/* First screen: engineers at work inside a chip. One digs, one checks with a lens, one carries data. Stops for people who turn off motion */
(()=>{const c=document.getElementById('chip');if(!c)return;const x=c.getContext('2d');let W,H,s,ox,oy;const R=5.1,TAU=Math.PI*2,{sin,cos,max,min,sign,abs,hypot}=Math;
const size=()=>{const r=min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0);const m=W<760;s=m?min(W/20.5,24):min(W/33,34);ox=m?W/2:W*.735;oy=m?178:H*.46};
const P=(a,b,z=0)=>[ox+(a-b)*.866*s,oy+(a+b)*.5*s-z*s];
const poly=(p,f)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fillStyle=f;x.fill()};
const box=(a,b,w,q,z,h,t,l,r)=>{poly([P(a,b+q,z),P(a+w,b+q,z),P(a+w,b+q,z+h),P(a,b+q,z+h)],l);poly([P(a+w,b,z),P(a+w,b+q,z),P(a+w,b+q,z+h),P(a+w,b,z+h)],r);poly([P(a,b,z+h),P(a+w,b,z+h),P(a+w,b+q,z+h),P(a,b+q,z+h)],t)};
const flat=(m,f)=>{x.save();const r=c.width/W;x.setTransform(.866*r,.5*r,-.866*r,.5*r,m[0]*r,m[1]*r);f();x.restore()};
const label=(a,b,z,n,k,f)=>flat(P(a,b,z),()=>{x.fillStyle=k;x.font='800 '+s*f+'px Archivo,Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,0,0)});
const line=(p,k,w)=>{x.strokeStyle=k;x.lineWidth=w;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()},dot=(p,r,k)=>{x.fillStyle=k;x.beginPath();x.arc(p[0],p[1],r,0,TAU);x.fill()};
/* wires on the board, with signals that run */
const T=[];for(let i=-3;i<=3;i++){const k=i*1.35,o=sign(i)*abs(i)*1.1,e=(6+abs(o)*.6)+1.2;for(const d of[1,-1]){T.push([[R*d,k],[7*d,k],[e*d,k+o*.6],[27*d,k+o*.6]]);T.push([[k,R*d],[k,7*d],[k+o*.6,e*d],[k+o*.6,27*d]])}}
const at=(p,u)=>{let L=0;const g=p.slice(1).map((q,i)=>{const l=hypot(q[0]-p[i][0],q[1]-p[i][1]);L+=l;return l});u*=L;for(let i=0;i<g.length;i++){if(u<=g[i]){const f=u/g[i];return[p[i][0]+(p[i+1][0]-p[i][0])*f,p[i][1]+(p[i+1][1]-p[i][1])*f]}u-=g[i]}return p[p.length-1]};
/* a person. u = height unit, d = side he looks to, L = legs, A and B = hands */
const man=(p,u,o)=>{const d=o.d||1,l=o.lean||0,X=(a,b)=>[p[0]+d*a*u,p[1]-b*u],hip=X(0,.44),sh=X(l,.86),hd=X(l*1.25+.02,1.1);
x.fillStyle='#0a0d2450';x.beginPath();x.ellipse(p[0],p[1],u*.34,u*.13,0,0,TAU);x.fill();
const leg=(f,k)=>{const n=X(f*.5+.05,.23);line([hip,n,X(f,.02)],k,u*.15);line([X(f-.02,.02),X(f+.09,.02)],'#10142f',u*.1)};leg(o.L[1],'#39407c');leg(o.L[0],'#4b539a');
const arm=(h,k)=>{const m=[(sh[0]+h[0])/2+d*u*-.02,(sh[1]+h[1])/2+u*.09];line([[sh[0],sh[1]+u*.03],m,h],k,u*.115);dot(h,u*.068,o.skin)};
if(o.B)arm(o.B,o.dark);if(o.mid)o.mid();
line([hip,sh],o.coat,u*.33);line([[hip[0],hip[1]-u*.13],[sh[0],sh[1]+u*.13]],o.band,u*.09);
if(o.hair){x.fillStyle=o.hair;x.beginPath();x.ellipse(hd[0]-d*u*.16,hd[1]+u*.08,u*.08,u*.17,d*.35,0,TAU);x.fill()}
dot(hd,u*.165,o.skin);if(o.hair){x.fillStyle=o.hair;x.beginPath();x.arc(hd[0]-d*u*.03,hd[1],u*.17,d>0?1.9:-1.0,d>0?4.4:1.25);x.fill()}dot([hd[0]+d*u*.085,hd[1]+u*.01],u*.022,'#141a3c');
x.fillStyle=o.hat;x.beginPath();x.arc(hd[0],hd[1]-u*.045,u*.19,Math.PI,TAU);x.fill();line([[hd[0]-u*.17,hd[1]-u*.045],[hd[0]+u*.17+(d>0?u*.09:0),hd[1]-u*.045],[hd[0]-u*.17-(d<0?u*.09:0),hd[1]-u*.045]],o.hat,u*.06);
if(o.A)arm(o.A,o.coat)};
const B=[[-4.7,-4.7,3,2.3,'RTL'],[-1.4,-4.7,2.9,2.3,'UVM'],[1.8,-4.7,2.9,2.3,'PCIe'],[-4.7,-2.1,2.3,4.7,'DDR',1.25]];
window.drawChip=t=>{x.clearRect(0,0,W,H);x.lineCap='round';x.lineJoin='round';const Z=1.25,u=s*2.95;
T.forEach((p,i)=>{line(p.map(q=>P(...q)),'#3a3f86',s*.09);const k=i%4?'#9d8cff':'#fdbf23',v=(t*.1+i*.137)%1,q=[];for(let j=0;j<=8;j++)q.push(P(...at(p,max(0,v-j*.012))));line(q,k,s*.13);dot(q[0],s*.15,k)});
for(let i=-3;i<=3;i++){const k=i*1.35;for(const d of[1,-1]){poly([P(R*d,k-.26,.3),P((R+.8)*d,k-.26),P((R+.8)*d,k+.26),P(R*d,k+.26,.3)],'#fdbf23');poly([P(k-.26,R*d,.3),P(k-.26,(R+.8)*d),P(k+.26,(R+.8)*d),P(k+.26,R*d,.3)],'#fdbf23')}}
/* the body of the chip, in 3 layers */
box(-R,-R,2*R,2*R,0,.5,'#262b63','#1b1f4c','#15183e');box(-R,-R,2*R,2*R,.5,.4,'#4a3cc0','#4133ad','#30258a');box(-R,-R,2*R,2*R,.9,.35,'#ece8ff','#c9c0f7','#ada0ee');
/* streets that carry signals between the blocks */
[[[-3.2,-2.25],[3.4,-2.25],[3.4,-.3]],[[-2.05,-3],[-2.05,3]],[[-2,2.9],[.2,2.9]]].forEach((p,i)=>{line(p.map(q=>P(q[0],q[1],Z)),'#b9aef2',s*.14);const e=at(p,(t*.22+i*.3)%1);dot(P(e[0],e[1],Z),s*.16,'#5b45dc')});
B.forEach(([a,b,w,q,n,m=0],i)=>{const on=sin(t*1.2-i*1.1)>.45;box(a+.1,b+.1,w-.2,q-.2,Z,.75,on?'#fdbf23':'#5b45dc',on?'#e0a30f':'#4633bd',on?'#c48c06':'#37279c');label(a+w/2,b+q/2+m,Z+.75,n,on?'#141a3c':'#fff',n.length>3?.8:.92)});
label(-3.3,3.85,Z,'AXI','#4a3cc0',.92);
/* the block under test */
const S=[-1.3,-1.5,2.7,2.7];box(...S,Z,.45,'#141a3c','#0f1433','#0b0f28');for(let i=0;i<4;i++)for(let j=0;j<4;j++){const g=sin(t*2.2+i*1.7+j*2.3)>.2;const a=S[0]+.3+i*.55,b=S[1]+.3+j*.55;poly([P(a,b,Z+.45),P(a+.42,b,Z+.45),P(a+.42,b+.42,Z+.45),P(a,b+.42,Z+.45)],g?'#fdbf23':'#4b539a')}
/* the pit: the white top is open, and the layers and wires below are seen */
const a0=.7,b0=1.9,a1=4.5,b1=4.5,D=.3;poly([P(a0,b0,Z),P(a1,b0,Z),P(a1,b1,Z),P(a0,b1,Z)],'#15183e');x.save();x.beginPath();[P(a0,b0,Z),P(a1,b0,Z),P(a1,b1,Z),P(a0,b1,Z)].forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.clip();
poly([P(a0,b0,Z),P(a1,b0,Z),P(a1,b0,D),P(a0,b0,D)],'#4a3cc0');poly([P(a0,b0,Z),P(a0,b1,Z),P(a0,b1,D),P(a0,b0,D)],'#5b4bd6');for(const h of[.62,.94]){line([P(a0,b1,h),P(a0,b0,h),P(a1,b0,h)],h<.8?'#fdbf23':'#ece8ff',s*.1)}
poly([P(a0,b0,D),P(a1,b0,D),P(a1,b1,D),P(a0,b1,D)],'#262b63');for(let i=0;i<4;i++){const b=b0+.7+i*.7;line([P(a0,b,D),P(a1,b,D)],i%2?'#7b6cf0':'#fdbf23',s*.12);dot(P(a0+((t*.7+i*.9)%4),b,D),s*.15,'#fff')}x.restore();
/* 1. carries a data block along the street */
const w=(t*.1)%1,back=w>.5,wv=back?2-2*w:2*w,wp=P(4.2,-1.7+wv*2.6,Z),st=sin(t*7)*.2,wd=back?1:-1,ub=u*.92,hx=wp[0]+wd*ub*.36,hy=wp[1]-ub*.66+abs(st)*ub*.12;
/* 2. checks the block with a lens */
const ip=P(-1.05,1.95,Z),lx=P(.05+.55*sin(t*.8),-.15+.35*cos(t*.55),Z+.45),lr=u*.36;
const inspector=()=>{const L=[lx[0],lx[1]-u*.3],v=[ip[0]-L[0],ip[1]-u*.72-L[1]],n=hypot(...v),e=[v[0]/n,v[1]/n],h=[L[0]+e[0]*lr*1.95,L[1]+e[1]*lr*1.95];
man(ip,u,{d:1,lean:.09,L:[.17,-.15],skin:'#c98a5b',coat:'#fff',dark:'#d9d4f5',band:'#5b45dc',hat:'#fff',hair:'#2a1b16',A:h,B:[ip[0]+u*.2,ip[1]-u*.5]});
line([[L[0]+e[0]*lr,L[1]+e[1]*lr],[L[0]+e[0]*lr*2.15,L[1]+e[1]*lr*2.15]],'#fdbf23',u*.1);dot(h,u*.075,'#c98a5b');x.save();x.beginPath();x.arc(...L,lr,0,TAU);x.fillStyle='#0f1433f2';x.fill();x.clip();
/* what the lens shows: a clock and a data wave */
for(let r=0;r<2;r++){const y=L[1]+lr*(r?.42:-.3),q=[],k=lr*(r?.62:.4),o=(t*lr*.5)%(2*k);for(let i=-1;i<8;i++){const X=L[0]-lr-o+i*k,up=i%2?-1:1;q.push([X,y+up*lr*.2],[X+k,y+up*lr*.2])}line(q,r?'#fdbf23':'#a99bff',lr*.1)}x.restore();x.strokeStyle='#fff';x.lineWidth=u*.07;x.beginPath();x.arc(...L,lr,0,TAU);x.stroke();x.strokeStyle='#ffffff99';x.lineWidth=u*.035;x.beginPath();x.arc(...L,lr*.76,3.6,4.5);x.stroke()};
/* 3. digs in the pit */
const digger=()=>{const p=P(1.35,3.55,D),f=(t*.62)%1,ease=f<.55?f/.55:f<.68?1-(f-.55)/.13:0,k=ease*ease*(3-2*ease),hit=f>=.68&&f<.95?(f-.68)/.27:-1,le=.2-.16*k,g=[p[0]+u*(.42-.12*k),p[1]-u*(.6+.54*k)],an=.98-2.05*k,q=[cos(an),sin(an)],tip=[g[0]+q[0]*u*.55,g[1]+q[1]*u*.55],hd=[g[0]-q[0]*u*.3,g[1]-q[1]*u*.3];
const tool=()=>{line([hd,tip],'#d9a066',u*.075);const n=[-q[1],q[0]];for(const[k2,w2]of[['#141a3c',.15],['#aab4e8',.085]]){x.strokeStyle=k2;x.lineWidth=u*w2;x.beginPath();x.moveTo(tip[0]-n[0]*u*.3-q[0]*u*.1,tip[1]-n[1]*u*.3-q[1]*u*.1);x.quadraticCurveTo(tip[0]+q[0]*u*.08,tip[1]+q[1]*u*.08,tip[0]+n[0]*u*.3-q[0]*u*.1,tip[1]+n[1]*u*.3-q[1]*u*.1);x.stroke()}};
man(p,u,{d:1,lean:le,L:[.24,-.2],skin:'#a9683c',coat:'#fdbf23',dark:'#d99a0a',band:'#fff',hat:'#fff',A:g,B:[g[0]-q[0]*u*.24,g[1]-q[1]*u*.24],mid:tool});
if(hit>=0)for(let i=0;i<9;i++){const a=-2.9+i*.33,r=u*(.12+hit*(.45+(i%3)*.16)),y=tip[1]+u*.1+sin(a)*r+hit*hit*u*.35;x.globalAlpha=1-hit;const z=u*(i%2?.05:.075);x.fillStyle=i%3?'#fdbf23':'#fff';x.fillRect(tip[0]+u*.06+cos(a)*r-z/2,y-z/2,z,z)}x.globalAlpha=1};
const carrier=()=>man(wp,ub,{d:wd,lean:.03,L:[st,-st],skin:'#e0aa7c',coat:'#7b6cf0',dark:'#5b4bd6',band:'#fdbf23',hat:'#fdbf23',A:[hx+wd*ub*.02,hy+ub*.17],B:[hx+wd*ub*.12,hy+ub*.14],mid:()=>{const z=ub*.2;x.fillStyle=back?'#fdbf23':'#fff';x.fillRect(hx-z*.75,hy-z*.75,z*1.6,z*1.6);x.fillStyle='#141a3c';x.font='800 '+z*1.05+'px Archivo,Inter,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(back?'1':'0',hx+z*.05,hy+z*.08)}});
carrier();inspector();digger();
/* rubble of gold beside the pit */
[[3.5,4.1,.5],[4,3.7,.36],[3.15,4.3,.32]].forEach(([a,b,h])=>box(a,b,h,h,D,h*.8,'#ffd766','#e0a30f','#c48c06'));
if(W>=760){const g=x.createLinearGradient(0,0,W*.56,0);g.addColorStop(0,'#0f1433');g.addColorStop(.72,'#0f1433e0');g.addColorStop(1,'#0f143300');x.fillStyle=g;x.fillRect(0,0,W*.56,H)}else{const g=x.createLinearGradient(0,280,0,335);g.addColorStop(0,'#0f143300');g.addColorStop(1,'#0f1433');x.fillStyle=g;x.fillRect(0,280,W,H)}};
size();let go=true,on=false;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;addEventListener('resize',()=>{size();drawChip(2)});drawChip(2);
if(!still&&!window.noLoop){let last=0;const loop=n=>{if(!go){on=false;return}if(n-last>32){last=n;drawChip(n/1000)}requestAnimationFrame(loop)};new IntersectionObserver(e=>{go=e[0].isIntersecting;if(go&&!on){on=true;requestAnimationFrame(loop)}}).observe(c)}})();
