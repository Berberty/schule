/* Androklus und der Löwe: acht Bilder im Scherenschnitt. Bühne und gemeinsame Dinge: siehe ../werkzeug.js */
/* ---------- Löwe ----------
   Gelenkfigur, Blick nach rechts (dir 1), Ursprung am Boden unter der Körpermitte, Schulterhöhe rund 86 im eigenen Maß.
   Haltung: h Hüfte, s Schulter, ko Kopfmitte, kw Neigung des Kopfes, v/V nahe und ferne Vorderpfote (Handgelenk über dem Ballen), r/R nahe und ferne Hinterpfote, f/F Ferse über der Hinterpfote, sw Schwanzspitze;
   vw Drehung der nahen Vorderpfote (negativ = Ballen nach vorn). zwei Haltungen mischen: lage2(A,B,u) */
const LSTEH={h:[-52,-63],s:[31,-62],ko:[62,-97],kw:.04,v:[36,-6],V:[24,-6],r:[-60,-5],R:[-44,-5],f:[-9,-19],F:[-9,-19],sw:[-98,-34],vw:0,Vw:0},
 LSITZ={h:[-36,-25],s:[20,-66],ko:[45,-106],kw:.02,v:[34,-6],V:[24,-6],r:[-10,-5],R:[-2,-5],f:[-25,-1],F:[-25,-1],sw:[-88,-5],vw:0,Vw:0},
 LLIEG={h:[-50,-23],s:[30,-27],ko:[60,-66],kw:.04,v:[78,-6],V:[70,-6],r:[-14,-5],R:[-8,-5],f:[-26,-1],F:[-26,-1],sw:[-98,-6],vw:0,Vw:0};
const lage2=(A,B,u)=>{const o={};for(const n in A)o[n]=Array.isArray(A[n])?[mix(A[n][0],B[n][0],u),mix(A[n][1],B[n][1],u)]:mix(A[n],B[n],u);return o};
const MAE=(()=>{const r=rnd(5),ring=(n,R,l)=>P2(p=>{for(let i=0;i<n;i++){const w=i/n*6.283+r()*.15,q=w+.24,L=R+l*(.7+.5*r())*(Math.sin(w)>.3?1.18:.86);p.moveTo(Math.cos(w-.2)*R*.8,Math.sin(w-.2)*R*.8);p.quadraticCurveTo(Math.cos(w)*L,Math.sin(w)*L,Math.cos(q)*L,Math.sin(q)*L+1);p.quadraticCurveTo(Math.cos(q)*R,Math.sin(q)*R,Math.cos(w+.25)*R*.8,Math.sin(w+.25)*R*.8)}p.moveTo(R*.95,0);p.arc(0,0,R*.95,0,7)});return[ring(30,25,17),ring(26,20,14),ring(22,14,12),ring(24,19,13)]})();
function loewe(x,y,k,dir,P,o={}){const hell=o.hell==null?1:o.hell,warm=o.warm||'#ffe6b0',du=f=>mc(f,'#241a44',.6*(1-hell)),a=du('#dfa253'),b=du('#9a5c38'),hl=mc(a,mc(warm,'#241a44',.45*(1-hell)),.45*hell),fe=mc(mc(a,b,.75),'#241a44',.22),m1=du('#5f2f2a'),m2=du('#8a4a30'),m3=du('#b56e3c'),at=Math.sin(T*1.3)*.5,
  L=o.lauf||0,ph=(o.weg||0)/k/92,gang=q=>{const u=((ph+q)%1+1)%1;return u<.62?[mix(15,-15,u/.62)*L,0]:(v=>[mix(-15,15,v*v*(3-2*v))*L,-Math.sin(Math.PI*v)*9*L])((u-.62)/.38)},wipp=L*1.1*Math.sin(ph*12.57);
 c.save();c.translate(x,y);if(!o.ohneB){c.fillStyle='rgba(30,14,40,.28)';c.beginPath();c.ellipse((P.h[0]+P.s[0])/2*dir*k,1,62*k,4.4*k,0,0,7);c.fill()}c.scale(dir*k,k);
 const h=[P.h[0],P.h[1]+wipp],s=[P.s[0],P.s[1]-wipp*.6],
 form=(p,f,d)=>lage(p,f,d),
 gl=(p,x1,y1,r1,x2,y2,r2)=>kapsel(p,x1,y1,r1,x2,y2,r2),
 tatze=(X,Y,w,f,nah,ballen)=>{c.save();c.translate(X,Y);c.rotate(w);if(ballen){c.fillStyle=du('#8a5a58');c.beginPath();c.ellipse(5,5,6.4,3.2,0,0,7);c.ellipse(15.5,4.4,3.4,2.4,-.1,0,7);c.fill()}const p=P2(p=>{p.moveTo(-5.4,-4);p.bezierCurveTo(1,-8,9,-7.4,15,-4.6);p.bezierCurveTo(20,-2.6,20.4,3,17.4,5.2);p.quadraticCurveTo(12,6.4,7,5.8);p.quadraticCurveTo(0,6.6,-4.6,5.6);p.quadraticCurveTo(-7.4,1,-5.4,-4);p.closePath()});if(nah)lage(p,f,.15);else{c.fillStyle=f;c.fill(p)}c.strokeStyle=ra(b,nah?.75:.4);c.lineWidth=1;c.lineCap='round';c.beginPath();for(const q of[10.4,14]){c.moveTo(q,-.6);c.quadraticCurveTo(q+1.6,2,q+.6,4.8)}c.stroke();c.restore()},
 vorn=(W,w,f,nah,nurU)=>{const A=[s[0]+(nah?2:8),s[1]+2],g=nah&&o.lahm?[0,0]:gang(nah?0:.5),X=W[0]+g[0],Y=W[1]+g[1],e=ik(A[0],A[1],X,Y,31,31,-1),p=new Path2D();if(!nurU)gl(p,A[0],A[1],nah?15:12,e[0],e[1],8.4);gl(p,e[0],e[1],8.4,e[2],e[3],5.6);c.fillStyle=f;c.fill(p);tatze(e[2],e[3],w+(g[1]?-g[1]*-.06:0),f,nah,o.ballen&&nah)},
 hinten=(W,F,f,nah)=>{const g=gang(nah?.25:.75),X=W[0]+g[0],Y=W[1]+g[1],fx=X+F[0]-g[1]*.5,fy=Y+F[1],A=[h[0]+(nah?0:7),h[1]+2],e=ik(A[0],A[1],fx,fy,30,29,1),p=new Path2D();gl(p,A[0],A[1],nah?19:16,e[0],e[1],nah?11:9.5);gl(p,e[0],e[1],nah?10.5:9,fx,fy,5.4);gl(p,fx,fy,5.2,X,Y,5);c.fillStyle=f;c.fill(p);tatze(X,Y,g[1]*.05,f,nah,0)};
 /* Schwanz */const sb=Math.sin(T*1.1)*4,S0=[h[0]-17,h[1]-8],S1=[P.sw[0]+sb*.5,P.sw[1]+sb*(P.sw[1]<-12?1:0)-(P.sw[1]<-12?0:Math.max(0,sb)*.8)];c.strokeStyle=mc(a,b,.5);c.lineCap='round';c.lineWidth=4.6;c.beginPath();c.moveTo(...S0);c.bezierCurveTo(S0[0]-22,S0[1]-2,S1[0]+26,S1[1]+4,...S1);c.stroke();mitte(S1[0]-5,S1[1],-.3,()=>{c.fillStyle=m1;c.beginPath();c.moveTo(8,-2);c.quadraticCurveTo(-2,-8,-12,1);c.quadraticCurveTo(-2,8,8,2);c.fill()});
 vorn(P.V,P.Vw,fe,0);hinten(P.R,P.F,fe,0);
 /* Rumpf entlang der Achse Hüfte–Schulter */const dx=s[0]-h[0],dy=s[1]-h[1],le=Math.hypot(dx,dy),ux=dx/le,uy=dy/le,q=le/82,Q=(p,n)=>[h[0]+ux*p*q+uy*n,h[1]+uy*p*q-ux*n];
 const R=rund([Q(-20,-1),Q(-16,12),Q(-3,20.5),Q(14,19),Q(34,17+at),Q(60,20),Q(82,25),Q(102,12),Q(100,-10),Q(82,-22),Q(54,-22-at),Q(28,-17-at),Q(4,-19),Q(-15,-15)]),yo=Math.min(h[1],s[1])-26,yu=Math.max(h[1],s[1])+22;
 lage(R,lin(0,yo,0,yu,[0,hl],[.45,a],[1,mc(a,b,.72)]),.45);
 c.save();c.clip(R);const r=rnd(23);c.lineWidth=.9;for(let i=0;i<70;i++){const p=-16+r()*112,n=-16+r()*34,A=Q(p,n),B=Q(p-5-r()*3,n-1.6);c.strokeStyle=r()<.5?ra(hl,.55):ra(b,.3);c.beginPath();c.moveTo(...A);c.lineTo(...B);c.stroke()}c.restore();
 /* nahe Beine: oben läuft die Farbe in den Rumpf aus */const gH=lin(0,h[1]-18,0,h[1]+30,[0,mc(a,hl,.35)],[.6,a],[1,mc(a,b,.25)]),gV=lin(0,s[1]-14,0,s[1]+34,[0,a],[1,mc(a,hl,.2)]);
 hinten(P.r,P.f,gH,1);c.strokeStyle=ra(b,.4);c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.arc(h[0]+1,h[1]+2,19,-.5,.75);c.stroke();
 vorn(P.v,P.vw,gV,1);
 /* Mähne: am Hals und um den Kopf */const ko=[P.ko[0],P.ko[1]+wipp*.5+at*.5],hx=mix(ko[0],s[0],.5)-3,hy=mix(ko[1],s[1],.5)+3;
 c.save();c.translate(hx,hy);c.scale(1.02,1.16);c.fillStyle=m1;c.fill(MAE[0]);c.translate(1,-2);c.fillStyle=m2;c.globalAlpha=.75;c.fill(MAE[3]);c.restore();
 c.save();c.translate(ko[0]-5,ko[1]+2);c.rotate(P.kw);c.save();c.translate(-8,1);c.scale(.94,1);c.fillStyle=m1;c.fill(MAE[0]);c.fillStyle=m2;c.fill(MAE[1]);c.translate(3,0);c.fillStyle=m3;c.fill(MAE[2]);c.restore();c.scale(1.1,1.1);
 /* Ohr, Gesicht */const an=o.angst||0;c.save();c.translate(-7,-15);c.rotate(-.5-.9*an);c.fillStyle=m2;c.beginPath();c.ellipse(0,-5,6.4,7.4,0,0,7);c.fill();c.fillStyle=a;c.beginPath();c.ellipse(.4,-4.6,4.4,5.4,0,0,7);c.fill();c.restore();
 lage(P2(p=>{p.moveTo(-6,-11);p.bezierCurveTo(-1,-18,10,-18,16,-9);p.lineTo(27,-3.4);p.quadraticCurveTo(32,0,29.6,5);p.quadraticCurveTo(29,10,23,11.4);p.quadraticCurveTo(13,17,4,14);p.bezierCurveTo(-7,9,-10,-2,-6,-11);p.closePath()}),lin(-6,-15,18,15,[0,hl],[1,mc(a,b,.12)]),.3);
 c.fillStyle=ra(mc(hl,du('#fff2d8'),.6),.75);c.beginPath();c.ellipse(22,6.4,6.6,4.2,-.2,0,7);c.fill();c.fillStyle=ra(b,.3);c.beginPath();c.moveTo(13,-9);c.quadraticCurveTo(21,-6,26,-3);c.quadraticCurveTo(19,-2.4,13,-9);c.fill();
 c.fillStyle=du('#4a2230');c.beginPath();c.moveTo(24.6,-4.4);c.quadraticCurveTo(32,-2.4,30.6,2.6);c.quadraticCurveTo(25.6,1.8,24.6,-4.4);c.fill();c.strokeStyle=du('#5a2c30');c.lineWidth=1.2;c.lineCap='round';c.beginPath();c.moveTo(28.4,3.4);c.quadraticCurveTo(25.4,8,17,6.4-1.5*an);c.stroke();
 c.fillStyle=du('#7a4434');for(const[X,Y]of[[21,4.2],[18.6,6.4],[22,7.4]]){c.beginPath();c.arc(X,Y,.55,0,7);c.fill()}
 if(o.zu){c.strokeStyle='#2f1626';c.lineWidth=1.5;c.beginPath();c.arc(12,-7.4,2.9,.25,2.6);c.stroke()}else{c.fillStyle='#2f1626';c.beginPath();c.ellipse(12.2,-6.4,2.5,2.1,.2,0,7);c.fill();pkt(13,-7.2,.75,'#fff6d8')}
 if(an>0){c.strokeStyle=ra('#4a2230',.7*an);c.lineWidth=1.3;c.beginPath();c.moveTo(8.4,-10.4);c.lineTo(15,-9.2);c.stroke()}
 c.restore();if(o.pfoteVorn)vorn(P.v,P.vw,gV,1,1);c.restore()}
