// Lernseiten ohne Internet. Wird erst angemeldet, wenn jemand auf app.html eine Klasse laedt (nie von allein).
// Mit Internet: immer die neue Seite. Ohne Internet: die geladene Fassung. Nicht Geladenes: ein freundlicher Hinweis.
// Ins Lager schreibt nur app.html, nie dieser Teil: So passen die geladenen Seiten, Skripte und Bilder immer zusammen.
const LAGER = 'lernseiten-offline', GEDULD = 4000;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

const adresse = u => { const a = new URL(u); a.search = ''; a.hash = ''; if (a.pathname.endsWith('/')) a.pathname += 'index.html'; return a.href; };

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  if (new URL(r.url).searchParams.has('frisch')) return;   // app.html laedt gerade: immer aus dem Netz
  e.respondWith(antwort(r));
});

async function antwort(r) {
  const url = adresse(r.url), da = await caches.match(url, { cacheName: LAGER }), seite = r.mode === 'navigate';
  if (!da) {
    if (!seite) return fetch(r);
    try { return await fetch(r); } catch { return hinweis(); }
  }
  // Ton, Bild, Film: aus dem Lager, das spart Daten. Neue Fassungen holt app.html.
  if (!/\.(html|json|webmanifest|m?js|css)$/.test(url)) return stueck(r, da);
  if (!navigator.onLine) return da;
  // Die Geduld gilt fuer die ganze Datei, nicht nur fuer den Anfang. Bei gutem Netz merkt man davon nichts.
  // Eine Umleitung (die Lernseiten ziehen um) reicht er durch, sonst bliebe dieses Geraet fuer immer auf der alten Fassung.
  const netz = fetch(r).then(async a => a.type === 'opaqueredirect' ? a : a.ok ? new Response(await a.blob(), { headers: { 'Content-Type': a.headers.get('Content-Type') || da.headers.get('Content-Type') || 'text/html; charset=utf-8' } }) : null);
  const warten = new Promise(ok => setTimeout(ok, GEDULD, null));
  try { return await Promise.race([netz, warten]) || da; } catch { return da; }
}

// Safari fragt Ton und Film in Stuecken ab (Range) und spielt sonst nichts
async function stueck(r, da) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(r.headers.get('range') || '');
  if (!m || (!m[1] && !m[2])) return da;
  const b = await da.blob(), n = b.size;
  let von = m[1] ? +m[1] : Math.max(0, n - +m[2]), bis = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (von >= n || von > bis) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  return new Response(b.slice(von, bis + 1), { status: 206, headers: { 'Content-Range': `bytes ${von}-${bis}/${n}`, 'Content-Length': String(bis - von + 1), 'Accept-Ranges': 'bytes', 'Content-Type': da.headers.get('Content-Type') || 'application/octet-stream' } });
}

function hinweis() {
  return new Response(`<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ohne Internet</title><style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;min-height:100svh;display:grid;place-items:center;padding:28px;color:#f5f7ff;font:400 18px/1.5 system-ui,sans-serif;background:radial-gradient(900px 600px at 20% -10%,#2c1aa8,transparent 60%),#170b6b;text-align:center}
body::after{content:"";position:fixed;inset:8px;border:1.5px solid #f5d27aa6;border-radius:20px;pointer-events:none}main{max-width:26rem}svg{width:120px;height:120px}h1{font-size:1.6rem;line-height:1.2;margin:.6rem 0}p{margin:0 0 1.4rem;color:#c8d0f0}
a{display:block;margin:.7rem 0;padding:.9rem 1rem;border-radius:12px;border:1.5px solid #f5d27a;color:#f5d27a;font-weight:700;text-decoration:none}a.v{background:#f5d27a;color:#170b6b}</style></head><body><main>
<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="#f5d27a" stroke-width="5" stroke-linecap="round"><path d="M22 50a54 54 0 0 1 76 0M36 65a34 34 0 0 1 48 0" opacity=".45"/><circle cx="60" cy="86" r="4" fill="#f5d27a"/><path d="M26 98 94 26" stroke="#e8323f"/></svg>
<h1>Diese Seite braucht Internet</h1><p>Du bist gerade ohne Netz, und diese Seite ist nicht geladen.</p><a class="v" href="app.html#offline">Was habe ich dabei?</a><a href="javascript:history.back()">Zurück</a></main></body></html>`,
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
