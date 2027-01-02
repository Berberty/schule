/* Philemon und Baukis: acht Bilder im Scherenschnitt. Bühne: W, H und GR (Boden) werden von buehne() an den Bildschirm angepasst, M ist die Mitte.
   Jede Szene: boden() ruhend, wird einmal gemalt; lebt(t) Figuren und Feuer, t läuft einmal bis e und bleibt dann stehen. */
let M=240;
const PB={},ruhA=f=>Object.assign(f.p,{hx:4,hy:66.5,ix:-1,iy:66});
const mann=(x,o)=>{const f=neuF(x,o);ruhA(f);if(o.lean!=null)f.p.lean=o.lean;if(o.nod!=null)f.p.nod=o.nod;return f};
const JU=(x,o={})=>mann(x,{k:.87,...o,t:{lang:1,sl:78,welle:1,bart:13,gurt:'#d9a552',...o.t}}),ME=(x,o={})=>mann(x,{k:.84,...o,t:{lang:1,sl:66,locken:1,gurt:'#7a4c38',...o.t}}),
 PH=(x,o={})=>mann(x,{k:.79,lean:.1,nod:.06,...o,t:{lang:1,sl:62,haar:'kurz',bart:9,gurt:'#5a3a30',...o.t}}),BA=(x,o={})=>mann(x,{k:.75,lean:.11,nod:.06,...o,t:{lang:1,frau:1,sl:78,dutt:1,...o.t}});
const FB={ju:'#5f76a8',me:'#8a9a5e',ph:'#b07a4c',ba:'#8a6a94'};
/* Figur ankleiden und malen: v Richtung zum Licht im Bild (1 rechts), s wie viel Licht */
const da=(f,farbe,v,s,o={})=>{if(!o.ohne)boden(f.x,(o.w||26)*f.k,.3,-v);kleide(f,farbe,v,s,{warm:'#ffe0a0',...o});mensch(f)};
/* ---------- Dinge ---------- */
const flamme=(x,y,k,t)=>{schein(x,y-5*k,46*k,'#ffd68a',.75+.05*Math.sin(t*8));const w=.9*Math.sin(t*7)+.5*Math.sin(t*11);for(const[h,b,f]of[[17,4.2,'#f08a3c'],[12,3,'#ffc65a'],[7,1.8,'#fff6cf']]){c.fillStyle=f;c.beginPath();c.moveTo(x-b*k,y);c.bezierCurveTo(x-b*1.2*k,y-h*.45*k,x+(w*.4-1)*k,y-h*.6*k,x+w*k,y-h*k);c.bezierCurveTo(x+(w*.4+1.6)*k,y-h*.55*k,x+b*1.2*k,y-h*.4*k,x+b*k,y);c.fill()}};
/* Öllampe aus Ton, Docht vorn im Schnabel */
const oellampe=(x,y,k,t,an=1)=>mitte(x,y,0,()=>{if(an)flamme(21,-12,1,t);lage(P2(p=>{p.moveTo(-15,-9);p.bezierCurveTo(-27,-16,-27,-1,-14,-3);p.lineTo(-14,-5);p.bezierCurveTo(-22,-4,-22,-12,-14,-7.5);p.closePath()}),'#a8643c',.3);lage(P2(p=>{p.moveTo(-16,-9);p.quadraticCurveTo(-5,-13.5,7,-11);p.quadraticCurveTo(15,-10,24,-13);p.quadraticCurveTo(25,-8,17,-5);p.quadraticCurveTo(10,0,2,0);p.lineTo(-7,0);p.quadraticCurveTo(-16,-1,-16,-9);p.closePath()}),lin(-16,0,24,0,[0,'#8a4c34'],[.6,'#c9794a'],[1,'#f4bf80']),.4);c.strokeStyle='rgba(255,226,170,.55)';c.lineWidth=1;c.beginPath();c.moveTo(-10,-6);c.quadraticCurveTo(0,-3.4,10,-6.4);c.stroke()},k);
const krugP=()=>P2(p=>{p.moveTo(-4.5,-31);p.lineTo(6.5,-32);p.quadraticCurveTo(4,-26,6,-22);p.bezierCurveTo(15,-16,14,-3,6,0);p.lineTo(-6,0);p.bezierCurveTo(-14,-3,-15,-16,-5,-22);p.quadraticCurveTo(-3.6,-26,-4.5,-31);p.closePath()});
/* Weinkrug, Ursprung am Henkel (dort greift die Hand), Ausguss rechts */
const weinkrug=(f='#b8663e')=>{c.save();c.translate(15,14);c.strokeStyle=mc(f,'#4a2238',.3);c.lineWidth=3.2;c.beginPath();c.moveTo(-4,-29);c.bezierCurveTo(-17,-30,-18,-12,-9.5,-11);c.stroke();lage(krugP(),lin(-13,0,13,0,[0,mc(f,'#4a2238',.38)],[.55,f],[1,mc(f,'#ffe2a8',.42)]),.4);c.strokeStyle='rgba(255,232,190,.6)';c.lineWidth=1;c.beginPath();for(let i=-3;i<4;i++){c.moveTo(i*3-1.5,-10);c.lineTo(i*3,-12.4);c.lineTo(i*3+1.5,-10)}c.stroke();c.restore()};
const becher=(x,y,k=1,f='#c9925c')=>mitte(x,y,0,()=>{lage(P2(p=>{p.moveTo(-5.4,-12);p.lineTo(5.4,-12);p.quadraticCurveTo(5,-3,3,0);p.lineTo(-3,0);p.quadraticCurveTo(-5,-3,-5.4,-12);p.closePath()}),lin(-6,0,6,0,[0,mc(f,'#4a2238',.35)],[1,mc(f,'#ffe2a8',.4)]),.3)},k);
const apfel=(x,y,r,f='#c9503a')=>{kug(x,y-r,r,f,.25);li([[x,y-2*r+1],[x+1.6,y-2*r-3]],'#5a3a30',1.2)};
const kaese=(x,y,k=1)=>mitte(x,y,0,()=>{lage(P2(p=>{p.moveTo(-13,0);p.lineTo(-13,-8);p.quadraticCurveTo(0,-12,13,-8);p.lineTo(13,0);p.closePath()}),lin(0,-11,0,0,[0,'#fff1c4'],[1,'#dcb56c']),.3);c.fillStyle='rgba(150,100,50,.35)';for(const[a,b]of[[-7,-4],[1,-5.4],[7,-3]]){c.beginPath();c.ellipse(a,b,1.6,1.2,0,0,7);c.fill()}},k);
const eier=(x,y,k=1)=>mitte(x,y,0,()=>{for(const[a,b]of[[-6,-9],[0,-10.4],[6,-9]])lage(P2(p=>p.ellipse(a,b,4.2,5.2,0,0,7)),lin(0,-15,0,-4,[0,'#fffaf0'],[1,'#d9c3a0']),.2);schale(0,0,'#a8744c',1)},k);
/* Gans: x Fußpunkt unter dem Körper, weg = gelaufener Weg, lauf 0..1, duck = Hals tief */
function gans(x,y,k,dir,weg=0,lauf=0,nick=0){const w=Math.sin(weg*.34)*lauf,wa=Math.sin(x*.34)*lauf;c.save();c.translate(x,y);c.scale(dir*k,k);c.fillStyle='rgba(40,18,44,.28)';c.beginPath();c.ellipse(0,1,20,3,0,0,7);c.fill();
 for(const[s,q]of[[-1,-w],[1,w]]){const fx=s*2.5+q*9,hub=Math.max(0,-Math.cos(weg*.34+(s>0?0:3.1416)))*3.4*lauf;li([[s*2.5,-15],[fx*.7+1,-7-hub*.4],[fx,-1-hub]],s<0?'#b8683a':'#e08a48',2.2);c.fillStyle=s<0?'#b8683a':'#e08a48';c.beginPath();c.moveTo(fx-2,-.6-hub);c.lineTo(fx+7,.4-hub);c.lineTo(fx+6,-1.2-hub);c.lineTo(fx,-3.4-hub);c.fill()}
 c.translate(0,Math.abs(w)*-1.2);const H1=mix(0,7,nick);const koerper=rund([[-27,-27],[-20,-20],[-6,-13],[9,-15],[17,-23],[15,-31],[2,-33],[-12,-32],[-21,-31],[-32,-34]]);
 const hals=P2(p=>{p.moveTo(9,-20);p.bezierCurveTo(22,-25,13,-40,15+H1,-50+H1);p.bezierCurveTo(16+H1,-58+H1,26+H1,-59+H1,27+H1,-52+H1);p.bezierCurveTo(27+H1,-47+H1,22+H1,-47+H1,21+H1,-44+H1);p.bezierCurveTo(21,-37,28,-27,15,-18);p.closePath()});
 const g=lin(0,-60,0,-12,[0,'#fffaf0'],[.55,'#f3e8d2'],[1,'#b8a49a']);c.fillStyle=g;c.lineWidth=2;c.strokeStyle='rgba(60,30,50,.25)';c.stroke(koerper);c.stroke(hals);c.fillStyle='#e8893f';c.beginPath();c.moveTo(25.6+H1,-55+H1);c.lineTo(35+H1,-50+H1);c.lineTo(26+H1,-48.6+H1);c.closePath();c.fill();c.fillStyle=g;c.fill(koerper);c.fill(hals);
 lage(rund([[-24,-29],[-10,-31],[7,-28],[10,-23],[0,-19],[-14,-21]]),lin(0,-32,0,-18,[0,'#e6d6bd'],[1,'#a08c8c']),.25);c.fillStyle=D;c.beginPath();c.arc(21.6+H1,-53+H1,1.15,0,7);c.fill();c.restore()}