/* Punkt der Bühne im Maß des Löwen */
const inL=(x,y,k,dir,X,Y)=>[(X-x)*dir/k,(Y-y)/k];

/* Androklus: am Anfang ohne, nach drei Jahren mit Bart */
const AN=(x,o={})=>mann(x,{k:.8,...o,t:{sl:44,haar:'kurz',str:1,gurt:'#5a3a30',...o.t}}),FA='#5f8c98';
const sterne=(x0,x1,y0,y1,n,a,sd)=>{const r=rnd(sd);for(let i=0;i<n;i++){const x=mix(x0,x1,r()),y=mix(y0,y1,r()),q=.5+r()*.9;c.fillStyle=`rgba(255,246,220,${a*(.4+.6*r())})`;c.beginPath();c.moveTo(x,y-q*2);c.lineTo(x+q*.6,y);c.lineTo(x,y+q*2);c.lineTo(x-q*.6,y);c.fill()}};
/* Felsbrocken mit Kanten: Ecken P, Farbe f, Licht von v (1 rechts) */
const kantig=(P,sd,auf=1)=>{const r=rnd(sd),Q=[],n=P.length;for(let i=0;i<n;i++){const A=P[i],B=P[(i+1)%n],l=Math.hypot(B[0]-A[0],B[1]-A[1]),m=Math.max(1,Math.round(l/19)),nx=-(B[1]-A[1])/(l||1),ny=(B[0]-A[0])/(l||1);for(let j=0;j<m;j++){const u=(j+(j?(r()-.5)*.5:0))/m,d=j?(r()-.5)*7*auf:0;Q.push([mix(A[0],B[0],u)+nx*d,mix(A[1],B[1],u)+ny*d])}}return Q},
 eckig=Q=>P2(p=>{Q.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath()});
const block=(P,f,v=1,s=.7)=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[a,b]of P){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}const sd=Math.round(Math.abs((x0-M)*3+(y0-GR)))+7,p=eckig(kantig(P,sd,Math.min(1,(x1-x0)/90))),r=rnd(sd+3);lage(p,lin(v>0?x0:x1,y1,v>0?x1:x0,y0,[0,mc(f,'#2a1c48',.34)],[.6,f],[1,mc(f,'#fff0cc',.4)]),s);
 c.save();c.clip(p);const g=Math.max(13,Math.min(34,(x1-x0)/5));for(let y=y0-g;y<y1+g;y+=g*.9)for(let x=x0-g;x<x1+g;x+=g*1.2){const X=x+r()*g*.7,Y=y+r()*g*.6,h=r();if(h<.3)continue;c.fillStyle=h<.66?'rgba(50,22,44,.11)':'rgba(255,238,200,.13)';c.beginPath();c.moveTo(X,Y);c.lineTo(X+g*(.6+r()*.6),Y+g*(r()*.4-.1));c.lineTo(X+g*(.5+r()*.5),Y+g*(.6+r()*.5));c.lineTo(X+g*(r()*.3-.1),Y+g*(.5+r()*.5));c.fill()}c.restore()};
const sandboden=(y,f1,f2,sd=4)=>{lage(P2(p=>{p.moveTo(-20,GR-y);for(let x=-20;x<=W+20;x+=8)p.lineTo(x,GR-y-2.4*Math.sin((x-M)*.022+1));p.lineTo(W+20,H+30);p.lineTo(-20,H+30);p.closePath()}),lin(0,GR-y,0,H,[0,f1],[1,f2]),.5);const r=rnd(sd);for(let i=0;i<W/9;i++){const x=r()*W,Y=GR-y+6+r()*(H-GR+y-6),w=8+r()*22;c.strokeStyle=i%2?'rgba(255,246,214,.4)':'rgba(140,80,60,.18)';c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.moveTo(x-w,Y);c.quadraticCurveTo(x,Y-3-r()*2,x+w,Y+1);c.stroke()}};

