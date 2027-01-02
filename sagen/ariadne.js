/* Ariadne und der Faden: acht Bilder im Scherenschnitt. Bühne und gemeinsame Dinge: siehe ../werkzeug.js */
/* Felsbrocken mit Kanten: Ecken P, Farbe f, Licht von v (1 rechts) */
const kantig=(P,sd,auf=1)=>{const r=rnd(sd),Q=[],n=P.length;for(let i=0;i<n;i++){const A=P[i],B=P[(i+1)%n],l=Math.hypot(B[0]-A[0],B[1]-A[1]),m=Math.max(1,Math.round(l/19)),nx=-(B[1]-A[1])/(l||1),ny=(B[0]-A[0])/(l||1);for(let j=0;j<m;j++){const u=(j+(j?(r()-.5)*.5:0))/m,d=j?(r()-.5)*7*auf:0;Q.push([mix(A[0],B[0],u)+nx*d,mix(A[1],B[1],u)+ny*d])}}return Q},
 eckig=Q=>P2(p=>{Q.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath()});
const block=(P,f,v=1,s=.7)=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[a,b]of P){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}const sd=Math.round(Math.abs((x0-M)*3+(y0-GR)))+7,p=eckig(kantig(P,sd,Math.min(1,(x1-x0)/90))),r=rnd(sd+3);lage(p,lin(v>0?x0:x1,y1,v>0?x1:x0,y0,[0,mc(f,'#2a1c48',.34)],[.6,f],[1,mc(f,'#fff0cc',.4)]),s);
 c.save();c.clip(p);const g=Math.max(13,Math.min(34,(x1-x0)/5));for(let y=y0-g;y<y1+g;y+=g*.9)for(let x=x0-g;x<x1+g;x+=g*1.2){const X=x+r()*g*.7,Y=y+r()*g*.6,h=r();if(h<.3)continue;c.fillStyle=h<.66?'rgba(50,22,44,.11)':'rgba(255,238,200,.13)';c.beginPath();c.moveTo(X,Y);c.lineTo(X+g*(.6+r()*.6),Y+g*(r()*.4-.1));c.lineTo(X+g*(.5+r()*.5),Y+g*(.6+r()*.5));c.lineTo(X+g*(r()*.3-.1),Y+g*(.5+r()*.5));c.fill()}c.restore()};
const sterne=(x0,x1,y0,y1,n,a,sd)=>{const r=rnd(sd);for(let i=0;i<n;i++){const x=mix(x0,x1,r()),y=mix(y0,y1,r()),q=.5+r()*.9;c.fillStyle=`rgba(255,246,220,${a*(.4+.6*r())})`;c.beginPath();c.moveTo(x,y-q*2);c.lineTo(x+q*.6,y);c.lineTo(x,y+q*2);c.lineTo(x-q*.6,y);c.fill()}};
function kroneP(f,F){f.amKopf=()=>{lage(P2(p=>{p.moveTo(-19,-32);p.lineTo(-22,-46);p.lineTo(-13,-41);p.lineTo(-8,-52);p.lineTo(-1,-43);p.lineTo(7,-52);p.lineTo(10,-41);p.lineTo(18,-44);p.lineTo(15,-32);p.quadraticCurveTo(-2,-37,-19,-32);p.closePath()}),lin(-20,0,18,0,[0,mc(F,'#4a2238',.4)],[1,mc(F,'#fff2c0',.35)]),.25);pkt(-8,-51,1.8,'#e0604e');pkt(7,-51,1.8,'#e0604e')};return f}
const schatten=(x,y,w,a=.28)=>{c.fillStyle=`rgba(30,12,36,${a})`;c.beginPath();c.ellipse(x,y+1,w,w*.13,0,0,7);c.fill()};
/* Steinplatten, Oberkante y */
function platten(y,f1,f2,sd=28){lage(P2(p=>p.rect(-20,y,W+40,H-y+30)),lin(0,y,0,H,[0,f1],[1,f2]),.7);const r=rnd(sd);let Y=y+3,h=6;while(Y<H+10){for(let x=-20-r()*40;x<W+20;){const w=(34+r()*30)*(h/7);c.fillStyle=r()<.5?'rgba(255,246,220,.14)':'rgba(60,26,50,.1)';c.beginPath();c.roundRect(x+1,Y,w-2.4,h-1.6,1.5);c.fill();x+=w}Y+=h;h*=1.3}}
const throne=(x,y,f='#b9783c')=>{schatten(x,y,46);lage(P2(p=>{p.moveTo(x+8,y);p.lineTo(x+14,y-112);p.quadraticCurveTo(x+26,y-126,x+36,y-112);p.lineTo(x+36,y);p.closePath()}),lin(x+6,0,x+38,0,[0,mc(f,'#fff0cc',.3)],[1,mc(f,'#2a1c48',.4)]),.7);pkt(x+25,y-108,5,'#e8c26a');kst(x-32,y-42,66,8,mc(f,'#fff0cc',.35),2,.4);kst(x-28,y-35,58,35,f,0,.5);c.fillStyle='#e8c26a';for(const q of[-16,1,18]){c.beginPath();c.moveTo(x+q,y-30);c.lineTo(x+q+5,y-20);c.lineTo(x+q,y-10);c.lineTo(x+q-5,y-20);c.fill()}kst(x-46,y-9,88,10,mc(f,'#2a1c48',.25),2,.5);lage(P2(p=>p.roundRect(x-31,y-47,62,7,3)),'#a8404a',.3)};
/* Meer: ruhend, Oberkante y */
function meerB(y,f1,f2,f3,sd=9,gl='rgba(255,250,226,.5)'){c.fillStyle=lin(0,y,0,H,[0,f1],[.3,f2],[1,f3]);c.fillRect(-20,y,W+40,H-y+40);const r=rnd(sd);for(let i=0;i<W/5;i++){const u=r(),Y=y+2+u*u*(H-y),w=(5+r()*12)*(.5+u*1.3);c.strokeStyle=r()<.55?gl:'rgba(20,40,80,.18)';c.lineWidth=.8+u*1.3;c.lineCap='round';const X=r()*W;c.beginPath();c.moveTo(X-w,Y);c.quadraticCurveTo(X,Y-1.5,X+w,Y);c.stroke()}}
/* bewegte Wellenkante: füllt von y bis unten */
const woge=(y,am,wl,v,f,s=.4,x0=-20,x1=W+20)=>lage(P2(p=>{p.moveTo(x0,H+40);p.lineTo(x0,y);for(let x=x0;x<=x1;x+=4){const q=(x+T*v)/wl;p.lineTo(x,y-am*(Math.sin(q*6.283)*.6+Math.pow(Math.abs(Math.sin(q*3.1416)),.7)*.7))}p.lineTo(x1,H+40);p.closePath()}),f,s);
/* ---------- Schiff aus Athen ----------  Ursprung Wasserlinie Mitte, Bug rechts, halbe Länge 112, Deck bei -32. o.segel 1 gesetzt, 0 gerefft */
function schiffK(t,leute,o={}){const se=o.segel==null?1:o.segel,b=4+2*Math.sin(t*1.2);li([[6,-20],[6,-172]],'#7a5240',5);li([[6,-170],[98,-60]],'rgba(60,36,50,.7)',1.1);li([[6,-170],[-98,-60]],'rgba(60,36,50,.7)',1.1);for(let i=0;i<5;i++)li([[mix(6,-98,.25+i*.13),mix(-170,-60,.25+i*.13)],[mix(6,-60,.25+i*.13),mix(-170,-32,.25+i*.13)]],'rgba(60,36,50,.35)',.8);
 kst(-56,-166,126,5,'#8a6048',2,.3);
 if(se>.5){const S=P2(p=>{p.moveTo(-52,-161);p.lineTo(66,-161);p.quadraticCurveTo(78+b*2,-120,66,-74);p.quadraticCurveTo(12+b*2,-62,-50,-74);p.quadraticCurveTo(-36+b*2,-120,-52,-161);p.closePath()});lage(S,lin(-52,0,78,0,[0,'#4c4260'],[1,'#241d3a']),.7);c.save();c.clip(S);c.strokeStyle='rgba(150,130,170,.16)';c.lineWidth=3;c.beginPath();for(const X of[-22,8,38]){c.moveTo(X,-162);c.quadraticCurveTo(X+13+b*1.6,-118,X,-60)}c.stroke();c.restore();li([[-50,-74],[-66,-36]],'rgba(60,36,50,.7)',1);li([[66,-74],[78,-36]],'rgba(60,36,50,.7)',1)}
 else{lage(P2(p=>{p.moveTo(-54,-161);for(let i=0;i<8;i++){const X=-54+i*15;p.quadraticCurveTo(X+7,-144,X+15,-154)}p.lineTo(66,-161);p.closePath()}),lin(0,-162,0,-146,[0,'#fff3d4'],[1,'#d0a078']),.4)}
 if(leute)leute();
 const R=P2(p=>{p.moveTo(-112,-62);p.bezierCurveTo(-104,-42,-98,-36,-78,-33);p.lineTo(74,-32);p.quadraticCurveTo(98,-36,110,-66);p.quadraticCurveTo(114,-76,121,-74);p.bezierCurveTo(122,-36,104,6,78,14);p.lineTo(-66,14);p.bezierCurveTo(-96,10,-112,-22,-112,-62);p.closePath()});lage(R,lin(0,-60,0,14,[0,'#c98a5a'],[.55,'#94543e'],[1,'#54303a']),.8);c.save();c.clip(R);c.strokeStyle='rgba(50,20,40,.32)';c.lineWidth=1.2;c.beginPath();for(const y of[-15,-5,5]){c.moveTo(-114,y-12);c.quadraticCurveTo(-60,y,0,y);c.quadraticCurveTo(70,y,122,y-22)}c.stroke();c.strokeStyle='#3f7f96';c.lineWidth=7;c.beginPath();c.moveTo(-116,-54);c.bezierCurveTo(-100,-28,-90,-25,-76,-24.5);c.lineTo(76,-23.5);c.quadraticCurveTo(100,-27,118,-62);c.stroke();c.strokeStyle='#f6dfa8';c.lineWidth=1.3;for(let x=-84;x<84;x+=12){c.beginPath();c.arc(x,-24,3,3.4,6.2);c.stroke()}c.restore();
 c.strokeStyle='#f0c98c';c.lineWidth=2.8;c.lineCap='round';c.beginPath();c.moveTo(-110,-58);c.bezierCurveTo(-102,-42,-96,-36,-78,-33);c.lineTo(74,-32);c.quadraticCurveTo(98,-36,110,-66);c.stroke();
 /* Heckzier und Auge */c.strokeStyle='#c98a5a';for(const[q,w]of[[0,5],[7,3.6],[13,2.6]]){c.lineWidth=w;c.beginPath();c.moveTo(-110,-58);c.bezierCurveTo(-116,-80-q,-106+q*.5,-94-q,-92+q,-90-q*.6);c.stroke()}c.fillStyle='#fff6dc';c.beginPath();c.ellipse(94,-22,6.4,4.2,-.35,0,7);c.fill();pkt(95.4,-22.4,2.3,'#2a1c34');c.strokeStyle='#2a1c34';c.lineWidth=1.3;c.beginPath();c.ellipse(94,-22,6.4,4.2,-.35,0,7);c.stroke();
 /* Steuerruder */li([[-84,-50],[-104,12]],'#7a5240',3.4);lage(P2(p=>{p.moveTo(-97,-6);p.lineTo(-106,16);p.lineTo(-115,13);p.lineTo(-103,-8);p.closePath()}),'#8a6048',.2)}

