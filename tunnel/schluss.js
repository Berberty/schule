// Gemeinsamer Abschluss aller Stationen: Frage vom Anfang, Antwort, drei Punkte, „Fertig“. Alles Weitere steht darunter und ist freiwillig. Aussehen: schluss.css, Regeln: README.md
const HAKEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.7L19 7.4" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// Strichbilder 48 × 48 zum Nehmen. Farbe je Strich, sonst hellblau
export const BILDER = {
  flamme: '<path d="M24 5c2 9 12 13 12 24a12 12 0 01-24 0c0-6 4-8 5-14 4 2 5 5 5 8 3-4 4-10 2-18z" stroke="#ff9d4a"/>',
  kreislauf: '<path d="M8 24a16 16 0 0127-11.500M40 24a16 16 0 01-27 11.500"/><path d="M36 5v8h-8M12 43v-8h8"/>',
  thermometer: '<path d="M20 29V9a4 4 0 018 0v20a8 8 0 11-8 0z"/><path d="M24 34V20" stroke="#7ff0a8" stroke-width="4"/>',
  rad: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="4"/><path d="M24 20q-4-7 1-13M28 24q7-4 13 1M24 28q4 7-1 13M20 24q-7 4-13-1"/>',
  blitz: '<path d="M27 5L11 27h11l-2 16 17-23H26z" stroke="#ffc52e"/>',
  tropfen: '<path d="M24 6c7 10 12 15 12 23a12 12 0 01-24 0c0-8 5-13 12-23z"/>',
  hinauf: '<path d="M5 42l15-26 9 14 5-7 9 19z"/><path d="M38 17V5M33 10l5-5 5 5" stroke="#7ff0a8"/>',
  anteil: '<circle cx="24" cy="24" r="17"/><path d="M24 24V7M24 24l14 10" stroke="#ffc52e"/>',
  brechen: '<path d="M4 24h14M30 24h14"/><path d="M26 9l-6 11h8l-6 19" stroke="#ff9d4a"/>',
  kette: '<circle cx="9" cy="28" r="5"/><circle cx="24" cy="19" r="5"/><circle cx="39" cy="28" r="5"/><path d="M13.300 25.400l6.400-3.800M28.300 21.600l6.400 3.800"/>',
  flasche: '<path d="M20 5h8v8q7 3 7 11v16a3 3 0 01-3 3H16a3 3 0 01-3-3V24q0-8 7-11z"/>',
  kristall: '<path d="M10 10h28v28H10zM10 24h28M24 10v28"/><g fill="#9fd0ff" stroke="none"><circle cx="10" cy="10" r="3.500"/><circle cx="24" cy="10" r="3.500"/><circle cx="38" cy="10" r="3.500"/><circle cx="10" cy="24" r="3.500"/><circle cx="24" cy="24" r="3.500"/><circle cx="38" cy="24" r="3.500"/><circle cx="10" cy="38" r="3.500"/><circle cx="24" cy="38" r="3.500"/><circle cx="38" cy="38" r="3.500"/></g>',
  licht: '<path d="M14 6v14M24 6v14M34 6v14" stroke="#ffc52e"/><path d="M5 27h12M31 27h12M5 41h38"/>',
  schichten: '<path d="M24 6l18 9-18 9-18-9zM6 24l18 9 18-9M6 33l18 9 18-9"/>',
  poren: '<path d="M7 9h34v30H7z"/><g stroke="#ff9d4a"><circle cx="17" cy="19" r="3"/><circle cx="31" cy="17" r="3"/><circle cx="24" cy="29" r="3"/><circle cx="35" cy="31" r="2"/><circle cx="13" cy="32" r="2"/></g>',
  echo: '<path d="M24 6v10M14 20q10-8 20 0M10 29q14-11 28 0"/><path d="M5 41h38" stroke="#ff9d4a"/>',
  bohrer: '<path d="M19 4h10v22H19zM15 26h18l-9 17z"/><path d="M19 11l10 5M19 18l10 5"/>',
  baum: '<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="12"/><circle cx="24" cy="24" r="6.500"/><circle cx="24" cy="24" r="1.500"/>',
  uhr: '<circle cx="24" cy="24" r="18"/><path d="M24 13v11l8 5" stroke="#ffc52e"/>',
  sand: '<path d="M6 38q18-20 36 0z"/><path d="M24 6v9M12 10l5 7M36 10l-5 7" stroke="#ffc52e"/>',
  ziel: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="8"/><path d="M24 3v8M24 37v8M3 24h8M37 24h8" stroke="#7ff0a8"/>',
  erde: '<circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6q-15 18 0 36q15-18 0-36"/>',
  senke: '<path d="M4 15h9q5 15 11 15t11-15h9"/><path d="M15 23q9-4 18 0" stroke="#7ff0a8"/><path d="M4 42h40"/>',
  welle: '<path d="M3 24q5.250-17 10.500 0t10.500 0 10.500 0 10.500 0"/>',
  mast: '<path d="M24 17l-9 27M24 17l9 27M18 35h12"/><path d="M15 5q-6 8 0 16M33 5q6 8 0 16" stroke="#ffc52e"/><circle cx="24" cy="13" r="3"/>',
  faser: '<path d="M3 37q15 0 19-11t21-11"/><path d="M34 6l10 9-8 10" stroke="#ffc52e"/>',
  schalter: '<path d="M3 31h9M36 31h9M15.500 29l17-14"/><circle cx="14" cy="31" r="2.500"/><circle cx="34" cy="31" r="2.500"/>',
  teilen: '<path d="M5 24h13M18 24l17-14M18 24h17M18 24l17 14"/><g fill="#9fd0ff" stroke="none"><circle cx="39" cy="9" r="4"/><circle cx="39" cy="24" r="4"/><circle cx="39" cy="39" r="4"/></g>',
  doppelt: '<path d="M6 15h25v27H6z"/><path d="M15 15V6h27v28H31"/>',
  luft: '<path d="M4 17h25q7 0 7-6t-6-6-6 5M4 26h33q7 0 7 6t-6 6-6-5M4 35h19"/>',
  druck: '<path d="M10 5v38h28V5"/><path d="M10 27h28"/><path d="M24 4v15M18 14l6 6 6-6" stroke="#ff9d4a"/>' };