/* ================= 0 Winternacht bei Athen ================= */
PB.winter={e:3.4,h:290,boden(){putz('#b98f78','#a67c6c',4);
 /* Sockel in Rot, Streifen */c.fillStyle=lin(0,GR-76,0,GR,[0,'#8f4a42'],[1,'#6f3a3c']);c.fillRect(-20,GR-76,W+40,76);kst(-20,GR-80,W+40,5,'#e0bd90',0,.3);for(let x=M-170;x<W+20;x+=68){c.strokeStyle='rgba(240,200,150,.35)';c.lineWidth=1.4;c.strokeRect(x+7,GR-66,54,48)}
 lage(P2(p=>p.rect(-20,GR-12,W+40,140)),lin(0,GR-12,0,H,[0,'#a87a5c'],[1,'#56383c']),.6);c.strokeStyle='rgba(60,26,40,.28)';c.lineWidth=1.2;c.beginPath();for(const y of[GR-3,GR+10,GR+28]){c.moveTo(-20,y);c.lineTo(W+20,y)}for(let i=-9;i<10;i++){c.moveTo(M+i*36+10,GR-12);c.lineTo(M+i*58+18,H+10)}c.stroke();
 /* Regal mit Buchrollen */const rx=M-154,ry=GR-214;kst(rx,ry,72,66,'#6f4838',2,.8);for(let j=0;j<2;j++)for(let i=0;i<2;i++){const X=rx+5+i*32,Y=ry+5+j*29.5;c.fillStyle='#3a2434';c.fillRect(X,Y,29.5,27);const n=[[5,5],[14,5],[23.5,5],[9.5,-3.2],[18.6,-3.2],[14,-11.4]];n.slice(0,[6,5,3,6][i+2*j]).forEach(([a,b],q)=>{kug(X+a,Y+21.8+b-5+.2,4.5,['#e8cf9c','#d9b67e','#f0dcb0'][q%3],.12);pkt(X+a,Y+17+b,1.1,'#7a4c38')})}
 licht('#55568a',[[M-14,GR-84,230,'#ffd294',1.05],[M-10,GR-60,110,'#ffe6b0',.5]]);
 /* Fenster mit Schnee, Burgberg von Athen */const fx=M-22,fy=GR-112;lage(bogenT(fx,fy+2,49,68),'#7a5a58',.8);const B=bogenT(fx,fy,42,64);c.save();c.clip(B);c.fillStyle=lin(0,fy-110,0,fy,[0,'#10184a'],[.6,'#2f3f80'],[1,'#6a78ae']);c.fillRect(fx-50,fy-112,100,114);sterne(fx-42,fx+42,fy-106,fy-50,26,.9,8);schein(fx-20,fy-84,36,'#e6ecff',.5);pkt(fx-20,fy-84,7,'#fdf8e6');
 lage(P2(p=>{p.moveTo(fx-50,fy);p.lineTo(fx-50,fy-26);p.quadraticCurveTo(fx-18,fy-30,fx-10,fy-42);p.lineTo(fx+30,fy-43);p.quadraticCurveTo(fx+34,fy-24,fx+50,fy-20);p.lineTo(fx+50,fy);p.closePath()}),lin(0,fy-43,0,fy,[0,'#8f9cc8'],[1,'#5a689f']),.3);c.fillStyle='#e8eefb';c.fillRect(fx-10,fy-44,40,2.4);
 /* Tempel */const tx=fx-5,ty=fy-44;c.fillStyle='#c9d2ec';c.fillRect(tx,ty-3,30,3);for(let i=0;i<7;i++)c.fillRect(tx+1.4+i*4.2,ty-15,2.1,12);c.fillRect(tx,ty-18,30,3);c.beginPath();c.moveTo(tx-1,ty-18);c.lineTo(tx+15,ty-24);c.lineTo(tx+31,ty-18);c.fill();c.strokeStyle='#ffffff';c.lineWidth=1.5;c.beginPath();c.moveTo(tx-1,ty-18.6);c.lineTo(tx+15,ty-24.6);c.lineTo(tx+31,ty-18.6);c.stroke();
 lage(P2(p=>{p.moveTo(fx-50,fy+2);p.lineTo(fx-50,fy-12);p.quadraticCurveTo(fx-10,fy-20,fx+12,fy-11);p.quadraticCurveTo(fx+30,fy-6,fx+50,fy-12);p.lineTo(fx+50,fy+2);p.closePath()}),lin(0,fy-18,0,fy,[0,'#f2f6ff'],[1,'#a9b6de']),.3);for(const[a,h]of[[-31,26],[-24,20],[35,24]]){vl([[fx+a-4,fy-7],[fx+a,fy-7-h],[fx+a+4,fy-7]],'#33427a',.2);li([[fx+a-2.4,fy-7-h*.4],[fx+a,fy-7-h],[fx+a+1.4,fy-7-h*.6]],'#f2f6ff',1.5)}c.restore();
 kst(fx-50,fy-1,100,7,'#a07a6c',1,.5);lage(P2(p=>{p.moveTo(fx-41,fy-1);p.quadraticCurveTo(fx-30,fy-7,fx-12,fy-4);p.quadraticCurveTo(fx+14,fy-8,fx+41,fy-1);p.closePath()}),'#eef3ff',.2)},
 lebt(t){const fx=M-22,fy=GR-112;/* Schneeflocken, nur draußen */c.save();c.clip(bogenT(fx,fy,42,64));const r=rnd(77);for(let i=0;i<34;i++){const a=r()*84-42,v=5+r()*6,y=((r()*116+T*v)%116);pkt(fx+a+3*Math.sin(T*.7+i),fy-112+y,.7+r()*.8,'rgba(255,255,255,.85)')}c.restore();
 const y=GR-56,X=M-34,h=40;schein(X+36,y-22,150,'#ffce84',.3+.02*Math.sin(t*7));
 /* Gellius schreibt */const g=mann(M-92,{k:.79,lean:.1,t:{lang:1,sl:78,haar:'kurz',str:1,bart:6,um:'#7a5a4a',umL:40}});kst(M-113,GR-h,40,6,'#8a5a42',2,.4);for(const q of[-109,-82])kst(M+q,GR-h+6,5,h-6,'#6f4636',1,.3);sitzt(g,h,{ax:45,bx:40});g.p.nod=.16;const u=cl(t/3.2),z=Math.floor(u*3),q=(u*3)%1,sx=X-27+26*(u>=1?1:q),sy=y-1.5+(u>=1?2:z);
 langt2(g,X-30,y-3,1,1);langt2(g,sx-2,sy-9,0,1);g.zuA=1;da(g,'#d9cbb4',1,.94,{w:20});
 /* Tisch, Papyrus, Lampe */boden(X,50,.3);for(const a of[-40,40])kst(X+a-4,y+6,8,GR-y-6,'#7a4c38',1,.4);lage(P2(p=>p.roundRect(X-52,y,104,7,2.5)),lin(0,y,0,y+7,[0,'#ffd896'],[1,'#8f5c40']),.7);
 vl([[X-36,y+.5],[X-31,y-3.4],[X+13,y-3.4],[X+17,y+.5]],'#f6e6bf',.3);kug(X+16.5,y-3,3.7,'#e6cc94',.2);c.strokeStyle='rgba(90,50,50,.7)';c.lineWidth=.8;c.beginPath();for(let i=0;i<=z&&i<3;i++){const e=i<z||u>=1?1:q;c.moveTo(X-27,y-2.6+i);c.lineTo(X-27+26*e,y-2.6+i)}c.stroke();
 becher(X-44,y,.62,'#3a2c44');oellampe(X+34,y,.95,t);
 /* Rohr zum Schreiben, liegt in der Hand */li([[sx,sy],[sx-7,sy-19]],'#c99a5a',1.9);li([[sx,sy],[sx-1.1,sy-3]],'#2a1c34',1.9);nurArm(g);
 /* die Kinder auf der Bank, mit Decken */const a=mann(M+84,{k:.6,dir:-1,t:{lang:1,kind:1,sl:50,kopf:'k9'}}),b=mann(M+122,{k:.65,dir:-1,t:{lang:1,kind:1,sl:50,kopf:'k3'}});kst(M+70,GR-27,72,5,'#8a5a42',2,.4);for(const q2 of[74,132])kst(M+q2,GR-22,5,22,'#6f4636',1,.3);
 for(const[f,x]of[[b,M+122],[a,M+84]]){sitzt(f,27,{ax:38,bx:33});f.p.nod=-.07;langt2(f,x-21,GR-36,0,1);langt2(f,x-25,GR-36,1,1)}da(b,'#6f8f8a',-1,.72,{w:18});da(a,'#c9744e',-1,.88,{w:18})}};

