/* Musik: Szenen, selbst gezeichnet. Gebaut aus schule-quellen musik/szene, hier nichts ändern. */
window.SZENE_MUSIK_5=function(){
/* ================= Musik 5: neun Szenen ================= */
/* kanon: drei Kinder unter dem blühenden Kirschbaum, jede Stimme hat ihre Farbe */
SZ.kanon={dauer:7,u:.42,alt:'Drei Kinder singen im Garten im Kanon: Nacheinander setzen sie ein, aus jedem Mund steigen Noten in einer eigenen Farbe.',ton:[{n:'c4 d4 e4 c4 c4 d4 e4 c4 e4 f4 g4:2',i:'chor'},{n:'-:4 c4 d4 e4 c4 c4 d4 e4 c4',i:'chor'},{n:'-:8 c4 d4 e4 c4',i:'chor'}],L:[130,430,.62,'#fff0c4'],zoom:[1.36,236,262],
B(){himmel('morgen',{sonne:[118,96,11],wolken:[[300,120,90,24,3],[410,92,70,20,5]]});huegel(54,10,.4,'#a9bfae','#d3dcb8');huegel(36,8,2,'#86a87c','#c2cf94');zeile(330,440,GR-26,{h:44,sd:4});erde('wiese',{h:20});
 kst(60,GR-44,6,32,'#c98a5a',1,.3);for(let i=0;i<11;i++)kst(54+i*15,GR-50,6,34,'#e8dcc4',2,.3);kst(50,GR-42,164,4,'#d8c8ac',1,.2);kst(50,GR-27,164,4,'#d8c8ac',1,.2);
 baum(402,GR-2,1.5,'#f0b8c4',3);const r=rnd(31);for(let i=0;i<46;i++){c.fillStyle=i%3?'#f6ccd4':'#fff0f0';c.beginPath();c.ellipse(330+r()*150,GR-6+r()*36,2.4,1.3,r()*3,0,7);c.fill()}busch(196,GR-8,44,22,'#7fa066')},
Z(t){const u=.42,F=['#b8402c','#2f6f86','#8a5a9c'],E=[0,4*u,8*u],X=[[160,'k3',1],[242,'k8',1],[330,'k16',-1]];
 for(let i=0;i<5;i++){const q=(t*.11+i*.21)%1;c.fillStyle='#f6ccd4';c.beginPath();c.ellipse(420-i*26-60*q+6*sin(q*9+i),GR-150+140*q,2.4,1.3,q*8,0,7);if(t>0)c.fill()}
 X.forEach(([x,kp,d],i)=>{const a=cl((t-E[i])/.35)*cl((12*u+.3-t)/.5),b=(t-E[i])/u,w=a*Math.abs(sin(b*PI));const f=pers(x,kp,F[i],{dir:d,k:.66+i*.015,hose:i===1?0:'#4a4660',sl:i===1?52:28,nod:.02-.1*a+.03*sin(b*PI/2)*a,lean:.02-.02*a});if(i===1)f.t.gurt='#f0dfae';
  greift(f,x+d*25,GR-76-4*sin(b*PI/2)*a,0,a);singt(f,w,'#e6dcc0');musiker(f,['the boy','the girl','the boy'][i],['der Junge mit der ersten Stimme','das Mädchen mit der zweiten Stimme','der Junge mit der dritten Stimme'][i]);const[mx,my]=amK(f,56,20);notenstrom(mx,my,t,E[i],12*u,F[i],{p:u,d:1.9,sx:d*30,g:.82,ph:i})})}};

/* gedicht: Gewitter am Fenster, ein Kind liest, ein Kind trommelt den Donner */
SZ.gedicht={dauer:8,alt:'Ein Mädchen liest ein Gedicht vor. Ein Junge spielt dazu auf einer großen roten Trommel den Donner, draußen am Fenster zieht ein Gewitter auf.',L:[86,330,.5,'#ffd89a'],zoom:[1.3,240,256],
B(){raum({w:['#8f8ba6','#77718f'],m:['streif','rgba(255,240,220,.06)'],b:['#a8764e','#5a3a3c'],amb:'#6f7094',q:[[86,GR-120,210,'#ffdca0',1.1],[240,90,150,'#9fb4e0',.35]],d(){schrankwand(18,GR-136,46,124,'#7a5040',3);teppich(250,330,'#7f5a6a','#b88a84')},e(){stehlampe(84,150,'#f0c878')}})},
Z(t){const a=cl((t-2.4)/.8)*cl((7.8-t)/.5),B=[[4.4,1],[5.5,.8],[6.5,1]],bl=B.reduce((s,[z,v])=>Math.max(s,t>z&&t<z+.42?v*(Math.sin((t-z)*30)>-.3?1:.25)*(1-(t-z)/.42):0),0),x=176,y=60,w=134,h=108;
 kst(x-7,y-7,w+14,h+14,'#d8c8ac',1,.9);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=lin(0,y,0,y+h,[0,mc('#2f3a5c','#c8d4f6',bl*.8)],[1,mc('#6a7894','#eef2ff',bl*.8)]);c.fillRect(x,y,w,h);const A=OL.length;const zug=16*sm(cl(t/5));wolke(x+30-zug,y+34,110,34,3,mc('#56608a','#aab4da',bl),mc('#2b3458','#6a76a8',bl),'rgba(200,210,246,.3)');wolke(x+112-zug,y+28,96,30,5,mc('#4c5680','#aab4da',bl),mc('#2b3458','#6a76a8',bl),'rgba(200,210,246,.3)');
 c.fillStyle=mc('#38486a','#7486b0',bl*.6);c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+h-26);c.quadraticCurveTo(x+40,y+h-42,x+80,y+h-24);c.quadraticCurveTo(x+110,y+h-36,x+w,y+h-22);c.lineTo(x+w,y+h);c.fill();OL.length=A;
 if(bl>0){const X=x+66+(t>5.4?(t>6.4?-34:30):0);c.strokeStyle=`rgba(255,246,206,${Math.min(1,bl*1.4)})`;c.lineWidth=2.6;c.lineJoin='miter';c.beginPath();for(const[i,p]of[[0,0],[-8,20],[2,23],[-9,45],[0,48],[-8,72]].entries())i?c.lineTo(X+p[0],y+26+p[1]):c.moveTo(X,y+26);c.stroke()}
 if(a>0)regen(x,x+w+6,y-10,y+h,t,.62*a,60);c.restore();c.fillStyle='#d8c8ac';c.fillRect(x+w/2-2,y,4,h);c.fillRect(x,y+h*.42,w,3.4);kst(x-12,y+h+5,w+24,7,'#c8b28c',1,.6);n('the window','das Fenster',x-7,y-7,w+14,h+14);pflanze(x+w-14,y+h+6,.5,'#6f9a5c');
 if(bl>0){c.fillStyle=`rgba(200,214,255,${.16*bl})`;c.fillRect(0,0,W,H)}
 /* Vorleserin */const g=pers(146,'k8','#4f7f86',{k:.68,sl:54,gurt:'#e8dcc0'});hältBlatt(g,t,{p:[172,GR-82]});singt(g,t>.3&&t<7.6?.8*Math.abs(sin(t*5.3)*sin(t*1.9)):0,'#8f88a0');musiker(g,'the girl','das Mädchen mit dem Gedicht');
 /* Trommler: ab 2.6 leiser Wirbel, zu jedem Blitz ein Schlag */const f=pers(356,'k5','#b88a48',{k:.68,dir:-1,hose:'#3f4a6a'}),R=29,tx=312,ty=GR-50,ro=cl((t-2.6)/.4)*cl((7.6-t)/.5),sl=i=>{let s=ro*.35*(.5+.5*sin(t*19+i*PI));for(const[z]of B){const q=t-z;if(q>-.45&&q<.5)s=i===0?(q<0?sm(cl(1+q/.45))*1.2:Math.max(0,1.2*(1-q/.1))*(q<.1?1:0)):s*.4}return s};
 gtrommel(tx,ty,R,'#b8402c');const schw=Math.max(ro*.25,...B.map(([z])=>t>z&&t<z+.7?1-(t-z)/.7:0));if(schw>.02){c.strokeStyle=`rgba(255,240,206,${.75*schw})`;c.lineWidth=2;for(const q of[6,12]){c.beginPath();c.arc(tx,ty,R+q+5*(1-schw),PI*.8,PI*1.35);c.stroke()}}
 const s0=sl(0),s1=sl(1);greift(f,338,GR-79-20*s1,1,1);haelt(f,()=>mitte(0,0,.42*s1,()=>{li([[5,-2],[-24,13]],'#d8b27a',2.2);kug(-25,13.6,5,'#f2e6cc',.2)}),1);greift(f,343,GR-76-24*s0,0,1);haelt(f,()=>mitte(0,0,.5*s0,()=>{li([[5,-2],[-26,15]],'#d8b27a',2.4);kug(-27,15.6,5.4,'#f2e6cc',.2)}));f.p.nod=.08+.05*s0;musiker(f,'the boy','der Junge an der Trommel')}};

