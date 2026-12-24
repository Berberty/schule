// Flugphysik der S-IC-Stufe. Einheiten: SI. Höhe h = Weg des Triebwerksaustritts über der Ruhelage.
export const G=9.81, F_SL=33.6e6, F_VAC=38.7e6, MDOT=13100, M0=2.938e6, T_REL=0.3, A_CDA=28;
// Triebwerk 5 (Mitte) zuerst, dann gegenüberliegende Paare
export const IGN=[-6.4,-6.1,-5.85,-6.1,-5.85];
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const spool=(i,t)=>ss(.5,3.9,t-IGN[i]);      // Hochlauf, alle voll bei T-1,95 s
export const flame=(i,t)=>ss(0,.5,t-IGN[i])*.35+.65*spool(i,t);
export const pitchAt=t=>t<13?0:Math.min(.75,(t-13)*.0112);        // Neigeprogramm nach Osten (rad)
export const yawAt=t=>1.25*Math.PI/180*(ss(1.7,4,t)-ss(8,11,t));   // Ausweichmanöver weg vom Turm
export class Flug{
  constructor(){this.t=-20;this.m=M0;this.h=0;this.v=0;this.x=0;this.e=0;this.vx=0;this.ve=0;this.a=0;this.T=0;this.D=0;this.hold=0;this.support=M0*G;this.free=false;this.throttle=0;this.g=1;this.W=M0*G;this.hist=[]}
  step(dt){
    const s=this;s.t+=dt;let p=0;for(let i=0;i<5;i++)p+=spool(i,s.t)/5;
    const rho=1.2*Math.exp(-s.h/8000),pr=Math.exp(-s.h/7600);
    s.throttle=p;s.T=p*(F_VAC-(F_VAC-F_SL)*pr);s.m-=MDOT*p*dt;const W=s.m*G;s.W=W;
    if(!s.free){s.support=Math.max(0,W-s.T);s.hold=Math.max(0,s.T-W);if(s.t>=T_REL)s.free=true;s.a=0;s.g=1}
    if(s.free){
      // Zieh-Stifte bremsen das Losbrechen auf den ersten 15 cm
      const pin=s.h<.15?3.2e6*(1-s.h/.15):0;s.hold=pin;s.support=0;
      const V=Math.hypot(s.v,s.vx,s.ve);s.D=.5*rho*V*V*A_CDA;const th=pitchAt(s.t),ya=yawAt(s.t),F=(s.T-s.D-pin)/s.m;
      const az=F*Math.cos(th)*Math.cos(ya)-G,ax=F*Math.sin(ya),ae=F*Math.sin(th);
      s.v+=az*dt;s.vx+=ax*dt;s.ve+=ae*dt;s.h+=s.v*dt;s.x+=s.vx*dt;s.e+=s.ve*dt;s.a=Math.hypot(az,ax,ae)*Math.sign(az);s.g=F/G}
    return s}
  speed(){return Math.hypot(this.v,this.vx,this.ve)}
}