/* ================= 1 In die Wüste ================= */
PB.wueste={e:5.2,h:300,boden(){c.fillStyle=lin(0,GR-320,0,GR-60,[0,'#e59a4c'],[.5,'#f8c878'],[1,'#fff0c4']);c.fillRect(-20,-20,W+40,H+40);const sx=M+34,sy=GR-214;for(const[r,a]of[[230,.55],[120,.6],[60,.7]])schein(sx,sy,r,'#fff6d0',a);pkt(sx,sy,21,'#fffdf0');
 kette(0,92,12,1.3,'#e8b878','#f2cf98');
 /* ganz hinten das reiche Haus */const hx=M-128,hy=GR-88;mitte(hx,hy,0,()=>{kst(-26,-22,52,24,'#f4e2c4',0,.3);vl([[-31,-21],[-18,-33],[18,-33],[31,-21]],'#b8684c',.3);for(let i=0;i<5;i++)kst(-22+i*10,-20,4,20,'#fff6e2',0,.15);li([[32,2],[34,-26]],'#8a6248',2.4);for(const a of[-2.7,-2.1,-1.5,-.9,-.3])mitte(34,-26,a,()=>{c.fillStyle='#8a9a5c';c.beginPath();c.ellipse(8,0,9,2.4,.2,0,7);c.fill()})},.8);
 kette(0,66,12,3.4,'#e2a862','#efc184');kette(0,38,9,5.6,'#d99a58','#ecb878');
 /* Felsen rechts, dort ist Schatten */block([[M+84,GR-4],[M+88,GR-44],[M+104,GR-62],[M+108,GR-112],[M+126,GR-120],[M+132,GR-156],[M+158,GR-164],[M+170,GR-148],[W+40,GR-176],[W+50,GR-4]],'#b0785a',-1,.9);block([[M+96,GR+3],[M+98,GR-18],[M+108,GR-27],[M+118,GR-20],[M+121,GR+3]],'#a86e56',-1,.5);
 lage(eckig(kantig([[M+124,GR+2],[M+126,GR-40],[M+138,GR-66],[M+154,GR-70],[M+164,GR-44],[M+167,GR+2]],5,.7)),lin(0,GR-70,0,GR,[0,'#33203a'],[1,'#5a3644']),.4);
 sandboden(12,'#f6d496','#c98a58',9)},
 lebt(t){const[u,w]=weg(t,.2,4.1),x0=M-150,x1=M+22,x=mix(x0,x1,u);/* Fußspuren bleiben im Sand */for(let i=0;i<9;i++){const X=x0-14+i*23;if(X<x-9){c.fillStyle='rgba(130,70,50,.34)';c.beginPath();c.ellipse(X,GR+(i%2?6:1),6.4,1.9,0,0,7);c.fill()}}
 const a=AN(x);geht(a,x-x0,w);a.p.nod=.04;a.p.nod=mix(.05,-.07,k(t,3.9,0,5,1));da(a,FA,1,.98,{warm:'#fff0c0'});
 schein(M+34,GR-214,90,'#fffbe0',.16+.05*Math.sin(t*1.3))}};

/* ================= 2 In der Höhle ================= */
const hoehlenwand=(k,f1,f2)=>{c.fillStyle=lin(0,GR-320,0,GR,[0,f1],[1,f2]);c.fillRect(-20,-20,W+40,H+40);const r=rnd(61);for(let i=0;i<W/4.4;i++){const x=r()*W,y=r()*GR,w=(18+r()*44)*k;c.strokeStyle=i%3?'rgba(30,14,40,.2)':'rgba(255,214,170,.12)';c.lineWidth=(1+r()*2)*k;c.lineCap='round';c.beginPath();c.moveTo(x-w,y+w*.2);c.quadraticCurveTo(x-w*.2,y-w*.18,x+w*.2,y);c.lineTo(x+w,y-w*.3);c.stroke()}};
PB.hoehle={e:5.4,h:290,boden(){hoehlenwand(1,'#3f2c48','#7a5458');
 /* Öffnung nach draußen */const O=eckig(kantig([[M+50,GR+6],[M+44,GR-52],[M+60,GR-84],[M+66,GR-136],[M+96,GR-164],[M+112,GR-186],[M+150,GR-192],[W+40,GR-206],[W+40,GR+6]],12));lage(O,'#f8cf8a',1.1);c.save();c.clip(O);c.fillStyle=lin(0,GR-190,0,GR-20,[0,'#f2ac5c'],[1,'#fff0c6']);c.fillRect(M,GR-220,W,260);schein(M+150,GR-130,150,'#fffbe0',.8);kette(0,58,9,2.6,'#e6b070','#f2cf98');kette(0,34,7,4.4,'#dca062','#ecbc80');c.restore();c.strokeStyle='rgba(255,226,170,.5)';c.lineWidth=2;c.stroke(O);
 /* Decke mit Zapfen */const Dk=[[-20,-60],[-20,GR-232]];for(let x=M-176,i=0;x<W+10;i++){const b=9+((i*7)%5)*2.4,h=[18,46,26,60,20,38,14,30,44][i%9]*(x>M+50?.55:1),y=GR-236+5*Math.sin(i*2.1);Dk.push([x,y],[x+b*.7,y+h*.4],[x+b,y+h],[x+b*1.3,y+h*.45],[x+b*2,y-2]);x+=b*2+7+((i*5)%4)*4}Dk.push([W+20,GR-236],[W+20,-60]);lage(eckig(Dk.filter(q=>q[0]>=-20)),lin(0,GR-300,0,GR-180,[0,'#271a34'],[1,'#5f424c']),.9);
 /* Boden, Sitzstein */lage(P2(p=>{p.moveTo(-20,GR-16);for(let x=-20;x<=W+20;x+=10)p.lineTo(x,GR-16-2*Math.sin(x*.05));p.lineTo(W+20,H+30);p.lineTo(-20,H+30);p.closePath()}),lin(-20,0,W+20,0,[0,'#6a4a50'],[.55,'#b08260'],[1,'#f2cb8c']),.7);const r=rnd(14);for(let i=0;i<W/10;i++){const x=r()*W,Y=GR-8+r()*(H-GR),w=5+r()*12;c.strokeStyle=i%2?'rgba(255,232,180,.2)':'rgba(50,22,40,.2)';c.lineWidth=1.3;c.beginPath();c.moveTo(x-w,Y);c.quadraticCurveTo(x,Y-2.4,x+w,Y+1);c.stroke()}
 c.fillStyle=lin(M+120,0,M-120,0,[0,'rgba(255,236,180,.5)'],[1,'rgba(255,226,170,0)']);c.beginPath();c.moveTo(W+20,GR-8);c.lineTo(M+58,GR-8);c.lineTo(M-150,H+4);c.lineTo(W+20,H+4);c.fill();
 block([[M-146,GR+3],[M-148,GR-22],[M-132,GR-37],[M-100,GR-38],[M-76,GR-33],[M-70,GR-12],[M-72,GR+3]],'#8a6460',1,.6)},
 lebt(t){const[u,w]=weg(t,.3,3.7),x=mix(M+214,M+50,u),gi=k(t,3.8,0,4.9,1),K=.9;const a=AN(M-96);sitzt(a,36,{ax:44,bx:36});a.p.lean=mix(-.04,.1,gi);a.p.nod=mix(.02,.14,gi);const hx=M-42,hy=GR-52;langt2(a,M-62,GR-50,1,1);langt2(a,M-60,GR-50,0,1-gi);langt2(a,hx,hy,0,gi);da(a,FA,1,.86,{ohne:1,warm:'#ffe2b0'});
 const Z1=inL(x,GR,K,-1,hx+11,hy-4),v=[mix(68,Z1[0],gi),mix(-35,Z1[1],gi)];loewe(x,GR,K,-1,{...LSTEH,v,vw:mix(1.05,.12,gi),ko:[mix(60,46,gi),mix(-92,-106,gi)],kw:mix(.16,.14,gi)},{weg:M+214-x,lauf:w,lahm:1,angst:.5,hell:.94,warm:'#ffe8b8'});nurArm(a)}};

