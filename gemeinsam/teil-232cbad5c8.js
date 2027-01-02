'use strict';/*teil*/
/* Dasselbe für die biblischen Figuren (MENSCH_VORN, FIGUR): von vorn endet das lange Haar über der Schulter, sodass der Hals frei bleibt; von der Seite und halb gedreht ist es im Nacken zu einem Knoten gebunden (Norbert, 26.12.2026: Maria hat keinen Zopf, das Haar ist zusammengebunden). */
function haarFreiBibel(e) {
  const knoten = (x, y) => 'M-6.7 -3.4C-7.1 -1.6 -7 -.4 -7.6 .5C-10.2 .3 -12 2 -11.9 4.3C-11.8 6.7 -9.6 8.1 -7.4 7.5C-5.6 7 -4.7 5.6 -4.2 4.2L-2.6 -.6Z'.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, a, b) => `${+(+a + x).toFixed(2)} ${+(+b + y).toFixed(2)}`);
  /* Frau von vorn (MENSCH_VORN, bart 'keiner'): Haar eng am Kopf, der Knoten schaut neben dem Hals hervor, bei gedrehter Figur hinten */
  const nacken = n => { const c = (n[0] + n[n.length - 2]) / 2, r = c > .3 ? 1 : -1, w = Math.min(1, Math.abs(c) / 4) * .9; return 'M2 -89.4C4 -90.6 7.6 -89.9 8 -87C8.3 -84.4 6.2 -82.7 4 -83.3C2.6 -83.8 1.6 -86.4 2 -89.4Z'.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, a, b) => `${(c + r * (+a + w)).toFixed(2)} ${b}`); };
  e.querySelectorAll('path').forEach(p => { const d = p.getAttribute('d') || ''; if (d.length > 400) return; const n = (d.match(/-?\d*\.?\d+/g) || []).map(Number), nah = (...v) => v.every(([i, w]) => Math.abs(n[i] - w) < .12);
    let v = p; if (n[1] === -96 || n[1] < -100) while (v && v !== document && !v.vorn) v = v.parentNode; const o = v && v.vorn, frau = o && o.bart === 'keiner' && !(o.breit < .85);
    /* innen: die Strähne liegt am Gesicht an, sonst klafft bei gedrehtem Kopf eine Lücke */
    const kurz = (k, innen) => { let i = 0; p.setAttribute('d', d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, a, b) => { const j = i++; return `${innen && j > 9 && j < 14 ? (n[0] + (a - n[0]) * .5).toFixed(2) : k < .3 && j > 3 && j < 10 ? (n[0] + (a - n[0]) * .84).toFixed(2) : a} ${+b > -92 ? (-92 + (+b + 92) * k).toFixed(2) : b}`; })); };
    if (nah([1, -96], [3, -90], [5, -82.4], [7, -77.6])) { if (frau) p.setAttribute('d', nacken(n)); else kurz(.4); }
    else if (nah([1, -101.8], [3, -101.8], [5, -98.6], [7, -94], [13, -79])) kurz(frau ? .2 : .56, 1);
    else if (nah([1, -100.6], [3, -99.6], [5, -96], [7, -91])) { if (frau) p.remove(); else kurz(.56); }
    else if (d.startsWith('M-7.4 -3C-9.4 4 ')) { const s = p.nextSibling; if (s && /^M-6\.4 2C/.test(s.getAttribute('d') || '')) s.remove(); p.setAttribute('d', knoten(1.9, 2.4)); }
    else if (nah([2, n[0] - 2.4], [3, n[1] + 8], [5, n[1] + 18], [7, n[1] + 24])) p.setAttribute('d', knoten(n[0] + 7, n[1] + 3));
    else if (nah([2, n[0] + 1.8], [3, n[1] + 8], [5, n[1] + 17], [7, n[1] + 22])) p.remove(); });
}
function ppUm(e, c = PPD) { if (!e) return; haarFrei(e); haarFreiBibel(e); e.classList.add('pp-um'); e.style.setProperty('--ppc', c); e.ppFertig = 1; }
function ppWeg(e) { if (e) e.style.display = 'none'; }
/* einfarbiges Papier statt Verlauf, durchscheinende Verläufe (Licht) bleiben */
const ppLG = LG, ppRG = RG, ppMitte = st => st.some(q => q[2] != null) ? null : st[Math.floor(st.length / 2)][1];
LG = function (s, st, v) { return ppMitte(st) || ppLG(s, st, v); }; RG = function (s, st, a, b, c) { return ppMitte(st) || ppRG(s, st, a, b, c); };
function ppLichtHinten(s, K) { const bg = s.querySelector(':scope > .pp-bg'); K.filter(k => k.getAttribute('opacity') === '0.000').forEach(k => { k.ppFertig = 1; bg.after(k); }); }
function ppNacht(s, f = .8) { s.querySelectorAll(':scope > g > rect').forEach(q => { if (q.parentNode.children.length === 1 && +q.getAttribute('width') >= 400 && /^#0/.test(q.getAttribute('fill') || '')) q.setAttribute('fill-opacity', f); }); }
const PP_GROSS = [
  [/^Nacht in der Wüste, über allem/, (s, K) => { ppWeg(K[0]); s.prepend(ppBild('sterne', 0, 0, 420, 210)); const gr = K.find(k => k.querySelectorAll('*').length > 600); ppUm(gr); K.filter(k => k.children.length === 1 && k !== gr && /glow|url/.test(k.firstElementChild.getAttribute('fill') || '')).forEach(k => { k.ppFertig = 1; s.insertBefore(k, gr); }); }],
  [/^Die steile Straße von Jerusalem/, (s, K) => { ppWeg(K[0]); s.prepend(ppBild('gold', 0, 0, 420, 210)); ppUm(K[1]); }],
  [/^Dämmerung an einem eisigen/, (s, K) => { ppWeg(K[0]); ppWeg(K[1]); s.prepend(ppBild('tor', 0, 0, 420, 230)); const f = K.filter(k => k.tagName === 'g' && !k.getAttribute('opacity') && !/pointer-events/.test(k.getAttribute('style') || '')); f.forEach(k => { if (k !== K[0]) ppUm(k); }); K.filter(k => k.tagName === 'path' && k.getAttribute('fill') !== 'none').forEach(k => k.setAttribute('fill', '#b2343c')); ppLichtHinten(s, K); ppNacht(s); }],
  [/^Ein Hof in einem Dorf/, (s, K) => { ppWeg(K[0]); ppWeg(K[1]); s.prepend(ppBild('gold', 0, 0, 420, 230)); ppUm(K[2], '#5c3a4c'); K.slice(3).forEach(k => { if (!k.getAttribute('opacity')) ppUm(k, /translate/.test(k.getAttribute('transform') || '') ? '#46304f' : PPD); }); ppLichtHinten(s, K); ppNacht(s); }],
  [/^Zollstelle am Stadttor/, (s, K) => { const G = [...K[0].children].filter(c => c.tagName === 'g'); ppWeg(G[0]); s.prepend(ppBild('gold', 0, 0, 420, 210)); G.forEach((g, i) => { if (i && g.querySelectorAll('*').length > 150) ppUm(g); }); [4, 6, 11].forEach(i => ppSchatten(G[i])); K[0].ppFertig = 1; }],
  [/^Ein Stall in einer Felshöhle/, (s, K) => { ppWeg(K[0]); ppWeg(K[2]); s.prepend(ppBild('stall', 0, 0, 420, 230)); const G = [...K[1].children].filter(c => c.tagName === 'g'); [...G[0].children].forEach(c => { let b = {}; try { b = c.getBBox(); } catch (e) {} if (b.width > 120 || b.height > 120) c.remove(); }); G.slice(0, 4).forEach(g => ppUm(g, g === G[0] ? '#6e4046' : PPD)); if (G[5]) K[1].insertBefore(G[5], K[1].firstChild); G.slice(1, 5).forEach(ppSchatten); K[1].ppFertig = 1; }],
  [/^Nacht auf dem Feld vor Betlehem/, (s, K) => { ppWeg(K[0]); s.prepend(ppBild('betlehem', 0, 0, 420, 230)); K.forEach((k, i) => { if (i && k.tagName === 'g' && /scale\((-?1\.0\d|1\.02)/.test(k.getAttribute('transform') || '')) ppUm(k); else if (i && k.tagName === 'g' && /scale\(\.?[01]?\.?\d+/.test(k.innerHTML.slice(0, 90)) && /translate\((40 176|30 226)/.test(k.innerHTML.slice(0, 60))) ppUm(k); else if (i && /138\.8/.test(k.innerHTML.slice(0, 60))) ppUm(k); }); ppNacht(s, .72); }],
  [/^Ein staubiger Weg führt vom Stadttor der Oasenstadt/, (s, K) => { const G = [...K[0].children].filter(c => c.tagName !== 'defs'); ppWeg(G[0]); K[0].prepend(ppBild('gold', 0, 0, 420, 230)); ['', '#c98262', '#d39a68', '#6a4458', '#8a5560', '#a0665a', '#e4b478', '#4a3048', '#3a2640', '#4a3048'].forEach((c, i) => { if (i) ppUm(G[i], c); }); G.slice(10).forEach(g => ppUm(g)); K.slice(2).forEach((k, i) => { ppUm(k); const m = k.querySelector('g[style*="transition"]'); if (m) { m.classList.add('pp-rot'); } }); K[0].ppFertig = 1; }],
  [/^Eine staubige Straße führt am Fuß/, (s, K) => { ppWeg(K[0]); s.prepend(ppBild('gold', 0, 0, 420, 230)); ['', '#c98262', '#b87460', '#a0625e', '#7a4a58', '#7a4a58', '#5e3a50', '#5e3a50', '#e0ac74'].forEach((c, i) => { if (i) ppUm(K[i], c); }); if (K[9]) K[9].style.opacity = .5; K.slice(10).forEach(k => { if (k.querySelectorAll('*').length > 150) ppUm(k); }); }],
  [/^Ein felsiger, karg bewachsener/, (s, K) => { const n = ppBild('sterne', 0, 0, 420, 230), m = ppBild('gold', 0, 0, 420, 230); K[0].innerHTML = ''; K[0].append(n); K[1].innerHTML = ''; K[1].append(m); K.forEach(k => { const n = k.querySelectorAll('*').length; if (n > 70 && !/#fff|transition/.test((k.getAttribute('style') || '')) && !/url\(#|#f[0-9a-f]{5}/.test(k.innerHTML.slice(0, 0))) { let b = {}; try { b = k.getBBox(); } catch (e) {} if (b.y > 105) ppWeg(k); } }); }],
  [/^Früher Morgen in einem Garten/, (s, K) => { K[0].innerHTML = ''; K[0].append(ppBild('sterne', 0, 0, 420, 230)); K[1].innerHTML = ''; K[1].append(ppBild('gold', 0, 0, 420, 230)); K.forEach(k => { if (k.tagName === 'g' && /scale\((\.9|1\.0|0\.9)/.test((k.getAttribute('transform') || '').split('rotate')[1] || '') && k.querySelectorAll('*').length > 100) ppUm(k); }); }],
];
{ const st = document.createElement('style'); st.textContent = '.pp-um .pp-rot path{fill:#9a3046!important}.pp-um .pp-rot path[fill="none"]{fill:none!important;stroke:#5a1a2c!important}'; document.head.append(st); }
const ppSzeneAlt = ppSzene;
ppSzene = function (s) { if (s.ppDone || !s.isConnected) return; const l = s.getAttribute('aria-label') || '', r = PP_GROSS.find(([x]) => x.test(l)); if (r) { try { r[1](s, [...s.children].filter(c => !/^(defs|clipPath|mask|filter|style)$/.test(c.tagName))); } catch (e) { console.error('Papier', e); } } ppSzeneAlt(s); };

/* ---------- Kleine Bilder, Landkarte, Bäume (22.12.2026, zweiter Durchgang) ---------- */
if (typeof palme === 'function' && typeof olive === 'function') palme = function (s, x, y, k = 1) { return olive(s, x, y, k * 1.15); };   /* in Landschaften keine Palmen */
/* Krippengruppe: alle als Umrisse, das Licht kommt vom Kind; Kind und Stroh bleiben hell */
function ppKrippe(G) { if (!G) return; const h = G.firstElementChild; [...h.children].forEach(c => { if (c.tagName === 'g') ppUm(c, '#2f2440'); }); [...G.children].slice(1).forEach(c => { if (c.querySelector('.kopf') || c.querySelectorAll('*').length > 60 || c === h.nextElementSibling) ppUm(c); }); G.ppFertig = 1; }
const ppFig = K => K.filter(k => k.tagName === 'g' && k.querySelectorAll('*').length > 50);
PP_GROSS.push(
  [/^Ein Meer teilt sich/, (s, K) => { ppFig(K).forEach(k => ppUm(k)); }],
  [/^Ein Haus mit Licht, ein Weg in die Ferne/, (s, K) => { ppFig(K).forEach(k => ppUm(k)); const b = K.find(k => k.tagName === 'g' && k.children.length === 2 && k.firstElementChild.tagName === 'path'); if (b) { b.children[0].setAttribute('fill', '#a8615a'); b.children[1].setAttribute('stroke', '#efc58a'); b.children[1].setAttribute('stroke-opacity', '.8'); } }],
  [/^Links ein Dorf, rechts ein römisches Feldzeichen/, (s, K) => { const n = sv('path', { d: 'M0 146Q110 132 220 142T420 136V190H0Z', fill: '#8c4f58' }); K[0].after(n); n.ppFertig = 1; ppFig(K).forEach(k => ppUm(k)); }],
  [/^Eine römische Münze mit der Aufschrift/, (s, K) => { ppKrippe(ppFig(K).pop()); }],
  [/^Ein Licht kommt von ganz oben/, (s, K) => { ppKrippe(ppFig(K).pop()); }],
  [/^Nachthimmel: ein Stern zieht von Osten/, (s, K) => { s.setAttribute('aria-label', 'Nachthimmel: ein Stern zieht von Osten über Jerusalem nach Betlehem. Drei Sterndeuter folgen ihm zu Fuß, als Umrisse vor den hellen Hügeln: der erste trägt eine Laterne, der zweite ein Kästchen, der dritte ein Salbgefäß');
    const n = sv('path', { d: 'M0 128Q90 104 200 120T420 108V190H0Z', fill: '#4d68ad' }), v = sv('path', { d: 'M0 170Q120 162 230 169T420 165V190H0Z', fill: '#1c2658' }); const bg = s.querySelector('.pp-bg'); bg.after(n, v); ppFig(K).forEach(k => ppUm(k)); }],
  [/^Vier Zeichen: ein roter Mantel/, s => { s.querySelectorAll('text').forEach(t => { if (t.textContent.length > 16) t.style.fontSize = '10.5px'; }); }]
);