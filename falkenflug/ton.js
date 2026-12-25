// Wind und Flügelschlag, aus Rauschen gemacht. Lautstärke und Klang folgen dem Tempo in jedem Augenblick.
export function baueTon() {
  const A = new (window.AudioContext || window.webkitAudioContext)(), n = A.sampleRate * 4, b = A.createBuffer(2, n, A.sampleRate);
  for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let u = 0; for (let i = 0; i < n; i++) { u = .985 * u + (Math.random() * 2 - 1) * .17; d[i] = u + (Math.random() * 2 - 1) * .10; } const m = 4000; for (let i = 0; i < m; i++) { const w = i / m; d[i] = d[i] * w + d[n - m + i] * (1 - w); } }
  const aus = A.createGain(); aus.gain.value = 0; const kl = A.createDynamicsCompressor(); aus.connect(kl); kl.connect(A.destination);
  const zug = (typ, f, q) => { const s = A.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = 4 - 4000 / A.sampleRate; const g = A.createBiquadFilter(); g.type = typ; g.frequency.value = f; g.Q.value = q; const l = A.createGain(); l.gain.value = 0; s.connect(g); g.connect(l); l.connect(aus); s.start(0, Math.random() * 2); return {s, g, l}; };
  const tief = zug('lowpass', 300, .4), wind = zug('bandpass', 700, .7), zisch = zug('highpass', 3000, .3), flatter = zug('bandpass', 420, 1.1), schlag = zug('lowpass', 260, .6), setz = (p, x, t = .05) => p.setTargetAtTime(x, A.currentTime, t);
  let an = true;
  return {an: x => { an = x; }, start: () => A.resume(), stelle(z) { // z: v, last, flattern 0..1, t, tempo, laeuft
    const q = Math.min(1.2, z.v / 78), r = Math.max(.25, Math.pow(z.tempo, .45)); setz(aus.gain, an && z.laeuft ? .9 : 0, .08);
    setz(tief.l.gain, .10 + .75 * q * q); setz(tief.g.frequency, (120 + 520 * q) * r); setz(wind.l.gain, .05 + .85 * q ** 2.4); setz(wind.g.frequency, (260 + 1150 * q) * r); setz(zisch.l.gain, .22 * q ** 3.2); setz(zisch.g.frequency, 2600 * r);
    const zieh = Math.max(0, Math.min(1, (z.last - 1.6) / 4)); setz(flatter.l.gain, zieh * 1.6 * (.6 + .4 * Math.sin(z.t * 175)), .008); setz(flatter.g.frequency, 380 * r); setz(schlag.l.gain, z.flattern * 1.5 * Math.max(0, Math.sin(2 * Math.PI * 4.6 * z.t + .5)) ** 2, .02); }};
}
