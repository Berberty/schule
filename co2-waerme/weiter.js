// „Weiter“ ist in jedem Schritt von Anfang an zu sehen (Norbert, 02.01.2027: „man meint manchmal, dass es nicht weitergeht“).
// Grau: hier ist noch etwas zu tun, ein Tipp darauf lässt an der richtigen Stelle Ringe leuchten. Danach, oder nach zweimal Danebenliegen, heißt der Knopf „Zeig es mir“ und die Seite macht den Schritt sichtbar selbst.
// o: fertig() Schritt geschafft? · laeuft() spielt gerade etwas ab? · spule() sofort ans Ende davon · hilf(dt) ein Stück des Schritts selbst machen · hier() Stelle [x, y] oder nichts für den Regler · hilfe() false: kein „Zeig es mir“ · neu() Anzeige auffrischen
export class Weiter {
  constructor(o) { this.o = o; const r = this.ring = document.createElement('div'); r.id = 'hier'; r.hidden = true; r.setAttribute('aria-hidden', 'true'); r.innerHTML = '<i></i><i></i><i></i>'; document.body.append(r); this.neu(); }
  neu() { this.bereit = this.zeigt = false; this.daneben = this.phase = this.zeit = 0; this.pos = null; this.ring.hidden = true; }
  wort() { const { o } = this; return this.zeigt ? 'Schau zu' : o.laeuft?.() ? 'Gleich zum Ende' : this.bereit ? 'Zeig es mir' : 'Weiter'; }
  art() { const w = this.wort(); return w === 'Weiter' || w === 'Schau zu' ? 'grau' : 'rand'; }
  tipp() {
    const { o } = this; if (this.zeigt) return; if (o.laeuft?.()) o.spule(); else if (this.bereit) { this.zeigt = true; this.phase = this.zeit = 0; this.pos = null; } else { this.leuchte(); this.bereit = o.hilfe?.() ?? true; } o.neu();
  }
  verfehlt() { if (++this.daneben >= 2 && !this.zeigt) { this.bereit = this.o.hilfe?.() ?? true; this.o.neu(); } }
  halt() { if (this.zeigt) { this.zeigt = false; this.pos = null; this.o.neu(); } }                       // wer selbst zugreift, übernimmt wieder
  takt(dt) { if (!this.zeigt) return; if (this.o.fertig()) { this.zeigt = false; this.o.neu(); } else { this.zeit += dt; this.o.hilf(dt); } }
  // Regler nacheinander zu den Zielen schieben, ganze Breite in sek Sekunden. stelle(v) setzt den Wert. true, wenn alles angefahren ist
  fahr(dt, ziele, stelle, sek = 5) { const e = document.getElementById('reg'); this.pos ??= +e.value; const z = ziele[this.phase]; if (z === undefined) return true; const d = (e.max - e.min) * dt / sek; this.pos = Math.abs(z - this.pos) <= d ? z : this.pos + Math.sign(z - this.pos) * d; if (this.pos === z) this.phase++; stelle(this.pos); return false; }
  leuchte(ort = this.o.hier?.()) {
    if (!ort) { const e = document.getElementById('reg'), r = e.getBoundingClientRect(); if (!r.width) return; ort = [r.left + 19 + (r.width - 38) * (e.value - e.min) / (e.max - e.min), r.top + r.height / 2]; }
    const g = this.ring; g.style.left = ort[0] + 'px'; g.style.top = ort[1] + 'px'; g.hidden = false; const n = this.lauf = (this.lauf || 0) + 1;
    [...g.children].forEach((i, k) => { i.getAnimations().forEach(a => a.cancel()); const a = i.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(1.5)', opacity: 0 }], { duration: 1200, delay: k * 400, iterations: 2, fill: 'backwards' }); if (k === 2) a.onfinish = () => { if (n === this.lauf) g.hidden = true; }; });
  }
}
