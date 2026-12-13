/* Bauauftrag in der Mathe-Stadt (Norbert 12.12.2026): Station für Station, je drei Bauabschnitte (Grundwissen, leicht, schwerer)
   mit je fünf Aufgaben; ab vier richtigen ist der Abschnitt geschafft. Jede richtige Aufgabe bringt einen sichtbaren Bauschritt.
   „Noch einmal“ zieht neue Zahlen. Gespeichert wird nichts: Der Stand der Jagd steht in der Adresse, der Stand im Abschnitt nur im Speicher. */
const AUFG = Object.fromEntries([[5, typeof AUFG5 !== 'undefined' ? AUFG5 : null], [6, typeof AUFG6 !== 'undefined' ? AUFG6 : null], [7, typeof AUFG7 !== 'undefined' ? AUFG7 : null], [8, typeof AUFG8 !== 'undefined' ? AUFG8 : null], [9, typeof AUFG9 !== 'undefined' ? AUFG9 : null], [10, typeof AUFG10 !== 'undefined' ? AUFG10 : null], [11, typeof AUFG11 !== 'undefined' ? AUFG11 : null], [12, typeof AUFG12 !== 'undefined' ? AUFG12 : null], [13, typeof AUFG13 !== 'undefined' ? AUFG13 : null]].filter(e => e[1]));
const BAUN = 5, BAUH = 4;
const BAU = { akt: null };
/* Auf Touchgeräten eigene kleine Zifferntasten statt der großen Handytastatur (Norbert 12.12.2026) */
const GROB = () => { try { return matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } };
const TASTEN = ['1', '2', '3', '4', '5', '±', '⌫', '6', '7', '8', '9', '0', ',', '/'];
const bildNr = (s, ok) => 6 * s + [0, 1, 2, 3, 4, 6][Math.min(5, ok)];
const zahlLesen = t => { const s = String(t).trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/[a-zA-ZäöüÄÖÜß²³€%°\/]+$/, '').replace(/,/g, '.');
  if (!s) return NaN; const m = /^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/.exec(s); if (m) return +m[2] === 0 ? NaN : +m[1] / +m[2]; return /^-?\d*\.?\d+$/.test(s) ? +s : NaN; };
const bauPasst = (A, v) => { const tol = a => A.tol != null ? A.tol : Number.isInteger(a) ? 1e-9 : .006, gl = (set, rel) => set.length === v.length && set.every((a, i) => Math.abs(v[i] - a) <= (rel ? Math.max(.011 * Math.abs(a), tol(a)) : tol(a)));
  return gl(A.a) || (A.alt || []).some(s => gl(s, 1)); };
const zeigZahl = (F, i) => { const a = F.a[i], d3 = Math.abs(a * 1000 - Math.round(a * 1000)) < 1e-6; if (Number.isInteger(a)) return AH.de(a);
  if (F.bruch) for (let n = 2; n <= 400; n++) { const z = Math.round(a * n); if (Math.abs(z / n - a) < 1e-9) return AH.fr(z, n) + (d3 ? ' = ' + AH.de(a) : ''); } return AH.de(Math.round(a * 1000) / 1000); };