/* ---------- Strohhütte von außen ---------- */
function strohdach(x0,x1,y,h,hell){const m=(x0+x1)/2,p=P2(p=>{p.moveTo(x0-22,y+14);p.quadraticCurveTo(x0+14,y-h*.52,m-26,y-h);p.quadraticCurveTo(m,y-h-9,m+26,y-h);p.quadraticCurveTo(x1-14,y-h*.52,x1+22,y+14);p.quadraticCurveTo(m,y+4,x0-22,y+14);p.closePath()});lage(p,lin(0,y-h,0,y+14,[0,mc('#c9a25e','#2b2f62',1-hell)],[1,mc('#8a6238','#1f2352',1-hell)]),1);c.save();c.clip(p);const r=rnd(21);c.lineWidth=1.3;c.lineCap='round';for(let i=0;i<330;i++){const u=r(),v=r(),X=mix(x0-18,x1+18,u),Y=y+12-v*h*1.02,d=(X-m)/(x1-x0)*12,l=12+r()*12;c.strokeStyle=r()<.5?ra(mc('#f0d08a','#6a70a8',1-hell),.5):'rgba(60,30,40,.24)';c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+d*.5,Y+l*.5,X+d,Y+l);c.stroke()}c.restore();c.fillStyle=ra(mc('#e0ba74','#565c98',1-hell),.9);for(let i=0;i<46;i++){const u=i/45,X=mix(x0-20,x1+20,u),Y=y+13-9*Math.sin(Math.PI*u);c.beginPath();c.moveTo(X-2.4,Y-5);c.lineTo(X+2.4,Y-5);c.lineTo(X+r()*3-1.5,Y+2+r()*5);c.fill()}}
const lehm=(x0,x1,y0,y1,f1,f2,sd=6)=>{const p=P2(p=>p.rect(x0,y0,x1-x0,y1-y0));lage(p,lin(x0,0,x1,0,[0,f1],[1,f2]),.8);c.save();c.clip(p);const r=rnd(sd);for(let i=0;i<70;i++){const x=mix(x0,x1,r()),y=mix(y0,y1,r()),w=7+r()*16;c.strokeStyle=i%2?'rgba(255,244,214,.16)':'rgba(70,30,50,.1)';c.lineWidth=1.5;c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y-3*r(),x+w,y+2);c.stroke()}c.restore()};
/* ---------- Himmel und Land am Abend ---------- */
function abend(A,B2,C2,st){c.fillStyle=lin(0,GR-330,0,GR-50,[0,A],[.55,B2],[1,C2]);c.fillRect(-20,-20,W+40,H+40);const r=rnd(5),n=Math.round(W/6);for(let i=0;i<n;i++){const x=r()*W,y=GR-130-r()*Math.max(210,GR-130),q=.5+r();c.fillStyle=`rgba(255,246,220,${st*(.35+.6*r())})`;c.beginPath();c.moveTo(x,y-q*2);c.lineTo(x+q*.6,y);c.lineTo(x,y+q*2);c.lineTo(x-q*.6,y);c.fill()}}
function wiese(f1,f2,w1,w2,y=18){lage(P2(p=>{p.moveTo(-20,GR-y);for(let x=-20;x<=W+20;x+=10)p.lineTo(x,GR-y-3*Math.sin(x*.03));p.lineTo(W+20,H+30);p.lineTo(-20,H+30);p.closePath()}),lin(0,GR-y-4,0,GR+12,[0,f1],[1,f2]),.6);lage(P2(p=>{p.moveTo(-20,GR-7);for(let x=-20;x<=W+20;x+=10)p.lineTo(x,GR-7+1.4*Math.sin(x*.05));p.lineTo(W+20,H+30);p.lineTo(-20,H+30);p.closePath()}),lin(0,GR-8,0,H,[0,w1],[1,w2]),.5);const s=rnd(12);for(let i=0;i<W/9;i++){const x=s()*W,Y=GR-2+s()*(H-GR-4),w=1.5+s()*3.4;c.fillStyle='rgba(240,214,196,.34)';c.beginPath();c.ellipse(x,Y,w,w*.55,0,0,7);c.fill()}for(let i=0;i<W/4;i++){const x=s()*W,Y=GR-y+4+s()*7,h=5+s()*8;c.strokeStyle=s()<.5?mc(f1,'#fff0c0',.18):mc(f2,'#1a1538',.2);c.lineWidth=1.2;c.beginPath();c.moveTo(x,Y);c.quadraticCurveTo(x+1,Y-h*.6,x+(s()-.4)*6,Y-h);c.stroke()}}

