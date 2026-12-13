/* ==PROBIER-TYP-A== Gezielte Rückmeldung zu typischen Fehlern bei Zahleneingaben (Norbert 12.12.2026):
   greift nur, wenn die Aufgabe selbst keinen passenden Hinweis hat. */
{ const _num = Task.num, nah = (a, b) => Math.abs(a - b) <= Math.max(1e-9, Math.abs(b) * 0.002);
  const typ = (v, o) => { const w = o.v; if (typeof w !== 'number' || !isFinite(v) || v === w) return null;
    if (w !== 0 && nah(v, -w)) return 'Der Betrag stimmt, aber das Vorzeichen nicht.';
    for (const k of [1, 2, 3]) { const f = 10 ** k; if (w !== 0 && nah(v, w * f)) return `Dein Ergebnis ist ${f}-mal zu groß. Prüfe das Komma oder die Einheit.`; if (w !== 0 && nah(v, w / f)) return `Dein Ergebnis ist ${f}-mal zu klein. Prüfe das Komma oder die Einheit.`; }
    if (w !== 0 && v !== 0 && Math.abs(w) !== 1 && nah(v * w, 1)) return 'Das ist der Kehrwert: Zähler und Nenner sind vertauscht.';
    return null; };
  Task.num = o => { const d = o.diag; o.diag = (v, u) => (d && d(v, u)) || typ(v, o); return _num(o); }; }
/* ==PROBIER-TYP-Z== */