function bauOeffnen(n, s) { BAU.akt = { n, s, k: 0, ok: 0, erg: [], auf: AUFG[S.k][n][s].map(g => g()), st: 'frage', ab: null }; document.body.classList.add('bau-offen'); bauZeig(); }
function bauZu() { BAU.akt = null; const o = document.getElementById('bau'); o.hidden = true; o.innerHTML = ''; document.body.classList.remove('bau-offen'); }
function bauZeig() {
  const A = BAU.akt, o = document.getElementById('bau'); if (!A) return; const J = AUF[S.k][A.n], art = J[1], K = KL[S.k], F = A.auf[A.k];
  const punkte = `<span class="bpk">${[0, 1, 2, 3, 4].map(i => `<i class="${i < A.erg.length ? (A.erg[i] ? 'ok' : 'no') : i === A.k && A.st !== 'ende' ? 'jetzt' : ''}"></i>`).join('')}</span><span class="bpt">${A.ok} richtig · nötig ${BAUH}</span>`;
  let h = `<div class="bk"><span class="buch" style="background:${K.farbe}">${BU[A.n]}</span><div><small>Bauabschnitt ${A.s + 1} von 3 · ${STU[art][A.s]} · ${AUFS[A.s]}</small><h2>${J[0]}</h2></div>`
    + `<button type="button" class="bx" id="bauzu" aria-label="Zurück zum Stadtplan">✕</button></div>`
    + `<div class="bbild">${bauBild(art, bildNr(A.s, A.ok), A.ab)}</div><div class="bp">${punkte}</div>`;
  if (A.st === 'ende') {
    const ok = A.ok >= BAUH;
    h += ok ? `<div class="bend ok"><b>${GESCH[art][1][A.s]}</b><span>${A.ok} von ${BAUN} richtig.</span></div>`
        + `<button type="button" class="btn" id="bauweiter">${A.s < 2 ? `Weiter: ${STU[art][A.s + 1]} →` : 'Baustelle fertig – zurück in die Stadt →'}</button>`
      : `<div class="bend no"><b>Der Abschnitt ist noch nicht geschafft.</b><span>${A.ok} von ${BAUN} richtig, nötig sind ${BAUH}. Mit neuen Zahlen klappt es.</span></div>`
        + `<button type="button" class="btn" id="baunoch">Noch einmal</button><button type="button" class="lk bstadt" id="bauzu2">Zum Stadtplan</button>`;
  } else {
    h += (A.k === 0 && A.st === 'frage' ? `<p class="bstory">${GESCH[art][0][A.s]}</p>` : '') + `<p class="bnr">Aufgabe ${A.k + 1} von ${BAUN}</p><div class="bq">${F.q.replace(/<\/i> = (−?[\d,]+)/g, '</i>&nbsp;=&nbsp;$1')}</div>`;
    const fb = A.st === 'fb', rich = fb && A.erg[A.k], g = GROB();
    if (F.t === 'z') h += `<div class="bin">${F.a.map((a, i) => `<label>${F.lab ? `<span>${F.lab[i]}</span>` : ''}<input type="text" inputmode="${g ? 'none' : F.bruch ? 'text' : 'decimal'}" autocomplete="off" spellcheck="false" data-f="${i}"${fb ? ' disabled' : ''} value="${fb ? (A.ein[i] || '').replace(/"/g, '&quot;') : ''}">${g ? '' : `<button type="button" class="bvz" data-vz="${i}" aria-label="Vorzeichen wechseln"${fb ? ' disabled' : ''}>±</button>`}${F.u ? `<span class="bu">${F.u}</span>` : ''}</label>`).join('')}</div>`
      + (F.bruch && !fb ? '<p class="bhin">Brüche mit Schrägstrich, z. B. 3/4.</p>' : '') + (g && !fb ? `<div class="btast" role="group" aria-label="Zifferntasten">${TASTEN.map(t => `<button type="button" data-t="${t}"${t === '⌫' ? ' aria-label="Löschen"' : t === '±' ? ' aria-label="Vorzeichen wechseln"' : ''}>${t}</button>`).join('')}</div>` : '');
    else h += `<div class="bopt${F.o.every(t => t.replace(/<[^>]+>/g, '').length <= 26) ? ' kurz' : ''}">${F.o.map((t, i) => `<button type="button" class="bo${fb ? (i === F.a ? ' richtig' : i === A.wahl ? ' falsch' : '') : ''}" data-o="${i}"${fb ? ' disabled' : ''}>${t}</button>`).join('')}</div>`;
    if (fb) h += `<div class="bfb ${rich ? 'ok' : 'no'}"><b>${rich ? 'Richtig!' : 'Leider nicht.'}</b>${!rich && F.t === 'z' ? ` Richtig ist: ${F.a.map((a, i) => (F.lab ? F.lab[i] + ' ' : '') + zeigZahl(F, i) + (F.u ? ' ' + F.u : '')).join(', ')}.` : ''}<span>${F.l.replace(/(^|[\s(=;:])-(?=\d)/g, '$1−')}</span></div>`
      + `<button type="button" class="btn" id="baunext">${A.k + 1 < BAUN ? 'Nächste Aufgabe' : 'Abschnitt auswerten'}</button>`;
    else if (F.t === 'z') h += `<button type="button" class="btn" id="baupruef">Prüfen</button>`;
  }
  /* kursiver Funktionsname vor der Klammer bekommt Abstand (Norbert 12.12.2026: „Das f klebt zu sehr an der Klammer“) */
  h = h.replace(/<i>([^<]{1,3})<\/i>\(/g, '<i class="fn">$1</i>(');
  o.innerHTML = `<div class="bw" role="dialog" aria-modal="true" aria-label="Bauauftrag ${J[0]}">${h}</div>`; o.hidden = false; A.ab = null;
  A.feld = 0; const f = o.querySelector('input:not([disabled])') || o.querySelector('#baunext, #bauweiter, #baunoch'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
  if (A.st !== 'frage' || A.k === 0) o.querySelector('.bw').scrollTop = 0;
}
function bauPruef(wahl) { const A = BAU.akt, F = A.auf[A.k]; let r;
  if (F.t === 'z') { const ein = [...document.querySelectorAll('#bau .bin input')].map(i => i.value), v = ein.map(zahlLesen);
    if (v.some(x => isNaN(x))) { const e = document.querySelector('#bau .bin input'); const leer = [...document.querySelectorAll('#bau .bin input')].find((x, i) => isNaN(v[i])); (leer || e).classList.add('leer'); (leer || e).focus(); return; }
    A.ein = ein; r = bauPasst(F, v); } else { A.wahl = wahl; r = wahl === F.a; }
  A.erg.push(r); if (r) { A.ab = bildNr(A.s, A.ok); A.ok++; } A.st = 'fb'; bauZeig(); }
document.addEventListener('click', ev => { const A = BAU.akt; if (!A || !ev.target.closest('#bau')) return; const t = ev.target.closest('button'); if (!t) return;
  if (t.id === 'bauzu' || t.id === 'bauzu2') { bauZu(); zeig(); }
  else if (t.dataset.vz != null && A.st === 'frage') { const e = document.querySelectorAll('#bau .bin input')[+t.dataset.vz]; if (e) { const v = e.value.trim().replace(/^[−–]/, '-'); e.value = v.startsWith('-') ? v.slice(1) : '-' + v; e.classList.remove('leer'); e.focus(); try { e.setSelectionRange(e.value.length, e.value.length); } catch (x) {} } }
  else if (t.dataset.t != null && A.st === 'frage') { const fs = document.querySelectorAll('#bau .bin input'), e = fs[A.feld || 0] || fs[0]; if (!e) return; let v = e.value; const k = t.dataset.t;
    if (k === '⌫') v = v.slice(0, -1); else if (k === '±') v = v.startsWith('-') || v.startsWith('−') ? v.slice(1) : '-' + v; else v += k; e.value = v; e.classList.remove('leer'); }
  else if (t.id === 'baupruef') bauPruef();
  else if (t.dataset.o != null && A.st === 'frage') bauPruef(+t.dataset.o);
  else if (t.id === 'baunext') { if (A.k + 1 < BAUN) { A.k++; A.st = 'frage'; A.ein = null; A.wahl = null; } else A.st = 'ende'; bauZeig(); }
  else if (t.id === 'baunoch') bauOeffnen(A.n, A.s);
  else if (t.id === 'bauweiter') { S.jagd.i++; S.einl = false; S.hin = ''; const P = strecke(), p = P[S.jagd.i];
    if (p && p.n === A.n) { adresse(); bauOeffnen(p.n, p.s); zeig(); } else { bauZu(); zeig(); } } });
document.addEventListener('keydown', ev => { const A = BAU.akt; if (!A) return;
  if (ev.key === 'Enter' && ev.target.closest && ev.target.closest('#bau .bin')) { ev.preventDefault(); bauPruef(); }
  else if (ev.key === 'Escape') { bauZu(); zeig(); } });
document.addEventListener('focusin', ev => { const A = BAU.akt; if (!A || !ev.target.closest || !ev.target.closest('#bau .bin input')) return; A.feld = [...document.querySelectorAll('#bau .bin input')].indexOf(ev.target); document.querySelectorAll('#bau .bin input').forEach((x, i) => x.classList.toggle('akt', i === A.feld)); });
document.addEventListener('input', ev => { if (ev.target.closest && ev.target.closest('#bau .bin')) ev.target.classList.remove('leer'); });

/* Ansicht eines Bauwerks (Norbert 12.12.2026: „wieder zurück … zu seinem Bauwerk, das man eben erstellt hat“): großes Bild, Regler durch den Bauablauf. Gespeichert wird nichts. */
function bauAnsicht(n) { const J = AUF[S.k][n], art = J[1], K = KL[S.k], bis = Math.min(18, 6 * (S.jn[n] || 0)), o = document.getElementById('bau'); if (!J || !bis) return; clearInterval(BAU.lauf); BAU.ans = { n, bis };
  o.innerHTML = `<div class="bw ans" role="dialog" aria-modal="true" aria-label="Bauwerk ${J[0]}"><div class="bk"><span class="buch" style="background:${K.farbe}">${BU[n]}</span><div><small>${K.st[n][5]} · ${bis >= 18 ? 'fertig gebaut' : 'Bauabschnitt ' + (bis / 6) + ' von 3 geschafft'}</small><h2>${J[0]}</h2></div>`
    + `<button type="button" class="bx" id="anszu" aria-label="Zurück zum Stadtplan">✕</button></div><div class="bbild" id="ansb">${bauBild(art, bis)}</div>`
    + `<p class="bstory">${GESCH[art][1][bis / 6 - 1]}</p><label class="ansr"><span>Bauablauf</span><input type="range" id="ansr" min="0" max="${bis}" step="1" value="${bis}" aria-label="Bauschritt"><b id="ansz">${bis} von 18</b></label>`
    + `<p class="ansk" id="anst">${STU[art].map((t, s) => `<span class="${s < bis / 6 ? 'ok' : 'zu'}">${t}</span>`).join('')}</p>`
    + `<button type="button" class="btn" id="ansplay">Bauablauf abspielen</button><button type="button" class="lk bstadt" id="anszu2">Zurück zum Stadtplan</button></div>`;
  o.hidden = false; document.body.classList.add('bau-offen'); const r = o.querySelector('#ansr');
  r.addEventListener('input', () => ansStufe(+r.value)); }
function ansStufe(v, ab) { const A = BAU.ans; if (!A) return; const art = AUF[S.k][A.n][1]; document.getElementById('ansb').innerHTML = bauBild(art, v, ab); document.getElementById('ansz').textContent = v + ' von 18'; document.getElementById('ansr').value = v;
  document.querySelectorAll('#anst span').forEach((e, s) => { e.className = v > 6 * s ? (v >= 6 * s + 6 ? 'ok' : 'akt') : 'zu'; }); }
document.addEventListener('click', ev => { if (!BAU.ans || !ev.target.closest('#bau')) return; const t = ev.target.closest('button'); if (!t) return;
  if (t.id === 'anszu' || t.id === 'anszu2') { clearInterval(BAU.lauf); BAU.ans = null; bauZu(); }
  else if (t.id === 'ansplay') { clearInterval(BAU.lauf); let v = 0; ansStufe(0); BAU.lauf = setInterval(() => { v++; ansStufe(v, v - 1); if (v >= BAU.ans.bis) clearInterval(BAU.lauf); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 650); } });
