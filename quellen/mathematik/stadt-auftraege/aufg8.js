/* Bauaufträge Mathematik 8: je Station drei Bauabschnitte (Grundwissen, leichte, schwerere Aufgaben) mit je fünf Vorlagen.
   Alle Aufgaben selbst geschrieben; die Zahlen wechseln bei jedem Durchgang. π ≈ 3 (3,14 und π-Taste gelten auch). */
const AUFG8 = (() => {
  const { r, rz, pk, mische, de, eu, kl, fs, fr, X, Y, f, lin, quad, xm, tab, ks, Z, W, JN, PI } = AH;
  const lx = ['<i>x</i> ='], lxy = ['<i>x</i> =', '<i>y</i> ='], glk = (z, n) => fs(z, n) + (fr(z, n) !== fs(z, n) ? ' = ' + fr(z, n) : '');
  const gl = (l, rr) => `${l} = ${rr}`;
  /* lineare Gleichung a·x + b = c·x + d mit ganzzahliger Lösung */
  const glg = () => { const x0 = rz(-6, 8), a = r(2, 7); let c; do c = r(-3, 6); while (c === a); const b = rz(-9, 9), d = a * x0 + b - c * x0; return { x0, a, b, c, d }; };
  const st = [];

  /* ---------- 1 Funktion und Term ---------- */
  st.push([[
    () => { const x0 = rz(-5, 5), m = r(2, 6), t = r(1, 9), v = m * x0 - t; return Z(`Berechne den Wert des Terms ${lin(m, -t)} für ${X} = ${de(x0)}.`, v, `${m} · ${kl(x0)} − ${t} = ${de(v)}`, { lab: ['Wert ='] }); },
    () => { const px = rz(-4, 4), py = rz(-4, 4); return Z(`Welche Koordinaten hat der Punkt P?${ks({ p: [[px, py, 'P']] })}`, [px, py], `P(${de(px)} | ${de(py)})`, { lab: lxy }); },
    () => { const c = rz(-4, 4), b = r(1, 5), v = c * c - b * c; return Z(`Berechne den Wert von ${quad(1, -b, 0)} für ${X} = ${de(c)}.`, v, `${kl(c)}² − ${b} · ${kl(c)} = ${de(c * c)} − ${kl(b * c)} = ${de(v)}`, { lab: ['Wert ='] }); },
    () => { const p = pk([1.5, 2, 2.4, 3, 3.5, 4]), m = pk([0.5, 1.5, 2.5, 3, 4]), v = p * m; return Z(`1 kg Äpfel kostet ${eu(p)} €. Wie viel kosten ${de(m)} kg?`, v, `${de(m)} · ${eu(p)} € = ${eu(v)} €`, { u: '€' }); },
    () => { const a = r(2, 7), x0 = rz(-6, 9), b = rz(-9, 9), c = a * x0 + b; return Z(`Löse die Gleichung ${lin(a, b)} = ${de(c)}.`, x0, `${a}${X} = ${de(c - b)}, also ${X} = ${de(x0)}`, { lab: lx }); }
  ], [
    () => { const a = pk([1, 2, 3, -1, -2]), c = rz(-9, 9), x0 = rz(-3, 3), v = a * x0 * x0 + c; return Z(`Gegeben ist ${f()} = ${quad(a, 0, c)}. Berechne ${f('f', de(x0))}.`, v, `${f('f', de(x0))} = ${a === 1 ? '' : a === -1 ? '−' : de(a) + ' · '}${kl(x0)}² ${c < 0 ? '−' : '+'} ${de(Math.abs(c))} = ${de(v)}`, { lab: [`${f('f', de(x0))} =`] }); },
    () => { const xs = mische([-2, -1, 0, 1, 2, 3]).slice(0, 5).sort((a, b) => a - b), m = rz(-2, 3), ys = xs.map(x => m * x + r(-1, 1)), fkt = Math.random() < .5;
      if (!fkt) { const j = r(1, 4); xs[j] = xs[j - 1]; ys[j] = ys[j - 1] + pk([-2, -1, 1, 2]); }
      else { const j = r(1, 4); ys[j] = ys[j - 1]; }
      const ja = 'Ja, jedem x-Wert ist genau ein y-Wert zugeordnet.', nein = 'Nein, ein x-Wert hat zwei verschiedene y-Werte.', n2 = 'Nein, zwei x-Werte haben denselben y-Wert.';
      return W(`Gehört zu dieser Wertetabelle eine Funktion?${tab([[X, xs.map(de)], [Y, ys.map(de)]])}`, fkt ? ja : nein, fkt ? [nein, n2] : [ja, n2], fkt ? 'Jeder x-Wert kommt nur einmal vor. Dass zwei x-Werte denselben y-Wert haben, ist erlaubt.' : `Der x-Wert ${de(xs.find((x, i) => xs.indexOf(x) !== i))} hat zwei verschiedene y-Werte.`); },
    () => { const x0 = rz(-5, 6), m = rz(-4, 4), t = rz(-8, 8), w = m * x0 + t; return Z(`Gegeben ist ${f()} = ${lin(m, t)}. Für welches ${X} gilt ${f()} = ${de(w)}?`, x0, `${lin(m, t)} = ${de(w)}, also ${koefTxt(m)}${X} = ${de(w - t)} und ${X} = ${de(x0)}`, { lab: lx }); },
    () => { const c = r(1, 6), xs = [-2, -1, 0, 1, 2, 3], j = pk([0, 1, 4, 5]), ys = xs.map((x, i) => i === j ? '?' : de(x * x - c)); return Z(`Ergänze die Wertetabelle von ${f()} = ${quad(1, 0, -c)}.${tab([[X, xs.map(de)], [f(), ys]])}`, xs[j] * xs[j] - c, `${f('f', de(xs[j]))} = ${kl(xs[j])}² − ${c} = ${de(xs[j] * xs[j] - c)}`, { lab: ['? ='] }); },
    () => { let m, t, x0; do { m = pk([-2, -1, 1, 2]); t = r(-3, 3); x0 = r(-3, 3); } while (Math.abs(m * x0 + t) > 4 || x0 === 0); return Z(`Das ist der Graph von ${f()}. Lies ${f('f', de(x0))} ab.${ks({ g: [[m, t]] })}`, m * x0 + t, `Über ${X} = ${de(x0)} liegt der Graph auf der Höhe ${de(m * x0 + t)}.`, { lab: [`${f('f', de(x0))} =`] }); }
  ], [
    () => { const a = pk([1, 2, -1, 3]), b = rz(-6, 6), x0 = rz(-3, 3), y0 = a * x0 * x0 + b, liegt = Math.random() < .5, yp = liegt ? y0 : y0 + pk([-2, -1, 1, 2]);
      return JN(`Liegt der Punkt P(${de(x0)} | ${de(yp)}) auf dem Graphen von ${f()} = ${quad(a, 0, b)}?`, liegt, `${f('f', de(x0))} = ${de(y0)}${liegt ? ' – das ist die y-Koordinate von P.' : `, nicht ${de(yp)}.`}`); },
    () => { const a = pk([1, 2, 3, -1]), x0 = pk([-3, -2, -1, 1, 2, 3]), c = rz(-9, 9), k = a * x0 * x0 + c; return Z(`Für ${f()} = ${a === 1 ? '' : a === -1 ? '−' : de(a)}${X}² + <i>c</i> gilt ${f('f', de(x0))} = ${de(k)}. Bestimme <i>c</i>.`, c, `${de(a * x0 * x0)} + <i>c</i> = ${de(k)}, also <i>c</i> = ${de(c)}`, { lab: ['<i>c</i> ='] }); },
    () => { const m = r(2, 8), t = r(1, 15); return Z(`Bestimme die Nullstelle von ${f()} = ${lin(m, -t)}.`, t / m, `${lin(m, -t)} = 0, also ${X} = ${fr(t, m)}`, { lab: lx, bruch: 1 }); },
    () => { const m = rz(-3, 4), t = rz(-5, 5), xs = [0, 1, 2, 3], ys = xs.map(x => m * x + t);
      const kand = [[t, m], [m, -t], [m + 1, t - 1], [-m, t], [m, t + 1]].filter(([a, b]) => !xs.every(x => a * x + b === m * x + t) && !(a === m && b === t));
      const fl = []; kand.forEach(([a, b]) => { const s = `${f()} = ${lin(a, b)}`; if (!fl.includes(s) && fl.length < 3) fl.push(s); });
      return W(`Welche Funktion gehört zu der Wertetabelle?${tab([[X, xs.map(de)], [Y, ys.map(de)]])}`, `${f()} = ${lin(m, t)}`, fl, `Bei ${X} = 0 ist ${Y} = ${de(t)}, und mit jedem Schritt nach rechts ändert sich ${Y} um ${de(m)}.`); },
    () => { const g = r(5, 12), p = pk([5, 8, 9, 12, 15]), mi = pk([40, 60, 80, 100, 120, 150]), R = g + p * mi / 100;
      return Z(`Ein Handytarif kostet ${g} € Grundgebühr im Monat und ${p} ct je Gesprächsminute. Die Rechnung beträgt ${eu(R)} €. Wie viele Minuten wurde telefoniert?`, mi, `${eu(R)} € − ${g} € = ${eu(R - g)} €; ${fs(eu(R - g) + ' €', eu(p / 100) + ' €')} = ${mi}`, { u: 'min' }); }
  ]]);
  function koefTxt(m) { return m === 1 ? '' : m === -1 ? '−' : de(m); }

  /* ---------- 2 Lineare Funktionen ---------- */
  st.push([[
    () => { const u = pk([0.5, 0.75, 1.2, 1.5, 2.5]), n = r(2, 6), n2 = r(7, 12); return Z(`${n} Hefte kosten ${eu(u * n)} €. Wie viel kosten ${n2} Hefte?`, u * n2, `Ein Heft kostet ${eu(u)} €, also ${n2} · ${eu(u)} € = ${eu(u * n2)} €`, { u: '€' }); },
    () => { let x1, x2, y1, y2; do { x1 = r(-4, 3); x2 = r(-3, 6); y1 = r(-6, 6); y2 = r(-6, 8); } while (x1 === x2 || y1 === y2); const v = (y2 - y1) / (x2 - x1);
      return Z(`Berechne ${fs(`${de(y2)} − ${kl(y1)}`, `${de(x2)} − ${kl(x1)}`)}.`, v, `${fs(de(y2 - y1), de(x2 - x1))} = ${fr(y2 - y1, x2 - x1)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const m = pk([0.5, 1.5, -0.5, 2.5]), t = rz(-5, 5), x0 = pk([-6, -4, -2, 2, 4, 6]), v = m * x0 + t; return Z(`Berechne ${lin(m, t)} für ${X} = ${de(x0)}.`, v, `${de(m)} · ${kl(x0)} ${t < 0 ? '−' : '+'} ${de(Math.abs(t))} = ${de(v)}`, { lab: ['Wert ='] }); },
    () => { const { x0, a, b, c, d } = glg(); return Z(`Löse die Gleichung ${lin(a, b)} = ${lin(c, d)}.`, x0, `${lin(a - c, 0)} = ${de(d - b)}, also ${X} = ${de(x0)}`, { lab: lx }); },
    () => { const q = pk([1.5, 2, 2.5, 3, 4]), xs = [2, 4, 6, 8].map(v => v * pk([1, 1])), j = r(1, 3), ys = xs.map((x, i) => i === j ? '?' : de(q * x)); return Z(`Die Zuordnung ist proportional. Ergänze.${tab([[X, xs.map(de)], [Y, ys]])}`, q * xs[j], `Der Quotient ${Y} : ${X} ist immer ${de(q)}, also ${de(q)} · ${xs[j]} = ${de(q * xs[j])}`.replace(`${Y} : ${X}`, fs(Y, X)), { lab: ['? ='] }); }
  ], [
    () => { const m = pk([-3, -2, -1, 2, 3, 4, 0.5, -0.5]), t = rz(-6, 6); return Z(`Gib die Steigung der Geraden ${f()} = ${lin(m, t)} an.`, m, `Der Faktor vor ${X} ist die Steigung: <i>m</i> = ${de(m)}`, { lab: ['<i>m</i> ='], bruch: 1 }); },
    () => { const m = rz(-4, 4), t = rz(-7, 7); return Z(`Gib den y-Achsenabschnitt von ${f()} = ${de(t)} ${m < 0 ? '−' : '+'} ${koefTxt(Math.abs(m))}${X} an.`, t, `Die Zahl ohne ${X} ist der y-Achsenabschnitt: <i>t</i> = ${de(t)}`, { lab: ['<i>t</i> ='] }); },
    () => { const m = pk([-2, -1, 1, 2, 3, -3]), t = r(-3, 3); return Z(`Lies Steigung und y-Achsenabschnitt der Geraden ab.${ks({ g: [[m, t]] })}`, [m, t], `Die Gerade schneidet die y-Achse bei ${de(t)}; je 1 nach rechts geht es ${Math.abs(m)} nach ${m > 0 ? 'oben' : 'unten'}.`, { lab: ['<i>m</i> =', '<i>t</i> ='] }); },
    () => { const m = rz(-4, 4), t = rz(-8, 8), x0 = rz(-5, 5), v = m * x0 + t; return Z(`Gegeben ist ${f()} = ${lin(m, t)}. Berechne ${f('f', de(x0))}.`, v, `${de(m)} · ${kl(x0)} ${t < 0 ? '−' : '+'} ${de(Math.abs(t))} = ${de(v)}`, { lab: [`${f('f', de(x0))} =`] }); },
    () => { const a = pk([2, 3, -2, 0.5, -4]), fl = mische([[2, 1], [-1, 3], [3, -2], [0.5, 4], [-3, -1]]).slice(0, 3).map(([m, t]) => `${Y} = ${lin(m, t)}`);
      return W('Welche Gerade beschreibt eine proportionale Zuordnung?', `${Y} = ${lin(a, 0)}`, fl, 'Bei einer proportionalen Zuordnung geht die Gerade durch den Ursprung: kein y-Achsenabschnitt.'); }
  ], [
    () => { let x1, x2, y1, y2; do { x1 = r(-5, 3); x2 = r(-2, 6); y1 = r(-6, 6); y2 = r(-6, 6); } while (x1 === x2); const m = (y2 - y1) / (x2 - x1);
      return Z(`Eine Gerade geht durch P(${de(x1)} | ${de(y1)}) und Q(${de(x2)} | ${de(y2)}). Berechne ihre Steigung.`, m, `<i>m</i> = ${fs(`${de(y2)} − ${kl(y1)}`, `${de(x2)} − ${kl(x1)}`)} = ${fr(y2 - y1, x2 - x1)}`, { lab: ['<i>m</i> ='], bruch: 1 }); },
    () => { const m = rz(-3, 3), x1 = rz(-4, 4), y1 = rz(-6, 6), x2 = x1 + pk([1, 2, 3]), y2 = y1 + m * (x2 - x1), t = y1 - m * x1;
      return Z(`Eine Gerade geht durch P(${de(x1)} | ${de(y1)}) und Q(${de(x2)} | ${de(y2)}). Bestimme ihre Gleichung ${Y} = <i>m</i>${X} + <i>t</i>.`, [m, t], `<i>m</i> = ${fs(de(y2 - y1), de(x2 - x1))} = ${de(m)}; aus ${de(y1)} = ${de(m)} · ${kl(x1)} + <i>t</i> folgt <i>t</i> = ${de(t)}`, { lab: ['<i>m</i> =', '<i>t</i> ='] }); },
    () => { const m = pk([-3, -2, 2, 3, 0.5, -0.5, 1.5]), x0 = pk([-4, -2, 2, 4, 6]), y0 = rz(-6, 6), t = y0 - m * x0;
      return Z(`Eine Gerade hat die Steigung ${de(m)} und geht durch P(${de(x0)} | ${de(y0)}). Bestimme den y-Achsenabschnitt <i>t</i>.`, t, `${de(y0)} = ${de(m)} · ${kl(x0)} + <i>t</i>, also <i>t</i> = ${de(t)}`, { lab: ['<i>t</i> ='] }); },
    () => { const m = rz(-6, 6), t = rz(-9, 9); return Z(`Bestimme die Nullstelle von ${f()} = ${lin(m, t)}.`, -t / m, `${lin(m, t)} = 0, also ${X} = ${fr(-t, m)}`, { lab: lx, bruch: 1 }); },
    () => { const v = pk([1.5, 2, 2.5, 3, 1.2]), n = pk([8, 10, 12, 15, 16]), h0 = v * n; return Z(`Eine Kerze ist ${de(h0)} cm hoch und wird pro Stunde ${de(v)} cm kürzer. Nach wie vielen Stunden ist sie abgebrannt?`, n, `<i>h</i>(<i>t</i>) = ${de(h0)} − ${de(v)}<i>t</i> = 0, also <i>t</i> = ${fs(de(h0), de(v))} = ${n}`, { u: 'h' }); }
  ]]);

  /* ---------- 3 Geraden schneiden, Ungleichungen ---------- */
  const LT = '&lt;', GT = '&gt;', ugl = (s, k, gross, gleich) => `${X} ${gross ? (gleich ? '≥' : GT) : (gleich ? '≤' : LT)} ${de(k)}`;
  st.push([[
    () => { const x0 = rz(-5, 6), a = r(2, 5), b = rz(-5, 5); let c; do c = r(1, 6); while (c === a); const d = a * (x0 + b) - c * x0;
      return Z(`Löse die Gleichung ${a}(${lin(1, b)}) = ${lin(c, d)}.`, x0, `${lin(a, a * b)} = ${lin(c, d)}, also ${lin(a - c, 0)} = ${de(d - a * b)} und ${X} = ${de(x0)}`, { lab: lx }); },
    () => { const x0 = rz(-6, 6), a = r(2, 6), b = rz(-9, 9), c = -a * x0 + b; return Z(`Löse die Gleichung ${lin(-a, b)} = ${de(c)}.`, x0, `${lin(-a, 0)} = ${de(c - b)}, also ${X} = ${de(x0)}`, { lab: lx }); },
    () => { const p = -r(2, 9); let q; do q = -r(1, 9); while (q === p); const k = Math.min(p, q), g = Math.max(p, q);
      return W('Welche Aussage ist wahr?', `${de(k)} ${LT} ${de(g)}`, [`${de(k)} ${GT} ${de(g)}`, `${de(g)} ${LT} ${de(k)}`, `${de(-k)} ${LT} ${de(g)}`], `${de(k)} liegt auf der Zahlengeraden weiter links als ${de(g)}.`); },
    () => { const a = r(2, 5), b = rz(-6, 6), c = rz(-5, 12), x0 = rz(-3, 6), ok = a * x0 + b > c; return JN(`Erfüllt ${X} = ${de(x0)} die Ungleichung ${lin(a, b)} ${GT} ${de(c)}?`, ok, `Einsetzen: ${de(a * x0 + b)} ${ok ? GT : '≤'} ${de(c)}`); },
    () => { const { x0, a, b, c, d } = glg(); return Z(`Für welches ${X} haben die Terme ${lin(a, b)} und ${lin(c, d)} denselben Wert?`, x0, `${lin(a, b)} = ${lin(c, d)}, also ${X} = ${de(x0)}`, { lab: lx }); }
  ], [
    () => { const x0 = rz(-4, 4), y0 = rz(-5, 5), m1 = rz(-3, 3); let m2; do m2 = rz(-3, 3); while (m2 === m1); const t1 = y0 - m1 * x0, t2 = y0 - m2 * x0;
      return Z(`Berechne den Schnittpunkt der Geraden ${f()} = ${lin(m1, t1)} und ${f('g')} = ${lin(m2, t2)}.`, [x0, y0], `${lin(m1, t1)} = ${lin(m2, t2)} ergibt ${X} = ${de(x0)}; ${f('f', de(x0))} = ${de(y0)}. S(${de(x0)} | ${de(y0)})`, { lab: lxy }); },
    () => { const a = r(2, 6), k = rz(-5, 6), b = rz(-8, 8), c = a * k + b; return W(`Löse die Ungleichung ${lin(a, b)} ${GT} ${de(c)}.`, ugl(0, k, 1, 0), [ugl(0, k, 0, 0), ugl(0, k, 1, 1), ugl(0, k + 1, 1, 0)], `${lin(a, 0)} ${GT} ${de(c - b)}; geteilt durch ${a}: ${ugl(0, k, 1, 0)}`); },
    () => { const a = r(2, 6), k = rz(-6, 6), c = -a * k; return W(`Löse die Ungleichung ${lin(-a, 0)} ≤ ${de(c)}.`, ugl(0, k, 1, 1), [ugl(0, k, 0, 1), ugl(0, -k, 1, 1), ugl(0, -k, 0, 1)], `Beim Teilen durch ${de(-a)} dreht sich das Zeichen um: ${ugl(0, k, 1, 1)}`); },
    () => { const s = pk([10, 20, 25, 40, 50]), p1 = pk([0.2, 0.3]), p2 = p1 + pk([0.2, 0.3]), g2 = r(2, 6), g1 = g2 + (p2 - p1) * s;
      return Z(`Mietwagen A kostet ${eu(g1)} € Grundpreis und ${eu(p1)} € je km, Mietwagen B ${eu(g2)} € Grundpreis und ${eu(p2)} € je km. Bei welcher Strecke kosten beide gleich viel?`, s, `${de(g1)} + ${de(p1)}<i>s</i> = ${de(g2)} + ${de(p2)}<i>s</i>, also ${de(Math.round((g1 - g2) * 100) / 100)} = ${de(Math.round((p2 - p1) * 100) / 100)}<i>s</i> und <i>s</i> = ${s}`, { u: 'km' }); },
    () => { const x0 = rz(-6, 6), m = rz(-4, 4), t = -m * x0; return Z(`An welcher Stelle schneidet der Graph von ${f()} = ${lin(m, t)} die x-Achse?`, x0, `${lin(m, t)} = 0, also ${X} = ${de(x0)}`, { lab: lx }); }
  ], [
    () => { const x0 = rz(-4, 4), y0 = rz(-6, 6), m1 = rz(-4, 4); let m2; do m2 = rz(-4, 4); while (-m2 === m1); const t1 = y0 - m1 * x0, t2 = y0 + m2 * x0;
      return Z(`Berechne den Schnittpunkt von ${f()} = ${lin(m1, t1)} und ${f('g')} = ${de(t2)} ${m2 < 0 ? '+' : '−'} ${koefTxt(Math.abs(m2))}${X}.`, [x0, y0], `Gleichsetzen ergibt ${X} = ${de(x0)}, dann ${Y} = ${de(y0)}. S(${de(x0)} | ${de(y0)})`, { lab: lxy }); },
    () => { const m = rz(-3, 3), t = rz(-5, 5), typ = r(0, 2); let g, ok;
      if (typ === 0) { g = `${lin(m, t + pk([-3, -2, 2, 3]))}`; ok = 'keinen'; } else if (typ === 1) { const k = pk([2, 3]); g = `${fs(lin(k * m, k * t), k)}`; ok = 'unendlich viele'; } else { g = lin(m + pk([-1, 1, 2]), t); ok = 'genau einen'; }
      const o = { keinen: 'Keinen: Die Geraden sind parallel.', 'unendlich viele': 'Unendlich viele: Es ist dieselbe Gerade.', 'genau einen': 'Genau einen: Die Steigungen sind verschieden.' };
      return W(`Wie viele gemeinsame Punkte haben die Graphen von ${f()} = ${lin(m, t)} und ${f('g')} = ${g}?`, o[ok], Object.keys(o).filter(k => k !== ok).map(k => o[k]), o[ok]); },
    () => { const k = rz(-5, 5); let a, c; do { a = r(-3, 6); c = r(-3, 6); } while (a === c); const b = rz(-8, 8), d = (a - c) * k + b; const gross = a > c;
      return W(`Löse die Ungleichung ${lin(a, b)} ${LT} ${lin(c, d)}.`, ugl(0, k, !gross, 0), [ugl(0, k, gross, 0), ugl(0, k, !gross, 1), ugl(0, -k, !gross, 0)].filter((v, i, s) => s.indexOf(v) === i && v !== ugl(0, k, !gross, 0)), `${lin(a - c, 0)} ${LT} ${de(d - b)}${a - c < 0 ? ' – beim Teilen durch eine negative Zahl dreht sich das Zeichen' : ''}: ${ugl(0, k, !gross, 0)}`); },
    () => { const k = rz(-6, 6), a = r(2, 5), typ = pk(['≥', GT, '≤', LT]), iv = { '≥': `[${de(k)}; ∞[`, [GT]: `]${de(k)}; ∞[`, '≤': `]−∞; ${de(k)}]`, [LT]: `]−∞; ${de(k)}[` };
      return W(`Gib die Lösungsmenge von ${lin(a, -a * k)} ${typ} 0 in Intervallschreibweise an.`, `𝕃 = ${iv[typ]}`, Object.keys(iv).filter(t => t !== typ).map(t => `𝕃 = ${iv[t]}`), `${X} ${typ} ${de(k)}, also 𝕃 = ${iv[typ]}`); },
    () => { const vA = r(2, 4), vB = vA + pk([1, 2]), t = pk([50, 60, 80, 100, 120]), s0 = (vB - vA) * t;
      return Z(`Anna läuft mit ${vA} m/s los, Ben startet gleichzeitig ${s0} m hinter ihr mit ${vB} m/s. Nach wie vielen Sekunden holt Ben Anna ein?`, t, `${s0} + ${vA}<i>t</i> = ${vB}<i>t</i>, also <i>t</i> = ${fs(s0, vB - vA)} = ${t}`, { u: 's' }); }
  ]]);

  /* ---------- 4 Gebrochen-rationale Funktionen ---------- */
  st.push([[
    () => { const q = rz(-9, 9), b = rz(-8, 8), a = q * b; return Z(`Berechne ${fs(de(a), de(b))}.`, q, `${fs(de(a), de(b))} = ${de(q)}`, { lab: ['Ergebnis ='] }); },
    () => { let z, n; do { z = r(1, 9); n = r(2, 9); } while (AH.ggt(z, n) !== 1 || z === 1); return Z(`Gib den Kehrwert von ${fs(z, n)} an.`, n / z, `Zähler und Nenner tauschen: ${fr(n, z)}`, { lab: ['Kehrwert ='], bruch: 1 }); },
    () => { const P = pk([24, 36, 48, 60]), n = pk([2, 3, 4, 6].filter(v => P % v === 0)), m = pk([2, 3, 4, 6, 8, 12].filter(v => P % v === 0 && v !== n)); return Z(`${n} Maler brauchen für eine Halle ${P / n} Tage. Wie lange brauchen ${m} Maler, wenn alle gleich schnell arbeiten?`, P / m, `Die Arbeit sind ${P} „Maler-Tage“: ${fs(P, m)} = ${de(P / m)}`, { u: 'Tage' }); },
    () => { const x0 = pk([-6, -4, -3, -2, 2, 3, 4, 6]), a = x0 * rz(-4, 4); return Z(`Berechne ${fs(de(a), X)} für ${X} = ${de(x0)}.`, a / x0, `${fs(de(a), de(x0))} = ${de(a / x0)}`, { lab: ['Wert ='] }); },
    () => { const x0 = rz(-6, 6), d = rz(-5, 5), c = x0 * d; return Z(`Löse die Gleichung ${fs(de(c), X)} = ${de(d)}.`, x0, `${X} = ${fs(de(c), de(d))} = ${de(x0)}`, { lab: lx }); }
  ], [
    () => { const a = rz(-5, 5), b = rz(-6, 6), c = rz(-5, 5); return Z(`Für welches ${X} ist ${f()} = ${fs(de(a), xm(b))} ${c < 0 ? '−' : '+'} ${de(Math.abs(c))} nicht definiert?`, b, `Der Nenner ${xm(b)} wird null für ${X} = ${de(b)}.`, { lab: lx }); },
    () => { const a = rz(-5, 5), b = rz(-6, 6), c = rz(-5, 5); return Z(`Gib die waagrechte Asymptote des Graphen von ${f()} = ${fs(de(a), xm(b))} ${c < 0 ? '−' : '+'} ${de(Math.abs(c))} an.`, c, `Für große ${X} geht der Bruch gegen 0, also nähert sich der Graph ${Y} = ${de(c)}.`, { lab: [`${Y} =`] }); },
    () => { const a = rz(-6, 6), x0 = pk([-4, -3, -2, -0.5, 0.5, 2, 3, 4]); return Z(`Gegeben ist ${f()} = ${fs(de(a), X)}. Berechne ${f('f', de(x0))}.`, a / x0, `${fs(de(a), de(x0))} = ${fr(a * (Number.isInteger(x0) ? 1 : 2), x0 * (Number.isInteger(x0) ? 1 : 2))}`, { lab: [`${f('f', de(x0))} =`], bruch: 1 }); },
    () => { const b = rz(-4, 4); let x0; do x0 = rz(-5, 5); while (x0 + b === 0); const a = rz(-6, 6); return Z(`Gegeben ist ${f()} = ${fs(de(a), xm(-b))}. Berechne ${f('f', de(x0))}.`, a / (x0 + b), `${fs(de(a), `${kl(x0)} ${b < 0 ? '−' : '+'} ${de(Math.abs(b))}`)} = ${fr(a, x0 + b)}`, { lab: [`${f('f', de(x0))} =`], bruch: 1 }); },
    () => { const A = pk([24, 36, 48, 60, 72]), l = pk([3, 4, 6, 8, 12].filter(v => A % v === 0)); return Z(`Ein Rechteck hat den Flächeninhalt ${A} cm². Es ist ${l} cm lang. Wie breit ist es?`, A / l, `<i>b</i> = ${fs(A + ' cm²', l + ' cm')} = ${A / l} cm`, { u: 'cm' }); }
  ], [
    () => { const x0 = rz(-5, 6), b = rz(-4, 4), c = rz(-3, 3); if (x0 === b) return st[3][2][0](); const a = -c * (x0 - b);
      return Z(`Bestimme die Nullstelle von ${f()} = ${fs(de(a), xm(b))} ${c < 0 ? '−' : '+'} ${de(Math.abs(c))}.`, x0, `${fs(de(a), xm(b))} = ${de(-c)}, also ${xm(b)} = ${fr(a, -c)} und ${X} = ${de(x0)}`, { lab: lx }); },
    () => { const b = rz(-4, 4); let c; do c = rz(-4, 4); while (Math.abs(c) === Math.abs(b)); const t = (bb, cc) => `${Y} = ${fs(1, xm(bb))} ${cc < 0 ? '−' : '+'} ${de(Math.abs(cc))}`;
      return W(`Der Graph hat die senkrechte Asymptote ${X} = ${de(b)} und die waagrechte Asymptote ${Y} = ${de(c)}. Welcher Term passt?`, t(b, c), [t(-b, c), t(c, b), t(b, -c)], `Die Polstelle liegt dort, wo ${xm(b)} = 0 ist; der Summand ${de(c)} verschiebt nach ${c > 0 ? 'oben' : 'unten'}.`); },
    () => { const x0 = rz(-4, 4), y0 = rz(-6, 6); return Z(`Der Graph von ${f()} = ${fs('<i>a</i>', X)} geht durch P(${de(x0)} | ${de(y0)}). Bestimme <i>a</i>.`, x0 * y0, `${de(y0)} = ${fs('<i>a</i>', kl(x0))}, also <i>a</i> = ${de(x0 * y0)}`, { lab: ['<i>a</i> ='] }); },
    () => { const p = rz(-5, 5); let q; do q = rz(-5, 5); while (q === -p); const m = s => `ℝ \\ {${s}}`, so = (a, b) => [a, b].sort((u, v) => u - v).map(de).join('; ');
      return W(`Gib die Definitionsmenge von ${f()} = ${fs(1, `(${xm(p)})(${xm(-q)})`)} an.`, m(so(p, -q)), [m(so(-p, q)), m(so(p, q)), 'ℝ'].filter(v => v !== m(so(p, -q))), `Der Nenner wird null für ${X} = ${de(p)} und für ${X} = ${de(-q)}.`); },
    () => { const v = pk([40, 50, 60, 80, 100, 120]), t = pk([0.5, 1.5, 2, 2.5, 3]), s = v * t; return Z(`Für eine Fahrt von ${s} km gilt <i>t</i> = ${fs(s, '<i>v</i>')} (<i>t</i> in h, <i>v</i> in km/h). Wie lange dauert die Fahrt mit ${v} km/h?`, t, `<i>t</i> = ${fs(s, v)} = ${de(t)}`, { u: 'h' }); }
  ]]);

  /* ---------- 5 Bruchterme ---------- */
  st.push([[
    () => { const n1 = pk([2, 3, 4, 5, 6]), n2 = pk([3, 4, 5, 6, 8].filter(v => v !== n1)), z1 = r(1, n1 - 1), z2 = r(1, n2 - 1); return Z(`Berechne ${fs(z1, n1)} + ${fs(z2, n2)}.`, z1 / n1 + z2 / n2, `= ${fr(z1 * n2 + z2 * n1, n1 * n2)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { let z, n; do { z = r(1, 7); n = r(z + 1, 9); } while (AH.ggt(z, n) !== 1); const k = r(2, 6), fl = [fs(z + k, n + k), fs(z, n * k), fs(z * k, n), fs(n, z)].filter((v, i, s) => s.indexOf(v) === i && v !== fs(z, n)).slice(0, 3);
      return W(`Kürze ${fs(z * k, n * k)} vollständig.`, fs(z, n), fl, `Zähler und Nenner durch ${k} teilen: ${fs(z, n)}`); },
    () => { const b = r(2, 9), a = r(1, b - 1), d = r(2, 9), c = r(1, d - 1); return Z(`Berechne ${fs(a, b)} · ${fs(c, d)}.`, a * c / (b * d), `= ${glk(a * c, b * d)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const a = r(1, 7), b = r(2, 9), c = r(1, 7), d = r(2, 9); return Z(`Dividiere ${fs(a, b)} durch ${fs(c, d)}.`, a * d / (b * c), `Mit dem Kehrwert malnehmen: ${fs(a, b)} · ${fs(d, c)} = ${fr(a * d, b * c)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const a = pk([2, 3, 4, 5, 10]), n = a === 10 ? pk([1, 2]) : pk([1, 2, 3].filter(e => a ** e <= 125)); return Z(`Berechne ${a}<sup>−${n}</sup>.`, 1 / a ** n, `${a}<sup>−${n}</sup> = ${fs(1, a + (n > 1 ? `<sup>${n}</sup>` : ''))} = ${fs(1, a ** n)}`, { lab: ['Ergebnis ='], bruch: 1 }); }
  ], [
    () => { const a = rz(-6, 6), b = rz(-6, 6); if (a === -b) return st[4][1][0](); return Z(`Für welches ${X} ist der Bruchterm ${fs(lin(1, a), xm(b))} nicht definiert?`, b, `Der Nenner ${xm(b)} wird null für ${X} = ${de(b)}.`, { lab: lx }); },
    () => { const a = r(2, 5), b = r(1, 5), x0 = r(1, 6); return Z(`Berechne den Wert von ${fs(lin(a, 0), lin(1, b))} für ${X} = ${x0}.`, a * x0 / (x0 + b), `${glk(a * x0, x0 + b)}`, { lab: ['Wert ='], bruch: 1 }); },
    () => { const a = pk([2, 4, 6, 3, 9]), b = pk([3, 6, 9, 4, 8].filter(v => v !== a)), g = AH.ggt(a, b), z = a / g, n = b / g, nx = (k) => k === 1 ? X : k + X;
      return W(`Kürze ${fs(a + X, b + X + '²')} vollständig.`, fs(z, nx(n)), [fs(z + X, n), fs(z, n), fs(a, nx(b))].filter((v, i, s) => s.indexOf(v) === i && v !== fs(z, nx(n))), `Durch ${g === 1 ? '' : g}${X} kürzen: ${fs(z, nx(n))}`); },
    () => { const a = r(1, 7), b = r(1, 7); return W(`Fasse zusammen: ${fs(a, X)} + ${fs(b, X)}`, fs(a + b, X), [fs(a + b, '2' + X), fs(a * b, X), fs(a + b, X + '²')].filter(v => v !== fs(a + b, X)), `Gleiche Nenner: Zähler addieren, ${fs(a + b, X)}`); },
    () => { const a = r(2, 6), b = r(1, 9), g = AH.ggt(a, b), z = b / g, n = a / g, nx = n === 1 ? X : n + X; return W(`Berechne ${fs(X, a)} · ${fs(b, X + '²')}.`, fs(z, nx), [fs(b, a), fs((b === 1 ? '' : b) + X, a), fs(z, nx + '²')].filter((v, i, s) => s.indexOf(v) === i && v !== fs(z, nx)), `${fs((b === 1 ? '' : b) + X, a + X + '²')} = ${fs(z, nx)}`); }
  ], [
    () => { const k = r(2, 5); return W(`Fasse zusammen: ${fs(1, X)} + ${fs(1, k + X)}`, fs(k + 1, k + X), [fs(2, (k + 1) + X), fs(2, k + X), fs(k + 1, X)], `Hauptnenner ${k}${X}: ${fs(k, k + X)} + ${fs(1, k + X)} = ${fs(k + 1, k + X)}`); },
    () => { const a = r(1, 9); return W(`Kürze ${fs(`${X}² − ${a * a}`, lin(1, a))} vollständig.`, lin(1, -a), [lin(1, a), lin(1, -a * a), `${X} − ${a}²`].filter(v => v !== lin(1, -a)), `${X}² − ${a * a} = (${lin(1, a)})(${lin(1, -a)}), also bleibt ${lin(1, -a)}`); },
    () => { const c = rz(-5, 5); return W(`Welcher Hauptnenner passt für ${fs(3, X)} und ${fs(2, lin(1, c))}?`, `${X}(${lin(1, c)})`, [lin(1, c), lin(2, c), `${X}²`], `Beide Nenner haben keinen gemeinsamen Faktor, also wird multipliziert: ${X}(${lin(1, c)})`); },
    () => { const a = r(1, 9), x0 = r(2, 9); return Z(`Berechne ${fs(lin(1, a), X)} − ${fs(a, X)} für ${X} = ${x0}.`, 1, `${fs(lin(1, a) + ' − ' + a, X)} = ${fs(X, X)} = 1 – für jedes ${X} ≠ 0`, { lab: ['Wert ='] }); },
    () => { const a = r(2, 7), m = s => `ℝ \\ {${s}}`; return W(`Gib die Definitionsmenge des Bruchterms ${fs(3, `${X}² − ${a * a}`)} an.`, m(`−${a}; ${a}`), [m(a), m(`0; ${a}`), 'ℝ'], `${X}² = ${a * a} gilt für ${X} = ${a} und ${X} = −${a}.`); }
  ]]);

  /* ---------- 6 Bruchgleichungen und Formeln ---------- */
  st.push([[
    () => { const a = r(2, 9), b = rz(-9, 9); return Z(`Löse die Gleichung ${fs(X, a)} = ${de(b)}.`, a * b, `${X} = ${de(b)} · ${a} = ${de(a * b)}`, { lab: lx }); },
    () => { let a, b; do { a = r(2, 9); b = rz(-20, 20); } while (b % a === 0); return Z(`Löse die Gleichung ${a}${X} = ${de(b)}.`, b / a, `${X} = ${fr(b, a)}`, { lab: lx, bruch: 1 }); },
    () => { const v = pk([40, 50, 60, 75, 80, 90]), t = pk([2, 3, 4, 1.5, 2.5]), s = v * t; return Z(`Ein Zug fährt ${de(s)} km in ${de(t)} h. Berechne seine Durchschnittsgeschwindigkeit <i>v</i> = ${fs('<i>s</i>', '<i>t</i>')}.`, v, `<i>v</i> = ${fs(de(s) + ' km', de(t) + ' h')} = ${v} km/h`, { u: 'km/h' }); },
    () => { const b = pk([2, 3, 4, 5, 6, 8]), a = r(1, b - 1), k = r(2, 5), c = b * k, x0 = a * k; return Z(`Löse die Gleichung ${fs(a, b)} = ${fs(X, c)}.`, x0, `${X} = ${fs(a, b)} · ${c} = ${x0}`, { lab: lx }); },
    () => { const a = r(1, 6), b = r(a + 1, 9), m = r(2, 4), c = a * m, x0 = b * m; return Z(`Löse die Gleichung ${fs(a, b)} = ${fs(c, X)}.`, x0, `Über Kreuz: ${a}${X} = ${b} · ${c}, also ${X} = ${fs(b * c, a)} = ${x0}`, { lab: lx }); }
  ]]);
  st[5].push([
    () => { const x0 = rz(-6, 6), d = rz(-5, 5), a = x0 * d; return Z(`Löse die Gleichung ${fs(de(a), X)} = ${de(d)}.`, x0, `${X} = ${fs(de(a), de(d))} = ${de(x0)}`, { lab: lx }); },
    () => { const c = rz(-4, 4), q = rz(-5, 5), b = rz(-5, 5), a = c * q, x0 = q - b; if (x0 + b === 0) return st[5][1][1](); return Z(`Löse die Gleichung ${fs(de(a), lin(1, b))} = ${de(c)}.`, x0, `${lin(1, b)} = ${fs(de(a), de(c))} = ${de(q)}, also ${X} = ${de(x0)}`, { lab: lx }); },
    () => { const F = pk([['<i>v</i>', '<i>s</i>', '<i>t</i>', 'Geschwindigkeit'], ['<i>ρ</i>', '<i>m</i>', '<i>V</i>', 'Dichte'], ['<i>p</i>', '<i>F</i>', '<i>A</i>', 'Druck']]), [g, z, n] = F;
      return W(`Stelle die Formel ${g} = ${fs(z, n)} nach ${n} um.`, `${n} = ${fs(z, g)}`, [`${n} = ${z} · ${g}`, `${n} = ${fs(g, z)}`, `${n} = ${z} − ${g}`], `${g} · ${n} = ${z}, also ${n} = ${fs(z, g)}`); },
    () => { const rho = pk([2.7, 7.8, 0.9, 8.9, 1.2, 11.3]), V = pk([10, 20, 50, 100, 200]), m = Math.round(rho * V * 10) / 10; return Z(`Ein Körper hat die Masse ${de(m)} g und das Volumen ${V} cm³. Berechne seine Dichte <i>ρ</i> = ${fs('<i>m</i>', '<i>V</i>')}.`, rho, `<i>ρ</i> = ${fs(de(m) + ' g', V + ' cm³')} = ${de(rho)} g/cm³`, { u: 'g/cm³' }); },
    () => { const b = r(2, 9), c = r(2, 9), x0 = r(2, 12), a = b * x0 / c; if (!Number.isInteger(a)) return st[5][1][4](); return Z(`Löse die Gleichung ${fs(a, X)} = ${fs(b, c)}.`, x0, `Über Kreuz: ${b}${X} = ${a} · ${c}, also ${X} = ${fs(a * c, b)} = ${x0}`, { lab: lx }); }
  ]);
  st[5].push([
    () => { let x0, b, d, a, c; do { x0 = rz(-6, 8); b = rz(-5, 5); d = rz(-5, 5); const k = rz(-3, 3); a = k * (x0 - b); c = k * (x0 + d); } while (x0 === b || x0 === -d || a === c || a === 0 || c === 0 || b === -d);
      return Z(`Löse die Gleichung ${fs(de(a), xm(b))} = ${fs(de(c), xm(-d))}.`, x0, `Über Kreuz: ${de(a)}(${xm(-d)}) = ${de(c)}(${xm(b)}), also ${de(a - c)}${X} = ${de(-a * d - c * b)} und ${X} = ${de(x0)}; ${X} = ${de(x0)} ist erlaubt.`, { lab: lx }); },
    () => { const k = pk([2, 3]), x0 = r(1, 6), z = k + 1, n = k * x0; return Z(`Löse die Gleichung ${fs(1, X)} + ${fs(1, k + X)} = ${fr(z, n)}.`, x0, `Links steht ${fs(k + 1, k + X)}; aus ${fs(k + 1, k + X)} = ${fr(z, n)} folgt ${X} = ${x0}`, { lab: lx }); },
    () => W(`Stelle die Formel <i>A</i> = ${fs(1, 2)} · <i>g</i> · <i>h</i> nach <i>h</i> um.`, `<i>h</i> = ${fs('2<i>A</i>', '<i>g</i>')}`, [`<i>h</i> = ${fs('<i>A</i>', '2<i>g</i>')}`, `<i>h</i> = ${fs('2<i>g</i>', '<i>A</i>')}`, `<i>h</i> = 2<i>A</i> − <i>g</i>`], `Mal 2 und durch <i>g</i> teilen: <i>h</i> = ${fs('2<i>A</i>', '<i>g</i>')}`),
    () => { const a = rz(-6, 6); return W(`Löse die Gleichung ${fs(X, xm(a))} = ${fs(de(a), xm(a))}.`, 'Es gibt keine Lösung.', [`${X} = ${de(a)}`, `${X} = 0`, `Jede Zahl außer ${de(a)}`], `Über Kreuz ergibt ${X} = ${de(a)}. Dort ist der Nenner aber null – ${de(a)} ist ausgeschlossen. 𝕃 = { }`); },
    () => { const [p, q] = pk([[6, 3], [12, 4], [10, 15], [20, 5], [12, 6], [4, 12], [6, 12]]), t = p * q / (p + q); return Z(`Pumpe A füllt ein Becken allein in ${p} h, Pumpe B allein in ${q} h. Wie lange brauchen beide zusammen?`, t, `In einer Stunde schaffen sie ${fs(1, p)} + ${fs(1, q)} = ${fr(p + q, p * q)} des Beckens, also <i>t</i> = ${fr(p * q, p + q)} h`, { u: 'h' }); }
  ]);

  /* ---------- 7 Zufallsexperimente ---------- */
  st.push([[
    () => { const n = pk([2, 4, 5, 10, 20, 25, 50]), z = r(1, n - 1); return Z(`Schreibe ${fs(z, n)} in Prozent.`, 100 * z / n, `${fs(z, n)} = ${fs(100 * z / n, 100)} = ${de(100 * z / n)} %`, { u: '%' }); },
    () => { const n = pk([20, 25, 40, 50, 200]), k = r(1, n - 1), p = 100 * k / n; if (!Number.isInteger(p * 2)) return st[6][0][1](); return Z(`Von ${n} Befragten sagen ${k} „ja“. Wie viel Prozent sind das?`, p, `${fs(k, n)} = ${de(p)} %`, { u: '%' }); },
    () => { const n = pk([20, 25, 40, 50, 100]), k = r(1, n - 1); return Z(`Bei ${n} Würfen fällt ${k}-mal eine Sechs. Gib die relative Häufigkeit als Dezimalzahl an.`, k / n, `${fs(k, n)} = ${de(k / n)}`, { lab: ['<i>h</i> ='], bruch: 1 }); },
    () => { const p = pk([5, 10, 20, 25, 40, 60, 75, 80]); return Z(`Schreibe ${p} % als vollständig gekürzten Bruch.`, p / 100, `${fs(p, 100)} = ${fr(p, 100)}`, { lab: ['Bruch ='], bruch: 1 }); },
    () => { const c = mische([[0.3, '0,3'], [0.25, fs(1, 4)], [0.28, '28 %'], [2 / 7, fs(2, 7)], [0.35, fs(7, 20)], [0.2, fs(1, 5)]]).slice(0, 4), m = c.reduce((a, b) => b[0] > a[0] ? b : a);
      return W('Welche Zahl ist am größten?', m[1], c.filter(v => v !== m).map(v => v[1]), `${c.map(v => `${v[1]} ≈ ${de(Math.round(v[0] * 1000) / 1000)}`).join('; ')}`); }
  ], [
    () => { const E = pk([['eine gerade Zahl', 3], ['eine Primzahl', 3], ['eine Zahl größer als 4', 2], ['eine Zahl kleiner als 3', 2], ['ein Vielfaches von 3', 2], ['höchstens eine 2', 2], ['keine 6', 5], ['mindestens eine 3', 4]]);
      return Z(`Ein Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für ${E[0]}?`, E[1] / 6, `${E[1]} von 6 gleich wahrscheinlichen Ergebnissen: <i>P</i> = ${fr(E[1], 6)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const ro = r(1, 6), bl = r(1, 6), gr = r(0, 4), F = pk([['rot', ro], ['blau', bl]]), n = ro + bl + gr; return Z(`In einer Urne liegen ${ro} rote, ${bl} blaue${gr ? ` und ${gr} grüne` : ''} Kugeln. Eine wird zufällig gezogen. Wie groß ist <i>P</i>(${F[0]})?`, F[1] / n, `<i>P</i>(${F[0]}) = ${fr(F[1], n)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const n = pk([50, 80, 100, 200, 250]), k = r(Math.round(n / 9), Math.round(n / 4)); return Z(`Ein Kronkorken wird ${n}-mal geworfen und landet ${k}-mal auf dem Rücken. Wie groß ist die relative Häufigkeit dafür?`, k / n, `<i>h</i> = ${fs(k, n)} = ${de(Math.round(k / n * 1e4) / 1e4)}`, { lab: ['<i>h</i> ='], bruch: 1 }); },
    () => { const ja = pk(['Einen fairen Würfel werfen', 'Aus einer Urne mit gleich großen Kugeln ziehen', 'Ein Glücksrad mit gleich großen Feldern drehen']), nein = mische(['Eine Reißzwecke werfen', 'Einen Kronkorken werfen', 'Einen Quader mit verschieden großen Seiten werfen', 'Ein Glücksrad mit verschieden großen Feldern drehen']).slice(0, 3);
      return W('Welches ist ein Laplace-Experiment, bei dem alle Ergebnisse gleich wahrscheinlich sind?', ja, nein, `${ja}: Alle Ergebnisse haben dieselbe Wahrscheinlichkeit.`); },
    () => { const n = pk([4, 5, 6, 8, 10, 12]), k = r(1, n - 1); return Z(`Ein Glücksrad hat ${n} gleich große Felder, ${k} davon sind rot. Wie groß ist die Wahrscheinlichkeit für Rot?`, k / n, `<i>P</i>(rot) = ${fr(k, n)}`, { lab: ['<i>P</i> ='], bruch: 1 }); }
  ], [
    () => { const a = pk([30, 45, 60, 90, 120, 135, 150, 72, 40]); return Z(`Bei einem Glücksrad hat das blaue Feld einen Mittelpunktswinkel von ${a}°. Wie groß ist die Wahrscheinlichkeit für Blau?`, a / 360, `<i>P</i> = ${fs(a + '°', '360°')} = ${fr(a, 360)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const N = pk([10, 12, 15, 20, 30]), pr = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29].filter(p => p <= N).length; return Z(`Aus den Zahlen 1 bis ${N} wird eine zufällig gewählt. Wie groß ist die Wahrscheinlichkeit, eine Primzahl zu erhalten?`, pr / N, `Es gibt ${pr} Primzahlen bis ${N}: <i>P</i> = ${fr(pr, N)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const ro = r(2, 7), n = ro + r(2, 8); return Z(`In einer Urne sind ${n} Kugeln, ${ro} davon rot. Wie groß ist die Wahrscheinlichkeit, keine rote Kugel zu ziehen?`, 1 - ro / n, `Gegenereignis: 1 − ${fs(ro, n)} = ${fr(n - ro, n)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const [n, z, nn, t] = pk([[600, 1, 6, 'eine Sechs'], [300, 1, 6, 'eine Eins'], [200, 1, 4, 'Rot (ein Viertel des Glücksrads)'], [500, 1, 5, 'Gelb (ein Fünftel des Glücksrads)'], [900, 1, 3, 'eine Zahl größer als 4']]);
      return Z(`Es wird ${n}-mal gespielt. Wie oft erwartest du ungefähr ${t}?`, n * z / nn, `${n} · ${fs(z, nn)} = ${n * z / nn}`, { u: 'mal' }); },
    () => { const ro = r(3, 7), bl = r(2, 6); return Z(`In einer Urne liegen ${ro} rote und ${bl} blaue Kugeln. Eine rote wird gezogen und nicht zurückgelegt. Wie groß ist jetzt die Wahrscheinlichkeit für Rot?`, (ro - 1) / (ro + bl - 1), `Jetzt sind es ${ro - 1} rote von ${ro + bl - 1} Kugeln: ${fr(ro - 1, ro + bl - 1)}`, { lab: ['<i>P</i> ='], bruch: 1 }); }
  ]]);

  /* ---------- 8 Zählen und Baumdiagramm ---------- */
  const summe = s => { let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) n++; return n; };
  st.push([[
    () => { const a = r(2, 5), b = r(3, 6); return Z(`Mia hat ${a} Hosen und ${b} Pullover. Wie viele verschiedene Kombinationen aus Hose und Pullover gibt es?`, a * b, `${a} · ${b} = ${a * b}`, { u: '' }); },
    () => { const a = r(2, 4), b = r(3, 5), c = r(2, 4); return Z(`Ein Menü besteht aus Vorspeise, Hauptgericht und Nachtisch. Zur Wahl stehen ${a} Vorspeisen, ${b} Hauptgerichte und ${c} Nachtische. Wie viele Menüs sind möglich?`, a * b * c, `${a} · ${b} · ${c} = ${a * b * c}`); },
    () => { const [z, n] = pk([[10, 3], [10, 4], [6, 3], [5, 4]]); return Z(`Ein Zahlenschloss hat ${n} Ringe mit je ${z} Zeichen. Wie viele Einstellungen gibt es?`, z ** n, `${Array(n).fill(z).join(' · ')} = ${z ** n}`); },
    () => { const a = r(2, 5), b = r(2, 6); return Z(`Wie viel ist ${fs(1, a)} von ${fs(1, b)}?`, 1 / (a * b), `${fs(1, a)} · ${fs(1, b)} = ${fs(1, a * b)}`, { lab: ['Ergebnis ='], bruch: 1 }); },
    () => { const [t, v] = pk([['zweimal gewürfelt', 36], ['dreimal eine Münze geworfen', 8], ['einmal gewürfelt und einmal eine Münze geworfen', 12], ['zweimal eine Münze geworfen', 4]]); return Z(`Es wird ${t}. Wie viele mögliche Ergebnisse gibt es?`, v, t.includes('dreimal') ? '2 · 2 · 2 = 8' : t.includes('zweimal gew') ? '6 · 6 = 36' : t.includes('einmal gew') ? '6 · 2 = 12' : '2 · 2 = 4'); }
  ], [
    () => { const s = r(3, 11); return Z(`Zwei Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit für die Augensumme ${s}?`, summe(s) / 36, `${summe(s)} von 36 Paaren haben die Summe ${s}: ${fr(summe(s), 36)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const [t, z, n] = pk([['zweimal Wappen', 1, 4], ['genau einmal Wappen', 2, 4], ['mindestens einmal Wappen', 3, 4]]); return Z(`Zwei Münzen werden geworfen. Wie groß ist die Wahrscheinlichkeit für ${t}?`, z / n, `Ergebnisse WW, WZ, ZW, ZZ: ${fr(z, n)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const [t, z] = pk([['einen Pasch (zwei gleiche Zahlen)', 6], ['zwei gerade Zahlen', 9], ['als erste Zahl eine Sechs', 6], ['zwei Zahlen größer als 4', 4]]); return Z(`Zwei Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit für ${t}?`, z / 36, `${z} von 36 Paaren: ${fr(z, 36)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const n = r(3, 5), fak = [1, 1, 2, 6, 24, 120][n]; return Z(`${n} Freunde stellen sich für ein Foto in eine Reihe. Wie viele Reihenfolgen gibt es?`, fak, `${Array.from({ length: n }, (_, i) => n - i).join(' · ')} = ${fak}`); },
    () => { const ro = r(2, 4), bl = r(2, 4), n = ro + bl; return Z(`In einer Urne liegen ${ro} rote und ${bl} blaue Kugeln. Es wird zweimal mit Zurücklegen gezogen. Wie groß ist <i>P</i>(beide rot)?`, ro * ro / (n * n), `${fs(ro, n)} · ${fs(ro, n)} = ${fr(ro * ro, n * n)}`, { lab: ['<i>P</i> ='], bruch: 1 }); }
  ], [
    () => { const gr = Math.random() < .5, s = gr ? r(9, 11) : r(3, 5); let z = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (gr ? a + b >= s : a + b <= s) z++;
      return Z(`Zwei Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit, dass die Augensumme ${gr ? 'mindestens' : 'höchstens'} ${s} ist?`, z / 36, `${z} von 36 Paaren: ${fr(z, 36)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const k = r(0, 3), z = [1, 3, 3, 1][k]; return Z(`Eine Münze wird dreimal geworfen. Wie groß ist die Wahrscheinlichkeit für ${['kein Wappen', 'genau einmal Wappen', 'genau zweimal Wappen', 'dreimal Wappen'][k]}?`, z / 8, `${z} von 8 gleich wahrscheinlichen Ergebnissen: ${fr(z, 8)}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const n = r(4, 7); return Z(`Wie viele dreistellige Zahlen kann man aus den Ziffern 1 bis ${n} bilden, wenn keine Ziffer doppelt vorkommt?`, n * (n - 1) * (n - 2), `${n} · ${n - 1} · ${n - 2} = ${n * (n - 1) * (n - 2)}`); },
    () => { const ro = r(2, 5), bl = r(2, 4), n = ro + bl; return Z(`In einer Urne liegen ${ro} rote und ${bl} blaue Kugeln. Es wird zweimal ohne Zurücklegen gezogen. Wie groß ist <i>P</i>(beide rot)?`, ro * (ro - 1) / (n * (n - 1)), `${fs(ro, n)} · ${fs(ro - 1, n - 1)} = ${fr(ro * (ro - 1), n * (n - 1))}`, { lab: ['<i>P</i> ='], bruch: 1 }); },
    () => { const ro = r(2, 4), bl = r(2, 4), n = ro + bl; return Z(`In einer Urne liegen ${ro} rote und ${bl} blaue Kugeln. Es wird zweimal mit Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit für genau eine rote Kugel?`, 2 * ro * bl / (n * n), `rot-blau oder blau-rot: 2 · ${fs(ro, n)} · ${fs(bl, n)} = ${fr(2 * ro * bl, n * n)}`, { lab: ['<i>P</i> ='], bruch: 1 }); }
  ]]);

  /* ---------- 9 Lineare Gleichungssysteme ---------- */
  const gs = (a, b, c) => `${lin(a, 0)}${b < 0 ? ' − ' : ' + '}${Math.abs(b) === 1 ? '' : de(Math.abs(b))}${Y} = ${de(c)}`;
  const sys = (g1, g2) => `<span class="gls">${g1}<br>${g2}</span>`;
  st.push([[
    () => { const a = r(2, 7), x0 = rz(-6, 9), b = rz(-9, 9), c = a * x0 + b; return Z(`Löse die Gleichung ${lin(a, b)} = ${de(c)}.`, x0, `${X} = ${de(x0)}`, { lab: lx }); },
    () => { const m = rz(-4, 4), t = rz(-6, 6), x0 = rz(-4, 4); return Z(`Setze ${X} = ${de(x0)} in ${Y} = ${lin(m, t)} ein.`, m * x0 + t, `${Y} = ${de(m)} · ${kl(x0)} ${t < 0 ? '−' : '+'} ${de(Math.abs(t))} = ${de(m * x0 + t)}`, { lab: [`${Y} =`] }); },
    () => { const m = rz(-3, 3), t = rz(-5, 5), x0 = rz(-4, 4), ok = Math.random() < .5, y0 = ok ? m * x0 + t : m * x0 + t + pk([-2, -1, 1, 2]); return JN(`Liegt der Punkt (${de(x0)} | ${de(y0)}) auf der Geraden ${Y} = ${lin(m, t)}?`, ok, `${de(m)} · ${kl(x0)} ${t < 0 ? '−' : '+'} ${de(Math.abs(t))} = ${de(m * x0 + t)}`); },
    () => { const a = rz(-4, 5), b = rz(-4, 5), x0 = rz(-4, 4), y0 = rz(-4, 4); return Z(`Berechne ${gs(a, b, 0).replace(' = 0', '')} für ${X} = ${de(x0)} und ${Y} = ${de(y0)}.`, a * x0 + b * y0, `${de(a)} · ${kl(x0)} + ${de(b)} · ${kl(y0)} = ${de(a * x0 + b * y0)}`, { lab: ['Wert ='] }); },
    () => { const a = r(2, 6), c = rz(-9, 9); return W(`Löse ${lin(a, 0)} + ${Y} = ${de(c)} nach ${Y} auf.`, `${Y} = ${de(c)} − ${a}${X}`, [`${Y} = ${a}${X} − ${de(c)}`, `${Y} = ${de(c)} + ${a}${X}`, `${Y} = ${fs(`${de(c)} − ${X}`, a)}`], `${a}${X} auf beiden Seiten abziehen.`); }
  ], [
    () => { const x0 = rz(-4, 5), m = r(2, 4), y0 = m * x0, s = x0 + y0; return Z(`Löse das Gleichungssystem ${sys(`${Y} = ${m}${X}`, `${X} + ${Y} = ${de(s)}`)}`, [x0, y0], `Einsetzen: ${X} + ${m}${X} = ${de(s)}, also ${X} = ${de(x0)} und ${Y} = ${de(y0)}`, { lab: lxy }); },
    () => { const x0 = rz(-4, 5), d = rz(-5, 5), y0 = x0 + d, a = r(2, 4), c = a * x0 + y0; return Z(`Löse das Gleichungssystem ${sys(`${Y} = ${lin(1, d)}`, `${lin(a, 0)} + ${Y} = ${de(c)}`)}`, [x0, y0], `Einsetzen: ${a}${X} + ${lin(1, d)} = ${de(c)}, also ${X} = ${de(x0)}, ${Y} = ${de(y0)}`, { lab: lxy }); },
    () => { const x0 = rz(-4, 4), y0 = rz(-4, 4), a = rz(-3, 3), b = rz(-3, 3), ok = Math.random() < .5, c2 = 2 * x0 - y0 + (ok ? 0 : pk([-1, 1, 2]));
      return JN(`Ist (${de(x0)} | ${de(y0)}) eine Lösung des Gleichungssystems ${sys(gs(a, b, a * x0 + b * y0), gs(2, -1, c2))}?`, ok, ok ? 'Beide Gleichungen stimmen.' : `Die erste stimmt, die zweite nicht: ${de(2 * x0 - y0)} ≠ ${de(c2)}`); },
    () => { const x0 = rz(-3, 8), y0 = rz(-5, 5); return Z(`Löse das Gleichungssystem ${sys(`${X} + ${Y} = ${de(x0 + y0)}`, `${X} − ${Y} = ${de(x0 - y0)}`)}`, [x0, y0], `Addieren: 2${X} = ${de(2 * x0)}, also ${X} = ${de(x0)} und ${Y} = ${de(y0)}`, { lab: lxy }); },
    () => { const x0 = rz(-3, 3), y0 = rz(-3, 3), m1 = pk([-2, -1, 1, 2]); let m2; do m2 = pk([-2, -1, 1, 2, 0.5]); while (m2 === m1); const t1 = y0 - m1 * x0, t2 = y0 - m2 * x0; if (Math.abs(t1) > 5 || Math.abs(t2) > 5) return st[8][1][4]();
      return Z(`Lies die Lösung des Gleichungssystems aus der Zeichnung ab.${ks({ g: [[m1, t1, '#1d57d6'], [m2, t2, '#d9442e']] })}`, [x0, y0], `Die Geraden schneiden sich in (${de(x0)} | ${de(y0)}).`, { lab: lxy }); }
  ], [
    () => { let a1, b1, a2, b2; do { a1 = rz(-4, 5); b1 = rz(-4, 5); a2 = rz(-4, 5); b2 = rz(-4, 5); } while (a1 * b2 - a2 * b1 === 0); const x0 = rz(-5, 5), y0 = rz(-5, 5);
      return Z(`Löse das Gleichungssystem ${sys(gs(a1, b1, a1 * x0 + b1 * y0), gs(a2, b2, a2 * x0 + b2 * y0))}`, [x0, y0], `Lösung (${de(x0)} | ${de(y0)}) – Probe in beiden Gleichungen.`, { lab: lxy }); },
    () => { const a = rz(-3, 4), b = rz(-3, 4), c = rz(-6, 6), typ = r(0, 2), k = pk([2, 3, -2]); let g2, ok;
      if (typ === 0) { g2 = gs(k * a, k * b, k * c + pk([-2, -1, 1, 2])); ok = 'keine'; } else if (typ === 1) { g2 = gs(k * a, k * b, k * c); ok = 'unendlich viele'; } else { g2 = gs(a + 1, b - 1 === 0 ? 2 : b - 1, c); ok = 'genau eine'; if (a * (b - 1 === 0 ? 2 : b - 1) - (a + 1) * b === 0) return st[8][2][1](); }
      const o = { keine: 'Keine Lösung', 'unendlich viele': 'Unendlich viele Lösungen', 'genau eine': 'Genau eine Lösung' };
      return W(`Wie viele Lösungen hat das Gleichungssystem ${sys(gs(a, b, c), g2)}`, o[ok], Object.keys(o).filter(v => v !== ok).map(v => o[v]), ok === 'keine' ? 'Die linken Seiten sind Vielfache voneinander, die rechten nicht: parallele Geraden.' : ok === 'unendlich viele' ? 'Die zweite Gleichung ist ein Vielfaches der ersten: dieselbe Gerade.' : 'Die Geraden haben verschiedene Steigungen.'); },
    () => { const k = r(3, 12), h = r(4, 15); return Z(`Auf einem Hof leben Hühner und Kaninchen, zusammen ${h + k} Tiere mit ${2 * h + 4 * k} Beinen. Wie viele Kaninchen sind es?`, k, `<i>h</i> + <i>k</i> = ${h + k} und 2<i>h</i> + 4<i>k</i> = ${2 * h + 4 * k}; daraus 2<i>k</i> = ${2 * k}, <i>k</i> = ${k}`, { u: 'Kaninchen' }); },
    () => { const e = pk([8, 9, 10, 12]), c = pk([4, 5, 6]), ne = r(2, 6), nk = r(2, 9); return Z(`Eine Gruppe aus ${ne + nk} Personen zahlt für den Zoo ${ne * e + nk * c} €. Erwachsene zahlen ${e} €, Kinder ${c} €. Wie viele Kinder sind dabei?`, nk, `<i>e</i> + <i>k</i> = ${ne + nk} und ${e}<i>e</i> + ${c}<i>k</i> = ${ne * e + nk * c}; daraus <i>k</i> = ${nk}`, { u: 'Kinder' }); },
    () => { const a = r(1, 5), b = r(1, 5), d = r(1, 5), x0 = rz(-5, 5), y0 = rz(-5, 5); return Z(`Löse das Gleichungssystem ${sys(gs(a, b, a * x0 + b * y0), gs(d, -b, d * x0 - b * y0))}`, [x0, y0], `Addieren: ${lin(a + d, 0)} = ${de((a + d) * x0)}, also ${X} = ${de(x0)}; Einsetzen ergibt ${Y} = ${de(y0)}`, { lab: lxy }); }
  ]]);

  /* ---------- 10 Kreis (π ≈ 3) ---------- */
  const pi3 = 'Mit π ≈ 3 rechnen.';
  st.push([[
    () => { const a = pk([3, 4.5, 6, 7.5, 8, 12]), b = pk([2, 2.5, 5, 9, 10]); return Z(`Ein Rechteck ist ${de(a)} cm lang und ${de(b)} cm breit. Berechne seinen Umfang.`, 2 * (a + b), `2 · (${de(a)} cm + ${de(b)} cm) = ${de(2 * (a + b))} cm`, { u: 'cm' }); },
    () => { const a = pk([3, 4, 5, 7, 9, 12, 1.5, 2.5]); return Z(`Ein Quadrat hat die Seitenlänge ${de(a)} m. Berechne seinen Flächeninhalt.`, a * a, `${de(a)} m · ${de(a)} m = ${de(a * a)} m²`, { u: 'm²' }); },
    () => { const d = pk([5, 7, 9, 12, 15, 2.4, 8.6]); return Z(`Ein Kreis hat den Durchmesser ${de(d)} cm. Wie groß ist sein Radius?`, d / 2, `<i>r</i> = ${fs('<i>d</i>', 2)} = ${de(d / 2)} cm`, { u: 'cm' }); },
    () => { const [t, f1, e] = pk([['dm²', 100, 'cm²'], ['m²', 100, 'dm²'], ['m²', 10000, 'cm²'], ['cm²', 100, 'mm²']]), v = pk([2, 3, 5, 0.5, 1.5]); return Z(`Rechne um: ${de(v)} ${t} = ? ${e}`, v * f1, `1 ${t} = ${f1} ${e}, also ${de(v * f1)} ${e}`, { u: e }); },
    () => { const a = pk([4, 6, 8, 2.5, 3.5]), b = pk([3, 5, 7, 12]); return Z(`Ein Rechteck ist ${de(a)} cm lang und ${b} cm breit. Berechne seinen Flächeninhalt.`, a * b, `${de(a)} cm · ${b} cm = ${de(a * b)} cm²`, { u: 'cm²' }); }
  ], [
    () => { const rr = pk([2, 3, 4, 5, 7, 10, 1.5]); return PI(`Ein Kreis hat den Radius ${de(rr)} cm. Berechne seinen Umfang. ${pi3}`, p => 2 * p * rr, `<i>U</i> = 2 · π · <i>r</i> ≈ 2 · 3 · ${de(rr)} cm = ${de(6 * rr)} cm`, { u: 'cm' }); },
    () => { const rr = pk([2, 3, 4, 5, 6, 10]); return PI(`Ein Kreis hat den Radius ${rr} cm. Berechne seinen Flächeninhalt. ${pi3}`, p => p * rr * rr, `<i>A</i> = π · <i>r</i>² ≈ 3 · ${rr * rr} cm² = ${3 * rr * rr} cm²`, { u: 'cm²' }); },
    () => { const d = pk([4, 6, 8, 10, 12, 20]); return PI(`Ein Kreis hat den Durchmesser ${d} cm. Berechne seinen Umfang. ${pi3}`, p => p * d, `<i>U</i> = π · <i>d</i> ≈ 3 · ${d} cm = ${3 * d} cm`, { u: 'cm' }); },
    () => { const rr = pk([2, 3, 4, 5, 7, 10]); return PI(`Ein Kreis hat den Umfang ${6 * rr} cm. Berechne seinen Radius. ${pi3}`, p => 6 * rr / (2 * p), `<i>r</i> = ${fs('<i>U</i>', '2π')} ≈ ${fs(6 * rr + ' cm', 6)} = ${rr} cm`, { u: 'cm' }); },
    () => { const rr = pk([2, 4, 6, 10]); return PI(`Berechne den Flächeninhalt eines Halbkreises mit dem Radius ${rr} cm. ${pi3}`, p => p * rr * rr / 2, `<i>A</i> = ${fs(1, 2)} · π · <i>r</i>² ≈ ${fs(1, 2)} · 3 · ${rr * rr} cm² = ${1.5 * rr * rr} cm²`, { u: 'cm²' }); }
  ], [
    () => { const rr = pk([2, 3, 4, 5, 6]), U = 6 * rr; return PI(`Ein Kreis hat den Umfang ${U} cm. Berechne seinen Flächeninhalt. ${pi3}`, p => p * (U / (2 * p)) ** 2, `<i>r</i> ≈ ${fs(U + ' cm', 6)} = ${rr} cm, <i>A</i> ≈ 3 · ${rr * rr} cm² = ${3 * rr * rr} cm²`, { u: 'cm²' }); },
    () => { const R = r(4, 9), ri = r(1, R - 1); return PI(`Ein Kreisring hat den Außenradius ${R} cm und den Innenradius ${ri} cm. Berechne seinen Flächeninhalt. ${pi3}`, p => p * (R * R - ri * ri), `<i>A</i> ≈ 3 · (${R * R} − ${ri * ri}) cm² = ${3 * (R * R - ri * ri)} cm²`, { u: 'cm²' }); },
    () => { const k = pk([2, 3, 4]); return Z(`Der Radius eines Kreises wird ${['', '', 'verdoppelt', 'verdreifacht', 'vervierfacht'][k]}. Mit welchem Faktor ändert sich der Flächeninhalt?`, k * k, `<i>A</i> = π<i>r</i>²: Der Radius geht quadratisch ein, also Faktor ${k}² = ${k * k}`, { lab: ['Faktor ='] }); },
    () => { const [a, rr] = pk([[90, 4], [60, 6], [120, 3], [45, 4], [30, 6], [180, 5], [72, 5]]); return PI(`Berechne den Flächeninhalt eines Kreisausschnitts mit dem Radius ${rr} cm und dem Mittelpunktswinkel ${a}°. ${pi3}`, p => a / 360 * p * rr * rr, `<i>A</i> = ${fs(a + '°', '360°')} · π<i>r</i>² ≈ ${fr(a, 360)} · 3 · ${rr * rr} cm² = ${de(a / 360 * 3 * rr * rr)} cm²`, { u: 'cm²' }); },
    () => { const d = pk([40, 50, 60, 70, 80]), n = pk([20, 50, 100, 200]), s = n * 3 * d / 100; return PI(`Ein Rad hat den Durchmesser ${d} cm. Wie viele Umdrehungen macht es auf einer Strecke von ${de(s)} m? ${pi3}`, p => s * 100 / (p * d), `<i>U</i> ≈ 3 · ${d} cm = ${3 * d} cm; ${fs(de(s * 100) + ' cm', 3 * d + ' cm')} = ${n}`, { u: 'Umdrehungen' }); }
  ]]);

  /* ---------- 11 Prisma und Zylinder (π ≈ 3) ---------- */
  st.push([[
    () => { const a = pk([2, 3, 4, 5, 2.5]), b = pk([3, 4, 6, 8]), c = pk([2, 5, 10]); return Z(`Ein Quader ist ${de(a)} cm lang, ${b} cm breit und ${c} cm hoch. Berechne sein Volumen.`, a * b * c, `${de(a)} · ${b} · ${c} cm³ = ${de(a * b * c)} cm³`, { u: 'cm³' }); },
    () => { const g = pk([4, 5, 6, 7, 8, 10]), h = pk([3, 4, 6, 9]); return Z(`Ein Dreieck hat die Grundseite ${g} cm und die Höhe ${h} cm. Berechne seinen Flächeninhalt.`, g * h / 2, `${fs(1, 2)} · ${g} cm · ${h} cm = ${de(g * h / 2)} cm²`, { u: 'cm²' }); },
    () => { const rr = pk([2, 3, 4, 5, 10]); return PI(`Berechne den Flächeninhalt eines Kreises mit dem Radius ${rr} cm. ${pi3}`, p => p * rr * rr, `3 · ${rr * rr} cm² = ${3 * rr * rr} cm²`, { u: 'cm²' }); },
    () => { const v = pk([500, 1500, 2000, 2500, 3000, 750]); return Z(`Wie viele Liter sind ${v} cm³?`, v / 1000, `1 l = 1 dm³ = 1000 cm³, also ${de(v / 1000)} l`, { u: 'l' }); },
    () => { const a = pk([2, 3, 4, 5, 10, 1.5]); return Z(`Ein Würfel hat die Kantenlänge ${de(a)} cm. Berechne sein Volumen.`, a ** 3, `${de(a)}³ cm³ = ${de(a ** 3)} cm³`, { u: 'cm³' }); }
  ], [
    () => { const rr = pk([2, 3, 4, 5, 10]), h = pk([2, 5, 6, 10, 12]); return PI(`Ein Zylinder hat den Radius ${rr} cm und die Höhe ${h} cm. Berechne sein Volumen. ${pi3}`, p => p * rr * rr * h, `<i>V</i> = π<i>r</i>²<i>h</i> ≈ 3 · ${rr * rr} · ${h} cm³ = ${3 * rr * rr * h} cm³`, { u: 'cm³' }); },
    () => { const g = pk([4, 6, 8, 10]), hd = pk([3, 5, 6]), k = pk([5, 10, 12, 20]); return Z(`Ein Prisma hat als Grundfläche ein Dreieck mit Grundseite ${g} cm und Höhe ${hd} cm. Das Prisma ist ${k} cm hoch. Berechne sein Volumen.`, g * hd / 2 * k, `<i>G</i> = ${fs(1, 2)} · ${g} · ${hd} cm² = ${g * hd / 2} cm², <i>V</i> = ${g * hd / 2} · ${k} cm³ = ${g * hd / 2 * k} cm³`, { u: 'cm³' }); },
    () => { const rr = pk([2, 3, 4, 5]), h = pk([5, 10, 12]); return PI(`Berechne die Mantelfläche eines Zylinders mit dem Radius ${rr} cm und der Höhe ${h} cm. ${pi3}`, p => 2 * p * rr * h, `<i>M</i> = 2π<i>r</i><i>h</i> ≈ 2 · 3 · ${rr} · ${h} cm² = ${6 * rr * h} cm²`, { u: 'cm²' }); },
    () => { const a = pk([2, 3, 4, 5, 6, 10]); return Z(`Berechne die Oberfläche eines Würfels mit der Kantenlänge ${a} cm.`, 6 * a * a, `6 · ${a}² cm² = ${6 * a * a} cm²`, { u: 'cm²' }); },
    () => { const [rr, h] = pk([[10, 30], [10, 20], [5, 40], [10, 50]]); return PI(`Ein zylinderförmiger Topf hat innen den Radius ${rr} cm und die Höhe ${h} cm. Wie viele Liter passen hinein? ${pi3}`, p => p * rr * rr * h / 1000, `<i>V</i> ≈ 3 · ${rr * rr} · ${h} cm³ = ${3 * rr * rr * h} cm³ = ${de(3 * rr * rr * h / 1000)} l`, { u: 'l' }); }
  ], [
    () => { const rr = pk([2, 3, 4, 5]), h = pk([4, 6, 10]); return PI(`Berechne die Oberfläche eines Zylinders mit <i>r</i> = ${rr} cm und <i>h</i> = ${h} cm. ${pi3}`, p => 2 * p * rr * rr + 2 * p * rr * h, `<i>O</i> = 2π<i>r</i>² + 2π<i>r</i><i>h</i> ≈ ${6 * rr * rr} cm² + ${6 * rr * h} cm² = ${6 * rr * rr + 6 * rr * h} cm²`, { u: 'cm²' }); },
    () => { const rr = pk([2, 3, 5]), h = pk([4, 6, 8, 10]), V = 3 * rr * rr * h; return PI(`Ein Zylinder hat das Volumen ${V} cm³ und den Radius ${rr} cm. Wie hoch ist er? ${pi3}`, p => V / (p * rr * rr), `<i>h</i> = ${fs('<i>V</i>', 'π<i>r</i>²')} ≈ ${fs(V + ' cm³', 3 * rr * rr + ' cm²')} = ${h} cm`, { u: 'cm' }); },
    () => { const d = pk([4, 6, 8]), h = pk([8, 10, 12]); return PI(`Eine Regentonne ist innen ${d} dm breit und ${h} dm hoch. Wie viele Liter fasst sie? ${pi3}`, p => p * (d / 2) ** 2 * h, `<i>r</i> = ${d / 2} dm; <i>V</i> ≈ 3 · ${(d / 2) ** 2} · ${h} dm³ = ${3 * (d / 2) ** 2 * h} l`, { u: 'l' }); },
    () => { const a = pk([6, 8, 10]), c = pk([2, 4]), ht = pk([3, 4, 5]), k = pk([10, 20, 25]), G = (a + c) / 2 * ht; return Z(`Ein Prisma hat als Grundfläche ein Trapez mit den parallelen Seiten ${a} cm und ${c} cm und der Höhe ${ht} cm. Das Prisma ist ${k} cm lang. Berechne sein Volumen.`, G * k, `<i>G</i> = ${fs(`${a} + ${c}`, 2)} · ${ht} cm² = ${G} cm², <i>V</i> = ${G} · ${k} cm³ = ${G * k} cm³`, { u: 'cm³' }); },
    () => { const [kr, kh, w] = pk([[2, 1, 4], [2, 0.5, 2], [3, 1, 9], [1, 3, 3], [2, 2, 8]]); const t = (k, n) => k === 1 ? `bleibt ${n === 'r' ? 'der Radius' : 'die Höhe'} gleich` : k === 0.5 ? `wird ${n === 'r' ? 'der Radius' : 'die Höhe'} halbiert` : `wird ${n === 'r' ? 'der Radius' : 'die Höhe'} ${['', '', 'verdoppelt', 'verdreifacht'][k]}`;
      return Z(`Bei einem Zylinder ${t(kr, 'r')}, und es ${t(kh, 'h')}. Mit welchem Faktor ändert sich das Volumen?`, w, `<i>V</i> = π<i>r</i>²<i>h</i>: Faktor ${de(kr)}² · ${de(kh)} = ${de(w)}`, { lab: ['Faktor ='] }); }
  ]]);

  return st;
})();