// frage: die Frage vom Startbild. antwort: ein kurzer Satz. punkte: höchstens drei [Name aus BILDER oder Inhalt eines SVG 48 × 48, Satz]. mehr: höchstens drei [Kennung, Aufschrift], landen als data-s an den Knöpfen
export const schluss = ({ frage, antwort, punkte, mehr = [] }) => `<div class="schluss"><p class="haken">${HAKEN}Geschafft!</p><p class="frage">${frage}</p><h2 id="karte-titel">${antwort}</h2><ol>${punkte.map(([b, t]) => `<li><svg viewBox="0 0 48 48" aria-hidden="true">${BILDER[b] || b}</svg><span>${t}</span></li>`).join('')}</ol><div class="reihe"><button data-s="zurueck">Zurück</button><button class="gold" data-s="fertig">Fertig</button></div>${mehr.length ? `<p class="kann">Wenn du noch magst:</p><div class="reihe kann">${mehr.map(([n, t]) => `<button data-s="${n}">${t}</button>`).join('')}</div>` : ''}</div>`;
// Karte k mit dem Abschluss füllen. tu: je Kennung eine Funktion, dazu zurueck und fertig. Danach platz() der Seite aufrufen
export function oeffne(k, daten, tu) {
  const ab = performance.now(); k.innerHTML = schluss(daten); k.hidden = false; k.scrollTop = 0; k.classList.add('ende'); k.removeAttribute('aria-label'); k.setAttribute('aria-labelledby', 'karte-titel'); document.body.classList.add('tafelauf'); k.focus({ preventScroll: true });
  for (const b of k.querySelectorAll('[data-s]')) b.onclick = () => { if (performance.now() - ab > 350) tu[b.dataset.s](); };
}
// Wie weit ist es noch? Schmaler Balken am oberen Rand des Bedienfelds. anteil 0 bis 1, null blendet ihn aus
export function weit(feld, anteil) {
  let e = feld.querySelector('.weit'); if (!e) { e = Object.assign(document.createElement('div'), { className: 'weit', innerHTML: '<i></i>' }); e.setAttribute('role', 'progressbar'); e.setAttribute('aria-label', 'Fortschritt'); feld.prepend(e); }
  e.hidden = anteil === null; if (anteil === null) return; const p = Math.round(anteil * 100); e.firstChild.style.width = p + '%'; e.classList.toggle('voll', p >= 100); e.setAttribute('aria-valuenow', p);
}
// „Fertig“: dorthin zurück, wo man herkam (Klassenseite, Museum), sonst zur Startseite
export function heim() { let von = ''; try { von = new URL(document.referrer).origin; } catch { } if (von && von === location.origin && history.length > 1) history.back(); else { const a = document.querySelector('a.npm-home'); a ? a.click() : location.href = 'index.html'; } }
