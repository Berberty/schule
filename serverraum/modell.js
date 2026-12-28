// Nur Rechnung, ohne Bild: Warteschlangen, Kopien auf den Platten, Temperaturen im Raum, Notstrom, Abwärme. Einzeln prüfbar mit node test/modell.mjs
const { min, max, exp } = Math;

// ---------- Viele Anfragen: ein Verteiler, sechs Server ----------
export const DAUER = .9, PLATZ = 7, RUECKSTAU = 26;                              // Sekunden je Anfrage (Zeitlupe), Plätze vor jedem Server, Plätze vor dem Verteiler
export class Last {
  constructor() { this.rate = .8; this.teilen = false; this.an = Array(6).fill(true); this.warten = []; this.schlange = Array.from({ length: 6 }, () => []); this.nr = 0; this.takt = 0; this.fertig = 0; this.weg = 0; this.ereignis = []; }
  gesamt() { return this.warten.length + this.schlange.reduce((s, q) => s + max(0, q.length - 1), 0); }      // die vorderste wird gerade bearbeitet
  ziel() { const frei = [0, 1, 2, 3, 4, 5].filter(i => this.an[i] && (this.teilen || i === 2) && this.schlange[i].length < PLATZ); return frei.length ? frei.reduce((a, b) => this.schlange[b].length < this.schlange[a].length ? b : a) : -1; }
  schalte(i) { this.an[i] = !this.an[i]; if (!this.an[i]) this.warten.unshift(...this.schlange[i].splice(0).map(a => ({ ...a, rest: DAUER }))); }      // wer dort anstand, kommt zurück zum Verteiler
  schritt(dt) {
    this.ereignis.length = 0; this.takt += dt * this.rate; while (this.takt >= 1) { this.takt--; const a = { nr: this.nr++, rest: DAUER }; if (this.warten.length < RUECKSTAU) this.warten.push(a); else { this.weg++; this.ereignis.push(['weg', a.nr]); } }
    for (let i; this.warten.length && (i = this.ziel()) >= 0;) this.schlange[i].push(this.warten.shift());
    this.schlange.forEach((q, i) => { if (q.length && this.an[i] && (q[0].rest -= dt) <= 0) { this.fertig++; this.ereignis.push(['fertig', q.shift().nr, i]); } });
  }
}

// ---------- Vier Server, drei Platten je Server, ein Video in vier Stücken, jedes dreimal vorhanden ----------
export const KOPIE = 1.7;                                                       // Sekunden je Kopie (Zeitraffer)
export class Verbund {
  constructor() { this.s = [0, 1, 2, 3].map(s => ({ an: true, kabel: [true, true], platten: [0, 1, 2, 3].filter(p => p !== s).map(p => ({ drin: true, st: [p] })) })); this.jobs = []; this.stueck = 0; this.zeit = 0; this.stockt = false; }
  laeuft(s) { const q = this.s[s]; return q.an && (q.kabel[0] || q.kabel[1]); }
  kopien(p) { const o = []; this.s.forEach((q, s) => { if (this.laeuft(s)) q.platten.forEach((d, i) => { if (d.drin && d.st.includes(p)) o.push([s, i]); }); }); return o; }
  quelle(p) { const k = this.kopien(p); return k.length ? k[0] : null; }
  platte(s, d) { const q = this.s[s].platten[d]; q.drin = !q.drin; if (!q.drin) q.st = []; }                    // hinein kommt immer eine neue, leere Platte
  stecker(s, k) { this.s[s].kabel[k] = !this.s[s].kabel[k]; }
  schalter(s) { this.s[s].an = !this.s[s].an; }
  heil() { return [0, 1, 2, 3].every(p => this.kopien(p).length >= 3) && !this.jobs.length; }
  schritt(dt) {
    this.jobs = this.jobs.filter(j => { const da = (s, d) => this.laeuft(s) && this.s[s].platten[d].drin; if (!da(...j.von) || !da(...j.nach) || !this.s[j.von[0]].platten[j.von[1]].st.includes(j.p)) return false; if ((j.t += dt / KOPIE) < 1) return true; this.s[j.nach[0]].platten[j.nach[1]].st.push(j.p); return false; });
    for (let p = 0; p < 4; p++) {
      const k = this.kopien(p); if (k.length > 3) { const v = k.filter(([s, d]) => this.s[s].platten[d].st.length > 1).pop(); if (v) { const q = this.s[v[0]].platten[v[1]]; q.st = q.st.filter(x => x !== p); } continue; }      // überzählige Kopien verschwinden wieder
      if (!k.length || k.length + this.jobs.filter(j => j.p === p).length >= 3) continue;
      let ziel = null, voll = 9; for (let s = 0; s < 4; s++) { if (!this.laeuft(s) || k.some(q => q[0] === s) || this.jobs.some(j => j.p === p && j.nach[0] === s)) continue; this.s[s].platten.forEach((d, i) => { const n = d.st.length + this.jobs.filter(j => j.nach[0] === s && j.nach[1] === i).length; if (d.drin && n < 2 && n < voll) { voll = n; ziel = [s, i]; } }); }      // nie zwei gleiche Stücke in denselben Server
      if (ziel) this.jobs.push({ p, von: k[p % k.length], nach: ziel, t: 0 });
    }
    this.stockt = !this.quelle(this.stueck); if (!this.stockt && (this.zeit += dt) > 2.6) { this.zeit = 0; this.stueck = (this.stueck + 1) % 4; }
  }
}