/* mozart: Salon, das Kind am Cembalo, der Vater geigt, die Schwester singt */
SZ.mozart={dauer:8,u:.3,alt:'In einem Salon sitzt der kleine Mozart am Cembalo, seine Schwester Nannerl singt daneben, der Vater spielt Geige.',ton:[{n:'g4 -:.5 d4:.5 g4 -:.5 d4:.5 g4:.5 d4:.5 g4:.5 h4:.5 d5:2 c5 -:.5 a4:.5 c5 -:.5 a4:.5 c5:.5 a4:.5 fis4:.5 a4:.5 d4:2 h4 d5:.5 h4:.5 a4 c5:.5 a4:.5 g4 fis4 g4:2',i:'cembalo'},{n:'g3:2 g3:2 g3 g3 g3:2 d3:2 d3:2 d3 d3 d3:2 g3:2 d3:2 d3 d3 g3:2',i:'cembalo'}],L:[330,430,.55,'#ffe6b0'],zoom:[1.14,226,262],
B(){raum({w:['#b4cbb9','#93b3a3'],s:[46,'#c9d6c4',1],b:['#c89a66','#7a5038'],amb:'#8c8aa6',q:[[330,110,330,'#ffe8b8',1],[60,60,140,'#ffe0a8',.4]],d(){felder([[18,74],[112,84],[216,94]],44,142);bild(128,70,52,64,(w,h)=>{c.fillStyle=lin(0,0,0,h,[0,'#8fb6cc'],[1,'#e8d2a0']);c.fillRect(0,0,w,h);c.fillStyle='#7f9a6c';c.beginPath();c.ellipse(w*.4,h,w*.7,h*.3,0,0,7);c.fill();baum(w*.64,h*.86,.34,'#6f8f5c',4);pkt(w*.3,h*.24,4,'#fff6d8')},'#d0a850')},e(){fenster(338,58,66,118,{q:[2,3],v:'#c98a80',blick:BLICK.baum});kronleuchter(208,58)}});teppich(250,330,'#a8605a','#e0c08a');cembalo(212,{F:'#5f86a0',L:116})},
Z(t){const u=.3,an=ein(t,8,.5),s=t/u;
 const v=pers(64,'m1','#7a5a68',{hose:'#e6dcc8',sl:54});peruecke(v);weste(v,'#d8b878');spieltViol(v,t,{an,v:5.2,barock:1});musiker(v,'the father','der Vater');
 /* Fußbank, Hocker mit Kissen, Kind */kst(194,GR-15,26,5,'#9a6a44',1,.3);li([[197,GR-10],[195,GR]],'#9a6a44',3);li([[217,GR-10],[219,GR]],'#9a6a44',3);hocker(182,42,'#9a6a44');kst(168,GR-48,28,7,'#b8503c',3,.3);
 const w=sitzt(pers(180,'k3','#b8402c',{k:.56,hose:'#e6dcc8',sl:42}),48,{sl:22});w.p.ax=36;w.p.bx=30;w.p.ay=w.p.by=25;peruecke(w);spieltTasten(w,218,GR-76,t,{an,v:10.5,nod:.06,lean:.06});musiker(w,'the boy','der kleine Wolfgang');
 const g=pers(392,'k9','#d8a24a',{dir:-1,k:.7,sl:60});hochhaar(g,'#ece7dc',{blume:'#d88a90'});weitrock(g,'#d8a24a',34,{saum:'#fff0c8',sw:1.5*sin(t*1.3)*an});hältBlatt(g,t,{p:[362,GR-92],zwei:0});singt(g,an*Math.abs(sin(s*PI/2)),'#a8c0ae');musiker(g,'the sister','die Schwester');const[mx,my]=amK(g,54,20);notenstrom(mx,my,t,.3,6.4,'#8a3c34',{p:.9,sx:-26,g:.8})}};