/* ---------- Menschen ---------- */
/* goldener Stirnreif */
const reif=f=>{f.amKopf=()=>{c.strokeStyle='#e8c05a';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(15,-36);c.quadraticCurveTo(0,-43,-19,-34);c.stroke();pkt(13,-38,2.4,'#fff0b8')};return f},
 /* Ariadne im gestuften Kleid der Kreterinnen */
 AD=(x,o={})=>reif(mann(x,{k:.78,...o,t:{lang:1,frau:1,sl:90,kopf:'f3',gurt:'#f0cf7a',stufen:1,...o.t}})),ADF='#b8524a',
 /* Theseus: kurzes Gewand, Umhang */
 TH=(x,o={})=>mann(x,{k:.82,...o,t:{sl:46,kopf:'m1',gurt:'#e8c26a',um:'#a83f38',umL:44,...o.t}}),THF='#e2d2b0',
 MI=(x,o={})=>kroneP(mann(x,{k:.84,...o,t:{lang:1,sl:78,kopf:'m18',gurt:'#e8c26a',um:'#4a4a86',umL:50,...o.t}}),'#e0b04e'),MIF='#6a4a8a',
 DA=(x,o={})=>mann(x,{k:.84,...o,t:{lang:1,sl:70,kopf:'m3',gurt:'#5a3a30',...o.t}}),DAF='#5f7f78',
 /* die anderen aus Athen */
 JU=(x,i,o={})=>mann(x,{k:[.78,.74,.8,.75][i],...o,t:i%2?{lang:1,frau:1,sl:88,kopf:['','f10','','f9'][i],gurt:'#f4dfae',...o.t}:{sl:46,kopf:['m12','','m17',''][i],gurt:'#7a4a38',...o.t}}),JF=['#6f93a8','#d99a5a','#8a9a62','#c97f8a'];