// ---------- Luft im Raum ----------
export const KALT = 22, MEHR = 12, STUFEN = 9, AUS = 45;                          // Zuluft, Erwärmung im Server, Höhenstufen im Schrank, Abschalten (alles °C)
export const misch = (h, getrennt) => getrennt ? .02 : .56 * max(0, (h - .3) / .7) ** 1.3;      // Anteil warmer Luft, die vorne in Höhe h (0 unten, 1 oben) wieder angesaugt wird
export class Raum {
  constructor() { this.kuehlung = true; this.getrennt = false; this.zuluft = KALT; this.minuten = 0; this.tot = false; this.ein = Array.from({ length: STUFEN }, (_, i) => this.soll(i)); }
  soll(i) { const f = misch(i / (STUFEN - 1), this.getrennt); return this.zuluft + (this.tot ? 0 : f * MEHR / (1 - f)); }      // eingeschwungen: ein = zu + f · (aus − zu)
  schritt(dt) {                                                                 // dt in Sekunden am Bildschirm; ohne Kühlung laufen 20 Sekunden je Sekunde ab
    if (!this.kuehlung && !this.tot) { this.minuten += dt * 20 / 60; this.zuluft += dt * 20 * .125; if (this.ein[4] >= AUS) this.tot = true; }
    if (this.kuehlung) this.zuluft += (KALT - this.zuluft) * (1 - exp(-dt * .9)); this.ein = this.ein.map((t, i) => t + (this.soll(i) - t) * (1 - exp(-dt * 1.8)));
  }
  aus(i) { return this.ein[i] + (this.tot ? 0 : MEHR); }
}

// ---------- Notstrom ----------
export const START = 12, AKKU = 600;                                             // Sekunden bis der Generator übernimmt, Sekunden Vorrat im Akku
export class Notstrom {
  constructor() { this.netz = true; this.kaputt = false; this.akku = 1; this.t = 0; this.diesel = 0; }
  quelle() { return this.netz ? 'netz' : this.diesel >= 1 ? 'diesel' : this.akku > 0 ? 'akku' : null; }
  schritt(dt) {
    if (this.netz) { this.diesel = 0; this.akku = min(1, this.akku + dt * .12); this.t = 0; return; }
    const f = this.kaputt && this.t > START ? 45 : 1; if (this.quelle()) this.t += dt * f; if (!this.kaputt) this.diesel = min(1, max(0, (this.t - 2) / (START - 2))); if (this.diesel < 1) this.akku = max(0, this.akku - dt * f / AKKU); else this.akku = min(1, this.akku + dt * .02);
  }
}

// ---------- Abwärme und Schrankleistung ----------
export const WOHNUNG = 9.1;                                                      // Megawattstunden Wärme im Jahr: 70 m² mal 130 kWh
export const wohnungen = mw => mw * 8760 / WOHNUNG;
export const heizluefter = kw => kw / 2;
