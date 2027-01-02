/* Suchbilder Ethik: eigene Bausteine. Gebaut aus schule-quellen ethik/szene/mittel_et.js, hier nichts ändern. */
window.SZENE_ETHIK=function(){
/* ================= Ethik: eigene Mittel (Familie Sommer, Raumzelle, Dinge) ================= */
/* Anmelden und Malen mit deutschem Namen */
const nn=(de,x,y,w,h,z)=>n(1,de,x,y,w,h,z),mal=(f,de,z)=>{ruhend(f);male(f,1,de,z)};
/* eine Szene im Ganzen verschoben und verkleinert malen (für aufgeschnittene Häuser): eigenes Licht je Zimmer */
const zelle=(x,y,w,h,q,LI1,fn)=>{const A=LI;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y+h-q*(GR+14));c.scale(q,q);LI={x:240,r:420,m:.5,w:'#ffe2a6',...LI1};fn(w/q,GR+14-h/q);c.restore();LI=A};
/* Familie Sommer, auf allen Alltagsbildern dieselben Menschen */
const R1='#c2301f',mama=(x,dir=1,o={})=>pers(x,'f3',o.f||'#94699c',{k:.79,dir,...o}),papa=(x,dir=1,o={})=>pers(x,'m2',o.f||'#5f86a4',{k:.84,dir,hose:'#3f4660',...o}),lena=(x,dir=1,o={})=>pers(x,'k12',o.f||'#d8a048',{k:.63,dir,...o}),tom=(x,dir=1,o={})=>pers(x,'k3',o.f||'#6f9f7e',{k:.6,dir,hose:'#4a5478',...o});
const oma=(x,dir=1,o={})=>pers(x,'f9',o.f||'#a87f94',{k:.76,dir,...o}),opa=(x,dir=1,o={})=>pers(x,'m13',o.f||'#8f9a7c',{k:.8,dir,hose:'#54506a',...o});
/* Tischplatte schräg von oben: oben schmal (x1..x2 bei y1), vorn breit (x3..x4 bei y2) */
const platte=(x1,x2,y1,x3,x4,y2,f='#b98a5c',de='der Tisch')=>{for(const X of[x3+10,x4-20])kst(X,y2+8,10,GR+16-y2,mc(f,'#2a1c48',.3),1,.5);vl([[x1,y1],[x2,y1],[x4,y2],[x3,y2]],lin(0,y1,0,y2,[0,mc(f,LI.w,.1)],[1,mc(f,LI.w,.36)]),.8);c.save();c.strokeStyle='rgba(80,40,40,.16)';c.lineWidth=1.2;for(let i=1;i<7;i++)li([[mix(x1,x2,i/7),y1+1],[mix(x3,x4,i/7),y2-1]],'rgba(80,40,40,.15)',1.2);c.restore();kst(x3,y2,x4-x3,10,mc(f,'#2a1c48',.12),1,.5);nn(de,x3,y1,x4-x3,y2-y1+10)};
/* Zeichen der Hausarbeit auf Karten, Mitte 0,0, rund 16 groß */
const ARBEIT={teller(){pkt(0,0,7.4,'#8fb0cc');pkt(0,0,4.6,'#f4fafc')},muell(){vl([[-5,-4],[5,-4],[3.6,8],[-3.6,8]],'#6f9a6c',.1);kst(-6.4,-6.4,12.8,2.6,'#4f7a54',1,.1)},pflanze(){li([[0,8],[0,-3]],'#4f7a4c',1.8);for(const s of[-1,1]){c.fillStyle='#6fa45c';c.beginPath();c.ellipse(s*4,-4,5,2.6,s*-.7,0,7);c.fill()}kst(-4,4,8,5,'#b8704c',1,.1)},waesche(){vl([[-8,-5],[-3,-8],[3,-8],[8,-5],[5,-1],[4,-2],[4,8],[-4,8],[-4,-2],[-5,-1]],'#9a84c0',.1)},besen(){li([[5,-9],[-1,2]],'#8a5a40',2);vl([[-4,0],[2,3],[-2,10],[-9,6]],'#dcb050',.1)},hund(){c.fillStyle='#a8744c';c.beginPath();c.ellipse(-1,2,6,4,0,0,7);c.fill();pkt(5,-3,3.6,'#a8744c');li([[-4,4],[-4,8]],'#a8744c',2);li([[3,4],[3,8]],'#a8744c',2);li([[-7,1],[-9,-4]],'#a8744c',1.8)}};
const ARB=['teller','muell','pflanze','waesche','besen','hund'];
/* Aufgabenkarte, flach auf dem Tisch liegend (py .62) oder aufrecht (py 1) */
const akarte=(x,y,art,k1=1,py=.62,a=0)=>{c.save();c.translate(x,y);c.scale(k1,k1*py);c.rotate(a);lage(P2(p=>p.roundRect(-13,-13,26,26,3)),'#fffaf0',.3);ARBEIT[art]();c.restore()};
/* Herz-Lungen-Ruhe: Schrift auf Schildern gut lesbar */
const schild=(x,y,w,h,s,o={})=>{kst(x-w/2,y-h/2,w,h,o.f||'#fffaf0',o.r||3,.5);s.split('|').forEach((q,i,L)=>wort(q,x,y+(o.g||17)*.34+(i-(L.length-1)/2)*(o.g||17)*1.15,o.g||17,o.t||'#33304c',{b:700}))};
/* stehendes Kind im Bett usw.: Kopf allein mit Hals */
const kopfH=(kp,x,y,k1,dir=1,a=0)=>{c.save();c.translate(x,y);c.scale(dir*k1,k1);c.rotate(a);c.fillStyle=D;c.fill(kapsel(new Path2D(),0,0,6,-1,12,7));c.translate(0,-20);c.scale(.36,.36);for(const p of kopfP(kp))c.fill(p,'evenodd');c.restore()};
/* Teekessel: x,y Mitte unten; dr = Druck 0..1, dk = Deckel hebt */
const teekessel=(x,y,k1,F,t,dr=0,dir=-1)=>{const r=dr*Math.max(0,Math.sin(t*23))*3;c.save();c.translate(x,y);c.scale(k1*dir,k1);c.strokeStyle='#3a3448';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-14,-32);c.bezierCurveTo(-16,-56,16,-56,14,-32);c.stroke();lage(P2(p=>{p.moveTo(17,-22);p.quadraticCurveTo(26,-20,31,-35);p.lineTo(36,-34);p.quadraticCurveTo(33,-12,17,-10);p.closePath()}),oben(F,-35,26),.3);lage(P2(p=>{p.moveTo(-15,-32);p.bezierCurveTo(-27,-22,-26,-4,-20,0);p.lineTo(20,0);p.bezierCurveTo(26,-4,27,-22,15,-32);p.closePath()}),seite(F,-24,48),.5);c.save();c.translate(0,-32-r);c.rotate(dr*.12*Math.sin(t*19));lage(P2(p=>{p.moveTo(-15,0);p.quadraticCurveTo(0,-11,15,0);p.closePath()}),mc(F,'#2a1c48',.14),.3);pkt(0,-7,3,'#3a3448');c.restore();c.restore()};
/* kräftiger Dampf aus der Tülle, schräg nach oben */
const dampfstoss=(x,y,t,u,dir=-1)=>{if(u<=0)return;for(let i=0;i<9;i++){const v=(t*.9+i/9)%1;c.fillStyle=`rgba(255,252,246,${.55*u*Math.sin(v*3.14)})`;c.beginPath();c.arc(x+dir*(4+v*34*(.5+.5*u)),y-v*58*(.45+.55*u)+3*Math.sin(i*2+t*3),3+v*13*(.5+.5*u),0,7);c.fill()}};
const rucksack=(x,y,k1,F,a=0)=>mitte(x,y,a,()=>{/* Ursprung Schlaufe oben */c.strokeStyle=mc(F,'#2a1c48',.3);c.lineWidth=2.4;c.beginPath();c.arc(0,2,4,3.14,0);c.stroke();lage(P2(p=>{p.moveTo(-15,40);p.lineTo(-15,14);p.quadraticCurveTo(-14,2,0,2);p.quadraticCurveTo(14,2,15,14);p.lineTo(15,40);p.quadraticCurveTo(0,44,-15,40);p.closePath()}),oben(F,0,42),.5);kst(-10,22,20,15,mc(F,LI.w,.2),3,.3);li([[-10,14],[10,14]],mc(F,'#2a1c48',.35),2)},k1);
const schuhpaar=(x,y,k1,F,a=.1)=>{for(const[dx,w]of[[0,a],[17,-a*1.6]])mitte(x+dx,y,w,()=>lage(P2(p=>{p.moveTo(-7,0);p.lineTo(-7,-11);p.quadraticCurveTo(-2,-13,1,-9);p.quadraticCurveTo(5,-5,11,-4);p.quadraticCurveTo(14,-3,13,0);p.closePath()}),oben(F,-12,12),.3),k1)};
const jacke=(x,y,k1,F)=>mitte(x,y,0,()=>lage(P2(p=>{p.moveTo(-4,0);p.quadraticCurveTo(0,3,4,0);p.lineTo(13,6);p.lineTo(18,38);p.lineTo(11,40);p.lineTo(9,20);p.lineTo(10,48);p.lineTo(-10,48);p.lineTo(-9,20);p.lineTo(-11,40);p.lineTo(-18,38);p.lineTo(-13,6);p.closePath()}),seite(F,-18,36),.5),k1);
/* fliegender Mensch mit Flügeln an den Armen (Ikarus, Dädalus), Blick nach rechts; fl = Flügelschlag -1..1 */
const flieger=(x,y,k1,a,kp,F,fl,lo=0,dir=1)=>mitte(x,y,a,()=>{const fluegel=(hinten)=>{const s=hinten?.9:1,h=(.35+.65*fl)*s;c.save();c.translate(hinten?17:13,hinten?-6:-3);c.scale(1,h<0?Math.min(h,-.12):Math.max(h,.12));const fa=hinten?'#cfc6b6':'#fff8ea';/* Schwungfedern */for(let i=0;i<11;i++){if(!hinten&&lo>0&&i%3===1&&i/11<lo)continue;const u=i/10,X=mix(4,-62,u),Y=mix(-20,-74,Math.pow(u,.7)),l=mix(30,48,u);c.save();c.translate(X,Y);c.rotate(mix(.35,1.05,u));lage(P2(p=>{p.moveTo(-3.6,0);p.quadraticCurveTo(-5.4,l*.6,0,l);p.quadraticCurveTo(5.4,l*.6,3.6,0);p.closePath()}),lin(0,0,0,l,[0,fa],[1,mc(fa,'#8a7a90',.3)]),.15);c.restore()}/* Deckfedern und Vorderkante */lage(P2(p=>{p.moveTo(8,4);p.bezierCurveTo(6,-26,-26,-66,-66,-80);p.bezierCurveTo(-52,-58,-34,-40,-20,-22);p.quadraticCurveTo(-8,-6,-6,6);p.closePath()}),lin(8,0,-60,-70,[0,mc(fa,'#c9935e',.18)],[1,fa]),.3);/* Arm im Flügel mit Riemen */c.lineCap='round';li([[2,2],[-14,-26],[-40,-56]],D,6.4);for(const[p,q]of[[-8,-14],[-26,-40]])li([[p-5,q+4],[p+6,q-3]],'#a8643c',3.4);c.restore()};
 fluegel(1);c.fillStyle=D;/* Beine nach hinten gestreckt */strang(-18,2,-46,5,MASS.erw.os);strang(-46,5,-82,0,MASS.erw.us);strang(-18,0,-48,0,MASS.erw.os);strang(-48,0,-84,-5,MASS.erw.us);c.beginPath();c.ellipse(-90,-5,9,3.6,.1,0,7);c.fill();c.beginPath();c.ellipse(-88,1,9,3.4,.1,0,7);c.fill();
 /* Gewand */lage(P2(p=>{p.moveTo(26,-8);p.quadraticCurveTo(4,-13,-20,-10);p.quadraticCurveTo(-38,-10,-50,-9+2*fl);p.lineTo(-49,11+2*fl);p.quadraticCurveTo(-30,12,-16,10);p.quadraticCurveTo(8,12,26,6);p.quadraticCurveTo(30,-1,26,-8);p.closePath()}),oben(F,-12,24),.4);li([[-10,-11],[-11,10]],'#e8c26a',2.6);
 c.fillStyle=D;c.fill(kapsel(new Path2D(),25,-2,6,38,-8,5));c.save();c.translate(45,-20);c.rotate(.28);c.scale(.3,.3);for(const p of kopfP(kp))c.fill(p,'evenodd');c.restore();fluegel(0)},k1,dir);
