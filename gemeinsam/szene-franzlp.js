/* Bausteine für Szenen: franzlp. Gebaut aus schule-quellen mit franzoesisch/lernpfade/szene/einbau_lp.py, hier nichts ändern. */
window.SZENE_FRANZLP=function(){
/* ================= Französisch-Lernpfade: feste Besetzung, Gespräch, Schilder =================
   Zustand aus der Seite (seite-fr.js): V.z Zeile des Gesprächs (-1 davor), V.u Sekunden seit Beginn der Zeile, V.wer Sprecher, V.text Satz,
   V.g angetippte Dinge {name: Schild}, V.k.b Kasten der Sprechblase (zum Antippen) */
/* name: [Kopf, Farbe, Größe, Hose oder 0 für Rock, Anzeigename] – dieselbe Person sieht immer gleich aus */
const CAST={lea:['k10','#cf8a5e',.68,'#4f5a82','Léa'],hugo:['k6','#6f96c4',.69,'#54506a','Hugo'],malik:['k5','#79a87a',.69,'#4a4a66','Malik'],chloe:['k12','#bd7f9f',.68,0,'Chloé'],emma:['k9','#d6b058',.54,0,'Emma'],theo:['k1','#5f9a9c',.76,'#54506a','Théo'],yasmine:['k15','#c07a6a',.7,0,'Yasmine'],jana:['k14','#8fa4cc',.7,'#54506a','Jana'],
 prof:['f4','#8a7ab4',.82,0,'la prof|die Lehrerin'],pere:['m14','#5a7c9c',.86,'#4a4a66','le père|der Vater'],mere:['f2','#b06a78',.82,0,'la mère|die Mutter'],mamie:['f8','#8e98b4',.8,0,'la grand-mère|die Großmutter'],papi:['m8','#8c9474',.83,'#5a5468','le grand-père|der Großvater'],vend:['m2','#8fa0b4',.86,'#4a4a66','le vendeur|der Verkäufer'],gardien:['m10','#7a8494',.86,'#4a4a66','le gardien|der Hausmeister']};
const wer=(q,x,dir=1,o={})=>{const[k0,f,k,h]=CAST[q],p=fig(k0,x,o.f||f,dir,{k:o.k||k,hose:h,...o});p.wer=q;return p};
const wsitz=(q,x,dir=1,o={})=>{const[k0,f,k,h]=CAST[q],p=sitz(k0,x,o.f||f,dir,{k:o.k||k,hose:h,...o});p.wer=q;return p};
/* WM: malen und mit dem Namen der Rolle anmelden */
const WM=(f,name)=>{const s=name||CAST[f.wer][4];return M(f,0,s.includes('|')?s:s+'|'+s)};
/* ab(i,a,b): 0 vor Sekunde a der Zeile i, 1 nach Sekunde b (und in allen späteren Zeilen) */
const ab=(i,a=0,b=a+.8)=>{const z=V.z==null?-1:V.z;return z>i?1:z<i?0:k(V.u||0,a,0,b,1)};
/* dann(i,a,b,c,d): steigt von a bis b, fällt von c bis d, nur in Zeile i */
const dann=(i,a,b,c0=b+1.4,d=c0+.6)=>(V.z===i?k(V.u||0,a,0,b,1,c0,1,d,0):0);
/* hoert/nickt: kleine Kopfbewegung dessen, der zuhört */
const nickt=(f,i,a=1.2)=>{if(V.z===i)f.p.nod+=.09*k(V.u||0,a,0,a+.3,1,a+.6,0,a+.9,1,a+1.3,0)};
const umbruch=(s,m)=>{if(s.length<=m)return[s];const w=s.split(' '),L=Math.ceil(s.length/m),z=s.length/L;let a=[''],i=0;for(const q of w){if(a[i].length&&a[i].length+q.length/2>z&&i<L-1)a[++i]='';a[i]+=(a[i]?' ':'')+q}return a.map(x=>x.replace(/ (?=[?!:;»])/g,'\u00a0'))};
/* rede([Figur der Rolle 0, Figur der Rolle 1, …], {m: Zeichen je Zeile, y, x:{rolle: Mitte}}): Sprechblase mit dem Satz der Zeile über dem Kopf des Sprechers */
const rede=(F,o={})=>{V.k&&(V.k.b=0);if(!V.text||V.z==null||V.z<0)return;const f=F[V.wer];if(!f)return;const g=o.g||19,L=umbruch(V.text.replace(/'/g,'’'),o.m||24),F0='Georgia,"Times New Roman",serif';c.font=`700 ${g*passt(700,F0)}px ${F0}`;const br=Math.max(...L.map(q=>c.measureText(q).width)),w=br+(V.still?28:52),h=L.length*g*1.16+15,kx=kopfx(f),ky=scheitel(f)-1,
 x=cl(o.x&&o.x[V.wer]!=null?o.x[V.wer]:kx-f.dir*w*.16,w/2+4,W-w/2-4),y=o.y&&o.y[V.wer]!=null?o.y[V.wer]:Math.max(h/2+4,ky-13-h/2);
 blase(x,y,w,h,'',kx+f.dir*2,ky,{});L.forEach((q,i)=>wort(q,x+(V.still?0:12),y+g*.34+(i-(L.length-1)/2)*g*1.16,g,'#2e2b48',{b:700}));
 /* Lautsprecher, nur wo man ihn antippen kann */if(V.still)return;const sx=x-w/2+17;vl([[sx-7,y-3.4],[sx-3,y-3.4],[sx+2.4,y-8],[sx+2.4,y+8],[sx-3,y+3.4],[sx-7,y+3.4]],'#4f5fa0',0);c.strokeStyle='#4f5fa0';c.lineWidth=1.8;c.lineCap='round';for(const r of[5,9]){c.beginPath();c.arc(sx+2,y,r,-.75,.75);c.stroke()}
 if(V.k)V.k.b=[x-w/2,y-h/2,w,h]};
/* etikett(name,x,y): goldener Punkt am Ding (antippbar, auch wenn er neben dem Ding liegt), nach dem Antippen das Wort */
const etikett=(name,x,y,o={})=>{const s=V.g&&V.g[name],B=o.b||[x,y],q=OL.filter(a=>a[0]===name||FR[a[0]]===name).pop();n(name,q?q[1]:name,B[0]-17,B[1]-17,34,34,1);if(!s){[x,y]=B;const u=.5+.5*Math.sin(T*2.2+x);pkt(x,y,9+1.2*u,'rgba(255,214,120,.35)');pkt(x,y,6.4,'#2b2450');pkt(x,y,4.6,'#ffce62');return}const g=o.g||17,F0=SCHRIFT;c.font=`700 ${g*1.12*passt(600,SCHRIFT)}px ${SCHRIFT}`;const w=c.measureText(s).width+18,X=cl(x,w/2+4,W-w/2-4),h=g*1.5;lage(P2(p=>p.roundRect(X-w/2,y-h/2,w,h,h/2)),o.f||'#ffd88a',.5);wort(s,X,y+g*.38,g*1.12,'#2a2344',{b:700,f:SCHRIFT})};
/* Straßenschild, Ladenschild */
const schildF=(x,y,s,o={})=>{const g=o.g||12,w=o.w||s.length*g*.6+14;kst(x-w/2,y-g*.95,w,g*1.6,o.f||'#35487c',2,.5);wort(s,x,y+g*.3,g,o.t||'#fffaf0',{b:700})};
/* Schürze vor dem Körper */
const schuerze=(f,F='#f2ead8')=>{const A=f.vorArm;f.vorArm=null;const q=draussen(f,()=>{const kk=f.k,x=f.x+f.dir*4*kk,y=GR-f.hoch;c.globalAlpha=.96;lage(P2(p=>{p.moveTo(x-11*kk,y-118*kk);p.lineTo(x+11*kk,y-118*kk);p.lineTo(x+16*kk,y-96*kk);p.lineTo(x+17*kk,y-52*kk);p.lineTo(x-17*kk,y-52*kk);p.lineTo(x-16*kk,y-96*kk);p.closePath()}),F,.3);c.globalAlpha=1});f.vorArm=A?(()=>{q();A()}):q};
/* alle Namen zweisprachig: „la table – der Tisch“ */
const zweisprachig=()=>{for(const a of OL)if(!a[7]){const f=FR[a[0]]||a[0];a[0]=f;a[1]=f===a[1]?f:f+' – '+a[1];a[7]=1}};
/* Litfaßsäule (colonne Morris): x Mitte, fn(w,h) malt das Plakat */
const morris=(x,y,k1,fn,F='#4a6a5c')=>mitte(x,y,0,()=>{kst(-26,-8,52,8,mc(F,'#2a1c48',.3),1,.5);kst(-22,-128,44,120,F,2,.8);kst(-19,-122,38,92,'#f2e8d4',1,.3);c.save();c.beginPath();c.rect(-18,-121,36,90);c.clip();c.translate(-18,-121);if(fn)stillP(()=>fn(36,90));c.restore();kst(-29,-138,58,11,mc(F,LI.w,.12),2,.6);lage(P2(p=>{p.moveTo(-25,-138);p.quadraticCurveTo(-22,-158,-4,-164);p.lineTo(4,-164);p.quadraticCurveTo(22,-158,25,-138);p.closePath()}),oben(F,-164,26),.6);li([[0,-164],[0,-176]],F,2.6);pkt(0,-177,3,'#d8b45c');for(const q of[-14,14])li([[q,-26],[q,-12]],'rgba(20,20,40,.25)',1.4)},k1);
/* Besen: Hände bei h1 (oben) und h2 (unten), Borsten auf dem Boden bei bx */
const besen=(f,bx,F='#c9a468')=>{const d=f.dir,k0=f.k,A=[f.x+d*20*k0,GR-112*k0],P=[bx,GR-9],q=u=>[mix(A[0],P[0],u),mix(A[1],P[1],u)],o=q(.1),un=q(.42);greift(f,un[0],un[1],0,1);greift(f,o[0],o[1],1,1);f.zuA=f.zuB=1;li([q(-.14),P],'#8a5a3c',3);vl([[bx-11,GR],[bx+11,GR],[bx+5,GR-11],[bx-5,GR-11]],F,.4)};
/* Schulbank von der Seite mit Heft */
const pultS=(x,w=64,f='#b98a5c')=>{schulT(x,w,GR-50,f)};
/* Türschild und Klassentür */
const klassentuer=(x,s,f='#6f8f94')=>{tuer(x,GR-6,52,118,f,{glas:'#cfe0e4'});tuerschild(x+26,GR-136,s,12)};
/* Heft und Federmappe auf dem Tisch */
const heftL=(x,y,f='#7f9ab8')=>{kst(x-15,y-2.4,30,2.4,f,.6,.2);kst(x-13,y-4,26,1.8,'#fffaf0',.4,.1)};
const mappeF=(x,y,f='#b8745c')=>{kst(x-14,y-8,28,8,f,3.5,.4);li([[x-11,y-5.4],[x+10,y-5.4]],'rgba(255,245,220,.7)',1.1)};
/* legt(f,i,a,x,y,fn,griff): in Zeile i holt die Hand ab Sekunde a etwas unter der Theke hervor und stellt es bei (x,y) ab; danach steht es dort.
   fn malt das Ding mit der Standfläche bei 0,0; griff = Höhe, in der die Faust es hält. Vor M(f) aufrufen, das Ergebnis nach der Theke */
const legt=(f,i,a,x,y,fn,griff=18,von)=>{const z=V.z==null?-1:V.z,u=z===i?(V.u||0)-a:z>i?9:-1;if(u<0)return()=>{};const[X0,Y0]=von||[f.x+f.dir*22,y+26],p=k(u,0,0,1,1),r=k(u,1.3,0,2,1),X=mix(X0,x,p),Y=mix(Y0,y,p)-16*Math.sin(Math.PI*p);/* ein Schritt zur Seite, wenn der Arm nicht reicht */{const A=69*f.k,dy=y-griff-(GR-(f.hoch||0)-166*f.k),R=Math.sqrt(Math.max(200,A*A-dy*dy));f.x+=f.dir*Math.max(0,Math.abs(x-f.x)-R)*Math.min(1,p*1.6)*(1-r)}if(u<2.1){greift(f,mix(X,f.x+f.dir*18,r),mix(Y-griff,y-10,r),0,1);f.zuA=u<1.2?1:0;if(u<1.2)haelt(f,()=>mitte(0,griff,0,fn))}return()=>{if(u>=1.2)mitte(X,Y,0,fn)}};
/* Papiertüte mit Henkel, Inhalt schaut oben heraus */
const tuetchen=(b,h,hk,inh,F='#d9bd8c')=>{c.strokeStyle=mc(F,'#2a1c48',.3);c.lineWidth=2;c.beginPath();c.moveTo(-b*.6,-h);c.quadraticCurveTo(0,-h-2*hk,b*.6,-h);c.stroke();vl([[-b,0],[b,0],[b+2,-h],[-b-2,-h]],mc(F,'#2a1c48',.16),.4);inh();vl([[-b,0],[b,0],[b+1.6,-h*.8],[-b-1.6,-h*.8]],seite(F,-b,2*b),.4)};
/* hinter(fn): Wer hinter einer Theke steht, hat keine Füße und keinen Schatten davor */
const hinter=fn=>{c.save();c.beginPath();c.rect(-9,-9,W+18,GR-3);c.clip();fn();c.restore()};

};
