#!/usr/bin/env python3
"""Mathe-Lernpfade nach dem Bau: Klassenseite nach claude/klassenseite-vorlage.html und Knopf „Überspringen“.
Aufruf: python3 klassenseite2_mathe.py <Ordner mit frisch gebauten mathe-*.html> [mathe-8 …]
Arbeitet nur auf frisch gebauten Seiten (alte Startansicht mit Kacheln); bereits umgestellte bleiben unverändert.
Bricht mit assert ab, wenn eine erwartete Stelle im Gerüst fehlt."""
import json, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from klassenseite2_daten import DATEN, KOMPASS  # je Klasse: Kopf, Kapitel (Bild, Frage, Stichworte, Experimente), Zusätze

FARBEN_ALT = '--bg:#080d1a; --grid:#0f1629; --paper:#131b30; --ink:#e7ecf8; --ink2:#9aa6c4; --line:#293455;'
FARBEN_NEU = '--bg:#0a1126; --grid:#131c3a; --paper:#121a36; --ink:#eef2fb; --ink2:#9aa7c7; --line:#27335a;'

CSS = """
/* Klassenseite nach claude/klassenseite-vorlage.html. Alle Klassen tragen „ks-“, weil diese Seite zugleich der Lernpfad ist. */
body.at-start .top{display:none}
.ks{--ex:#3cc8d8;--wg:#ffc52e;--ksb:#0d1630;max-width:72rem;margin:0 auto;display:grid;gap:1.1rem;grid-template-columns:minmax(0,1fr);font:400 1.0625rem/1.45 var(--f-body);color:var(--ink)}
.ks a{color:inherit}
.ks-kopf{display:grid;gap:1rem;grid-template-columns:minmax(0,1fr)}
.ks-up{display:inline-block;margin-bottom:.55rem;font:600 .9rem/1.2 var(--f-display);letter-spacing:.12em;text-transform:uppercase;color:var(--el) !important;text-decoration:none}
.ks-eye{font:600 .9rem/1.2 var(--f-display);letter-spacing:.12em;text-transform:uppercase;color:var(--ink2)}
.ks-h1{margin:.2rem 0 .55rem;font:700 clamp(2.6rem,6vw,4.6rem)/.88 var(--f-display);letter-spacing:0;text-transform:uppercase}
.ks-h1 span{color:var(--el)}
.ks-lead{margin:0;max-width:32em}
.ks-kl{font-style:normal;text-transform:none}
.ks-los{display:flex;align-items:center;justify-content:center;min-height:3.1rem;margin-top:.9rem;padding:.4rem 1.2rem;border-radius:.8rem;background:var(--el);color:#0a1126 !important;text-decoration:none;font:700 1.25rem/1 var(--f-display);letter-spacing:.06em;text-transform:uppercase}
.ks-h2{margin:.35rem 0 -.35rem;display:flex;flex-wrap:wrap;align-items:baseline;gap:.2rem .7rem}
.ks-h2 b{font:700 1.45rem/1.05 var(--f-display);letter-spacing:.04em;text-transform:uppercase}
.ks-h2 span{color:var(--ink2);font-size:.9rem}
.ks-h2.ks-klein b{font-size:1.05rem;letter-spacing:.1em;color:var(--ink2)}
.ks-list{display:grid;gap:.75rem;grid-template-columns:minmax(0,1fr)}
.ks-kap{display:flex;flex-direction:column;background:linear-gradient(120deg,rgba(255,197,46,.22),rgba(255,197,46,.05) 62%),#162147;border:2px solid rgba(255,197,46,.55);border-left:.6rem solid var(--acc);border-radius:.8rem;box-shadow:0 4px 14px rgba(0,0,0,.35);overflow:hidden;transition:transform .15s,box-shadow .15s}
.ks-kap:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,.45)}
.ks-ch{flex:1;display:grid;grid-template-columns:auto minmax(0,1fr);gap:.25rem .85rem;align-items:center;align-content:start;padding:.75rem .9rem .7rem;text-decoration:none}
.ks-pic{grid-row:1;align-self:start;position:relative;width:5.8rem;height:5.8rem;margin:.3rem 0 0 .25rem;border-radius:.7rem;background:var(--ksb);border:1.5px solid var(--line);color:var(--ink)}
.ks-pic svg{display:block;width:100%;height:100%;padding:.3rem}
.ks-n{position:absolute;left:-.55rem;top:-.55rem;width:1.9rem;height:1.9rem;border-radius:50%;display:grid;place-items:center;background:var(--acc);color:#0a1126;font:700 1.2rem/1 var(--f-display);box-shadow:0 0 0 3px var(--paper)}
.ks-tx{display:flex;flex-direction:column;line-height:1.25;min-width:0}
.ks-tx b{font:700 1.8rem/1.02 var(--f-display);text-transform:uppercase;letter-spacing:.02em;margin-bottom:.1rem;overflow-wrap:break-word;-webkit-hyphens:manual;hyphens:manual}
.ks-fr{font:600 1.04rem/1.28 var(--f-body)}
.ks-tx small{color:var(--ink2);font-size:.8rem;margin-top:.15rem}
.ks-go{grid-column:1 / -1;display:flex;align-items:center;justify-content:center;min-height:2.8rem;margin-top:.45rem;padding:.3rem 1rem;border-radius:.65rem;background:var(--acc);color:#0a1126;font:700 1.12rem/1 var(--f-display);letter-spacing:.07em;text-transform:uppercase}
.ks-st{margin:-.15rem .7rem .6rem}
.ks-st summary{display:flex;align-items:center;gap:.4rem;min-height:2.2rem;cursor:pointer;list-style:none;font:600 .92rem/1.2 var(--f-body)}
.ks-st summary::-webkit-details-marker{display:none}
.ks-st summary::before{content:"";width:.5rem;height:.5rem;margin:0 .2rem 0 .15rem;border-right:2px solid var(--acc);border-bottom:2px solid var(--acc);transform:rotate(-45deg);transition:transform .15s}
.ks-st[open] summary::before{transform:rotate(45deg)}
.ks-st ol{list-style:none;margin:.15rem 0 0;padding:0;border-top:1px solid var(--line)}
.ks-st li{border-bottom:1px solid var(--line)}
.ks-st a{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:.6rem;align-items:center;min-height:2.6rem;padding:.3rem .2rem;text-decoration:none;font-size:.95rem;line-height:1.2}
.ks-st a b{width:1.6rem;height:1.6rem;border-radius:50%;display:grid;place-items:center;border:1.5px solid var(--acc);color:var(--acc);font:700 .95rem/1 var(--f-display)}
.ks-st a.ks-done b{background:var(--acc);color:#0a1126}
.ks-st a small{color:var(--ink2);font-size:.8rem;white-space:nowrap}
.ks-st a::after{content:"→";color:var(--acc);font-weight:700}
.ks-exl{display:flex;flex-wrap:wrap;gap:.4rem .45rem;align-items:center;margin:0 .7rem .7rem;padding:.5rem .7rem .55rem;border:2px dashed rgba(60,200,216,.6);border-radius:.75rem;background:var(--paper)}
.ks-el{flex:0 0 auto;display:flex;align-items:center;gap:.3rem;margin-right:.15rem;font:700 .82rem/1 var(--f-display);letter-spacing:.12em;text-transform:uppercase;color:var(--ex)}
.ks-kb{width:1rem;height:1rem;flex:none}
.ks-exl a{display:inline-flex;align-items:center;gap:.45rem;min-height:2.15rem;padding:.25rem .8rem;border:1.5px solid var(--ex);border-radius:1.3rem;text-decoration:none;font:600 .9rem/1.2 var(--f-body)}
.ks-exl a::after{content:"→";color:var(--ex);font-weight:700}
.ks-exl a:hover{background:rgba(60,200,216,.12)}
.ks-plus{display:grid;gap:.6rem;grid-template-columns:minmax(0,1fr)}
.ks-mini{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.2rem .8rem;align-items:center;padding:.6rem .9rem .65rem;border-radius:.75rem;background:var(--paper);text-decoration:none}
.ks-mini.ks-ex{--acc:var(--ex);border:2px dashed rgba(60,200,216,.6)}
.ks-mini.ks-wg{--acc:var(--wg);border:2px solid var(--line)}
.ks-mini b{display:flex;align-items:center;gap:.35rem;font:700 1rem/1.05 var(--f-display);letter-spacing:.08em;text-transform:uppercase;color:var(--acc)}
.ks-mini .ks-kb{width:1.05rem;height:1.05rem}
.ks-gipfel{flex:none;width:1.35rem;color:var(--acc)}
.ks-gipfel svg{display:block;width:100%;height:auto}
.ks-mini small{grid-column:1;color:var(--ink2);font-size:.8rem;line-height:1.25}
.ks-pille{grid-column:2;grid-row:1 / 3;align-self:center;display:inline-flex;align-items:center;gap:.5rem;min-height:2.1rem;padding:.2rem .8rem;border:1.5px solid var(--acc);border-radius:1.3rem;font:600 .88rem/1.25 var(--f-body)}
.ks-pille::after{content:"→";color:var(--acc);font-weight:700}
.ks-mini.ks-gs{--acc:var(--el);border:2px solid var(--line)}
.ks-gsl{grid-column:1 / -1;display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.25rem}
.ks-gsl .ks-pille{grid-column:auto;grid-row:auto;text-decoration:none}
.ks-wie{border:1px solid var(--line);border-radius:.8rem;background:var(--ksb);padding:.15rem .9rem}
.ks-wie summary{cursor:pointer;padding:.55rem 0;font:700 1rem/1.1 var(--f-display);letter-spacing:.08em;text-transform:uppercase;color:var(--ink2)}
.ks-wie p{margin:.1rem 0 .7rem;font-size:.95rem}
.ks-names{display:flex;gap:.5rem;margin-bottom:.8rem}
.ks-names input{flex:1 1 9rem;min-width:0;max-width:22rem;min-height:2.6rem;padding:.3rem .8rem;border:2px solid var(--line);border-radius:.6rem;background:var(--paper);color:var(--ink);font:400 1rem var(--f-body)}
@media (min-width:900px){
  .ks-kopf{grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:2rem}
  .ks-los{display:inline-flex;margin:0}
  .ks-list{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ks-plus{grid-template-columns:repeat(2,minmax(0,1fr));gap:.75rem}
  .ks-pic{width:6rem;height:6rem}
  .ks-go{grid-column:2;justify-self:start}
}
@media (prefers-reduced-motion:reduce){.ks-kap,.ks-st summary::before{transition:none}}
/* Mathe-Kompass: Fundament unter dem Kopf, Kompass je Kapitel, Hinweis am Kapitelende. Blau, durchgezogene Linie. */
.ks-ko{width:1.45rem;height:1.45rem;flex:none}
.ks-fu{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:.2rem .7rem;align-items:center;padding:.6rem .9rem .65rem;border:2px solid var(--el);border-radius:.75rem;background:var(--paper);text-decoration:none}
.ks-fu .ks-ko{width:2.9rem;height:2.9rem}
.ks-fu b{display:block;font:700 1.05rem/1.05 var(--f-display);letter-spacing:.08em;text-transform:uppercase;color:var(--el)}
.ks-fu small{display:block;margin-top:.15rem;color:var(--ink2);font-size:.8rem;line-height:1.25}
.ks-fu .ks-pille{--acc:var(--el);grid-column:3;grid-row:1}
.ks-kom{display:flex;flex-wrap:wrap;gap:.4rem .45rem;align-items:center;margin:0 .7rem .55rem;padding:.5rem .7rem .55rem;border:1.5px solid rgba(110,160,255,.75);border-radius:.75rem;background:var(--paper)}
.ks-kol{flex:0 0 auto;display:flex;align-items:center;gap:.3rem;margin-right:.15rem;font:700 .82rem/1 var(--f-display);letter-spacing:.12em;text-transform:uppercase;color:var(--el)}
.ks-kol i{margin-left:.35rem;font:400 .8rem/1 var(--f-body);letter-spacing:0;text-transform:none;color:var(--ink2)}
.ks-kom a{display:inline-flex;align-items:center;gap:.45rem;min-height:2.15rem;padding:.25rem .8rem;border:1.5px solid var(--el);border-radius:1.3rem;text-decoration:none;font:600 .9rem/1.2 var(--f-body)}
.ks-kom a::after{content:"→";color:var(--el);font-weight:700}
.ks-kom a:hover{background:rgba(110,160,255,.12)}
.ks-ende{display:grid;gap:.35rem;padding:.8rem .9rem .85rem;border:2px solid var(--el);border-left:.6rem solid var(--acc);border-radius:.8rem;background:var(--paper)}
.ks-ende b{font:700 1.3rem/1.08 var(--f-display);letter-spacing:.03em;text-transform:uppercase}
.ks-ende div{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.3rem}
.ks-ende a{display:inline-flex;align-items:center;gap:.4rem;min-height:2.7rem;padding:.3rem 1rem;border-radius:.65rem;border:2px solid var(--el);text-decoration:none;font:700 1rem/1 var(--f-display);letter-spacing:.07em;text-transform:uppercase}
.ks-ende a.ks-eb{background:var(--el);color:#0a1126 !important}
.ks-stand{display:flex;flex-wrap:wrap;align-items:center;gap:.1rem 1.1rem;margin:-.35rem 0 -.25rem;font-size:.95rem;color:var(--ink2)}
.ks-stand a{display:inline-flex;align-items:center;min-height:2.4rem;color:var(--el) !important;font-weight:600;text-decoration:none}
/* Kopf der Aufgabe: Klasse und offene Aufgaben; Pausenseite nach jeder Station */
.st-kl{color:var(--ink);font-weight:700}
/* Einheit hinter dem Eingabefeld: erst die Zahl, dann die Einheit, in derselben Schrift wie die Beschriftung */
.numrow > .mx{font:700 1.5rem var(--f-display);font-style:normal}
.st-rest{margin-top:.4rem;font:600 .9rem/1.2 var(--f-display);letter-spacing:.08em;text-transform:uppercase;color:var(--lamp)}
.st-rest:empty{display:none}
.ks-pause{margin:1.2rem auto 0;width:min(36rem,100%);border:2px solid var(--el);gap:.7rem}
.ks-pause h1{font:700 1.9rem/1.05 var(--f-display);letter-spacing:.01em;text-transform:uppercase;text-wrap:balance}
.ks-pause .ks-pp{font-size:1.1rem;line-height:1.35}
.ks-pause .nav{margin-top:.4rem}
.ks-pause .btn.plain{border:2px solid var(--line);color:var(--ink);padding-left:.9rem;padding-right:.9rem}
/* Folie überspringen */
.nav .skip{color:var(--ink2);font-size:.85rem;letter-spacing:.01em;padding-left:.1rem;padding-right:.1rem;text-decoration:underline;text-underline-offset:.2em}
@media (max-width:400px){.nav{gap:.4rem}}
"""

