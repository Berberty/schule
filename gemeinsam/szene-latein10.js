/* Bausteine für Szenen: latein10. Gebaut aus schule-quellen mit gemeinsam/szene/werkzeug/bau_lp.py, hier nichts ändern. */
window.SZENE_LATEIN10=function(){
/* Bausteine für die Latein-Lernpfade der Klasse 10 (gemeinsam/szene-latein10.js) */
const buchG=(x,y,w,h,o={})=>{const F=o.f||'#8a3a3a',S=o.s||'#f8efda';c.save();c.translate(x,y);vl([[-w/2-8,6],[-w/2-4,-h-4],[w/2+4,-h-4],[w/2+8,6]],F,.8);const B=(s,f,q)=>lage(P2(p=>{p.moveTo(0,-h+6);p.quadraticCurveTo(s*q*w*.2,-h-8,s*q*w*.5,-h+2);p.lineTo(s*q*(w*.5+3),-1);p.quadraticCurveTo(s*q*w*.2,-12,0,3);p.closePath()}),f,.35);B(-1,lin(-w/2,0,0,0,[0,S],[.85,S],[1,'#d8c4a0']),1);B(1,lin(0,0,w/2,0,[0,'#d8c4a0'],[.15,S],[1,S]),1);if(o.L)o.L();if(o.R)o.R();const u=o.u||0;if(u>0&&u<1){const q=Math.cos(u*Math.PI);B(q>0?1:-1,mc(S,'#c8a880',.3*(1-Math.abs(q))),Math.abs(q))}c.restore()};
const blattR=(x,y,w,h,o={})=>{lage(P2(p=>p.rect(x,y,w,h)),lin(x,0,x+w,0,[0,'#e0cc9c'],[.08,'#f8efd6'],[.92,'#f8efd6'],[1,'#dcc692']),.6);for(const X of[x-6,x+w-6]){kst(X,y-9,12,h+18,'#9a6444',5,.5);for(const Y of[y-13,y+h+5])kst(X+2,Y,8,8,'#6a4434',3,.3)}};
const miniK=(x,y,s,kp,F,la,de,o={})=>{c.save();c.translate(x,y);c.scale(s,s);c.translate(-240,-GR);krieger(240,kp,F,'','',{k:.84,z:0,...o});c.restore();if(la)n(la,de,x-16*s-6,y-170*s,32*s+12,172*s)};
const miniW=(x,y,s,kp,F,la,de,o={},z)=>{c.save();c.translate(x,y);c.scale(s,s);c.translate(-240,-GR);wer(240,kp,F,'','',{k:.84,z:0,...o});if(z)z();c.restore();if(la)n(la,de,x-16*s-6,y-170*s,32*s+12,172*s)};
const vorW=(y,t,f='#3f78a8',a=.72)=>{for(let j=0;j<3;j++){c.globalAlpha=a*(j?.55:1);c.fillStyle=mc(f,'#173a6a',j*.3);c.beginPath();c.moveTo(-5,H+8);for(let x=-5;x<=W+6;x+=8)c.lineTo(x,y+j*13+2.6*Math.sin(x*.05+j*2+t*(1.1+j*.2)));c.lineTo(W+6,H+8);c.closePath();c.fill()}c.globalAlpha=1;for(let i=0;i<13;i++){const X=(i*79+t*6)%(W+40)-20,Y=y+9+(i%4)*11;li([[X,Y],[X+18+i%3*6,Y-.4]],'rgba(255,255,255,.34)',1.6)}};
/* Herz, Mitte bei x,y */
const herzL=(x,y,k,f='#d8465e',a=0)=>mitte(x,y,a,()=>lage(P2(p=>{p.moveTo(0,13);p.bezierCurveTo(-26,-4,-14,-20,0,-8);p.bezierCurveTo(14,-20,26,-4,0,13);p.closePath()}),oben(f,-16,14),.4),k);
/* Aufrechte Buchrolle: w offene Breite, h Höhe, deko golden verziert */
const rolleS=(x,y,w,h,o={})=>{const F=o.f||'#f6ecd2',K=o.K||'#8a5a3c';if(w>2){lage(P2(p=>p.rect(x-w/2,y-h,w,h)),lin(x-w/2,0,x+w/2,0,[0,'#e0cc9c'],[.1,F],[.9,F],[1,'#dcc692']),.5);if(o.in){c.save();c.beginPath();c.rect(x-w/2+6,y-h,w-12,h);c.clip();o.in();c.restore()}}for(const s of[-1,1]){const X=x+s*(w/2+(o.r||7));kst(X-(o.r||7),y-h-1,2*(o.r||7),h+2,lin(X-8,0,X+8,0,[0,'#e6d4a8'],[.4,F],[1,'#c8ac78']),3,.5);if(o.deko)for(const q of[.12,.5,.88])kst(X-(o.r||7),y-h*q-3,2*(o.r||7),6,'#e0ac34',1,.3);for(const Y of[y-h-9,y+1])kst(X-3.4,Y,6.8,8,K,2,.3);if(o.deko)for(const Y of[y-h-11])kug(X,Y,5,'#e8b83a')}};
/* Amor: geflügelter Junge mit Bogen, Füße bei hoch */
const amorL=(x,hoch,d,z,la='Amor',de='der Gott Amor')=>{const k=.58,Y=GR-hoch,bx=x+d*34,by=Y-84;fluegelL(x-d*7,Y-88,.72,d>0?2.5:.64,'#f2e6da',{um:d>0?-1:1,dir:1});wer(x,'k34','#e8c8b8',la,de,{k,dir:d,hoch,z:0,g:[[bx,by],[bx-d*mix(16,30,z),by,1]],h:()=>{}});bogenH(bx+d*2,by,d,bx-d*mix(12,28,z),by)};
/* Spatz auf x,y mit offenem Schnabel und Hüpfer h */
const spatzL=(x,y,k,d=1,h=0)=>vogelS(x,y-h,k,d,'#9a6a48',{b:'#e8d8c0'});
/* Jagdnetz zwischen Pfählen */
const netzL=(x0,x1,y,h)=>{for(const x of[x0,(x0+x1)/2,x1])li([[x,y+4],[x,y-h-10]],'#6a4a38',5);c.strokeStyle='rgba(236,224,190,.85)';c.lineWidth=1.3;const N=Math.round((x1-x0)/11);c.beginPath();for(let i=-5;i<=N;i++){c.moveTo(Math.max(x0,x0+i*11),y-h+(i<0?-i*11*h/66:0));c.lineTo(Math.min(x1,x0+i*11+66),y-h+Math.min(1,(Math.min(x1,x0+i*11+66)-(x0+i*11))/66)*h)}for(let i=0;i<=N+6;i++){const a=x0+i*11,b=a-66;c.moveTo(Math.min(x1,a),y-h+(a>x1?(a-x1)/66*h:0));c.lineTo(Math.max(x0,b),y-h+(b<x0?(a-x0)/66*h:h))}c.stroke();li([[x0,y-h],[x1,y-h]],'#c8b488',3);li([[x0,y],[x1,y]],'#c8b488',2.4)};
/* Brief als Papyrusblatt mit Siegel */
const briefL=(x,y,w,h,a=0)=>mitte(x,y,a,()=>{lage(P2(p=>p.rect(-w/2,-h/2,w,h)),'#f8efd6',.5);li([[-w/2,-h*.12],[0,h*.12],[w/2,-h*.12]],'#c8ac78',1.6);kug(0,h*.1,Math.min(w,h)*.16,'#b8303f')});
/* Menschen aus Mittelalter und Heute: Helfer nur auf Seiten mit diesen Teilen benutzen */
const PE=(f,la,de,fn)=>{if(fn)fn(f);mal(f,la,de);return f},pultL=(x,y=GR,F='#8a5a3c',d=1)=>mitte(x,y,0,()=>{kst(-4,-62,9,62,F,1,.3);kst(-15,-5,31,6,F,1,.3);vl([[-20,-58],[20,-74],[21,-69],[-19,-53]],mc(F,'#e8b080',.25),.4)},1,d),bogenR=(f1,f2,n1=4)=>{for(let i=0;i<n1;i++){const w=W/n1,x=w*(i+.5);c.fillStyle=f2;c.fill(bogenT(x,GR-20,w*.36,96));c.lineWidth=7;c.strokeStyle=f1;c.stroke(bogenT(x,GR-20,w*.36,96));kst(w*i-7,GR-122,14,104,f1,1,.5);kst(w*i-11,GR-128,22,8,mc(f1,'#ffffff',.3),1,.3)}};

};