/* ================= 3 Der Dorn ================= */
/* DO: n gewählte Richtung (0 gerade, 1 zur Seite, 2 hin und her), t0 Beginn */
const DO={n:-1,t0:null};
PB.dorn={e:2,h:306,boden(){hoehlenwand(1.7,'#4a3450','#8a6260');schein(W+10,GR-170,300,'#ffe0a0',.75);schein(M+40,GR-120,210,'#ffd8a0',.25);lage(P2(p=>{p.moveTo(-20,GR-10);for(let x=-20;x<=W+20;x+=10)p.lineTo(x,GR-10-3*Math.sin(x*.03));p.lineTo(W+20,H+30);p.lineTo(-20,H+30);p.closePath()}),lin(-20,0,W+20,0,[0,'#7a565a'],[.6,'#bb8c68'],[1,'#f0c98c']),1)},
 lebt(t){const s=DO.t0===null?-1:t-DO.t0,n=DO.n,K=1.72,ra=n===0;
 /* Zeiten: greifen bis .6, ziehen bis 1.5, danach loslassen */const gr=s<0?0:sm(cl(s/.55)),zi=ra?sm(cl((s-.7)/.7)):0,weg1=ra?sm(cl((s-1.5)/.8)):0,zur=!ra&&s>=0?sm(cl((s-1.9)/.45)):0,ruh=ra?sm(cl((s-1.7)/1.5)):0,
  seit=n===1&&s>=0?sm(cl((s-.6)/.5))*(1-zur):0,hin=n===2&&s>=0?Math.sin((s-.6)*9)*cl((s-.6)/.2)*cl((1.9-s)/.2):0,weh=Math.max(seit,n===2&&s>.6?(1-zur):0);
 const LX=M+120,P=lage2({...LSITZ,ko:[36,-109]},{...LLIEG,h:[-36,-23],s:[24,-36],ko:[52,-62],kw:.3,r:[-10,-5],R:[-2,-5]},ruh*.72);
 const px=mix(M-22,M-27,ruh),py=mix(GR-114,GR-86,ruh)-2.5*weh;const vw=mix(-1.42,.1,ruh),V=inL(LX,GR,K,-1,px,py);P.v=V;P.vw=vw;
 /* Ballen in der Mitte der Sohle, dort steckt der Dorn */const Bl=[V[0]+5.5*Math.cos(vw)-6.4*Math.sin(vw),V[1]+5.5*Math.sin(vw)+6.4*Math.cos(vw)],bx=LX-Bl[0]*K,by=GR+Bl[1]*K;
 const a=AN(M-114,{k:1.42,lean:.16});kniet(a);a.p.lean=mix(.17,.1,ruh)-.15*zi*(1-weg1);a.p.nod=mix(.2,.24,ruh);
 /* Ende des Dorns: Hand fasst ihn außen */const LD=40,gx0=bx-LD*.72,gy0=by-1,gx=gx0-34*zi-4*seit+9*hin,gy=gy0-20*seit-3*Math.abs(hin)-6*zi;
 const ruheA=[M-92,GR-62];langt2(a,px+mix(4,7,ruh),py+13,1,1);langt2(a,...ruheA,0,1);if(s>=0)langt2(a,gx,gy,0,gr*(1-zur)*(1-weg1));a.zuA=gr>.6&&zur<.5?1:0;
 da(a,FA,1,.9,{ohne:1,warm:'#ffe2b0'});
 loewe(LX,GR,K,-1,P,{ballen:1,angst:mix(.35+.65*weh,0,ruh),zu:ruh>.45,warm:'#ffe8b8'});
 const dorn=(x0,y0,mx,my,x1,y1)=>{for(const[b,f]of[[5.4,'#3a2030'],[3.7,'#d9a468']]){c.fillStyle=f;c.beginPath();const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,nx=-dy/l*b,ny=dx/l*b;c.moveTo(x0,y0);c.quadraticCurveTo(mx+nx*.7,my+ny*.7,x1+nx,y1+ny);c.lineTo(x1-nx,y1-ny);c.quadraticCurveTo(mx-nx*.7,my-ny*.7,x0,y0);c.fill()}};
 {/* Spitze links im Ballen: x0 Spitze, x1 dickes Ende */const fest=!ra||zi<=0;if(fest){const ex=bx-LD-4*seit+9*hin,ey=by-1-24*seit-4*hin;dorn(bx+2,by,mix(bx,ex,.5),by-2*seit,ex,ey)}else{const hx=mix(gx,ruheA[0],weg1),hy=mix(gy,ruheA[1],weg1);c.save();c.translate(hx,hy);c.rotate(1.25*weg1);dorn(LD*.72+2,1,10,0,-LD*.28,0);c.restore()}}
 nurArm(a)}};

/* ================= 4 Drei Jahre ================= */
const fleisch=(x,y,k2,dir=1)=>mitte(x,y,0,()=>{li([[-15,-4],[-8,-4]],'#f4e6cc',3);pkt(-16,-5.4,2.2,'#f4e6cc');pkt(-16,-2.6,2.2,'#f4e6cc');lage(rund([[-10,-3],[-5,-8.4],[5,-9],[13,-5.4],[13,-1],[4,0],[-6,0]]),lin(0,-9,0,0,[0,'#c96a4a'],[1,'#7a3430']),.3);c.strokeStyle='rgba(255,214,170,.6)';c.lineWidth=1.1;c.beginPath();c.moveTo(-4,-5.6);c.quadraticCurveTo(3,-7.4,9,-4.6);c.stroke()},k2*1,dir);
PB.freunde={e:3.6,h:300,boden(){c.fillStyle=lin(0,GR-320,0,GR-50,[0,'#5fa6c8'],[.6,'#bfe0d8'],[1,'#fdeec4']);c.fillRect(-20,-20,W+40,H+40);schein(M-70,GR-244,210,'#fff6cc',.7);pkt(M-70,GR-244,15,'#fffdf0');kette(0,84,12,2.2,'#dcae78','#f0d09c');kette(0,54,10,.8,'#d09a62','#e8be86');
 block([[M+14,GR-4],[M+22,GR-70],[M+40,GR-84],[M+46,GR-150],[M+66,GR-160],[M+78,GR-206],[M+118,GR-214],[M+134,GR-198],[W+50,GR-240],[W+60,GR]],'#b47c5c',-1,1);lage(eckig(kantig([[M+64,GR],[M+66,GR-66],[M+84,GR-116],[M+116,GR-134],[M+148,GR-116],[M+160,GR-60],[M+162,GR]],8,.8)),lin(0,GR-134,0,GR,[0,'#2f1d36'],[1,'#5f3c46']),.5);block([[M+148,GR+2],[M+152,GR-40],[M+172,GR-58],[W+40,GR-54],[W+40,GR+6]],'#a56c52',-1,.7);
 for(const[x,q]of[[-146,.8],[36,.6]]){const r=rnd(x+200);for(let i=0;i<16;i++){const a=-1.57+(r()-.5)*2,l=(14+r()*16)*q;li([[M+x,GR-10],[M+x+Math.cos(a)*l,GR-10+Math.sin(a)*l]],i%2?'#7f8f58':'#a3ad6c',2)}}
 sandboden(14,'#f4d69c','#c68a5a',5);block([[M-130,GR+4],[M-132,GR-20],[M-118,GR-35],[M-88,GR-36],[M-66,GR-31],[M-60,GR-10],[M-62,GR+4]],'#a8745a',-1,.6)},
 lebt(t){const a=AN(M-80,{t:{bart:7,welle:1,haar:0,str:0}}),K=.95,LX=M+56;sitzt(a,35,{ax:44,bx:36});const u=k(t,.4,0,1.5,1),st=u*Math.sin(Math.max(0,Math.min(t,9)-1.5)*2.2)*(t<9?1:0);a.p.nod=mix(.04,.12,u);langt2(a,M-48,GR-48,1,1);langt2(a,M-50,GR-49,0,1);langt2(a,M-22+2.5*st,GR-79+4*st,0,u);
 da(a,FA,-1,.95,{ohne:1,warm:'#fff0c0'});loewe(LX,GR-2,K,-1,{...LLIEG,ko:[61,-65],kw:mix(.02,.12,u)},{zu:t>1.9,warm:'#fff0c4'});nurArm(a);
 /* flacher heißer Stein in der Sonne, Fleisch darauf */const sx=M+62,sy=GR+22;c.fillStyle='rgba(60,24,40,.26)';c.beginPath();c.ellipse(sx,sy+15,58,5,0,0,7);c.fill();block([[sx-54,sy+14],[sx-56,sy+4],[sx-42,sy-3],[sx,sy-5],[sx+44,sy-3],[sx+56,sy+5],[sx+52,sy+15]],'#c08c6c',-1,.5);fleisch(sx-22,sy+1,1);fleisch(sx+22,sy+1,.92,-1);
 /* heiße Luft flimmert */c.lineCap='round';for(let i=0;i<5;i++){const X=sx-36+i*18,h=7*((T*.5+i*.37)%1);c.strokeStyle=`rgba(255,250,226,${.5*Math.sin(3.14*((T*.5+i*.37)%1))})`;c.lineWidth=1.4;c.beginPath();for(let j=0;j<7;j++){const Y=sy-12-h-j*2.6,xx=X+2*Math.sin(j*1.1+T*3+i);j?c.lineTo(xx,Y):c.moveTo(xx,Y)}c.stroke()}}};