START = r"""function showStart() {
  teardown(); S.view = 'start'; renderTop();
  const main = $('#main'); main.innerHTML = ''; window.scrollTo(0, 0);
  cur = { timers: [], objs: [] };
  const D = /*KS-DATEN*/;
  const ACC = ['#ff8a4c', '#5aa2ff', '#a58bff', '#ff6f9f', '#5fd17a'];
  const KOLBEN = '<svg class="ks-kb" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6.2L4.6 18.6A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.4-2.4L14 9.2V3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.6 15.5h8.8l2 3.6a.6.6 0 0 1-.5.9H6.1a.6.6 0 0 1-.5-.9z" fill="currentColor"/></svg>';
  const GIPFEL = '<svg viewBox="0 0 56 48" aria-hidden="true"><path d="M3 44L22 14L31 27L37 19L53 44Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M22 14V3" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M22 3L33 6.5L22 10Z" fill="currentColor"/></svg>';
  /* Zeichen des Mathe-Kompasses (goldener Ring, gelb-silberne Nadel), vereinfacht für kleine Größen */
  const KOMP = '<svg class="ks-ko" viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="112" fill="#0b1022" stroke="#ffc52e" stroke-width="10"/><circle cx="120" cy="120" r="103" fill="#141d3d"/><line x1="120.0" y1="20.0" x2="120.0" y2="38.0" stroke="#ffc52e" stroke-width="7" stroke-linecap="round"/><line x1="170.0" y1="33.4" x2="165.0" y2="42.1" stroke="#7f8db8" stroke-width="4" stroke-linecap="round"/><line x1="206.6" y1="70.0" x2="197.9" y2="75.0" stroke="#7f8db8" stroke-width="4" stroke-linecap="round"/><line x1="220.0" y1="120.0" x2="202.0" y2="120.0" stroke="#ffc52e" stroke-width="7" stroke-linecap="round"/><line x1="206.6" y1="170.0" x2="197.9" y2="165.0" stroke="#7f8db8" stroke-width="4" stroke-linecap="round"/><line x1="170.0" y1="206.6" x2="165.0" y2="197.9" stroke="#7f8db8" stroke-width="4" stroke-linecap="round"/><line x1="120.0" y1="220.0" x2="120.0" y2="202.0" stroke="#ffc52e" stroke-width="7" stroke-linecap="round"/><line x1="70.0" y1="206.6" x2="75.0" y2="197.9" stroke="#7f8db8" stroke-width="4" stroke-linecap="round"/><line x1="33.4" y1="170.0" x2="42.1" y2="165.0" stroke="#7f8db8" stroke-width="4" stroke-linecap="round"/><line x1="20.0" y1="120.0" x2="38.0" y2="120.0" stroke="#ffc52e" stroke-width="7" stroke-linecap="round"/><line x1="33.4" y1="70.0" x2="42.1" y2="75.0" stroke="#7f8db8" stroke-width="4" stroke-linecap="round"/><line x1="70.0" y1="33.4" x2="75.0" y2="42.1" stroke="#7f8db8" stroke-width="4" stroke-linecap="round"/><path d="M120 44L136 120L120 130L104 120Z" fill="#ffc52e"/><path d="M120 44L120 130L104 120Z" fill="#e0a800"/><path d="M120 196L136 120L120 110L104 120Z" fill="#c9d3f2"/><path d="M120 196L120 110L104 120Z" fill="#8f9cc0"/><circle cx="120" cy="120" r="11" fill="#0b1022" stroke="#ffc52e" stroke-width="5"/></svg>';
  const KOMD = /*KS-KOM*/;   /* { k: Klasse in der Adresse des Mathe-Kompasses, kap: Kapitel, die der Kompass kennt } oder 0 */
  const KOM = KOMD ? KOMD.k : 0, komK = b => !!KOMD && KOMD.kap.includes(b + 1);
  let KST = {}; try { KST = JSON.parse(sessionStorage.getItem('kompass-kap')) || {}; } catch (e) {}
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const going = started() && S.viewWas !== 'sum';
  const folien = COURSE.reduce((a, c) => a + c.steps.length, 0);
  const blk = bi => { const idx = []; COURSE.forEach((c, i) => { if (c.block === bi) idx.push(i); }); return idx; };
  let h = '';
  if (KOM && S.kapEnde != null && D.kap[S.kapEnde]) {
    const b = S.kapEnde, nx = COURSE.findIndex(c => c.block === b + 1), nn = nochListe(b).length;
    h += `<div class="ks-ende" style="--acc:${ACC[b % ACC.length]}"><b>Kapitel ${b + 1} ist geschafft: ${D.kap[b].name}</b>${nn ? `<span>Bei ${nn === 1 ? 'einer Aufgabe' : nn + ' Aufgaben'} fehlen noch Punkte. Beim zweiten Anlauf zählt die volle Punktzahl.</span>` : ''}${komK(b) ? '<span>Sitzt es jetzt? Der Mathe-Kompass stellt zu jeder Fertigkeit des Kapitels zwei frische Aufgaben.</span>' : ''}<div>${nn ? `<a href="#" data-ks="noch" data-b="${b}">Noch einmal: ${nn} Aufgabe${nn > 1 ? 'n' : ''}</a>` : ''}${komK(b) ? `<a class="ks-eb" href="grundwissen-mathe.html#kap=${KOM}-${b + 1}-n">${KOMP}Sitzt es jetzt?</a>` : ''}<a href="#" data-ks="${nx < 0 ? 'sum' : 'st'}" data-i="${nx}">${nx < 0 ? 'Auswertung ansehen' : 'Weiter mit Kapitel ' + (b + 2)}&nbsp;→</a></div></div>`;
    S.kapEnde = null; save();
  }
  h += `<section class="ks-kopf"><div><a class="ks-up" href="index.html">← Alle Lernseiten</a><div class="ks-eye">${D.eye}</div><h1 class="ks-h1">Mathematik <span>${D.zahl}</span></h1><p class="ks-lead">${D.lead}</p></div><a class="ks-los" href="#" data-ks="los">${going ? 'Weiter bei Station ' + (S.st + 1) : 'Loslegen'}&nbsp;→</a></section>`;
  if (Object.keys(S.res).length) { const t = total(), nn = nochListe(null).length; h += `<p class="ks-stand"><span>Bisher ${t.p} Punkt${t.p === 1 ? '' : 'e'}</span><a href="#" data-ks="sum">Auswertung&nbsp;→</a>${nn ? `<a href="#" data-ks="noch">Noch einmal: ${nn} Aufgabe${nn > 1 ? 'n' : ''}&nbsp;→</a>` : ''}</p>`; }
  if (KOM) h += `<a class="ks-fu" href="grundwissen-mathe.html#fund=${KOM}">${KOMP}<span><b>Zuerst das Fundament</b><small>Sitzt, worauf alles aufbaut?</small></span><span class="ks-pille">Mathe-Kompass</span></a>`;
  if (OPEN) h += '<div class="fb warn"><span class="fb-i">!</span><div><span class="fb-p">Prüfansicht</span>Alle Stationen und Folien sind frei. „Weiter“ geht auch ohne Lösen, am Rechner blättern die Pfeiltasten ← und →. Oben in der Leiste lässt sich jede Station direkt anspringen.</div></div>';
  h += `<div class="ks-h2"><b>Die ${D.kap.length} Lernbereiche</b><span>Der Stoff des Lehrplans · ${COURSE.length} Stationen · ${folien} Aufgaben</span></div><section class="ks-list" aria-label="Die Lernbereiche">`;
  D.kap.forEach((k, bi) => {
    const idx = blk(bi), f = idx.reduce((s, i) => s + COURSE[i].steps.length, 0), hier = going && idx.includes(S.st);
    h += `<div class="ks-kap" style="--acc:${ACC[bi % ACC.length]}"><a class="ks-ch" href="#" data-ks="kap" data-b="${bi}"><span class="ks-pic"><svg viewBox="0 0 96 96" role="img" aria-label="${k.alt}">${k.pic}</svg><span class="ks-n">${bi + 1}</span></span><span class="ks-tx"><b>${k.name}</b><span class="ks-fr">${k.frage}</span><small>${k.klein} · ${idx.length}&nbsp;Station${idx.length > 1 ? 'en' : ''} · ${f}&nbsp;Aufgaben</small></span><span class="ks-go">Kapitel öffnen&nbsp;→</span></a>`;
    if (komK(bi)) { const z = KST[KOM + '-' + (bi + 1)]; h += `<div class="ks-kom"><span class="ks-kol">${KOMP}Kompass${z && (z[0] || z[2]) ? `<i>${z[0]} von ${z[1]} sicher</i>` : ''}</span><a href="grundwissen-mathe.html#kap=${KOM}-${bi + 1}"><span>Vorher: Was brauche ich?</span></a><a href="grundwissen-mathe.html#kap=${KOM}-${bi + 1}-n"><span>Nachher: Sitzt es jetzt?</span></a><a href="grundwissen-mathe.html#tr=${KOM}-${bi + 1}"><span>Trainieren</span></a><a href="grundwissen-mathe.html#sa=${KOM}-${bi + 1}"><span>Schulaufgabe vorbereiten</span></a></div>`; }
    h += `<details class="ks-st"${hier ? ' open' : ''}><summary>Einzelne Station wählen (${idx.length})</summary><ol>` + idx.map(i => { const sc = stScore(i); return `<li><a href="#" data-ks="st" data-i="${i}"${sc.all ? ' class="ks-done"' : ''}><b>${i + 1}</b><span>${esc(COURSE[i].title)}</span><small>${sc.all ? 'geschafft' : COURSE[i].steps.length + '&nbsp;Aufgaben'}</small></a></li>`; }).join('') + '</ol></details>';
    if (D.exp && k.ex.length) h += `<div class="ks-exl"><span class="ks-el">${KOLBEN}${k.ex.length === 1 ? 'Experiment' : 'Experimente'}</span>` + k.ex.map(e => `<a href="${D.exp.href}#${e[0]}"><span>${e[1]}</span></a>`).join('') + '</div>';
    h += '</div>';
  });
  h += '</section>';
  if (D.exp || D.wg || D.gs) {
    h += '<div class="ks-h2 ks-klein"><b>Außerdem</b></div><section class="ks-plus" aria-label="Zusätze">';
    if (D.exp) h += `<a class="ks-mini ks-ex" href="${D.exp.href}"><b>${KOLBEN}Experimente</b><small>alle ${D.exp.n} auf einen Blick</small><span class="ks-pille">Ansehen</span></a>`;
    if (D.wg) h += `<a class="ks-mini ks-wg" href="${D.wg.href}"><b><span class="ks-gipfel">${GIPFEL}</span>Weiter gedacht</b><small>über das Grundwissen hinaus · ${D.wg.n}&nbsp;Aufgabenarten</small><span class="ks-pille">Ansehen</span></a>`;
    if (D.gs) h += '<div class="ks-mini ks-gs"><b>Aus der Grundschule</b><small>Jahrgangsstufe 1 bis 4</small><span class="ks-gsl">' + D.gs.map(g => `<a class="ks-pille" href="${g[0]}">${g[1]}</a>`).join('') + '</span></div>';
    h += '</section>';
  }
  h += '<details class="ks-wie"><summary>So funktioniert es</summary><p>Jede Folie stellt eine Aufgabe. Nach jeder Station folgt eine Pausenseite. Jedes Kapitel und jede Station kann für sich begonnen werden. Nach einem eigenen Versuch lässt sich die Lösung einblenden; eine Folie lässt sich auch überspringen, sie bringt dann keine Punkte. Wertung: volle Punktzahl beim ersten Versuch, die halbe beim zweiten. Aufgaben, bei denen Punkte fehlen, lassen sich in der Auswertung noch einmal aufrufen; dann zählt wieder die volle Punktzahl.' + (COURSE.some(c => c.steps.some(x => x.ein)) ? ' Folien mit dem Vermerk „Einstieg“ führen ins Thema und zählen 1 Punkt. Mit „Kann ich schon“ lassen sie sich auslassen, dann zählen sie nicht mit.' : '') + (KOM ? ' Vor und nach jedem Kapitel zeigt der Mathe-Kompass, was schon sitzt und welche Station sich lohnt. Unter „Trainieren“ gibt es zu jedem Kapitel Serien von zehn Aufgaben mit neuen Zahlen, so oft man will. „Schulaufgabe vorbereiten“ stellt zwölf Aufgaben aus dem Kapitel und seinem Fundament; wer alle zwölf im ersten Versuch richtig hat, erhält eine Urkunde.' : '') + ' Gespeichert wird nichts: Der Stand gilt, solange diese Seite offen ist.</p><div class="ks-names"></div></details>';
  const root = el('div', { class: 'ks' }); root.innerHTML = h;
  const name = el('input', { type: 'text', id: 'name-0', maxlength: 30, placeholder: 'Dein Name', 'aria-label': 'Dein Name für die Auswertung', autocomplete: 'off', value: S.names[0] || '' });
  name.addEventListener('input', () => { S.names = name.value.trim() ? [name.value.trim()] : []; save(); });
  root.querySelector('.ks-names').append(name);
  root.addEventListener('click', e => {
    const a = e.target.closest('[data-ks]'); if (!a) return; e.preventDefault();
    const t = a.dataset.ks;
    if (t === 'los') { if (going) showStep(S.st, S.sp); else { const i = COURSE.findIndex((c, j) => !stScore(j).all); gotoStation(i < 0 ? 0 : i); } }
    else if (t === 'kap') { const idx = blk(+a.dataset.b); if (going && idx.includes(S.st)) showStep(S.st, S.sp); else { const n = idx.find(i => !stScore(i).all); gotoStation(n === undefined ? idx[0] : n); } }
    else if (t === 'st') gotoStation(+a.dataset.i);
    else if (t === 'sum') showSum();
    else if (t === 'noch') nochStart(a.dataset.b === undefined ? null : +a.dataset.b, 'start');
  });
  main.append(root);
  fit();
}
"""