/* ================= 0 Die Lampe: eine Großmutter erzählt ================= */
PB.lampe={e:3,boden(){putz('#a58a74','#8a7062',4);lage(P2(p=>p.rect(-20,GR-12,W+40,120)),lin(0,GR-12,0,H,[0,'#a87a54'],[1,'#5d3d38']),.6);
 /* Nische mit Gefäßen */const nx=M+96,ny=GR-166;lage(bogenT(nx,ny+34,33,26),'#7a5c50',.7);lage(bogenT(nx,ny+33,27,24),'#4a3440',.4);topf(nx-12,ny+32,.95,'#b8663e',0);topf(nx+11,ny+32,.9,'#5f7f86',1);
 licht('#4f4a7c',[[M+4,GR-78,250,'#ffd596',1.05],[M+4,GR-60,110,'#ffe6b0',.5]])},
 lebt(t){const y=GR-52,X=M+4;schein(X+16,y-20,150,'#ffce84',.34+.02*Math.sin(t*7));
 /* Schatten der drei an der Wand */
 const g=mann(M-84,{k:.77,lean:.12,t:{lang:1,frau:1,sl:78,kopf:'f9'}}),h=40;hocker(M-86,h,'#7a5040');sitzt(g,h,{ax:44,bx:40});g.p.nod=.1+.03*Math.sin(t*.9);const u=k(t,.3,0,1.6,1);langt2(g,M-46,y-34,0,.5+.5*u);langt2(g,M-58,GR-62,1,1);
 da(g,'#a8604c',1,.95,{w:20});
 const a=mann(M+74,{k:.6,dir:-1,t:{lang:1,kind:1,sl:50,kopf:'k12'}}),b=mann(M+112,{k:.64,dir:-1,t:{lang:1,kind:1,sl:50,kopf:'k1'}});for(const[f,x]of[[a,M+74],[b,M+112]]){hocker(x+1,26,'#7a5040');sitzt(f,26,{ax:38,bx:33});f.p.nod=-.1;langt2(f,x-22,GR-35,0,1);langt2(f,x-26,GR-35,1,1)}
 da(b,'#6f8f8a',-1,.62,{w:18});da(a,'#c9a04e',-1,.86,{w:18});
 /* niedriger Tisch mit Lampe */boden(X,34,.3);for(const q of[-22,22])kst(X+q-3,y+5,6,GR-y-5,'#7a4c38',1,.4);lage(P2(p=>p.roundRect(X-33,y,66,7,2.5)),lin(0,y,0,y+7,[0,'#ffd896'],[1,'#9a6644']),.7);oellampe(X-2,y,1.05,t)}};
/* wie langt, aber aus der Haltung, die gerade gilt */
function langt2(f,x,y,hint,u){const a=hint?'ix':'hx',b=hint?'iy':'hy',X=f.p[a],Y=f.p[b];fasse(f,x,y,hint);f.p[a]=mix(X,f.p[a],u);f.p[b]=mix(Y,f.p[b],u)}

/* ================= 1 Tausend Türen: Abend im Tal ================= */
const HAEUSER=[[-150,96,20,0],[-128,90,17,1],[-96,101,22,2],[-66,93,18,3],[-34,100,20,4],[-8,90,16,5]];
PB.tal={e:6.4,h:350,boden(){abend('#232a66','#8f6f9e','#f0a078',.8);schein(M-120,GR-96,230,'#ffc48a',.5);wolke(M-120,GR-292,130,32,3,'#b493b8','#5d5590','rgba(255,226,200,.45)');wolke(M+104,GR-300,120,30,8,'#9a86b4','#4f4c88','rgba(255,226,200,.3)');
 kette(0,132,16,2.1,'#8d78a6','#b48a9c');
 /* Hügel rechts mit der kleinen Hütte */const hg=P2(p=>{p.moveTo(M-250,GR);p.bezierCurveTo(M-190,GR-110,M-150,GR-150,M-112,GR-196);p.bezierCurveTo(M-92,GR-226,M-66,GR-242,M-30,GR-243);p.bezierCurveTo(M+20,GR-242,M+70,GR-180,M+290,GR-90);p.lineTo(M+290,GR);p.closePath()});lage(hg,lin(0,GR-244,0,GR-60,[0,'#7a6690'],[1,'#8f7088']),.8);
 c.strokeStyle='rgba(240,206,180,.5)';c.lineWidth=3;c.beginPath();c.moveTo(M-60,GR-60);c.bezierCurveTo(M-150,GR-104,M-30,GR-120,M-84,GR-160);c.bezierCurveTo(M-116,GR-190,M-60,GR-206,M-32,GR-242);c.stroke();
 const hx=M-22,hy=GR-241;lage(P2(p=>p.rect(hx-13,hy-16,26,17)),'#a88a86',.3);vl([[hx-19,hy-14],[hx-5,hy-31],[hx+5,hy-31],[hx+19,hy-14]],'#a8845c',.4);zypresse(hx-34,hy+6,.34,'#3c3c66','#7a6690');
 kette(0,64,8,4.6,'#5f5684','#7a6688',terrassen('rgba(230,180,160,.35)','#4a4a74'));
 for(const[dx,h,w,i]of HAEUSER){const x=M+dx,y=GR-52;lage(P2(p=>{p.rect(x,y-(h-62),w,h-50)}),i%2?'#8d7690':'#a0828f',.4);vl([[x-4,y-(h-62)+1],[x+w*.5,y-(h-62)-11],[x+w+4,y-(h-62)+1]],'#7a5468',.4)}
 wiese('#6d6680','#4f4a70','#b08c8c','#55486c');
 /* großes Haus mit verschlossener Tür */const x0=M+62,y0=GR-164;const w=P2(p=>p.rect(x0,y0,W-x0+30,GR+1-y0));quader(w,x0,y0,W-x0+30,166,'#8f7486','#a88690',7,.3);vl([[x0-16,y0+5],[x0+30,y0-46],[W+40,y0-46],[W+40,y0+5]],lin(0,y0-46,0,y0+5,[0,'#6a4868'],[1,'#8d5a66']),.9);c.strokeStyle='rgba(40,20,50,.26)';c.lineWidth=1.1;c.beginPath();for(let i=1;i<5;i++){c.moveTo(x0+30-i*9.2+4,y0-46+i*10);c.lineTo(W+20,y0-46+i*10)}c.stroke();
 const tx=M+96;lage(P2(p=>p.rect(tx-28,GR-136,56,137)),'#6f5468',.6);lage(P2(p=>p.rect(tx-23,GR-131,46,132)),lin(tx-23,0,tx+23,0,[0,'#8a5a44'],[1,'#5f3c40']),.5);c.strokeStyle='rgba(40,16,40,.4)';c.lineWidth=1.3;c.beginPath();for(const q of[-11.5,0,11.5]){c.moveTo(tx+q,GR-131);c.lineTo(tx+q,GR)}c.stroke();for(const q of[-112,-26])kst(tx-23,GR+q,46,5,'#4a3040',1,.2);pkt(tx-16,GR-66,2.6,'#e0b060')},
 lebt(t){const aus=q=>1-cl((t-q)/.5),y=GR-52;
 for(const[dx,h,w,i]of HAEUSER){const a=aus(1.6+i*.55),x=M+dx;for(const q of[.28,.66]){const X=x+w*q-2,Y=y-(h-62)+9;c.fillStyle=mc('#4c3c5c','#ffd98a',a);c.fillRect(X,Y,4,5.5);if(a>0)schein(X+2,Y+3,9,'#ffd27a',.5*a)}}
 /* die Hütte oben behält ihr Licht */const hx=M-22,hy=GR-241,z=k(t,4.6,.55,6,1);schein(hx,hy-7,34+26*z,'#ffd27a',.5+.45*z);c.fillStyle='#ffe7a8';c.fillRect(hx-3,hy-10,6,11);
 /* Fenster neben der Tür */const a=aus(1.5),fx=M+146;lage(P2(p=>p.rect(fx-13,GR-122,26,32)),'#6f5468',.4);c.fillStyle=mc('#3c2e50','#ffcf7c',a);c.fillRect(fx-10,GR-119,20,26);if(a>0)schein(fx,GR-106,54,'#ffcf7c',.5*a);li([[fx,GR-119],[fx,GR-93]],'#6f5468',2);li([[fx-10,GR-106],[fx+10,GR-106]],'#6f5468',2);
 const me=ME(M-34,{t:{um:'#7a5a4a'}}),ju=JU(M+42,{stab:0,t:{um:'#6a4a58'}});const kl=t<1.5?Math.max(0,Math.sin(t*12))*cl(t*4):0,ru=k(t,1.9,1,2.8,0),hoch=k(t,3.9,0,5.2,1);
 langt(ju,M+80-3.4*kl,GR-104,0,ru);ju.faust=ru>.4?1:0;ju.zuA=1;ju.p.nod=mix(.02,-.2,hoch);me.p.nod=mix(.06,-.18,hoch);
 da(me,FB.me,-1,.5,{warm:'#ffb890'});da(ju,FB.ju,-1,.45,{warm:'#ffb890'})}};

