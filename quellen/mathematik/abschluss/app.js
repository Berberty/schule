/* Schulaufgabe vorbereiten · Mathematik 11–13 (Norbert 12.12.2026: Abschluss der Grundlagen in der Oberstufe, „Weg A“).
   Je Kapitel zwölf Aufgaben mit neuen Zahlen aus den Stationen des Kapitels; es zählt der erste Versuch, eine Uhr läuft nicht.
   Aufgabenvorlagen: dieselben selbst geschriebenen Vorlagen wie in den Bauaufträgen der Mathe-Stadt (leichte und schwerere Aufgaben).
   Gespeichert wird nichts über die Sitzung hinaus: Das Ergebnis steht nur im sessionStorage dieses Tabs (für die Auswertung im Trainer). */
(function () {
'use strict';
const $ = s => document.querySelector(s), app = $('#app');
const AUFG = { 11: AUFG11, 12: AUFG12, 13: AUFG13 }, KAP = __KAP__, SAN = 12, SKEY = 'grundwissen-mathe-v1';
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), mische = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const IM_SAT = new URLSearchParams(location.search).has('sat');
const satWeiter = (txt, alt) => IM_SAT ? `<button class="btn${alt ? ' alt' : ''} satnx" type="button">${txt || 'Nächster Schritt im Trainer →'}</button>` : '';
const satBind = () => setTimeout(() => { const a = document.querySelector('.sat-l .sat-w'); document.querySelectorAll('.satnx').forEach(b => { if (a && /Fertig/.test(a.textContent)) b.textContent = 'Trainer abschließen →'; else if (a && /Sitzung/.test(a.textContent)) b.textContent = 'Sitzung geschafft →'; b.onclick = () => { if (a) location.href = a.href; }; }); }, 0);
/* Eingabe wie in den Bauaufträgen: Komma, Bruch mit Schrägstrich, auf Touchgeräten eigene Zifferntasten */
const GROB = () => { try { return matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } };
const TASTEN = ['1', '2', '3', '4', '5', '±', '⌫', '6', '7', '8', '9', '0', ',', '/'];
const zahlLesen = t => { const s = String(t).trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/[a-zA-ZäöüÄÖÜß²³€%°\/]+$/, '').replace(/,/g, '.');
  if (!s) return NaN; const m = /^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/.exec(s); if (m) return +m[2] === 0 ? NaN : +m[1] / +m[2]; return /^-?\d*\.?\d+$/.test(s) ? +s : NaN; };
const passt = (A, v) => { const tol = a => A.tol != null ? A.tol : Number.isInteger(a) ? 1e-9 : .006, gl = (set, rel) => set.length === v.length && set.every((a, i) => Math.abs(v[i] - a) <= (rel ? Math.max(.011 * Math.abs(a), tol(a)) : tol(a)));
  return gl(A.a) || (A.alt || []).some(s => gl(s, 1)); };
const zeigZahl = (F, i) => { const a = F.a[i], d3 = Math.abs(a * 1000 - Math.round(a * 1000)) < 1e-6; if (Number.isInteger(a)) return AH.de(a);
  if (F.bruch) for (let n = 2; n <= 400; n++) { const z = Math.round(a * n); if (Math.abs(z / n - a) < 1e-9) return AH.fr(z, n) + (d3 ? ' = ' + AH.de(a) : ''); } return AH.de(Math.round(a * 1000) / 1000); };
