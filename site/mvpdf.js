/* Soft copies: offer letters only. The certificate is a hard copy from the office. No signature or stamp is ever drawn here. The office gives the signed copy. */
window.MVPDF=(()=>{
const FT='90192 32425, 78921 55615, 84315 20978  |  www.mastervlsi.com  |  Udayanagar, Bangalore 560016';
/* share: opens the phone's own share list (WhatsApp, Gmail, Drive). Otherwise the file is saved in Downloads */
let share=0;const can=()=>{try{return !!navigator.canShare&&navigator.canShare({files:[new File(['x'],'a.pdf',{type:'application/pdf'})]})}catch{return false}};
const fin=(D,name)=>{if(!share)return D.save(name);share=0;navigator.share({files:[new File([D.output('blob')],name,{type:'application/pdf'})],title:'MasterVLSI internship'}).catch(e=>{if(e.name!=='AbortError')D.save(name)})};
const sheet=()=>{const D=new jspdf.jsPDF({unit:'mm',format:'a4'}),L=20,R=190,o={D,y:52};D.addImage(LOGO,'PNG',60,14,90,90*228/955);
o.T=(s,p={})=>{D.setTextColor(20);D.setFont('helvetica',p.b?'bold':'normal');D.setFontSize(p.z||11);const a=D.splitTextToSize(s,R-L);D.text(a,p.c?105:L,o.y,{align:p.c?'center':'left'});o.y+=a.length*(p.z||11)*.42+(p.g??3.4)};
o.table=rows=>{rows.filter(r=>r[1]!=='').forEach(([a,b])=>{D.setFontSize(10.5);D.setFont('helvetica','normal');const w=D.splitTextToSize(String(b),112),h=Math.max(8,w.length*4.6+3.4);D.setDrawColor(200);D.rect(L,o.y-4,50,h);D.rect(L+50,o.y-4,120,h);D.setFont('helvetica','bold');D.text(a,L+3,o.y+1.4);D.setFont('helvetica','normal');D.text(w,L+53,o.y+1.4);o.y+=h});o.y+=5};
o.end=(right,name)=>{const y=Math.max(o.y+16,238);D.setDrawColor(60);D.line(L,y,90,y);D.setFontSize(10);D.setFont('helvetica','normal');D.text(['Lipsa Jain','Founder and CEO, MasterVLSI','Signature and stamp at the office'],L,y+5);if(right){D.line(120,y,R,y);D.text([right],120,y+5)}D.setFontSize(9);D.text(FT,105,286,{align:'center'});fin(D,name)};return o};
/* the offer letter: one A4 page. When names are very long, the text becomes a little smaller, so it always stays on one page */
const NAVY=[20,26,60],GREY=[92,98,120],RED=[226,27,34];
const letter=q=>{let D,y;for(const k of[1,.95,.9,.85]){D=new jspdf.jsPDF({unit:'mm',format:'a4'});const L=20,R=190,m=q.m,F=(b,z,c)=>{D.setFont('helvetica',b?'bold':'normal');D.setFontSize(z);D.setTextColor(...(c||[28,32,48]))},
P=(s,o={})=>{const z=(o.z||11)*k;F(o.b,z,o.c);const a=D.splitTextToSize(String(s),o.w||R-L);D.text(a,o.x||L,y);y+=a.length*z*.43+(o.g??3)*k;return a.length};
/* letterhead */
D.addImage(LOGO,'PNG',L-2,11,78,78*228/955);F(0,8.2,GREY);D.text(['1st Floor, opposite Vinayaka Temple, Udayanagar Main Road,','near Tin Factory bus stop, Bangalore 560016','90192 32425  |  78921 55615  |  84315 20978','www.mastervlsi.com'],R,15,{align:'right',lineHeightFactor:1.4});
D.setLineWidth(.5);D.setDrawColor(...NAVY);D.line(L,34,R,34);D.setLineWidth(1.4);D.setDrawColor(...RED);D.line(L,34,L+34,34);
/* title, reference number and date */
F(1,21,NAVY);D.text('Internship Offer Letter',L,47);
F(0,9,GREY);D.text('Reference no.',L,55);D.text('Issue date',R-46,55);F(1,11.5);D.text(q.no||'Given by the office',L,60.4);D.text(q.date,R-46,60.4);
y=71;P(m.name,{b:1,z:12.5,g:.8});P(m.college,{g:.6,w:130});P(m.univ&&m.univ!=='VTU'?m.univ:'Visvesvaraya Technological University (VTU)',{g:5,w:130});
P('Dear '+m.name+',',{g:2.6});P('MasterVLSI, Bangalore, is pleased to offer you '+q.kind+' in VLSI. Your details, as per your university records, are given below.',{g:4.4});
/* details, in two straight columns */
D.setLineWidth(.2);D.setDrawColor(205,209,224);D.line(L,y-3.6*k,R,y-3.6*k);
for(const[a,b]of[['Student name',m.name],['USN / Registration no.',m.usn],['College',m.college],['University',m.univ||'VTU'],...q.rows]){const z=10.5*k;F(0,z,GREY);D.text(a,L+2,y+1.3);F(1,z);const w=D.splitTextToSize(String(b),114);D.text(w,L+54,y+1.3);y+=w.length*z*.43+2.9*k;D.line(L,y-3.2*k,R,y-3.2*k)}
y+=4.4*k;P('Terms of the internship',{b:1,z:11.5,c:NAVY,g:2});
q.terms.forEach((x,i)=>{const z=10*k;F(1,z,NAVY);D.text(String(i+1)+'.',L,y);F(0,z);const w=D.splitTextToSize(x,R-L-7);D.text(w,L+7,y);y+=w.length*z*.43+1.7*k});
if(y<=244)break}
/* signatures */
const s=Math.max(y+15,248);D.setLineWidth(.3);D.setDrawColor(...NAVY);D.line(20,s,86,s);D.line(124,s,190,s);
const T=(x,a,b,c)=>{D.setFont('helvetica','bold');D.setFontSize(10.5);D.setTextColor(28,32,48);const w=D.splitTextToSize(a,66);D.text(w,x,s+5);D.setFont('helvetica','normal');D.setFontSize(9);D.setTextColor(...GREY);D.text([b,c],x,s+5+w.length*4.4,{lineHeightFactor:1.35})};
T(20,'Lipsa Jain','Founder and CEO, MasterVLSI','Signature and stamp at the office');T(124,q.m.name,'I accept this internship','Student signature');
D.setLineWidth(.2);D.setDrawColor(205,209,224);D.line(20,281,190,281);D.setFontSize(8.5);D.text('Colleges and companies can check this internship number on www.mastervlsi.com/verify',105,286,{align:'center'});
fin(D,'MasterVLSI Internship Offer Letter.pdf')};
const base=m=>[['USN / Roll no.',m.usn],['University',m.univ||'VTU'],['College',m.college+(m.cplace?', '+m.cplace:'')],['Course and semester',m.course?m.course+(m.sem?', semester '+m.sem:''):'']];
return{can,fin,
/* the report for the college mentor */
report(m){const o=sheet();o.T('Internship Progress Report',{b:1,z:17,c:1,g:5});o.T('Date: '+MVI.nice(Date.now())+'          Internship no: '+m.no,{b:1,g:5});o.table([['Student',m.name],['Internship type',m.kind||''],...base(m),['Mentor',(m.mentor||'')+(m.mid?', ID '+m.mid:'')],['HOD',m.hod||''],['Status',m.status],['Start date',m.start?MVI.nice(m.start+'T12:00:00+05:30'):'Not chosen yet'],['Recorded classes',m.done.length+' finished'],['Last class',m.done.length?MVI.nice(m.done[m.done.length-1]):'Not started'],...(m.live?[['Live classes attended',m.live.length+' days']]:[]),['Offline week',m.week?MVI.nice(m.week+'T12:00:00+05:30')+', '+m.slot+' (planned by the student)':'Not told yet'],['Certificate day',m.cdate?MVI.nice(m.cdate+'T12:00:00+05:30')+', '+(m.ctime||''):'Not told yet'],['Visits at the office',(m.visits||[]).length?m.visits.length+' days: '+m.visits.map(d=>MVI.nice(d+'T12:00:00+05:30')).join(', '):'No visit yet'],['Feedback video',m.fv&&m.fv.on?'Recorded on '+MVI.nice(m.fv.on+'T12:00:00+05:30')+(m.fv.url?'. '+m.fv.url:''):'Not recorded yet'],['Final marks',m.marks||'Not given yet']]);if(m.done.length)o.T('Classes finished on: '+m.done.map((d,i)=>(i+1)+') '+new Date(d).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short'})).join('   '),{z:9.5});o.T('This report is made from the MasterVLSI student portal. The certificate is given as a hard copy at our office.',{z:10});o.end('Mentor signature','MasterVLSI Internship Report '+m.no+'.pdf')},
share(f){share=1;f()},
offer(m){letter({no:m.no,date:MVI.nice(m.start),m,kind:'a free academic internship',rows:[['Internship type','Free internship'],['Classes','Recorded classes every day in the app, and 1 week at our institute'],['Start date',m.startOn?MVI.nice(m.startOn+'T12:00:00+05:30'):'The day you choose in the app, after your profile is complete']],
terms:[...(!m.no?['This is a soft copy. The office gives the internship number after it gets your details.']:!m.profile?['This letter becomes valid after you complete your profile in the app.']:[]),
'Please attend from your start date. If you do not attend, the internship is withdrawn.',
'There is no fee for this internship. It is for learning. It does not include a stipend, and it is not a job offer or a promise of placement.',
'The 1 week of offline classes at our institute is compulsory. Register your tentative dates in the student portal. You can change them later.',
'The completion certificate has our seal and signature on the letterhead, so it is given only at our office. Bring your college ID card.',
'On your last visit we record a short feedback video, as our record that you attended. Your mentor can see your visits and progress.']})},
paid(f,date){letter({no:f.no||'',date,m:f,kind:'an academic internship',rows:[['Internship type','Paid internship'],['Classes','Recorded and live classes every day, and 1 week at our institute'],['Start and finish date','As confirmed by the office']],
terms:['This is a soft copy. Please message Lipsa Jain on 90192 32425, visit the institute and collect your signed and stamped hard copy. Your internship starts after that.',
(f.univ==='VTU'?'The fee is as per the VTU norms. Pay only on the VTU portal.':'Pay directly at the MasterVLSI office. For the payment, talk to Lipsa Jain on 90192 32425.'),
'This internship is for learning. It is not a job offer or a promise of placement.',
'The 1 week of offline classes at our institute is compulsory. Register your tentative dates in the student portal. You can change them later.',
'The completion certificate has our seal and signature on the letterhead, so it is given only at our office. Bring your college ID card.']})}}})();