/* ================= 2 Die offene Tür ================= */
PB.tuer={e:4.6,boden(){abend('#141a4c','#3f4384','#8a6a9a',1);schein(M-90,GR-250,90,'#e8ecff',.35);c.fillStyle='#fdf6e4';c.beginPath();c.arc(M-90,GR-250,12,0,7);c.fill();kette(0,104,14,1,'#4a4a86','#5d5890');kette(0,62,9,3.6,'#3a3c74','#4a4a80');zypresse(M-142,GR-20,1.25,'#1f2654','#4d548c');
 wiese('#3f4a72','#2c3260','#8a7690','#3a345e');
 const x0=M+22,x1=M+176,y0=GR-158;lehm(x0,x1,y0,GR+1,'#a5838a','#7a6686');strohdach(x0,x1,y0,116,.62);
 /* Holzstapel und Krug */for(const[i,j]of[[0,0],[1,0],[2,0],[.5,1],[1.5,1],[1,2]])kug(x1-34+i*13,GR-5-j*11,6.4,'#8a6450',.3);
 licht('#a9a4cc',[[M+72,GR-60,230,'#ffdf9c',1],[M+60,GR,120,'#ffe6b0',.5]]);
 /* Tür offen, innen hell */const tx=M+72;lage(P2(p=>p.rect(tx-31,GR-146,62,147)),'#8a5a44',.6);const tu=P2(p=>p.rect(tx-26,GR-141,52,142));c.save();c.clip(tu);c.fillStyle=lin(0,GR-141,0,GR,[0,'#f6b45e'],[1,'#ffe3a0']);c.fillRect(tx-30,GR-145,62,150);c.fillStyle='#d9974e';c.fillRect(tx-30,GR-18,62,20);schein(tx+4,GR-80,60,'#fff6cf',.9);c.restore();lage(P2(p=>{p.moveTo(tx+26,GR);p.lineTo(tx+26,GR-141);p.lineTo(tx+43,GR-147);p.lineTo(tx+43,GR+6);p.closePath()}),lin(tx+26,0,tx+43,0,[0,'#c9855a'],[1,'#7a4a40']),.5);
 c.fillStyle=lin(tx-20,0,tx-210,0,[0,'rgba(255,226,150,.7)'],[1,'rgba(255,214,130,0)']);c.beginPath();c.moveTo(tx-26,GR-2);c.lineTo(tx+26,GR-2);c.lineTo(tx-60,H+4);c.lineTo(tx-290,H+4);c.closePath();c.fill();schein(tx,GR-70,150,'#ffdf9a',.3)},
 lebt(t){const ba=BA(M+84,{dir:-1}),ph=PH(M+46,{dir:-1}),me=ME(M-26,{t:{um:'#7a5a4a'}}),ju=JU(M-84,{t:{um:'#6a4a58'}});
 const g=k(t,.5,0,1.9,1),hx0=M+12,hy0=GR-97;langt(ph,hx0+1,hy0,0,g,-1);langt(me,hx0-1,hy0+1,0,g,-1);me.zuA=ph.zuA=g>.9;ph.p.nod=.02;me.p.nod=mix(0,.1,k(t,1.6,0,2.4,1));ju.p.nod=mix(0,.12,k(t,2.4,0,3.4,1));ba.p.nod=mix(.02,.14,k(t,1.9,0,2.9,1));
 langt2(ba,M+74,GR-68,0,1);langt2(ba,M+72,GR-66,1,1);
 kleide(ba,FB.ba,1,.8,{warm:'#ffe0a0'});mensch(ba);da(ju,FB.ju,1,.7);da(me,FB.me,1,.86);da(ph,FB.ph,1,.95)}};

/* ================= Stube: eigener Raum aus Lehm, Balken und Stroh ================= */
function stube(hell=1,lx=M-132){const y1=GR-206;lehm(-20,W+20,-20,GR,'#c79a72','#b0845f',9);
 /* Strohdach von innen, Balken */const da2=P2(p=>{p.moveTo(-20,-20);p.lineTo(W+20,-20);p.lineTo(W+20,y1-6);p.lineTo(-20,y1-6);p.closePath()});lage(da2,lin(0,y1-120,0,y1,[0,'#6a4838'],[1,'#a87c4c']),.5);c.save();c.clip(da2);const r=rnd(31);c.lineWidth=1.3;for(let i=0;i<W*1.3;i++){const X=r()*W,Y=-10+r()*y1,l=12+r()*16;c.strokeStyle=r()<.5?'rgba(244,210,140,.34)':'rgba(50,24,36,.28)';c.beginPath();c.moveTo(X,Y);c.lineTo(X+(r()-.5)*7,Y+l);c.stroke()}c.restore();
 lage(P2(p=>p.rect(-20,y1-10,W+40,13)),lin(0,y1-10,0,y1+3,[0,'#a87048'],[1,'#5f3a34']),.9);for(let x=M-156;x<W+10;x+=78)lage(P2(p=>p.rect(x-5,-20,10,y1+12)),lin(x-5,0,x+5,0,[0,'#5f3a34'],[1,'#a06c48']),.6);
 /* Kräuter und Zwiebeln am Balken */const bund=(x,f,n,l)=>{li([[x,y1],[x,y1+9]],'#5a3a30',1.2);for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*1.1;c.save();c.translate(x,y1+9);c.rotate(a);c.fillStyle=i%2?f:mc(f,'#2a1c48',.25);c.beginPath();c.ellipse(0,l*.5,2.6,l*.5,0,0,7);c.fill();c.restore()}};bund(M-62,'#7f9a5c',7,26);bund(M-46,'#9a8a4e',6,22);for(const[i,q]of[[0,0],[1,8],[2,16]])kug(M+58+(i%2)*6,y1+12+q,5.4,'#c98a4c',.25);bund(M+84,'#8fa26a',7,24);
 /* Wandbrett */const bx=M+66;kst(bx,GR-128,82,5,'#8a5a40',1,.5);for(const q of[10,68])kst(bx+q,GR-123,4,8,'#6a4434',1,.2);topf(bx+15,GR-128,.95,'#b8663e',0);schale(bx+40,GR-128,'#c9925c',1);topf(bx+65,GR-128,.9,'#6f8f86',1);
 /* gestampfter Boden */lage(P2(p=>p.rect(-20,GR-14,W+40,140)),lin(0,GR-14,0,H,[0,'#b98a60'],[1,'#6a4640']),.7);const s=rnd(8);for(let i=0;i<W/8;i++){const x=s()*W,Y=GR-8+s()*(H-GR+4),w=3+s()*7;c.fillStyle=i%2?'rgba(255,230,180,.14)':'rgba(60,24,40,.12)';c.beginPath();c.ellipse(x,Y,w,w*.3,0,0,7);c.fill()}
 /* Herd aus Steinen */lage(P2(p=>{p.moveTo(lx-46,GR+1);p.lineTo(lx-44,GR-32);p.lineTo(lx+40,GR-32);p.lineTo(lx+42,GR+1);p.closePath()}),lin(lx-46,0,lx+42,0,[0,'#7a5e5a'],[1,'#a8867a']),.8);for(const[x,y,w,h]of[[-42,-14,24,13],[-16,-14,28,13],[14,-14,26,13],[-44,-29,30,13],[-12,-29,24,13],[14,-29,25,13]])kst(lx+x,GR+y,w,h,(x+y)%2?'#8f7068':'#a5847a',3,.3);
 licht('#6b5f92',[[lx,GR-52,330*hell,'#ffd294',1.05],[M+20,GR-150,240,'#ffe0a8',.55]])}
