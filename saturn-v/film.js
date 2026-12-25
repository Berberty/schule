// Rauchfilm: Die Strömungssimulation liegt als H.264-Film vor. Hier wird die MP4-Datei selbst zerlegt
// und Bild für Bild dekodiert (WebCodecs). Wo das fehlt, springt ersatzweise ein Video-Element ein.

const fourcc = (d, o) => String.fromCharCode(d.getUint8(o), d.getUint8(o + 1), d.getUint8(o + 2), d.getUint8(o + 3));
const BEHAELTER = ['moov', 'trak', 'mdia', 'minf', 'stbl'];

// Alle Kästen der Datei einsammeln: Name -> [Anfang des Inhalts, Ende]
function kaesten(d, a, b, out) {
  while (a + 8 <= b) {
    let n = d.getUint32(a), kopf = 8;
    const name = fourcc(d, a + 4);
    if (n === 1) { n = Number(d.getBigUint64(a + 8)); kopf = 16; } else if (n === 0) n = b - a;
    if (n < kopf) break;
    if (BEHAELTER.includes(name)) kaesten(d, a + kopf, a + n, out);
    else if (!out[name]) out[name] = [a + kopf, a + n];
    a += n;
  }
  return out;
}

// Liefert Codec, Bildgröße, Bildrate und für jedes Bild Lage, Länge und ob es ein Schlüsselbild ist
export function zerlegen(buf) {
  const d = new DataView(buf), K = kaesten(d, 0, buf.byteLength, {});
  const hole = k => { if (!K[k]) throw Error('Film: ' + k + ' fehlt'); return K[k][0]; };
  const e = hole('stsd') + 8, ende = e + d.getUint32(e), w = d.getUint16(e + 32), h = d.getUint16(e + 34);
  let avcC = null;
  for (let q = e + 86; q + 8 <= ende;) {
    const n = d.getUint32(q);
    if (fourcc(d, q + 4) === 'avcC') avcC = new Uint8Array(buf, q + 8, n - 8);
    if (n < 8) break;
    q += n;
  }
  if (!avcC) throw Error('Film: kein H.264');
  const codec = 'avc1.' + [1, 2, 3].map(i => avcC[i].toString(16).padStart(2, '0')).join('');
  const sz = hole('stsz'), fest = d.getUint32(sz + 4), n = d.getUint32(sz + 8);
  const co = K.stco ? K.stco[0] : hole('co64'), lang = !K.stco, nc = d.getUint32(co + 4);
  const chunk = i => lang ? Number(d.getBigUint64(co + 8 + 8 * i)) : d.getUint32(co + 8 + 4 * i);
  const sc = hole('stsc'), ne = d.getUint32(sc + 4), bilder = [];
  for (let k = 0, i = 0; k < ne; k++) {
    const erst = d.getUint32(sc + 8 + 12 * k) - 1, je = d.getUint32(sc + 12 + 12 * k);
    const bis = k + 1 < ne ? d.getUint32(sc + 8 + 12 * (k + 1)) - 1 : nc;
    for (let c = erst; c < bis; c++) {
      let o = chunk(c);
      for (let m = 0; m < je && i < n; m++, i++) {
        const z = fest || d.getUint32(sz + 12 + 4 * i);
        bilder.push({o, z, key: !K.stss});
        o += z;
      }
    }
  }
  if (K.stss) {
    const s = K.stss[0], nk = d.getUint32(s + 4);
    for (let i = 0; i < nk; i++) { const j = d.getUint32(s + 8 + 4 * i) - 1; if (bilder[j]) bilder[j].key = true; }
  }
  let fps = 15;
  if (K.mdhd && K.stts) {
    const m = K.mdhd[0], v1 = d.getUint8(m) === 1, skala = d.getUint32(m + (v1 ? 20 : 12)), dauer = d.getUint32(K.stts[0] + 12);
    if (skala && dauer) fps = skala / dauer;
  }
  return {codec, avcC, w, h, fps, bilder};
}