/* ================= 5 Über das Meer ================= */
function roemerschiff(t,leute){/* Ursprung Wasserlinie in der Mitte, Bug rechts */
 li([[10,-10],[10,-150]],'#7a5240',4.4);li([[10,-150],[86,-26]],'rgba(60,36,50,.7)',1.1);li([[10,-150],[-84,-40]],'rgba(60,36,50,.7)',1.1);kst(-44,-146,110,4.4,'#8a6048',2,.3);const b=5+2*Math.sin(t*1.2);
 const S=P2(p=>{p.moveTo(-40,-142);p.lineTo(62,-142);p.quadraticCurveTo(72+b*2,-104,62,-66);p.quadraticCurveTo(14+b*2,-56,-38,-66);p.quadraticCurveTo(-26+b*2,-104,-40,-142);p.closePath()});lage(S,lin(-40,0,74,0,[0,'#fff0cc'],[1,'#d9a878']),.7);c.save();c.clip(S);c.strokeStyle='rgba(176,80,60,.6)';c.lineWidth=7;c.beginPath();for(const X of[-14,12,38]){c.moveTo(X,-142);c.quadraticCurveTo(X+13+b*1.6,-104,X,-58)}c.stroke();c.restore();li([[-38,-66],[-54,-32]],'rgba(60,36,50,.7)',1);li([[62,-66],[70,-30]],'rgba(60,36,50,.7)',1);
 leute();
 const R=P2(p=>{p.moveTo(-92,-52);p.bezierCurveTo(-86,-36,-80,-30,-62,-27);p.lineTo(66,-26);p.quadraticCurveTo(86,-28,98,-40);p.bezierCurveTo(96,-14,82,8,62,12);p.lineTo(-58,12);p.bezierCurveTo(-82,8,-94,-20,-92,-52);p.closePath()});lage(R,lin(0,-50,0,12,[0,'#c07c50'],[.6,'#8a4e3c'],[1,'#4f2c3a']),.8);c.save();c.clip(R);c.strokeStyle='rgba(50,20,40,.34)';c.lineWidth=1.2;c.beginPath();for(const y of[-17,-8,1]){c.moveTo(-94,y-6);c.quadraticCurveTo(-50,y,0,y);c.quadraticCurveTo(60,y,98,y-9)}c.stroke();c.restore();li([[-88,-36],[-62,-27],[66,-26],[92,-33]],'#f0c98c',2.6);
 /* Heck mit Schwanenhals, Auge am Bug */c.strokeStyle='#c07c50';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-90,-48);c.bezierCurveTo(-96,-66,-88,-78,-80,-74);c.stroke();c.fillStyle='#e0a868';c.beginPath();c.moveTo(-82,-77);c.lineTo(-71,-71);c.lineTo(-82,-70);c.fill();c.fillStyle='#fff6dc';c.beginPath();c.ellipse(78,-20,5,3.4,-.2,0,7);c.fill();pkt(79,-20,1.8,'#2a1c34');
 /* Steuerruder */li([[-70,-42],[-88,10]],'#7a5240',3.4);lage(P2(p=>{p.moveTo(-82,-4);p.lineTo(-90,16);p.lineTo(-98,13);p.lineTo(-88,-6);p.closePath()}),'#8a6048',.2)}
PB.schiff={e:4.4,h:310,boden(){c.fillStyle=lin(0,GR-330,0,GR-46,[0,'#5a74a8'],[.5,'#d9a09a'],[1,'#ffdc9c']);c.fillRect(-20,-20,W+40,H+40);schein(M+96,GR-84,210,'#ffe8b0',.7);pkt(M+96,GR-84,17,'#fff8dc');wolke(M-60,GR-262,130,26,4,'#e8b6ae','#a8809c','rgba(255,236,206,.5)');wolke(M+110,GR-232,100,20,9,'#f0c4aa','#b88aa0','rgba(255,236,206,.5)');
 c.fillStyle=lin(0,GR-56,0,H,[0,'#e8b48c'],[.16,'#7f93a8'],[1,'#2f4a72']);c.fillRect(-20,GR-56,W+40,H);c.fillStyle='rgba(255,236,180,.5)';for(let i=0;i<14;i++){const y=GR-54+i*5,w=30-i*1.2;c.beginPath();c.ellipse(M+96+4*Math.sin(i*2.1),y,w,1.3,0,0,7);c.fill()}},
 lebt(t){const u=k(t,0,0,4.2,1),X=mix(M+32,M+54,u),wy=GR-6,hb=2.2*Math.sin(T*1.1),nk=.018*Math.sin(T*1.1+.8);wellen(GR-46,T,.3,3);
 c.save();c.translate(X,wy+hb);c.rotate(nk);roemerschiff(T,()=>{const y0=GR,S=(x,o,f,s)=>{const q=mann(x,{k:.43,hoch:GR+13,...o});q.ohneB=1;return q};
  /* Androklus am Heck schaut zurück, zwei Soldaten */const a=AN(-50,{k:.43,dir:-1,hoch:GR+13,t:{bart:7,welle:1,haar:0,str:0}}),s1=mann(-20,{k:.44,dir:-1,hoch:GR+13,t:{sl:44,gurt:'#e0b060',um:'#a8443c'}}),s2=mann(40,{k:.44,hoch:GR+13,t:{sl:44,gurt:'#e0b060',um:'#a8443c'}});
  const g=(f,x,y,h)=>{/* Reling fassen */fasse(f,x,y,h)};g(a,-66,-29,0);g(a,-62,-29,1);a.p.nod=-.04;
  for(const[f,X2]of[[s2,58],[s1,-34]]){li([[X2,-24],[X2,-104]],'#6a4638',1.8);vl([[X2-2.4,-103],[X2,-114],[X2+2.4,-103]],'#dfe4ea',.15);fasse(f,X2,-56,0);f.zuA=1;da(f,'#b85a44',1,.8,{ohne:1,warm:'#ffdca8'});nurArm(f);roemerhelm(f)}
  da(a,FA,1,.86,{ohne:1,warm:'#ffdca8'});nurArm(a)});c.restore();
 /* Wasser vor dem Rumpf */c.fillStyle=lin(0,GR+2,0,H,[0,'#6f8aa6'],[1,'#2f4a72']);c.beginPath();c.moveTo(-20,H+20);c.lineTo(-20,GR+4);for(let x=-20;x<=W+20;x+=6)c.lineTo(x,GR+3+2.6*Math.sin(x*.07+T*1.3)+1.2*Math.sin(x*.16-T));c.lineTo(W+20,H+20);c.fill();wellen(GR+5,T,.6,4);c.strokeStyle='rgba(255,250,232,.75)';c.lineWidth=2.4;c.lineCap='round';for(const[a,b]of[[70,0],[78,6]]){c.beginPath();c.moveTo(X+a,GR+2+b);c.quadraticCurveTo(X+a+14,GR-4+b,X+a+27,GR+3+b);c.stroke()}
 /* Felsen an der Küste, dort sitzt der Löwe und schaut hinterher */for(let i=0;i<3;i++){c.strokeStyle=`rgba(255,250,232,${.5-.12*i})`;c.lineWidth=2;c.beginPath();c.ellipse(M-86,GR+14+i*8,22+i*9,3+i,0,-1.2,1.5);c.stroke()}block([[-40,H+20],[-40,GR-70],[M-150,GR-78],[M-96,GR-80],[M-70,GR-74],[M-66,GR-44],[M-78,GR-12],[M-68,GR+20],[M-76,H+20]],'#8a6460',1,.9);loewe(M-118,GR-77,.54,1,LSITZ,{hell:.82,warm:'#ffd8a0'})}};
