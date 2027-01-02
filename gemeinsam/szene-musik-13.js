/* Musik: Szenen, selbst gezeichnet. Gebaut aus schule-quellen musik/szene, hier nichts ändern. */
window.SZENE_MUSIK_13=function(){
/* ================= Musik 13: eine Szene ================= */
/* klangflaeche: viele Stimmen werden eine Wolke */
SZ.klangflaeche={dauer:8,u:1,alt:'Viele Musiker stehen dicht nebeneinander. Über ihnen verschmelzen feine Linien zu einer breiten roten Klangwolke.',ton:[{n:'c4+cis4+d4+dis4+e4+f4:8',i:'geige',v:.4},{n:'-:2 fis4+g4+gis4+a4:6',i:'chor',v:.4}],L:[240,420,.55,'#ffc8a8'],zoom:[1.02,240,258],
B(){c.fillStyle=lin(0,0,0,GR,[0,'#262447'],[.6,'#3f3a66'],[1,'#5a4a70']);c.fillRect(-20,-20,W+40,GR+20);vorhang(-14,-8,58,GR-4,'#4a3a66');vorhang(W-44,-8,58,GR-4,'#4a3a66');dielen('#8a6c74','#4a3650');podest(40,GR-26,400,30,'#6f5464')},
Z(t){const an=ein(t,8,.7),q=.42+.58*k(t,0,0,2.4,.8,7,1,8,.55),T=t;
 const M=[[62,'m4',26,1],[108,'f2',26,1],[154,'m11',26,1],[200,'f8',26,1],[284,'m9',26,-1],[330,'f6',26,-1],[376,'m2',26,-1],[422,'f4',26,-1],[84,'f9',0,1],[138,'m6',0,1],[192,'f3',0,1],[292,'m17',0,-1],[346,'f7',0,-1],[400,'m14',0,-1]],F=['#5f6a92','#7a5c80','#56788a','#7c6a72'],A=[];
 /* Wolke zuerst */const wy=x=>66+10*sin(x*.021+T*.35)+5*sin(x*.05-T*.5),br=x=>(20+10*sin(x*.017-T*.3))*q;c.save();for(const[z,a]of[[1.7,.16],[1.25,.24],[.85,.34],[.45,.4]]){c.fillStyle=`rgba(${z>1?'200,60,50':'226,70,48'},${a*q})`;c.beginPath();for(let x=-16;x<=W+16;x+=8)c[x===-16?'moveTo':'lineTo'](x,wy(x)-Math.max(0,br(x))*z);for(let x=W+16;x>=-16;x-=8)c.lineTo(x,wy(x)+Math.max(0,br(x))*z*.9);c.fill()}schein(240,66,200,'#ff8a60',.3*q);
 /* feine Linien in der Wolke */c.lineCap='round';for(let i=0;i<15;i++){const o=(i-7)/7;c.strokeStyle=i%3?`rgba(255,${170+i*3},${140+i*4},${.5*q})`:`rgba(255,236,214,${.6*q})`;c.lineWidth=i%4?.9:1.5;c.beginPath();for(let x=-16;x<=W+16;x+=7)c[x===-16?'moveTo':'lineTo'](x,wy(x)+o*br(x)*1.25+1.6*sin(x*.06+i*1.9+T*1.6)*an);c.stroke()}c.restore();n('the cloud of sound','die Klangwolke',40,30,400,74);
 M.forEach(([x,kp,y,d],i)=>{const k1=y?.6:.7,f=pers(x,kp,F[i%4],{dir:d,k:k1,hose:kp[0]==='m'?'#2e2a46':0,sl:kp[0]==='m'?34:64,hoch:y});if(i===8)LIN(0,8);if(i%5===3){blaestHolz(f,t,{an:an*.6,v:1.3+i*.05})}else spieltViol(f,t+i*.37,{an:an*.8,v:1.5+(i%4)*.17,nod:.08});male(f)});LIN(8,14);n('the musicians','die Musiker',50,GR-130,390,130);
 function LIN(a,e){for(let i=a;i<e;i++){const[x,,y,d]=M[i],X=x+d*20,Y=GR-y-(y?104:118),Z=wy(X)+Math.max(4,br(X));c.strokeStyle=`rgba(255,${190-i*4},${160-i*3},${.75*q})`;c.lineWidth=1.1;c.beginPath();c.moveTo(X,Y);c.bezierCurveTo(X+6*sin(T*1.2+i)*an,Y-16,X-d*10+5*sin(T+i)*an,Z+22,240+(X-240)*.94,Z-4);c.stroke()}}}};

window.MUSZ={SZ,malen,treffer,W,H};
};