/* kutsche: die Familie reist, das Land zieht vorbei */
SZ.kutsche={dauer:8,alt:'Eine Reisekutsche mit zwei Pferden fährt über Land. Ein Junge mit roter Geige und ein Mädchen schauen heraus, im Hintergrund zieht eine Stadt vorbei.',L:[90,460,.62,'#ffe2a6'],zoom:[1.2,236,268],
B(){himmel('gold',{sonne:[96,92,13],wolken:[[240,84,110,26,3],[380,112,90,22,6]]})},
Z(t){const d=150*(t<1?t*t/2:t>7?6.5-(8-t)*(8-t)/2+0:t-.5),dd=d;
 const zieh=(f,br,fn)=>{const o=((d*f)%br+br)%br;for(let x=-o-br;x<W+br;x+=br)fn(x)};
 zieh(.03,520,X=>{c.save();c.translate(X,0);c.fillStyle='#c9a08c';c.beginPath();c.moveTo(0,GR);c.lineTo(0,GR-70);c.bezierCurveTo(90,GR-112,150,GR-96,220,GR-66);c.bezierCurveTo(300,GR-100,390,GR-104,520,GR-70);c.lineTo(520,GR);c.fill();c.restore()});
 zieh(.07,620,X=>{c.save();c.translate(X,0);const st='#a87c74',y=GR-44;c.fillStyle=st;for(const[x,w,h]of[[250,22,26],[274,18,34],[294,24,22],[336,20,30],[358,26,24],[386,18,34],[406,24,22]]){c.fillRect(x,y-h,w,h+20);c.beginPath();c.moveTo(x-2,y-h);c.lineTo(x+w/2,y-h-12);c.lineTo(x+w+2,y-h);c.fill()}c.fillRect(318,y-62,14,80);c.beginPath();c.arc(325,y-62,8,PI,0);c.lineTo(325,y-84);c.fill();c.fillRect(372,y-50,11,60);c.beginPath();c.moveTo(370,y-50);c.lineTo(377.5,y-80);c.lineTo(385,y-50);c.fill();c.fillStyle='rgba(255,226,160,.8)';for(const[x,q]of[[256,14],[279,20],[300,12],[342,18],[364,12],[391,20],[412,12]])c.fillRect(x,y-q,3.6,5);c.restore()});
 zieh(.14,480,X=>{c.save();c.translate(X,0);lage(P2(p=>{p.moveTo(0,GR);p.lineTo(0,GR-38);p.bezierCurveTo(100,GR-62,160,GR-46,240,GR-36);p.bezierCurveTo(330,GR-58,400,GR-54,480,GR-38);p.lineTo(480,GR);p.closePath()}),lin(0,GR-60,0,GR,[0,'#c0ad72'],[1,'#8a9a62']),.4);c.restore()});
 zieh(.42,330,X=>{baum(X+60,GR-10,.86,'#8a9a54',2);baum(X+214,GR-10,.66,'#a8934e',4);busch(X+120,GR-9,52,18,'#8a9a5c')});
 erde('weg',{h:16});zieh(1,160,X=>{for(const[x,y,w]of[[10,8,5],[52,24,8],[96,13,4],[132,30,9]]){c.fillStyle='rgba(110,70,60,.3)';c.beginPath();c.ellipse(X+x,GR+y,w,w*.3,0,0,7);c.fill()}c.fillStyle='#8f9a5c';for(const q of[30,110]){c.beginPath();c.moveTo(X+q,GR-12);c.lineTo(X+q-3,GR-19);c.lineTo(X+q+1,GR-14);c.lineTo(X+q+4,GR-20);c.lineTo(X+q+5,GR-12);c.fill()}});
 const v=cl(t/1)*cl(8-t),hu=1.1*Math.abs(sin(d*.05))*v;
 if(v>.1)for(let i=0;i<7;i++){const q=(t*1.1+i/7)%1;c.fillStyle=`rgba(236,206,160,${.34*(1-q)*v})`;c.beginPath();c.arc(120-70*q-i*3,GR-4-16*q,5+13*q,0,7);c.fill()}
 trabpferd(368,GR-4,1,'#80543f',d+17,v,{geschirr:'#3a2430'});trabpferd(352,GR+2,1.04,'#b0784c',d,v,{geschirr:'#3a2430'});
 li([[205,GR-28],[308,GR-56]],'#4a2c34',2.4);
 mitte(0,-hu,0,()=>{reisekutsche(136,GR+hu*.2,1.16,'#3f6f68',d,()=>{/* Mädchen links, Junge mit Geige rechts */const br=(x,F)=>{lage(P2(p=>{p.moveTo(x-11,-54);p.quadraticCurveTo(x-10,-68,x-2,-70);p.lineTo(x+3,-70);p.quadraticCurveTo(x+11,-67,x+12,-54);p.closePath()}),F,.2);c.fillStyle=D;c.fillRect(x-2.4,-74,5,6)};br(-24,'#c9a04c');gesicht('k9',-23,-78,.155,1);br(16,'#5f7f9c');gesicht('k1',17,-78,.155,1);
   mitte(20,-70.4,.22,()=>{c.scale(.3,.3);violine('#c2301f')});c.strokeStyle=D;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(21,-60);c.lineTo(29,-60);c.lineTo(32,-66);c.stroke()});
  /* Kutscher auf dem Bock */const f=sitzt(pers(218,'m8','#5a4a68',{k:.42,hose:'#3a3448'}),0);f.hoch=70;f.ohneB=1;f.p.hip=12/.42+6;f.p.ax=34;f.p.bx=30;f.p.ay=f.p.by=-34;hut(f,'#3a3048');greift(f,240,GR-101,0,1);greift(f,242,GR-99,1,1);f.zuA=f.zuB=1;male(f,'the coachman','der Kutscher')});
 li([[242,GR-101-hu],[330,GR-84],[412,GR-98]],'#3a2430',1.3);n('the coach','die Kutsche',66,GR-124,140,124);n('the girl','das Mädchen in der Kutsche',88,GR-102,42,36);n('the boy','der Junge mit der Geige',139,GR-102,42,36)}};
