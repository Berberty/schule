// Raketenlärm: Tiefbass, böiger Körper, hart übersteuertes Brüllen, Knattern aus steilen Druckstößen, dazu Zündschläge.
// Obertöne aus der Übersteuerung machen den Bass auch auf kleinen Lautsprechern hörbar. Schall läuft mit 340 m/s zur Kamera.
export class Ton{
  constructor(){this.on=true;this.laut=new Set()}
  start(){if(this.c)return;const C=window.AudioContext||window.webkitAudioContext;if(C)this.build(new C())}
  build(c){
    this.c=c;const sr=c.sampleRate,n=sr*6,R=Math.random;
    const buf=f=>{const b=c.createBuffer(2,n,sr);for(let q=0;q<2;q++){const d=b.getChannelData(q);f(d);const k=sr*.2|0;for(let i=0;i<k;i++){const w=i/k;d[n-k+i]=d[n-k+i]*(1-w)+d[i]*w}let m=0;for(let i=0;i<n;i++)m+=d[i]*d[i];m=.3/Math.sqrt(m/n);for(let i=0;i<n;i++)d[i]*=m}return b};
    // Böen: zufällige Hüllkurve mit 7 bis 28 Hz, das ist das Flattern in der Brust
    const gust=()=>{let a=1,b=1,k=0;return()=>{if(k--<=0){k=sr*(.018+R()*.06)|0;b=.25+Math.pow(R(),1.6)*2.1}a+=(b-a)*(b>a?.012:.0016);return a}};
    const sub=buf(d=>{let y=0;const g=gust();for(let i=0;i<n;i++){y=(y+(R()*2-1)*.03)*.9965;d[i]=y*(.6+.4*g())}});
    const roar=buf(d=>{let y=0,z=0;const g=gust();for(let i=0;i<n;i++){const w=R()*2-1;y=y*.975+w*.12;z=z*.86+w*.08;d[i]=(y+z*.8)*g()}});
    const crack=buf(d=>{let i=0;while(i<n){const burst=R()<.3,L=sr*(burst?.004+R()*.014:.001+R()*.005)|0,a=(burst?1.7:.5)*Math.pow(R(),1.8);for(let j=0;j<L&&i+j<n;j++)d[i+j]+=a*(1-2*j/L)*(R()*.3+.85);i+=sr*R()*(burst?.03:.006)|0}});
    const src=(b,dest,r=1)=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=r;s.connect(dest);s.start(0,R()*4);return s};
    const flt=(t,f,q=.7,gn)=>{const x=c.createBiquadFilter();x.type=t;x.frequency.value=f;x.Q.value=q;if(gn)x.gain.value=gn;return x},g=v=>{const x=c.createGain();x.gain.value=v;return x};
    const shape=(k,as=0)=>{const s=c.createWaveShaper(),cv=new Float32Array(4097);for(let i=0;i<4097;i++){const x=i/2048-1;cv[i]=Math.tanh(x*k+as)-Math.tanh(as)}s.curve=cv;s.oversample='2x';return s};
    this.mix=g(0);this.gc=g(1);this.rates=[1,1,.62,1];
    const gs=g(2.2),drive=g(2.6),dist=shape(3.2,.35),gd=g(.85),hp=flt('highpass',170);
    const s0=src(sub,gs),s1=src(roar,drive),s2=src(roar,drive,.62),s3=src(crack,hp);this.srcs=[s0,s1,s2,s3];
    gs.connect(this.mix);drive.connect(dist).connect(flt0()).connect(gd).connect(this.mix);function flt0(){return flt('lowpass',1500,.5)}
    hp.connect(this.gc).connect(this.mix);
    this.hit=g(1);   // Einzelereignisse
    const pk=flt('peaking',110,.8,7);this.air=flt('lowpass',12000,.5);const lim=c.createDynamicsCompressor();lim.threshold.value=-8;lim.ratio.value=6;lim.attack.value=.006;lim.release.value=.09;lim.knee.value=6;
    this.out=g(1);this.mix.connect(this.air);this.hit.connect(this.air);this.air.connect(pk).connect(shape(1.1)).connect(lim).connect(this.out);const post=g(1.25);this.out.connect(post).connect(shape(1.15)).connect(c.destination);
    this.wind=g(.035);const wf=flt('bandpass',900,.4);src(roar,wf);wf.connect(this.wind).connect(this.out);
    // Zündschlag und Stahlschlag als fertige Klänge
    const one=(T,f)=>{const m=sr*T|0,b=c.createBuffer(2,m,sr);for(let q=0;q<2;q++)f(b.getChannelData(q),m);return b};
    this.boom=one(2.2,(d,m)=>{let y=0,ph=0;for(let i=0;i<m;i++){const t=i/sr;y=y*.985+(R()*2-1)*.09;ph+=2*Math.PI*(28+75*Math.exp(-t*9))/sr;d[i]=(Math.sin(ph)*1.1*Math.exp(-t*2.6)+y*2.2*Math.exp(-t*3.2)+(R()*2-1)*1.2*Math.exp(-t*45))*Math.min(1,i/40)}});
    const F=[143,217,389,561,883,1310,1970,2740];this.clang=one(1.8,(d,m)=>{const p=F.map(()=>R()*6);for(let i=0;i<m;i++){const t=i/sr;let v=(R()*2-1)*Math.exp(-t*60);F.forEach((f,k)=>v+=Math.sin(2*Math.PI*f*t+p[k])*Math.exp(-t*(3+k*1.6))*.32);d[i]=v*Math.min(1,i/20)}})}
  event(kind,delay,vol,rate=1){const c=this.c;if(!c)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=this[kind];s.playbackRate.value=rate;g.gain.value=vol;s.connect(g).connect(this.hit);s.start(c.currentTime+Math.max(0,delay));this.laut.add(s);s.onended=()=>this.laut.delete(s)}
  // Zeit verstellt: Schläge, die noch unterwegs sind oder nachklingen, gehören nicht mehr dazu
  still(){for(const s of this.laut)try{s.stop()}catch(e){}this.laut.clear()}
  // p: Schub (0..1) zu der Zeit, als der jetzt eintreffende Schall entstand
  set(p,dist,speed,run,at){if(!this.c)return;const t=at??this.c.currentTime,s=(a,v,k=.04)=>a.setTargetAtTime(v,t,k);
    const near=Math.min(1,Math.pow(90/Math.max(90,dist),.42));s(this.mix.gain,run?Math.pow(p,.7)*(.07+.50*near):0);s(this.gc.gain,.75+.55*Math.min(1,dist/500));
    s(this.air.frequency,Math.max(700,14000*Math.exp(-dist/2400)));const r=Math.pow(speed,.45);this.srcs.forEach((q,i)=>s(q.playbackRate,this.rates[i]*r,.12));
    s(this.wind.gain,run?.035*(1-Math.min(1,p*3)):0);s(this.out.gain,this.on&&run?1:0,.05)}
}