// Dekodieren mit WebCodecs: hält den Decoder ein paar Bilder voraus.
// Springen (Zeitregler): Der Decoder bleibt bestehen und bekommt einfach das passende Schlüsselbild; ihn neu einzurichten dauert auf
// Telefonen spürbar. Damit Bilder von vor und nach einem Sprung nicht verwechselt werden, steckt die Nummer des Laufs im Zeitstempel.
const LAUF = 8192;
class Bildfolge {
  constructor(buf, m) {
    Object.assign(this, m);
    this.buf = buf; this.n = m.bilder.length; this.da = new Map(); this.lauf = 0; this.bad = false;
    this.roh = false; this.frei = []; this.dec = null;
    this.spring(0);
  }
  // Zweite Betriebsart: Von jedem Bild wird sofort nur die Helligkeitsebene als Bytes geholt. Nötig, wenn das Gerät den Film
  // ohne Hardware entschlüsselt: Dann müsste der Browser jedes Bild beim Hochladen im Hauptprozess in Farbe umrechnen,
  // und das Bild stockt 15-mal je Sekunde.
  kannRoh(f) { return typeof VideoFrame !== 'undefined' && f instanceof VideoFrame && /^(I420|I420A|I422|I444|NV12)$/.test(f.format || '') && f.codedWidth >= this.w; }
  rohAn() { if (!this.roh) { this.roh = true; this.spring(Math.max(0, this.von)); } }
  weg(f) { if (!f) return; if (f.bytes) { if (this.frei.length < 12) this.frei.push(f.bytes); } else f.close(); }
  schluessel(i) { let k = Math.max(0, Math.min(i, this.n - 1)); while (k > 0 && !this.bilder[k].key) k--; return k; }
  spring(i) {
    for (const f of this.da.values()) this.weg(f);
    this.da.clear(); this.lauf++;
    this.next = this.von = this.schluessel(i); this.max = this.next - 1; this.mehr = 0;
    if (!this.dec || this.dec.state !== 'configured') this.anlegen();
  }
  anlegen() {
    const dec = this.dec = new VideoDecoder({
      output: f => {
        const z = Math.round(f.timestamp / 1000), lauf = Math.floor(z / LAUF), k = z % LAUF;
        if (lauf !== this.lauf) { f.close(); return; }
        if (k > this.max) this.max = k;
        if (!this.roh) { this.weg(this.da.get(k)); this.da.set(k, f); return; }
        let b = this.frei.pop(), gr = 0;
        try { gr = f.allocationSize(); } catch (e) { this.roh = false; this.weg(this.da.get(k)); this.da.set(k, f); return; }      // Bild lässt sich nicht auslesen: direkter Weg
        if (!b || b.length < gr) b = new Uint8Array(gr);
        f.copyTo(b).then(lage => {
          f.close();
          if (lauf !== this.lauf) { this.weg({bytes: b}); return; }
          if (!lage[0] || lage[0].offset !== 0 || lage[0].stride !== this.w) { this.roh = false; this.spring(this.von); return; }      // unerwartete Anordnung: zurück zum direkten Weg
          this.weg(this.da.get(k)); this.da.set(k, {bytes: b});
        }, () => { try { f.close(); } catch (e) {} if (lauf === this.lauf) { this.roh = false; this.spring(this.von); } });
      },
      error: e => { if (dec === this.dec) { console.warn('Filmdecoder', e); this.bad = true; } }
    });
    dec.configure({codec: this.codec, codedWidth: this.w, codedHeight: this.h, description: this.avcC, optimizeForLatency: true});
  }
  // Das neueste fertige Bild mit a < Nummer <= b. Hinkt der Decoder hinterher, kommt ein etwas älteres.
  // suche: genau ein Bild ist gefragt (Zeitregler). Dann wird nur so weit vorausgefüttert, bis es herauskommt; jedes Bild mehr
  // hielte den nächsten Sprung auf.
  get(a, b, suche = false) {
    if (this.bad) return null;
    b = Math.max(0, Math.min(b, this.n - 1));
    if (b < this.von || (b > this.next && this.schluessel(b) > this.next + 2)) this.spring(b);      // rückwärts, oder ein späteres Schlüsselbild liegt näher
    // so weit vorausfüttern, wie der Decoder Bilder zurückhält
    if (suche && this.next > b && this.max < b && this.dec.decodeQueueSize === 0) this.mehr++;
    const vor = suche ? Math.min(12, this.mehr) : Math.min(10, Math.max(3, this.next - this.max + 1));
    try {
      while (this.next < this.n && this.next <= b + vor && this.dec.decodeQueueSize < 10) {
        const d = this.bilder[this.next];
        this.dec.decode(new EncodedVideoChunk({type: d.key ? 'key' : 'delta', timestamp: (this.lauf * LAUF + this.next) * 1000, data: new Uint8Array(this.buf, d.o, d.z)}));
        if (++this.next === this.n) this.dec.flush().catch(() => {});
      }
    } catch (e) { console.warn('Filmdecoder', e); this.bad = true; return null; }
    let best = -1;
    for (const k of this.da.keys()) if (k <= b && k > best) best = k;
    for (const [k, f] of this.da) if (k < best) { this.weg(f); this.da.delete(k); }
    if (best > this.von) this.von = best;
    if (best <= a) return null;
    const f = this.da.get(best);
    return f.bytes ? {bytes: f.bytes, idx: best} : {img: f, idx: best};
  }
  wecken() {}
}

