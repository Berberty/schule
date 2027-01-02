'use strict';/*teil*/

/* ===================== Kleiner Python- und Java-Kern für die Lernpfade (selbst geschrieben, 2.12. / 7.12.2026) =====================
   Führt einen Ausschnitt von Python oder Java aus und zeichnet jeden Schritt auf: Zeile, Variablen, Objekte, Ausgabe.
   Python: Zahlen, Text, True/False/None, Listen, + - * / // % **, Vergleiche, and/or/not, Zuweisung (auch +=, -=, *=),
   Attribute, Indizes, if/elif/else, while, for … in range(…)/Liste, def, return, class (mit Oberklasse), self, super(),
   print, len, str, int, float, abs, round, min, max, sum, list.append, list.pop, list.remove, isinstance.
   Java (Schulausschnitt, Sprache wählt PY.lang oder opt.lang): int, double, boolean, String, char, Felder T[], ArrayList<T>,
   Deklaration mit Typprüfung, = += -= *= /= %= ++ --, && || !, ?:, (int)/(double), if/else if/else, while, do-while, for (;;),
   for (T x : liste), Methoden (auch ohne Klasse wie in kompakten Quelldateien), class mit Attributen, Konstruktoren (auch mehrere),
   this, extends, super(…), super.m(), new, System.out.println/print, Math.*, Integer.parseInt, Double.parseDouble, String.valueOf,
   String-Methoden length, charAt, substring, equals, indexOf, contains, toUpperCase, toLowerCase. main() wird am Ende aufgerufen. */