/* Stufenkleid: Querbänder auf dem Rock, nach dem Ankleiden malen */
const ada=(f,v,s,o={})=>{f.t.streifen=null;f.t.borte='#f4d890';da(f,ADF,v,s,o)};
/* ---------- Knäuel ----------  Mitte x,y, Radius r; der Faden selbst wird mit faden() gezogen */
const WO='#f2b53c';
function knaeuel(x,y,r,a=0){mitte(x,y,a,()=>{c.fillStyle=rad(-r*.3,-r*.4,r*1.5,[0,'#ffe9a0'],[.5,WO],[1,'#a8622a']);c.beginPath();c.arc(0,0,r,0,7);c.fill();c.save();c.clip();c.lineWidth=Math.max(.7,r*.11);for(const[w,f]of[[.3,'rgba(120,60,30,.45)'],[1.5,'rgba(255,244,196,.7)'],[2.5,'rgba(120,60,30,.35)']]){c.strokeStyle=f;c.save();c.rotate(w);for(let i=-2;i<3;i++){c.beginPath();c.ellipse(i*r*.36,0,r*.34,r*1.02,0,-1.57,1.57);c.stroke()}c.restore()}c.restore()})}
const faden=(P,w=1.7)=>{for(const[f,l]of[['rgba(60,24,30,.4)',w+1.1],['#ffd26a',w]]){c.strokeStyle=f;c.lineWidth=l;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length-1;i++)c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);const e=P[P.length-1];c.lineTo(e[0],e[1]);c.stroke()}};
/* ---------- Der Minotaurus ----------  starker Mann mit Stierkopf; f.hoerner: Griffpunkte der Hörner auf der Bühne nach dem Malen */
let BM=null;
function stierkopf(f,hell){f.amKopf=()=>{const h=(s,X,Y,a)=>{c.save();c.translate(X,Y);c.scale(s,s);lage(P2(p=>{p.moveTo(-7,3);p.bezierCurveTo(-4,-14,14,-16,17,-36);p.bezierCurveTo(27,-18,18,2,5,7);p.closePath()}),lin(0,5,14,-34,[0,mc('#8a7468','#2a1c48',a)],[.5,mc('#e8d8b4','#2a1c48',a)],[1,mc('#fff8e4','#2a1c48',a)]),.2);c.restore()};
 h(1,-15,-40,.3);const fe=lin(-30,-40,40,10,[0,'#3a2230'],[.5,'#6e4436'],[1,'#8a5a42']);c.fillStyle=fe;
 /* Nacken, Stirn, Maul */c.beginPath();c.moveTo(-19,16);c.bezierCurveTo(-33,-6,-30,-38,-9,-45);c.bezierCurveTo(2,-50,15,-47,22,-36);c.bezierCurveTo(29,-25,37,-18,45,-13);c.bezierCurveTo(52,-8,51,2,43,4);c.bezierCurveTo(37,5,33,2,27,3);c.bezierCurveTo(20,5,17,13,9,19);c.closePath();c.fill();
 /* Stirnlocken */for(const[x,y,r]of[[16,-44,5],[9,-48,5.4],[1,-49,5],[21,-38,4]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 /* Ohr */c.beginPath();c.moveTo(-8,-36);c.bezierCurveTo(-16,-44,-28,-44,-35,-36);c.bezierCurveTo(-27,-29,-16,-28,-8,-31);c.closePath();c.fill();
 h(1.1,3,-41,0);pkt(44,-5,2,'#2a1626');c.fillStyle=hell||'#ffcf7a';c.beginPath();c.ellipse(23,-25,2.6,1.9,.5,0,7);c.fill();
 c.strokeStyle='rgba(30,14,34,.6)';c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.moveTo(48,0);c.quadraticCurveTo(40,-1,35,1);c.stroke();c.strokeStyle='rgba(255,226,180,.25)';c.lineWidth=1.2;c.beginPath();c.moveTo(-26,-20);c.quadraticCurveTo(-24,-38,-6,-43);c.stroke();
 const m=BM.inverse().multiply(c.getTransform()),w=(x,y)=>{const q=m.transformPoint({x,y});return[q.x,q.y]};f.hoerner=[w(17,-56),w(0,-58)];f.maul=w(49,-4)};return f}
const MT=(x,o={})=>{const f=mann(x,{k:1.04,...o,t:{sl:44,kopf:'m17',gurt:'#c9a24e',...o.t}});stierkopf(f,o.hell);return f},MTF='#6a4038';
function minotaurus(f,v,s,o={}){BM=BM0();/* Schwanz */const d=f.dir,X=f.x-d*10*f.k,Y=GR-f.hoch-mix(78,50,cl((f.sitzt||0)/40))*f.k,sw=Math.sin(T*1.9)*7;c.strokeStyle='#1a1330';c.lineWidth=3.4*f.k;c.lineCap='round';c.beginPath();c.moveTo(X,Y);c.bezierCurveTo(X-d*22*f.k,Y+4,X-d*(18+sw*.3)*f.k,Y+34*f.k,X-d*(26+sw)*f.k,Y+50*f.k);c.stroke();mitte(X-d*(26+sw)*f.k,Y+50*f.k,d*.25,()=>{c.fillStyle='#1a1330';c.beginPath();c.moveTo(-3,-3);c.quadraticCurveTo(-8,8,0,18);c.quadraticCurveTo(8,8,3,-3);c.fill()},f.k);da(f,MTF,v,s,o)}
let BM1=null;const BM0=()=>BM1;
/* ---------- Kretische Bauten ---------- */
/* rote Säule, nach unten schmaler, schwarzes Kissen oben */
function saeuleK(x,y0,y1,b,f='#c2493a',f2='#7a2838'){lage(P2(p=>{p.moveTo(x-b*.54,y0+b*.5);p.lineTo(x+b*.54,y0+b*.5);p.lineTo(x+b*.42,y1);p.lineTo(x-b*.42,y1);p.closePath()}),lin(x-b*.5,0,x+b*.5,0,[0,f2],[.62,f],[1,mc(f,'#ffd9a8',.35)]),.6);lage(P2(p=>p.roundRect(x-b*.72,y0+b*.16,b*1.44,b*.42,b*.2)),lin(x-b*.7,0,x+b*.7,0,[0,'#181430'],[1,'#4a4466']),.4);kst(x-b*.84,y0-b*.08,b*1.68,b*.26,'#3a2f4c',1,.3);kst(x-b*.56,y1-4,b*1.12,5,'#e8d8bc',1,.3)}
/* Stierhörner aus Stein auf der Dachkante */
const weihhorn=(x,y,k2,f='#f2e6cc')=>mitte(x,y,0,()=>lage(P2(p=>{p.moveTo(-15,0);p.lineTo(-17,-20);p.quadraticCurveTo(-10,-7,0,-7);p.quadraticCurveTo(10,-7,17,-20);p.lineTo(15,0);p.closePath()}),lin(-17,0,17,0,[0,mc(f,'#6a4a6a',.35)],[1,mc(f,'#ffffff',.2)]),.3),k2);
/* Mauer aus Quadern zwischen y0 und y1 */
function quader(x0,x1,y0,y1,f1,f2,sd=5,hq=17){lage(P2(p=>p.rect(x0,y0,x1-x0,y1-y0)),lin(0,y0,0,y1,[0,f1],[1,f2]),.7);c.save();c.beginPath();c.rect(x0,y0,x1-x0,y1-y0);c.clip();const r=rnd(sd);for(let y=y0,j=0;y<y1;y+=hq,j++)for(let x=x0-r()*hq*1.6;x<x1;){const w=hq*(1.4+r()*1.1),h=r();c.fillStyle=h<.5?`rgba(255,240,210,${.05+.12*h})`:`rgba(40,16,50,${.16*(h-.4)})`;c.beginPath();c.roundRect(x+.8,y+.8,w-1.6,hq-1.6,2);c.fill();c.strokeStyle='rgba(40,16,48,.28)';c.lineWidth=1;c.beginPath();c.moveTo(x,y+hq);c.lineTo(x+w,y+hq);c.moveTo(x+w,y);c.lineTo(x+w,y+hq);c.stroke();c.strokeStyle='rgba(255,240,206,.16)';c.beginPath();c.moveTo(x+1.5,y+1.4);c.lineTo(x+w-1.5,y+1.4);c.stroke();x+=w}c.restore()}
/* Doppelaxt als Zeichen im Stein */
const labrys=(x,y,k2,f)=>mitte(x,y,0,()=>{c.fillStyle=f;c.fillRect(-1.3,-15,2.6,32);for(const s of[-1,1]){c.beginPath();c.moveTo(0,-5);c.quadraticCurveTo(s*9,-6,s*16,-13);c.quadraticCurveTo(s*20,0,s*16,11);c.quadraticCurveTo(s*9,4,0,4);c.fill()}},k2);
/* Fackel an der Wand */
const wandfackel=(x,y,k2,t)=>{li([[x,y+20*k2],[x,y]],'#5a3a34',3.4*k2);kst(x-4.6*k2,y-2,9.2*k2,5*k2,'#8a6a4a',1,.2);flamme(x,y-1,1.15*k2,t)};

/* ================= 0 Der Palast und das Labyrinth darunter ================= */
const UG=112;
PB.palast={e:4,h:356,boden(){const y=GR-UG;c.fillStyle=lin(0,y-230,0,y-20,[0,'#5f9fd0'],[.7,'#d4e6dc'],[1,'#fff0cc']);c.fillRect(-20,-20,W+40,H+40);schein(M-30,y-120,170,'#fff8d8',.7);
 /* Meer und Berge hinter der Halle */c.fillStyle='#a9bcc4';c.beginPath();c.moveTo(-20,y-40);c.lineTo(M-120,y-74);c.lineTo(M-76,y-58);c.lineTo(M-20,y-92);c.lineTo(M+34,y-60);c.lineTo(M+90,y-80);c.lineTo(W+20,y-44);c.lineTo(W+20,y);c.lineTo(-20,y);c.fill();c.fillStyle=lin(0,y-50,0,y,[0,'#8fc4cc'],[1,'#4f93ac']);c.fillRect(-20,y-50,W+40,52);{const r=rnd(8);for(let i=0;i<20;i++){const x=r()*W,Y=y-46+r()*30;c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1;c.beginPath();c.moveTo(x-8,Y);c.lineTo(x+8,Y);c.stroke()}}
 /* Brüstung, Säulen, Dach */kst(-20,y-26,W+40,26,'#e8d6b4',0,.5);c.fillStyle='#3f7f9c';c.fillRect(-20,y-19,W+40,9);c.strokeStyle='#f6e6c0';c.lineWidth=1.6;c.beginPath();for(let x=(M%16)-16;x<W+16;x+=16){c.moveTo(x+6,y-14.5);c.arc(x+3.4,y-14.5,2.6,0,5.2)}c.stroke();
 for(const q of[-2,-1,1,2])saeuleK(M+q*138+(q>0?14:-14),y-166,y-1,21);const Y=y-196;kst(-20,Y,W+40,31,'#f0dcb4',0,.7);c.fillStyle='#b9463a';c.fillRect(-20,Y+5,W+40,6);for(let x=(M%18)-18;x<W+18;x+=18){kug(x+9,Y+20,5.4,'#3f6f8f',.2);pkt(x+9,Y+20,2,'#f6e2ac')}for(let x=(M%72)-72;x<W+72;x+=72)weihhorn(x+36,Y,.95);
 /* Boden der Halle als dicke Platte */kst(-20,y,W+40,13,lin(0,y,0,y+13,[0,'#f2dcb4'],[1,'#b08a72']),0,.9);c.strokeStyle='rgba(90,40,50,.3)';c.lineWidth=1;c.beginPath();for(let x=(M%40)-40;x<W+40;x+=40){c.moveTo(x,y);c.lineTo(x,y+13)}c.stroke();
 /* darunter: das Labyrinth im Schnitt */quader(-20,W+20,y+13,H+30,'#5a4468','#2c2148',9,15);
 for(const[q,w,v]of[[-148,44,1],[-82,50,-1],[0,76,0],[82,50,1],[148,44,-1]]){const X=M+q,o=y+26,u=GR+1;c.fillStyle=lin(0,o,0,u,[0,'#181236'],[1,'#2a1f48']);c.beginPath();c.moveTo(X-w/2,u);c.lineTo(X-w/2,o+16);c.quadraticCurveTo(X,o-9,X+w/2,o+16);c.lineTo(X+w/2,u);c.fill();
  /* weitere Gänge in der Tiefe */if(v)for(let i=1;i<4;i++){const s=1-i*.24,cx=X+v*i*w*.1;c.fillStyle=`rgba(${58+i*16},${44+i*11},${88+i*12},.9)`;c.beginPath();c.moveTo(cx-w/2*s,u-i*4);c.lineTo(cx-w/2*s,o+16+i*9);c.quadraticCurveTo(cx,o-4+i*12,cx+w/2*s,o+16+i*9);c.lineTo(cx+w/2*s,u-i*4);c.fill();c.fillStyle='#1b143a';const s2=s-.1;c.beginPath();c.moveTo(cx-w/2*s2,u-i*4);c.lineTo(cx-w/2*s2,o+19+i*9);c.quadraticCurveTo(cx,o+i*12,cx+w/2*s2,o+19+i*9);c.lineTo(cx+w/2*s2,u-i*4);c.fill()}
  c.strokeStyle='rgba(255,220,180,.2)';c.lineWidth=2;c.beginPath();c.moveTo(X-w/2,u);c.lineTo(X-w/2,o+16);c.quadraticCurveTo(X,o-9,X+w/2,o+16);c.lineTo(X+w/2,u);c.stroke()}
 lage(P2(p=>p.rect(-20,GR,W+40,H)),lin(0,GR,0,H,[0,'#6a5270'],[1,'#2c2148']),.5);throne(M+122,y+1,'#b9783c')},
 lebt(t){BM1=c.getTransform();const y=UG;schein(M,GR-44,74,'#ffb860',.55+.05*Math.sin(T*7));wandfackel(M-27,GR-54,.7,T);
 const mi=MT(M+6,{k:.47,dir:-1});const ge=Math.sin(T*.55);mi.p.nod=.1+.06*Math.sin(T*1.2);mi.p.lean=.06+.02*Math.sin(T*1.7);minotaurus(mi,-1,.8,{warm:'#ffc070'});
 const ko=MI(M+120,{dir:-1,hoch:y+4,k:.72});sitzt(ko,42,{ax:40,bx:33});ko.p.nod=.03*Math.sin(T*1.5);da(ko,MIF,-1,.94,{ohne:1,warm:'#fff0c4'});
 /* Ariadne sieht hinunter und fragt sich etwas */const a=AD(M-50,{k:.72,hoch:y});const u=k(t,1,0,2.2,1);a.p.nod=mix(0,.24,u)+.02*Math.sin(T*1.4);a.p.lean=.05*u;langt2(a,M-36,GR-y-92,0,u*.0);ada(a,1,.96,{ohne:1,warm:'#fff0c4'});c.fillStyle='rgba(60,26,40,.28)';c.beginPath();c.ellipse(M-50,GR-y+1.5,20,2.6,0,0,7);c.fill()}};

/* ================= 1 Das Schiff mit dem schwarzen Segel ================= */
PB.hafen={e:5.2,h:318,boden(){c.fillStyle=lin(0,GR-330,0,GR-80,[0,'#6a7fb8'],[.6,'#e8b8a8'],[1,'#ffe2b0']);c.fillRect(-20,-20,W+40,H+40);schein(M+40,GR-110,220,'#fff0c4',.8);pkt(M+40,GR-112,17,'#fff8e0');wolke(M-60,GR-262,120,22,3,'#f6d4c4','#c99aa8','rgba(255,240,220,.6)');wolke(M+120,GR-214,90,16,8,'#ffe2c4','#d9a8a4','rgba(255,246,226,.7)');
 meerB(GR-84,'#f0c8a8','#6f9ab4','#3a6488',6,'rgba(255,244,214,.55)');
 /* Hügel mit dem Palast */block([[-30,GR-70],[-30,GR-150],[M-150,GR-156],[M-104,GR-148],[M-70,GR-118],[M-44,GR-92],[M-26,GR-70]],'#a88a7c',1,.7);{const X=M-178,Y=GR-150;for(const[a,b,w,h]of[[0,0,82,26],[10,-26,58,22],[20,-48,34,18]]){kst(X+a,Y+b-h,w,h+2,'#f2dcb8',0,.4);c.fillStyle='#b9463a';c.fillRect(X+a,Y+b-h+3,w,3);for(let i=0;i<w/11-1;i++){c.fillStyle='#5a3048';c.fillRect(X+a+7+i*11,Y+b-h*.62,4,h*.6);c.fillStyle='#c2493a';c.fillRect(X+a+12+i*11,Y+b-h*.62,2.4,h*.6)}}for(const q of[6,24,42])weihhorn(X+14+q,Y-48-18,.34)}
 platten(GR-24,'#e4cba8','#94706c',31);c.fillStyle='rgba(60,30,50,.25)';c.fillRect(-20,GR-24,W+40,1.6)},
 lebt(t){const sx=M+96,hb=1.6*Math.sin(T*1.1);c.save();c.beginPath();c.rect(-20,-60,W+40,GR+36);c.clip();c.save();c.translate(sx,GR-34+hb);c.scale(-1,1);c.rotate(.008*Math.sin(T*1.1+.8));schiffK(T,()=>{const g=mann(-34,{k:.56,hoch:GR+30,t:{sl:46,kopf:'m3',gurt:'#6a4436'}});da(g,'#6a5a7a',-1,.96,{ohne:1})},{segel:1});c.restore();c.restore();
 {const r=rnd(3);for(let i=0;i<7;i++){const x=mix(-10,W+10,(r()+T*.01)%1);c.strokeStyle='rgba(255,244,220,.7)';c.lineWidth=1.3;c.beginPath();c.moveTo(x-9,GR-27.5);c.quadraticCurveTo(x,GR-29.5,x+9,GR-27.5);c.stroke()}}
 /* Laufplanke */{const A=[M+34,GR-3],B=[M+70,GR-66+hb];vl([[A[0]-7,A[1]+2],[A[0]+5,A[1]+2],[B[0]+5,B[1]],[B[0]-5,B[1]]],lin(A[0],A[1],B[0],B[1],[0,'#a8744c'],[1,'#d9a874']),.4);for(let i=1;i<8;i++){const u=i/8;li([[mix(A[0]-6,B[0]-4,u),mix(A[1],B[1],u)],[mix(A[0]+4,B[0]+4,u),mix(A[1],B[1],u)]],'rgba(70,36,40,.45)',1.2)}}
 /* die jungen Leute, Theseus voran */for(const[i,x0,x1,t0,t1]of[[2,M+112,M+84,.6,2.4],[3,M+84,M+48,.3,2.7],[0,M+52,M+2,.1,2.6]]){const[u,w]=weg(t,t0,t1),x=mix(x0,x1,u),f=JU(x,i,{dir:-1});geht(f,x0-x,w);f.p.nod=w>.1?.06:[.05,0,.2,.16][i];if(i===2){f.p.hx=7;f.p.hy=64}da(f,JF[i],1,.95)}
 {const[u,w]=weg(t,0,2.8),x=mix(M+22,M-44,u),f=TH(x,{dir:-1});geht(f,M+22-x,w);const auf=k(t,3,0,3.8,1);f.p.nod=-.1*auf;f.p.lean=-.02*auf;da(f,THF,1,.97)}
 /* Ariadne sieht ihn kommen */const a=AD(M-124);const er=k(t,3,0,3.8,1);a.p.nod=.02;a.p.hx=mix(4,15,er);a.p.hy=mix(66.5,8,er);ada(a,1,.95)}};

/* ================= 2 Bei Dädalus in der Werkstatt ================= */
PB.werkstatt={e:5,h:312,boden(){c.fillStyle=lin(0,GR-320,0,GR-20,[0,'#7a5a62'],[1,'#c99a74']);c.fillRect(-20,-20,W+40,H+40);{const r=rnd(4);for(let i=0;i<110;i++){const x=r()*W,y=r()*GR,w=12+r()*22;c.strokeStyle=i%2?'rgba(255,226,180,.09)':'rgba(50,14,40,.08)';c.lineWidth=2;c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y-3,x+w,y+2);c.stroke()}}
 /* Fenster zum Abend */{const X=M-104,Y=GR-188;lage(P2(p=>p.rect(X-31,Y-34,62,76)),'#5a3a48',.5);const F=P2(p=>p.rect(X-26,Y-29,52,66));lage(F,lin(0,Y-29,0,Y+37,[0,'#6a7ac0'],[.6,'#f0a890'],[1,'#ffe0a4']),.2);c.save();c.clip(F);pkt(X+10,Y+20,7,'#fff4d0');schein(X+10,Y+20,40,'#fff0c0',.7);c.fillStyle='#7a6a94';c.beginPath();c.moveTo(X-30,Y+40);c.lineTo(X-12,Y+18);c.lineTo(X+6,Y+30);c.lineTo(X+30,Y+24);c.lineTo(X+30,Y+40);c.fill();c.restore();kst(X-35,Y+37,70,7,'#e0b88a',1,.4)}
 /* Flügel an der Wand: daran baut er schon */for(const s of[-1,1])mitte(M+34+s*5,GR-214,s*.1,()=>{c.scale(s*.86,.86);for(let i=8;i>=0;i--){const a=-.1+i*.19,l=34+i*5.5;c.save();c.translate(8+i*4.6,-10-i*1.4);c.rotate(-a+1.05);lage(P2(p=>{p.moveTo(-3.4,0);p.quadraticCurveTo(-5.4,l*.6,0,l);p.quadraticCurveTo(5.4,l*.6,3.4,0);p.closePath()}),lin(0,0,0,l,[0,'#fff6e0'],[1,i%2?'#e0c9a8':'#cdb494']),.25);c.restore()}c.strokeStyle='#8a5a3c';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(2,-6);c.quadraticCurveTo(26,-26,54,-18);c.stroke()});pkt(M+34,GR-226,2.6,'#3a2438');li([[M+34,GR-226],[M+34,GR-216]],'#3a2438',1.4);
 /* Tafel mit dem Plan des Labyrinths */mitte(M+126,GR-196,.03,()=>{lage(P2(p=>p.roundRect(-30,-32,60,62,3)),lin(-30,0,30,0,[0,'#b9805a'],[1,'#e8bf90']),.6);c.strokeStyle='rgba(90,40,50,.75)';c.lineWidth=2;c.beginPath();for(const[a,b,d,e]of[[-22,-24,22,-24],[22,-24,22,22],[22,22,-10,22],[-22,22,-22,-24],[-22,22,-17,22],[-14,-16,14,-16],[14,-16,14,6],[14,14,-14,14],[-14,14,-14,-8],[-6,-8,6,-8],[6,-8,6,6],[6,6,-6,6],[-6,-8,-6,0],[-10,22,-10,14],[14,-4,22,-4],[0,-16,0,-8]]){c.moveTo(a,b);c.lineTo(d,e)}c.stroke();pkt(0,0,2,'#b9463a')});
 platten(GR-26,'#c9a07c','#6a4650',19);
 /* Werkbank */{const x0=M+6,x1=M+96,y=GR-70;schatten((x0+x1)/2,GR-4,60);for(const X of[x0+6,x1-12])kst(X,y+6,8,GR-y-10,'#7a4c38',1,.4);kst(x0+8,y+34,x1-x0-18,6,'#6a4030',1,.3);kst(x0-4,y,x1-x0+8,8,'#c08a5a',2,.7);
  /* Werkzeug: Hammer, Winkel, Säge liegt */li([[x1-34,y-2.4],[x1-12,y-2.4]],'#8a5a3c',2.6);kst(x1-13,y-8,7,9,'#8a8a9a',1,.2);
  /* Korb mit Wolle unter der Bank */const X=x0+40,Y=GR-3;knaeuel(X-9,Y-20,7,.4);knaeuel(X+8,Y-21,7.6,1.2);lage(P2(p=>{p.moveTo(X-21,Y-19);p.lineTo(X+21,Y-19);p.lineTo(X+16,Y);p.lineTo(X-16,Y);p.closePath()}),lin(X-20,0,X+20,0,[0,'#8a5a3c'],[1,'#d9a468']),.4);c.strokeStyle='rgba(70,30,30,.35)';c.lineWidth=1.2;c.beginPath();for(let i=0;i<4;i++){c.moveTo(X-20+i,Y-16+i*4.4);c.lineTo(X+20-i,Y-16+i*4.4)}for(let i=-4;i<5;i++){c.moveTo(X+i*4.6,Y-19);c.lineTo(X+i*3.7,Y)}c.stroke()}},
 lebt(t){const y=GR-70,x0=M+6;oellampe(M+72,y,.86,T);
 /* er nimmt das Knäuel vom Tisch und hält es hin */const nimm=k(t,.8,0,1.6,1),heb=k(t,1.8,0,2.9,1),zieh=k(t,3.1,0,4,1),d=DA(M+114,{dir:-1}),K0=[M+40,y-7],K1=[M+56,GR-112],K=[mix(K0[0],K1[0],heb),mix(K0[1],K1[1],heb)];
 d.p.lean=mix(.03,.34,nimm*(1-heb))+.06*heb;d.p.nod=.1;langt2(d,K[0]+5,K[1]+mix(-5,9,heb),0,nimm);langt2(d,mix(K[0]+10,M+27,zieh),mix(K[1]+14,GR-126,zieh),1,k(t,2.5,0,3.1,1));da(d,DAF,-1,.95,{warm:'#ffdc9c'});
 if(heb>.02)faden([[K[0]-5,K[1]+2],[mix(K[0],M+38,zieh),mix(K[1]+10,GR-106,zieh)],[mix(K[0]-2,M+27,zieh),mix(K[1]+12,GR-127,zieh)],[mix(K[0]-3,M+22,zieh),mix(K[1]+22,GR-104,zieh)]],1.5);if(heb<.5)nurArm(d);knaeuel(K[0],K[1],9,heb*1.2);
 const a=AD(M-66);const fr=k(t,.2,0,.9,1)*(1-k(t,2.2,0,2.9,1)),fe=k(t,3.6,0,4.3,1);langt2(a,M-44,GR-92,0,fr);langt2(a,M-42,GR-86,1,fr);a.p.nod=.03+.05*fe*Math.sin(T*3)*(t<5?1:.3);ada(a,1,.95,{warm:'#ffdc9c'})}};

/* ================= 3 und 6 Vor dem Tor des Labyrinths ================= */
function torB(na){const y=GR-26;c.fillStyle=na?lin(0,GR-330,0,y,[0,'#141a48'],[.65,'#35468a'],[1,'#7a80b8']):lin(0,GR-330,0,y,[0,'#56609e'],[.5,'#d98a88'],[1,'#ffd49a']);c.fillRect(-20,-20,W+40,H+40);
 if(na){sterne(0,M+60,-10,GR-130,80,.9,7);const X=M-88,Y=GR-226;schein(X,Y,120,'#e8ecff',.6);pkt(X,Y,16,'#fbf6e0');for(const[a,b,r]of[[-5,-3,3.4],[4,5,2.6],[6,-5,2]])pkt(X+a,Y+b,r,'rgba(190,184,190,.5)')}else{schein(M-130,GR-84,200,'#ffe8b0',.8);wolke(M-110,GR-214,120,20,4,'#f0a89a','#a8708c','rgba(255,226,190,.55)')}
 meerB(GR-72,na?'#8a94c8':'#f6c496',na?'#3f5290':'#8f8aa8',na?'#1c2858':'#4a5484',19,na?'rgba(226,232,255,.4)':'rgba(255,236,190,.5)');
 if(!na){pkt(M-130,GR-78,13,'#fff4d0');c.fillStyle=lin(0,GR-72,0,GR-58,[0,'#f6c496'],[1,'#b894a0']);c.fillRect(M-150,GR-72,40,14)}
 else{/* das Schiff wartet */c.save();c.translate(M-116,GR-60);c.scale(.36,.36);schiffK(1,null,{segel:1});c.restore()}
 /* die große Mauer */const f1=na?'#6a6494':'#d9a884',f2=na?'#3a3466':'#8a5f68';quader(M-18,W+30,-30,y+2,f1,f2,11,21);vl([[M-18,-30],[M-18,y+2],[M-27,y+2],[M-27,-30]],na?'#8a86b4':'#f4cfa0',.3);
 /* Tor */const X=M+84,w=31,h=136;kst(X-w-13,y-h-4,13,h+6,na?'#8480ac':'#e8c49a',0,.6);kst(X+w,y-h-4,13,h+6,na?'#6a6698':'#c99a80',0,.6);kst(X-w-22,y-h-26,2*w+44,23,na?'#8a86b4':'#f0cda0',1,.8);labrys(X,y-h-14,.6,na?'#4a4478':'#a8483e');for(const s of[-1,1])weihhorn(X+s*29,y-h-7,.44,na?'#b4b0d4':'#fff0d0');
 c.fillStyle=lin(0,y-h,0,y,[0,'#120d2a'],[1,'#241a44']);c.fillRect(X-w,y-h-3,2*w,h+5);/* Stufen und Bögen nach innen */for(let i=1;i<4;i++){const s=1-i*.22;c.fillStyle=`rgba(${60+i*10},${44+i*8},${92+i*8},.55)`;c.fillRect(X-w*s,y-h*(.96-i*.07),2*w*s,h*(.96-i*.07)-i*3);c.fillStyle='#150f30';c.fillRect(X-w*(s-.09),y-h*(.92-i*.07),2*w*(s-.09),h*(.92-i*.07)-i*3)}
 platten(y,na?'#7a78a8':'#e0b48c',na?'#2c2a58':'#7a5464',23);c.fillStyle='rgba(18,10,40,.3)';c.fillRect(X-w,y,2*w,4);
 /* Ring am Türpfosten */c.strokeStyle='#e8b84e';c.lineWidth=2.6;c.beginPath();c.arc(TR().x,TR().y,5,0,7);c.stroke();pkt(TR().x,TR().y-5.4,2.4,'#a8763a')}
const TR=()=>({x:M+46.5,y:GR-92});
PB.tor={e:5.2,h:316,boden(){torB(0)},lebt(t){wandfackel(M+136,GR-120,1.1,T);
 /* sie gibt ihm das Knäuel, er nimmt es */const hin=k(t,.5,0,1.5,1),gib=k(t,1.7,0,2.3,1),weg2=k(t,2.5,0,3.2,1),ho=k(t,2.5,0,3.5,1),a=AD(M-98),f=TH(M-26,{dir:-1}),G=[M-61,GR-90],N=[M-49,GR-84],K=t<2.3?[mix(M-78,G[0],hin),mix(GR-76,G[1],hin)]:[mix(G[0],N[0],ho),mix(G[1],N[1],ho)];
 langt2(a,K[0]-5,K[1]+4,0,t<2.4?1:1-weg2);langt2(a,K[0]-7,K[1]+6,1,(t<2.4?1:1-weg2)*.96);
 const zeig=k(t,3.6,0,4.4,1);if(zeig>0)langt2(a,M-62,GR-112,0,zeig);a.p.nod=.06;
 langt2(f,K[0]+5,K[1]+4,0,gib);langt2(f,K[0]+7,K[1]+7,1,k(t,1.5,0,2.2,1));f.p.nod=.12-.05*ho;
 da(f,THF,-1,.94);ada(a,-1,.94);
 const e=[K[0]+3,K[1]+6];faden([e,[e[0]+3,e[1]+16],[e[0]-2,e[1]+26],[e[0]+2,e[1]+34]],1.5);knaeuel(K[0],K[1],8.6,ho);nurArm(f)}};
PB.ausgang={e:5.4,h:316,boden(){torB(1)},lebt(t){wandfackel(M+136,GR-120,1.1,T);const R=TR(),[u,w]=weg(t,.2,3),x=mix(M+84,M-34,u);
 const a=AD(M-98),fr=k(t,2.9,0,3.7,1);a.p.nod=.02;langt2(a,M-76,GR-96,0,fr);langt2(a,M-74,GR-88,1,fr);ada(a,1,.86,{warm:'#e8ecff'});
 const f=TH(x,{dir:-1});geht(f,M+84-x,w);f.hA=1;f.hB=1;const K=[x-20,GR-80];langt2(f,K[0]+5,K[1]+4,0,1);langt2(f,K[0]+7,K[1]+7,1,1);f.p.nod=.04;
 const e=[K[0]+4,K[1]+6],Q=[R.x,R.y+5],mi=(e[0]+Q[0])/2,du=Math.abs(e[0]-Q[0]);faden(x>M+60?[Q,[Q[0]+6,GR-60],[e[0],GR-50],e]:[Q,[mi+8,Math.min(GR-10,Math.max(Q[1],e[1])+du*.5)],[mi-8,Math.min(GR-10,Math.max(Q[1],e[1])+du*.5)],e],1.6);
 /* die Freunde kommen hinter ihm aus dem Tor */for(const[i,z,t0]of[[1,M+80,2.4],[0,M+20,1.5]]){const[q,v]=weg(t,t0,t0+2.2),X=mix(M+100,z,q);if(t<t0)continue;c.save();c.beginPath();if(X>M+70){c.rect(M+53,-40,W,H+60)}else c.rect(-20,-40,W+40,H+60);c.clip();c.globalAlpha=cl((t-t0)/.5);const f=JU(X,i,{dir:-1});geht(f,M+100-X,v);f.p.nod=-.04;da(f,JF[i],1,mix(.5,.84,cl((M+100-X)/30)),{warm:'#ffdca0'});c.restore()}
 c.save();if(x>M+60){c.beginPath();c.rect(M+53,-40,W,H+60);c.clip()}da(f,THF,1,mix(.55,.9,cl((M+84-x)/40)),{warm:'#ffdca0'});c.restore();
 if(x<=M+60||1){knaeuel(K[0],K[1],9,-u*9);nurArm(f)}}};

/* ================= 4 In den Gängen ================= */
PB.gang={e:5.4,h:308,boden(){c.fillStyle='#241b44';c.fillRect(-20,-20,W+40,H+40);quader(-20,W+20,-30,GR-24,'#6f5878','#56426a',3,23);
 /* drei Öffnungen: links, Mitte, rechts */for(const[q,v]of[[-124,-1],[14,1],[142,-1]]){const X=M+q,w=32,o=GR-166,u=GR-24;kst(X-w-9,o+4,9,u-o-4,'#8a6f88',0,.5);kst(X+w,o+4,9,u-o-4,'#6a5274',0,.5);kst(X-w-14,o-10,2*w+28,15,'#94788e',1,.6);c.fillStyle='#130e2c';c.fillRect(X-w,o+5,2*w,u-o-5);
  for(let i=1;i<5;i++){const s=1-i*.19,cx=X+v*i*4.6,hh=(u-o-5)*(1-i*.15);c.fillStyle=`rgba(${74-i*6},${58-i*5},${104-i*7},.85)`;c.fillRect(cx-w*s,u-hh-i*2,2*w*s,hh-i*3);c.fillStyle='#130e2c';const s2=s-.1;if(i%2){c.fillRect(cx-w*s2,u-hh+5-i*2,2*w*s2,hh-5-i*3)}else c.fillRect(cx-w*s2+v*3,u-hh+7-i*2,2*w*s2-4,hh-7-i*3)}}
 labrys(M-56,GR-198,.8,'rgba(40,24,64,.55)');labrys(M+80,GR-198,.8,'rgba(40,24,64,.55)');platten(GR-25,'#7a6482','#3a2c54',17)},
 lebt(t){const[u,w]=weg(t,.1,4.3),x=mix(M-196,M-22,u),f=TH(x);geht(f,x-M+196,w);f.hA=1;f.hB=1;const sch=k(t,4.5,0,5.2,1),L=[x+27,GR-104+1.2*Math.sin(T*3)],K=[x-9,GR-66];
 /* der Faden liegt am Boden und läuft aus der Hand */const P=[[-20,GR+5]];for(let X=-4;X<x-26;X+=17)P.push([X,GR+3+3.4*Math.sin(X*.09)+2*Math.sin(X*.031)]);P.push([x-24,GR+1],[x-15,GR-34],[K[0],K[1]+6]);
 langt2(f,L[0]-5,L[1]+4,0,1);langt2(f,K[0],K[1],1,1);f.p.nod=.02+.03*Math.sin(T*1.3)-.03*sch;f.p.lean=.04;
 schein(L[0]+10,L[1]-8,120,'#ffc878',.5);faden(P,1.7);f.zuB=1;c.save();boden(x,24*f.k,.4,-1);c.restore();knaeuel(K[0],K[1]+2,8,-x*.06);da(f,THF,1,.9,{ohne:1,warm:'#ffcf80'});oellampe(L[0]-2,L[1]+4,.74,T);nurArm(f);
 /* Dunkel ringsum, Licht um die Lampe */const g=c.createRadialGradient(L[0]+6,L[1]+6,26,L[0]-6,L[1]+20,210);g.addColorStop(0,'rgba(16,10,40,0)');g.addColorStop(.45,'rgba(16,10,40,.24)');g.addColorStop(1,'rgba(14,8,36,.82)');c.fillStyle=g;c.fillRect(-20,-20,W+40,H+40);c.save();c.globalAlpha=.55;faden(P,1.3);c.restore()}};

/* ================= 5 In der Mitte ================= */
PB.mitte={e:6.4,h:338,boden(){c.fillStyle='#2a2050';c.fillRect(-20,-20,W+40,H+40);quader(-20,W+20,-30,GR-26,'#7a6088','#4a3864',13,25);
 /* runder Raum: Nischen und Fries */for(let q=-3;q<4;q++){const X=M+q*78+39,o=GR-170;c.fillStyle='rgba(28,18,58,.78)';c.beginPath();c.moveTo(X-19,GR-26);c.lineTo(X-19,o+18);c.quadraticCurveTo(X,o-12,X+19,o+18);c.lineTo(X+19,GR-26);c.fill();c.strokeStyle='rgba(255,226,190,.22)';c.lineWidth=2;c.stroke()}
 kst(-20,GR-216,W+40,18,'#9a7c92',0,.6);for(let x=(M%26)-26;x<W+26;x+=26)labrys(x+13,GR-207,.34,'#4a2f58');
 platten(GR-27,'#9a8098','#463460',29);
 /* Mondlicht fällt von oben herein */c.fillStyle=lin(0,-20,0,GR,[0,'rgba(226,232,255,.34)'],[1,'rgba(226,232,255,.06)']);c.beginPath();c.moveTo(M-44,-20);c.lineTo(M+44,-20);c.lineTo(M+128,GR+8);c.lineTo(M-128,GR+8);c.fill();c.fillStyle='rgba(232,236,255,.2)';c.beginPath();c.ellipse(M,GR+6,130,17,0,0,7);c.fill()},
 lebt(t){BM1=c.getTransform();const st=k(t,1.9,0,2.6,1),ri=k(t,2.5,0,2.9,1)*(1-k(t,5,0,5.6,1)),kn=k(t,4.9,0,5.9,1),sb=(8*Math.sin((t-2.6)*2.6))*ri,
 mx=mix(M+88,M+80,st)+sb-4*kn,tx=mix(M-72,M-52,k(t,2,0,2.6,1))+sb;
 /* Knäuel und Lampe stehen am Boden */oellampe(M-112,GR+2,.84,T);faden([[-20,GR+10],[M-176,GR+7],[M-160,GR+12],[M-147,GR+5]],1.6);knaeuel(M-146,GR-2,7.6,.5);
 const mi=MT(mx,{dir:-1,k:1.02});mi.p.lean=mix(.05+.03*Math.sin(T*2),1.06,st)-.16*kn;mi.p.nod=mix(.08,-.1,st)+.1*kn;if(kn>0){mi.p.hip=mix(104,62,kn);mi.p.ax=mix(6,30,kn);mi.p.bx=mix(-6,-34,kn);mi.sitzt=40*kn}else if(st>0){mi.p.ax=mix(4,20,st);mi.p.bx=mix(-4,-26,st);mi.p.hip=mix(mi.p.hip,mi.p.hip-7,st)}
 mi.p.hx=mix(8,18,st);mi.p.hy=mix(64,52,st);mi.p.ix=mix(4,24,st);mi.p.iy=mix(64,48,st);if(kn>.4){mi.p.hy=mix(52,40,kn)}
 const scharr=k(t,.6,0,.9,1,1.2,0,1.5,1,1.8,0);if(st<=0){mi.p.bx=-6-12*scharr;mi.p.by=5*scharr}
 minotaurus(mi,-1,.86,{warm:'#dfe4ff'});
 /* Schnauben */if(t>.7&&t<2.2&&mi.maul){const q=cl((t-.7)/1.4);for(let i=0;i<5;i++){const X=mi.maul[0]-5-q*(10+i*8),Y=mi.maul[1]+3+i*1.5+q*3*Math.sin(i*2),R=3+q*(6+i*1.6);c.fillStyle=rad(X,Y,R,[0,`rgba(236,236,252,${.34*(1-q)})`],[1,'rgba(236,236,252,0)']);c.beginPath();c.arc(X,Y,R,0,7);c.fill()}}
 const f=TH(tx,{k:.86});const ang=k(t,.5,0,1,1)*(1-k(t,1.5,0,2,1)),g=k(t,2.1,0,2.6,1);f.p.lean=mix(-.1*ang,.14,g)-.05*kn;f.p.nod=.02;f.p.ax=mix(5,20,g);f.p.bx=mix(-5,-30,g);f.p.hip=f.p.hip-6*g;
 if(mi.hoerner&&g>0){langt2(f,mi.hoerner[1][0],mi.hoerner[1][1],1,g);langt2(f,mi.hoerner[0][0],mi.hoerner[0][1],0,g);if(g>.9){f.zuA=1;f.zuB=1}}else{f.p.hx=mix(4,20,ang);f.p.hy=mix(66.5,34,ang)}
 da(f,THF,1,.92,{warm:'#f0f0ff'})}};

/* ================= 7 Heute: ein Irrgarten aus Hecken ================= */
/* IG: n Antwort, t0 Beginn, st 0 Versuch, 1 Abend, 2 Ende, tw nach der Antwort. Der Irrgarten hat keine Inseln: alle Hecken hängen zusammen, deshalb führt die Hand an der Hecke immer hinaus. */
const IG={n:-1,t0:null,st:0,tw:null},IN=7,IZ=39;
const IR=(()=>{const r=rnd(IRS()),w=Array.from({length:IN*IN},()=>[1,1,1,1]),D4=[[0,-1],[1,0],[0,1],[-1,0]],be=new Set([24]),S=[24];while(S.length){const a=S[S.length-1],x=a%IN,y=a/IN|0,L=[0,1,2,3].filter(d=>{const X=x+D4[d][0],Y=y+D4[d][1];return X>=0&&Y>=0&&X<IN&&Y<IN&&!be.has(Y*IN+X)});if(!L.length){S.pop();continue}const d=L[r()*L.length|0],b=(y+D4[d][1])*IN+x+D4[d][0];w[a][d]=0;w[b][(d+2)%4]=0;be.add(b);S.push(b)}
 w[(IN-1)*IN+1][2]=0;/* Ausgang unten, zweite Zelle */const aus=(IN-1)*IN+1;
 const hand=()=>{let x=3,y=3,d=0;const P=[[x,y]];for(let i=0;i<4;i++)if(!w[24][i]){d=i;break}for(let i=0;i<200;i++){for(const e of[1,0,3,2]){const q=(d+e)%4;if(!w[y*IN+x][q]){d=q;break}}x+=D4[d][0];y+=D4[d][1];P.push([x,y]);if(y>=IN)break}return P},
 gerade=()=>{let d=0;for(let i=0;i<4;i++)if(!w[24][i]){d=i;break}let x=3,y=3;const P=[[x,y]];while(!w[y*IN+x][d]){x+=D4[d][0];y+=D4[d][1];P.push([x,y])}P.push([x+D4[d][0]*.14,y+D4[d][1]*.14]);return P},
 raten=()=>{const q=rnd(5);let x=3,y=3,l=-1;const P=[[x,y]];for(let i=0;i<22;i++){const L=[0,1,2,3].filter(d=>!w[y*IN+x][d]&&y+D4[d][1]<IN),d=L[q()*L.length|0];x+=D4[d][0];y+=D4[d][1];P.push([x,y])}return P};
 return{w,hand:hand(),gerade:gerade(),raten:raten(),D4}})();
function IRS(){return 1439}
const IX=()=>Math.max(12,M-IN*IZ/2-Math.max(0,W-330)*.42),IY=()=>H-IN*IZ-28,/* gespiegelt: der Ausgang liegt oben links, rechts oben ist am Handy der Sprachknopf */zp=(a,b)=>[IX()+(a+.5)*IZ,IY()+(IN-.5-b)*IZ];
function hecken(na){const L=[],x0=IX(),y0=IY();for(let y=0;y<IN;y++)for(let x=0;x<IN;x++){const w=IR.w[y*IN+x];if(w[0])L.push([x,y,x+1,y]);if(w[3])L.push([x,y,x,y+1]);if(y===IN-1&&w[2])L.push([x,y+1,x+1,y+1]);if(x===IN-1&&w[1])L.push([x+1,y,x+1,y+1])}
 const zug=(dx,dy,f,b)=>{c.strokeStyle=f;c.lineWidth=b;c.lineCap='round';c.beginPath();for(const[a,d,e,g]of L){c.moveTo(x0+a*IZ+dx,y0+(IN-d)*IZ+dy);c.lineTo(x0+e*IZ+dx,y0+(IN-g)*IZ+dy)}c.stroke()};
 zug(3.4,5,na?'rgba(8,8,34,.5)':'rgba(50,40,40,.34)',12);zug(0,2,na?'#16304a':'#2f5a3c',12);zug(0,0,na?'#234a5a':'#4a7f48',11);zug(-1,-1.4,na?'#2f5f66':'#6a9f54',7);
 /* Blätter */const r=rnd(8);for(const[a,d,e,g]of L)for(let i=0;i<30;i++){const u=r(),X=x0+mix(a,e,u)*IZ+(r()-.5)*10,Y=y0+(IN-mix(d,g,u))*IZ+(r()-.5)*10,h=r();c.fillStyle=h<.36?(na?'rgba(14,30,54,.5)':'rgba(30,70,44,.5)'):h<.8?(na?'rgba(90,150,140,.35)':'rgba(150,196,96,.55)'):(na?'rgba(150,200,170,.3)':'rgba(214,232,140,.6)');c.beginPath();c.ellipse(X,Y,2.3,1.4,r()*3.1,0,7);c.fill()}}
/* Mädchen von oben: a Blickrichtung (0 nach oben), g Schritt, hd Hand zur rechten Hecke 0..1 */
function maedchen(x,y,a,g,hd,wi=0){/* Hand an der linken Hecke */c.fillStyle='rgba(30,16,40,.32)';c.beginPath();c.ellipse(x+3,y+4,9.4,8,0,0,7);c.fill();mitte(x,y,a,()=>{c.scale(-1,1);const s=Math.sin(g);c.fillStyle='#1a1330';for(const q of[-1,1]){c.beginPath();c.ellipse(q*3.2,-q*s*5-1,2.3,4,0,0,7);c.fill()}
 c.strokeStyle='#1a1330';c.lineWidth=2.8;c.lineCap='round';c.beginPath();c.moveTo(7,0);c.lineTo(mix(8,12.4,hd),mix(s*5,-4,hd));c.moveTo(-7,0);c.lineTo(-8-wi*5,-s*5-wi*(7+2*Math.sin(T*9)));c.stroke();
 lage(P2(p=>p.ellipse(0,0,8.8,4.8,0,0,7)),lin(-8,0,8,0,[0,'#b8463a'],[1,'#f08a62']),.2);c.fillStyle='#1a1330';c.beginPath();c.arc(0,-.6,5.5,0,7);c.fill();c.strokeStyle='#1a1330';c.lineWidth=2.8;for(const q of[-1,1]){c.beginPath();c.moveTo(q*4,2);c.quadraticCurveTo(q*6.5,6,q*5,10);c.stroke();pkt(q*5,9.4,1.6,'#ffd26a')}c.strokeStyle='rgba(255,226,190,.35)';c.lineWidth=1;c.beginPath();c.moveTo(0,-5.6);c.lineTo(0,4);c.stroke()},1.1)}
/* Ort auf dem Weg P nach u (0..1): Punkt, Richtung, bisherige Punkte; seit: Abstand zur rechten Seite */
function aufWeg(P,u,seit){const Z0=P.map(q=>zp(q[0],q[1])),Q=Z0.map((p,i)=>{const a=Z0[Math.max(0,i-1)],b=Z0[Math.min(P.length-1,i+1)];let dx=p[0]-a[0]||0,dy=p[1]-a[1]||0,ex=b[0]-p[0]||0,ey=b[1]-p[1]||0;if(!i){dx=ex;dy=ey}if(i===P.length-1){ex=dx;ey=dy}{const e=q=>Math.abs(q)<1?0:Math.sign(q);dx=e(dx);dy=e(dy);ex=e(ex);ey=e(ey)}const ru=dx*ex+dy*ey<0,nx=dy+ey,ny=-(dx+ex),l=Math.max(1,Math.hypot(nx,ny)),z=p;return ru?[z[0]+Math.sign(dx)*seit*.9,z[1]+Math.sign(dy)*seit*.9]:[z[0]+nx/l*seit*(l>1.5?1:1.2),z[1]+ny/l*seit*(l>1.5?1:1.2)]}),n=Q.length-1,s=cl(u)*n,i=Math.min(n-1,s|0),f=s-i,a=Q[i],b=Q[i+1],c0=Q[Math.min(n,i+2)],p=[mix(a[0],b[0],f),mix(a[1],b[1],f)];let w=Math.atan2(b[1]-a[1],b[0]-a[0]),v=Math.atan2(c0[1]-b[1],c0[0]-b[0]);if(i+2<=n){let d=v-w;while(d>3.1416)d-=6.2832;while(d<-3.1416)d+=6.2832;w+=d*cl((f-.72)/.28)*.5}if(i>0){const z=Q[i-1];let d=Math.atan2(a[1]-z[1],a[0]-z[0])-Math.atan2(b[1]-a[1],b[0]-a[0]);while(d>3.1416)d-=6.2832;while(d<-3.1416)d+=6.2832;w+=d*cl((.28-f)/.28)*.5}return{p,w:w+1.5708,spur:[...Q.slice(0,i+1),p]}}
PB.heute={e:3,h:348,boden(){const na=IG.st>0;c.fillStyle=na?'#2c4a5c':'#9cc06a';c.fillRect(-20,-20,W+40,H+40);{const r=rnd(6);for(let i=0;i<W*H/95;i++){const x=r()*W,y=r()*H;c.fillStyle=r()<.5?(na?'rgba(20,34,62,.3)':'rgba(70,120,60,.24)'):(na?'rgba(150,190,180,.12)':'rgba(230,240,160,.3)');c.beginPath();c.ellipse(x,y,3.4,1.3,r()*3,0,7);c.fill()}}
 const x0=IX(),y0=IY(),b=IN*IZ;/* Kiesweg */const weg1=na?'#6a6a8c':'#ecd9b0';c.fillStyle=weg1;c.beginPath();c.roundRect(x0-4,y0-4,b+8,b+8,6);c.fill();{const[a]=zp(1,IN);c.fillRect(a-13,y0-40,26,50)}c.fillStyle=weg1;c.fillRect(-20,y0-48,W+40,17);{const r=rnd(14);for(let i=0;i<900;i++){const x=x0+r()*b,y=y0+r()*b;c.fillStyle=r()<.5?'rgba(255,255,240,.28)':'rgba(120,80,70,.16)';c.beginPath();c.arc(x,y,.7+r()*.9,0,7);c.fill()}}
 /* Mitte: runder Platz */{const[a,d]=zp(3,3);c.fillStyle=na?'#8a84a4':'#f8e8c8';c.beginPath();c.arc(a,d,12,0,7);c.fill();c.strokeStyle=na?'rgba(40,30,80,.4)':'rgba(160,110,80,.4)';c.lineWidth=1.4;c.beginPath();c.arc(a,d,8.5,0,7);c.stroke()}
 /* Blumen und Bäume am Rand */const r=rnd(9);for(let i=0;i<70;i++){const x=r()*W,y=r()*H;if(x>x0-16&&x<x0+b+16&&y>y0-16||y>y0-54&&y<y0-26)continue;const f=['#f6f0d8','#f2b0a0','#f4cf6a'][i%3];for(let j=0;j<5;j++){c.fillStyle=na?mc(f,'#2a3468',.55):f;c.beginPath();c.arc(x+2*Math.cos(j*1.257),y+2*Math.sin(j*1.257),1.3,0,7);c.fill()}pkt(x,y,1,na?'#8a7a6a':'#d98a3a')}
 const q=Math.max(38,x0-26);for(const[x,y,s,sd]of[[x0-36,y0+40,1,3],[x0-40,y0+150,1.1,7],[x0+b+38,y0+70,1.1,5],[x0+b+36,y0+190,1,9],[x0-96,y0+90,1.2,11],[x0+b+98,y0+130,1.25,13],[x0-100,y0+220,1,15],[x0+b+104,y0+36,1,17]]){c.fillStyle=na?'rgba(8,10,36,.45)':'rgba(50,60,40,.3)';c.beginPath();c.ellipse(x+7,y+9,26*s,24*s,0,0,7);c.fill();mitte(x,y,0,()=>krone(sd,27,26,na?['#1c3a50','#2c5560','#4a7a74']:['#4a7f48','#78a850','#b4d078']),s)}
 hecken(na);/* Torpfosten am Ausgang */{const[a]=zp(1,IN),Y=y0;for(const s of[-1,1]){c.fillStyle='rgba(40,20,40,.3)';c.beginPath();c.arc(a+s*19+3,Y+4,8,0,7);c.fill();kug(a+s*19,Y,7.6,na?'#b0a8c0':'#f0dcb8',.4);pkt(a+s*19,Y,2.8,na?'#ffd88a':'#c98a5a')}}},
 lebt(t){const na=IG.st>0,A=IG.n,s=IG.t0==null?0:T-IG.t0,y0=IY();let w;
 if(na){/* Abend: der Faden leuchtet vom Platz bis zum Ausgang */const g=aufWeg(IR.kurz,1,0),u=IG.st>1?1:k(t,.3,0,2.8,1),h=aufWeg(IR.kurz,u,0);for(const[a,b]of[[0,0],[7,0],[0,7],[7,7],[7,4],[0,4],[4,0]]){const X=IX()+a*IZ,Y=y0+b*IZ;schein(X,Y,46,'#ffd28a',.5+.04*Math.sin(T*3+a*2+b));pkt(X,Y,3.4,'#fff0c0');c.strokeStyle='#5a4a5a';c.lineWidth=1.2;c.beginPath();c.arc(X,Y,4.6,0,7);c.stroke()}c.save();c.shadowColor='#ffc860';c.shadowBlur=14;faden(h.spur,3);c.restore();const[a,d]=zp(3,3);knaeuel(a,d,8,T*.1);const[e,f]=zp(1,IN);maedchen(e,f-2,u>=1?.0:0,0,0,u>=1?1:0);return}
 if(A<0){const[a,d]=zp(3,3);maedchen(a,d,.9*Math.sin(T*.9),0,0);return}
 const P=[IR.hand,IR.gerade,IR.raten][A],u=A===1?k(s,.2,0,1.6,1):A===2?cl((s-.2)/5.1):cl((s-.2)/5.1),n=P.length-1;w=aufWeg(P,u,A?0:2.6);const g=u>0&&u<1?s*15:0;
 if(w.spur.length>1){c.save();c.globalAlpha=.95;c.setLineDash([1,5.5]);c.lineCap='round';c.lineJoin='round';c.strokeStyle=A?'#b9695a':'#e08a1c';c.lineWidth=3;c.beginPath();w.spur.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.restore()}
 const ende=A===0&&u>=1;maedchen(w.p[0],w.p[1],ende?0:w.w+(A===1&&u>=1?.5*Math.sin((s-1.6)*2.4):0),g,A===0&&!ende?1:0,ende?1:0)}};
/* kürzester Weg zum Ausgang */
IR.kurz=(()=>{const V={24:-1},Q=[24];while(Q.length){const a=Q.shift(),x=a%IN,y=a/IN|0;if(a===(IN-1)*IN+1)break;for(let d=0;d<4;d++)if(!IR.w[a][d]){const X=x+IR.D4[d][0],Y=y+IR.D4[d][1],b=Y*IN+X;if(Y<IN&&V[b]===undefined){V[b]=a;Q.push(b)}}}const P=[[1,IN-.2]];let a=(IN-1)*IN+1;while(a>=0){P.unshift([a%IN,a/IN|0]);a=V[a]}return P})();
/* ---------- Handgriffe für die Seite: neue Ansicht, Versuch, freie Wahl, Antippen im Bild ---------- */
function anfang(x){IG.n=-1;IG.t0=null;IG.tw=null;IG.st=x.ende?2:x.frei?1:0;HG.K=null}
function probe(n,t){IG.n=n;IG.t0=t;return n===1?2600:5500}
function gewaehlt(t){IG.tw=t}
function treffer(x,y){}
KOPFH=40;