/* abschied: Saal bei Nacht, einer nach dem anderen löscht seine Kerze und geht */
SZ.abschied={dauer:8.5,alt:'Fünf Musiker sitzen in einem dunklen Saal bei Kerzenlicht. Einer nach dem anderen löscht seine Kerze und geht, zuletzt spielen nur noch zwei Geiger.',L:[250,460,.6,'#ffd890'],zoom:[1.03,240,256],
B(){putz('#a8a08c','#8d8678',5);c.fillStyle='#8a6a58';c.fillRect(0,GR-60,W,60);brett(-5,GR-65,W+10,6);felder([[22,70],[118,70],[294,70],[390,70]],GR-50,36,'#c9a46a');
 for(const x of[16,112,294,390])fenster(x+8,34,58,112,{z:'nacht',q:[2,3],bogen:1,bank:0,licht:0,blick:0});felder([[196,88]],30,118,'#c9a46a');bild(208,46,64,82,(w,h)=>{c.fillStyle=lin(0,0,0,h,[0,'#5f7388'],[1,'#8a7a5c']);c.fillRect(0,0,w,h);c.fillStyle='#4a4a58';c.fillRect(w*.2,h*.5,w*.6,h*.3);for(const q of[.24,.38,.52,.66])c.fillStyle='#d8b878',c.fillRect(w*q,h*.58,5,8);c.fillStyle='#4f5f4c';c.fillRect(0,h*.78,w,h)},'#c9a04c');
 dielen('#a87a50','#5a3838');n('the wall','die Wand',0,0,W,GR-10);n('the floor','der Boden',0,GR-10,W,60);teppich(240,420,'#7a4a50','#a8845c')},
Z(t){const w=[1,2.9,4.7],X=[46,132,218],BL='#6f8fb0',an=ein(t,8.5,.5),K=[];
 const sp=(x,d,kp)=>{const f=pers(x,kp,BL,{dir:d,hose:'#e6dcc8',sl:48});peruecke(f);return f};
 /* die zwei Geiger am gemeinsamen Pult */
 hocker(322,40,'#7a5040');hocker(440,40,'#7a5040');
 X.forEach((x,i)=>{hocker(x-2,40,'#7a5040')});
 [[322,1,'m2'],[440,-1,'m14']].forEach(([x,d,kp],i)=>{const f=sitzt(sp(x,d,kp),40);weste(f,'#e8d8a8');spieltViol(f,t+i*.08,{an,v:3.4+i*.02,barock:1});musiker(f,'the violinist','ein Geiger')});
 pult(372,84,-1,{});pult(390,84,1,{});leuchte(381,GR-84,20,t,1);K.push([381,GR-112,1]);
 X.forEach((x,i)=>{const a=w[i],ge=cl((t-a)/.3),gr=k(t,a,0,a+.45,1,a+.6,1,a+.95,0),auf=sm(cl((t-a-.75)/.55)),los=a+1.3,px=x+46;if(i===1)c.globalAlpha=1;pult(px,82,-1);const aus=t>a+.5;leuchte(px+8,GR-80,18,t,aus?0:1);if(!aus)K.push([px+8,GR-106,1]);else{const q=cl((t-a-.5)/1.6);if(q<1)for(let j=0;j<4;j++){const u=cl(q*1.3-j*.1);if(u>0&&u<1){c.strokeStyle=`rgba(220,220,230,${.4*(1-u)})`;c.lineWidth=1.6;c.beginPath();c.moveTo(px+8+2*sin(u*9+j),GR-101-34*u);c.quadraticCurveTo(px+12+2*sin(u*9+j+1),GR-108-34*u,px+8+2*sin(u*9+j+2),GR-114-34*u);c.stroke()}}}
  const we=t>los?weg(t,los,los+1.1+(x+60)/120):[0,0],wx=x-(x+66)*we[0];if(t>los&&we[0]>=1)return;
  const dr=t>los,f=sp(wx,dr?-1:1,['m4','m17','m6'][i]);if(!dr)sitzt(f,40,{u:1-auf});weste(f,'#e8d8a8');
  if(!dr){const sp1=(1-ge)*an;if(ge<=0){[blaestHorn,blaestHolz,spieltViol][i](f,t,i===0?{an:sp1,k:1.04}:i===1?{an:sp1,L:54,F:'#8a5a34',b:4,v:5}:{an:sp1,v:2.9,barock:1})}else{/* Instrument sinkt auf die Knie, die linke Hand hält es, die rechte löscht die Kerze */const q=sm(ge),[px0,py0]=amR(f,30,17),hoch=(1-q)*24;greift(f,px0,py0-hoch,1,1);davor(f,()=>mitte(px0,py0-hoch,0,()=>{c.scale(f.k,f.k);if(i===0){c.rotate(.5);c.translate(-22,-7.5);horn()}else if(i===1){c.rotate(-.5);c.translate(-26,0);holzrohr(54,'#8a5a34',{b:4});finger(26,0,0,t,{an:0})}else{c.rotate(-.55);c.translate(-46,0);violine();finger(46,0,0,t,{an:0})}}));f.zuB=1;greift(f,px+6,GR-104,0,gr);}}
  else{geht(f,x+66-(wx+66)+.01,we[1]);haelt(f,()=>mitte(0,4,i===0?.3:-1.9,()=>{c.scale(.92,.92);if(i===0){c.translate(-19,-4);horn()}else if(i===1){c.translate(-20,0);holzrohr(54,'#8a5a34',{b:4})}else{c.translate(-48,0);violine()}},1,-1))}
  musiker(f,'the musician',['der Hornist','der Oboist','ein Geiger'][i])});
 const z=K.length/4;licht(mc('#3c4272','#7f7a98',.15+.85*z*.8),K.map(([x,y])=>[x,y,150,'#ffce86',.95+.03*sin(t*9+x)]).concat([[240,GR-60,330,'#ffc890',.3*z]]));K.forEach(([x,y])=>{schein(x,y,30,'#ffe0a0',.55)})}};