/* Linsen, Kiesel: viele kleine Scheiben */
const streu=(P,r,f)=>{for(const[x,y]of P){c.fillStyle='rgba(30,14,34,.28)';c.beginPath();c.ellipse(x+.6,y+.9,r*1.15,r*.7,0,0,7);c.fill();c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,r*.68,0,0,7);c.fill()}};
/* Schaukel um den Aufhängepunkt (x,y), L Länge, a Auslenkung, fn malt die Person mit Sitz bei (0,L) */
const schaukel=(x,y,L,a,fn)=>{c.save();c.translate(x,y);c.rotate(a);li([[-9,0],[-9,L]],'#6a5a58',1.6);fn();li([[9,0],[9,L]],'#6a5a58',1.6);kst(-15,L,30,4,'#9a6240',1,.4);c.restore()};
/* Übergang durch Dunkelheit: 0 hell, 1 ganz dunkel */
const dunkelheit=(u,f='20,16,44')=>{if(u>0){c.fillStyle=`rgba(${f},${u})`;c.fillRect(-10,-10,W+20,H+20)}};
const ueber=(t,t0,d=1.4)=>t<=t0||t>=t0+d?0:Math.sin((t-t0)/d*Math.PI);

/* ruhende Hände: locker gekrümmt statt gespreizt (a nah, b fern; null = Hand bleibt, wie sie ist) */
const locker=(f,a=.12,b=.12)=>{f.oh=1;const M=bau(f),h=o=>w=>{c.save();c.translate(-Math.cos(w)*M.griff,-Math.sin(w)*M.griff);c.rotate(w);c.fillStyle=D;hand(0,o,M.hand);c.restore()};if(a!=null)f.dingA=h(a);if(b!=null)f.dingB=h(b);return f};
/* sitzen mit den Händen im Schoß */
const schoss=(f,h)=>{sitzt(f,h);f.p.hx=22;f.p.hy=47;f.p.ix=17;f.p.iy=48;return locker(f,.08,.08)};
/* sitzen mit den Händen auf der Tischplatte; x,y = Punkt auf dem Tisch */
const amTisch=(f,h,x,y)=>{sitzt(f,h);greift(f,x,y,0,1);greift(f,x-f.dir*3,y+1,1,1);return locker(f,.05,.05)};
/* wer nichts hält und nicht greift, lässt die Hände locker hängen (vor dem Malen, je Hand) */
const ruhend=f=>{if(f.oh||f.ohB)return;const A0=!f.dingA&&!f.zuA&&f.p.hx===4&&f.p.hy===66.5,B0=!f.dingB&&!f.zuB&&f.p.ix===-1&&f.p.iy===66;if(!A0&&!B0)return;if(A0&&B0)return locker(f,.02,.02);if(B0){const a=f.dingA;locker(f,null,.02);f.oh=0;f.ohB=1;f.dingA=a;return}const b=f.dingB,zu=f.zuB,M=bau(f);locker(f,.02,null);f.dingB=w=>{if(b)b(w);c.save();c.translate(-Math.cos(w)*M.griff,-Math.sin(w)*M.griff);c.rotate(w);c.fillStyle=D;hand(zu,.3,M.hand);c.restore()}};
/* nur den nahen Arm noch einmal malen: Hand liegt auf dem Tisch, auf der Decke, auf der Schulter */
const armVor=f=>{NURARM=1;mensch(f);NURARM=0};
/* etwas ohne Rot malen, auch nach dem Finden */
const stumm=fn=>{const F0=FUND;FUND=0;fn();FUND=F0};

};
