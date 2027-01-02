/* Suchbilder Wirtschaft und Recht: eigene Bausteine und Brücke zu den Seiten. Gebaut aus schule-quellen wirtschaft/szene, hier nichts ändern. */
window.SZENE_WR=function(){
/* ================= Wirtschaft und Recht: eigene Mittel (Räume, Geld, Laden, Bank, Gericht) ================= */
/* Zimmer: Wand oben, Wand unten, Sockel, Boden */
const WR=(w1,w2,so,bo,o={})=>raum({w:[w1,w2],s:[o.h||34,so,o.t],b:bo,amb:o.amb||'#8284a2',q:o.q||[[o.x||240,o.y||78,o.r||440,o.w||'#fff2cc',o.a||1.24]],m:o.m,e:o.e,d:o.d,bahn:o.bahn});
const DIELE=['#b0845c','#64463c'],STEIN=['#b8b0ac','#6c6474','fliesen'],ROTW='#c2301f';
/* Ziegelwand als Hausfront bis zum Gehweg */
const ziegel=(f='#c98f74',x=-10,y=-10,w=W+20,h=GR+2)=>{kst(x,y,w,h,f,0,.7);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.strokeStyle='rgba(80,30,36,.15)';c.lineWidth=1;c.beginPath();for(let i=0,Y=y+4;Y<y+h;Y+=10,i++)for(let X=x-12+(i%2)*12;X<x+w;X+=24){c.moveTo(X,Y);c.lineTo(X+24,Y);c.moveTo(X,Y);c.lineTo(X,Y+10)}c.stroke();c.restore()};
/* Geld: Stapel (x Mitte, y Standfläche), Schein (Mitte 0,0), Münze von vorn mit Zahl */
const gstapel=(x,y,nz,w=14,f='#e0b850')=>{for(let i=0;i<nz;i++)kst(x-w/2+(i%3-1)*.5,y-3-i*3,w,3,f,1.4,.25)};
const gschein=(s='',w=34,f='#a9c89c')=>{kst(-w/2,-w*.26,w,w*.52,f,1.4,.35);c.strokeStyle='rgba(60,90,70,.5)';c.lineWidth=.9;c.strokeRect(-w/2+2,-w*.26+2,w-4,w*.52-4);if(s)wort(s,0,w*.14,w*.36,'#3f5f4a',{b:700});else pkt(0,0,w*.13,'#8ab08a')};
const taler=(x,y,r,f='#e8b93c',s='')=>{kug(x,y,r,f,.5);c.strokeStyle='rgba(120,70,20,.5)';c.lineWidth=Math.max(.8,r*.12);c.beginPath();c.arc(x,y,r*.74,0,7);c.stroke();if(s)wort(s,x,y+r*.38,r*1.1,'#7a4f18',{b:700})};
/* Kasse, steht auf y, Mitte x; f Gehäuse, s Anzeige */
const kassew=(x,y,k1=1,f='#5f7f86',s='')=>mitte(x,y,0,()=>{kst(-24,-30,48,30,f,3,.6);vl([[-20,-30],[20,-30],[14,-47],[-14,-47]],mc(f,LI.w,.25),.5);c.fillStyle='#dff0d8';c.fillRect(-12,-44,24,10);if(s)wort(s,0,-35.6,9,'#2f4a3c',{b:700});for(let i=0;i<8;i++){c.fillStyle='#f0e8d8';c.fillRect(-18+(i%4)*9.4,-24+(i>3?8:0),6.6,5)}c.fillStyle='rgba(30,16,40,.3)';c.fillRect(-20,-6,40,1.6)},k1);
/* Ladentheke mit Füllungen, Platte oben auf y */
const tresen=(x,w,y,nz=4,f='#a8744c',p='#e0cca4')=>{kassette(x+6,y+6,w-12,GR-y-4,nz,f);lage(P2(q=>q.roundRect(x,y,w,8,2)),oben(p,y,8),.6)};
/* Preisschild ohne Faden, Mitte x,y */
const pschild=(x,y,s,f='#33304c',g=12,bg='#fffaf0')=>{const b=wortbW(s,g)+10;kst(x-b/2,y-g*.72,b,g*1.44,bg,2,.35);wort(s,x,y+g*.35,g,f,{b:700})};
const wortbW=(s,g)=>{c.save();c.font=`700 ${g}px 'Libertinus Serif','Linux Libertine',Georgia,serif`;const b=c.measureText(s).width;c.restore();return b};
/* Hahn und Henne */
const huhn=(x,y,k1,dir=1,f='#b8713c',t=0,o={})=>mitte(x,y,0,()=>{const p=o.pick||0;if(!o.sitz)for(const X of[-2,4]){li([[X,-9],[X+1,0]],'#d89a3c',1.8);li([[X+1,0],[X+6,0]],'#d89a3c',1.6);li([[X+1,0],[X-2,0]],'#d89a3c',1.4)}
 lage(P2(q=>{q.moveTo(-17,-31);q.bezierCurveTo(-25,-33,-27,-22,-18,-16);q.quadraticCurveTo(-10,-6,3,-8);q.quadraticCurveTo(15,-10,15,-24);q.quadraticCurveTo(15,-33,18,-38);q.lineTo(10,-42);q.quadraticCurveTo(6,-28,-4,-25);q.quadraticCurveTo(-12,-24,-17,-31);q.closePath()}),oben(f,-42,36),.5);
 lage(P2(q=>{q.moveTo(-12,-20);q.quadraticCurveTo(-4,-25,7,-20);q.quadraticCurveTo(3,-10,-8,-12);q.quadraticCurveTo(-13,-14,-12,-20);q.closePath()}),mc(f,'#2a1c48',.22),.3);
 mitte(14,-39,p,()=>{kug(0,-1,5.6,f,.3);c.fillStyle='#c83a2c';for(const[a,b]of[[-3,-7],[0,-8.4],[3,-7]]){c.beginPath();c.arc(a,b,2.1,0,7);c.fill()}c.beginPath();c.ellipse(5,4,1.6,2.8,0,0,7);c.fill();vl([[4.4,-2],[10.4,.4],[4.4,2]],'#e8b04a',.1);pkt(1.6,-2,1.1,'#1d1630')})},k1,dir);
/* Richterin oder Richter in Robe, sitzt hinter dem hohen Tisch */
const robe=(x,kp,dir,k1=.82,h=30,f='#2f2c4c')=>pers(x,kp,f,{dir,k:k1,hoch:h,sl:80,kragen:'#fffaf0'});
const waagebild=(x,y,r,f)=>{/* Waage als Wandzeichen */c.strokeStyle=f;c.lineWidth=r*.1;c.lineCap='round';c.beginPath();c.moveTo(x,y-r*.8);c.lineTo(x,y+r*.8);c.moveTo(x-r*.4,y+r*.8);c.lineTo(x+r*.4,y+r*.8);c.moveTo(x-r*.8,y-r*.5);c.lineTo(x+r*.8,y-r*.5);c.stroke();for(const s of[-1,1]){c.lineWidth=r*.05;c.beginPath();c.moveTo(x+s*r*.8,y-r*.5);c.lineTo(x+s*r*.8-r*.3,y+r*.15);c.moveTo(x+s*r*.8,y-r*.5);c.lineTo(x+s*r*.8+r*.3,y+r*.15);c.stroke();c.fillStyle=f;c.beginPath();c.arc(x+s*r*.8,y+r*.13,r*.34,0,3.14);c.fill()}};
/* Anzug: Hemd und Krawatte andeuten kann die schwarze Figur nicht, deshalb Aktentasche als Zeichen */
const mappe=(k1=1,f='#8a5a40')=>mitte(0,0,0,()=>{c.strokeStyle=mc(f,'#2a1c48',.3);c.lineWidth=2.6;c.beginPath();c.arc(0,1,5,3.14,0);c.stroke();kst(-17,4,34,23,f,3,.5);kst(-17,12,34,2,mc(f,'#2a1c48',.3),0,.1);kst(-3,10,6,6,'#e0b850',1,.2)},k1);
/* Schaukasten/Schaufenster mit Rahmen */
const auslage=(x,y,w,h,f='#f0e4cc',g=['#dfe8ec','#a8bcc8'])=>{kst(x,y,w,h,f,1,.7);c.fillStyle=lin(x,y,x+w,y+h,[0,g[0]],[1,g[1]]);c.fillRect(x+6,y+6,w-12,h-12)};
const markise=(x,y,w,h,F)=>{const N=Math.round(w/20),d=w/N;for(let i=0;i<N;i++)vl([[x+i*d,y],[x+i*d+d,y],[x-6+(w+12)*(i+1)/N,y+h],[x-6+(w+12)*i/N,y+h]],i%2?'#fffaf0':F,.3);for(let i=0;i<N;i++){c.fillStyle=i%2?'#f0e8d8':mc(F,'#2a1c48',.12);c.beginPath();c.arc(x-6+(w+12)*(i+.5)/N,y+h,(w+12)/N/2,0,3.14);c.fill()}};
/* Kopfhörer als Ding, Mitte x,y */
const khoerer=(x,y,k1,F)=>mitte(x,y,0,()=>{c.lineCap='round';c.strokeStyle=mc(F,'#2a1c48',.12);c.lineWidth=5;c.beginPath();c.arc(0,0,20,3.3,6.12);c.stroke();c.strokeStyle=mc(F,LI.w,.3);c.lineWidth=2;c.beginPath();c.arc(0,0,20.6,3.5,5.9);c.stroke();for(const s of[-1,1])mitte(s*20,7,s*-.12,()=>{kst(-6,-11,12,22,F,5,.5);kst(s*-8-2.5,-9,5,18,'#3a3448',2.5,.3)})},k1);
/* Waren */
const dose=(x,y,k1,F,z=1)=>mitte(x,y,0,()=>{kst(-9,-32,18,32,F,2.4,.5);c.fillStyle='rgba(255,255,255,.3)';c.fillRect(-6,-29,3,26);kst(-7.6,-34.4,15.2,3.4,'#d8dce6',1.4,.3);if(z){c.fillStyle='#fffaf0';c.beginPath();c.moveTo(2,-26);c.lineTo(-5,-15);c.lineTo(0,-15);c.lineTo(-2,-6);c.lineTo(6,-18);c.lineTo(1,-18);c.closePath();c.fill()}},k1);
const lautsprecher=(x,y,k1,F='#4a4a66')=>mitte(x,y,0,()=>{kst(-17,-52,34,52,F,4,.7);for(const[Y,r]of[[-36,9],[-15,11]]){kug(0,Y,r,'#6a6a88',.4);kug(0,Y,r*.45,'#33304c',.2)}},k1);
const uhrarm=(x,y,k1)=>mitte(x,y,0,()=>{kst(-7,-44,14,16,'#8a5a48',2,.4);kst(-7,-16,14,16,'#8a5a48',2,.4);kug(0,-22,13,'#e0c070',.5);kug(0,-22,10,'#fffaf0',.1);li([[0,-22],[0,-29]],'#33304c',1.8);li([[0,-22],[5,-20]],'#33304c',1.8)},k1);
/* Wandbrett mit Waren; y = Oberkante Brett */
const regalbrett=(x,y,w,sd=0)=>{const F=['#c98a4c','#7f9a8c','#8a7fb0','#d8b04c','#a86a70','#6f8fb0'];for(let i=0,X=x+4;X<x+w-12;i++){const b=10+((i*7+sd*5)%7),h=16+((i*11+sd*3)%15);if((i+sd)%3===1){kst(X,y-h,b,h,F[(i+sd*2)%6],4,.4);kst(X+b*.28,y-h-4,b*.44,5,'#e8dcc8',1,.2)}else{kst(X,y-h,b,h,F[(i+sd*2)%6],1,.4);c.fillStyle='rgba(255,250,236,.75)';c.fillRect(X+2,y-h*.66,b-4,h*.3)}X+=b+3}brett(x,y,w,6)};
/* Fahrrad im Bau: 0 nur Rahmen auf einem Ständer, 1 mit Laufrädern, 2 mit Sattel und Lenker; y = Standfläche */
const radbau=(x,y,k1,F,st)=>mitte(x,y,0,()=>{if(st<1){for(const X of[-5,10])li([[X,-22],[X+(X<0?-6:6),0]],'#6a6878',3)}else for(const X of[-29,29]){c.strokeStyle='#3a3448';c.lineWidth=3.4;c.beginPath();c.arc(X,-20,18,0,7);c.stroke();c.strokeStyle='rgba(200,204,216,.8)';c.lineWidth=.8;c.beginPath();for(let i=0;i<8;i++){const a=i*.785;c.moveTo(X,-20);c.lineTo(X+17*Math.cos(a),-20+17*Math.sin(a))}c.stroke();pkt(X,-20,2.6,'#8a90a0')}const f=mc(F,LI.w,.15);li([[-29,-20],[-5,-21],[20,-50],[-13,-50],[-5,-21]],f,4);li([[-29,-20],[-13,-50]],f,3.2);li([[29,-20],[19,-55]],f,3.8);if(st>1){li([[19,-55],[18,-61],[28,-63]],'#3a3448',3.2);li([[-13,-50],[-15,-58]],'#8a90a0',3);li([[-22,-59.6],[-8,-59]],'#3a3448',5)}c.strokeStyle='#8a90a0';c.lineWidth=2.4;c.beginPath();c.arc(-5,-21,6,0,7);c.stroke()},k1);
const vlF=(P,f)=>{c.fillStyle=f;c.beginPath();P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()};
const saege=(x,y,k1)=>mitte(x,y,0,()=>{vl([[0,-4],[40,2],[40,12],[0,14]],'#b8bcc8',.4);c.strokeStyle='#8a90a0';c.lineWidth=1;c.beginPath();for(let i=0;i<13;i++)c.lineTo(i*3.2,14-i*.16+(i%2?2:0));c.stroke();lage(P2(p=>p.roundRect(-14,-6,17,22,6)),'#a8643c',.4);pkt(-6,5,3.6,'#6a4030')},k1);
/* Fußspur, flach auf dem Boden, Zehen nach rechts */
const fuss=(x,y,k1,F)=>mitte(x,y,0,()=>{c.scale(1,.62);c.fillStyle=F;c.beginPath();c.ellipse(-9,0,8,6.4,0,0,7);c.fill();c.beginPath();c.moveTo(-12,-5);c.quadraticCurveTo(2,-3,10,-9);c.bezierCurveTo(18,-10,19,7,11,8);c.quadraticCurveTo(0,7,-12,5);c.fill();[[19,-7,3.8],[21.4,-1.4,3],[20.6,3.6,2.6],[18.4,7.6,2.3]].forEach(([a,b,r])=>{c.beginPath();c.arc(a,b,r,0,7);c.fill()})},k1);
/* Schusterwerkzeug auf einem Brett (150,40) */
const saegeS=()=>{mitte(172,48,0,()=>{li([[0,4],[0,40]],'#d0a878',4.4);lage(P2(p=>{p.moveTo(-13,2);p.quadraticCurveTo(0,-7,13,3);p.lineTo(11,9);p.lineTo(-12,8);p.closePath()}),'#a0a6b6',.4)});mitte(200,48,0,()=>{kst(-4,0,8,17,'#c98a4c',4,.3);li([[0,17],[0,36]],'#c0c4d0',2)});mitte(226,48,0,()=>{for(const s of[-1,1]){c.strokeStyle='#a0a6b6';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(s*3,2);c.quadraticCurveTo(-s*6,14,s*6,38);c.stroke()}pkt(0,14,2.6,'#6a7084')});mitte(248,56,0,()=>{kst(-7,-4,14,4,'#a8744c',1,.2);kst(-5,0,10,18,'#e8dcc8',1,.3);kst(-7,18,14,4,'#a8744c',1,.2)})};

};
/* Brücke zu den Seiten: Die Folien nennen ihre Szene wie bisher (SN('urteil'), SS('urteil')). Für jede Szene, die es hier neu gibt,
   zeigt der alte Spieler das Suchbild: beim ersten Mal mit Suchfrage, danach und auf Folien mit Standbild das fertige Bild zum Abspielen,
   auf der Startseite die ruhige Schleife. */
window.WR_BILDER=(SCHNITT,WS,...TEILE)=>{SZENE(SZENE_ETHIK,SZENE_WR,...TEILE,function(){window.WR_SZ=SZ;window.WR_SUCHE=SUCHE}),NEU=window.WR_SZ,da={},alt=SCHNITT.spieler;let merk=0;
  for(const id in WS)if(NEU[id]&&NEU[id].alt&&NEU[id].s)WS[id]=Object.assign({},WS[id],{such:id,dauer:1,schluss:1,zeichne:t=>{merk=t;return''}});
  SCHNITT.spieler=(box,z,o)=>{const id=z.such;if(!id)return alt(box,z,o);z.zeichne(0);/* 1 = Folie mit Standbild */const ruht=merk===1,h=box.parentNode;box.remove();const start=h.classList.contains('hero'),r=WR_SUCHE(h,id,start?{still:1}:{da:!!(da[id]||ruht),onFund(){da[id]=1}});return{start(){},halt:r.halt,el:r.el}};
};
