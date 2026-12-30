/* Offer letters. Plain: for every registered student. With seal and signature: only when the server sends them (profile 100% complete). The certificate is always a hard copy from the office. */
window.MVPDF=(()=>{
/* Company details for every letter and paper. Write only what is on a real certificate. An empty one is not printed.
   aicte: our company account on internship.aicte-india.org is approved     pm: only if the PM Internship Scheme gives a number     vtu: we have a company login on vtu.internyet.in */
const CO={name:'MasterVLSI',msme:'UDYAM-KR-03-0479264',gst:'29EGSPK7470J1ZG',aicte:'Approved, 13 August 2025',pm:'',vtu:'Listed on vtu.internyet.in',addr:'1st Floor, opposite Vinayaka Temple, Udayanagar Main Road, near Tin Factory bus stop, Bangalore 560016',web:'www.mastervlsi.com',mail:'hr@mastervlsi.com',tel:'84315 20978, 90192 32425'};
const REG=()=>[['MSME (Udyam) no.',CO.msme],['GSTIN',CO.gst],['AICTE Internship Portal',CO.aicte],['PM Internship Scheme no.',CO.pm],['VTU internship portal',CO.vtu]].filter(r=>r[1]);
const PER=m=>{const p=m.pp&&m.pp.fr?m.pp:m.vd;return p&&p.fr&&p.to?MVI.nice(p.fr+'T12:00:00+05:30')+' to '+MVI.nice(p.to+'T12:00:00+05:30'):''};
const FT='84315 20978, 90192 32425, 78921 55615  |  www.mastervlsi.com  |  Udayanagar, Bangalore 560016';
/* share: opens the phone's own share list (WhatsApp, Gmail, Drive). Otherwise the file is saved in Downloads */
let share=0;const can=()=>{try{return !!navigator.canShare&&navigator.canShare({files:[new File(['x'],'a.pdf',{type:'application/pdf'})]})}catch{return false}};
const fin=(D,name)=>{if(!share)return D.save(name);share=0;navigator.share({files:[new File([D.output('blob')],name,{type:'application/pdf'})],title:'MasterVLSI internship'}).catch(e=>{if(e.name!=='AbortError')D.save(name)})};
const sheet=()=>{const D=new jspdf.jsPDF({unit:'mm',format:'a4'}),L=20,R=190,o={D,y:52};D.addImage(LOGO,'PNG',60,14,90,90*228/955);
o.T=(s,p={})=>{D.setTextColor(20);D.setFont('helvetica',p.b?'bold':'normal');D.setFontSize(p.z||11);const a=D.splitTextToSize(s,R-L);D.text(a,p.c?105:L,o.y,{align:p.c?'center':'left'});o.y+=a.length*(p.z||11)*.42+(p.g??3.4)};
o.table=rows=>{rows.filter(r=>r[1]!=='').forEach(([a,b])=>{D.setFontSize(10.5);D.setFont('helvetica','normal');const w=D.splitTextToSize(String(b),112),h=Math.max(8,w.length*4.6+3.4);D.setDrawColor(200);D.rect(L,o.y-4,50,h);D.rect(L+50,o.y-4,120,h);D.setFont('helvetica','bold');D.text(a,L+3,o.y+1.4);D.setFont('helvetica','normal');D.text(w,L+53,o.y+1.4);o.y+=h});o.y+=5};
o.end=(right,name)=>{const y=Math.max(o.y+16,238);D.setDrawColor(60);D.line(L,y,90,y);D.setFontSize(10);D.setFont('helvetica','normal');D.text(['Lipsa Jain','Founder and CEO, MasterVLSI','Signature and stamp at the office'],L,y+5);if(right){D.line(120,y,R,y);D.text([right],120,y+5)}D.setFontSize(9);D.text(FT,105,286,{align:'center'});fin(D,name)};return o};
/* seal and signature: they are never in the website files. The server sends them only to a signed-in student whose profile is 100% complete */
const stamp=(D,x,y,g)=>{if(!g)return;if(g.sign)D.addImage(g.sign,'PNG',x,y-15,38,14);if(g.seal)D.addImage(g.seal,'PNG',x+40,y-19,54,54*.33)};
/* the offer letter: one A4 page. When names are very long, the text becomes a little smaller, so it always stays on one page */
const NAVY=[20,26,60],GREY=[92,98,120],RED=[226,27,34];
const letter=q=>{let D,y;for(const k of[1,.95,.9,.85]){D=new jspdf.jsPDF({unit:'mm',format:'a4'});const L=20,R=190,m=q.m,F=(b,z,c)=>{D.setFont('helvetica',b?'bold':'normal');D.setFontSize(z);D.setTextColor(...(c||[28,32,48]))},
P=(s,o={})=>{const z=(o.z||11)*k;F(o.b,z,o.c);const a=D.splitTextToSize(String(s),o.w||R-L);D.text(a,o.x||L,y);y+=a.length*z*.43+(o.g??3)*k;return a.length};
/* letterhead */
D.addImage(LOGO,'PNG',L-2,11,78,78*228/955);F(0,8.2,GREY);D.text(['1st Floor, opposite Vinayaka Temple, Udayanagar Main Road,','near Tin Factory bus stop, Bangalore 560016','84315 20978  |  90192 32425  |  78921 55615','www.mastervlsi.com'],R,15,{align:'right',lineHeightFactor:1.4});
D.setLineWidth(.5);D.setDrawColor(...NAVY);D.line(L,34,R,34);D.setLineWidth(1.4);D.setDrawColor(...RED);D.line(L,34,L+34,34);
/* title, reference number and date */
F(1,21,NAVY);D.text('Internship Offer Letter',L,47);
F(0,9,GREY);D.text('Reference no.',L,55);D.text('Issue date',R-46,55);F(1,11.5);D.text(q.no||'Given by the office',L,60.4);D.text(q.date,R-46,60.4);
y=71;P(m.name,{b:1,z:12.5,g:.8});P(m.college+(m.cplace?', '+m.cplace:''),{g:.6,w:150});P(m.univ&&m.univ!=='VTU'?m.univ:'Visvesvaraya Technological University (VTU)',{g:5,w:130});
P('Dear '+m.name+',',{g:2.6});P('MasterVLSI, Bangalore, is pleased to offer you '+q.kind+' in VLSI. Your details, as per your university records, are given below.',{g:4.4});
/* details, in two straight columns */
D.setLineWidth(.2);D.setDrawColor(205,209,224);D.line(L,y-3.6*k,R,y-3.6*k);
for(const[a,b]of[['Student name',m.name],['Register number (USN)',m.usn],['College',m.college+(m.cplace?', '+m.cplace:'')],['University',m.univ||'VTU'],...q.rows]){const z=10.5*k;F(0,z,GREY);D.text(a,L+2,y+1.3);F(1,z);const w=D.splitTextToSize(String(b),114);D.text(w,L+54,y+1.3);y+=w.length*z*.43+2.9*k;D.line(L,y-3.2*k,R,y-3.2*k)}
y+=4.4*k;P('Terms of the internship',{b:1,z:11.5,c:NAVY,g:2});
q.terms.forEach((x,i)=>{const z=10*k;F(1,z,NAVY);D.text(String(i+1)+'.',L,y);F(0,z);const w=D.splitTextToSize(x,R-L-7);D.text(w,L+7,y);y+=w.length*z*.43+1.7*k});
if(y<=(q.sg?226:236))break}
/* signatures */
const s=Math.max(y+15,248);D.setLineWidth(.3);D.setDrawColor(...NAVY);D.line(20,s,86,s);D.line(124,s,190,s);
const T=(x,a,b,c)=>{D.setFont('helvetica','bold');D.setFontSize(10.5);D.setTextColor(28,32,48);const w=D.splitTextToSize(a,66);D.text(w,x,s+5);D.setFont('helvetica','normal');D.setFontSize(9);D.setTextColor(...GREY);D.text([b,c],x,s+5+w.length*4.4,{lineHeightFactor:1.35})};
stamp(D,20,s,q.sg);q.sg?T(20,q.sg.name,q.sg.post+', MasterVLSI','Issued with seal and signature'):T(20,'Lipsa Jain','Founder and CEO, MasterVLSI','Plain copy, without seal and signature');T(124,q.m.name,'I accept this internship','Student signature');
const G=REG(),gw=170/G.length;D.setFillColor(243,244,250);D.setDrawColor(205,209,224);D.setLineWidth(.2);D.rect(20,271,170,11,'FD');G.forEach(([a,b],i)=>{const x=20+gw*(i+.5);if(i)D.line(20+gw*i,271,20+gw*i,282);D.setFont('helvetica','normal');D.setFontSize(7.5);D.setTextColor(...GREY);D.text(a,x,275,{align:'center'});D.setFont('helvetica','bold');D.setTextColor(...NAVY);let z=G.length>3?8:9.5;D.setFontSize(z);while(D.getTextWidth(b)>gw-3&&z>5.5)D.setFontSize(z-=.25);D.text(b,x,279.4,{align:'center'})});D.setFont('helvetica','normal');D.setTextColor(...GREY);D.setFontSize(8.5);D.text('Colleges and companies can check this internship number on www.mastervlsi.com/verify',105,288,{align:'center'});
fin(D,q.sg?'MasterVLSI Internship Offer Letter Signed.pdf':'MasterVLSI Internship Offer Letter.pdf')};
const base=m=>[['Register number (USN)',m.usn],['University',m.univ||'VTU'],['College',m.college+(m.cplace?', '+m.cplace:'')],['Course and semester',m.course?m.course+(m.sem?', semester '+m.sem:''):'']];
return{can,fin,CO,REG,
/* the report for the college mentor */
report(m){const o=sheet();if(m.pic&&/^data:image\/jpeg/.test(m.pic))try{const q=o.D.getImageProperties(m.pic),h=34,w=Math.min(34,h*q.width/q.height);o.D.addImage(m.pic,'JPEG',190-w,14,w,w*q.height/q.width)}catch(x){}o.T('Internship Progress Report',{b:1,z:17,c:1,g:5});o.T('Date: '+MVI.nice(Date.now())+'          Internship no: '+m.no,{b:1,g:5});o.table([['Student',m.name],['Internship type',m.kind||''],...base(m),['Mentor',(m.mentor||'')+(m.mid?', ID '+m.mid:'')],['HOD',m.hod||''],['Status',m.status],['Start date',m.start?MVI.nice(m.start+'T12:00:00+05:30'):'Not chosen yet'],['Recorded classes',m.done.length+' finished'],['Last class',m.done.length?MVI.nice(m.done[m.done.length-1]):'Not started'],...(m.live?[['Live classes attended',m.live.length+' days']]:[]),['Offline week',m.week?MVI.nice(m.week+'T12:00:00+05:30')+', '+m.slot+' (planned by the student)':'Not told yet'],['Certificate day',m.cdate?MVI.nice(m.cdate+'T12:00:00+05:30')+', '+(m.ctime||''):'Not told yet'],['Visits at the office',(m.visits||[]).length?m.visits.length+' days: '+m.visits.map(d=>MVI.nice(d+'T12:00:00+05:30')).join(', '):'No visit yet'],['Feedback video',m.fv&&m.fv.on?'Recorded on '+MVI.nice(m.fv.on+'T12:00:00+05:30')+(m.fv.url?'. '+m.fv.url:''):'Not recorded yet'],['Final marks',m.marks||'Not given yet']]);if(m.done.length)o.T('Classes finished on: '+m.done.map((d,i)=>'class '+((m.cls?m.cls[i]:i)+1)+': '+new Date(d).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short'})).join('   '),{z:9.5});o.T('This report is made from the MasterVLSI student portal. The certificate is given as a hard copy at our office.',{z:10});o.end('Mentor signature','MasterVLSI Internship Report '+m.no+'.pdf')},
share(f){share=1;f()},
stamp,
offer(m,sg){letter({sg,no:m.no,date:MVI.nice(m.start),m,kind:'a free academic internship',rows:[['Internship type','Free internship'],['Classes','Recorded classes every day in the app, and 1 week at our institute'],['Internship mode','Hybrid'],PER(m)?['Internship period',PER(m)]:['Start date',m.startOn?MVI.nice(m.startOn+'T12:00:00+05:30'):'The day you choose in the app'],['Stipend','Nil. This is an academic training internship']],
terms:[...(sg?[]:['This is a plain copy. Complete your profile 100% in the app to get this letter with seal and signature.']),'Please attend from your start date. If you do not attend, the internship is withdrawn.',
'There is no fee for this internship. It is for learning. It does not include a stipend, and it is not a job offer or a promise of placement.',
'The 1 week of offline classes at our institute is compulsory. Register your tentative dates in the student portal. You can change them later.',
'The completion certificate has our seal and signature on the letterhead, so it is given only at our office. Bring your college ID card.',
'On your last visit we record a short feedback video, as our record that you attended. Your mentor can see your visits and progress.']})},
paid(f,date,sg){letter({sg,no:f.no||'',date,m:f,kind:'an academic internship',rows:[['Internship type','Paid internship'],['Classes','Recorded and live classes every day, and 1 week at our institute'],['Internship mode','Hybrid'],PER(f)?['Internship period',PER(f)]:['Start and finish date','As confirmed by the office'],['Stipend','Nil. This is an academic training internship']],
terms:['Your internship starts after your payment, your 100% complete profile and the office approval.',
(f.univ==='VTU'?'The fee is as per the VTU norms. Pay only on the VTU portal.':'Pay directly at the MasterVLSI office. For the payment, talk to Lipsa Jain on 90192 32425.'),
'This internship is for learning. It is not a job offer or a promise of placement.',
'The 1 week of offline classes at our institute is compulsory. Register your tentative dates in the student portal. You can change them later.',
'The completion certificate has our seal and signature on the letterhead, so it is given only at our office. Bring your college ID card.']})}}})();