/* ehepaar: sie am Flügel, er schreibt mit roter Feder */
SZ.ehepaar={dauer:8,u:.47,alt:'In einem Zimmer am Abend spielt Clara Schumann am Flügel, Robert Schumann sitzt am Schreibtisch und schreibt mit einer roten Feder Noten.',ton:[{n:'h4 g5:1.5 fis5:.5 e5 d5 h4 g5:2 h4 g5:1.5 fis5:.5 e5 d5 c5:.5 a4:.5 g4:2',i:'klavier'},{n:'g3 d4 h3 d4 fis3 d4 c4 d4 g3 d4 h3 d4 fis3 d4 g3:2',i:'klavier',v:.55}],L:[330,420,.5,'#ffdca0'],zoom:[1.1,240,258],
B(){raum({w:['#b88f86','#9c746f'],m:['blatt','rgba(255,232,205,.13)'],s:[34,'#8a5c4c'],b:['#a8744c','#5a3634'],amb:'#6d6a90',q:[[352,GR-112,250,'#ffdca0',1.2],[120,80,170,'#c0a8e0',.35]],d(){bild(30,62,40,50,landbild,'#c9a04c');bild(388,50,54,42,(w,h)=>{c.fillStyle='#6f8294';c.fillRect(0,0,w,h);c.fillStyle='#e8c890';c.fillRect(0,h*.5,w,h*.2);c.fillStyle='#4f5f5c';c.fillRect(0,h*.66,w,h)},'#c9a04c');regal(284,86,62,4)},e(){fenster(126,34,66,96,{z:'abend',q:[2,3],v:'#7a4a58',blick:BLICK.huegel})}});teppich(200,320,'#6f4858','#c09a78');konzertfluegel(106,{F:'#4a2c30',L:126});/* Schreibtisch */tisch(312,GR-62,92,'#8a5a40',{en:'the desk',de:'der Schreibtisch'});kst(318,GR-50,24,40,'#7a4c38',1,.4);pkt(330,GR-38,1.6,'#e0bb62');pkt(330,GR-22,1.6,'#e0bb62');stapel(324,GR-62,3,30,2)},
Z(t){const u=.47,an=ein(t,8,.6),s=t/u;hocker(70,42,'#6a3c38');kst(54,GR-46,32,6,'#a8503c',3,.3);
 const f=sitzt(pers(70,'f4','#4f7f86',{sl:66}),46);sitzrock(f,'#4f7f86',43,{h:46,saum:'#d8e4dc'});spieltTasten(f,112,GR-75,t,{an,v:6.3,nod:.14});musiker(f,'the pianist','die Pianistin');
 stuhl(430,-1,40,'#6a3c38');/* Lampe, Blatt, Tinte */oellampe(324,GR-80,t);const m=sitzt(pers(428,'m12','#4a5068',{dir:-1,hose:'#8a8074',sl:36}),40);frack(m);weste(m,'#c9b088');m.p.lean=.16;m.p.nod=.2-.12*k(t,4.6,0,5.1,1,6,1,6.4,0);
 const sch=t<4.6?cl(t/.5):t>6.3?cl((8-t)/.5):0,zl=Math.floor(t/1.5),q=(t/1.5)%1,bx=378-9*(.5-.5*cos(t*1.2))*sch,by=GR-66;
 vl([[350,GR-62],[388,GR-62],[382,GR-65],[348,GR-65]],'#fffaf0',.2);c.strokeStyle='rgba(60,40,80,.5)';c.lineWidth=.5;kst(340,GR-70,6,8,'#3a3a58',1,.2);
 const hx1=bx-2+1.4*sin(t*11)*sch,hy1=by-5+.8*cos(t*13)*sch;greift(m,hx1+4,hy1,1,1);haelt(m,()=>mitte(0,0,0,()=>{const g=P2(p=>{p.moveTo(-3,6);p.quadraticCurveTo(-2,-6,1,-14);p.bezierCurveTo(-4,-24,0,-36,8,-43);p.bezierCurveTo(13,-32,12,-20,4,-12);p.quadraticCurveTo(0,-4,-3,6);p.closePath()});lage(g,lin(0,0,20,-40,[0,'#a8281c'],[1,'#e0503c']),.3);li([[-3,6],[2,-12],[7,-39]],'#ffe0c8',.8)}),1);greift(m,396,GR-66,0,1,2);musiker(m,'the composer','der Komponist');n('the quill','die rote Feder',hx1-6,hy1-44,20,44)}};

