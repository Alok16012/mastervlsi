/* Offer letters: 5 pages. The signed one opens only when the server sends the signature (after the office approval). The certificate is always a hard copy from the office. */
window.MVPDF=(()=>{
/* Company details for every letter and paper. Write only what is on a real certificate. An empty one is not printed.
   aicte: our company account on internship.aicte-india.org is approved     pm: only if the PM Internship Scheme gives a number     vtu: we have a company login on vtu.internyet.in */
const CO={name:'MasterVLSI',msme:'UDYAM-KR-03-0479264',gst:'29EGSPK7470J1ZG',aicte:'Approved, 13 August 2025',pm:'',vtu:'Listed on vtu.internyet.in',addr:'1st Floor, opposite Vinayaka Temple, Udayanagar Main Road, near Tin Factory bus stop, Bangalore 560016',web:'www.mastervlsi.com',mail:'mastervlsitraining@gmail.com',tel:'84315 20978, 90192 32425'};
const REG=()=>[['MSME (Udyam) no.',CO.msme],['GSTIN',CO.gst],['AICTE Internship Portal',CO.aicte],['PM Internship Scheme no.',CO.pm],['VTU internship portal',CO.vtu]].filter(r=>r[1]);
/* the period that the student typed from the portal, or the VTU dates of the office for a student who has not chosen. Dates chosen in the app come first (dl) */
const PER=m=>{const p=m.pp&&m.pp.fr&&!m.dl?m.pp:m.sd?null:m.vd;return p&&p.fr&&p.to?MVI.nice(p.fr+'T12:00:00+05:30')+' to '+MVI.nice(p.to+'T12:00:00+05:30'):''};
const FT='84315 20978, 90192 32425, 78921 55615  |  www.mastervlsi.com  |  Udayanagar, Bangalore 560016';
/* share: opens the phone's own share list (WhatsApp, Gmail, Drive). Otherwise the file is saved in Downloads */
let share=0;const can=()=>{try{return !!navigator.canShare&&navigator.canShare({files:[new File(['x'],'a.pdf',{type:'application/pdf'})]})}catch{return false}};
const fin=(D,name)=>{if(!share)return D.save(name);share=0;navigator.share({files:[new File([D.output('blob')],name,{type:'application/pdf'})],title:'MasterVLSI internship'}).catch(e=>{if(e.name!=='AbortError')D.save(name)})};
const sheet=()=>{const D=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true}),L=20,R=190,o={D,y:52};D.addImage(LOGO,'PNG',60,14,90,90*228/955);
o.T=(s,p={})=>{D.setTextColor(20);D.setFont('helvetica',p.b?'bold':'normal');D.setFontSize(p.z||11);const a=D.splitTextToSize(s,R-L);D.text(a,p.c?105:L,o.y,{align:p.c?'center':'left'});o.y+=a.length*(p.z||11)*.42+(p.g??3.4)};
o.table=rows=>{rows.filter(r=>r[1]!=='').forEach(([a,b])=>{D.setFontSize(10.5);D.setFont('helvetica','normal');const w=D.splitTextToSize(String(b),112),h=Math.max(8,w.length*4.6+3.4);D.setDrawColor(200);D.rect(L,o.y-4,50,h);D.rect(L+50,o.y-4,120,h);D.setFont('helvetica','bold');D.text(a,L+3,o.y+1.4);D.setFont('helvetica','normal');D.text(w,L+53,o.y+1.4);o.y+=h});o.y+=5};
o.end=(right,name)=>{const y=Math.max(o.y+16,238);D.setDrawColor(60);D.line(L,y,90,y);D.setFontSize(10);D.setFont('helvetica','normal');D.text(['Lipsa Jain','Founder and CEO, MasterVLSI','Signature and stamp at the office'],L,y+5);if(right){D.line(120,y,R,y);D.text([right],120,y+5)}D.setFontSize(9);D.text(FT,105,286,{align:'center'});fin(D,name)};return o};
/* the signature and the stamp: they are never in the website files. The server sends them only to a signed-in student whose profile is 100% complete */
const stamp=(D,x,y,g)=>{if(!g)return;if(g.sign)D.addImage(g.sign,'PNG',x,y-15,38,14);if(g.seal)D.addImage(g.seal,'PNG',x+40,y-19,54,54*.33)};
/* the offer letter: page 1 is only the letter, page 2 the terms, page 3 trainer and CEO, page 4 how to reach and PG, page 5 companies. When names are very long, the text becomes a little smaller, so the letter always stays on one page */
const NAVY=[20,26,60],GREY=[92,98,120],RED=[226,27,34];
const vtu_=m=>!m.univ||/VTU|Visves/i.test(m.univ),rule_=m=>vtu_(m)?'the VTU guidelines':'the guidelines of your university';
/* page 2 of the letter: about the internship, and the terms. One line for each point */
const PAGE2=(m,paid)=>[['About the internship',[
'Duration: '+(ED(m)?LEN(m)+', as selected by the student.':'4 months with holidays. That is 90 working days, without Saturdays, Sundays and government holidays.')+' The daily hours are as per '+rule_(m)+'.',
'Dates: '+(ED(m)?'the student selected '+N_(m.sd)+' as the start date and '+N_(ED(m))+' as the end date.':'the start date is '+N_(m.sd||MVI.SD0)+(m.sd?', as selected by the student':'')+'. The end date is after 90 working days from Monday to Friday, about 4 months.')+' The final dates depend only on '+rule_(m)+'. We inform you in the student portal and in your WhatsApp group.',
'Teaching mode: hybrid. Online and offline classes both, as per '+rule_(m).replace('guidelines','norms')+'.',
'Topics: digital design, Linux, ASIC flow, and an understanding of Verilog, SystemVerilog and UVM'+(paid?', with SoC verification and high-speed protocols.':'.'),
'Project: one project in Verilog, SystemVerilog or UVM. Your trainer gives you the project and guides you.',
'Working days: Monday to Friday. Saturday, Sunday and government holidays are closed for internship students.',
'Mentor access: your college mentor can see your attendance and progress with one link. Your college faculty can also visit our institute, with the date informed before.',
'College papers: company details, syllabus, letter to the HOD, diary, joining report and report format are in Documents in the student portal, after you complete your profile.']],
['Your activities and responsibilities',[
'Attend the online and offline classes, and practise each topic. The student portal records your attendance.',
'Complete your project with the guidance of the trainer.',
vtu_(m)?'Write your internship diary every day, on paper and on the VTU portal. Write your report in the format of your college.':'Write your internship diary and report in the format of your college.',
'Attend the reviews of your college. For the external guide details and marks, inform our office early with the date and the format.']],
['Terms and conditions',[
'Your name, register number (USN) and college must be the same as in your university records. If anything is wrong, inform our office at once.',
vtu_(m)?'VTU asks every student to register on the VTU internship portal. This letter does not replace that registration. For a custom internship, start only after VTU approves it on the portal.':'Start only after your college approves this internship. If your autonomous college is under VTU, please ask your HOD about the VTU internship portal also.',
...(vtu_(m)?['Accept only one internship. When your MasterVLSI offer is released on the VTU portal, accept it at once. The seats are limited. If you do not accept on time, our HR team can cancel it and give the seat to another student.']:[]),
'The internship is for '+LEN(m)+', as per '+rule_(m)+'. '+(vtu_(m)?'If VTU gives new guidelines, the new duration applies.':'If your university asks for a different duration, inform our office before you start.'),
'Attend from your start date. If you do not attend, the internship is withdrawn.',
paid?'The internship is confirmed after your payment, your complete profile and the office approval. '+(vtu_(m)?'The fee is as per the VTU norms, and it is paid only on the VTU portal.':'The fee is paid directly at the MasterVLSI office.'):'There is no fee for the free internship. A change to the paid internship is possible only before our office approves your profile.',
'This is an academic training internship. It does not include a stipend, and it is not a job offer or a promise of placement.',
'The completion certificate is given after the classes and the project. Collect it at our office with your college ID card.',
'The evaluation sheet and the final marks are completed at our office. On your last visit we record a short feedback video, as our record of your attendance.']]];
const letter=q=>{let D,y;const F2=(b,z,c)=>{D.setFont('helvetica',b?'bold':'normal');D.setFontSize(z);D.setTextColor(...(c||[28,32,48]))};for(const k of[1,.95,.9,.85]){D=new jspdf.jsPDF({unit:'mm',format:'a4',compress:true});const L=20,R=190,m=q.m,F=(b,z,c)=>{D.setFont('helvetica',b?'bold':'normal');D.setFontSize(z);D.setTextColor(...(c||[28,32,48]))},
P=(s,o={})=>{const z=(o.z||11)*k;F(o.b,z,o.c);const a=D.splitTextToSize(String(s),o.w||R-L);D.text(a,o.x||L,y);y+=a.length*z*.43+(o.g??3)*k;return a.length};
/* letterhead */
D.addImage(LOGO,'PNG',L-2,11,78,78*228/955);F(0,8.2,GREY);D.text(['1st Floor, opposite Vinayaka Temple, Udayanagar Main Road,','near Tin Factory bus stop, Bangalore 560016','84315 20978  |  90192 32425  |  78921 55615','www.mastervlsi.com'],R,15,{align:'right',lineHeightFactor:1.4});
D.setLineWidth(.5);D.setDrawColor(...NAVY);D.line(L,34,R,34);D.setLineWidth(1.4);D.setDrawColor(...RED);D.line(L,34,L+34,34);
/* title, reference number and date */
F(1,21,NAVY);D.text('Internship Offer Letter',L,47);
F(0,9,GREY);D.text('Reference no.',L,55);D.text('Issue date',R-46,55);F(1,11.5);D.text(q.no||'Given by the office',L,60.4);D.text(q.date,R-46,60.4);
/* the photo of the student, from his profile, on the signed letter */
const pic=q.sg&&/^data:image\/jpeg/.test(q.sg.pic||'')?q.sg.pic:'';if(pic)try{const i=D.getImageProperties(pic),r=Math.min(27/i.width,32/i.height),w=i.width*r,h=i.height*r;D.addImage(pic,'JPEG',R-w,64,w,h);D.setLineWidth(.2);D.setDrawColor(205,209,224);D.rect(R-w,64,w,h)}catch{}
y=71;P(m.name,{b:1,z:12.5,g:.8,w:pic?135:170});P(m.college+(m.cplace?', '+m.cplace:''),{g:.6,w:pic?135:150});P(m.univ&&m.univ!=='VTU'?m.univ:'Visvesvaraya Technological University (VTU)',{g:5,w:130});
P('Subject: Offer of internship in VLSI design and verification',{b:1,g:4,c:NAVY});P('Dear '+m.name+',',{g:2.6});P('We are pleased to offer you '+q.kind+' of '+LEN(m).split(' (')[0]+', in hybrid mode, in VLSI design and verification at MasterVLSI, Bangalore. Your details, as per your university records, are given below.',{g:5.4});
/* details, in two straight columns */
D.setLineWidth(.2);D.setDrawColor(205,209,224);D.line(L,y-3.6*k,R,y-3.6*k);
for(const[a,b]of[['Student name',m.name],['Register number (USN)',m.usn],['College',m.college+(m.cplace?', '+m.cplace:'')],['University',m.univ||'VTU'],...q.rows]){const z=10.5*k;F(0,z,GREY);D.text(a,L+2,y+1.3);F(1,z);const w=D.splitTextToSize(String(b),114);D.text(w,L+54,y+1.3);y+=w.length*z*.43+2.9*k;D.line(L,y-3.2*k,R,y-3.2*k)}
y+=4*k;P('During this internship, you learn how a chip is designed and verified, and you complete one project. The details of the internship and the terms and conditions are on page 2 of this letter.'+(window.MVSTAY?' Your trainer, how to reach us, PGs and nearby companies are on pages 3 to 5.':''),{g:3.4});P('We welcome you to MasterVLSI and wish you a good learning experience.',{g:4.4});P('Yours sincerely,',{g:.8});P('For MasterVLSI',{b:1,g:0});
if(y<=(q.sg?229:238))break}
/* signatures */
const s=Math.max(y+15,248);D.setLineWidth(.3);D.setDrawColor(...NAVY);D.line(20,s,86,s);D.line(124,s,190,s);
const T=(x,a,b,c)=>{D.setFont('helvetica','bold');D.setFontSize(10.5);D.setTextColor(28,32,48);const w=D.splitTextToSize(a,66);D.text(w,x,s+5);D.setFont('helvetica','normal');D.setFontSize(9);D.setTextColor(...GREY);D.text([b,c],x,s+5+w.length*4.4,{lineHeightFactor:1.35})};
stamp(D,20,s,q.sg);q.sg?T(20,q.sg.name,q.sg.post+', MasterVLSI','Authorised signatory'):T(20,'Lipsa Jain','Founder and CEO, MasterVLSI','Issued online by MasterVLSI');T(124,q.m.name,'I accept this internship','Student signature');
const G=REG(),gw=170/G.length;D.setFillColor(243,244,250);D.setDrawColor(205,209,224);D.setLineWidth(.2);D.rect(20,271,170,11,'FD');G.forEach(([a,b],i)=>{const x=20+gw*(i+.5);if(i)D.line(20+gw*i,271,20+gw*i,282);D.setFont('helvetica','normal');D.setFontSize(7.5);D.setTextColor(...GREY);D.text(a,x,275,{align:'center'});D.setFont('helvetica','bold');D.setTextColor(...NAVY);let z=G.length>3?8:9.5;D.setFontSize(z);while(D.getTextWidth(b)>gw-3&&z>5.5)D.setFontSize(z-=.25);D.text(b,x,279.4,{align:'center'})});D.setFont('helvetica','normal');D.setTextColor(...GREY);D.setFontSize(8.5);D.text('Colleges and companies can check this internship number on www.mastervlsi.com/verify',105,288,{align:'center'});
/* page 2 */
D.addPage();D.addImage(LOGO,'PNG',18,11,78,78*228/955);F2(0,9,GREY);D.text(['Internship Offer Letter',D.splitTextToSize(q.m.name,88)[0],q.no||''],190,18,{align:'right',lineHeightFactor:1.5});D.setLineWidth(.5);D.setDrawColor(...NAVY);D.line(20,34,190,34);D.setLineWidth(1.4);D.setDrawColor(...RED);D.line(20,34,54,34);
/* the text becomes a little smaller till everything stays on this page */
for(const z of[10.8,10.4,10,9.6,9.2,8.8]){const h_=z*.44,g_=z*.19;let v=44;const draw=on=>{v=44;q.page2.forEach(([h,L])=>{F2(1,z+2.8,NAVY);if(on)D.text(h,20,v);v+=h_*1.5;L.forEach(x=>{const c=(/^[A-Z][a-z ]{2,18}: /.exec(x)||[''])[0].trim();if(on){D.setFillColor(...RED);D.circle(22,v-1.15,.7,'F')}let tw=0;if(c){F2(1,z);if(on)D.text(c,26,v);tw=D.getTextWidth(c)+1.6}F2(0,z);const W=x.slice(c.length).trim().split(' ');let l='',o=tw;const put=()=>{if(on)D.text(l,26+o,v);l='';o=0};W.forEach(w=>{const n=l?l+' '+w:w;if(D.getTextWidth(n)>164-o){put();v+=h_;l=w}else l=n});put();v+=h_+g_});v+=h_*.9});return v};if(draw(0)<=277||z===8.8){draw(1);break}}
D.setLineWidth(.2);D.setDrawColor(205,209,224);D.line(20,279,190,279);F2(0,8.5,GREY);D.text(['For any help: 84315 20978, 90192 32425 or 78921 55615  |  mastervlsitraining@gmail.com','Page 2 of '+(window.MVSTAY?MVSTAY.pages:2)],105,284,{align:'center',lineHeightFactor:1.4});
/* trainer and CEO, how to reach and PG, companies */
if(window.MVSTAY)try{MVSTAY.pdf(D,F2,n=>{D.setLineWidth(.2);D.setDrawColor(205,209,224);D.line(20,282,190,282);F2(0,8.5,GREY);D.text('Internship Offer Letter  |  84315 20978, 90192 32425, 78921 55615  |  Page '+n+' of '+MVSTAY.pages,105,287,{align:'center'})})}catch(e){console.error(e)}
fin(D,q.sg?'MasterVLSI Internship Offer Letter Signed.pdf':'MasterVLSI Internship Offer Letter.pdf')};
/* the expected start of this year. The final date comes from VTU or the university */
const N_=x=>MVI.nice(x+'T12:00:00+05:30'),TW=' (tentative)',/* start and end: confirmed by the office, or chosen by the student */
/* the end date of the student, only for his own start date */
ED=m=>m.ed&&m.sd&&!PER(m)&&(!m.startOn||m.waitPaid||m.paidI||m.startOn===m.sd)?m.ed:'',LEN=m=>MVI.sdLen(m.sd,ED(m)),
WHEN=m=>m.startOn&&!m.waitPaid&&!m.paidI?[['Start date',N_(m.startOn)],['End date',N_(ED(m)||MVI.sdEnd(m.startOn))+TW]]:m.sd?[['Start date',N_(m.sd)+TW],['End date',N_(ED(m)||MVI.sdEnd(m.sd))+TW]]:[['Start date',N_(MVI.SD0)+TW],['End date',N_(MVI.sdEnd(MVI.SD0))+TW]];
const base=m=>[['Register number (USN)',m.usn],['University',m.univ||'VTU'],['College',m.college+(m.cplace?', '+m.cplace:'')],['Course and semester',m.course?m.course+(m.sem?', semester '+m.sem:''):'']];
return{can,fin,CO,REG,
/* the report for the college mentor */
report(m){const o=sheet();if(m.pic&&/^data:image\/jpeg/.test(m.pic))try{const q=o.D.getImageProperties(m.pic),h=34,w=Math.min(34,h*q.width/q.height);o.D.addImage(m.pic,'JPEG',190-w,14,w,w*q.height/q.width)}catch(x){}o.T('Internship Progress Report',{b:1,z:17,c:1,g:5});o.T('Date: '+MVI.nice(Date.now())+'          Internship no: '+m.no,{b:1,g:5});o.table([['Student',m.name],['Internship type',m.kind||''],...base(m),['Mentor',(m.mentor||'')+(m.mid?', ID '+m.mid:'')],['HOD',m.hod||''],['Status',m.status],['Start date',m.start?MVI.nice(m.start+'T12:00:00+05:30'):'Not chosen yet'],['Recorded classes',m.done.length+' finished'],['Last class',m.done.length?MVI.nice(m.done[m.done.length-1]):'Not started'],...(m.live?[['Live classes attended',m.live.length+' days']]:[]),['Offline classes',m.week?MVI.nice(m.week+'T12:00:00+05:30')+', '+m.slot+' (planned by the student)':'Not told yet'],['Certificate day',m.cdate?MVI.nice(m.cdate+'T12:00:00+05:30')+', '+(m.ctime||''):'Not told yet'],['Visits at the office',(m.visits||[]).length?m.visits.length+' days: '+m.visits.map(d=>MVI.nice(d+'T12:00:00+05:30')).join(', '):'No visit yet'],['Feedback video',m.fv&&m.fv.on?'Recorded on '+MVI.nice(m.fv.on+'T12:00:00+05:30')+(m.fv.url?'. '+m.fv.url:''):'Not recorded yet'],['Final marks',m.marks||'Not given yet']]);if(m.done.length)o.T('Classes finished on: '+m.done.map((d,i)=>'class '+((m.cls?m.cls[i]:i)+1)+': '+new Date(d).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short'})).join('   '),{z:9.5});o.T('This report is made from the MasterVLSI student portal. The certificate is given as a hard copy at our office.',{z:10});o.end('Mentor signature','MasterVLSI Internship Report '+m.no+'.pdf')},
share(f){share=1;f()},
stamp,
offer(m,sg){letter({sg,no:m.no,date:MVI.nice(m.start),m,kind:'a free academic internship',rows:[['Internship type','Free internship'],['Duration',LEN(m)],['Teaching mode','Hybrid (online and offline classes)'],...(PER(m)?[['Internship period',PER(m)]]:WHEN(m)),['Stipend','Nil. This is an academic training internship']],
page2:PAGE2(m,0)})},
paid(m,date,sg){const f=m={...m,startOn:''};letter({sg,no:f.no||'',date,m:f,kind:'an academic internship',rows:[['Internship type','Paid internship'],['Duration',LEN(m)],['Teaching mode','Hybrid (online and offline, with live classes)'],...(PER(f)?[['Internship period',PER(f)]]:WHEN({...f,startOn:''})),['Stipend','Nil. This is an academic training internship']],
page2:PAGE2(f,1)})}}})();