const PY = (() => {
  const KW = new Set(['def', 'class', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'and', 'or', 'not', 'True', 'False', 'None', 'pass', 'break', 'continue', 'is']);
  class PyErr extends Error { constructor(msg, line) { super(msg); this.pyLine = line; } }
  /* --- Zerlegen in Zeichen --- */
  function lex(s, line) {
    const T = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === ' ' || c === '\t') { i++; continue; }
      if (c === '#') break;
      if (/[0-9]/.test(c)) { let j = i; while (j < s.length && /[0-9_.]/.test(s[j])) j++; const t = s.slice(i, j).replace(/_/g, ''); T.push({ t: 'num', v: t.includes('.') ? parseFloat(t) : parseInt(t, 10), f: t.includes('.') }); i = j; continue; }
      if ((c === 'f' || c === 'F') && (s[i + 1] === '"' || s[i + 1] === "'")) { const q = s[i + 1]; let j = i + 2, lit = ''; const parts = [];
        while (j < s.length && s[j] !== q) {
          if (s[j] === '{' && s[j + 1] === '{') { lit += '{'; j += 2; continue; }
          if (s[j] === '}' && s[j + 1] === '}') { lit += '}'; j += 2; continue; }
          if (s[j] === '\\' && j + 1 < s.length) { j++; lit += s[j] === 'n' ? '\n' : s[j]; j++; continue; }
          if (s[j] === '{') { let k = j + 1, d = 0; while (k < s.length && !(s[k] === '}' && d === 0)) { if (s[k] === '(' || s[k] === '[') d++; else if (s[k] === ')' || s[k] === ']') d--; else if (d === 0 && (s[k] === ':' || s[k] === '!')) throw new PyErr('Formatangaben wie {x:.2f} kennt dieser Editor nicht. Runde vorher mit round(x, 2).', line); k++; }
            if (k >= s.length) throw new PyErr('Im f-String fehlt eine schließende }', line); const inner = s.slice(j + 1, k).trim(); if (!inner) throw new PyErr('In den Klammern {} des f-Strings fehlt ein Ausdruck', line);
            parts.push(lit, lex(inner, line)); lit = ''; j = k + 1; continue; }
          lit += s[j]; j++; }
        if (j >= s.length) throw new PyErr('Text ohne schließendes Anführungszeichen', line);
        T.push({ t: 'op', v: '(' });
        if (!parts.length) T.push({ t: 'str', v: lit });
        else { parts.forEach((x, q2) => { if (q2 % 2 === 0) { if (q2) T.push({ t: 'op', v: '+' }); T.push({ t: 'str', v: x }); } else T.push({ t: 'op', v: '+' }, { t: 'id', v: 'str' }, { t: 'op', v: '(' }, ...x, { t: 'op', v: ')' }); }); T.push({ t: 'op', v: '+' }, { t: 'str', v: lit }); }
        T.push({ t: 'op', v: ')' }); i = j + 1; continue; }
      if (/[A-Za-zÄÖÜäöüß_]/.test(c)) { let j = i; while (j < s.length && /[A-Za-z0-9ÄÖÜäöüß_]/.test(s[j])) j++; const w = s.slice(i, j); T.push({ t: KW.has(w) ? 'kw' : 'id', v: w }); i = j; continue; }
      if (c === '"' || c === "'") { let j = i + 1, o = ''; while (j < s.length && s[j] !== c) { if (s[j] === '\\' && j + 1 < s.length) { j++; o += s[j] === 'n' ? '\n' : s[j]; } else o += s[j]; j++; } if (j >= s.length) throw new PyErr('Text ohne schließendes Anführungszeichen', line); T.push({ t: 'str', v: o }); i = j + 1; continue; }
      const two = s.slice(i, i + 2);
      if (['==', '!=', '<=', '>=', '+=', '-=', '*=', '//', '**'].includes(two)) { T.push({ t: 'op', v: two }); i += 2; continue; }
      if ('+-*/%<>=()[],.:'.includes(c)) { T.push({ t: 'op', v: c }); i++; continue; }
      throw new PyErr(c === '{' || c === '}' ? 'Geschweifte Klammern (Dictionaries, Mengen) kennt dieser Editor nicht.' : `Unbekanntes Zeichen „${c}“`, line);
    }
    return T;
  }
  /* --- Ausdrücke (Pratt) --- */
  function parseExpr(T, line) {
    let p = 0;
    const peek = () => T[p], take = () => T[p++];
    const is = (t, v) => T[p] && T[p].t === t && (v === undefined || T[p].v === v);
    const need = (t, v) => { if (!is(t, v)) throw new PyErr(`Erwartet „${v}“`, line); return take(); };
    const BP = { or: 1, and: 2, '==': 4, '!=': 4, '<': 4, '>': 4, '<=': 4, '>=': 4, is: 4, '+': 5, '-': 5, '*': 6, '/': 6, '//': 6, '%': 6, '**': 8 };
    function args() { const a = []; if (is('op', ')')) { take(); return a; } for (;;) { a.push(expr(0)); if (is('op', ',')) { take(); continue; } need('op', ')'); return a; } }
    function atom() {
      const t = take(); if (!t) throw new PyErr('Ausdruck unvollständig', line);
      let n;
      if (t.t === 'num') n = { k: 'num', v: t.v, f: t.f };
      else if (t.t === 'str') n = { k: 'str', v: t.v };
      else if (t.t === 'kw' && t.v === 'True') n = { k: 'const', v: true };
      else if (t.t === 'kw' && t.v === 'False') n = { k: 'const', v: false };
      else if (t.t === 'kw' && t.v === 'None') n = { k: 'const', v: null };
      else if (t.t === 'kw' && t.v === 'not') n = { k: 'not', e: expr(3) };
      else if (t.t === 'op' && t.v === '-') n = { k: 'neg', e: expr(7) };
      else if (t.t === 'op' && t.v === '(') { n = expr(0); need('op', ')'); }
      else if (t.t === 'op' && t.v === '[') { const it = []; if (!is('op', ']')) for (;;) { it.push(expr(0)); if (is('kw', 'for')) throw new PyErr('Eine Liste mit for in den eckigen Klammern kennt dieser Editor nicht. Bau sie mit einer Schleife und append.', line); if (is('op', ',')) { take(); continue; } break; } need('op', ']'); n = { k: 'list', it }; }
      else if (t.t === 'id') n = { k: 'name', v: t.v };
      else throw new PyErr(`Unerwartet: „${t.v}“`, line);
      for (;;) {
        if (is('op', '.')) { take(); const a = take(); if (!a || a.t !== 'id') throw new PyErr('Nach dem Punkt fehlt ein Name', line); n = { k: 'attr', o: n, a: a.v }; }
        else if (is('op', '(')) { take(); n = { k: 'call', f: n, args: args() }; }
        else if (is('op', '[')) { take(); const i = expr(0); need('op', ']'); n = { k: 'idx', o: n, i }; }
        else break;
      }
      return n;
    }
    function expr(min) {
      let l = atom(), vgl = null; /* vgl: letzter Vergleich, für Ketten wie 6 <= x <= 11 */
      for (;;) {
        const t = peek(); if (!t) break;
        const op = t.t === 'op' || (t.t === 'kw' && (t.v === 'and' || t.v === 'or' || t.v === 'is')) ? t.v : null;
        if (op == null || BP[op] == null || BP[op] <= min - (op === '**' ? 1 : 0)) break;
        take(); let op1 = op; if (op === 'is' && peek() && peek().t === 'kw' && peek().v === 'not') { take(); op1 = 'isnot'; } const r = expr(op === '**' ? BP[op] - 1 : BP[op]);
        if (vgl && BP[op] === 4) l = vgl = { k: 'kette', es: [...(vgl.es || [vgl.l, vgl.r]), r], ops: [...(vgl.ops || [vgl.op]), op1] };
        else { l = { k: 'bin', op: op1, l, r }; vgl = BP[op] === 4 ? l : null; }
      }
      return l;
    }
    const e = expr(0); if (p < T.length) throw new PyErr(`Unerwartet: „${T[p].v}“`, line); return e;
  }
  /* --- Anweisungen und Blöcke --- */
  function parse(src) {
    const L0 = src.split('\n').map((raw, i) => ({ raw, i, ind: raw.match(/^ */)[0].length, s: raw.trim() })).filter(l => l.s && !l.s.startsWith('#'));
    /* offene Klammern: Folgezeilen gehören zur selben Anweisung */
    const tiefe = t => { let d = 0, q = null; for (const ch of t) { if (q) { if (ch === q) q = null; continue; } if (ch === '"' || ch === "'") q = ch; else if ('([{'.includes(ch)) d++; else if (')]}'.includes(ch)) d--; else if (ch === '#') break; } return d; };
    const L = []; for (let k = 0; k < L0.length; k++) { const l = Object.assign({}, L0[k]); let d = tiefe(l.s); while (d > 0 && k + 1 < L0.length) { k++; l.s += ' ' + L0[k].s; d += tiefe(L0[k].s); } L.push(l); }
    let p = 0;
    function block(ind) {
      const out = [];
      while (p < L.length && L[p].ind >= ind) {
        if (L[p].ind > ind) throw new PyErr('Einrückung passt nicht', L[p].i);
        out.push(stmt(ind));
      }
      return out;
    }
    function body(ind, ln) { if (p >= L.length || L[p].ind <= ind) throw new PyErr('Nach dem Doppelpunkt fehlt ein eingerückter Block', ln); return block(L[p].ind); }
    function stmt(ind) {
      const l = L[p++], s = l.s, ln = l.i; let m;
      const head = (kw) => { if (!s.endsWith(':')) throw new PyErr('Am Ende der Zeile fehlt der Doppelpunkt', ln); return s.slice(kw.length, -1).trim(); };
      if (/^if\b/.test(s)) { const node = { k: 'if', line: ln, br: [[parseExpr(lex(head('if'), ln), ln), body(ind, ln), ln]], el: null };
        while (p < L.length && L[p].ind === ind && /^(elif\b|else\s*:)/.test(L[p].s)) { const e = L[p++]; if (e.s.startsWith('elif')) { const h = e.s.slice(4, -1).trim(); node.br.push([parseExpr(lex(h, e.i), e.i), body(ind, e.i), e.i]); } else { node.el = body(ind, e.i); node.elLine = e.i; } }
        return node; }
      if (/^while\b/.test(s)) return { k: 'while', line: ln, c: parseExpr(lex(head('while'), ln), ln), b: body(ind, ln) };
      if ((m = s.match(/^for\s+(\w+)\s+in\s+(.+):$/))) return { k: 'for', line: ln, v: m[1], it: parseExpr(lex(m[2], ln), ln), b: body(ind, ln) };
      if ((m = s.match(/^def\s+(\w+)\s*\(([^)]*)\)\s*:$/))) return { k: 'def', line: ln, name: m[1], ps: m[2].split(',').map(x => x.trim()).filter(Boolean), b: body(ind, ln) };
      if ((m = s.match(/^class\s+(\w+)\s*(?:\((\w*)\))?\s*:$/))) return { k: 'class', line: ln, name: m[1], base: m[2] || null, b: body(ind, ln) };
      if (s === 'pass') return { k: 'pass', line: ln };
      if (s === 'break') return { k: 'break', line: ln };
      if (s === 'continue') return { k: 'cont', line: ln };
      if (/^return\b/.test(s)) { const r = s.slice(6).trim(); return { k: 'ret', line: ln, e: r ? parseExpr(lex(r, ln), ln) : null }; }
      const T = lex(s, ln); const ai = T.findIndex(t => t.t === 'op' && ['=', '+=', '-=', '*='].includes(t.v));
      { let d = 0, cm = -1; for (let q = 0; q < (ai > 0 ? ai : 0); q++) { const t = T[q]; if (t.t === 'op' && (t.v === '(' || t.v === '[')) d++; else if (t.t === 'op' && (t.v === ')' || t.v === ']')) d--; else if (d === 0 && t.t === 'op' && t.v === ',') { cm = q; break; } }
        if (cm >= 0) { if (T[ai].v !== '=') throw new PyErr('Mehrere Namen auf einmal gehen nur mit =', ln);
          const split = A => { const out = [[]]; let dd = 0; for (const t of A) { if (t.t === 'op' && (t.v === '(' || t.v === '[')) dd++; else if (t.t === 'op' && (t.v === ')' || t.v === ']')) dd--; if (dd === 0 && t.t === 'op' && t.v === ',') out.push([]); else out[out.length - 1].push(t); } return out.filter(x => x.length); };
          const ts = split(T.slice(0, ai)).map(x => parseExpr(x, ln)), es = split(T.slice(ai + 1)).map(x => parseExpr(x, ln));
          if (ts.some(t => !['name', 'attr', 'idx'].includes(t.k))) throw new PyErr('Links vom = müssen Namen stehen', ln);
          if (ts.length !== es.length) throw new PyErr(`Links stehen ${ts.length} Namen, rechts ${es.length} Werte`, ln);
          return { k: 'pmulti', line: ln, ts, es }; } }
      if (ai > 0) { const tgt = parseExpr(T.slice(0, ai), ln); if (!['name', 'attr', 'idx'].includes(tgt.k)) throw new PyErr('Links vom = muss ein Name stehen', ln); return { k: 'set', line: ln, t: tgt, op: T[ai].v, e: parseExpr(T.slice(ai + 1), ln) }; }
      if (/:$/.test(s)) throw new PyErr('Unbekannte Anweisung', ln);
      return { k: 'expr', line: ln, e: parseExpr(T, ln) };
    }
    return block(0);
  }

  /* ===================== Java: Zerlegen und Zergliedern in dieselben Knoten wie Python ===================== */
  const JPRIM = new Set(['int', 'double', 'boolean', 'char', 'long', 'float', 'void', 'String', 'var']);
  const JMOD = new Set(['public', 'private', 'protected', 'static', 'final', 'abstract']);
  const JKW = new Set(['if', 'else', 'while', 'do', 'for', 'return', 'break', 'continue', 'class', 'extends', 'new', 'this', 'super', 'true', 'false', 'null', 'instanceof']);
  function jlex(src) {
    const T = []; let i = 0, line = 0;
    while (i < src.length) {
      const c = src[i];
      if (c === '\n') { line++; i++; continue; }
      if (c === ' ' || c === '\t' || c === '\r') { i++; continue; }
      if (src.startsWith('//', i)) { while (i < src.length && src[i] !== '\n') i++; continue; }
      if (src.startsWith('/*', i)) { const j = src.indexOf('*/', i + 2); const e = j < 0 ? src.length : j + 2; line += (src.slice(i, e).match(/\n/g) || []).length; i = e; continue; }
      if (/[0-9]/.test(c)) { let j = i; while (j < src.length && /[0-9_.]/.test(src[j])) j++; let t = src.slice(i, j).replace(/_/g, ''); let f = t.includes('.'); if (/[dDfF]/.test(src[j] || '')) { f = true; j++; } else if (/[lL]/.test(src[j] || '')) j++; T.push({ t: 'num', v: f ? parseFloat(t) : parseInt(t, 10), f, line }); i = j; continue; }
      if (/[A-Za-zÄÖÜäöüß_$]/.test(c)) { let j = i; while (j < src.length && /[A-Za-z0-9ÄÖÜäöüß_$]/.test(src[j])) j++; const w = src.slice(i, j); T.push({ t: JKW.has(w) ? 'kw' : 'id', v: w, line }); i = j; continue; }
      if (c === '"') { let j = i + 1, o = ''; while (j < src.length && src[j] !== '"' && src[j] !== '\n') { if (src[j] === '\\' && j + 1 < src.length) { j++; o += src[j] === 'n' ? '\n' : src[j] === 't' ? '\t' : src[j]; } else o += src[j]; j++; } if (src[j] !== '"') throw new PyErr('Text ohne schließendes Anführungszeichen "', line); T.push({ t: 'str', v: o, line }); i = j + 1; continue; }
      if (c === "'") { let j = i + 1, o = ''; if (src[j] === '\\') { j++; o = src[j] === 'n' ? '\n' : src[j]; j++; } else { o = src[j]; j++; } if (src[j] !== "'") throw new PyErr("Ein Zeichen (char) steht zwischen zwei ' und ist genau ein Zeichen lang; Text gehört zwischen \"…\"", line); T.push({ t: 'chr', v: o, line }); i = j + 1; continue; }
      const two = src.slice(i, i + 2);
      if (['==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '&&', '||', '++', '--'].includes(two)) { T.push({ t: 'op', v: two, line }); i += 2; continue; }
      if ('+-*/%<>=()[]{},.;:!?&|'.includes(c)) { T.push({ t: 'op', v: c, line }); i++; continue; }
      throw new PyErr(`Unbekanntes Zeichen „${c}“`, line);
    }
    return T;
  }
  function jparse(src) {
    const T = jlex(src); let p = 0;
    const last = T.length ? T[T.length - 1].line : 0;
    const at = (k = 0) => T[p + k];
    const is = (t, v, k = 0) => { const x = T[p + k]; return !!x && x.t === t && (v === undefined || x.v === v); };
    const isOp = (v, k = 0) => is('op', v, k);
    const take = () => T[p++];
    const ln = () => (T[p] || T[p - 1] || { line: last }).line;
    const E = (msg, l = ln()) => new PyErr(msg, l);
    const need = (v, msg) => { if (!isOp(v)) { if (v === ';') throw E(msg || 'Am Ende der Anweisung fehlt ein Semikolon ;', (T[p - 1] || { line: 0 }).line); throw E(msg || `Hier fehlt „${v}“`); } return take(); };
    /* Typ: Name, Name<…>, Name[] … ; liefert Text oder null (ohne vorzurücken, wenn peek) */
    function typeAt(k) {
      const x = T[p + k]; if (!x || x.t !== 'id') return null;
      let j = k + 1, s = x.v;
      if (T[p + j] && T[p + j].t === 'op' && T[p + j].v === '<') { let d = 0; for (; p + j < T.length; j++) { const y = T[p + j]; if (y.t === 'op' && y.v === '<') d++; else if (y.t === 'op' && y.v === '>') { d--; if (!d) { j++; break; } } else if (y.t === 'op' && y.v === '>>') { d -= 2; if (d <= 0) { j++; break; } } else if (!(y.t === 'id' || (y.t === 'op' && (y.v === ',' || y.v === '?')))) return null; } s += '<>'; }
      while (T[p + j] && T[p + j].t === 'op' && T[p + j].v === '[' && T[p + j + 1] && T[p + j + 1].t === 'op' && T[p + j + 1].v === ']') { j += 2; s += '[]'; }
      return { s, len: j - k };
    }
    const declAhead = () => { let k = 0; while (is('id', undefined, k) && JMOD.has(T[p + k].v)) k++; const ty = typeAt(k); if (!ty) return null; const n = T[p + k + ty.len]; if (!n || n.t !== 'id') return null; return { mods: k, ty, nameK: k + ty.len }; };
    /* --- Ausdrücke --- */
    const BP = { '?': 1, '||': 2, '&&': 3, '==': 4, '!=': 4, '<': 5, '>': 5, '<=': 5, '>=': 5, instanceof: 5, '+': 6, '-': 6, '*': 7, '/': 7, '%': 7 };
    function args() { need('('); const a = []; if (isOp(')')) { take(); return a; } for (;;) { a.push(expr(0)); if (isOp(',')) { take(); continue; } need(')', 'Hier fehlt die schließende Klammer )'); return a; } }
    const STATIC = new Set(['Math', 'Integer', 'Double', 'String', 'Arrays', 'Character', 'Boolean']);
    function atom() {
      const t = take(); if (!t) throw E('Ausdruck unvollständig', last);
      const l = t.line; let n;
      if (t.t === 'num') n = { k: 'num', v: t.v, f: t.f };
      else if (t.t === 'str') n = { k: 'str', v: t.v };
      else if (t.t === 'chr') n = { k: 'chr', v: t.v };
      else if (t.t === 'kw' && t.v === 'true') n = { k: 'const', v: true };
      else if (t.t === 'kw' && t.v === 'false') n = { k: 'const', v: false };
      else if (t.t === 'kw' && t.v === 'null') n = { k: 'const', v: null };
      else if (t.t === 'kw' && t.v === 'this') n = { k: 'name', v: 'this' };
      else if (t.t === 'kw' && t.v === 'super') { if (!isOp('.')) throw E('super steht hier nur als super.methode(…)', l); n = { k: 'jsuper' }; }
      else if (t.t === 'op' && t.v === '!') n = { k: 'not', e: expr(8) };
      else if (t.t === 'op' && t.v === '-') n = { k: 'neg', e: expr(8) };
      else if (t.t === 'op' && t.v === '+') n = expr(8);
      else if (t.t === 'op' && (t.v === '++' || t.v === '--')) throw E(`${t.v} bitte als eigene Anweisung schreiben, z. B. i${t.v};`, l);
      else if (t.t === 'op' && t.v === '(') {
        if (is('id') && ['int', 'double', 'long', 'float', 'char', 'String', 'boolean'].includes(at().v) && isOp(')', 1)) { const ty = take().v; take(); n = { k: 'cast', t: ty, e: expr(8) }; }
        else { n = expr(0); need(')', 'Hier fehlt die schließende Klammer )'); }
      }
      else if (t.t === 'kw' && t.v === 'new') {
        const c = take(); if (!c || c.t !== 'id') throw E('Nach new steht der Name einer Klasse', l);
        if (isOp('<')) { while (!isOp('>') && p < T.length) take(); need('>'); }
        if (isOp('[')) { take(); if (isOp(']')) { take(); need('{', 'Nach new int[] stehen die Werte in { }'); const it = []; if (!isOp('}')) for (;;) { it.push(expr(0)); if (isOp(',')) { take(); continue; } break; } need('}'); n = { k: 'list', it }; }
          else { const len = expr(0); need(']'); let len2 = null; if (isOp('[')) { take(); len2 = expr(0); need(']'); } n = { k: 'newarr', t: c.v, n: len, n2: len2 }; } }
        else n = { k: 'new', c: c.v, args: args() };
      }
      else if (t.t === 'op' && t.v === '{') { const it = []; if (!isOp('}')) for (;;) { it.push(expr(0)); if (isOp(',')) { take(); continue; } break; } need('}'); n = { k: 'list', it }; }
      else if (t.t === 'id') {
        if (t.v === 'System' && isOp('.') && is('id', 'out', 1) && isOp('.', 2) && is('id', undefined, 3)) { take(); take(); take(); const m = take().v; if (m !== 'println' && m !== 'print') throw E(`System.out.${m} gibt es hier nicht; nimm println oder print`, l); n = { k: 'call', f: { k: 'name', v: '__' + m }, args: args() }; }
        else if (STATIC.has(t.v) && isOp('.') && is('id', undefined, 1) && isOp('(', 2)) { take(); const m = take().v; n = { k: 'call', f: { k: 'name', v: t.v + '.' + m }, args: args() }; }
        else if (t.v === 'Math' && isOp('.') && is('id', 'PI', 1)) { take(); take(); n = { k: 'num', v: Math.PI, f: true }; }
        else n = { k: 'name', v: t.v };
      }
      else throw E(t.v === ';' ? 'Hier fehlt ein Wert' : `Unerwartet: „${t.v}“`, l);
      for (;;) {
        if (isOp('.')) { take(); const a = take(); if (!a || a.t !== 'id') throw E('Nach dem Punkt fehlt ein Name'); n = { k: 'attr', o: n, a: a.v }; }
        else if (isOp('(')) { if (n.k !== 'name' && n.k !== 'attr') throw E('Hier passt keine Klammer'); n = { k: 'call', f: n, args: args() }; }
        else if (isOp('[')) { take(); const i = expr(0); need(']'); n = { k: 'idx', o: n, i }; }
        else break;
      }
      return n;
    }
    function expr(min) {
      let l = atom();
      for (;;) {
        const t = at(); if (!t) break;
        const op = t.t === 'op' || (t.t === 'kw' && t.v === 'instanceof') ? t.v : null;
        if (op == null || BP[op] == null || BP[op] <= min) break;
        take();
        if (op === '?') { const a = expr(0); need(':', 'Bei ? : fehlt der Doppelpunkt'); const b = expr(BP['?'] - 1); l = { k: 'tern', c: l, a, b }; continue; }
        if (op === 'instanceof') { const c = take(); l = { k: 'inst', e: l, c: c.v }; continue; }
        const r = expr(BP[op]);
        l = { k: 'bin', op: op === '&&' ? 'and' : op === '||' ? 'or' : op, l, r };
      }
      return l;
    }
    /* --- Anweisungen --- */
    function blockOrStmt(owner) { if (isOp('{')) return block(); return [stmt(owner)]; }
    function block() { const auf = ln(); need('{'); const out = []; while (!isOp('}')) { if (p >= T.length) throw E('Die Klammer { in dieser Zeile wird nirgends geschlossen: Es fehlt eine }', auf); out.push(stmt()); } take(); return out; }
    function simple() {
      /* Deklaration, Zuweisung, ++/--, Aufruf – ohne Semikolon */
      const l = ln(), d = declAhead();
      if (d && !(T[p + d.nameK + 1] && T[p + d.nameK + 1].t === 'op' && T[p + d.nameK + 1].v === '(')) {
        p += d.mods; const ty = d.ty.s; p += d.ty.len; const out = [];
        for (;;) { const nm = take().v; let e = null; if (isOp('=')) { take(); e = expr(0); } out.push({ k: 'decl', line: l, t: ty, v: nm, e }); if (isOp(',')) { take(); continue; } break; }
        return out.length === 1 ? out[0] : { k: 'multi', line: l, b: out };
      }
      const e = expr(0);
      if (isOp('=') || isOp('+=') || isOp('-=') || isOp('*=') || isOp('/=') || isOp('%=')) { const op = take().v; if (!['name', 'attr', 'idx'].includes(e.k)) throw E('Links vom = muss eine Variable stehen', l); return { k: 'set', line: l, t: e, op, e: expr(0) }; }
      if (isOp('++') || isOp('--')) { const op = take().v; if (!['name', 'attr', 'idx'].includes(e.k)) throw E(`${op} geht nur bei einer Variablen`, l); return { k: 'set', line: l, t: e, op: op[0] + '=', e: { k: 'num', v: 1 } }; }
      if (e.k === 'name') throw E(`Ein Aufruf braucht Klammern: ${e.v}();`, l);
      if (e.k !== 'call' && e.k !== 'new') { if (is('id')) throw E('Hier fehlt ein Operator oder ein Semikolon ;', (T[p - 1] || T[p]).line); throw E('Das ist keine vollständige Anweisung', l); }
      return { k: 'expr', line: l, e };
    }
    function params() { need('('); const ps = []; if (isOp(')')) { take(); return ps; } for (;;) { while (is('id') && JMOD.has(at().v)) take(); const ty = typeAt(0); if (!ty) throw E('Ein Parameter braucht Datentyp und Namen, z. B. int n'); p += ty.len; const n = take(); if (!n || n.t !== 'id') throw E('Ein Parameter braucht Datentyp und Namen, z. B. int n'); ps.push({ t: ty.s, n: n.v }); if (isOp(',')) { take(); continue; } need(')'); return ps; } }
    function method(l, ty, name, mods, cls) {
      const ps = params(); let b;
      if (mods.includes('abstract')) { need(';', 'Eine abstrakte Methode endet mit ; und hat keinen Rumpf'); b = [{ k: 'jabstract', line: l, name }]; } else b = block();
      return { k: 'jdef', line: l, name, ret: ty, ps, b, stat: mods.includes('static'), ctor: false };
    }
    function klass(l) {
      take(); const nm = take(); if (!nm || nm.t !== 'id') throw E('Nach class steht der Name der Klasse', l);
      let base = null; if (is('kw', 'extends')) { take(); base = take().v; }
      need('{', 'Der Inhalt einer Klasse steht in { }'); const fields = [], meth = [];
      while (!isOp('}')) {
        if (p >= T.length) throw E('Die Klammer { dieser Klasse wird nirgends geschlossen: Es fehlt eine }', l);
        const l2 = ln(); const mods = []; while (is('id') && JMOD.has(at().v)) mods.push(take().v);
        if (is('kw', 'class')) throw E('Bitte jede Klasse für sich schreiben', l2);
        if (is('id', nm.v) && isOp('(', 1)) { take(); const ps = params(); const b = block(); meth.push({ k: 'jdef', line: l2, name: '__init__', ret: 'void', ps, b, stat: false, ctor: true }); continue; }
        const ty = typeAt(0); if (!ty) throw E('In der Klasse stehen Attribute und Methoden', l2); p += ty.len; const n = take(); if (!n || n.t !== 'id') throw E('Nach dem Datentyp fehlt ein Name', l2);
        if (isOp('(')) { meth.push(method(l2, ty.s, n.v, mods)); continue; }
        for (let nn = n;;) { let e = null; if (isOp('=')) { take(); e = expr(0); } fields.push({ t: ty.s, v: nn.v, e, stat: mods.includes('static'), priv: mods.includes('private'), line: l2 }); if (isOp(',')) { take(); nn = take(); continue; } break; }
        need(';');
      }
      take();
      return { k: 'jclass', line: l, name: nm.v, base, fields, meth };
    }
    function stmt() {
      const t = at(), l = ln();
      if (!t) throw E('Anweisung unvollständig', last);
      if (isOp('{')) return { k: 'blk', line: l, b: block() };
      if (isOp(';')) { take(); return { k: 'pass', line: l, quiet: true }; }
      if (is('kw', 'if')) { take(); need('(', 'Nach if steht die Bedingung in Klammern ( )'); const c = expr(0); need(')', 'Hier fehlt die schließende Klammer )'); const node = { k: 'if', line: l, br: [[c, blockOrStmt(), l]], el: null };
        while (is('kw', 'else')) { const el = take().line; if (is('kw', 'if')) { const l2 = take().line; need('('); const c2 = expr(0); need(')'); node.br.push([c2, blockOrStmt(), l2]); } else { node.el = blockOrStmt(); node.elLine = el; break; } }
        return node; }
      if (is('kw', 'else')) throw E('else ohne passendes if', l);
      if (is('kw', 'while')) { take(); need('(', 'Nach while steht die Bedingung in Klammern ( )'); const c = expr(0); need(')', 'Hier fehlt die schließende Klammer )'); if (isOp(';')) throw E('Nach while (…) kein Semikolon: Sonst wiederholt Java nichts', l); return { k: 'while', line: l, c, b: blockOrStmt() }; }
      if (is('kw', 'do')) { take(); const b = blockOrStmt(); const l2 = ln(); if (!is('kw', 'while')) throw E('Nach do { … } folgt while (…);'); take(); need('('); const c = expr(0); need(')'); need(';'); return { k: 'dowhile', line: l, cl: l2, c, b }; }
      if (is('kw', 'for')) { take(); need('(', 'Nach for steht der Kopf in Klammern ( )');
        const d = declAhead();
        if (d && T[p + d.nameK + 1] && T[p + d.nameK + 1].t === 'op' && T[p + d.nameK + 1].v === ':') { p += d.mods + d.ty.len; const v = take().v; take(); const it = expr(0); need(')'); return { k: 'for', line: l, v, vt: d.ty.s, it, b: blockOrStmt(), each: true }; }
        const init = isOp(';') ? null : simple(); need(';', 'Im for-Kopf stehen drei Teile, getrennt durch ;');
        const c = isOp(';') ? { k: 'const', v: true } : expr(0); need(';', 'Im for-Kopf stehen drei Teile, getrennt durch ;');
        const upd = []; if (!isOp(')')) for (;;) { upd.push(simple()); if (isOp(',')) { take(); continue; } break; }
        need(')', 'Hier fehlt die schließende Klammer ) des for-Kopfs'); if (isOp(';')) throw E('Nach for (…) kein Semikolon: Sonst wiederholt Java nichts', l);
        return { k: 'cfor', line: l, init, c, upd, b: blockOrStmt() }; }
      if (is('kw', 'return')) { take(); const e = isOp(';') ? null : expr(0); need(';'); return { k: 'ret', line: l, e }; }
      if (is('kw', 'break')) { take(); need(';'); return { k: 'break', line: l }; }
      if (is('kw', 'continue')) { take(); need(';'); return { k: 'cont', line: l }; }
      if (is('kw', 'super') && isOp('(', 1)) { take(); const a = args(); need(';'); return { k: 'supcall', line: l, args: a }; }
      if (is('kw', 'class') || (is('id') && JMOD.has(t.v) && (() => { let k = 0; while (is('id', undefined, k) && JMOD.has(T[p + k].v)) k++; return is('kw', 'class', k); })())) { while (!is('kw', 'class')) take(); return klass(l); }
      { const d = declAhead(); if (d && T[p + d.nameK + 1] && T[p + d.nameK + 1].t === 'op' && T[p + d.nameK + 1].v === '(') { const mods = []; for (let k = 0; k < d.mods; k++) mods.push(take().v); p += d.ty.len; const n = take().v; return method(l, d.ty.s, n, mods); } }
      if (is('id') && is('id', undefined, 1) === false && isOp('(', 1) && isOp(')', 2) && isOp('{', 3)) throw E('Vor dem Namen einer Methode steht der Rückgabetyp, z. B. void', l);
      const s = simple(); need(';'); return s;
    }
    const out = []; while (p < T.length) out.push(stmt());
    return out;
  }

  /* --- Werte --- */
  let OID = 0;
  class PyObj { constructor(cls) { this.cls = cls; this.a = {}; this.id = ++OID; } }
  class PyClass { constructor(name, base) { this.name = name; this.base = base; this.m = {}; this.ov = {}; this.fields = []; }
    find(n, ar) { let c = this; while (c) { if (ar != null && c.ov[n]) { const f = c.ov[n].find(q => q.node.ps.length - (q.cls && !q.node.stat ? 1 : 0) === ar); if (f) return { f, c }; } else if (c.m[n]) return { f: c.m[n], c }; c = c.base; } return null; } }
  class PyFn { constructor(node, cls) { this.node = node; this.cls = cls; } }
  class Bound { constructor(self, f) { this.self = self; this.f = f; } }
  class Builtin { constructor(name, fn) { this.name = name; this.fn = fn; } }
  const BRK = {}, CNT = {};
  class Ret { constructor(v) { this.v = v; } }
  let J = false; /* Java-Ausführung? (während run gesetzt) */
  const JVOID = { void: 1 }; /* Ergebnis einer void-Methode */
  const JSTR = v => v instanceof JChr ? v.c : v;
  class JChr { constructor(c) { this.c = c; } }
  function show(v, inner) {
    if (v instanceof JChr) return inner && !J ? `'${v.c}'` : v.c;
    if (v === true) return J ? 'true' : 'True'; if (v === false) return J ? 'false' : 'False'; if (v === null || v === undefined) return J ? 'null' : 'None';
    if (typeof v === 'number') return Number.isInteger(v) && !(v instanceof Number) ? String(v) : fmtF(v);
    if (v instanceof Number) return fmtF(+v);
    if (typeof v === 'string') return inner && !J ? `'${v}'` : v;
    if (Array.isArray(v)) return '[' + v.map(x => show(x, true)).join(', ') + ']';
    if (v instanceof PyObj) return J ? `${v.cls.name}@${(v.id * 40503 + 7951).toString(16)}` : `<${v.cls.name}-Objekt>`;
    if (v instanceof PyClass) return `<Klasse ${v.name}>`;
    return String(v);
  }
  function fmtF(x) { const s = String(Math.round(x * 1e10) / 1e10); return s.includes('.') || s.includes('e') ? s : s + '.0'; }
  const fl = x => new Number(x); /* Kommazahl als Objekt, damit 5.0 als 5.0 angezeigt wird */
  const num = v => v instanceof Number ? +v : v instanceof JChr ? v.c.charCodeAt(0) : v;
  const isF = v => v instanceof Number;
  const typeName = v => J ? jtypeName(v) : typeof v === 'boolean' ? 'bool' : v === null ? 'NoneType' : isF(v) ? 'float' : typeof v === 'number' ? 'int' : typeof v === 'string' ? 'str' : Array.isArray(v) ? 'list' : v instanceof PyObj ? v.cls.name : 'Funktion';
  const jtypeName = v => typeof v === 'boolean' ? 'boolean' : v === null ? 'null' : isF(v) ? 'double' : typeof v === 'number' ? 'int' : typeof v === 'string' ? 'String' : v instanceof JChr ? 'char' : Array.isArray(v) ? 'Liste' : v instanceof PyObj ? v.cls.name : 'Methode';
  /* --- Ausführen mit Aufzeichnung --- */
  function run(src, opt = {}) {
    OID = 0;
    J = (opt.lang || api.lang) === 'java';
    const G = {}, steps = [], out = []; let n = 0, open = false; const LIMIT = opt.limit || 400;
    const objs = []; const frames = [{ name: null, vars: G }];
    const TY = new WeakMap(); /* Java: Datentyp je Variable, je Umgebung */
    const tyOf = (env, k) => { const m = TY.get(env); return m && m[k]; };
    const snap = (line, extra) => {
      const fr = frames[frames.length - 1];
      const vv = o => Object.fromEntries(Object.entries(o).filter(([k, v]) => v !== undefined && k !== '__cls__' && !(J && k === 'this') && !(v instanceof PyFn || v instanceof PyClass || v instanceof Builtin)).map(([k, v]) => [k, cp(v)]));
      const cp = v => v instanceof PyObj ? { ref: v.id } : Array.isArray(v) ? { list: v.map(cp) } : isF(v) ? { f: +v } : v instanceof JChr ? v.c : v;
      steps.push(Object.assign({ line, depth: frames.length - 1, fn: fr.name, g: vv(G), loc: frames.length > 1 ? vv(fr.vars) : null, objs: objs.map(o => ({ id: o.id, cls: o.cls.name, a: vv(o.a) })), out: out.slice() }, extra || {}));
      if (++n > LIMIT) throw new PyErr('Das Programm läuft zu lange (Endlosschleife?)', line);
    };
    const println = (s, nl) => { if (open) out[out.length - 1] += s; else out.push(s); open = !nl; };
    const B = {
      print: new Builtin('print', a => { out.push(a.map(x => show(x)).join(' ')); return null; }),
      len: new Builtin('len', a => { if (typeof a[0] === 'string' || Array.isArray(a[0])) return a[0].length; throw new PyErr('len() braucht Text oder Liste'); }),
      str: new Builtin('str', a => show(a[0])), int: new Builtin('int', a => { const v = num(a[0]); if (typeof v === 'string') { if (!/^-?\d+$/.test(v.trim())) throw new PyErr(`int(): „${v}“ ist keine ganze Zahl`); return parseInt(v, 10); } return Math.trunc(v); }),
      float: new Builtin('float', a => fl(parseFloat(num(a[0])))), abs: new Builtin('abs', a => isF(a[0]) ? fl(Math.abs(+a[0])) : Math.abs(a[0])),
      round: new Builtin('round', a => a.length > 1 ? fl(Math.round(num(a[0]) * 10 ** a[1]) / 10 ** a[1]) : Math.round(num(a[0]))),
      min: new Builtin('min', a => { const L = a.length === 1 ? a[0] : a; return L.reduce((x, y) => num(y) < num(x) ? y : x); }),
      max: new Builtin('max', a => { const L = a.length === 1 ? a[0] : a; return L.reduce((x, y) => num(y) > num(x) ? y : x); }),
      sum: new Builtin('sum', a => { const s = a[0].reduce((x, y) => x + num(y), 0); return a[0].some(isF) ? fl(s) : s; }),
      range: new Builtin('range', a => { let [s, e, d] = a.length === 1 ? [0, a[0], 1] : [a[0], a[1], a[2] || 1]; const r = []; if (d > 0) for (let i = s; i < e; i += d) r.push(i); else for (let i = s; i > e; i += d) r.push(i); return r; }),
      chr: new Builtin('chr', a => String.fromCharCode(num(a[0]))), ord: new Builtin('ord', a => { if (typeof a[0] !== 'string' || a[0].length !== 1) throw new PyErr('ord() braucht genau ein Zeichen'); return a[0].charCodeAt(0); }),
      isinstance: new Builtin('isinstance', a => { let c = a[0] instanceof PyObj ? a[0].cls : null; while (c) { if (c === a[1]) return true; c = c.base; } return false; }),
    };
    if (J) { for (const k of Object.keys(B)) delete B[k];
      const one = (n, f) => new Builtin(n, (a, line) => { if (a.length !== 1) throw new PyErr(`${n}(…) braucht genau einen Wert`, line); return f(a[0]); });
      const dbl = v => { if (typeof num(v) !== 'number') throw new PyErr('Hier wird eine Zahl gebraucht'); return fl(+num(v)); };
      Object.assign(B, {
        __println: new Builtin('println', a => { if (a[0] === JVOID) throw new PyErr('Eine void-Methode liefert keinen Wert, den println ausgeben könnte'); if (a.length > 1) throw new PyErr('println(…) nimmt genau einen Wert; Teile mit + verbinden'); println(a.length ? show(a[0]) : '', true); return null; }),
        __print: new Builtin('print', a => { if (a.length !== 1) throw new PyErr('print(…) nimmt genau einen Wert'); println(show(a[0]), false); return null; }),
        'Math.abs': one('Math.abs', v => isF(v) ? fl(Math.abs(+v)) : Math.abs(num(v))),
        'Math.sqrt': one('Math.sqrt', v => fl(Math.sqrt(num(v)))),
        'Math.round': one('Math.round', v => Math.round(num(v))),
        'Math.floor': one('Math.floor', v => fl(Math.floor(num(v)))), 'Math.ceil': one('Math.ceil', v => fl(Math.ceil(num(v)))),
        'Math.pow': new Builtin('Math.pow', a => fl(num(a[0]) ** num(a[1]))),
        'Math.max': new Builtin('Math.max', a => isF(a[0]) || isF(a[1]) ? fl(Math.max(num(a[0]), num(a[1]))) : Math.max(num(a[0]), num(a[1]))),
        'Math.min': new Builtin('Math.min', a => isF(a[0]) || isF(a[1]) ? fl(Math.min(num(a[0]), num(a[1]))) : Math.min(num(a[0]), num(a[1]))),
        'Integer.parseInt': one('Integer.parseInt', v => { if (typeof v !== 'string' || !/^\s*[-+]?\d+\s*$/.test(v)) throw new PyErr(`Integer.parseInt: „${show(v)}“ ist keine ganze Zahl`); return parseInt(v, 10); }),
        'Double.parseDouble': one('Double.parseDouble', v => { const x = parseFloat(v); if (typeof v !== 'string' || isNaN(x)) throw new PyErr(`Double.parseDouble: „${show(v)}“ ist keine Zahl`); return fl(x); }),
        'String.valueOf': one('String.valueOf', v => show(v)), 'Integer.toString': one('Integer.toString', v => show(v)), 'Double.toString': one('Double.toString', v => show(dbl(v))),
        'Arrays.toString': one('Arrays.toString', v => show(v)),
      });
    }
    for (const [k, f] of Object.entries(opt.builtins || {})) B[k] = new Builtin(k, f);
    if (J) for (const [k, f] of Object.entries(opt.builtins || {})) { const c = k.replace(/_(\w)/g, (_, x) => x.toUpperCase()); if (c !== k) B[c] = new Builtin(c, f); }
    const lookup = (name, env, line) => {
      if (name in env) { if (J && env[name] === undefined) throw new PyErr(`Die Variable „${name}“ hat noch keinen Wert`, line); return env[name]; }
      if (J) { const self = env.this; if (self instanceof PyObj && name in self.a) return self.a[name];
        if (self instanceof PyObj) { const f = self.cls.find(name); if (f) return f.f.node.stat ? f.f : new Bound(self, f.f); }
        const c = env.__cls__; if (c) { const f = c.find(name); if (f) return f.f; } }
      if (name in G) return G[name]; if (name in B) return B[name];
      if (J) { if (/^[A-Z]/.test(name)) throw new PyErr(`Die Klasse „${name}“ gibt es nicht`, line); throw new PyErr(`„${name}“ ist nicht deklariert. Vor dem ersten Gebrauch steht der Datentyp, z. B. int ${name} = 0;`, line); }
      throw new PyErr(name === 'input' ? 'input() gibt es in diesem Editor nicht. Schreib den Wert direkt ins Programm, zum Beispiel x = 5.' : `Den Namen „${name}“ gibt es nicht`, line); };
    /* Java: passt der Wert zum Datentyp? Liefert den (umgewandelten) Wert */
    function coerce(t, v, line, what) {
      if (v === JVOID) throw new PyErr('Eine void-Methode liefert keinen Wert, den man speichern oder weitergeben kann', line);
      if (!J || !t || t === 'var') return v;
      const base = t.replace(/<>$/, '');
      const nm = what ? ` (${what})` : '';
      if (t.endsWith('[]') || base === 'ArrayList' || base === 'List') { if (v !== null && !Array.isArray(v)) throw new PyErr(`Hier wird ${t} erwartet, nicht ${jtypeName(v)}${nm}`, line); if (v && (t === 'double[]' || t === 'float[]')) v.forEach((x, i) => { if (typeof x === 'number' || x instanceof JChr) v[i] = fl(num(x)); }); return v; }
      switch (base) {
        case 'int': case 'long': if (v instanceof JChr) return num(v); if (typeof v !== 'number') { if (isF(v)) throw new PyErr(`Eine Kommazahl passt nicht in int${nm}. Abschneiden geht mit (int)`, line); throw new PyErr(`Hier wird int erwartet, nicht ${jtypeName(v)}${nm}`, line); } return v;
        case 'double': case 'float': if (typeof v === 'number' || v instanceof JChr) return fl(num(v)); if (!isF(v)) throw new PyErr(`Hier wird double erwartet, nicht ${jtypeName(v)}${nm}`, line); return v;
        case 'boolean': if (typeof v !== 'boolean') throw new PyErr(`Hier wird boolean (true oder false) erwartet, nicht ${jtypeName(v)}${nm}`, line); return v;
        case 'char': if (!(v instanceof JChr)) throw new PyErr(`Hier wird char erwartet, nicht ${jtypeName(v)}${nm}`, line); return v;
        case 'String': if (v !== null && typeof v !== 'string') throw new PyErr(`Hier wird String erwartet, nicht ${jtypeName(v)}${nm}. Mit "" + … wird daraus Text`, line); return v;
        case 'Integer': case 'Double': case 'Boolean': case 'Object': return coerce(base === 'Integer' ? 'int' : base === 'Double' ? 'double' : base === 'Boolean' ? 'boolean' : 'var', v, line, what);
        default: if (v !== null && !(v instanceof PyObj && isSub(v.cls, base))) throw new PyErr(`Hier wird ein ${base}-Objekt erwartet, nicht ${jtypeName(v)}${nm}`, line); return v;
      }
    }
    const isSub = (c, name) => { while (c) { if (c.name === name) return true; c = c.base; } return false; };
    const defVal = t => ({ int: 0, long: 0, double: fl(0), float: fl(0), boolean: false, char: new JChr('\0') })[t] ?? null;
    function arith(op, a, b, line) {
      if (J) {
        if (a === JVOID || b === JVOID) throw new PyErr('Eine void-Methode liefert keinen Wert zum Rechnen', line);
        if (op === '+' && (typeof a === 'string' || typeof b === 'string')) return show(a) + show(b);
        const x = num(a), y = num(b);
        if (typeof x !== 'number' || typeof y !== 'number') throw new PyErr(`Mit ${jtypeName(a)} und ${jtypeName(b)} geht „${op}“ nicht`, line);
        const fa = isF(a) || isF(b);
        if (!fa && (op === '/' || op === '%') && y === 0) throw new PyErr('Division durch null (ganze Zahlen)', line);
        switch (op) { case '+': return fa ? fl(x + y) : x + y; case '-': return fa ? fl(x - y) : x - y; case '*': return fa ? fl(x * y) : x * y; case '/': return fa ? fl(x / y) : Math.trunc(x / y); case '%': return fa ? fl(x % y) : x % y; }
        throw new PyErr(`Den Operator „${op}“ gibt es hier nicht`, line);
      }
      const fa = isF(a) || isF(b); const x = typeof a === 'boolean' ? +a : num(a), y = typeof b === 'boolean' ? +b : num(b); /* True rechnet als 1, False als 0 */
      if (op === '+') { if (typeof x === 'string' && typeof y === 'string') return x + y; if (Array.isArray(x) && Array.isArray(y)) return x.concat(y); if (typeof x === 'string' || typeof y === 'string') throw new PyErr('Text und Zahl lassen sich nicht mit + verbinden; str(…) hilft', line); }
      if (op === '*' && typeof x === 'string' && typeof y === 'number' && !fa) return x.repeat(Math.max(0, y));
      if (op === '*' && typeof x === 'number' && typeof y === 'string' && !fa) return y.repeat(Math.max(0, x));
      if (op === '*' && Array.isArray(x) && typeof y === 'number' && !fa) return [].concat(...Array(Math.max(0, y)).fill(x));
      if (op === '*' && typeof x === 'number' && Array.isArray(y) && !fa) return [].concat(...Array(Math.max(0, x)).fill(y));
      if (typeof x !== 'number' || typeof y !== 'number') { if (typeof x === 'boolean' || typeof y === 'boolean') {} else throw new PyErr(`Mit ${typeName(a)} und ${typeName(b)} geht „${op}“ nicht`, line); }
      const X = +x, Y = +y;
      if ((op === '/' || op === '//' || op === '%') && Y === 0) throw new PyErr('Division durch null', line);
      switch (op) { case '+': return fa ? fl(X + Y) : X + Y; case '-': return fa ? fl(X - Y) : X - Y; case '*': return fa ? fl(X * Y) : X * Y; case '/': return fl(X / Y); case '//': return fa ? fl(Math.floor(X / Y)) : Math.floor(X / Y); case '%': return fa ? fl(((X % Y) + Y) % Y) : ((X % Y) + Y) % Y; case '**': return fa ? fl(X ** Y) : X ** Y; }
    }
    function cmp(op, a, b, line) {
      if (J && ['<', '>', '<=', '>='].includes(op) && (typeof num(a) !== 'number' || typeof num(b) !== 'number')) throw new PyErr(`„${op}“ vergleicht nur Zahlen${typeof a === 'string' ? '; Texte vergleicht man mit equals' : ''}`, line);
      const x = num(a), y = num(b); switch (op) { case '==': return eq(x, y); case '!=': return !eq(x, y); case '<': return x < y; case '>': return x > y; case '<=': return x <= y; case '>=': return x >= y; case 'is': return a === b; case 'isnot': return a !== b; } }
    const eq = (x, y) => Array.isArray(x) && Array.isArray(y) ? (J ? x === y : x.length === y.length && x.every((v, i) => eq(num(v), num(y[i])))) : J ? x === y : (typeof x === 'boolean' ? +x : x) === (typeof y === 'boolean' ? +y : y); /* Python: True zählt als 1, False als 0 */
    const truth = (v, line) => { if (J) { if (typeof v !== 'boolean') throw new PyErr(`Eine Bedingung muss true oder false liefern, nicht ${jtypeName(v)}`, line); return v; } v = num(v); return !(v === false || v === null || v === 0 || v === '' || (Array.isArray(v) && !v.length)); };
    function jattr(o, a, line, args) {
      /* Methoden und Eigenschaften von Text, Feldern und Listen in Java */
      const nargs = n => { if (args.length !== n) throw new PyErr(`${a}(…) braucht ${n === 0 ? 'keine Werte' : n === 1 ? 'einen Wert' : n + ' Werte'}`, line); };
      const idx = (i, L) => { i = num(i); if (typeof i !== 'number') throw new PyErr('Ein Index ist eine ganze Zahl', line); if (i < 0 || i >= L) throw new PyErr(`Index ${i} gibt es nicht (Länge ${L})`, line); return i; };
      if (typeof o === 'string') switch (a) {
        case 'length': nargs(0); return o.length; case 'charAt': nargs(1); return new JChr(o[idx(args[0], o.length)]);
        case 'substring': { const s = num(args[0]), e = args.length > 1 ? num(args[1]) : o.length; if (s < 0 || e > o.length || s > e) throw new PyErr(`substring(${s}, ${e}) passt nicht zu einem Text der Länge ${o.length}`, line); return o.slice(s, e); }
        case 'equals': nargs(1); return o === JSTR(args[0]); case 'equalsIgnoreCase': nargs(1); return typeof args[0] === 'string' && o.toLowerCase() === args[0].toLowerCase();
        case 'indexOf': nargs(1); return o.indexOf(JSTR(args[0])); case 'contains': nargs(1); return o.includes(JSTR(args[0]));
        case 'toUpperCase': nargs(0); return o.toUpperCase(); case 'toLowerCase': nargs(0); return o.toLowerCase(); case 'trim': nargs(0); return o.trim();
        case 'repeat': nargs(1); if (typeof num(args[0]) !== 'number' || num(args[0]) < 0) throw new PyErr('repeat(n) braucht eine ganze Zahl ab 0', line); return o.repeat(num(args[0]));
        case 'isEmpty': nargs(0); return o.length === 0; case 'startsWith': nargs(1); return o.startsWith(args[0]); case 'compareTo': nargs(1); return o < args[0] ? -1 : o > args[0] ? 1 : 0;
      }
      if (Array.isArray(o)) switch (a) {
        case 'size': nargs(0); return o.length; case 'get': nargs(1); return o[idx(args[0], o.length)];
        case 'add': if (args.length === 2) { const i = num(args[0]); if (i < 0 || i > o.length) throw new PyErr(`Index ${i} gibt es nicht (Länge ${o.length})`, line); o.splice(i, 0, args[1]); return true; } nargs(1); o.push(args[0]); return true;
        case 'set': nargs(2); { const i = idx(args[0], o.length), old = o[i]; o[i] = args[1]; return old; }
        case 'remove': nargs(1); if (typeof args[0] === 'number') return o.splice(idx(args[0], o.length), 1)[0]; { const i = o.findIndex(x => eq(num(x), num(args[0]))); if (i < 0) return false; o.splice(i, 1); return true; }
        case 'contains': nargs(1); return o.some(x => eq(num(x), num(args[0]))); case 'indexOf': nargs(1); return o.findIndex(x => eq(num(x), num(args[0])));
        case 'isEmpty': nargs(0); return o.length === 0; case 'clear': nargs(0); o.length = 0; return null;
      }
      if (o === null) throw new PyErr(`null hat keine Methode ${a}() – die Variable zeigt auf kein Objekt`, line);
      throw new PyErr(`${jtypeName(o)} hat keine Methode „${a}“`, line);
    }
    function ev(e, env, line) {
      switch (e.k) {
        case 'num': return e.f ? fl(e.v) : e.v; case 'str': return e.v; case 'const': return e.v; case 'chr': return new JChr(e.v);
        case 'list': return e.it.map(x => ev(x, env, line));
        case 'name': if (J && e.v === 'this') { if (!(env.this instanceof PyObj)) throw new PyErr('this gibt es nur in Methoden eines Objekts', line); return env.this; } return lookup(e.v, env, line);
        case 'not': return !truth(ev(e.e, env, line), line);
        case 'neg': { const v = ev(e.e, env, line); if (J && typeof num(v) !== 'number') throw new PyErr('Minus geht nur vor Zahlen', line); return isF(v) ? fl(-v) : -num(v); }
        case 'tern': return truth(ev(e.c, env, line), line) ? ev(e.a, env, line) : ev(e.b, env, line);
        case 'cast': { const v = ev(e.e, env, line), x = num(v); if (e.t === 'int' || e.t === 'long') { if (typeof x !== 'number') throw new PyErr('(int) wandelt nur Zahlen um; Text mit Integer.parseInt', line); return Math.trunc(x); } if (e.t === 'double' || e.t === 'float') { if (typeof x !== 'number') throw new PyErr('(double) wandelt nur Zahlen um', line); return fl(x); } if (e.t === 'char') return new JChr(String.fromCharCode(x)); return coerce(e.t, v, line); }
        case 'inst': { const v = ev(e.e, env, line); return v instanceof PyObj && isSub(v.cls, e.c); }
        case 'new': { if (e.c === 'ArrayList' || e.c === 'LinkedList') { if (e.args.length) throw new PyErr('new ArrayList<>() bekommt keine Werte in der Klammer', line); return []; } const c = lookup(e.c, env, line); if (!(c instanceof PyClass)) { throw new PyErr(`„${e.c}“ ist keine Klasse`, line); } return makeObj(c, e.args.map(x => ev(x, env, line)), line); }
        case 'newarr': { const n2 = num(ev(e.n, env, line)); if (typeof n2 !== 'number' || n2 < 0) throw new PyErr('Die Länge eines Feldes ist eine ganze Zahl ab 0', line); if (e.n2) { const m2 = num(ev(e.n2, env, line)); return Array.from({ length: n2 }, () => Array.from({ length: m2 }, () => defVal(e.t))); } return Array.from({ length: n2 }, () => defVal(e.t)); }
        case 'kette': { let a = ev(e.es[0], env, line); for (let q = 0; q < e.ops.length; q++) { const b = ev(e.es[q + 1], env, line); if (!cmp(e.ops[q], a, b, line)) return false; a = b; } return true; }
        case 'bin': {
          if (e.op === 'and') { const l = ev(e.l, env, line); return truth(l, line) ? (J ? truth(ev(e.r, env, line), line) : ev(e.r, env, line)) : l; }
          if (e.op === 'or') { const l = ev(e.l, env, line); return truth(l, line) ? l : (J ? truth(ev(e.r, env, line), line) : ev(e.r, env, line)); }
          const l = ev(e.l, env, line), r = ev(e.r, env, line);
          return ['==', '!=', '<', '>', '<=', '>=', 'is', 'isnot'].includes(e.op) ? cmp(e.op, l, r, line) : arith(e.op, l, r, line); }
        case 'attr': {
          if (e.o.k === 'call' && e.o.f.k === 'name' && e.o.f.v === 'super') { const self = env.self, cls = env.__cls__; const f = cls && cls.base && cls.base.find(e.a); if (!f) throw new PyErr(`Die Oberklasse hat keine Methode ${e.a}`, line); return new Bound(self, f.f); }
          if (e.o.k === 'jsuper') { const cls = env.__cls__; const f = cls && cls.base && cls.base.find(e.a); if (!f) throw new PyErr(`Die Oberklasse hat keine Methode ${e.a}`, line); return new Bound(env.this, f.f); }
          const o = ev(e.o, env, line);
          if (J) { if (o instanceof PyObj) { if (e.a in o.a) { privCheck(o.cls, e.a, env, line); return o.a[e.a]; } const f = o.cls.find(e.a); if (f) return new Bound(o, f.f); throw new PyErr(`Ein ${o.cls.name}-Objekt hat kein Attribut „${e.a}“`, line); }
            if (Array.isArray(o) && e.a === 'length') return o.length; if (typeof o === 'string' && e.a === 'length') throw new PyErr('Bei Text heißt es length() mit Klammern', line);
            return new Builtin(e.a, a => jattr(o, e.a, line, a)); }
          if (o instanceof PyObj) { if (e.a in o.a) return o.a[e.a]; const f = o.cls.find(e.a); if (f) return new Bound(o, f.f); throw new PyErr(`Das ${o.cls.name}-Objekt hat kein Attribut „${e.a}“`, line); }
          if (Array.isArray(o)) { if (e.a === 'append') return new Builtin('append', a => { o.push(a[0]); return null; }); if (e.a === 'pop') return new Builtin('pop', a => { if (!o.length) throw new PyErr('pop() aus leerer Liste', line); return a.length ? o.splice(a[0], 1)[0] : o.pop(); }); if (e.a === 'remove') return new Builtin('remove', a => { const i = o.findIndex(x => eq(num(x), num(a[0]))); if (i < 0) throw new PyErr('remove(): Wert nicht in der Liste', line); o.splice(i, 1); return null; }); }
          if (typeof o === 'string') { if (e.a === 'upper') return new Builtin('upper', () => o.toUpperCase()); if (e.a === 'lower') return new Builtin('lower', () => o.toLowerCase()); if (e.a === 'split') return new Builtin('split', a => a.length ? o.split(a[0]) : o.trim().split(/\s+/)); if (e.a === 'find') return new Builtin('find', a => o.indexOf(a[0])); if (e.a === 'isdigit') return new Builtin('isdigit', () => /^\d+$/.test(o)); if (e.a === 'isalpha') return new Builtin('isalpha', () => /^[A-Za-zÄÖÜäöüß]+$/.test(o)); }
          throw new PyErr(`${typeName(o)} hat kein Attribut „${e.a}“`, line); }
        case 'idx': { const o = ev(e.o, env, line), i = num(ev(e.i, env, line));
          if (J) { if (!Array.isArray(o)) throw new PyErr(typeof o === 'string' ? 'Bei Text liefert charAt(i) ein Zeichen' : 'Nur Felder haben einen Index [ ]', line); if (i < 0 || i >= o.length) throw new PyErr(`Index ${i} gibt es nicht (Länge ${o.length})`, line); return o[i]; }
          if (!Array.isArray(o) && typeof o !== 'string') throw new PyErr('Nur Listen und Texte haben einen Index', line); const j = i < 0 ? o.length + i : i; if (j < 0 || j >= o.length) throw new PyErr(`Index ${i} gibt es nicht (Länge ${o.length})`, line); return o[j]; }
        case 'call': {
          if (e.f.k === 'name' && e.f.v === 'super') return { superOf: env };
          if (J && e.f.k === 'attr' && e.f.o.k !== 'jsuper') { const o = ev(e.f.o, env, line), a = e.args.map(x => ev(x, env, line));
            if (o instanceof PyObj) { const f = o.cls.find(e.f.a, a.length) || o.cls.find(e.f.a); if (!f) throw new PyErr(e.f.a in o.a ? `${e.f.a} ist ein Attribut, keine Methode` : `Ein ${o.cls.name}-Objekt hat keine Methode „${e.f.a}“`, line); return invoke(f.f, [o, ...a], line); }
            return jattr(o, e.f.a, line, a); }
          if (J && e.f.k === 'name' && !(e.f.v in env) && !(e.f.v in G) && !(e.f.v in B) && !(env.this instanceof PyObj && env.this.cls.find(e.f.v)) && !(env.__cls__ && env.__cls__.find(e.f.v))) {
            const lc = Object.keys(B).concat(Object.keys(G)).find(k => k.toLowerCase() === e.f.v.toLowerCase());
            throw new PyErr(lc ? `Die Methode „${e.f.v}“ gibt es nicht. Java unterscheidet Groß- und Kleinschreibung: gemeint ist wohl ${lc}()` : `Die Methode „${e.f.v}“ gibt es nicht`, line); }
          const f = ev(e.f, env, line), a = e.args.map(x => ev(x, env, line));
          if (J && f instanceof PyClass) throw new PyErr(`Ein Objekt entsteht mit new ${f.name}(…)`, line);
          return call(f, a, line); }
      }
    }
    function makeObj(c, a, line) {
      const o = new PyObj(c); objs.push(o);
      if (J) { const chain = []; for (let k = c; k; k = k.base) chain.unshift(k);
        chain.forEach(k => k.fields.forEach(f => { if (!f.stat) o.a[f.v] = f.e ? coerce(f.t, ev(f.e, { this: o, __cls__: k }, f.line), f.line, f.v) : defVal(f.t); }));
        const has = c.ov.__init__ && c.ov.__init__.length;
        if (!has) { if (a.length) throw new PyErr(`Die Klasse ${c.name} hat keinen Konstruktor mit ${a.length} Werten`, line); return o; }
        const k = c.ov.__init__.find(f => f.node.ps.length - 1 === a.length);
        if (!k) throw new PyErr(`Die Klasse ${c.name} hat keinen Konstruktor mit ${a.length === 1 ? 'einem Wert' : a.length + ' Werten'}`, line);
        invoke(k, [o, ...a], line); return o; }
      const init = c.find('__init__'); if (init) invoke(init.f, [o, ...a], line); else if (a.length) throw new PyErr(`${c.name}() erwartet keine Werte`, line); return o;
    }
    function call(f, a, line) {
      if (f instanceof Builtin) { try { return f.fn(a, line); } catch (err) { if (err instanceof PyErr && err.pyLine == null) err.pyLine = line; throw err; } }
      if (f instanceof PyClass) return makeObj(f, a, line);
      if (f instanceof Bound) { if (J && f.f.cls) { const nm = f.f.node.name, c = f.f.cls.find(nm, a.length); if (c) return invoke(c.f, [f.self, ...a], line); } return invoke(f.f, [f.self, ...a], line); }
      if (f instanceof PyFn) { if (J && f.over) { const g = f.over.find(q => q.node.ps.length === a.length); if (g) return invoke(g, a, line); } return invoke(f, a, line); }
      throw new PyErr(`${show(f, true)} lässt sich nicht aufrufen`, line);
    }
    function invoke(fn, a, line) {
      const ps = fn.node.ps, self = fn.cls && !(J && fn.node.stat) ? 1 : 0;
      if (a.length !== ps.length) { const nm = fn.node.ctor ? fn.cls.name : fn.node.name; throw new PyErr(`${nm}(…) erwartet ${ps.length - self} Werte, bekommt ${a.length - self}`, line); }
      if (frames.length > 40) throw new PyErr('Zu viele Aufrufe ineinander', line);
      const env = {}; const ty = {}; TY.set(env, ty);
      ps.forEach((p, i) => { if (J) { const nm = typeof p === 'string' ? p : p.n; env[nm] = typeof p === 'string' ? a[i] : coerce(p.t, a[i], line, nm); if (typeof p !== 'string') ty[nm] = p.t; } else env[p] = a[i]; });
      if (fn.cls) env.__cls__ = fn.cls;
      frames.push({ name: (fn.cls ? fn.cls.name + '.' : '') + (fn.node.ctor ? fn.cls.name : fn.node.name), vars: env });
      let v = null;
      try { exec(fn.node.b, env); if (J && fn.node.ret && fn.node.ret !== 'void' && !fn.node.ctor) throw new PyErr(`Die Methode ${fn.node.name} muss mit return einen ${fn.node.ret}-Wert zurückgeben`, fn.node.line); }
      catch (r) { if (r instanceof Ret) { frames.pop(); v = r.v; if (J) { if (fn.node.ret === 'void' && v !== undefined) throw new PyErr(`Eine void-Methode gibt keinen Wert zurück`, r.line); return v === undefined ? (fn.node.ret === 'void' ? JVOID : null) : coerce(fn.node.ret, v, r.line, 'Rückgabewert'); } return v; } frames.pop(); throw r; }
      frames.pop(); return J && fn.node.ret === 'void' ? JVOID : null;
    }
    function assign(t, v, env, line) {
      if (t.k === 'name') {
        if (J) { if (t.v === 'this') throw new PyErr('this lässt sich nicht ändern', line);
          if (t.v in env) { env[t.v] = coerce(tyOf(env, t.v), v, line, t.v); return; }
          const self = env.this; if (self instanceof PyObj && t.v in self.a) { self.a[t.v] = coerce(fieldType(self.cls, t.v), v, line, t.v); return; }
          throw new PyErr(`„${t.v}“ ist nicht deklariert. Vor dem ersten Gebrauch steht der Datentyp, z. B. int ${t.v} = …;`, line); }
        env[t.v] = v; }
      else if (t.k === 'attr') { const o = ev(t.o, env, line); if (!(o instanceof PyObj)) throw new PyErr(J ? (o === null ? 'Die Variable zeigt auf kein Objekt (null)' : 'Nur Objekte haben Attribute') : 'Nur Objekte haben Attribute', line);
        if (J) { const ft = fieldType(o.cls, t.a); if (ft !== undefined) privCheck(o.cls, t.a, env, line); if (ft === undefined) throw new PyErr(`Ein ${o.cls.name}-Objekt hat kein Attribut „${t.a}“. Attribute stehen in der Klasse`, line); o.a[t.a] = coerce(ft, v, line, t.a); return; }
        o.a[t.a] = v; }
      else { const o = ev(t.o, env, line), i = num(ev(t.i, env, line)); if (!Array.isArray(o)) throw new PyErr(J ? 'Nur Felder haben einen Index [ ]' : 'Nur Listen haben einen Index', line); const j = i < 0 && !J ? o.length + i : i; if (j < 0 || j >= o.length) throw new PyErr(`Index ${i} gibt es nicht (Länge ${o.length})`, line); o[j] = v; }
    }
    const privCheck = (c, n, env, line) => { for (let k = c; k; k = k.base) { const f = k.fields.find(q => q.v === n); if (f) { if (f.priv && env.__cls__ !== k) throw new PyErr(`${n} ist private: Von außerhalb der Klasse ${k.name} ist das Attribut nicht erreichbar`, line); return; } } };
    const fieldType = (c, n) => { for (let k = c; k; k = k.base) { const f = k.fields.find(q => q.v === n); if (f) return f.t; } return undefined; };
    function declare(env, name, t, v, line, scope) {
      if (Object.prototype.hasOwnProperty.call(env, name) && (TY.get(env) || {})[name] !== undefined) throw new PyErr(`Die Variable „${name}“ ist schon deklariert; ohne Datentyp davor bekommt sie einen neuen Wert`, line);
      let m = TY.get(env); if (!m) { m = {}; TY.set(env, m); } m[name] = t; env[name] = v; if (scope) scope.push(name);
    }
    function defineClass(s, env) {
      const base = s.base ? lookup(s.base, env, s.line) : null; if (s.base && !(base instanceof PyClass)) throw new PyErr(`„${s.base}“ ist keine Klasse`, s.line);
      const c = new PyClass(s.name, base); c.fields = s.fields;
      s.meth.forEach(m => { const f = new PyFn({ ...m, ps: m.stat ? m.ps : ['this', ...m.ps] }, c); (c.ov[m.name] = c.ov[m.name] || []).push(f); c.m[m.name] = c.m[m.name] || f; });
      env[s.name] = c; return c;
    }
    let SC = null; /* Java: Namen, die im laufenden Block deklariert wurden */
    function exec(list, env) {
      const outer = SC; if (J) SC = [];
      try {
      for (const s of list) {
        const line = s.line;
        switch (s.k) {
          case 'pass': if (!s.quiet) snap(line); break;
          case 'jabstract': throw new PyErr(`${s.name}() ist abstrakt: Erst eine Unterklasse legt fest, was die Methode tut`, line);
          case 'break': snap(line); throw BRK; case 'cont': snap(line); throw CNT;
          case 'expr': ev(s.e, env, line); snap(line); break;
          case 'pmulti': { const vs = s.es.map(e => ev(e, env, line)); s.ts.forEach((t, q) => assign(t, vs[q], env, line)); snap(line); break; }
          case 'set': { let v = ev(s.e, env, line); if (s.op !== '=') { const old = ev(s.t, env, line); v = arith(s.op[0], old, v, line); if (J && typeof old === 'number' && !isF(old) && isF(v)) v = Math.trunc(+v); } assign(s.t, v, env, line); snap(line); break; }
          case 'decl': { const v = s.e ? coerce(s.t, s.e.k === 'list' && !s.t.endsWith('[]') && !/^(var|ArrayList)/.test(s.t) ? (() => { throw new PyErr('Werte in { } passen nur zu einem Feld wie int[]', line); })() : ev(s.e, env, line), line, s.v) : undefined; declare(env, s.v, s.t, v, line, SC); snap(line); break; }
          case 'multi': for (const d of s.b) { const v = d.e ? coerce(d.t, ev(d.e, env, line), line, d.v) : undefined; declare(env, d.v, d.t, v, line, SC); } snap(line); break;
          case 'blk': exec(s.b, env); break;
          case 'ret': { const v = s.e ? ev(s.e, env, line) : (J ? undefined : null); snap(line, { ret: v === undefined ? '' : show(v, true) }); const r = new Ret(v); r.line = line; throw r; }
          case 'if': { let done = false; for (const [c, b, ln] of s.br) { const v = truth(ev(c, env, ln), ln); snap(ln, { check: v }); if (v) { exec(b, env); done = true; break; } } if (!done && s.el) { snap(s.elLine); exec(s.el, env); } break; }
          case 'while': for (;;) { const v = truth(ev(s.c, env, line), line); snap(line, { check: v }); if (!v) break; try { exec(s.b, env); } catch (x) { if (x === BRK) break; if (x !== CNT) throw x; } } break;
          case 'dowhile': for (;;) { try { exec(s.b, env); } catch (x) { if (x === BRK) break; if (x !== CNT) throw x; } const v = truth(ev(s.c, env, s.cl), s.cl); snap(s.cl, { check: v }); if (!v) break; } break;
          case 'cfor': { const sc = SC; SC = []; let k = 0;
            try { if (s.init) { if (s.init.k === 'decl') declare(env, s.init.v, s.init.t, s.init.e ? coerce(s.init.t, ev(s.init.e, env, line), line, s.init.v) : undefined, line, SC); else if (s.init.k === 'multi') s.init.b.forEach(d => declare(env, d.v, d.t, coerce(d.t, ev(d.e, env, line), line, d.v), line, SC)); else exec([s.init], env); }
              for (;;) { const v = truth(ev(s.c, env, line), line); snap(line, v ? { check: v, loop: `${++k}. Durchlauf` } : { check: v }); if (!v) break;
                try { exec(s.b, env); } catch (x) { if (x === BRK) break; if (x !== CNT) throw x; }
                s.upd.forEach(u => { let v2 = ev(u.e, env, line); if (u.op !== '=') { const old = ev(u.t, env, line); v2 = arith(u.op[0], old, v2, line); } assign(u.t, v2, env, line); }); } }
            finally { SC.forEach(nm => { delete env[nm]; const m = TY.get(env); if (m) delete m[nm]; }); SC = sc; } break; }
          case 'for': { const it = ev(s.it, env, line);
            if (J && !Array.isArray(it)) throw new PyErr('for (Typ x : …) braucht ein Feld oder eine Liste', line);
            if (!Array.isArray(it) && typeof it !== 'string') throw new PyErr('for braucht range(…), eine Liste oder einen Text', line); const L = Array.from(it); let k = 0;
            if (J && Object.prototype.hasOwnProperty.call(env, s.v) && (TY.get(env) || {})[s.v] !== undefined) throw new PyErr(`Die Variable „${s.v}“ ist schon deklariert`, line);
            try { for (const v of L) { if (J) { declare(env, s.v, s.vt, coerce(s.vt, v, line, s.v), line); } else env[s.v] = v; snap(line, { loop: `${++k} von ${L.length}` }); try { exec(s.b, env); } catch (x) { if (x === BRK) break; if (x !== CNT) throw x; } finally { if (J) { delete env[s.v]; delete TY.get(env)[s.v]; } } } }
            finally { if (J) { delete env[s.v]; const m = TY.get(env); if (m) delete m[s.v]; } } break; }
          case 'def': env[s.name] = new PyFn(s, env.__klass__ || null); if (!env.__klass__) snap(line); break;
          case 'jdef': case 'jclass': break; /* schon vorab bekannt gemacht */
          case 'supcall': { const cls = env.__cls__, base = cls && cls.base; if (!base) throw new PyErr('super(…) geht nur im Konstruktor einer Unterklasse', line); const a = s.args.map(x => ev(x, env, line)); const k = (base.ov.__init__ || []).find(f => f.node.ps.length - 1 === a.length); if (!k) { if (a.length) throw new PyErr(`Die Oberklasse ${base.name} hat keinen Konstruktor mit ${a.length} Werten`, line); } else invoke(k, [env.this, ...a], line); snap(line); break; }
          case 'class': { const base = s.base ? lookup(s.base, env, line) : null; if (s.base && !(base instanceof PyClass)) throw new PyErr(`„${s.base}“ ist keine Klasse`, line); const c = new PyClass(s.name, base); const cenv = { __klass__: c }; exec(s.b, cenv); for (const [k, v] of Object.entries(cenv)) if (v instanceof PyFn) c.m[k] = v; env[s.name] = c; snap(line); break; }
        }
      }
      } finally { if (J) { SC.forEach(nm => { delete env[nm]; const m = TY.get(env); if (m) delete m[nm]; }); SC = outer; } }
    }
    let err = null;
    try {
      if (J) { const prog = jparse(src); TY.set(G, {});
        prog.filter(s => s.k === 'jclass').forEach(s => defineClass(s, G));
        prog.filter(s => s.k === 'jdef').forEach(s => { const f = new PyFn(s, null); if (G[s.name] instanceof PyFn) { const g = G[s.name]; g.over = g.over || [g]; g.over.push(f); } else G[s.name] = f; });
        /* int a = f(…) mit einer void-Methode f lehnt Java schon beim Übersetzen ab: Das Programm startet nicht */
        prog.forEach(s => { const f = (s.k === 'decl' || (s.k === 'set' && s.op === '=')) && s.e && s.e.k === 'call' && s.e.f.k === 'name' ? G[s.e.f.v] : null; if (f instanceof PyFn && !f.over && f.node.ret === 'void') throw new PyErr(`${f.node.name} ist void und liefert keinen Wert`, s.line); });
        exec(prog.filter(s => s.k !== 'jclass' && s.k !== 'jdef'), G);
        let main = G.main instanceof PyFn ? G.main : null;
        if (!main) for (const c of Object.values(G)) if (c instanceof PyClass && c.m.main && c.m.main.node.stat) { main = c.m.main; break; }
        if (main) { const ps = main.node.ps; invoke(main, ps.length ? [[]] : [], main.node.line); }
      }
      else exec(parse(src), G);
    }
    catch (x) { if (x instanceof Ret) {} else if (x instanceof PyErr) { err = { msg: x.message, line: x.pyLine }; steps.push(Object.assign({}, steps[steps.length - 1] || { g: {}, objs: [], out: [] }, { line: x.pyLine, err: x.message, out: out.slice() })); } else if (x === BRK || x === CNT) { err = { msg: J ? 'break/continue steht außerhalb einer Schleife' : 'break/continue außerhalb einer Schleife' }; } else throw x; }
    const J0 = J; const sh = (v, i) => { const k = J; J = J0; try { return show(v, i); } finally { J = k; } };
    return { steps, out, err, show: sh, lang: J0 ? 'java' : 'py' };
  }
  const api = { run, lang: (typeof JAVA !== 'undefined' && JAVA) ? 'java' : 'py', show: (v, i) => { const k = J; J = api.lang === 'java'; try { return show(v, i); } finally { J = k; } }, Err: PyErr, typeName: v => (J ? jtypeName : typeName)(v),
    setLang(l) { api.lang = l; J = l === 'java'; } };
  return api;
})();