/* body: stampfen und klatschen auf dem Holzboden */
SZ.body={dauer:7.2,u:.3,alt:'Zwei Kinder machen Musik mit dem Körper: Sie stampfen mit dem Fuß und klatschen in die Hände, helle Bögen zeigen den Klang.',ton:[{n:mal_('c3 -:1 c3 -:1 c3 -:1 c3 -:1',3),i:'bum'},{n:mal_('-:1 c4 -:1 c4:.5 c4:.5 -:1 c4 -:1 c4:.5 c4:.5',3),i:'klatsch'}],L:[150,400,.6,'#ffe8b8'],zoom:[1.42,240,262],
B(){raum({w:['#d8b88c','#b98f6c'],m:['bretter','rgba(90,50,40,.16)'],b:['#c89a64','#80543c'],amb:'#8f8aa2',q:[[130,90,360,'#ffe8b8',1]],bahn:[112,172,70,70,210,330,.3],d(){/* Sprossenwand, Matte, Bälle */for(const x of[352,404,456])kst(x,40,5,GR-56,'#8a5a40',1,.4);for(let y=50;y<GR-20;y+=15)li([[354,y],[460,y]],'#a8744c',3.4);kst(22,GR-26,70,15,'#4f7f86',3,.5);kst(26,GR-40,62,14,'#b8604c',3,.5)},e(){fenster(104,44,74,84,{q:[2,2],blick:BLICK.baum})}})},
Z(t){const u=.3,b=t/u,an=ein(t,7.2,.3),ST=[0,2,4,6],KL=[1,3,3.5,5,7,7.5],P8=b%8;/* Abstand zum nächsten und letzten Ereignis im Achtertakt */
 const nach=L=>Math.min(...L.map(q=>((P8-q)%8+8)%8)),vor=L=>Math.min(...L.map(q=>((q-P8)%8+8)%8)),sv=vor(ST),sn=nach(ST),kv=vor(KL),kn=nach(KL),
 heb=t<=0?0:sv<.9&&sn>.5?sin(PI*cl((.9-sv)/.9))*an:0,auf=t<=0?1:Math.min(1,Math.min(kv,kn)*2.6);
 [[176,'k6','#3f7f8a',1],[306,'k12','#c0503c',-1]].forEach(([x,kp,F,d],i)=>{const f=pers(x,kp,F,{dir:d,k:.69,hose:i?0:'#4a4a66',sl:i?50:28});f.p.ay=19*heb;f.p.ax=9+13*heb;f.p.hip=108.5-2.6*(t>0&&sn<.5?(1-sn*2)*an:0);f.p.nod=.03+.06*(t>0&&sn<.4?1-sn/.4:0);
  const hx1=x+d*29,hy1=GR-91-heb*2,g=(1.5+15*auf*(.25+.75*an)),q=amR(f,0,0);greift(f,hx1-d*g*.34,hy1+g*.8,0,1,-2);greift(f,hx1+d*g*.3,hy1-g*.66,1,1,-2);musiker(f,i?'the girl':'the boy',i?'das Mädchen':'der Junge');
  if(t>.02&&an>.3){if(kn<.7){for(const a of[-.9,-.3,.3]){const r0=13+13*kn,r1=r0+8,w=(d>0?a:PI-a);li([[hx1+d*6+cos(w)*r0,hy1-4+sin(w)*r0],[hx1+d*6+cos(w)*r1,hy1-4+sin(w)*r1]],`rgba(255,246,214,${1-kn/.7})`,2.8)}}
   if(sn<.9){const fx=x+d*14;for(const s1 of[-1,1]){const r=16+16*sn;c.strokeStyle=`rgba(255,240,200,${.9*(1-sn/.9)})`;c.lineWidth=2.6;c.beginPath();c.ellipse(fx,GR+1,r+6,(r+6)*.26,0,s1>0?-.7:PI-.7,s1>0?.7:PI+.7);c.stroke();c.beginPath();c.arc(fx+s1*(r+2),GR-3-7*sn,2.6+2*sn,0,7);c.fillStyle=`rgba(236,210,170,${.5*(1-sn/.9)})`;c.fill()}}}})}};