def ersetze(s, alt, neu, stem, n=1):
    assert s.count(alt) == n, (stem, alt[:70], s.count(alt))
    return s.replace(alt, neu)

def klassenseite(s, stem):
    d = DATEN[stem]
    # Stil
    i = s.index('</style>'); s = s[:i] + CSS + s[i:]
    # Startansicht: showStart und roadmap ersetzen
    a = s.index('function showStart() {'); b = s.index('function clockFace0', a)
    assert 'function roadmap() {' in s[a:b] and 'startbtns' in s[a:b], stem
    assert s.count('roadmap(') == 2, (stem, s.count('roadmap('))
    s = s[:a] + START.replace('/*KS-DATEN*/', json.dumps(d, ensure_ascii=False)).replace('/*KS-KOM*/', json.dumps({'k': KOMPASS[stem][0], 'kap': KOMPASS[stem][1]}) if stem in KOMPASS else '0') + s[b:]
    # Leiste nur im Lernpfad; Startansicht darf am Rechner länger sein als das Fenster
    s = ersetze(s, "function renderTop() {\n", "function renderTop() {\n  document.body.classList.toggle('at-start', S.view === 'start');\n", stem)
    s = ersetze(s, "  if (innerWidth < 700 || innerHeight < 420) { root.classList.remove('fit');", "  if (S.view === 'start' || innerWidth < 700 || innerHeight < 420) { root.classList.remove('fit');", stem)
    # Farben der Leitlinien
    s = ersetze(s, FARBEN_ALT, FARBEN_NEU, stem, 2)
    s = ersetze(s, '--el:#7fb0ff; --el-soft:#1a2749;', '--el:#6ea0ff; --el-soft:#1a2749;', stem, 2)
    return s

