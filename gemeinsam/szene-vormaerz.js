/* Bausteine für Szenen: vormaerz. Gebaut aus schule-quellen mit gemeinsam/szene/werkzeug/bau_lp.py, hier nichts ändern. */
window.SZENE_VORMAERZ=function(){
/* ================= Bausteine 1815 bis 1850: Gehrock, Zylinder, Glockenrock, Studenten, Fahnen ================= */
/* Gehrock mit Stehkragen, Halstuch, Weste und Knöpfen */
const gehrock=(f,o={})=>dazu(f,()=>{const g=f.k,y=GR-f.hoch+(f.sitzt||0);c.save();c.translate(f.x,y);c.scale(g*f.dir,g);lage(P2(p=>{p.moveTo(3,-168);p.lineTo(13,-165);p.quadraticCurveTo(17,-146,14,-120);p.lineTo(7,-122);p.quadraticCurveTo(6,-146,3,-168);p.closePath()}),o.weste||'#e8dcc4',.3);lage(P2(p=>{p.moveTo(1,-169);p.lineTo(13,-166);p.lineTo(13,-158);p.lineTo(3,-160);p.closePath()}),'#fffaf0',.3);vl([[9,-160],[16,-164],[16,-154]],o.tuch||'#3a3050',.2);li([[2,-166],[-3,-150],[7,-122]],o.revers||'rgba(255,240,220,.3)',2.4);for(let i=0;i<3;i++)pkt(10.6,-148+i*9,1.3,'#d9a840');if(!f.sitzt){for(let i=0;i<2;i++)pkt(9,-113+i*10,1.5,'#e6c878')}c.restore()});
/* Zylinderhut */
const zylinder=(f,F='#332e48')=>{const A=f.amKopf;f.amKopf=()=>{if(A)A();lage(P2(p=>{p.moveTo(-17,-46);p.lineTo(-19,-78);p.quadraticCurveTo(-1,-83,17,-78);p.lineTo(14,-46);p.closePath()}),lin(-19,0,17,0,[0,mc(F,'#fff0dc',.22)],[.5,F],[1,mc(F,'#120a24',.3)]),.5);kst(-17.6,-54,32,6,mc(F,'#fff0dc',.35),.5,.2);lage(P2(p=>p.ellipse(-2,-46,26,4.6,.03,0,7)),mc(F,'#fff0dc',.12),.4)};return f};
/* Herr um 1830; o.zyl Zylinder */
const herr19=(x,kp,F,o={})=>{const f=mann(x,kp,F,{hose:o.hose||'#8a8494',k:.8,...o});gehrock(f,o);if(o.zyl)zylinder(f,o.zyl===1?undefined:o.zyl);return f};
/* Dame um 1830: Glockenrock, weißer Kragen, Gürtel */
const dame19=(x,kp,F,o={})=>{const f=frau(x,kp,F,{k:.76,...o});reifrock(f,F,mc(F,'#fff0dc',.45));dazu(f,()=>{const g=f.k,y=GR-f.hoch;c.save();c.translate(f.x,y);c.scale(g*f.dir,g);lage(P2(p=>{p.moveTo(-13,-158);p.quadraticCurveTo(0,-170,13,-160);p.quadraticCurveTo(17,-148,11,-144);p.quadraticCurveTo(0,-152,-12,-142);p.closePath()}),'#fbf4e6',.4);kst(-11,-111,22,5,mc(F,'#2a1040',.4),1,.2);c.restore()});return f};
/* schwarz-rot-goldene Fahne */
const srgF=(x,y,w,h,t,d=1)=>{for(const[i,F]of[[0,'#2a2230'],[1,'#d0303c'],[2,'#f2b92e']]){const s=u=>3.4*Math.sin(t*2.3-u*5)*u,a=y+h*i/3,b=y+h*(i+1)/3;c.fillStyle=F;c.beginPath();c.moveTo(x,a);c.bezierCurveTo(x+d*w*.33,a+s(.33)*1.5,x+d*w*.66,a+s(.66)*1.2,x+d*w,a+s(1));c.lineTo(x+d*w,b+s(1));c.bezierCurveTo(x+d*w*.66,b+s(.66)*1.2,x+d*w*.33,b+s(.33)*1.5,x,b);c.closePath();c.fill()}};
/* Fahnenstange mit Fahne in der Hand von f: Fuß (x,y), Höhe h */
const fahneT=(f,hx,hy,h,w,t,d)=>{greift(f,hx,hy,0,1);f.zuA=1;dazu(f,()=>{li([[hx,hy+16],[hx,hy-h]],'#8a5f42',2.6);kug(hx,hy-h-2,2.6,'#e0b04a',.2);srgF(hx,hy-h+1,w,w*.64,t,d)})};
/* Student im schwarzen Rock mit Barett und Schärpe */
const student19=(x,kp,o={})=>{const f=herr19(x,kp,o.F||'#383250',{weste:'#f2e8d4',hose:'#b8b0a8',...o});dazu(f,()=>{const g=f.k,y=GR-f.hoch+(f.sitzt||0);c.save();c.translate(f.x,y);c.scale(g*f.dir,g);for(const[i,F]of[[0,'#1f1a28'],[1,'#d0303c'],[2,'#f2b92e']])li([[-13+i*3.4,-158-i*.6],[10+i*2.4,-98-i*2.6]],F,3.6);c.restore()});const A=f.amKopf;f.amKopf=()=>{if(A)A();lage(P2(p=>{p.moveTo(-20,-42);p.bezierCurveTo(-32,-50,-24,-62,-4,-62);p.bezierCurveTo(14,-62,24,-56,16,-43);p.closePath()}),'#2c2640',.5);kst(-20,-45,36,4.6,'#d0303c',1,.2);c.fillStyle='#f4ecdc';c.beginPath();c.ellipse(-16,-62,12,3.6,-.6,0,7);c.fill()};return f};
/* Pickelhaube auf dem Kopf, und lose: pickelL(x,y,k) */
const pickelF=()=>{lage(P2(p=>{p.moveTo(-21,-32);p.bezierCurveTo(-25,-58,18,-62,17,-36);p.lineTo(24,-33);p.lineTo(16,-31);p.lineTo(-18,-28);p.quadraticCurveTo(-25,-26,-21,-32);p.closePath()}),'#332c44',.5);kst(-5,-60,8,5,'#e0b04a',1,.2);vl([[-3.6,-60],[-1,-76],[1.8,-60]],'#f0c860',.2);kug(9,-44,5,'#e0b04a',.3);li([[-20,-31],[16,-32.6]],'#e0b04a',1.6)};
const pickelH=f=>{const A=f.amKopf;f.amKopf=()=>{if(A)A();pickelF()};return f};
const pickelL=(x,y,k=1)=>mitte(x,y,0,()=>{c.translate(2,31);pickelF()},k);
/* preußischer Soldat im blauen Rock */
const soldP=(x,kp,o={})=>{const f=mann(x,kp,o.F||'#3f5488',{hose:'#d8d4d0',k:.72,...o});dazu(f,()=>{const y=GR-f.hoch;c.save();c.translate(f.x,y);c.scale(f.k*f.dir,f.k);kst(0,-166,13,7,'#c8303a',2,.3);for(let i=0;i<5;i++)pkt(12,-150+i*11,1.5,'#e0b04a');li([[-12,-156],[13,-106]],'#f4efe4',3.6);c.restore()});pickelH(f);return f};
/* bürgerliches Stadthaus: x links, y unten */
const stadtH=(x,y,w,h,F,o={})=>{kst(x,y-h,w,h,F,0,.6);const D=o.dach||'#8a5a5a';lage(P2(p=>{p.moveTo(x-3,y-h+1);p.lineTo(x+w*.14,y-h-h*.24);p.lineTo(x+w*.86,y-h-h*.24);p.lineTo(x+w+3,y-h+1);p.closePath()}),D,.5);const n=Math.max(2,Math.round(w/20)),m=Math.max(2,Math.round(h/30)),d=w/n;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=x+d*(i+.5)-4.4,b=y-h+9+j*(h-12)/m;if(j===m-1&&i===Math.floor(n/2)){kst(a-1,y-22,10.8,22,'#6a4a44',1,.2);continue}kst(a-1.4,b-1.4,11.6,15.6,mc(F,'#fff6e4',.5),.6,.2);c.fillStyle=(i*5+j*3+Math.round(x))%4===0?'#ffd98a':'#5a6488';c.fillRect(a,b,8.8,12.8);li([[a+4.4,b],[a+4.4,b+12.8]],mc(F,'#fff6e4',.4),1)}};
/* Schlossruine von Hambach auf dem Berg: (x,y) Mitte unten */
const hambach=(x,y,k,t)=>mitte(x,y,0,()=>{const S='#b89a86';kst(-46,-44,92,44,S,0,.8);stein(-46,-44,92,44,S,3,{g:8,s:0});kst(-58,-66,24,66,mc(S,'#fff0dc',.12),0,.7);zinne(-58,-34,-66,mc(S,'#fff0dc',.12),5);kst(28,-58,26,58,mc(S,'#3a2850',.1),0,.7);for(const[a,b]of[[30,-64],[42,-60]])kst(a,b,8,8,mc(S,'#3a2850',.1),0,.3);for(const q of[-24,-6,12])for(const r of[-34,-16]){c.fillStyle='#4a3a58';c.fill(bogenT(q+4,r+10,3.4,8))}for(const r of[-52,-32,-14]){c.fillStyle='#4a3a58';c.fillRect(-48,r,4,8)}li([[-46,-66],[-46,-104]],'#7a5038',2.4);srgF(-46,-103,30,19,t,1)},k);

};