/* volkstanz: Ländler auf dem Dorfplatz */
SZ.volkstanz={dauer:8,u:.3,alt:'Auf einer Wiese vor den Bergen tanzt ein Paar Ländler im Dreivierteltakt, ein Klarinettist und ein Bassgeiger spielen dazu. Das Kleid der Tänzerin ist rot.',ton:[{n:'g4 h4 d5 g5:2 d5 c5 a4 fis4 g4:3 g4 h4 d5 g5:2 d5 c5 a4 d5 g4:3',i:'klarinette'},{n:'g2:1 -:2 g2:1 -:2 d2:1 -:2 g2:1 -:2 g2:1 -:2 g2:1 -:2 d2:1 -:2 g2:1',i:'bass'}],L:[90,470,.64,'#ffe8b0'],zoom:[1.12,240,262],
B(){himmel('tag',{sonne:[78,58,13],wolken:[[300,64,110,28,3],[420,110,80,22,6]]});berge(36,104,4,'#8fa3bc',1);huegel(44,12,.9,'#7fa082','#b9cf98');huegel(26,8,2.4,'#6f9a66','#b0c87c');for(const[x,k1]of[[206,.44],[226,.52],[250,.4],[300,.5]])tanne(x,GR-16,k1,'#4f7a66');
 haus(340,104,58,'#a8744c',{y:GR-14,dach:'#7a4c40',dh:44,fe:[3,1],tuer:'#5a382f',tx:.5,walm:.5});for(let i=0;i<5;i++){c.fillStyle='rgba(60,30,30,.22)';c.fillRect(340,GR-66+i*11,104,1.4)}for(const x of[348,386,424]){pkt(x+4,GR-34,3,'#d8503c');pkt(x+10,GR-35,3,'#f0e0c8')}erde('wiese',{h:18});
 /* Wimpelkette */c.strokeStyle='#6a4a44';c.lineWidth=1.2;c.beginPath();c.moveTo(-6,66);c.quadraticCurveTo(156,126,318,72);c.quadraticCurveTo(404,108,490,58);c.stroke();for(let i=0;i<19;i++){const x=6+i*26,q=x<318?(x+6)/324:(x-318)/172,y=x<318?(1-q)*(1-q)*66+2*q*(1-q)*126+q*q*72:(1-q)*(1-q)*72+2*q*(1-q)*108+q*q*58;vl([[x-5,y],[x+5,y],[x,y+12]],['#c0503c','#f0dfae','#4f7f86'][i%3],.15)}kst(315,70,5,GR-84,'#8a5a40',1,.3)},
Z(t){const u=.3,an=ein(t,8,.5),s=t/u,ta=s/3;
 kst(26,GR-34,62,5,'#8a5a40',1,.4);for(const x of[32,78])kst(x,GR-29,5,29,'#7a4c38',1,.3);const kl=sitzt(pers(52,'m9','#4f6f5c',{hose:'#6a4a3c'}),34);hut(kl,'#3f5a4c');blaestHolz(kl,t,{an,v:9});musiker(kl,'the clarinettist','der Klarinettist');
 const ba=pers(436,'m2','#8a5c48',{dir:-1,hose:'#4a4660'});weste(ba,'#d8c8a0');spieltBass(ba,t,{an,v:PI/u/1.5});musiker(ba,'the bass player','der Bassgeiger');
 /* Takt 0,1 wiegen; 2,3 sie dreht sich unter dem Arm; 4,5 wiegen; 6,7 drehen */
 const dr=k(t,6*u,0,7.4*u,1,11*u,1,12*u,0)+k(t,18*u,0,19.4*u,1,23*u,1,24*u,0),wi=(1-dr)*an,sw=10*sin(ta*PI)*wi,he=i=>2.4*Math.abs(sin((s/3+i*.04)*PI*3))*an,X=238+sw*.9,xm=X-31,xf=X+31-9*dr,dz=t/(.16),di=dr>.5?(Math.floor(dz)%2?1:-1):-1,hxx=mix(X,xf-5,dr),hyy=mix(GR-98,GR-186,dr);
 const fu=(f,p)=>{const q=(s/3+p)*PI;f.p.ay=Math.max(0,sin(q*3))*9*an;f.p.by=Math.max(0,-sin(q*3))*9*an;f.p.ax=10+6*sin(q)*wi;f.p.bx=-8+6*sin(q)*wi;return f};
 const m=fu(pers(xm,'m6','#e8dcc4',{hose:'#6a4a3c',sl:22}),0);m.hoch=SCHNITT_luft(he(0));m.p.hip=107;const fr=fu(pers(xf,'f6','#c2301f',{dir:di,sl:44}),.5);fr.hoch=SCHNITT_luft(he(1));
 const weA=dr>.5?6*sin(t*20):0;
 greift(m,hxx,hyy,0,1,2);greift(m,mix(hxx,xm+20,dr),mix(hyy+12,GR-92,dr),1,1,2);if(dr>.5){greift(fr,hxx,hyy,0,1,2);greift(fr,xf+di*13,GR-94,1,1)}else{greift(fr,hxx+1,hyy+1,0,1,2);greift(fr,mix(hxx,xf-16,dr),hyy+13+70*dr*0,1,1,2)}
 weste(m,'#4f6f5c',{tuch:0});weitrock(fr,'#c2301f',26+9*dr,{y:44,sw:sw*.5+weA,saum:'#f0dfae',schuerze:'#fff6e0'});
 musiker(m,'the dancer','der Tänzer');musiker(fr,'the dancer','die Tänzerin')}};