def kompass(s, stem):
    """Mathe-Kompass: Sprung von dort zu einer Station (#st=N), Hinweis am Ende eines Kapitels."""
    s = ersetze(s, "  showStart();\n}\nstart();",
                "  showStart();\n"
                "  const hs = /^#st=(\\d+)$/.exec(location.hash);\n"
                "  if (hs && COURSE[hs[1] - 1]) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} gotoStation(hs[1] - 1); }\n"
                "  addEventListener('pageshow', e => { if (e.persisted && S.view === 'start') showStart(); });\n"
                "}\nstart();", stem)
    if KOMPASS.get(stem):
        s = ersetze(s, "    if (si + 1 < COURSE.length) showStep(si + 1, 0); else showSum();",
                    "    if (!S.free && (si + 1 === COURSE.length || COURSE[si + 1].block !== st.block)) { S.kapEnde = st.block; if (si + 1 < COURSE.length) { S.st = si + 1; S.sp = 0; } save(); return showStart(); }\n"
                    "    if (si + 1 < COURSE.length) showStep(si + 1, 0); else showSum();", stem)
    return s

def ueberspringen(s, stem):
    """Knopf „Überspringen“: Die Folie zählt mit 0 Punkten als übersprungen, es geht sofort weiter."""
    s = ersetze(s, "text: 'Lösung zeigen' }); solveBtn.hidden = true;\n",
                "text: 'Lösung zeigen' }); solveBtn.hidden = true;\n  const skipBtn = el('button', { class: 'btn plain small skip', type: 'button', text: step.ein ? 'Kann ich schon' : 'Überspringen' });\n", stem)
    s = ersetze(s, "  next.disabled = !(locked || S.free);\n", "  next.disabled = !(locked || S.free);\n  skipBtn.hidden = locked || !!S.free;\n", stem)
    s = ersetze(s, "solveBtn.hidden = false; refit(); },", "solveBtn.hidden = false; skipBtn.hidden = true; refit(); },", stem)
    s = ersetze(s, "if (hintBtn) hintBtn.remove(); solveBtn.hidden = true;", "if (hintBtn) hintBtn.remove(); solveBtn.hidden = true; skipBtn.hidden = true;", stem)
    s = ersetze(s, "el('div', { class: 'nav' }, back, solveBtn, next));", "el('div', { class: 'nav' }, back, solveBtn, skipBtn, next));", stem)
    s = ersetze(s, "el('span', { text: !step.pts ? 'ohne Wertung' : locked ?", "el('span', { text: step.ein && locked && S.res[step.id].skip ? 'Einstieg · ausgelassen' : (step.ein ? 'Einstieg · ' : '') + (!step.pts ? 'ohne Wertung' : locked ?", stem)
    s = ersetze(s, "`${step.pts} Punkt${step.pts > 1 ? 'e' : ''}` })),\n    step.info", "`${step.pts} Punkt${step.pts > 1 ? 'e' : ''}`) })),\n    step.info", stem)
    s = ersetze(s, "locked ? `gewertet: ${S.res[step.id].p} von ${step.pts}`", "locked ? (S.res[step.id].skip ? 'übersprungen · 0 Punkte' : `gewertet: ${S.res[step.id].p} von ${step.pts}`)", stem)
    s = ersetze(s, "locked ? `Bereits gewertet: ${rec.p} von ${rec.m} Punkten`", "locked ? (rec.skip ? (step.ein ? 'Einstieg ausgelassen' : 'Übersprungen: 0 Punkte') : `Bereits gewertet: ${rec.p} von ${rec.m} Punkten`)", stem)
    s = ersetze(s, "  solveBtn.addEventListener('click', () => { if (!ctx.over && ctx.solveFn) ctx.solveFn(); });\n",
                "  solveBtn.addEventListener('click', () => { if (!ctx.over && ctx.solveFn) ctx.solveFn(); });\n"
                "  let skipArmed = false;\n"
                "  skipBtn.addEventListener('click', () => {\n"
                "    if (ctx.over || S.res[step.id]) return;\n"
                "    if (step.pts && !step.ein && !skipArmed) { skipArmed = true; skipBtn.textContent = 'Sicher? 0 Punkte'; refit(); return; }\n"
                "    /* Einstiegsfolien (ein: 1, je 1 Punkt) sind freiwillig: Ausgelassene zählen nicht mit, weiter zur nächsten Kapitelaufgabe */\n"
                "    if (step.ein) { let k = pi; while (k < st.steps.length && st.steps[k].ein) { const id = st.steps[k].id; if (!S.res[id]) S.res[id] = { p: 0, m: 0, skip: true }; k++; } save(); renderTop(); if (k < st.steps.length) return showStep(si, k); }\n"
                "    else { S.res[step.id] = { p: 0, m: step.pts, skip: true }; save(); renderTop(); }\n"
                "    next.disabled = false; next.click();\n"
                "  });\n", stem)
    # Auswertung: übersprungene Folien je Station nennen
    s = ersetze(s, "function stScore(si) { let p = 0, m = 0, n = 0; for (const s of COURSE[si].steps) { m += s.pts; const r = S.res[s.id]; if (r) { p += r.p; n++; } } return { p, m, n, all: n === COURSE[si].steps.length }; }",
                "function stScore(si) { let p = 0, m = 0, n = 0, sk = 0; for (const s of COURSE[si].steps) { const r = S.res[s.id]; if (!(r && r.skip && s.ein)) m += s.pts; if (r) { p += r.p; n++; if (r.skip && !s.ein) sk++; } } return { p, m, n, sk, all: n === COURSE[si].steps.length }; }", stem)
    s = ersetze(s, "el('small', { text: c.sub + ((S.runs[i] || 1) > 1 ? ` · ${S.runs[i]}. Durchgang` : '') })",
                "el('small', { text: c.sub + ((S.runs[i] || 1) > 1 ? ` · ${S.runs[i]}. Durchgang` : '') + (sc.sk ? ` · ${sc.sk} übersprungen` : '') })", stem)
    return s