function herdfeuer(t,lx=M-132,gl=1){const y=GR-32;schein(lx,y-16,120,'#ffb45a',(.5+.04*Math.sin(t*9))*gl);for(const a of[-.16,.16])mitte(lx,y-2,a,()=>kst(-22,-4,44,6,'#5f3c34',3,.3));for(const[dx,h,b,f,p]of[[-9,20,6,'#e8703a',0],[8,24,7,'#e8703a',2],[0,34,8,'#f08a3c',1],[-4,20,5.6,'#ffb850',3],[5,18,5,'#ffb850',5],[1,14,3.6,'#fff0b0',4]]){const H2=h*gl,w=2*Math.sin(t*6+p);c.fillStyle=f;c.beginPath();c.moveTo(lx+dx-b,y-3);c.bezierCurveTo(lx+dx-b*1.3,y-H2*.5,lx+dx+w-3,y-H2*.6,lx+dx+w,y-H2*(1+.06*Math.sin(t*10+p)));c.bezierCurveTo(lx+dx+w+4,y-H2*.55,lx+dx+b*1.4,y-H2*.4,lx+dx+b,y-3);c.fill()}}
const kessel2=(x,y)=>{/* Topf auf Dreifuß über dem Feuer */li([[x-17,y-3],[x-21,GR-32]],'#3a2a3c',2.6);li([[x+17,y-3],[x+21,GR-32]],'#3a2a3c',2.6);lage(P2(p=>{p.moveTo(-0+x-19,y-24);p.lineTo(x+19,y-24);p.quadraticCurveTo(x+25,y-2,x+9,y);p.lineTo(x-9,y);p.quadraticCurveTo(x-25,y-2,x-19,y-24);p.closePath()}),lin(x-20,0,x+20,0,[0,'#4a3448'],[1,'#8a5f58']),.5);kst(x-21,y-27,42,4,'#6a4a50',2,.3)};

/* ================= 3 Der schiefe Tisch ================= */
/* TI: d Dicke unter dem kurzen Bein (0 = nichts), lauf = Zeit seit dem Schieben oder null */
const TI={alt:0,neu:0,t0:null,n:-1},SPALT=13,BREIT=118,DICK=[6,13,22];
const tischW=t=>{const s=TI.t0===null?9:t-TI.t0,vor=d=>Math.atan2(SPALT-d,BREIT),heb=-.085;return s<.5?mix(vor(TI.alt),heb,sm(cl(s/.5))):s<1.25?heb:mix(heb,vor(TI.neu),sm(cl((s-1.25)/.5)))};
const SORT=i=>i*42-62;
const scherbe=(x,y,d)=>{/* gebogene Tonscherbe, Unterkante y, Mitte x */const w=d>20?17:15;lage(P2(p=>{p.moveTo(x-w,y);p.lineTo(x-w+2,y-d*.9);p.lineTo(x-4,y-d);p.lineTo(x+w-3,y-d);p.lineTo(x+w,y-d*.35);p.lineTo(x+w-2,y);p.closePath()}),lin(0,y-d,0,y,[0,'#e09a62'],[1,'#9a5238']),.35);if(d>9){c.strokeStyle='rgba(255,232,190,.6)';c.lineWidth=1;c.beginPath();for(let i=-3;i<3;i++){c.moveTo(x+i*4,y-d*.4);c.lineTo(x+i*4+2,y-d*.62);c.lineTo(x+i*4+4,y-d*.4)}c.stroke()}};
PB.tisch={e:2.2,boden(){stube()},
 lebt(t){const L0=M-54,P0=L0+BREIT,ty=GR-76;herdfeuer(t);kessel2(M-132,GR-52);
 /* Baukis rührt im Topf */const ba=BA(M-91,{dir:-1}),rx=5*Math.sin(Math.min(t,99)*1.5);langt2(ba,M-117+rx*.5,GR-112,0,1);langt2(ba,M-95,GR-88,1,1);ba.zuA=1;const gx=M-117+rx*.5;li([[gx+2,GR-120],[gx-9+rx*.6,GR-78]],'#a87448',3.2);ba.p.nod=.14;da(ba,FB.ba,-1,.95);
 c.save();c.beginPath();c.rect(M-170,GR-79,70,40);c.clip();kessel2(M-132,GR-52);c.restore();
 const w=tischW(t),s=TI.t0===null?9:t-TI.t0;
 /* Philemon kniet am kurzen Bein */const ph=PH(M+127,{dir:-1,lean:.3,nod:.16,t:{sl:20}});kniet(ph);const bueck=TI.n<0?0:sm(cl(s/.5))*(1-sm(cl((s-1.5)/.6)));ph.p.lean=.3+.56*bueck;ph.p.nod=.16-.3*bueck;
 const ein=sm(cl((s-.55)/.6)),sx=TI.n<0?0:mix(P0+30,P0+1,ein),d=TI.n<0?0:DICK[TI.n],weg=sm(cl((s-1.85)/.5));
 /* hintere Hand hebt die Tischkante, die vordere schiebt die Scherbe */
 const kx=L0+Math.cos(w)*(BREIT+18)-Math.sin(w)*-70,ky=GR+Math.sin(w)*(BREIT+18)-Math.cos(w)*70;
 const greif=TI.t0===null?0:sm(cl(s/.3))*(1-sm(cl((s-1.8)/.4)));ruheK(ph,M+104,GR-46);if(greif>0)langt2(ph,kx+2,ky+2,1,greif);if(TI.n>=0)langt2(ph,sx+15,GR-Math.min(14,d*.8)-2,0,(1-weg)*sm(cl(s/.5)));ph.zuB=greif>.6;
 const tischbild=()=>{c.save();c.translate(L0,GR);c.rotate(w);const H1=76;boden2();for(const[x,h,f]of[[13,0,'#6a4434'],[0,0,'#8a5a40'],[BREIT,SPALT,'#8a5a40']])lage(P2(p=>{p.moveTo(x-5,-H1+6);p.lineTo(x+5,-H1+6);p.lineTo(x+3.4,-h);p.lineTo(x-3.4,-h);p.closePath()}),seite(f,x-5,10),.4);lage(P2(p=>p.roundRect(-20,-H1,BREIT+40,8,3)),lin(0,-H1,0,-H1+8,[0,'#f0bd80'],[1,'#8f5c40']),.7);
  topf(22,-H1,1.1,'#b8663e',0);brot(56,-H1,1);apfel(84,-H1,5.4);apfel(95,-H1,5,'#b9a03e');c.restore()};
 function boden2(){c.save();c.rotate(-w);c.fillStyle='rgba(40,18,44,.24)';c.beginPath();c.ellipse(BREIT/2+4,1,BREIT*.62,4.6,0,0,7);c.fill();c.restore()}
 if(TI.n>=0&&ein>=1)scherbe(sx,GR,d);tischbild();if(TI.n>=0&&ein<1)scherbe(sx,GR,d);da(ph,FB.ph,-1,.8,{w:30});
 /* die übrigen Scherben liegen vorn am Boden */for(let i=0;i<3;i++)if(i!==TI.n)scherbe(M+SORT(i),GR+21,DICK[i])}};