/* römischer Helm mit Busch über dem Kopf einer Figur */
function roemerhelm(f){const M0=bau(f),p=f.p,g=f.k,q=rumpfP(M0,p.lean,hueft(M0,p.hip)),N=q(M0.hv,M0.ru),nu=M0.hn+.75*p.lean+.5*p.nod;c.save();c.translate(f.x,GR-f.hoch);c.scale(f.dir*g,g);c.translate(N[0]+Math.sin(nu)*M0.hals,N[1]-Math.cos(nu)*M0.hals);c.rotate(p.lean*.5+p.nod);c.scale(M0.kopf,M0.kopf);c.fillStyle='#b8403a';c.beginPath();c.moveTo(13,-50);c.quadraticCurveTo(6,-70,-14,-64);c.quadraticCurveTo(-28,-58,-27,-38);c.quadraticCurveTo(-20,-52,0,-54);c.closePath();c.fill();lage(P2(p=>{p.moveTo(16,-36);p.bezierCurveTo(15,-54,-8,-57,-16,-45);p.bezierCurveTo(-21,-36,-19,-24,-22,-12);p.lineTo(-10,-11);p.lineTo(-7,-20);p.lineTo(4,-12);p.lineTo(5,-27);p.lineTo(19,-32);p.closePath()}),lin(-20,0,18,0,[0,'#8a6a48'],[1,'#f0cf8a']),.3);c.restore()}

/* ================= 6 Im Circus ================= */
const LEUTE=(()=>{const r=rnd(91),L=[];for(let j=0;j<7;j++)for(let i=-20;i<21;i++)L.push([i*16+(j%2)*8+(r()-.5)*7,j,r(),r(),['#c9744e','#d9b48a','#8a9a6c','#b8929a','#6f8fa0','#e0cfa8','#a8604c','#9a86a8'][r()*8|0]]);return L})();
PB.circus={e:6.6,h:312,boden(){c.fillStyle=lin(0,-20,0,GR-120,[0,'#8fb8d0'],[1,'#f6e2bc']);c.fillRect(-20,-20,W+40,H+40);
 /* Ränge */for(let j=6;j>=0;j--){const y=GR-98-j*24;lage(P2(p=>p.rect(-20,y,W+40,GR-y)),lin(0,y,0,y+26,[0,mc('#e8d2ac','#b89aa0',j*.09)],[1,mc('#b08f7c','#8a7488',j*.09)]),.3)}
 /* Mauer um die Arena */lage(P2(p=>p.rect(-20,GR-98,W+40,90)),lin(0,GR-98,0,GR-8,[0,'#c9a184'],[1,'#8f6460']),.9);kst(-20,GR-102,W+40,8,'#f0dcb8',0,.5);for(let x=M-190;x<W+30;x+=54){kst(x,GR-94,7,84,'#dcbd9a',0,.3);c.fillStyle='rgba(120,50,50,.35)';c.fillRect(x+14,GR-80,33,56)}
 /* Tor rechts */const tx=M+150;lage(bogenT(tx,GR-6,31,48),'#e8d0aa',.6);lage(bogenT(tx,GR-6,25,45),'#2f1d34',.3);
 sandboden(12,'#f2d49c','#bf8858',17)},
 lebt(t){const still=k(t,4.6,0,5.6,1);/* Zuschauer: erst rufen sie mit erhobenen Armen, dann sitzen sie ganz ruhig */for(let n=LEUTE.length-1;n>=0;n--){const[x,j,a,b,f]=LEUTE[n],X=M+x,Y=GR-100-j*24;if(X<-12||X>W+12||Y<-30)continue;if(j<4&&Math.abs(x-40)<54)continue;const fe=mc(f,'#b89aa0',j*.08),w=(1-still)*(b>.35?1:0),auf=w*(.75+.25*Math.sin(T*(3+2*a)+b*9)),dk=mc('#1b1530','#6a5478',j*.09);
   const q=.88+.3*((a*7)%1),Y2=Y+2*(b-.5);c.fillStyle=fe;c.beginPath();c.moveTo(X-8*q,Y2+4);c.bezierCurveTo(X-8*q,Y2-7*q,X-6*q,Y2-9*q,X,Y2-10*q);c.bezierCurveTo(X+6*q,Y2-9*q,X+8*q,Y2-7*q,X+8*q,Y2+4);c.fill();
   if(auf>.06){c.strokeStyle=dk;c.lineWidth=2.1;c.lineCap='round';c.lineJoin='round';for(const s of[-1,1]){c.beginPath();c.moveTo(X+s*6*q,Y2-5*q);c.lineTo(X+s*mix(6,9,auf),Y2-mix(2,12,auf)*q);c.lineTo(X+s*mix(4,7.4,auf),Y2-mix(-2,22,auf)*q);c.stroke()}}
   c.fillStyle=dk;c.beginPath();c.ellipse(X+(a-.5)*2,Y2-14.6*q,3.9*q,4.6*q,(b-.5)*.5,0,7);c.fill();if(a<.3){c.beginPath();c.arc(X+(a-.5)*2-3.4,Y2-17.6*q,2.5*q,0,7);c.fill()}else if(a>.82){c.beginPath();c.roundRect(X-4.6*q,Y2-17*q,9.2*q,9*q,3);c.fill()}}
 /* Loge des Kaisers */const lx=M+40,ly=GR-118;kst(lx-44,ly-44,88,46,'#a8524a',0,.5);c.fillStyle='rgba(60,20,50,.4)';c.fillRect(lx-38,ly-40,76,42);for(const q of[-44,38])kst(lx+q,ly-66,6,68,'#fff0cf',1,.4);lage(P2(p=>{p.moveTo(lx-52,ly-62);p.lineTo(lx-38,ly-84);p.lineTo(lx+38,ly-84);p.lineTo(lx+52,ly-62);for(let i=0;i<8;i++){const X=lx+52-i*13;p.quadraticCurveTo(X-6.5,ly-50,X-13,ly-62)}p.closePath()}),lin(0,ly-84,0,ly-54,[0,'#9a5a9c'],[1,'#5f3468']),.5);
 {const e=mann(lx-2,{k:.37,dir:-1,hoch:98,t:{lang:1,sl:78,haar:'kurz',um:'#6a3a78'}});e.p.nod=.1;da(e,'#f0e4cc',1,.9,{ohne:1});c.save();c.translate(lx-2,ly-69);c.restore();lage(P2(p=>p.rect(lx-44,ly-15,88,37)),lin(0,ly-15,0,ly+22,[0,'#fff0cf'],[1,'#c9a184']),.5);c.strokeStyle='rgba(150,80,90,.5)';c.lineWidth=1.3;c.strokeRect(lx-38,ly-8,76,23);kst(lx-46,ly-17,92,5,'#fff6e0',1,.4)}
 const[u,w]=weg(t,.4,3.7),K=1.1,LX=mix(M+236,M+66,u),ge=k(t,3.7,0,4.8,1),b=k(t,3.9,0,4.7,1);
 const a=AN(M-70,{t:{bart:7,welle:1,haar:0,str:0}});a.p.nod=mix(.26,.18,ge);a.p.lean=.03;const hx=M-25,hy=GR-70;langt2(a,hx,hy,0,b);da(a,FA,1,.95,{warm:'#fff0c8'});
 loewe(LX,GR,K,-1,{...LSTEH,ko:[mix(62,69,ge),mix(-95,-93,ge)],kw:mix(.06,.16,ge)},{weg:M+236-LX,lauf:w,zu:ge>.85,warm:'#fff0c8'});nurArm(a)}};