NOCH_JS = """/* ---------- Noch einmal: Aufgaben ohne volle Punktzahl auf Knopfdruck erneut stellen ---------- */
function nochListe(block) { const q = []; COURSE.forEach((c, si) => { if (block != null && c.block !== block) return; c.steps.forEach((s, pi) => { const r = S.res[s.id]; if (r && s.pts > 0 && r.p < s.pts && !(s.ein && r.skip)) q.push([si, pi]); }); }); return q; }
function nochStart(block, von) { const q = nochListe(block); if (!q.length) return; S.wdh = { q, k: 0, von, b: block, d: {}, ok: 0, st: S.st, sp: S.sp }; save(); showStep(q[0][0], q[0][1]); }
function nochEnde() {
  const w = S.wdh; S.wdh = null; if (!w) return showStart();
  S.st = w.st; S.sp = w.sp; const n = Object.keys(w.d).length;
  if (w.von !== 'sum' && w.b != null) S.kapEnde = w.b;
  save(); if (n) toast(`Noch einmal: ${w.ok} von ${n} jetzt mit voller Punktzahl`);
  if (w.von === 'sum') showSum(); else showStart();
}
"""

def nochmal(s, stem):
    """„Noch einmal“ (Norbert, 01.12.2026): Aufgaben ohne volle Punktzahl lassen sich auf Knopfdruck erneut aufrufen
    (Auswertung, Hinweis am Kapitelende). Beim zweiten Anlauf zählt die volle Punktzahl; es bleibt immer das bessere Ergebnis.
    Ausgelassene Einstiegsaufgaben kommen nicht wieder. Läuft nach ueberspringen() und kompass()."""
    s = ersetze(s, "function showStep(si, pi) {\n  teardown();\n  const st = COURSE[si], step = st.steps[pi];\n",
                NOCH_JS + "function showStep(si, pi) {\n  teardown();\n  const st = COURSE[si], step = st.steps[pi];\n"
                "  const W = S.wdh && S.wdh.q[S.wdh.k] && S.wdh.q[S.wdh.k][0] === si && S.wdh.q[S.wdh.k][1] === pi ? S.wdh : null;\n"
                "  if (!W && S.wdh) S.wdh = null;\n"
                "  const alt = S.res[step.id], redo = !!W && !!alt && !W.d[step.id];\n", stem)
    s = ersetze(s, "id: 'next', text: pi + 1 < st.steps.length ? 'Weiter' :", "id: 'next', text: W ? (W.k + 1 < W.q.length ? 'Weiter' : 'Fertig') : pi + 1 < st.steps.length ? 'Weiter' :", stem)
    s = ersetze(s, "  const locked = !!S.res[step.id];\n  next.disabled = !(locked || S.free);\n  skipBtn.hidden = locked || !!S.free;\n",
                "  const locked = !!S.res[step.id] && !redo;\n  next.disabled = !(locked || S.free || W);\n  skipBtn.hidden = locked || !!S.free || !!W;\n", stem)
    s = ersetze(s, "      let rec = S.res[step.id];\n      if (!rec) { rec = S.res[step.id] = { p, m: step.pts }; save(); }\n",
                "      let rec = S.res[step.id];\n"
                "      if (redo) { rec = S.res[step.id] = { p: Math.max(p, alt.p), m: step.pts, w: 1 }; W.d[step.id] = 1; if (p === step.pts) W.ok++; save(); }\n"
                "      else if (!rec) { rec = S.res[step.id] = { p, m: step.pts }; save(); }\n", stem)
    s = ersetze(s, "`${p} von ${step.pts} Punkten` + (ctx.penalty ? ', 1 Punkt für den Hinweis abgezogen' : '');",
                "`${p} von ${step.pts} Punkten` + (ctx.penalty ? ', 1 Punkt für den Hinweis abgezogen' : '') + (redo && alt.p > p ? ` · es bleibt bei ${alt.p} von ${step.pts}` : '');", stem)
    s = ersetze(s, "el('span', { text: `Folie ${pi + 1} von ${st.steps.length}` })", "el('span', { text: W ? `Noch einmal · Aufgabe ${W.k + 1} von ${W.q.length}` : `Folie ${pi + 1} von ${st.steps.length}` })", stem)
    s = ersetze(s, "  back.addEventListener('click', () => { if (pi > 0)", "  back.addEventListener('click', () => { if (W) { if (W.k > 0) { W.k--; save(); return showStep(W.q[W.k][0], W.q[W.k][1]); } return nochEnde(); } if (pi > 0)", stem)
    s = ersetze(s, "  next.addEventListener('click', () => {\n    if (pi + 1 < st.steps.length) return showStep(si, pi + 1);\n",
                "  next.addEventListener('click', () => {\n    if (W) { if (W.k + 1 < W.q.length) { W.k++; save(); return showStep(W.q[W.k][0], W.q[W.k][1]); } return nochEnde(); }\n    if (pi + 1 < st.steps.length) return showStep(si, pi + 1);\n", stem)
    # Auswertung: Knopf und ein Satz
    s = ersetze(s, "again.addEventListener('click', () => gotoStation(0));\n",
                "again.addEventListener('click', () => gotoStation(0));\n"
                "  const nq = nochListe(null).length, nochB = nq ? el('button', { class: 'btn small', type: 'button', text: `Noch einmal: ${nq} Aufgabe${nq > 1 ? 'n' : ''}` }) : null;\n"
                "  if (nochB) nochB.addEventListener('click', () => nochStart(null, 'sum'));\n", stem)
    s = ersetze(s, "stationRows(true)), el('div', { class: 'nav' }, again))));",
                "stationRows(true)), nq ? el('p', { class: 'note', text: `Bei ${nq === 1 ? 'einer Aufgabe' : nq + ' Aufgaben'} fehlen noch Punkte. Beim zweiten Anlauf zählt die volle Punktzahl.` }) : null, el('div', { class: 'nav' }, again, nochB))));", stem)
    return s