function ruheK(f,x,y){langt2(f,x,y,0,1);langt2(f,x+5,y-1,1,1)}

/* ================= 4 Das Mahl ================= */
const tafelrund=(y,x0,x1)=>{c.fillStyle='rgba(40,18,44,.24)';c.beginPath();c.ellipse((x0+x1)/2,GR+1,(x1-x0)*.5,4.6,0,0,7);c.fill();for(const x of[x0+14,x0+27,x1-16])lage(P2(p=>{p.moveTo(x-5,y+6);p.lineTo(x+5,y+6);p.lineTo(x+3.4,x>M?GR-SPALT:GR);p.lineTo(x-3.4,x>M?GR-SPALT:GR);p.closePath()}),seite('#8a5a40',x-5,10),.4);scherbe(x1-16,GR,SPALT);lage(P2(p=>p.roundRect(x0,y,x1-x0,8,3)),lin(0,y,0,y+8,[0,'#f6c98c'],[1,'#8f5c40']),.7)};
const speisen=y=>{brot(M-10,y,1.1);kaese(M+21,y,.9);eier(M+46,y,.9)};
PB.mahl={e:6.2,boden(){stube()},
 lebt(t){const y=GR-78,x0=M-82,x1=M+86;herdfeuer(t,M-132,.7);
 const ph=PH(M-2,{dir:-1}),ba=BA(M+50,{dir:-1});
 /* Philemon gießt ein und schaut dann in den Krug. Der Ausguss wird aus der Drehung berechnet, damit der Strahl an ihm beginnt */
 const gi=k(t,.4,0,1.3,1,3.2,1,4,0),kip=k(t,.9,0,1.5,1,3,1,3.7,0),sch=k(t,4.2,0,5.2,1),kx=mix(M-20,M-35,gi)-3*sch,ky=mix(GR-113,GR-112,gi)-9*sch,a=.95*kip+.12*sch,ax=kx-(21.5*Math.cos(a)+18*Math.sin(a)),ay=ky+21.5*Math.sin(a)-18*Math.cos(a);
 langt2(ph,kx,ky,0,1);ph.zuA=1;langt2(ph,M+6,y-4,1,1);ph.p.nod=mix(.1,.22,Math.max(gi,sch));ph.p.lean=.1+.05*gi;
 langt2(ba,M+30,GR-98,0,1);langt2(ba,M+24,GR-97,1,1);ba.p.nod=mix(.1,.02,sch);
 ba.ohA=ph.ohA=1;da(ba,FB.ba,-1,.68);da(ph,FB.ph,-1,.85);ba.ohA=ph.ohA=0;
 const h=42,ju=JU(M-108,{}),me=ME(M+114,{dir:-1}),tri=k(t,3.4,0,4.2,1);
 hocker(M-110,h,'#7a5040');sitzt(ju,h,{sl:78});langt2(ju,M-69,y-7,0,1);langt2(ju,M-80,GR-52,1,1);ju.zuA=1;ju.p.nod=mix(.06,-.04,sch);
 hocker(M+116,h,'#7a5040');sitzt(me,h,{sl:66});langt2(me,M+79,y-7,0,1);langt2(me,M+88,GR-52,1,1);me.zuA=1;me.p.nod=mix(.08,-.02,sch);
 da(me,FB.me,-1,.55,{w:22});da(ju,FB.ju,1,.8,{w:22});
 tafelrund(y,x0,x1);speisen(y);becher(M-60,y,1.05);becher(M+70,y,1,'#a8744c');
 /* Baukis stellt die Schale mit Äpfeln dazu */mitte(M+25,GR-98,0,()=>{for(const q of[-5,4])apfel(q,-6,4.4,q<0?'#c9503a':'#b9a03e');schale(0,0,'#c9925c',1.1)});nurArm(ba);
 if(kip>.9){c.strokeStyle='#8a2a44';c.lineWidth=1.8;c.lineCap='round';c.beginPath();c.moveTo(ax,ay);c.quadraticCurveTo(M-60,ay+1,M-60,y-9);c.stroke()}
 c.save();c.translate(kx,ky);c.scale(-1,1);c.rotate(a);if(sch>0)schein(18,-20,34,'#ffe08a',.75*sch);weinkrug();c.restore();nurArm(ph);nurArm(ju);nurArm(me)}};
function nurArm(f){NURARM=1;mensch(f);NURARM=0}

/* ================= 5 Die Gans ================= */
PB.gans={e:6,boden(){stube(.9)},
 lebt(t){const gl=k(t,2.6,0,4.6,1);herdfeuer(t,M-132,.55);schein(M-58,GR-110,210,'#fff0b8',.9*gl);schein(M-58,GR-120,100,'#fffbe8',.75*gl);
 const ju=JU(M-64,{}),me=ME(M-22,{}),ph=PH(M+74,{dir:-1}),ba=BA(M+110,{dir:-1});
 const[u]=weg(t,.2,2.5),gx=mix(M+138,M-103,u),hin=t>1.5,lf=cl((2.5-t)*3)*cl(t*5),um=t>2.7;
 const G=()=>gans(gx,hin?GR-3:GR+12,.86,um?1:-1,gx,lf,um?.2:0);
 if(hin)G();
 me.p.nod=mix(.02,.1,gl);ju.p.nod=mix(0,.08,gl);ph.p.lean=.1+.08*gl;ba.p.lean=.11+.08*gl;ph.p.nod=.06+.12*gl;ba.p.nod=.06+.12*gl;
 const fo=k(t,1,0,2.2,1);langt2(ph,M+88,GR-76,1,fo);langt2(ba,M+91,GR-75,0,fo);ph.zuB=ba.zuA=fo>.9;
 const s=.55+.45*gl;da(me,mc(FB.me,'#fff2c0',.3*gl),1,s,{warm:'#fff2c0'});da(ju,mc(FB.ju,'#fff2c0',.26*gl),1,s,{warm:'#fff2c0'});da(ba,FB.ba,-1,.45+.45*gl);da(ph,FB.ph,-1,.5+.5*gl);if(!hin)G()}};