// Ersatz: ein Video-Element, das auf das gewünschte Bild gestellt wird
class Videofolge {
  constructor(buf, m) {
    Object.assign(this, m);
    this.n = m.bilder.length; this.ist = -1; this.ziel = -1; this.busy = false; this.bad = false;
    const v = this.v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.width = m.w; v.height = m.h;
    v.addEventListener('seeked', () => { this.ist = this.ziel; this.busy = false; });
    v.addEventListener('error', () => { this.bad = true; });
    v.src = URL.createObjectURL(new Blob([buf], {type: 'video/mp4'}));
  }
  spring() { this.ist = -1; }
  // Im Lauf gilt auch ein etwas späteres Bild. Beim Suchen (Zeitregler) zählt genau das verlangte: sonst sucht Rauch.update dieselbe
  // Stelle endlos, und derselbe Zeitpunkt sähe je nach Weg dorthin verschieden aus.
  get(a, b, suche = false) {
    if (this.bad) return null;
    b = Math.max(0, Math.min(b, this.n - 1));
    if (!this.busy && this.ist > a && this.ist <= b + (suche ? 0 : 2) && this.v.readyState >= 2) return {img: this.v, idx: this.ist};
    if (!this.busy && this.v.readyState >= 1) {
      this.busy = true;
      this.ziel = Math.min(this.n - 1, b + (suche || this.ist < 0 ? 0 : 1));
      this.v.currentTime = (this.ziel + .5) / this.fps;
    }
    return null;
  }
  // Manche Browser liefern erst Bilder, nachdem das Video einmal nach einem Fingertipp gelaufen ist
  wecken() { try { this.v.play().then(() => this.v.pause()).catch(() => {}); } catch (e) {} }
}

export class Film {
  static async oeffnen(buf, nurVideo = false) {
    const m = zerlegen(buf), f = new Film();
    f.buf = buf; f.m = m; f.n = m.bilder.length; f.fps = m.fps;
    let ok = false;
    if (!nurVideo && typeof VideoDecoder !== 'undefined') {
      try { ok = (await VideoDecoder.isConfigSupported({codec: m.codec, codedWidth: m.w, codedHeight: m.h, description: m.avcC})).supported; } catch (e) {}
    }
    f.q = ok ? new Bildfolge(buf, m) : new Videofolge(buf, m);
    f.art = ok ? 'webcodecs' : 'video';
    return f;
  }
  get(a, b, suche) {
    if (this.q.bad && this.art === 'webcodecs') { this.q = new Videofolge(this.buf, this.m); this.art = 'video'; }
    return this.q.get(a, b, suche);
  }
  spring(i) { this.q.spring(i); }
  wecken() { this.q.wecken(); }
  kannRoh(r) { return this.art === 'webcodecs' && !!r && !!r.img && this.q.kannRoh(r.img); }
  rohAn() { if (this.art === 'webcodecs') this.q.rohAn(); }
}