PAUSE_JS = """/* ---------- Kürzere Einheiten (Norbert, 02.12.2026): oben stehen Klasse und offene Aufgaben, nach jeder Station folgt eine Pausenseite ---------- */
function restTxt(si) { if (S.wdh) return ''; const n = COURSE[si].steps.filter(s => !S.res[s.id]).length; return n ? `Noch ${n} Aufgabe${n > 1 ? 'n' : ''} bis zur ${si + 1 < COURSE.length ? 'Pause' : 'Auswertung'}` : 'Alle Aufgaben dieser Station sind bearbeitet'; }
function showPause(si) {
  teardown(); S.view = 'pause'; S.viewWas = 'step'; S.st = si + 1; S.sp = 0; save(); renderTop();
  const main = $('#main'); main.innerHTML = ''; window.scrollTo(0, 0); cur = { timers: [], objs: [] };
  const st = COURSE[si], nx = COURSE[si + 1], sc = stScore(si), t = total();
  const weiter = el('button', { class: 'btn', type: 'button', id: 'pweiter', text: `Weiter mit Station ${si + 2}` });
  const genug = el('button', { class: 'btn plain', type: 'button', id: 'pgenug', text: 'Für heute genug' });
  weiter.addEventListener('click', () => gotoStation(si + 1)); genug.addEventListener('click', () => showStart());
  main.append(el('section', { class: 'card ks-pause' },
    el('div', { class: 'eyebrow', text: '/*KS-FACH*/ · Pause' }),
    el('h1', { text: `Station ${si + 1} von ${COURSE.length} ist geschafft` }),
    el('p', { class: 'ks-pp', text: st.title + (sc.m ? `: ${sc.p} von ${sc.m} Punkten` : '') + (sc.sk ? ` · ${sc.sk} übersprungen` : '') + `. Insgesamt bisher ${t.p} Punkt${t.p === 1 ? '' : 'e'}.` }),
    nx.block !== st.block ? el('p', { class: 'ks-pp', text: `Damit ist das Kapitel „${String(BLOCKS[st.block]).replace(/\\u00ad/g, '')}“ abgeschlossen.` }) : null,
    el('p', { class: 'note', text: `Als Nächstes: Station ${si + 2}, ${nx.title}, mit ${nx.steps.length} Aufgaben. Der Stand gilt, solange diese Seite offen ist. Später lässt sich jede Station auf der Übersicht einzeln wählen.` }),
    el('div', { class: 'nav' }, genug, weiter)));
  fit();
}
"""

