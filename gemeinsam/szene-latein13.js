/* Bausteine für Szenen: latein13. Gebaut aus schule-quellen mit gemeinsam/szene/werkzeug/bau_lp.py, hier nichts ändern. */
window.SZENE_LATEIN13=function(){
/* Bausteine für die Latein-Lernpfade der Klasse 13 (gemeinsam/szene-latein13.js) */
/* Papyrusblatt zwischen zwei Stäben */
const blattR=(x,y,w,h,o={})=>{lage(P2(p=>p.rect(x,y,w,h)),lin(x,0,x+w,0,[0,'#e0cc9c'],[.08,'#f8efd6'],[.92,'#f8efd6'],[1,'#dcc692']),.6);for(const X of[x-6,x+w-6]){kst(X,y-9,12,h+18,'#9a6444',5,.5);for(const Y of[y-13,y+h+5])kst(X+2,Y,8,8,'#6a4434',3,.3)}};
/* Kleiner Soldat in richtigen Verhältnissen */
const miniK=(x,y,s,kp,F,la,de,o={})=>{c.save();c.translate(x,y);c.scale(s,s);c.translate(-240,-GR);krieger(240,kp,F,'','',{k:.84,z:0,...o});c.restore();if(la)n(la,de,x-16*s-6,y-170*s,32*s+12,172*s)};
const miniW=(x,y,s,kp,F,la,de,o={},z)=>{c.save();c.translate(x,y);c.scale(s,s);c.translate(-240,-GR);wer(240,kp,F,'','',{k:.84,z:0,...o});if(z)z();c.restore();if(la)n(la,de,x-16*s-6,y-170*s,32*s+12,172*s)};
/* Brennendes Troja hinter der Mauer: von x0 bis x1, Fuß y */
const trojaB=(x0,x1,y,t,k=1)=>{c.fillStyle=rad((x0+x1)/2,y-60,150*k,[0,'rgba(255,120,60,.75)'],[1,'rgba(255,120,60,0)']);c.fillRect(x0-120,y-220,x1-x0+240,222);for(let i=0;i<6;i++){const q=(t*.07+i/6)%1,x=x0+20+i*(x1-x0)/6-q*40;c.fillStyle=`rgba(40,24,50,${.38*Math.sin(q*3.14)})`;c.beginPath();c.arc(x,y-90*k-q*80,(14+q*24)*k,0,7);c.fill()}const w=(x1-x0)/3;[['#6a4a50',46],['#7a5450',66],['#6a4a50',40]].forEach(([f,h],i)=>brennt(x0+4+i*w,y-52*k,w*.86,h*k,f,t+i*2,k*(.85+.2*(i%2))));mauerZ(x0-4,x1+6,y,64*k,'#a8806c',{s:10*k,d:11});kst((x0+x1)/2-22*k,y-90*k,44*k,90*k,'#b08a74',0,.6);mauerZ((x0+x1)/2-25*k,(x0+x1)/2+25*k,y-86*k,8*k,'#b08a74',{s:8*k,d:9});c.fillStyle='#2a1a30';c.fill(bogenT((x0+x1)/2,y,12*k,50*k))};
/* Weltkugel als Zeichen des Staates */
const globL=(x,y,r)=>{schein(x,y,r*2.4,'#ffe08a',.5);kug(x,y,r,'#e8b83a',.6);c.strokeStyle='rgba(120,70,20,.55)';c.lineWidth=1.3;for(const q of[.35,.8]){c.beginPath();c.ellipse(x,y,r*q,r,0,0,7);c.stroke()}li([[x-r,y],[x+r,y]],'rgba(120,70,20,.55)',1.3)};
/* Bronzetafel zwischen zwei Pfeilern */
const bronzeL=(x,y,w,h)=>{for(const X of[x-w/2-26,x+w/2+4])kst(X,y-16,22,GR+6-y+16,'#e8dece',1,.8);kst(x-w/2-32,y-26,w+64,14,'#f0e8da',1,.6);kst(x-w/2-32,GR-2,w+64,12,'#d8ccba',1,.5);kst(x-w/2,y,w,h,'#9a6c38',2,1);kst(x-w/2+7,y+7,w-14,h-14,lin(x-w/2,y,x+w/2,y+h,[0,'#b88a4a'],[.5,'#8f6230'],[1,'#a87a40']),1,.3);for(const[a,b]of[[5,5],[w-5,5],[5,h-5],[w-5,h-5]])pkt(x-w/2+a,y+b,2.4,'#f0d08a')};

};