/* ================= 7 Durch die Straßen von Rom ================= */
const BL=(()=>{const r=rnd(33),L=[];for(let i=0;i<30;i++)L.push([.5+i*.17+r()*.1,i%3,r(),r(),['#e0604e','#f4b84a','#f0e6f0','#d98ab0'][i%4]]);return L})();
const bluete=(x,y,f,a=0,q=1)=>mitte(x,y,a,()=>{for(let i=0;i<5;i++){c.fillStyle=i%2?f:mc(f,'#ffffff',.2);c.beginPath();c.arc(2.5*Math.cos(i*1.257),2.5*Math.sin(i*1.257),2.1,0,7);c.fill()}pkt(0,0,1.5,f==='#f4b84a'?'#a8503c':'#f8d060')},q);
const balkon=(x,y,w)=>{kst(x-w/2,y,w,6,'#e8cfa4',1,.5);for(let i=0;i<w/8;i++)kst(x-w/2+2+i*8,y-20,3,20,'#8a5a48',1,.15);kst(x-w/2-2,y-23,w+4,4.4,'#a8705a',1,.3)};
PB.strasse={e:6.4,h:316,boden(){c.fillStyle=lin(0,-20,0,GR-60,[0,'#6fa8cc'],[1,'#fbe6bc']);c.fillRect(-20,-20,W+40,H+40);wolke(M+16,GR-236,92,22,6,'#ffffff','#d4dfe6','rgba(255,255,255,.6)');
 /* hinten Triumphbogen und Tempel */saeulen(M-44,GR-60,62,64,5,'#f0dcb8');const bx=M+40;quader(P2(p=>{p.rect(bx-30,GR-138,60,90);}),bx-30,GR-138,60,90,'#d0b090','#f0d8b0',5,.3);kst(bx-34,GR-144,68,8,'#f8e6c4',1,.4);c.fillStyle=lin(0,GR-110,0,GR-30,[0,'#9ac0d4'],[1,'#fbe6bc']);c.fill(bogenT(bx,GR-40,14,50));
 kst(-20,GR-62,W+40,60,'#d8b894',0,.3);
 /* Häuser links und rechts */const hs=(x0,x1,y0,f,d)=>{lage(P2(p=>p.rect(x0,y0,x1-x0,GR-8-y0)),lin(x0,0,x1,0,[0,mc(f,'#4a2c50',d<0?.05:.25)],[1,mc(f,'#fff0c8',d<0?.05:.2)]),.9);vl([[x0-9,y0+3],[x0+4,y0-15],[x1-4,y0-15],[x1+9,y0+3]],'#b0604a',.6)};
 hs(-30,M-96,GR-262,'#d99a70',1);hs(M+92,W+30,GR-274,'#e0b488',-1);
 const fe=(x,y,w=17,h=25)=>{kst(x-w/2-2,y-2,w+4,h+4,'#f0dcb8',1,.3);kst(x-w/2,y,w,h,'#4a3048',1,.1);for(const s of[-1,1])kst(x+s*(w/2+4.6)-4,y,8,h,'#5f8a80',1,.2)};
 /* Türen hinter den Balkonen, Laden mit Markise */for(const[x,y]of[[M-134,GR-172],[M+136,GR-174]]){kst(x-15,y-50,30,50,'#f0dcb8',1,.3);kst(x-12,y-47,24,47,'#4a3048',1,.1)}
 for(const[x0,x1,f]of[[-20,M-102,'#c9584a'],[M+98,W+20,'#5f8a9a']]){c.fillStyle='#4a3048';c.fillRect(x0,GR-88,x1-x0,80);const n=Math.max(3,Math.round((x1-x0)/13)),w=(x1-x0)/n;for(let i=0;i<n;i++)lage(P2(p=>{p.moveTo(x0+i*w,GR-104);p.lineTo(x0+(i+1)*w,GR-104);p.lineTo(x0+(i+1)*w,GR-84);p.quadraticCurveTo(x0+(i+.5)*w,GR-74,x0+i*w,GR-84);p.closePath()}),i%2?'#f8ead0':f,.25)}
 /* Pflaster */lage(P2(p=>p.rect(-20,GR-16,W+40,150)),lin(0,GR-16,0,H,[0,'#cdb7a0'],[1,'#7f6a70']),.7);const r=rnd(28);for(let j=0;j<7;j++){const y=GR-14+j*(7+j*1.6),h=6+j*1.9;for(let x=-20-r()*20;x<W+20;){const w=(18+r()*18)*(1+j*.12);c.fillStyle=r()<.5?'rgba(255,244,220,.17)':'rgba(60,34,60,.12)';c.beginPath();c.roundRect(x+1,y+1,w-2,h-2,3);c.fill();x+=w}}},
 lebt(t){const L0=M-134,ly=GR-172,R0=M+136,ry=GR-174;
 /* Menschen auf den Balkonen werfen Blumen */const f1=mann(L0+4,{k:.42,hoch:172,t:{lang:1,frau:1,sl:78,dutt:1}}),f2=mann(R0-4,{k:.42,dir:-1,hoch:174,t:{lang:1,sl:78,haar:'kurz',bart:6}}),wurf=(q,z)=>{let u=0;for(const b of BL)if(b[1]===z){const s=t-b[0];if(s>-.3&&s<.25)u=Math.max(u,1-Math.abs(s)/.3)}return u};
 const w1=wurf(0,0),w2=wurf(0,1),h1=[L0+mix(18,30,w1),ly-mix(30,54,w1)],h2=[R0-mix(18,30,w2),ry-mix(30,54,w2)];langt2(f1,L0+18,ly-24,1,1);langt2(f1,...h1,0,1);langt2(f2,R0-18,ry-24,1,1);langt2(f2,...h2,0,1);da(f1,'#e0b04e',1,.9,{ohne:1});da(f2,'#8f9a6c',-1,.9,{ohne:1});balkon(L0,ly,58);balkon(R0,ry,58);
 /* Kind am Straßenrand mit Korb */const ki=mann(M+130,{k:.6,dir:-1,t:{lang:1,kind:1,sl:50,kopf:'k12'}}),w3=wurf(0,2);langt2(ki,M+110,GR-44,1,1);langt2(ki,M+mix(113,94,w3),GR-mix(50,80,w3),0,1);da(ki,'#c9584a',-1,.9,{w:18});lage(P2(p=>{p.moveTo(M+99,GR-46);p.lineTo(M+121,GR-46);p.quadraticCurveTo(M+119,GR-32,M+110,GR-32);p.quadraticCurveTo(M+101,GR-32,M+99,GR-46);p.closePath()}),'#b8844c',.3);for(let i=0;i<4;i++)bluete(M+102.5+i*5,GR-48,BL[i][4],i,.9);
 /* Androklus und der Löwe gehen nebeneinander */const[u,w]=weg(t,.2,5.4),x=mix(M-232,M-18,u),K=.95,a=AN(x+30,{t:{bart:7,welle:1,haar:0,str:0}});geht(a,x-M+232,w);a.hA=1;langt2(a,x+55,GR-113,0,1);a.p.nod=.05;da(a,FA,1,.95);
 loewe(x,GR+5,K,1,LSTEH,{weg:x-M+232,lauf:w,warm:'#fff0c8'});nurArm(a);
 /* Blumen: fliegen aus der Hand in einem Bogen und bleiben liegen */for(const[t0,z,a1,b1,f]of BL){const s=(t-t0)/1.15;if(s<=0)continue;const A=z===0?[L0+30,ly-56]:z===1?[R0-30,ry-56]:[M+93,GR-82],E=[z===0?M-112+a1*120:z===1?M+84-a1*130:M+70-a1*150,GR+8+b1*(H-GR-16)],q=cl(s),X=mix(A[0],E[0],q),Y=mix(A[1],E[1],q*q)-4*(z===2?46:22)*q*(1-q);bluete(X,Y,f,a1*6+(1-q)*5,1.1)}}};

/* ---------- Handgriffe für die Seite: neue Ansicht, Versuch, freie Wahl, Antippen im Bild ---------- */
function anfang(x){DO.n=-1;DO.t0=null}
function probe(n,t){DO.n=n;DO.t0=t;return n===0?3100:2500}
function gewaehlt(t){}
function treffer(x,y){}
KOPFH=40;