/* ================= 6 Auf dem Berg ================= */
function tempel(x,y,k0){mitte(x,y,0,()=>{for(let i=0;i<3;i++)lage(P2(p=>p.rect(-58+i*5,-5-i*5,116-i*10,5.6)),lin(-58,0,58,0,[0,'#cfc4c8'],[1,'#fffaf0']),.3);c.fillStyle=lin(0,-64,0,-15,[0,'#b8a2b4'],[1,'#e8cfc0']);c.fillRect(-42,-64,84,49);for(let i=0;i<6;i++){const X=-43+i*17.2;lage(P2(p=>{p.moveTo(X-3.6,-15);p.lineTo(X-2.9,-61);p.lineTo(X+2.9,-61);p.lineTo(X+3.6,-15);p.closePath()}),lin(X-4,0,X+4,0,[0,'#d8ccd0'],[.6,'#fffdf4'],[1,'#fff6e0']),.25);kst(X-4.8,-64,9.6,3.4,'#fff6e6',1,.15)}lage(P2(p=>p.rect(-50,-71,100,7.4)),lin(0,-71,0,-64,[0,'#fffaf0'],[1,'#d9c9c4']),.3);vl([[-56,-70],[0,-97],[56,-70]],lin(-56,0,56,0,[0,'#d9982e'],[.55,'#ffd66a'],[1,'#fff0b0']),.5);vl([[-40,-72.6],[0,-91],[40,-72.6]],lin(0,-91,0,-72,[0,'#fff6e0'],[1,'#e0cdc0']),.1)},k0)}
PB.berg={e:4.4,h:330,boden(){c.fillStyle=lin(0,GR-340,0,GR-90,[0,'#6f9ccb'],[.5,'#d9b8c4'],[1,'#ffe2ae']);c.fillRect(-20,-20,W+40,H+40);const sx=M+118,sy=GR-196;schein(sx,sy,260,'#fff4cc',.95);c.fillStyle='#fffdf0';c.beginPath();c.arc(sx,sy,13,0,7);c.fill();wolke(M-70,GR-262,150,36,3,'#fff6ea','#d9b4bc','rgba(255,246,222,.7)');wolke(M+96,GR-286,110,26,8,'#fff6ea','#d9b4bc','rgba(255,246,222,.7)');
 kette(0,150,14,1.1,'#b9b4cc','#e2c8c4');kette(0,122,12,4,'#9fa4b8','#cdb8ac');
 /* See im Tal */const y=GR-112;lage(P2(p=>p.rect(-20,y,W+40,260)),lin(0,y,0,GR+6,[0,'#f6dcb4'],[.4,'#a9bccb'],[1,'#5f86a8']),.4);c.fillStyle='rgba(255,246,206,.55)';for(let i=0;i<9;i++){const q=i/8,w=10+26*q;c.beginPath();c.ellipse(sx+(i%2?5:-5)*q,y+4+q*50,w,1.4+q,0,0,7);c.fill()}c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.1;const r=rnd(3);for(let i=0;i<34;i++){const X=r()*W,Y=y+8+r()*84,w=6+r()*16;c.beginPath();c.moveTo(X-w,Y);c.quadraticCurveTo(X,Y-1.6,X+w,Y);c.stroke()}
 /* Insel mit dem Tempel, Spiegelbild */const ix=M+56,iy=GR-82;c.save();c.globalAlpha=.2;c.translate(0,2*iy+10);c.scale(1,-1);tempel(ix,iy-12,.95);c.restore();lage(P2(p=>{p.moveTo(ix-96,iy+9);p.bezierCurveTo(ix-70,iy-10,ix-50,iy-13,ix,iy-13);p.bezierCurveTo(ix+50,iy-13,ix+74,iy-8,ix+98,iy+9);p.quadraticCurveTo(ix,iy+15,ix-96,iy+9);p.closePath()}),lin(0,iy-14,0,iy+12,[0,'#b9c07a'],[1,'#7f8a5c']),.5);tempel(ix,iy-11,.95);zypresse(ix+72,iy-2,.5,'#5b7a54','#a9bf7a');zypresse(ix-70,iy,.42,'#5b7a54','#a9bf7a');
 /* Hang, auf dem sie stehen */lage(P2(p=>{p.moveTo(-20,GR-10);p.lineTo(M-30,GR-9);p.bezierCurveTo(M+20,GR-7,M+50,GR+6,M+92,GR+30);p.bezierCurveTo(M+130,GR+48,M+190,GR+60,W+20,GR+62);p.lineTo(W+20,H+120);p.lineTo(-20,H+120);p.closePath()}),lin(0,GR-12,0,H,[0,'#a8b06a'],[.5,'#7f8f56'],[1,'#4f5f4e']),.8);const s=rnd(12);for(let i=0;i<W/3.4;i++){const x=s()*(M+40),Y=GR-6+s()*(H-GR),h=5+s()*8;c.strokeStyle=s()<.5?'#c9cc86':'#6f8346';c.lineWidth=1.3;c.beginPath();c.moveTo(x,Y);c.quadraticCurveTo(x+1,Y-h*.6,x+(s()-.4)*6,Y-h);c.stroke();if(s()<.12){c.fillStyle=s()<.5?'#d8452f':'#fff3d8';c.beginPath();c.arc(x+2,Y-h,2.2,0,7);c.fill()}}},
 lebt(t){const q=.72,g=k(t,1,0,2.4,1);const ju=JU(M-136,{k:.87*q}),me=ME(M-106,{k:.84*q}),ba=BA(M-64,{k:.75*q}),ph=PH(M-30,{k:.79*q});
 const X=M-46,Y=GR-58;langt2(ph,X,Y,1,g);langt2(ba,X,Y+1,0,g);ph.zuB=ba.zuA=g>.9;ba.p.nod=mix(.2,.06,g);ph.p.nod=mix(.18,.02,g);
 const o={warm:'#fff0c8'};da(ju,mc(FB.ju,'#fff2c0',.2),1,1,o);da(me,mc(FB.me,'#fff2c0',.2),1,1,o);da(ph,FB.ph,1,1,o);da(ba,FB.ba,1,1,o)}};

/* ================= 7 und 8 Eiche und Linde ================= */
const KR={};function krone(sd,rx,ry,f){const q=KR[sd]||(KR[sd]=(()=>{const r=rnd(sd*31+5),L=[0,1,2].map(()=>new Path2D());for(let n=0;n<3;n++)for(let i=0;i<[330,300,170][n];i++){const a=r()*6.283,d=Math.sqrt(r())*(1-.1*n),X=Math.cos(a)*d*rx*(1+.12*Math.sin(a*5+sd))+n*4,Y=Math.sin(a)*d*ry*(1+.1*Math.sin(a*7+sd))-n*6,w=r()*3.1,b=n?5.2:6.2;L[n].moveTo(X+b*Math.cos(w),Y+b*Math.sin(w));L[n].ellipse(X,Y,b,b*.62,w,0,7)}return L})());for(let n=0;n<3;n++){c.fillStyle=f[n];c.fill(q[n])}}
/* Plätze der Bänder in den Kronen, von innen nach außen gemischt */
const BANDORT=(()=>{const r=rnd(77),L=[];for(let n=0;L.length<60&&n<4000;n++){const a=r()*6.283,d=Math.sqrt(r())*.9,X=Math.cos(a)*d*104,Y=-150+Math.sin(a)*d*50;if(L.every(q=>Math.hypot(q[0]-X,(q[1]-Y)*1.2)>16))L.push([X,Y,r()])}return L})();
const BANDF=['#d8452f','#f6c04a','#5f8fc4','#fff3d8','#c96a9a','#7fb8a0'];
let BAENDER=0,BNEU=-9;
function baeume(t){const s1=(x0,x1,b,f1,f2,d)=>lage(P2(p=>{p.moveTo(x0-b*1.5,GR+4);p.bezierCurveTo(x0-b*.7,GR-14,x0-b*.8,GR-50,x1-b*.62,GR-92);p.lineTo(x1-b*.5-26*d*.3-16,GR-136);p.lineTo(x1-b*.1-12,GR-138);p.lineTo(x1,GR-112);p.lineTo(x1+16,GR-140);p.lineTo(x1+28,GR-136);p.lineTo(x1+b*.62,GR-90);p.bezierCurveTo(x0+b*.8,GR-50,x0+b*.7,GR-14,x0+b*1.6,GR+4);p.closePath()}),lin(x0-b,0,x0+b,0,[0,f1],[1,f2]),.6);
 s1(M-19,M-26,13,'#5f4638','#a8805c',1);s1(M+17,M+24,11,'#6a5444','#c09a70',-1);}
