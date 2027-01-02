/* Bausteine für Szenen: franzlp7. Gebaut aus schule-quellen mit franzoesisch/lernpfade/szene/einbau_lp.py, hier nichts ändern. */
window.SZENE_FRANZLP7=function(){
/* ================= Bausteine ab Klasse 13 ================= */
/* Wegweiser: Pfahl bei x, Schilder L=[[Text,Farbe,Seite 1 rechts/-1 links],…] von oben nach unten */
const wegweiserF=(x,h,L,o={})=>{const b=o.b||86,y0=o.y||GR;kst(x-3.4,y0-h,6.8,h,'#8a5f48',1,.5);kug(x,y0-h-2,5,'#8a5f48',.3);L.forEach(([s,F,d],i)=>{const y=y0-h+8+i*25;lage(P2(p=>{p.moveTo(x-d*12,y);p.lineTo(x+d*(b-10),y);p.lineTo(x+d*b,y+9.5);p.lineTo(x+d*(b-10),y+19);p.lineTo(x-d*12,y+19);p.closePath()}),seite(F,Math.min(x-d*12,x+d*b),b),.6);wort(s,x+d*(b-18)/2,y+13.8,12,'#fffaf0',{b:700})})};
/* Kühlturm mit oder ohne Dampf */
const kuehlturmF=(x,y,k1,an,F='#c8c2c8')=>mitte(x,y,0,()=>{if(an)for(const[a,b,r]of[[2,-66,11],[10,-78,13],[24,-88,15],[40,-96,14]])pkt(a,b,r,'rgba(250,250,252,.82)');lage(P2(p=>{p.moveTo(-26,0);p.quadraticCurveTo(-13,-30,-16,-58);p.lineTo(16,-58);p.quadraticCurveTo(13,-30,26,0);p.closePath()}),seite(F,-26,52),.5);c.fillStyle=mc(F,'#2a1c48',.3);c.beginPath();c.ellipse(0,-58,16,2.6,0,0,7);c.fill()},k1);
/* Windrad, a Drehwinkel */
const windradF=(x,y,h,a,F='#f2f0ec')=>{vl([[x-h*.028,y],[x+h*.028,y],[x+h*.014,y-h],[x-h*.014,y-h]],F,.4);for(let i=0;i<3;i++)mitte(x,y-h,a+i*2.0944,()=>{vl([[-h*.02,0],[h*.02,0],[h*.008,-h*.5],[-h*.004,-h*.5]],F,.3)});pkt(x,y-h,h*.03,mc(F,'#2a1c48',.2))};
/* Strommast */
const mastF=(x,y,h,F='#8a8ca4')=>{li([[x-h*.13,y],[x-h*.03,y-h*.7],[x,y-h],[x+h*.03,y-h*.7],[x+h*.13,y]],F,1.5);for(let i=0;i<4;i++){const a=i*.2,b=a+.2,u=q=>h*(.13-.14*q);li([[x-u(a),y-h*a],[x+u(b),y-h*b]],F,1);li([[x+u(a),y-h*a],[x-u(b),y-h*b]],F,1)}for(const[q,w]of[[.66,.24],[.82,.18]])li([[x-h*w,y-h*q],[x+h*w,y-h*q]],F,1.5)};
/* Senegalesische Fahne */
fahneS.sn=(w,h)=>{['#3f8f5c','#f0d060','#c0443c'].forEach((F,i)=>{c.fillStyle=F;c.fillRect(w*i/3,0,w/3+.6,h)});c.fillStyle='#3f8f5c';c.beginPath();for(let j=0;j<10;j++){const b=j*Math.PI/5,R=(j%2?.07:.17)*w;c[j?'lineTo':'moveTo'](w/2+R*Math.sin(b),h/2-R*Math.cos(b))}c.fill()};
/* Amtsgebäude mit Arkaden und Fahne, für Gedanken */
const palaisF=(x,y,k1,fl)=>mitte(x,y,0,()=>{kst(-42,-34,84,34,'#f0dcb8',0,.5);kst(-45,-38,90,5,'#fff6e2',0,.3);for(let i=0;i<5;i++){c.fillStyle='#8a6a68';c.fill(bogenT(-32+i*16,0,5,17));kst(-35.5+i*16,-31,7,8,'#7f9ab0',0,.2)}li([[0,-38],[0,-66]],'#6a5060',1.8);c.save();c.translate(0,-66);fahneS[fl](24,15);c.restore()},k1);
/* Globus auf dem Tisch */
const globeP=(x,y,k1)=>mitte(x,y,0,()=>{kst(-9,-3,18,3,'#7a5240',1,.2);kst(-1.4,-9,2.8,7,'#7a5240',0,.1);c.strokeStyle='#c9a04c';c.lineWidth=2;c.beginPath();c.arc(0,-24,17,-1.9,1.5);c.stroke();kug(0,-24,14,'#6f9fbc',.4);c.save();c.beginPath();c.arc(0,-24,14,0,7);c.clip();c.fillStyle='#8fae6c';for(const[a,b,r,s]of[[-6,-30,6,5],[5,-26,5,7],[-3,-17,5,4],[9,-15,4,3]]){c.beginPath();c.ellipse(a,b,r,s,.4,0,7);c.fill()}c.restore()},k1);

};