def einheiten(s, stem):
    """Klasse und offene Aufgaben im Kopf jeder Aufgabe, Pausenseite nach jeder Station. Läuft nach nochmal()."""
    fach = 'Mathematik ' + DATEN[stem]['zahl']
    s = ersetze(s, "function showStep(si, pi) {\n  teardown();\n", PAUSE_JS.replace('/*KS-FACH*/', fach) + "function showStep(si, pi) {\n  teardown();\n", stem)
    s = ersetze(s, "el('div', { class: 'eyebrow', text: `Station ${si + 1} von ${COURSE.length} · ${BLOCKS[st.block]} · ${st.sub}` + ((S.runs[si] || 1) > 1 ? ` · ${S.runs[si]}. Durchgang` : '') }),\n        el('h1', { text: st.title }))),",
                "el('div', { class: 'eyebrow', html: `<b class=\"st-kl\">" + fach + "</b> · Station ${si + 1} von ${COURSE.length} · ${BLOCKS[st.block]} · ${st.sub}` + ((S.runs[si] || 1) > 1 ? ` · ${S.runs[si]}. Durchgang` : '') }),\n        el('h1', { text: st.title }),\n        el('div', { class: 'st-rest', id: 'st-rest', text: restTxt(si) }))),", stem)
    s = ersetze(s, "`Folie ${pi + 1} von ${st.steps.length}` })", "`Aufgabe ${pi + 1} von ${st.steps.length}` })", stem)
    s = ersetze(s, "  $('#pts').textContent = total().p; $('#time').textContent = clock(S.secs);\n}", "  $('#pts').textContent = total().p; $('#time').textContent = clock(S.secs);\n  const rs = $('#st-rest'); if (rs && S.view === 'step') rs.textContent = restTxt(S.st);\n}", stem)
    # Zahleneingabe: Die Beschriftung darf fehlen, wenn hinter dem Feld die Einheit steht („[ 5 ] €“)
    s = ersetze(s, "el('label', { for: id, html: o.sym + '&nbsp;=' }), inp,", "o.sym ? el('label', { for: id, html: o.sym + '&nbsp;=' }) : null, inp,", stem)
    s = ersetze(s, "  let unit = null, tries = 0, over = false;\n  const chips = el('div', { class: 'chips', role: 'group', 'aria-label': 'Einheit' });", "  let unit = null, tries = 0, over = false;\n  if (!o.sym) inp.setAttribute('aria-label', 'Ergebnis' + (o.post ? ' in ' + String(o.post).replace(/<[^>]+>/g, '') : ''));\n  const chips = el('div', { class: 'chips', role: 'group', 'aria-label': 'Einheit' });", stem)
    kom = 'true' if KOMPASS.get(stem) else 'false'
    s = ersetze(s, "    if (sc.all) toast(`Station ${si + 1} abgeschlossen`", "    if (sc.all && (S.free || si + 1 === COURSE.length || (" + kom + " && COURSE[si + 1].block !== st.block))) toast(`Station ${si + 1} abgeschlossen`", stem)
    s = ersetze(s, "    if (si + 1 < COURSE.length) showStep(si + 1, 0); else showSum();\n  });", "    if (!S.free && si + 1 < COURSE.length) return showPause(si);\n    if (si + 1 < COURSE.length) showStep(si + 1, 0); else showSum();\n  });", stem)
    return s

if __name__ == '__main__':
    root = pathlib.Path(sys.argv[1])
    for stem in (sys.argv[2:] or sorted(DATEN)):
        p = root / (stem + '.html'); s = p.read_text(encoding='utf-8')
        if 'class="ks-' in s or "class: 'ks'" in s:
            print(stem, 'schon umgestellt'); continue
        assert 'lb-list' not in s, stem + ': Seite trägt die frühere Klassenseite; frisch gebaute Seite verwenden'
        s = klassenseite(s, stem)
        s = ueberspringen(s, stem)
        s = kompass(s, stem)
        s = nochmal(s, stem)
        s = einheiten(s, stem)
        s = ersetze(s, "  window.__ctx = ctx;\n", '', stem)  # kein Testhaken in der öffentlichen Fassung
        p.write_text(s, encoding='utf-8')
        print(stem, 'umgestellt', len(s))