const SCHNITT_luft=v=>v;

/* schatten: Lampe hinter dem Tuch, Kinder spielen Schatten */
SZ.schatten={dauer:7,alt:'Ein helles Tuch ist gespannt. Dahinter leuchtet eine rote Lampe, und zwei Kinder werfen ihre Schatten auf das Tuch: Einer geigt, einer hört zu. Davor sitzen Zuschauer.',L:[240,300,.34,'#ffc890'],zoom:[1.06,240,250],
B(){raum({w:['#5f5878','#4a4666'],m:['bretter','rgba(20,14,40,.2)'],b:['#7a5648','#3a2838'],amb:'#565a88',q:[[240,120,300,'#ffb890',.95]],d(){for(const s of[-1,1]){const x=s<0?0:W;vorhang(x-(s<0?10:64),0,74,GR-6,'#7a3444',s<0?1:-1)}}});
 for(const x of[92,384]){kst(x,18,6,GR-20,'#8a5a40',1,.5);kst(x-12,GR-5,30,6,'#8a5a40',1,.3)}li([[92,26],[390,26]],'#d8c8a8',2);},
Z(t){const x=102,y=28,w=278,h=GR-46,an=ein(t,7,.6);
 c.save();const T1=P2(p=>{p.moveTo(x,y);for(let i=1;i<=6;i++)p.quadraticCurveTo(x+(i-.5)*w/6,y+5,x+i*w/6,y);p.lineTo(x+w+1.2*sin(t*1.1),y+h);p.quadraticCurveTo(x+w*.7,y+h+5,x+w*.4,y+h);p.quadraticCurveTo(x+w*.2,y+h-3,x-1.2*sin(t*1.1),y+h);p.closePath()});schein(240,120,250,'#ffb07a',.28);lage(T1,rad(240,GR-96,220,[0,'#fff0c4'],[.1,'#ffd49a'],[.24,'#f2a06c'],[.6,'#d8806a'],[1,'#a86672']),.8);c.clip(T1);
 /* die Lampe hinter dem Tuch */schein(240,GR-96,64,'#fff6d8',.9);pkt(240,GR-96,11,'#fffdf0');for(let i=0;i<12;i++){const a=i*PI/6+.1;c.strokeStyle=`rgba(194,48,31,${.34+.08*sin(t*2+i)})`;c.lineWidth=3;c.beginPath();c.moveTo(240+20*cos(a),GR-96+20*sin(a));c.lineTo(240+34*cos(a),GR-96+34*sin(a));c.stroke()}
 alsSchatten(()=>{kst(238,GR-84,4,70,'#000000',0,0);const g=pers(160,'k20','#1b1530',{k:.86,sl:50});spieltViol(g,t,{an,v:4.6});mensch(g);const z=pers(322,'k23','#1b1530',{k:.86,dir:-1,hose:'#1b1530',sl:28});z.p.nod=.05+.1*sin(t*2.1)*an;z.p.lean=.04+.03*sin(t*2.1)*an;greift(z,296,GR-118-3*sin(t*2.1)*an,0,cl(t/1.2)*.999);greift(z,302,GR-112,1,cl(t/1.2)*.999);mensch(z)},'#2c1430',.93,1.4);
 for(let i=1;i<6;i++){const X=x+i*w/6;c.strokeStyle='rgba(120,40,50,.13)';c.lineWidth=5;c.beginPath();c.moveTo(X,y);c.quadraticCurveTo(X+5*sin(i+t*.8),y+h*.5,X+2,y+h);c.stroke()}c.restore();
 for(let i=0;i<=6;i++)kst(x+i*w/6-2,y-6,4,11,'#e8d0a0',1,.15);n('the cloth','das Tuch',x,y,w,h);n('the shadow','der Schatten mit der Geige',128,GR-172,76,150);n('the shadow','der Schatten, der zuhört',286,GR-172,66,150);n('the lamp','die Lampe',222,GR-116,36,40);
 publikum(GR-8,.92,[[56,'zopf','#4f5a80'],[132,'','#6a4a68'],[208,'locken','#4a6674'],[286,'dutt','#6a5a50'],[360,'lang','#54507a'],[430,'','#4f6a66']],t,{an});n('the audience','die Zuschauer',20,GR-52,440,60)}};

window.MUSZ={SZ,malen,treffer,W,H};
};