const fn = h => h.replace(/<i>([^<]{1,3})<\/i>\(/g, '<i class="fn">$1</i>(');
/* Ergebnisse dieses Tabs (gemeinsam mit dem Mathe-Kompass, damit der Trainer sie auswerten kann) */
const lies = () => { try { return JSON.parse(sessionStorage.getItem(SKEY)) || {}; } catch (e) { return {}; } };
const bisher = key => (lies().sa || {})['#' + key] || [];
const merke = (key, n1) => { try { const o = lies(); o.sa = o.sa || {}; o.sa['#' + key] = (o.sa['#' + key] || []).concat(n1); sessionStorage.setItem(SKEY, JSON.stringify(o)); } catch (e) {} };
const kopf = () => `<div class="top"><a class="logo" href="#">Schulaufgabe <b>vorbereiten</b></a><a class="link" href="index.html">Alle Lernseiten</a></div>`;
const ziel = () => { const m = /^#sa=(1[123])-(\d+)$/.exec(location.hash); if (!m) return null; const k = +m[1], c = +m[2] - 1, K = KAP[k] && KAP[k][c]; return K ? { k, c, K, key: k + '-' + (c + 1) } : null; };
/* Zwölf Aufgaben: reihum durch die Stationen des Kapitels, abwechselnd leichte und schwerere Vorlagen, keine Vorlage doppelt, solange es geht */
function plan(z) { const St = z.K.st, out = [], benutzt = new Set(); let i = 0;
  while (out.length < SAN) { const s = St[i % St.length], stufe = 1 + (Math.floor(i / St.length) + St.indexOf(s)) % 2, G = AUFG[z.k][s[2] - 1];
    let kand = [1, 2].flatMap(p => G[p].map((g, j) => ({ p, j, g }))).filter(x => !benutzt.has(s[2] + '-' + x.p + '-' + x.j)); if (!kand.length) { benutzt.clear(); continue; }
    const pref = kand.filter(x => x.p === stufe), w = (pref.length ? pref : kand)[R(0, (pref.length ? pref : kand).length - 1)];
    benutzt.add(s[2] + '-' + w.p + '-' + w.j); out.push({ st: s, g: w.g }); i++; }
  return out; }
function viewStart() {
  app.innerHTML = kopf() + `<div class="eyebrow">Mathematik 11 bis 13</div><h1>Schulaufgabe <span>vorbereiten</span></h1>
  <p class="lead">Zu jedem Kapitel zwölf Aufgaben mit neuen Zahlen aus allen Stationen des Kapitels. Es zählt der erste Versuch; eine Uhr läuft nicht. Die Runde lässt sich beliebig oft wiederholen.</p>
  ${[11, 12, 13].map(k => `<div class="card"><h2>Mathematik ${k}</h2>${KAP[k].map((K, c) => { const z = bisher(k + '-' + (c + 1));
    return `<a class="kz" href="#sa=${k}-${c + 1}"><span><b>${K.t}</b><small>${K.st.length === 1 ? 'Station ' + K.st[0][2] : 'Stationen ' + K.st[0][2] + ' bis ' + K.st[K.st.length - 1][2]}${z.length ? ' · bisher ' + z.join(' · ') + ' von 12' : ''}</small></span><i>→</i></a>`; }).join('')}</div>`).join('')}
  <p class="sm dim">Gespeichert wird nichts: Der Stand gilt, solange dieser Tab offen ist.</p>`;
  window.scrollTo(0, 0);
}
function viewSA(z) {
  const zz = bisher(z.key);
  app.innerHTML = kopf() + `<div class="card kapk"><div class="eyebrow">Schulaufgabe vorbereiten · Kapitel ${z.c + 1} · Mathematik ${z.k}</div><h1 class="kh">${z.K.t}</h1>
  <p class="lead">Zwölf Aufgaben mit neuen Zahlen aus den Stationen dieses Kapitels. Es zählt der erste Versuch; eine Uhr läuft nicht. Die Runde lässt sich beliebig oft wiederholen.</p>
  <p class="sm dim" style="margin:.2rem 0 .8rem">Darum geht es: ${z.K.st.map(s => s[1]).join(' · ')}</p>
  ${zz.length ? `<p class="sm dim" style="margin:0 0 .8rem">Bisher: ${zz.join(' · ')} von ${SAN}</p>` : ''}
  ${IM_SAT ? `<p class="sattxt"><b>Dieser Schritt im Schulaufgabentrainer:</b> eine Runde mit ${SAN} Aufgaben wie in der Schulaufgabe. Danach geht es oben in der Trainer-Leiste weiter.</p>` : ''}
  <div class="row"><button class="btn" id="sago">${zz.length ? 'Noch eine Runde' : 'Runde starten'}</button>${zz.length ? satWeiter('', 1) : ''}</div></div>
  ${IM_SAT ? '' : `<div class="row" style="margin-top:.8rem"><a class="btn alt" href="${z.K.seite}">← Zurück zu Mathematik ${z.k}</a><a class="link" href="#">Alle Kapitel</a></div>`}`;
  satBind(); $('#sago').onclick = () => run(z, plan(z)); window.scrollTo(0, 0);
}
/* Eine Runde (zwölf Aufgaben) oder eine Übungsrunde (drei Aufgaben zu einer Station) */
function run(z, P, ueb) {
  const erg = []; let F, ein = null, wahl = null, st = 'frage', feld = 0, k = 0;
  const N = P.length;
  const dots = () => `<span class="dots" aria-label="Aufgaben dieser Runde">${P.map((_, i) => `<i class="${erg[i] === true ? 'r' : erg[i] === false ? 'f' : i === k && st === 'frage' ? 'j' : ''}"></i>`).join('')}</span>`;
  const zeig = () => {
    F = F || P[k].g(); const fb = st === 'fb', rich = fb && erg[k], g = GROB();
    let h = kopf() + `<div class="eyebrow">${ueb ? 'Üben · ' : 'Schulaufgabe vorbereiten · '}Mathematik ${z.k} · ${z.K.t}</div>
    <div class="row" style="margin:.3rem 0 .6rem">${dots()}<span class="sm dim">${fb && k + 1 === N && !ueb ? erg.filter(Boolean).length + ' von ' + N + ' richtig' : 'Aufgabe ' + (k + 1) + ' von ' + N}</span></div>
    <div class="card" id="tk"><div class="kopfz"><span class="sm dim">Station ${P[k].st[2]} · ${P[k].st[1]}</span></div><div class="q">${F.q.replace(/<\/i> = (−?[\d,]+)/g, '</i>&nbsp;=&nbsp;$1')}</div>`;
    if (F.t === 'z') h += `<div class="bin">${F.a.map((a, i) => `<label>${F.lab ? `<span>${F.lab[i]}</span>` : ''}<input type="text" inputmode="${g ? 'none' : F.bruch ? 'text' : 'decimal'}" autocomplete="off" spellcheck="false" data-f="${i}"${fb ? ' disabled' : ''} value="${fb ? (ein[i] || '').replace(/"/g, '&quot;') : ''}">${g ? '' : `<button type="button" class="bvz" data-vz="${i}" aria-label="Vorzeichen wechseln"${fb ? ' disabled' : ''}>±</button>`}${F.u ? `<span class="bu">${F.u}</span>` : ''}</label>`).join('')}</div>`
      + (F.bruch && !fb ? '<p class="bhin">Brüche mit Schrägstrich, z. B. 3/4.</p>' : '') + (g && !fb ? `<div class="btast" role="group" aria-label="Zifferntasten">${TASTEN.map(t => `<button type="button" data-t="${t}"${t === '⌫' ? ' aria-label="Löschen"' : t === '±' ? ' aria-label="Vorzeichen wechseln"' : ''}>${t}</button>`).join('')}</div>` : '');
    else h += `<div class="bopt${F.o.every(t => t.replace(/<[^>]+>/g, '').length <= 26) ? ' kurz' : ''}">${F.o.map((t, i) => `<button type="button" class="bo${fb ? (i === F.a ? ' richtig' : i === wahl ? ' falsch' : '') : ''}" data-o="${i}"${fb ? ' disabled' : ''}>${t}</button>`).join('')}</div>`;
    if (fb) h += `<div class="fb ${rich ? 'ok' : 'no'}"><b class="h">${rich ? 'Richtig' : 'Nicht richtig'}</b>${!rich && F.t === 'z' ? `Richtig ist: ${F.a.map((a, i) => (F.lab ? F.lab[i] + ' ' : '') + zeigZahl(F, i) + (F.u ? ' ' + F.u : '')).join(', ')}. ` : ''}${F.l.replace(/(^|[\s(=;:])-(?=\d)/g, '$1−')}</div>`
      + `<div class="row"><button type="button" class="btn" id="nx">${k + 1 < N ? 'Nächste Aufgabe' : ueb ? 'Zurück zum Ergebnis' : 'Zum Ergebnis'}</button></div>`;
    else if (F.t === 'z') h += `<div class="row" style="margin-top:.8rem"><button type="button" class="btn" id="ok">Prüfen</button></div>`;
    h += `</div><div class="row"><button class="link" id="ab" type="button">${ueb ? 'Übung beenden' : 'Runde abbrechen'}</button></div>`;
    app.innerHTML = fn(h); feld = 0;
    const f = app.querySelector('.bin input:not([disabled])') || $('#nx'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
    $('#ab').onclick = () => ueb ? ueb() : viewSA(z);
    if ($('#ok')) $('#ok').onclick = pruef;
    if ($('#nx')) $('#nx').onclick = () => { if (k + 1 < N) { k++; F = null; ein = null; wahl = null; st = 'frage'; zeig(); window.scrollTo(0, 0); } else if (ueb) ueb(); else { merke(z.key, erg.filter(Boolean).length); ergebnis(z, P, erg); } };
    app.querySelectorAll('.bo').forEach(b => b.onclick = () => { if (st === 'frage') pruef(+b.dataset.o); });
    app.querySelectorAll('.bvz').forEach(b => b.onclick = () => { const e = app.querySelectorAll('.bin input')[+b.dataset.vz]; if (!e) return; const v = e.value.trim().replace(/^[−–]/, '-'); e.value = v.startsWith('-') ? v.slice(1) : '-' + v; e.classList.remove('leer'); e.focus(); });
    app.querySelectorAll('.btast button').forEach(b => b.onclick = () => { const fs = app.querySelectorAll('.bin input'), e = fs[feld] || fs[0]; if (!e) return; let v = e.value; const t = b.dataset.t;
      if (t === '⌫') v = v.slice(0, -1); else if (t === '±') v = v.startsWith('-') || v.startsWith('−') ? v.slice(1) : '-' + v; else v += t; e.value = v; e.classList.remove('leer'); });
    app.querySelectorAll('.bin input').forEach((e, i) => { e.onfocus = () => { feld = i; app.querySelectorAll('.bin input').forEach((x, j) => x.classList.toggle('akt', j === i)); }; e.oninput = () => e.classList.remove('leer');
      e.onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); pruef(); } }; });
  };
  function pruef(w) { if (st !== 'frage') return; let r;
    if (F.t === 'z') { const fs = [...app.querySelectorAll('.bin input')], e = fs.map(i => i.value), v = e.map(zahlLesen); const leer = fs.find((x, i) => isNaN(v[i])); if (leer) { leer.classList.add('leer'); leer.focus(); return; } ein = e; r = passt(F, v); }
    else { wahl = w; r = w === F.a; }
    erg[k] = r; st = 'fb'; zeig(); }
  zeig(); window.scrollTo(0, 0);
}
function ergebnis(z, P, erg) {
  const n1 = erg.filter(Boolean).length, fehl = [...new Map(P.filter((s, i) => !erg[i]).map(s => [s.st[2], s.st])).values()];
  app.innerHTML = kopf() + `<div class="card kapk"><div class="eyebrow">Schulaufgabe vorbereiten · Kapitel ${z.c + 1} · Mathematik ${z.k}</div><h1 class="kh">${n1} von ${SAN} richtig</h1>
  ${fehl.length ? `<p class="lead">${fehl.length === 1 ? 'Diese Station lohnt' : 'Diese Stationen lohnen'} noch eine kurze Übung, jeweils drei Aufgaben mit neuen Zahlen:</p>
  ${fehl.map(s => `<div class="chap tr"><span><b>Station ${s[2]}</b> · ${s[1]}</span><button class="btn alt ueb" data-s="${s[2]}" type="button">Üben</button></div>`).join('')}`
    : '<p class="lead">Alle zwölf im ersten Versuch richtig. Die Grundlagen dieses Kapitels sitzen.</p>'}
  <div class="row" style="margin-top:.9rem"><button class="btn" id="sago">Noch eine Runde</button>${IM_SAT ? satWeiter('', 1) : `<a class="btn ghost" href="${z.K.seite}">← Zurück zu Mathematik ${z.k}</a>`}</div></div>`;
  satBind(); $('#sago').onclick = () => run(z, plan(z));
  app.querySelectorAll('.ueb').forEach(b => b.onclick = () => { const s = z.K.st.find(x => x[2] === +b.dataset.s), G = AUFG[z.k][s[2] - 1];
    run(z, mische([1, 2].flatMap(p => G[p])).slice(0, 3).map(g => ({ st: s, g })), () => ergebnis(z, P, erg)); });
  window.scrollTo(0, 0);
}
const route = () => { document.body.classList.remove('at-urk'); const z = ziel(); z ? viewSA(z) : viewStart(); };
window.addEventListener('hashchange', route); route();
})();