PB.baum={e:5,h:344,boden(){c.fillStyle=lin(0,GR-340,0,GR-60,[0,'#7fb0d4'],[.6,'#d4dcd0'],[1,'#fff0c8']);c.fillRect(-20,-20,W+40,H+40);schein(M+150,GR-230,220,'#fff6d4',.9);wolke(M-130,GR-286,120,30,3,'#fffaf0','#d4dce0','rgba(255,250,230,.8)');kette(0,92,12,1.1,'#a9bcb4','#cfd4b4');kette(0,62,9,4,'#93aa86','#b9c08c');
 /* Säulen des alten Tempels */for(const[x,h]of[[-148,92],[-124,92],[-100,58],[112,92],[136,70]]){const X=M+x,y=GR-26;lage(P2(p=>{p.moveTo(X-6,y);p.lineTo(X-5,y-h);p.lineTo(X+5,y-h);p.lineTo(X+6,y);p.closePath()}),lin(X-6,0,X+6,0,[0,'#cfc4bc'],[.6,'#fffaf0'],[1,'#efe2cc']),.4);kst(X-8,y-h-4,16,5,'#f4ead8',1,.3);kst(X-8,y-3,16,4,'#e0d2c0',1,.3)}kst(M-158,GR-124,44,7,'#f4ead8',1,.4);
 wiese('#9fb56a','#7f9a56','#c9c486','#7f8a56',28);for(let i=0;i<5;i++)schein(M-60+i*34,GR+12,26,'#fff6c8',.28);c.fillStyle='rgba(50,70,50,.26)';c.beginPath();c.ellipse(M,GR+6,150,13,0,0,7);c.fill();
 baeume(0);c.save();c.translate(M-46,GR-166);krone(3,84,58,['#4f6f42','#6f9150','#a9c070']);c.restore();c.save();c.translate(M+48,GR-172);krone(8,80,54,['#6a8a48','#93b25c','#cfdc8a']);c.restore()},
 bank(){c.fillStyle='rgba(40,40,44,.24)';c.beginPath();c.ellipse(M+2,GR+13,58,4.6,0,0,7);c.fill();for(const x of[-40,34])kst(M+x,GR-16,11,28,'#b8aca4',2,.4);kst(M-50,GR-23,106,8,'#e6dccb',2,.6)},
 lebt(t){const an=PB.baum.kommt==null?0:t-PB.baum.kommt;PB.baum.bank();
 c.save();c.translate(0,12);const h=35,a=mann(M+26,{k:.66,dir:-1,t:{kind:1,lang:1,sl:34,kopf:'k12',schuhe:1,schuh:'#2a2238'}});sitzt(a,h,{ax:40,bx:35});ruheS(a,M+4,GR-46);
 const[u,w]=an>0?weg(an,0,2.6):[0,0],si=an>0?k(an,2.8,0,3.7,1):0,x=mix(M-230,M-36,u);a.p.nod=mix(.24,-.02,k(an,1.6,0,2.8,1));
 da(a,'#d9a24e',1,1,{warm:'#fff4cc',hose:'#54607a',ohne:1});
 if(an>0){const b=mann(x,{k:.68,t:{kind:1,lang:1,sl:34,kopf:'k17',schuhe:1,schuh:'#2a2238'}});geht(b,x,w);if(si>0){sitzt(b,h,{ax:40,bx:35,u:si});if(si>.5)ruheS(b,x+22,GR-46,(si-.5)*2)}da(b,'#5f8fa8',1,1,{warm:'#fff4cc',hose:'#4f4a68',ohne:si>.4})}
 c.restore();
 for(let i=0;i<Math.min(BAENDER,BANDORT.length);i++){const[X,Y,r]=BANDORT[i],jung=i===BAENDER-1?cl((T-BNEU)/.5):1,w2=2.4*Math.sin(T*1.3+r*9),L=19*jung;c.strokeStyle=BANDF[i%6];c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(M+X,GR+Y);c.bezierCurveTo(M+X-3,GR+Y+L*.4,M+X+4+w2*.5,GR+Y+L*.6,M+X+w2,GR+Y+L);c.stroke();c.beginPath();c.moveTo(M+X,GR+Y);c.bezierCurveTo(M+X+4,GR+Y+L*.3,M+X+6+w2*.4,GR+Y+L*.5,M+X+6+w2,GR+Y+L*.76);c.stroke();pkt(M+X,GR+Y,2.2,mc(BANDF[i%6],'#2a1c48',.2))}}};
function ruheS(f,x,y,u=1){langt2(f,x,y,0,u);langt2(f,x+f.dir*-4,y,1,u)}

/* ---------- Bühne: passt Breite, Höhe und Boden an die freie Bildfläche an ---------- */
const HG={};let KOPFH=0;   // Höhe der Kopfzeile, online darf sie nichts Wichtiges verdecken
function buehne(cv,id,t,cw,ch){const z=PB[id],d=cv.width/cw,s=Math.min(cw/(z.b||318),ch/((z.h||282)+KOPFH));W=cw/s;H=ch/s;GR=H-50;M=W/2;T=t;const K=[id,cv.width,cv.height].join();
 if(HG.K!==K){HG.K=K;const b=HG.b=HG.b||document.createElement('canvas');b.width=cv.width;b.height=cv.height;c=b.getContext('2d');c.setTransform(d*s,0,0,d*s,0,0);RAND='rgba(255,240,205,.17)';Z.zeit=0;licht0(M);z.boden()}
 c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.drawImage(HG.b,0,0);c.setTransform(d*s,0,0,d*s,0,0);c.save();z.lebt(t);c.restore();
 const p=c.createPattern(korn,'repeat');c.setTransform(1,0,0,1,0,0);c.fillStyle=p;c.fillRect(0,0,cv.width,cv.height);return{s,x:M,y:GR}}

/* ---------- Handgriffe für die Seite: neue Ansicht, Versuch, freie Wahl, Antippen im Bild ---------- */
function anfang(x){TI.alt=TI.neu=0;TI.t0=null;TI.n=-1;PB.baum.kommt=x.worte?0:null}
function probe(n,t){TI.alt=TI.t0===null?0:TI.neu;TI.neu=DICK[n];TI.n=n;TI.t0=t;return 1900}
function gewaehlt(t){PB.baum.kommt=t}
function treffer(x,y){return y<-12?undefined:[0,1,2].find(n=>n!==TI.n&&Math.abs(x-SORT(n))<22)}
KOPFH=40;
