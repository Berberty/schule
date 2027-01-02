'use strict';/*teil*/

Object.assign(SZ, {
  /* ===== Bartimäus vor Jericho ===== */
  /* ===== Bartimäus am Weg vor Jericho: die Welt wird klar ===== */
  bartimaeus(ctx, o) {
    const W = 420, H = 230, s = board(ctx, W, H, 'Ein staubiger Weg führt vom Stadttor der Oasenstadt Jericho heran. Gärten liegen an der Lehmziegelmauer, links steigt ein Hang mit Ölbäumen an, dahinter die kahlen Berge der Wüste. Vorn sitzt der blinde Bettler Bartimäus auf einem Stein, in seinen Mantel gehüllt, neben ihm lehnt ein Stock. Auf dem Weg kommt Jesus mit vielen Menschen aus der Stadt. Für Bartimäus ist alles verschwommen und grau. Mit dem Regler ruft er nach Jesus, Jesus bleibt stehen und ruft ihn; Bartimäus wirft den Mantel ab, steht auf und sieht: Alles wird klar und farbig.');
    const fid = gid('blur'), d = sv('defs', {}); d.innerHTML = `<filter id="${fid}" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="6"/><feColorMatrix type="saturate" values="0"/></filter>`; s.append(d);
    const welt = sv('g', { filter: `url(#${fid})` }); s.append(welt);
    /* Himmel, Sonne, Wolken */
    put(welt, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#7ea4da'], [.45, '#b2cdec'], [.8, '#ebe8de'], [1, '#f4e8cc']])}"/>`
      + `<circle cx="70" cy="30" r="240" fill="${RG(s, [[0, '#ffffff', .85], [.25, '#f6f8fc', .5], [.6, '#eef2fa', .18], [1, '#ffffff', 0]])}"/><circle cx="70" cy="30" r="90" fill="${RG(s, [[0, '#fffbe8', .95], [.12, '#fff0c0', .55], [.4, '#ffe2a8', .16], [1, '#ffd090', 0]])}"/><circle cx="70" cy="30" r="11" fill="#fffdf2"/>`
      + WOLKE2(s, 180, 52, 86, 7, 5, ['#ffffff', '#f2f2fa', '#ccd0e2']) + WOLKE2(s, 320, 66, 70, 6, 8, ['#ffffff', '#f0f0f8', '#ccd0e0']));
    /* Wüstenberge in zwei Schichten, Licht von rechts */
    const b1 = 'M0 118C24 110 44 98 70 101C92 104 106 90 130 88C154 86 166 100 192 98C216 96 236 82 262 86C288 90 298 104 322 102C348 100 378 90 420 96V150H0Z';
    const b2 = 'M0 136C34 128 62 118 96 122C126 126 146 114 176 116C208 118 228 130 258 126C290 122 326 116 364 122C388 126 406 128 420 126V160H0Z';
    put(welt, `<path d="${b1}" fill="${LG(s, [[0, '#b6aec6'], [1, '#c8bec6']])}"/><path d="M130 88C154 86 166 100 192 98M262 86C288 90 298 104 322 102" stroke="#fff2dc" stroke-width="1.4" fill="none" opacity=".7"/>`
      
      + `<path d="${b2}" fill="${LG(s, [[0, '#c09a7a'], [1, '#b08a6c']])}"/><path d="M96 122C126 126 146 114 176 116M258 126C290 122 326 116 364 122" stroke="#ffe8c8" stroke-width="1.3" fill="none" opacity=".6"/>`
      );
    /* Ebene */
    const ebene = 'M0 150C80 142 160 140 240 144C320 148 380 142 420 140V230H0Z';
    put(welt, `<path d="${ebene}" fill="${LG(s, [[0, '#dcc69c'], [.5, '#d2b88a'], [1, '#c2a474']])}"/>`);
    /* Oasengärten hinter und neben der Mauer */
    put(welt, (() => { const r = RND(41); r(); let g = ''; for (let i = 0; i < 60; i++) { const x = 220 + r() * 200, y = 146 + r() * 12, rx = 6 + r() * 9; g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * .6).toFixed(1)}" fill="${['#5a7a44', '#4a6a3a', '#6a8a4c'][i % 3]}"/>`; } return g; })()
      + OELB2(392, 150, .3, 27) + OELB2(232, 152, .26, 25));
    /* Mauer von Jericho aus Lehmziegeln mit Torturm; Licht von rechts */
    const mauer = 'M248 160V128L254 126V122H262V126H274V121H282V126H294V128H350V123H358V127H372V122H380V127H392V123H400V128H420V160Z';
    put(welt, `<path d="${mauer}" fill="${LG(s, [[0, '#b89268'], [.6, '#cfae80'], [1, '#e2c696']], 0)}"/>`
      + (() => { const r = RND(47); r(); let z = ''; for (let i = 0; i < 26; i++) { const x = 252 + r() * 166, y = 132 + r() * 24, w = 5 + r() * 7; if (x > 296 && x < 350) continue; z += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}" stroke="#9a7a54" stroke-width=".9" opacity=".55"/>`; } return z; })()
      + `<path d="M248 128H420" stroke="#f2deb4" stroke-width="1.2" opacity=".8"/>`
      + `<path d="M298 160V104H302V98H310V104H318V98H326V104H334V98H342V104H348V160Z" fill="${LG(s, [[0, '#c4a074'], [.55, '#d8b888'], [1, '#ecd2a2']], 0)}"/><path d="M348 104L356 108V160H348Z" fill="#f2dcac"/>`
      + `<path d="M298 104H348M348 104L356 108" stroke="#fff0cc" stroke-width="1.2" fill="none"/><rect x="306" y="116" width="5" height="8" rx="2.5" fill="#4a3424"/><rect x="334" y="116" width="5" height="8" rx="2.5" fill="#4a3424"/>`
      + `<path d="M312 160V140a11 11 0 0 1 22 0V160Z" fill="${LG(s, [[0, '#2a1c14'], [1, '#4a3424']])}"/><path d="M312 160V140a11 11 0 0 1 22 0" stroke="#f0dcb0" stroke-width="1.6" fill="none"/>`
      + `<ellipse cx="300" cy="161" rx="70" ry="3" fill="#6a4e34" opacity=".25" filter="url(#rx-weich1)"/>`);
    /* Hang links mit Ölbäumen auf rötlichem Boden; sein Fuß läuft vor der Mauer bis kurz vor das Tor aus */
    const hang = 'M0 100C18 94 38 92 58 94C80 96 98 106 120 118C144 132 172 144 206 150C232 155 262 158 300 160L300 164H0Z', HY = x => { const q = [[0, 100], [58, 94], [120, 118], [206, 150], [300, 160]]; for (let i = 1; i < q.length; i++) if (x <= q[i][0]) { const [a, b] = q[i - 1], [c, d2] = q[i]; return b + (d2 - b) * (x - a) / (c - a); } return 160; };
    put(welt, `<path d="${hang}" fill="${LG(s, [[0, '#c8ac88'], [.35, '#b48c64'], [.75, '#a87e58'], [1, '#c8b088']])}"/>` + (() => { const r = RND(93); r(); let g = ''; for (let i = 0; i < 34; i++) { const x = r() * 290, top = HY(x) + 3, y = top + r() * (162 - top), rx = 3 + r() * 5; g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * .35).toFixed(1)}" fill="${['#7a8c52', '#8a9a5c', '#6a7c48'][i % 3]}" opacity=".75"/>`; } return g; })()
      + `<path d="M0 100C18 94 38 92 58 94C80 96 98 106 120 118C144 132 172 144 206 150" stroke="#e2cfa8" stroke-width="3" fill="none" opacity=".35" filter="url(#rx-weich1)"/>`
      + `<path d="M8 116C30 112 52 112 72 116M96 122C112 128 124 134 134 140M10 140C36 136 62 138 86 144M150 146C170 150 188 154 204 156" stroke="#e0d2a8" stroke-width="1.6" fill="none" opacity=".4" stroke-linecap="round"/>`
      + [[24, 112, .26, 3], [76, 110, .24, 5], [46, 138, .3, 9], [118, 136, .28, 15], [166, 152, .26, 23], [214, 160, .22, 29], [16, 160, .34, 17], [88, 160, .32, 19]].map(([x, y, k, sd]) => OELB2(x, y, k, sd)).join(''));
    /* Weg vom Tor heran, verbreitert sich nach vorn */
    const weg = 'M316 160C300 172 254 182 196 194C138 206 66 218 0 224V230H190C244 222 296 206 322 186C334 176 336 166 332 160Z';
    put(welt, `<path d="${weg}" fill="${LG(s, [[0, '#ecdcb6'], [1, '#dcc49a']])}"/>`
      + `<path d="M318 164C296 176 246 186 188 198C134 210 70 220 6 226M330 166C322 182 290 198 250 210C220 218 196 224 176 230" stroke="#bea078" stroke-width="1" fill="none" opacity=".55"/>`);
    /* Ölbäume vorn links, Gras, Steine am Wegrand */
    put(welt, OELB2(44, 190, .7, 11) + OELB2(112, 182, .5, 5));
    put(welt, BROCKEN2(232, 214, .7, 31, .55, ['#c8b090', '#eedcb8', '#8c7462']) + BROCKEN2(252, 218, .45, 37, .8, ['#c8b090', '#eedcb8', '#8c7462']) + BROCKEN2(372, 196, .6, 41, .6, ['#c8b090', '#eedcb8', '#8c7462']) + BROCKEN2(60, 200, .5, 43, .7, ['#c8b090', '#eedcb8', '#8c7462'])
      + GRAS(0, 160, 230, 50, 4, ['#9a9050', '#b0a060', '#7a7a44']) + GRAS(220, 420, 230, 40, 9, ['#9a9050', '#b0a060', '#7a7a44']) + GRAS(340, 420, 200, 14, 12, ['#9a9050', '#b0a060']));
    /* Jesus mit vielen Menschen auf dem Weg aus der Stadt; sie gehen nach links, manche drehen sich zu Bartimäus um */
    const jesus = sv('g', {}); jesus.append(JESUS_STEHT(s)); const jf = jesus.firstChild;
    const FB = ['#a8483a', '#4a6a8a', '#c8a048', '#6a7a44', '#8a4a6a', '#3a6a6a', '#b8743a', '#5a5a8a', '#7a5a3a', '#9a3a4a', '#4a7a5a', '#c86a4a'], HT = ['#e0b088', '#d4a07a', '#c48a62', '#b87a54', '#a86e4a'], HR = ['#2e1e12', '#3a2616', '#4a3424', '#5a3a22', '#1e1410'];
    const rb = RND(77); rb(); const leute = [], SC = y => .1 + (y - 160) * .0095;
    /* Weg: oberer Rand und unterer Rand, um Menschen auf und neben den Weg zu stellen */
    const oben = x => x > 316 ? 160 : x > 254 ? 160 + (316 - x) / 62 * 22 : x > 196 ? 182 + (254 - x) / 58 * 12 : 194 + (196 - x) / 58 * 12;
    const TY = ['steh', 'zeig', 'klatsch', 'steh', 'trag', 'ruf', 'steh', 'zeig'];
    const neu = (x, y, t) => { const kind = rb() < .2, frau = !kind && rb() < .4, o = { kleid: FB[Math.floor(rb() * FB.length)], skin: HT[Math.floor(rb() * HT.length)], hairC: HR[Math.floor(rb() * HR.length)], kind, typ: t, kopf: (rb() - .5) * 10, z: [rb(), rb(), rb(), rb(), rb(), rb()], wk: .7 };
      if (frau) o.hair = 'zopf'; else if (!kind && rb() < .7) o.bart = o.hairC; if (!kind && rb() < .25) o.umhang = FB[Math.floor(rb() * FB.length)];
      const sc = SC(y) * (kind ? .8 : 1) * (.94 + rb() * .12), g = sv('g', {});
      if (rb() < .4) { o.a = [0, 0, .6, .9][Math.floor(rb() * 4)]; o.wedel = false; o.th = -(6 + rb() * 10); o.tilt = (rb() - .5) * 10; g.append(VORNFIG(o)); g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(sc * 2.15).toFixed(3)})`); }
      else { g.append(JUBEL(s, o)); g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(-sc).toFixed(3)} ${sc.toFixed(3)})`); } leute.push([y, g]); };
    /* große Menge hinter Jesus: auf dem Weg bis zum Tor und zu beiden Seiten, unregelmäßig gestreut */
    { const orte = []; let n = 0; while (orte.length < 46 && n++ < 8000) { const x = 236 + rb() * 184, y = 163 + Math.pow(rb(), 1.1) * 60; if (y < oben(x) - 8 || (x < 262 && y > 196) || y > 226) continue;
        if (Math.hypot((x - 250) * .6, y - 196) < 10) continue; const d = 2.5 + (y - 160) * .11; if (orte.some(([a, b]) => Math.abs(a - x) < d && Math.abs(b - y) < d * .5)) continue; orte.push([x, y]); }
      let letzt = ''; orte.forEach(([x, y]) => { let t; do t = TY[Math.floor(rb() * TY.length)]; while (t === letzt && t !== 'steh'); letzt = t; neu(x, y, t); }); }
    /* ganz hinten am Tor und auf der Mauer: noch viele Menschen, einfach gezeichnet */
    put(welt, (() => { const r = RND(331); r(); const pts = []; for (let i = 0; i < 90; i++) { const x = 244 + r() * 176; pts.push([x, 133 + r() * .6, 2.6 + r() * .6]); }
      for (let i = 0; i < 260; i++) { const x = 250 + r() * 170, y = 158 + r() * 10; if (y < oben(x) - 6) continue; pts.push([x, y, 5.5 + (y - 158) * .55 + r()]); } return MENGE(s, pts, 333); })());
    leute.push([196, jesus]); jesus.setAttribute('transform', 'translate(250 196) scale(-.46 .46)');
    leute.sort((a, b) => a[0] - b[0]).forEach(([, g]) => welt.append(g));
    /* Stein mit Mantel und Stock */
    const vorn = sv('g', {});
    put(vorn, BROCKEN2(160, 222, 3.4, 53, .62, ['#b8a68c', '#e2d2b0', '#7e6c5c']));
    /* Mantel: über die rechte Hälfte des Steins gelegt, fällt in Falten bis auf den Boden */
    const mantel = put(vorn, `<path d="M150 200C152 193 160 189 170 189C180 189 188 193 192 200C196 206 197 212 196 218C192 215 188 218 184 216C180 219 176 215 172 218C168 214 164 217 160 214C156 212 152 210 150 206Z" fill="${LG(s, [[0, '#b0567a'], [.55, '#8a3656'], [1, '#5a2038']])}"/>`
      + `<path d="M162 192C162 200 164 208 166 215M174 190C176 198 178 207 180 216M186 194C188 202 190 209 192 216" stroke="#5a1c34" stroke-width="1.4" fill="none" opacity=".55"/>`
      + `<path d="M165 192C165 200 167 207 169 214M177 191C179 199 181 207 183 215" stroke="#e29ab4" stroke-width="1" fill="none" opacity=".6"/>`
      + `<path d="M152 198C156 192 164 189 172 189C182 189 189 194 192 200" stroke="#f0b4c8" stroke-width="1.3" fill="none"/>`, { opacity: 0, style: 'transition:opacity .6s' });
    put(vorn, `<path d="M192 218L210 156" stroke="#6a4a2a" stroke-width="3.4" stroke-linecap="round"/><path d="M193.5 216L211 157" stroke="#c09a64" stroke-width="1"/>`);
    const spur = put(welt, Array.from({ length: 11 }, (_, i) => { const t = i / 10, x = 200 + t * 116, y = 204 - t * 42; return `<ellipse cx="${(x + (i % 2 ? 4 : -4)).toFixed(1)}" cy="${y.toFixed(1)}" rx="${(3.6 - t * 1.8).toFixed(1)}" ry="${(1.9 - t * .9).toFixed(1)}" fill="#a88a5c" opacity="${(0.8 - t * .35).toFixed(2)}"/>`; }).join(''), { opacity: 0, style: 'transition:opacity 1.2s' });
    const dunkel = put(s, `<rect width="${W}" height="${H}" fill="#060a18"/>`, { opacity: .55 });
    s.append(vorn); const barti = BARTI(s); s.append(barti);
    const blur = d.querySelector('feGaussianBlur'), sat = d.querySelector('feColorMatrix');
    const set = v => { const k = v / 10; blur.setAttribute('stdDeviation', (6 * (1 - k)).toFixed(2)); sat.setAttribute('values', k.toFixed(2)); dunkel.setAttribute('opacity', (.55 * (1 - k)).toFixed(2));
      mantel.setAttribute('opacity', v === 10 ? 1 : 0); spur.setAttribute('opacity', 0);
      const z = v === 10 ? 2 : v >= 4 ? 1 : 0; barti.zustand(z); barti.setAttribute('transform', z === 2 ? 'translate(206 226) scale(.82)' : 'translate(152 224) scale(.82)');
      jf.pose(v >= 7 ? { sp: [-2, -3, 2], head: -4, wristF: [26, -74], wristB: [3, -50], openF: 1, ankleF: 3, ankleB: -3 } : { sp: [-2, -3, 4], head: 2, wristF: [5, -50], wristB: [2, -50], ankleF: 5, ankleB: -4 });
      ctx.cap(v < 4 ? 'Bartimäus sitzt am Weg und bettelt. Er sieht nur Dunkel.' : v < 7 ? 'Er ruft: Sohn Davids, erbarme dich meiner! Viele fahren ihn an, er solle schweigen.' : v < 10 ? 'Jesus bleibt stehen und lässt ihn rufen.' : 'Er wirft den Mantel ab, springt auf und sieht. Er folgt Jesus auf dem Weg (nach Mk 10,46–52).'); };
    slider(ctx, { label: o.label || 'Sehen', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'blind' : v === 10 ? 'sehend' : '…', on: set }); set(0);
    return s;
  },
  /* ===== Einzug in Jerusalem: Blick über die Straße am Fuß des Ölbergs zum Stadttor; die Straße liegt flach im Vordergrund ===== */
  einzug(ctx, o) {
    const HOSANNA = 'M908 -671C889 -677 881 -678 863 -678C821 -678 777 -650 712 -581C672 -538 658 -512 641 -450L614 -353L605 -322H392L440 -501L448 -538L487 -571L429 -573C331 -573 263 -555 209 -515C155 -475 131 -429 131 -366C131 -351 133 -340 140 -316L215 -341C206 -373 203 -388 203 -410C203 -465 226 -506 267 -523C291 -533 315 -536 377 -536L320 -320L284 -282L310 -280C262 -94 240 -67 133 -67C119 -67 106 -67 80 -69L33 -4C55 -1 65 0 82 0C114 0 139 -3 159 -10C189 -19 240 -59 292 -113C345 -168 348 -174 381 -278L597 -289C592 -268 588 -254 587 -248C545 -93 529 -26 529 -10C529 1 539 11 551 11C558 11 568 9 579 6C605 -1 610 -2 730 -24L748 -49C694 -44 678 -43 654 -43C633 -43 621 -53 621 -70C621 -101 621 -101 670 -290L740 -538C762 -608 779 -626 821 -626C841 -626 852 -624 874 -616Z M1129 -319C1129 -373 1092 -411 1039 -411C999 -411 935 -382 876 -338C812 -290 767 -186 767 -87C767 -26 801 13 854 13C882 13 910 3 956 -21C1006 -49 1039 -74 1057 -98C1097 -152 1129 -250 1129 -319ZM1052 -265C1052 -223 1038 -171 1013 -122C985 -65 949 -34 911 -34C870 -34 844 -71 844 -128C844 -244 917 -364 987 -364C1027 -364 1052 -325 1052 -265Z M1457 -377C1437 -401 1418 -411 1390 -411C1317 -411 1223 -324 1223 -258C1223 -227 1239 -203 1277 -176C1327 -141 1334 -132 1334 -107C1334 -71 1288 -29 1249 -29C1227 -29 1210 -41 1200 -63C1193 -78 1191 -93 1190 -127C1179 -119 1171 -114 1167 -111C1159 -106 1150 -101 1141 -95C1141 -95 1133 -90 1123 -83C1122 -74 1121 -66 1121 -60C1121 -17 1151 13 1195 13C1226 13 1269 0 1301 -18C1360 -52 1396 -103 1396 -153C1396 -190 1389 -198 1333 -233C1299 -255 1285 -274 1285 -300C1285 -334 1314 -364 1348 -364C1371 -364 1388 -353 1410 -325C1444 -358 1444 -358 1457 -377Z M1891 -99V-128C1872 -116 1806 -69 1790 -69C1780 -69 1778 -82 1778 -91C1778 -128 1823 -311 1835 -360C1839 -366 1859 -391 1864 -396C1830 -405 1786 -411 1746 -411C1679 -411 1672 -404 1626 -372C1599 -353 1574 -342 1555 -312C1505 -234 1486 -133 1486 -70C1486 -40 1494 14 1529 14C1566 14 1656 -61 1708 -97L1701 -52C1695 -18 1689 13 1713 13C1738 13 1862 -78 1891 -99ZM1714 -136C1684 -114 1618 -60 1592 -60C1566 -60 1561 -87 1561 -111C1561 -175 1581 -248 1607 -299C1624 -334 1640 -363 1685 -363C1710 -363 1741 -356 1766 -351Z M2340 -128C2240 -71 2236 -69 2226 -69C2216 -69 2210 -80 2210 -96C2210 -117 2217 -150 2236 -219C2283 -387 2283 -387 2283 -394C2283 -405 2276 -411 2263 -411C2248 -411 2226 -402 2190 -379L2053 -294C2062 -327 2077 -390 2077 -398C2077 -405 2071 -411 2064 -411C2053 -411 1981 -374 1907 -330L1901 -304C1965 -333 1969 -334 1978 -334C1985 -334 1990 -328 1990 -320C1990 -299 1971 -216 1946 -125L1923 -44L1909 10L1984 -19L2043 -254C2168 -333 2171 -334 2185 -334C2192 -334 2196 -329 2196 -321C2196 -306 2188 -268 2159 -154C2137 -65 2133 -48 2133 -29C2133 -15 2137 -2 2148 16C2194 -5 2263 -48 2333 -100Z M2800 -128C2700 -71 2696 -69 2686 -69C2676 -69 2670 -80 2670 -96C2670 -117 2677 -150 2696 -219C2743 -387 2743 -387 2743 -394C2743 -405 2736 -411 2723 -411C2708 -411 2686 -402 2650 -379L2513 -294C2522 -327 2537 -390 2537 -398C2537 -405 2531 -411 2524 -411C2513 -411 2441 -374 2367 -330L2361 -304C2425 -333 2429 -334 2438 -334C2445 -334 2450 -328 2450 -320C2450 -299 2431 -216 2406 -125L2383 -44L2369 10L2444 -19L2503 -254C2628 -333 2631 -334 2645 -334C2652 -334 2656 -329 2656 -321C2656 -306 2648 -268 2619 -154C2597 -65 2593 -48 2593 -29C2593 -15 2597 -2 2608 16C2654 -5 2723 -48 2793 -100Z M3231 -99V-128C3212 -116 3146 -69 3130 -69C3120 -69 3118 -82 3118 -91C3118 -128 3163 -311 3175 -360C3179 -366 3199 -391 3204 -396C3170 -405 3126 -411 3086 -411C3019 -411 3012 -404 2966 -372C2939 -353 2914 -342 2895 -312C2845 -234 2826 -133 2826 -70C2826 -40 2834 14 2869 14C2906 14 2996 -61 3048 -97L3041 -52C3035 -18 3029 13 3053 13C3078 13 3202 -78 3231 -99ZM3054 -136C3024 -114 2958 -60 2932 -60C2906 -60 2901 -87 2901 -111C2901 -175 2921 -248 2947 -299C2964 -334 2980 -363 3025 -363C3050 -363 3081 -356 3106 -351Z';
    const W = 420, H = 230, s = board(ctx, W, H, 'Eine staubige Straße führt am Fuß des Ölbergs entlang zum Stadttor von Jerusalem. Links steigt der Ölberg mit Ölbäumen an, rechts stehen die Stadtmauer mit dem Tor, Häuser und der Tempel. Am Straßenrand stehen Männer, Frauen und Kinder, einige schwenken Palmzweige. Mit dem Regler reitet Jesus auf einem Esel vom Ölberg her zum Tor, vor ihm werden Kleider und Zweige auf den Weg gelegt.');
    put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#7ea4da'], [.45, '#b2cdec'], [.8, '#ebe8de'], [1, '#f4e8cc']])}"/>`
      + `<circle cx="70" cy="30" r="240" fill="${RG(s, [[0, '#ffffff', .85], [.25, '#f6f8fc', .5], [.6, '#eef2fa', .18], [1, '#ffffff', 0]])}"/><circle cx="70" cy="30" r="90" fill="${RG(s, [[0, '#fffbe8', .95], [.12, '#fff0c0', .55], [.4, '#ffe2a8', .16], [1, '#ffd090', 0]])}"/><circle cx="70" cy="30" r="11" fill="#fffdf2"/>`
      + WOLKE2(s, 150, 88, 80, 7, 13, ['#ffffff', '#eef0f8', '#c8ccde']) + WOLKE2(s, 344, 84, 64, 6, 17, ['#ffffff', '#f0f0f8', '#ccd0e0']));
    /* ferne Berge */
    put(s, `<path d="M0 112C40 106 80 112 120 118C160 110 190 104 230 108C270 112 300 100 340 104C370 107 396 100 420 104V160H0Z" fill="${LG(s, [[0, '#b6aec6'], [1, '#c8bec6']])}"/>`);
    /* Jerusalem: Hügel, Häuser, Tempel, Mauer mit Tor am Ende der Straße; Licht von oben */
    put(s, `<path d="M150 170C180 150 214 134 254 128C300 122 360 122 420 118V190H150Z" fill="${LG(s, [[0, '#c4a87e'], [1, '#d6bc90']], 0)}"/>`);
    let haeuser = ''; const rh = RND(31); rh();
    for (let i = 0; i < 24; i++) { const x = 196 + i * 9.4 + rh() * 4, w = 10 + rh() * 9, h = 8 + rh() * 15, y = 136 - Math.min(10, (x - 196) * .05) + rh() * 4;
      haeuser += `<rect x="${x.toFixed(1)}" y="${(y - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${['#e8dcc0', '#dccca8', '#d0bc96', '#e2d2b0'][i % 4]}"/><rect x="${(x + w * .6).toFixed(1)}" y="${(y - h).toFixed(1)}" width="${(w * .4).toFixed(1)}" height="${h.toFixed(1)}" fill="#fff6e0" opacity=".3"/><rect x="${x.toFixed(1)}" y="${(y - h).toFixed(1)}" width="${w.toFixed(1)}" height="1.4" fill="#b8a27c"/>`
        + (rh() > .4 ? `<rect x="${(x + 2.5).toFixed(1)}" y="${(y - h + 3.5).toFixed(1)}" width="2.4" height="3.4" fill="#5a4430"/>` : ''); }
    put(s, haeuser + `<path d="M270 98H330V124H270Z" fill="${LG(s, [[0, '#e8dcbc'], [.6, '#f4ead0'], [1, '#fff8e4']], 0)}"/><path d="M266 98H334V94H266Z" fill="#d6ae48"/><path d="M266 94H334" stroke="#fff0b0" stroke-width="1"/>`
      + [278, 288, 298, 308, 318].map(x => `<rect x="${x}" y="104" width="4" height="20" fill="#d8c8a4"/>`).join('') + `<rect x="293" y="110" width="11" height="14" fill="#3a2c1e"/>`);
    const mauer = 'M190 184V146L196 144V140H202V144H214V139H220V144H232V140H238V144H250V142H256V144H300V134H306V130H312V134H318V130H324V134H330V130H336V134H342V144H356V140H362V144H374V139H380V144H392V140H398V144H420V184Z';
    put(s, `<path d="${mauer}" fill="${LG(s, [[0, '#c4a87c'], [.5, '#d8c094'], [1, '#e6d2a6']], 0)}"/><path d="M190 146H300M342 144H420M300 134H342" stroke="#fff0cc" stroke-width="1.2" fill="none"/>`
      + (() => { const r = RND(57); r(); let z = ''; for (let i = 0; i < 34; i++) { const x = 192 + r() * 226, y = 150 + r() * 30, w = 5 + r() * 8; if (x > 298 && x < 344 && y > 152) continue; z += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}" stroke="#a08460" stroke-width=".9" opacity=".5"/>`; } return z; })()
      + `<path d="M309 184V160a12 12 0 0 1 24 0V184Z" fill="${LG(s, [[0, '#2a1c14'], [1, '#4a3424']])}"/><path d="M309 184V160a12 12 0 0 1 24 0" stroke="#f0dcb0" stroke-width="1.5" fill="none"/>`
      + OELB2(374, 187, .4, 31) + OELB2(408, 190, .32, 33));
    /* auf dem Wehrgang der Mauer und vor der Mauer drängen sich Hunderte */
    put(s, (() => { const r = RND(301); r(); const pts = []; for (let i = 0; i < 110; i++) { const x = 192 + r() * 226; if (x > 298 && x < 344) continue; pts.push([x, 144 - (x > 300 && x < 342 ? 10 : 0) + r() * .8, 3.4 + r() * .8]); }
      for (let i = 0; i < 380; i++) { const x = 300 + r() * 120, y = 176 + r() * (x > 336 ? 14 : 9); if (x > 306 && x < 336 && y < 184) continue; pts.push([x, y, 8 + (y - 176) * .45 + r() * 1.2]); } return MENGE(s, pts, 303); })());
    /* Ölberg links: unebener Hang mit Ölbäumen, fällt zur Straße hin ab */
    const berg = 'M0 86C16 80 34 78 52 79C66 80 78 76 92 79C112 83 128 94 146 108C164 122 180 138 200 150C222 162 248 172 276 178C292 181 304 183 316 184L318 190H0Z', RY = x => { const q = [[0, 86], [52, 79], [92, 79], [146, 108], [200, 150], [240, 168], [276, 178], [316, 184]]; for (let i = 1; i < q.length; i++) if (x <= q[i][0]) { const [a, b] = q[i - 1], [c, d] = q[i]; return b + (d - b) * (x - a) / (c - a); } return 188; };
    put(s, `<path d="${berg}" fill="${LG(s, [[0, '#c8ac88'], [.3, '#b48c64'], [.7, '#a87e58'], [1, '#c4a678']])}"/>` + (() => { const r = RND(91); r(); let g = ''; for (let i = 0; i < 46; i++) { const x = r() * 300, top = RY(x) + 4, y = top + r() * (186 - top), rx = 4 + r() * 6; g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * .35).toFixed(1)}" fill="${['#7a8c52', '#8a9a5c', '#6a7c48'][i % 3]}" opacity=".75"/>`; } return g; })() + `<path d="M0 86C16 80 34 78 52 79C66 80 78 76 92 79C112 83 128 94 146 108C164 122 180 138 200 150C222 162 248 172 276 178" stroke="#e2cfa8" stroke-width="3" fill="none" opacity=".35" filter="url(#rx-weich1)"/>`
      + `<path d="M8 102C30 98 52 98 72 102M100 110C114 116 124 122 132 128M4 132C30 126 56 130 80 136M112 142C132 150 148 158 160 168M14 164C40 158 70 162 100 170M168 176C186 180 200 184 214 186M236 178C256 180 276 182 300 186" stroke="#e0d2a8" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round"/>`
      + BROCKEN2(232, 180, .46, 79, .55, ['#b8a888', '#e8dab8', '#7e7062']) + BROCKEN2(120, 112, .42, 71, .6, ['#b8a888', '#e8dab8', '#7e7062']) + BROCKEN2(58, 134, .48, 73, .7, ['#b8a888', '#e8dab8', '#7e7062']) + BROCKEN2(156, 150, .5, 77, .5, ['#b8a888', '#e8dab8', '#7e7062'])
      + [[26, 100, .3, 3], [86, 98, .28, 5], [52, 124, .36, 9], [136, 128, .34, 15], [16, 152, .42, 17], [98, 154, .42, 19], [176, 164, .38, 23], [214, 182, .34, 27], [262, 186, .28, 29], [44, 190, .5, 21]].map(([x, y, k, sd]) => OELB2(x, y, k, sd)).join(''));
    /* der ganze Hang voller Menschen: unten dicht, nach oben lockerer, alle mit Blick zur Straße */
    put(s, (() => { const r = RND(307); r(); const pts = []; let n = 0; while (pts.length < 640 && n++ < 20000) { const x = r() * 316, top = RY(x) + 3, y = top + Math.pow(r(), .55) * (183 - top); if (y > 184) continue; pts.push([x, y, 3 + (y - 80) * .095 + r() * 1.1]); } return MENGE(s, pts, 309); })());
    /* Straße: liegt flach im Vordergrund, wird zum Tor hin schmaler; Ränder mit Steinen und Gras */
    const strasse = 'M0 188C80 186 160 186 240 185C276 184 300 184 312 184H330C334 186 340 190 340 192C300 196 240 202 180 210C120 218 60 224 0 226Z';
    put(s, `<path d="M0 182C100 180 220 180 420 178V230H0Z" fill="${LG(s, [[0, '#c8ac80'], [1, '#b49a6e']])}"/>`
      + `<path d="${strasse}" fill="${LG(s, [[0, '#ecdcb6'], [1, '#dcc6a0']])}"/><path d="M0 188C80 186 160 186 240 185C276 184 300 184 312 184" stroke="#b89c70" stroke-width="1" fill="none" opacity=".6"/><path d="M0 226C60 224 120 218 180 210C240 202 300 196 340 192" stroke="#a88c62" stroke-width="1.2" fill="none" opacity=".6"/>`
      + `<path d="M0 204C80 202 170 198 250 192C290 189 316 188 326 188M0 214C70 212 150 206 220 200C270 196 306 192 330 190" stroke="#c8ae84" stroke-width="1" fill="none" stroke-dasharray="9 6" opacity=".55"/>`
      + BROCKEN2(352, 206, .7, 81, .55, ['#c8b090', '#eedcb8', '#8c7462']) + BROCKEN2(396, 214, 1, 83, .45, ['#c8b090', '#eedcb8', '#8c7462']) + BROCKEN2(18, 186, .45, 85, .7, ['#c8b090', '#eedcb8', '#8c7462'])
      + GRAS(340, 420, 230, 30, 14, ['#9a9050', '#b0a060', '#7a8a44']) + GRAS(0, 200, 188, 26, 18, ['#8a8a4a', '#a09858']) + GRAS(0, 420, 230, 40, 22, ['#9a9050', '#b0a060']));
    /* Mittellinie der Straße für Esel und Kleider: links vorn (groß) nach rechts hinten zum Tor (klein) */
    const P = t => { const x = 20 + 300 * t, y = 212 - 24 * t - 6 * Math.sin(Math.PI * t) * .3; return [x, y]; }, K = t => 1 - .55 * t;
    const deck = sv('g', {}); s.append(deck);
    /* Die ganze Straße dicht belegt mit Ölzweigen und ausgebreiteten Gewändern, dazwischen einzelne Palmwedel; nach hinten perspektivisch kleiner */
    const C = [['#a8323a', '#6a1a22'], ['#3a5aa8', '#1e3468'], ['#c98a2a', '#8a5a14'], ['#7a3a7a', '#4a1e4a'], ['#5a8a4a', '#2e5a26'], ['#b8743a', '#7a4418'], ['#4a7a8a', '#244850'], ['#8a6a4a', '#5a4026'], ['#c86a4a', '#843a22']], r = RND(17), teile = []; r();
    const rand0 = x => 188.2 - x * .0135, VR0 = x => { const q = [[0, 226], [60, 224], [120, 218], [180, 210], [240, 202], [300, 196], [340, 192]]; for (let i = 1; i < q.length; i++) if (x <= q[i][0]) return q[i - 1][1] + (q[i][1] - q[i - 1][1]) * (x - q[i - 1][0]) / (q[i][0] - q[i - 1][0]); return 192; };
    const OEL = () => { const n = 7 + Math.floor(r() * 5); let z = `<path d="M-14 1Q0 -1.5 14 -.5" stroke="#6a5a3a" stroke-width="1.1" fill="none"/>`; for (let j = 0; j < n; j++) { const xx = -12 + j * 24 / n + r() * 1.5, sd = j % 2 ? 1 : -1, a = sd * (24 + r() * 22), c = ['#8e9c70', '#a4b088', '#74845a', '#b8c29c'][Math.floor(r() * 4)];
        z += `<ellipse cx="${(xx + 2.6).toFixed(1)}" cy="${(sd * 1.4).toFixed(1)}" rx="3.4" ry=".95" fill="${c}" transform="rotate(${a.toFixed(0)} ${xx.toFixed(1)} 0)"/>`; } return z; };
    const KLEID = () => { const [c1, c2] = C[Math.floor(r() * C.length)], w = 11 + r() * 5, h = 4 + r() * 2.5, q = () => (r() - .5) * 2.4;
      return `<path d="M${-w} ${-h + q()}Q${-w / 3} ${-h - 1.6 + q()} ${w / 3} ${-h + q()}T${w} ${-h + q()}L${w - 1 + q()} ${h + q()}Q${w / 3} ${h + 1.8} ${-w / 3} ${h + q()}T${-w + q()} ${h}Z" fill="${c1}"/>`
        + `<path d="M${(-w * .4).toFixed(1)} ${-h}q-1 ${h} 1 ${2 * h}M${(w * .3).toFixed(1)} ${-h}q2 ${h} 0 ${2 * h}" stroke="${c2}" stroke-width="1.4" fill="none" opacity=".75"/><path d="M${-w} ${-h}Q0 ${-h - 1.6} ${w} ${-h}" stroke="#fff" stroke-opacity=".3" fill="none"/>`; };
    const PALM = () => `<path d="M-15 0Q0 -2 15 0" stroke="#6a7a3a" stroke-width="1.3" fill="none"/>` + Array.from({ length: 10 }, (_, j) => { const xx = -13 + j * 3; return `<path d="M${xx} -.5q-2 -3 -6 -4M${xx} .5q-2 3 -6 4" stroke="${j % 2 ? '#4f8a4a' : '#6faa5a'}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`; }).join('');
    const stuecke = []; { let n = 0; while (stuecke.length < 330 && n++ < 6000) { const x = r() * 338, y0 = rand0(x) + 1.2, y1 = VR0(x) - 1.2; if (y1 <= y0) continue; const y = y0 + r() * (y1 - y0); stuecke.push([x, y]); } }
    stuecke.sort((a, b) => a[1] - b[1]).forEach(([x, y]) => { const k = Math.max(.32, 1 - .55 * (212 - y) / 24), w = r(), m = w < .5 ? OEL() : w < .9 ? KLEID() : PALM();
      put(deck, `<ellipse cx="1" cy="2" rx="13" ry="3.4" fill="#5a4630" opacity=".18"/>` + m, { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(k * 1.15).toFixed(2)} ${(k * .58).toFixed(2)}) rotate(${(r() * 70 - 35).toFixed(0)})` }); });
    /* Jesus auf dem Esel; Esel und Reiter wandern gemeinsam nach hinten zum Tor */
    const zug = sv('g', {}); s.append(zug); const esel = sv('g', {}); esel.innerHTML = ESEL3(s); zug.append(esel); const reiter = REITER(s); zug.append(reiter); reiter.setAttribute('transform', 'translate(2 -.6) scale(.75)');
    /* Die Menge: viele Menschen zu beiden Seiten der Straße, außer sich vor Freude. Sie schwenken Palmwedel, rufen mit offenen Armen,
       breiten ihre Gewänder vor Jesus aus und wenden sich ihm zu (wer vor ihm steht, blickt nach links, wer hinter ihm steht, nach rechts).
       Unregelmäßig verteilt, jede Figur anders gekleidet und gehalten; Zeichenreihenfolge nach Fußhöhe, auch während der Reiter vorbeizieht. */
    const KY = y => .7 * (1 - .55 * (212 - y) / 24), VR = x => { const q = [[0, 226], [60, 224], [120, 218], [180, 210], [240, 202], [300, 196], [340, 192]]; for (let i = 1; i < q.length; i++) if (x <= q[i][0]) return q[i - 1][1] + (q[i][1] - q[i - 1][1]) * (x - q[i - 1][0]) / (q[i][0] - q[i - 1][0]); return 192; };
    const FARBE = ['#a8483a', '#4a6a8a', '#c8a048', '#6a7a44', '#8a4a6a', '#3a6a6a', '#b8743a', '#5a5a8a', '#7a5a3a', '#9a3a4a', '#4a7a5a', '#c86a4a', '#6a4a7a'],
      HAUT = ['#e0b088', '#d4a07a', '#c48a62', '#b87a54', '#e8c098', '#a86e4a'], HAAR = ['#2e1e12', '#3a2616', '#4a3424', '#5a3a22', '#6a5040', '#1e1410', '#7a5a3a'];
    const rv = RND(331); rv(); const GRAU = ['#8e887c', '#a8a296', '#c4beb2', '#dcd8d0'], BORTE = ['#e8d8a8', '#c8a048', '#f0e6cc', '#3a2a1a', '#7a2a2a', '#2a4a6a'], GURT = ['#8a6a3a', '#5a3a22', '#c8a048', '#3a2a1a', '#a8483a', '#6a5a3a'];
    const rm = RND(123); rm(); const leute = [], TYPEN = ['hoch', 'wink', 'ruf', 'zeig', 'klatsch', 'trag', 'hoch', 'wink'];
    let letzter = '';
    const neu = (x, y, k, typ) => { const kind = rm() < .24, frau = !kind && rm() < .42, c = FARBE[Math.floor(rm() * FARBE.length)];
      let t = typ; if (!t) { do t = TYPEN[Math.floor(rm() * TYPEN.length)]; while (t === letzter); } letzter = t;
      const o = { kleid: c, rock: rm() < .3 ? FARBE[Math.floor(rm() * FARBE.length)] : c, skin: HAUT[Math.floor(rm() * HAUT.length)], hairC: HAAR[Math.floor(rm() * HAAR.length)], kind, kopf: (rm() - .5) * 10,
        typ: t, zwei: rm() < .3, wk: .8 + rm() * .4, tuch: FARBE[Math.floor(rm() * FARBE.length)], z: [rm(), rm(), rm(), rm(), rm(), rm()] };
      if (frau) o.hair = rm() < .7 ? 'zopf' : ''; else if (!kind && rm() < .75) o.bart = o.hairC; if (!kind && rm() < .3) o.umhang = FARBE[Math.floor(rm() * FARBE.length)];
      /* mehr Vielfalt: Alter, Statur, Haar, Bart, Nase, Borten und Gürtel, Mäntel */
      const alt = !kind && rv() < .17; if (alt) { o.hairC = GRAU[Math.floor(rv() * GRAU.length)]; if (o.bart) o.bart = o.hairC; o.alter = .55 + rv() * .45; o.alt = 1; }
      else if (!kind && rv() < .35) o.alter = rv() * .4;
      if (frau && rv() < .3) o.hair = 'lang'; if (!kind && !o.umhang && rv() < .18) o.umhang = FARBE[Math.floor(rv() * FARBE.length)];
      o.bartS = ['voll', 'kurz', 'kurz', 'voll', 'kurz'][Math.floor(rv() * 5)]; o.nase = .9 + rv() * .45; o.ks = .84 + rv() * .12;
      if (rv() < .5) o.borte = BORTE[Math.floor(rv() * BORTE.length)]; o.guertel = GURT[Math.floor(rv() * GURT.length)];
      const bx = (kind ? .9 : alt ? .98 : .86) + rv() * .3, by = (kind ? .82 : alt ? .9 : .92) + rv() * (kind ? .3 : .18);
      const sc = KY(y) * (kind ? .78 : 1) * k * (.92 + rm() * .16) * .62, g = sv('g', {});
      if (t !== 'breit' && rm() < .38) { o.a = [0, .9, 1, 1, .6][Math.floor(rm() * 5)]; o.th = (x > 210 ? -1 : 1) * (6 + rm() * 10); o.tilt = (rm() - .5) * 10; g.append(VORNFIG(o)); leute.push({ g, x, y, sc: sc * 2.15, vorn: 1, bx, by }); }
      else { g.append(JUBEL(s, o)); leute.push({ g, x, y, sc, bx, by }); } };
    /* Orte: zufällig gestreut mit Mindestabstand (in der Tiefe dichter erlaubt), nie vor der Spur des Reiters */
    const spur = x => 212 - 24 * Math.max(0, Math.min(1, (x - 20) / 300)), orte = [];
    const streu = (n, x0, x1, y0, y1, seed) => { const r = RND(seed); r(); let v = 0; while (n > 0 && v++ < 4000) { const x = x0 + r() * (x1 - x0), y = y0 + Math.pow(r(), .8) * (y1 - y0);
      if (x < 330 && y > spur(x) - 9) continue; const d = 6.5 * KY(y) / .3; if (orte.some(([a, b]) => Math.abs(a - x) < d * (Math.abs(b - y) < 2.5 ? 1 : .45) && Math.abs(b - y) < 5)) continue; orte.push([x, y]); n--; } };
    /* hinterer Straßenrand: die Menschen stehen direkt am Weg, ein bis drei Reihen tief, mit unregelmäßigen Lücken */
    const rand = x => 188.2 - x * .0135; { const r = RND(223); r(); let x = 2 + r() * 4; while (x < 312) { const tiefe = r() < .45 ? 0 : r() < .6 ? 1 : 2; orte.push([x, rand(x) - .3 - tiefe * (1.6 + r() * 1.2) - r() * .6]); x += 3.2 + r() * 5.5 + (r() < .12 ? 6 : 0); } }
    /* rechts der Straße: viele Menschen dicht gedrängt bis an den Bildrand */
    { const r = RND(229); r(); let n = 0, m = 0; while (n < 34 && m++ < 5000) { const x = 330 + r() * 92, y = 186 + Math.pow(r(), .9) * 54; if (x < 338 + (240 - y) * .05) continue;
      if (orte.some(([a, b]) => Math.abs(a - x) < 4.5 + (y - 186) * .12 && Math.abs(b - y) < 3 + (y - 186) * .06)) continue; orte.push([x, y]); n++; } }
    /* wer ganz vorn am Rand steht, breitet manchmal sein Gewand auf den Weg */
    { const r = RND(229); r(); orte.forEach(([x, y]) => neu(x, y, x > 330 ? 1 : 1.18, x < 312 && y > rand(x) - 1.2 && r() < .3 ? 'breit' : null)); }

    /* „Hosanna!“ als festlicher Schriftzug: Kanzleischrift (TeX Gyre Chorus, freie GUST-Lizenz) als Umriss, goldene Füllung, warmer Schein, funkelnde Sterne */
    const HT = 'scale(.062) translate(-1580 250)', STERN = 'M0 -7L1.5 -1.5 7 0 1.5 1.5 0 7 -1.5 1.5 -7 0 -1.5 -1.5Z';
    const ruf = put(s, `<g filter="url(#rx-weich)" opacity=".7"><path d="${HOSANNA}" transform="${HT}" fill="#ffffff" stroke="#ffffff" stroke-width="220" stroke-linejoin="round"/></g>`
      + `<g filter="url(#rx-weich1)" opacity=".8"><path d="${HOSANNA}" transform="${HT}" fill="#fff8e0" stroke="#fff3cc" stroke-width="70" stroke-linejoin="round"/></g>`
      + `<path d="${HOSANNA}" transform="${HT}" fill="${LG(s, [[0, '#ffffff'], [.55, '#fffdf4'], [1, '#fff0c8']])}" stroke="#f4dc9c" stroke-width="12" stroke-opacity=".7" stroke-linejoin="round" paint-order="stroke"/>`
      + [[-118, -18, .8], [112, -24, 1], [-100, 22, .6], [124, 14, .7], [-14, -36, .7], [40, 30, .55]].map(([x, y, k], i) => `<path d="${STERN}" transform="translate(${x} ${y}) scale(${k})" fill="#fffbe0">${REDUCED ? '' : `<animate attributeName="opacity" values=".2;1;.2" dur="1.8s" begin="${(i * .3).toFixed(1)}s" repeatCount="indefinite"/>`}</path>`).join(''),
      { opacity: 0, style: 'transform:translate(264px,48px) scale(.6);transition:transform .5s cubic-bezier(.3,1.5,.5,1),opacity .3s;pointer-events:none' });
    const set = v => { const t = .06 + v / 10 * .86, [x, y] = P(t), k = K(t);
      zug.setAttribute('transform', `translate(${x.toFixed(1)} ${(y + 3 * k).toFixed(1)}) scale(${(.7 * k).toFixed(3)})`);
      leute.forEach(L => { const d = L.x - x, f = L.g.firstChild; if (f && f.jubel) f.jubel(d > -32 && d < 64 || (L.x > 326 && v >= 7)); });
      leute.forEach(L => L.g.setAttribute('transform', `translate(${L.x.toFixed(1)} ${L.y.toFixed(1)}) scale(${((L.x > x + 6 && !L.vorn ? -L.sc : L.sc) * (L.bx || 1)).toFixed(3)} ${(L.sc * (L.by || 1)).toFixed(3)})`));
      [...leute.map(L => [L.y, L.g]), [y + 3 * k, zug]].sort((a, b) => a[0] - b[0]).forEach(([, g]) => s.insertBefore(g, ruf));
      ruf.setAttribute('opacity', v >= 4 ? 1 : 0); ruf.style.transform = `translate(264px,48px) scale(${v >= 4 ? (.85 + .3 * (v - 4) / 6).toFixed(2) : .6})`; ctx.cap(v === 0 ? 'Jesus kommt vom Ölberg herab, auf einem Esel.' : v < 10 ? 'Die Menschen legen Kleider und Zweige auf den Weg und rufen: Hosanna!' : 'Ein König auf einem Esel, nicht auf einem Kriegspferd (nach Sach 9,9).'); };
    slider(ctx, { label: o.label || 'Weg', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'Ölberg' : v === 10 ? 'Stadttor' : '…', on: set }); set(0);
    return s;
  },
  abendmahl(ctx, o) {
    const W = 420, H = 230, s = board(ctx, W, H, 'Das Obergemach in der Nacht vor dem Leiden Jesu, nah gesehen. Jesus sitzt in der Mitte hinter dem niedrigen Tisch, hinter ihm ein Bogenfenster mit dem Ölberg unter dem Vollmond. Er hebt die rechte Hand zum Segen über Brot und Becher; das Licht der Öllampen sammelt sich bei ihm. Zu beiden Seiten sitzen die Jünger, jeder ein anderer Mensch: der kahlköpfige Petrus mit grauem Bart hebt die Hand, der junge Johannes lehnt sich zu Jesus, andere zeigen, fragen, stützen das Kinn. Vorn rechts sitzt Judas mit gesenktem Kopf, an seinem Gürtel ein Beutel mit Silbermünzen. Links vorn stehen Wasserkrug, Schale und Tuch.');
    const M = MENSCH, cl = (v, a, b) => Math.max(a, Math.min(b, v));
    /* Decke, Rückwand, warmes Licht */
    put(s, `<rect width="${W}" height="${H}" fill="#2a1c12"/>`
      + `<path d="M0 0H${W}V18H0Z" fill="${LG(s, [[0, '#2a1a0e'], [1, '#4a3220']])}"/>` + [24, 92, 160, 296, 364].map(x => `<path d="M${x - 9} 0h18l-2 18h-14Z" fill="${LG(s, [[0, '#2a1a0c'], [.5, '#5a3e24'], [1, '#22140a']], 0)}"/>`).join('')
      + QUADERWAND(s, 0, W, 176, 158, 46, ['#cdb48c', '#c2a880', '#d6be96', '#bca07a']) + `<rect x="0" y="18" width="${W}" height="158" fill="#d8c29c" opacity=".72"/>` + TEX(`M0 18H${W}V176H0Z`, 'putz', .45)
      + `<path d="M0 18H${W}" stroke="#1a100a" stroke-width="2.4"/>`);
    /* Bogenfenster hinter Jesus: Dämmerung, Vollmond (Pascha fällt auf den Vollmond), der Ölberg mit Ölbäumen */
    const nachtbaum = ['#4a5e58', '#26362f', '#6a8080', '#1a221e', '#2e3836'];
    const fen = put(s, `<path d="M186 128V62a42 42 0 0 1 84 0V128Z" fill="#a8906c"/><path d="M194 124V64a34 34 0 0 1 68 0V124Z" fill="${LG(s, [[0, '#141c48'], [.5, '#3a3c78'], [.82, '#8a6a8e'], [1, '#c88a7a']])}"/>`
      + `<circle cx="244" cy="54" r="15" fill="#fff6dc" opacity=".16"/><circle cx="244" cy="54" r="7" fill="#fbf4dc"/><circle cx="242" cy="52" r="1.3" fill="#e2d8be"/><circle cx="246.4" cy="56" r="1" fill="#e2d8be"/>`
      + [[204, 40], [214, 70], [256, 82], [222, 46], [250, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".6" fill="#fff" opacity=".8"/>`).join('')
      + `<path d="M194 124V100Q212 88 230 94T262 90V124Z" fill="#2a3044"/>` + OELB2(206, 116, .26, 2, nachtbaum) + OELB2(248, 112, .22, 6, nachtbaum)
      + `<path d="M186 128V62a42 42 0 0 1 84 0" fill="none" stroke="#f0e2c4" stroke-width="1.6"/><path d="M182 128h92v5h-92Z" fill="#b89c76"/>`);
    /* Nische mit Lampe links, Tür rechts hinten in die Nacht */
    put(s, `<path d="M40 104V84a11 11 0 0 1 22 0V104Z" fill="#4a3424"/><path d="M40 104V84a11 11 0 0 1 22 0" fill="none" stroke="#efe0bc" stroke-width="1.2"/>`
      + `<path d="M364 176V92a24 24 0 0 1 48 0V176Z" fill="#c4ac86"/><path d="M370 176V94a18 18 0 0 1 36 0V176Z" fill="${LG(s, [[0, '#121a3a'], [1, '#080c1c']])}"/><circle cx="392" cy="104" r=".8" fill="#fff"/><circle cx="380" cy="118" r=".6" fill="#fff" opacity=".7"/>`);
    /* Licht: um Jesus am hellsten, zu den Rändern hin Nacht */
    put(s, `<ellipse cx="228" cy="132" rx="230" ry="150" fill="${RG(s, [[0, '#ffe2a0', .55], [.35, '#ffc070', .22], [1, '#ff9a40', 0]])}" style="mix-blend-mode:screen;pointer-events:none"/>`);
    /* Figuren hinter dem Tisch: Unterkörper durch den Tisch verdeckt */
    const clipId = 'amt' + Math.floor(Math.random() * 1e6), cp = M.sv('clipPath', { id: clipId }); cp.append(M.sv('rect', { x: 0, y: 0, width: W, height: 163 })); s.append(cp);
    const hinter = M.sv('g', { 'clip-path': `url(#${clipId})` }); s.append(hinter);
    const SEITE = { tisch: { sp: [5, 9, 7], head: 5, wristF: [18, -36], wristB: [15, -37] }, zeig: { sp: [3, 6, 3], head: -3, wristF: [25, -49], wristB: [14, -37], openF: 1 },
      lehn: { sp: [14, 22, 16], head: 12, wristF: [21, -40], wristB: [15, -36] }, arme: { sp: [-3, -4, -2], head: -5, wristF: [20, -47], wristB: [16, -44], openF: 1 }, kinn: { sp: [7, 11, 11], head: 7, wristF: [12, -62], wristB: [15, -37] },
      gesenkt: { sp: [10, 16, 20], head: 24, wristF: [16, -34], wristB: [12, -33] } };
    const seite = (x, y, r, h, kl, oo) => { const g = M.antikSide(kl, { bart: oo.bart === 'keiner' ? null : oo.hairC, hairC: oo.hairC, skin: oo.skin, guertel: oo.guertel || '#5a4028', borte: oo.borte || kl, umhang: oo.umhang, schuh: '#6a4a2a' });
      const hd = g.headG, head = g.gHead.firstChild; [...head.children].filter(e => e !== hd).forEach(e => { if (e.tagName === 'g') e.removeAttribute('transform'); hd.append(e); }); hd.setAttribute('transform', `scale(${((oo.kopf || .9) * KOPFMASS(g)).toFixed(3)})`);
      GESICHT_S(g, oo); g.pose(Object.assign({ hip: [0, -27], ankleF: 17, ankleB: 13 }, SEITE[h])); const sc = oo.sc || 1.38; g.setAttribute('transform', `translate(${x} ${(y + 27 * sc).toFixed(2)}) scale(${r * sc} ${sc})`); return g; };
    const vorn = (x, y, kl, oo) => { const f = M.antik(kl, { bart: oo.hairC, hairC: oo.hairC, hair: oo.haar === 'lang' ? 'lang' : '', erw: 1, skin: oo.skin, lang: oo.lang, umhang: oo.umhang, guertel: oo.guertel || '#5a4028', borte: oo.borte || kl, tilt: oo.tilt || 0 });
      f.pose(oo.a || 0); GESICHT(f, oo); DREH(f, oo.th || 0); const k = oo.k || 3; f.setAttribute('transform', `translate(${x} ${(y + 24 * k).toFixed(2)}) scale(${k})`); return f; };
    const R = [
      [y => seite(44, y, 1, 'kinn', '#6a5a7a', { hairC: '#7a746a', bart: 'voll', skin: '#c89070', alter: .7, nase: 1.2, umhang: '#4a3a2a' }), 168],
      [y => vorn(80, y, '#4a6a3a', { hairC: '#1e1410', skin: '#b87a54', w: 1.0, ch: 1.0, es: 1.05, bw: .55, bs: -.1, nl: 1.2, haar: 'locken', bart: 'voll', a: .6, th: 10, tilt: -4, lang: 1 }), 167],
      [y => seite(114, y, 1, 'zeig', '#8a4a3a', { hairC: '#4a3424', bart: 'kurz', skin: '#d4a07a', nase: 1.1 }), 168.6],
      [y => vorn(148, y, '#7a5a3a', { hairC: '#9a958c', skin: '#c89070', w: 1.08, ch: .3, es: 1.02, bw: .6, bs: .12, nl: 1.15, nw: 1.25, mw: 1.1, alter: .9, haar: 'glatze', bart: 'kurz', a: .85, th: 12, tilt: 5, umhang: '#3a4a6a' }), 166],
      [y => seite(182, y, 1, 'lehn', '#4a6a8a', { hairC: '#6a4426', bart: 'keiner', skin: '#e2b490', sc: 1.34, kopf: .95 }), 167.4],
      [y => seite(322, y, -1, 'arme', '#3a6a6a', { hairC: '#3a2616', bart: 'voll', skin: '#c48a62', nase: .9 }), 168.2],
      [y => vorn(292, y, '#9a3a4a', { hairC: '#4a3424', skin: '#d4a07a', w: 1.05, ch: -.3, es: .98, eg: 1.15, bw: .4, nl: .9, nw: 1.15, mw: 1.15, bart: 'kinn', th: -8, tilt: -6 }), 166.6],
      [y => vorn(352, y, '#5a5a8a', { hairC: '#3a2616', skin: '#a86e4a', w: 1.02, es: 1.06, bw: .35, nw: 1.1, bart: 'stoppel', haar: 'locken', a: .5, th: -10, tilt: 4, lang: 1 }), 167.2],
      [y => seite(380, y, -1, 'tisch', '#7a6a4a', { hairC: '#8a8478', bart: 'kurz', skin: '#d4a07a', alter: .5, nase: 1.15, umhang: '#5a3a2a' }), 168.4],
      [y => vorn(410, y, '#4a7a5a', { hairC: '#6a6258', skin: '#c48a62', w: .96, ch: .6, bw: .5, bs: .2, nl: 1.1, mw: .9, alter: .6, bart: 'voll', th: -14, tilt: 3 }), 166.8]];
    const jesus = () => vorn(228, 165.6, '#efe6d2', { hairC: '#3e2a1a', skin: '#d4a07a', haar: 'lang', bart: 'voll', w: .98, ch: .5, nl: 1.05, mw: .95, a: .95, th: 4, tilt: 6, k: 3.2, umhang: '#9a3428', guertel: '#b89a6a', borte: '#e2d4b4', lang: 1 });
    [...R.map(([f, y]) => [y, f]), [169, jesus]].sort((a, b) => a[0] - b[0]).forEach(([y, f]) => hinter.append(f(y)));
    /* Tisch: niedrig, Platte mit Tuch, davor die Stirnseite */
    put(s, `<path d="M8 160H412L420 176H0Z" fill="${LG(s, [[0, '#8a5a34'], [1, '#6a4224']])}"/>` + TEX('M8 160H412L420 176H0Z', 'holz', .16)
      + `<path d="M0 176H420V192H0Z" fill="${LG(s, [[0, '#4a2c16'], [1, '#2e1a0c']])}"/><path d="M8 160H412" stroke="#d8a06a" stroke-width="1"/>`
      + `<path d="M58 162H370L378 174H50Z" fill="${LG(s, [[0, '#f6eed8'], [1, '#d8caa8']])}"/><path d="M50 174H378V177H50Z" fill="#c8b490"/>`
      + `<path d="M0 192H420V230H0Z" fill="${LG(s, [[0, '#3a2a1e'], [1, '#2a1e14']])}"/>`);
    /* Dinge auf dem Tisch */
    const lampe = (x, y, k = 1) => `<ellipse cx="${x + 2 * k}" cy="${y + 1}" rx="${11 * k}" ry="${2 * k}" fill="#000" opacity=".3"/><path d="M${x - 9 * k} ${y}c0 ${-6 * k} ${8 * k} ${-7 * k} ${14 * k} ${-6 * k}l${7 * k} ${-3 * k}c${-1 * k} ${4 * k} ${-3 * k} ${6 * k} ${-6 * k} ${7 * k}c${2 * k} ${4 * k} ${-2 * k} ${6 * k} ${-8 * k} ${6 * k}c${-4 * k} 0 ${-7 * k} ${-1 * k} ${-7 * k} ${-4 * k}Z" fill="${LG(s, [[0, '#d09a62'], [1, '#8a5a30']])}"/><circle cx="${x - 1 * k}" cy="${y - 5 * k}" r="${1.6 * k}" fill="#3a2010"/>`;
    put(s, lampe(170, 172, 1.1) + lampe(292, 172, 1.1) + lampe(48, 101, .8) + lampe(30, 172, .9));
    const flammen = [[182.1, 162, 1.1], [304.1, 162, 1.1], [55.7, 94.5, .8], [39.9, 163.5, .9]].map(([x, y, k]) => { const f = put(s, `<circle cx="${x}" cy="${y - 4 * k}" r="${22 * k}" fill="${RG(s, [[0, '#fff2b8', .85], [.35, '#ffc060', .3], [1, '#ff9030', 0]])}"/><path d="M${x} ${y - 10 * k}c${2.6 * k} ${3.4 * k} ${3.8 * k} ${6 * k} ${3.8 * k} ${7.6 * k}a${3.8 * k} ${3.8 * k} 0 0 1 ${-7.6 * k} 0c0 ${-1.6 * k} ${1.2 * k} ${-4.2 * k} ${3.8 * k} ${-7.6 * k}Z" fill="${U('flame')}"/>`); f.style.transformBox = 'fill-box'; f.style.transformOrigin = 'center bottom'; return f; });
    flicker(ctx, flammen);
    put(s, `<path d="M330 172c-7 0 -8 -9 -6 -15l2 -6h9l2 6c2 6 1 15 -7 15Z" fill="${LG(s, [[0, '#c07a4a'], [1, '#7a4422']], 0)}"/><rect x="327.5" y="149" width="11" height="3.4" rx="1" fill="#8a5030"/><path d="M337 154q6 0 5 7" stroke="#8a5030" stroke-width="1.8" fill="none"/>`
      + `<path d="M110 171c0 -4 7 -5 14 -5s14 1 14 5c-2 3 -8 4 -14 4s-12 -1 -14 -4Z" fill="#9a6a44"/><path d="M113 168q3 -4 6 -1q3 -5 6 -1q3 -4 8 0" stroke="#6a8a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
      + `<path d="M356 171c0 -3 5 -4 10 -4s10 1 10 4c-2 2 -6 3 -10 3s-8 -1 -10 -3Z" fill="#8a5a3a"/>` + [[361, 167.5], [365, 166.6], [369, 167.4], [366, 168.6]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2" ry="1.3" fill="#4a2a1a"/>`).join(''));
    /* Ungesäuerte Fladenbrote vor Jesus, eines gebrochen */
    const brot = put(s, `<g transform="translate(213 168) scale(1.25) translate(-213 -168)"><ellipse cx="214" cy="173" rx="22" ry="3.4" fill="#000" opacity=".25"/>`
      + `<path d="M194 170c0 -4 9 -6 19 -6s19 2 19 6c0 3 -9 4 -19 4s-19 -1 -19 -4Z" fill="${LG(s, [[0, '#f2d6a0'], [1, '#c89a5c']])}"/>`
      + `<path d="M196 167c0 -4 8 -6 17 -6s17 2 17 6c0 3 -8 4 -17 4s-17 -1 -17 -4Z" fill="${LG(s, [[0, '#f8e2b2'], [1, '#d4a866']])}"/>` + [[204, 165], [212, 164], [220, 165], [207, 168], [216, 168]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#9a6a34"/>`).join('')
      + `<path d="M231 171c1 -3 6 -4 10 -3l-2 2l3 1l-3 2c-3 1 -7 0 -8 -2Z" fill="${LG(s, [[0, '#f4dcaa'], [1, '#c89656']])}"/><path d="M196 167c0 -3 7 -5 15 -5" stroke="#fff" stroke-opacity=".5" fill="none"/></g>`);
    /* Becher aus Ton mit Wein */
    const kelch = put(s, `<ellipse cx="252" cy="173" rx="10" ry="2.2" fill="#000" opacity=".3"/><path d="M243 172c0 -1 1 -2 2 -2l-1 -17h16l-1 17c1 0 2 1 2 2c-2 2 -16 2 -18 0Z" fill="${LG(s, [[0, '#8a4a2a'], [.35, '#c8784a'], [.6, '#a85e36'], [1, '#6a341a']], 0)}"/>`
      + `<ellipse cx="252" cy="153" rx="8" ry="2" fill="#5a2014"/><ellipse cx="252" cy="153.3" rx="6.4" ry="1.3" fill="#8a1e2e"/><path d="M246.5 156q0 8 2 13" stroke="#fff" stroke-opacity=".4" stroke-width="1.3" fill="none"/>`);
    /* Judas vorn rechts am Tischende, Kopf gesenkt, Beutel am Gürtel */
    const judas = seite(398, 197, -1, 'gesenkt', '#3a3a32', { hairC: '#1e1410', bart: 'voll', skin: '#c48a62', nase: 1.2, sc: 1.75, umhang: '#2a2a24', guertel: '#4a3420' }); s.append(judas);
    const geld = put(s, `<path d="M382 196q-9 -1 -8 -9q1 -6 8 -7h1q7 1 8 7q1 8 -8 9Z" fill="${RG(s, [[0, '#a07a50'], [1, '#4a321a']], .4, .4, .7)}"/><path d="M378 181l5 -4 5 4" stroke="#c8a070" stroke-width="1.6" fill="none"/>`
      + [[372, 200], [377, 201], [390, 200.6]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.8" ry="1.3" fill="${LG(s, [[0, '#f4f6fa'], [1, '#8a90a0']])}" stroke="#5a6070" stroke-width=".4"/>`).join(''));
    /* Wasserkrug, Schale und Tuch links vorn */
    const wasser = put(s, `<ellipse cx="34" cy="221" rx="34" ry="5" fill="#000" opacity=".35" filter="url(#rx-weich)"/><path d="M18 220c-10 0 -12 -17 -8 -27l4 -10h13l4 10c4 10 2 27 -8 27Z" fill="${LG(s, [[0, '#a86a40'], [.35, '#d89a64'], [.6, '#b0744a'], [1, '#6a3e20']], 0)}"/><rect x="14" y="179" width="17" height="5" rx="2" fill="#8a5030"/>`
      + `<path d="M38 220c0 -6 9 -9 21 -9s21 3 21 9c-3 3 -12 4 -21 4s-18 -1 -21 -4Z" fill="${LG(s, [[0, '#c08a5a'], [1, '#6a4428']])}"/><ellipse cx="59" cy="213" rx="18" ry="3" fill="${LG(s, [[0, '#b8d4ec'], [1, '#5a7ea4']])}"/>`
      + `<path d="M72 210c4 -2 9 -1 11 2l-2 10c-3 -2 -6 -2 -9 0Z" fill="${LG(s, [[0, '#fbf6ea'], [1, '#d4c8ae']], 0)}"/>`);
    /* Nacht an den Rändern */
    put(s, `<rect width="${W}" height="${H}" fill="${RG(s, [[0, '#000', 0], [.6, '#000', .06], [1, '#000', .42]], .54, .52, .72)}" style="pointer-events:none"/>`);
    const ziele = [[brot, 'Brot', 'Jesus nimmt das Brot, spricht den Segen, bricht es und sagt: Das ist mein Leib (nach Mk 14,22).'], [kelch, 'Becher', 'Er reicht den Becher mit Wein: Das ist mein Blut des Bundes, vergossen für viele (nach Mk 14,24).'], [wasser, 'Krug, Schale und Tuch', 'Jesus wäscht den Jüngern die Füße und dient ihnen (nach Joh 13).'], [fen, 'Fenster zum Ölberg', 'In dieser Nacht betet Jesus am Ölberg in Angst.'], [geld, 'Beutel', 'Judas verrät ihn für dreißig Silberstücke.']];
    const halo = put(s, `<circle r="40" fill="${RG(s, [[0, '#fff4c8', .55], [1, '#ffd75e', 0]])}"/>`, { opacity: 0, style: 'transition:opacity .3s;pointer-events:none' });
    ziele.forEach(([g, n, c]) => tap(g, () => { const b = g.getBBox(), m = s.getScreenCTM().inverse().multiply(g.getScreenCTM()), pt = new DOMPoint(b.x + b.width / 2, b.y + b.height / 2).matrixTransform(m); halo.setAttribute('transform', `translate(${pt.x.toFixed(0)} ${pt.y.toFixed(0)})`); halo.setAttribute('opacity', 1); ctx.cap(c); }, n));
    return s;
  },

  /* ===== Golgota: vom Karfreitag zum Ostermorgen ===== */
  /* ===== Golgota: Karfreitagsnacht und Ostermorgen – klare Bildsprache, Gegenlicht, Lichtsäume ===== */
  golgota(ctx, o) {
    const W = 420, H = 230, s = board(ctx, W, H, 'Ein felsiger, karg bewachsener Hügel mit Felsbrocken und niedrigem Buschwerk. Oben stehen drei gleich große Kreuze vor dem Himmel. In der Nacht stehen Mond und Sterne über dunklen Hügeln und der fernen Stadt. Mit dem Regler geht hinter dem Hügel die Sonne auf, Wolken leuchten golden, Lichtstrahlen fallen über das Land, die Kreuze bekommen helle Lichtsäume, über jedem der drei Kreuze hängt ein weißes Tuch, Blumen blühen, Schwalben fliegen.');
    const SX = 366;
    const himN = put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#070c30'], [.55, '#18245e'], [1, '#3a3d7c']])}"/>`);
    const himM = put(s, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#2d4e9c'], [.32, '#7a8ed0'], [.58, '#f0a890'], [.74, '#ffcf8c'], [.86, '#fff0c4'], [1, '#fff6dc']])}"/>`);
    const sterne = sv('g', {}); s.append(sterne); sky(ctx, sterne, 70, 0, 0, W, 140, 23);
    const mond = put(s, `<circle cx="70" cy="44" r="34" fill="${RG(s, [[0, '#e8eeff', .35], [1, '#e8eeff', 0]])}"/><circle cx="70" cy="44" r="12" fill="#f4f2e6"/><circle cx="66" cy="41" r="2.4" fill="#d8d4c4"/><circle cx="74" cy="48" r="1.8" fill="#d8d4c4"/>`);
    /* Sonne mit Hof und Strahlen */
    const sonne = sv('g', {}); s.append(sonne);
    put(sonne, `<circle r="190" fill="${RG(s, [[0, '#fffbe8', 1], [.1, '#fff0b8', .85], [.3, '#ffd08a', .4], [1, '#ff9a60', 0]])}"/>`);
    const rid = gid('ray'), rdef = sv('defs', {}); rdef.innerHTML = `<radialGradient id="${rid}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="360"><stop offset="0" stop-color="#fff6d8" stop-opacity=".75"/><stop offset=".5" stop-color="#fff0c8" stop-opacity=".25"/><stop offset="1" stop-color="#fff0c8" stop-opacity="0"/></radialGradient>`; s.append(rdef);
    const strahlen = put(sonne, Array.from({ length: 18 }, (_, i) => { const a = (-180 + i * 10.6) * Math.PI / 180, w = .02 + (i % 3) * .012; return `<path d="M0 0L${(460 * Math.cos(a - w)).toFixed(0)} ${(460 * Math.sin(a - w)).toFixed(0)}L${(460 * Math.cos(a + w)).toFixed(0)} ${(460 * Math.sin(a + w)).toFixed(0)}Z" fill="url(#${rid})"/>`; }).join(''), { style: 'mix-blend-mode:screen' });
    put(sonne, `<circle r="17" fill="#fffdf2"/><circle r="17" fill="none" stroke="#fff3c4" stroke-width="3" opacity=".7"/>`);
    /* Wolkenbänder: oben beleuchtet, unten im Schatten */
    /* Wolken: viele unregelmäßige, weich gezeichnete Ballen auf einer flachen Unterseite; am Morgen leuchtet die Unterseite golden */
    const WOLKE = (x, y, w, h, seed, [top, mid, bot]) => { const r = RND(seed); r(); const id = gid('wk'), dd = sv('defs', {}); dd.innerHTML = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y - h}" x2="0" y2="${y + h * .35}"><stop offset="0" stop-color="${top}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${bot}"/></linearGradient>`; s.append(dd);
      let o2 = `<ellipse cx="${x + w / 2}" cy="${y}" rx="${w / 2}" ry="${(h * .28).toFixed(1)}" fill="url(#${id})"/>`; const n = Math.round(w / 8);
      for (let i = 0; i < n; i++) { const t = (i + r()) / n, env = Math.pow(Math.sin(Math.PI * (.06 + .88 * t)), .7), ry = h * (.3 + r() * .6) * env, rx = ry * (1.3 + r() * 1.2); o2 += `<ellipse cx="${(x + w * t).toFixed(1)}" cy="${(y - ry * .55).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="url(#${id})"/>`; }
      return `<g filter="url(#rx-weich1)">${o2}</g>`; };
    const SCHLEIER = (c) => [[150, 22, 70], [330, 70, 60], [60, 66, 50], [250, 96, 46]].map(([x, y, rx]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="1.6" fill="${c}" opacity=".35" filter="url(#rx-weich1)"/>`).join('');
    const WK = [[232, 58, 150, 17, 3], [-10, 100, 200, 13, 5], [286, 114, 150, 11, 8], [112, 36, 96, 9, 11]];
    const wolkN = put(s, SCHLEIER('#5a64a8') + WK.map(w => WOLKE(...w, ['#4a54a0', '#2c3670', '#1a2250'])).join(''));
    const wolkM = put(s, SCHLEIER('#ffe8d0') + WK.map(w => WOLKE(...w, ['#a99cc8', '#f2b4aa', '#ffe4b4'])).join(''));
    /* Ferne Hügel und Stadt im Dunst, mittlere Hügel */
    const stadt = sv('path', { d: 'M8 158V140h6v-4h5v4h12v-12h4v-5h5v5h4v12h7v-6h6v6h10v-9h9v9h7v-17h3l4.5 -7l4.5 7h3v17h9v-6h7v6h8v18Z' }); s.append(stadt);
    const fenster = put(s, [[22, 146], [40, 136], [58, 148], [76, 146], [92, 138], [108, 150], [124, 148]].map(([x, y]) => `<rect x="${x}" y="${y}" width="2.4" height="3.2" fill="#ffd88a"/>`).join(''));
    const fern = sv('path', { d: 'M0 156C10 152 20 151 30 152C60 153 100 152 140 150S180 152 220 146S300 136 340 142S400 150 420 146V230H0Z' }); s.append(fern);
    const mitte = sv('path', { d: 'M0 176C50 164 90 158 130 164S200 176 250 168S350 156 420 166V230H0Z' }); s.append(mitte);
    /* Golgota: felsiger Hang, der auf den Betrachter zuläuft. Links steigt der Rücken flach an, oben liegt ein unebenes Plateau, rechts fällt er in Stufen ab.
       Tiefe entsteht durch Geländefalten und dadurch, dass Felsen, Büsche und Gras nach vorn größer werden. */
    const oben = 'M0 170C22 167 40 163 58 157C72 152 80 147 94 142C104 138 110 131 122 128C138 124 150 127 166 124C182 121 196 125 212 122C228 119 244 123 258 120C272 117 286 121 298 119C306 118 312 120 316 125', kante = 'C324 129 328 133 336 137C344 141 348 148 358 152C368 157 372 163 384 167C396 171 408 174 420 176';
    const hd = oben + kante + 'V230H0Z';
    const cid = gid('clip'), cdef = sv('defs', {}); cdef.innerHTML = `<clipPath id="${cid}"><path d="${hd}"/></clipPath>`; s.append(cdef);
    put(s, `<path d="${hd}" fill="${LG(s, [[0, '#1c2254'], [.5, '#12163a'], [1, '#0a0e28']])}"/>`);
    const felsM = put(s, `<path d="${hd}" fill="${LG(s, [[0, '#ead8b0'], [.4, '#d0b68e'], [1, '#9e866c']])}"/>`);
    const gratP = sv('path', { d: oben + kante, fill: 'none' }); s.append(gratP); const gratL = gratP.getTotalLength(), GP = t => gratP.getPointAtLength(gratL * t);
    const GY = Array.from({ length: 141 }, (_, q) => GP(q / 140)), OY = x => { let b = GY[0]; GY.forEach(q => { if (Math.abs(q.x - x) < Math.abs(b.x - x)) b = q; }); return b.y; }, PK = y => .45 + clamp((y - 125) / 85, 0, 1) * .95;
    const wand = sv('g', { 'clip-path': `url(#${cid})` }); s.append(wand);
    /* Geländefalten: weiche Schatten- und Lichtlinien, die vom Plateau nach vorn auseinanderlaufen */
    const FALTEN = ['M126 130C116 150 92 172 40 196', 'M176 126C166 150 140 180 96 230', 'M252 122C262 150 286 184 330 230', 'M304 122C326 146 360 172 420 200', 'M70 150C50 166 26 180 0 190'];
    put(wand, `<rect width="${W}" height="${H}" fill="${LG(s, [[0, '#201430', .38], [.75, '#201430', 0]], 0)}"/>` + `<g filter="url(#rx-weich)">` + FALTEN.map(d => `<path d="${d}" stroke="#2a1c2c" stroke-width="12" fill="none" opacity=".16" stroke-linecap="round"/>`).join('') + '</g>');
    const wandLicht = put(wand, `<g filter="url(#rx-weich)">` + FALTEN.map(d => `<path d="${d}" stroke="#fff4d8" stroke-width="8" fill="none" opacity=".3" transform="translate(9 -2)" stroke-linecap="round"/>`).join('') + '</g>'
      + `<path d="M298 119C306 118 312 120 316 125C324 129 328 133 336 137C344 141 348 148 358 152C368 157 372 163 384 167C396 171 408 174 420 176V194C402 190 384 184 368 176C352 168 340 160 328 150C316 141 306 131 298 119Z" fill="#fff2cc" opacity=".28"/>`
      + [[80, 186, 46, 12], [330, 186, 40, 10], [130, 214, 50, 9], [286, 214, 44, 9]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#8a9460" opacity=".22"/>`).join(''));
    const saum = put(s, `<path d="${oben}${kante}" stroke="#fff4d0" stroke-width="1.6" fill="none"/>`), mondsaum = put(s, `<path d="${oben}" stroke="#3c4888" stroke-width="1.2" fill="none"/>`);
    /* Felsbrocken: jeder mit eigener Form (hoch, flach, breit), in Gruppen mit kleinen Begleitsteinen statt gleichmäßig verteilt;
       helle Sonnenseite rechts, Schattenseite links; nach vorn größer */
    const BROCKEN = (x, y, k, sd, fl, [mi, li, sh]) => { const r = RND(sd); r(); const a = (10.5 + r() * 7) * k, h = a * fl * (.85 + r() * .3), n = 5 + Math.floor(r() * 3);
      const P = Array.from({ length: n + 1 }, (_, q) => { const an = Math.PI * (1 - q / n), rr = q === 0 || q === n ? 1 : .78 + r() * .4; return [x + Math.cos(an) * a * rr, y - Math.sin(an) * h * rr]; }), f = ([u, v]) => `${u.toFixed(1)} ${v.toFixed(1)}`;
      const m = Math.max(1, Math.round(n * (.28 + r() * .2))), m2 = Math.min(n - 1, Math.max(m + 1, Math.round(n * (.6 + r() * .18)))), iL = [x - a * (.2 + r() * .25), y - h * (.3 + r() * .15)], iR = [x + a * (.12 + r() * .28), y - h * (.32 + r() * .16)];
      return `<ellipse cx="${(x - a * .25).toFixed(1)}" cy="${(y + 1).toFixed(1)}" rx="${(a * 1.2).toFixed(1)}" ry="${(2.2 * k).toFixed(1)}" fill="#1a1020" opacity=".3"/><path d="M${P.map(f).join('L')}Z" fill="${mi}"/>`
        + `<path d="M${P.slice(0, m + 1).map(f).join('L')}L${f(iL)}L${(x - a * .4).toFixed(1)} ${y.toFixed(1)}Z" fill="${sh}"/><path d="M${P.slice(m2).map(f).join('L')}L${(x + a * .35).toFixed(1)} ${y.toFixed(1)}L${f(iR)}Z" fill="${li}"/>`
        + (r() > .45 ? `<path d="M${f(P[m])}L${f(iL)}L${(x - a * .1 + r() * a * .3).toFixed(1)} ${y.toFixed(1)}" stroke="${sh}" stroke-width=".8" fill="none" opacity=".7"/>` : ''); };
    /* [x, y, Größe, Höhe:Breite] */
    const BR = [[252, 170, .8, .9], [298, 164, .6, .6], [268, 166, 1.7, 1.15], [288, 175, 1.2, .5], [274, 180, .5, .7],
      [76, 192, .6, .8], [92, 188, 1.4, .55], [114, 195, .8, 1], [158, 146, .9, .45], [172, 150, .5, .9],
      [348, 203, .6, .6], [366, 198, 1.5, .95], [386, 205, .8, .5], [40, 180, .8, 1.1], [206, 176, 1.1, .4], [226, 198, 1.3, .7], [214, 203, .5, .9],
      [140, 212, 1.2, .6], [326, 150, .7, .8], [246, 144, .6, .5], [16, 207, 1, .9], [310, 208, 1, .45], [190, 208, .7, 1], [124, 162, .6, .6]].sort((u, v) => u[1] - v[1]);
    const brockenN = put(s, BR.map(([x, y, g, fl], q) => BROCKEN(x, y, PK(y) * g, q * 5 + 7, fl, ['#1a2050', '#141a44', '#2e3a78'])).join(''));
    const brockenM = put(s, BR.map(([x, y, g, fl], q) => BROCKEN(x, y, PK(y) * g, q * 5 + 7, fl, ['#cbb594', '#f2e2be', '#8c7868'])).join(''));
    const geroell = put(s, (() => { const r = RND(83); r(); let o2 = ''; [[270, 178], [96, 196], [366, 206], [164, 152], [222, 204]].forEach(([cx, cy]) => { for (let q = 0; q < 6; q++) { const x = cx + (r() - .5) * 46, y = cy + (r() - .2) * 10, g = (.8 + r() * 1.6) * PK(y); o2 += `<path d="M${(x - g).toFixed(1)} ${y.toFixed(1)}c0 -${g.toFixed(1)} ${(g * .5).toFixed(1)} -${(g * 1.2).toFixed(1)} ${g.toFixed(1)} -${(g * 1.1).toFixed(1)}s${g.toFixed(1)} ${(g * .5).toFixed(1)} ${g.toFixed(1)} ${(g * 1.1).toFixed(1)}Z"/>`; } }); for (let q = 0; q < 46; q++) { const x = r() * 420, top = OY(x) + 6, y = top + r() * (214 - top), g = (1 + r() * 2.4) * PK(y); o2 += `<path d="M${(x - g).toFixed(1)} ${y.toFixed(1)}c0 -${g.toFixed(1)} ${(g * .5).toFixed(1)} -${(g * 1.2).toFixed(1)} ${g.toFixed(1)} -${(g * 1.1).toFixed(1)}s${g.toFixed(1)} ${(g * .5).toFixed(1)} ${g.toFixed(1)} ${(g * 1.1).toFixed(1)}Z"/>`; } return o2; })());
    /* Karges Buschwerk in Flecken, trockenes Gras, ein kahler Strauch an der Kante */
    const BUSCH = (x, y, k, seed, cs) => { const r = RND(seed); r(); let o2 = `<ellipse cx="${x}" cy="${y + 1}" rx="${14 * k}" ry="${2.6 * k}" fill="#1a1020" opacity=".25"/>`; for (let q = 0; q < 22; q++) { const a = r() * Math.PI, d = r(); const bx = x + Math.cos(a) * d * 14 * k * (r() < .5 ? -1 : 1), by = y - Math.sin(a) * d * 9 * k - 2 * k; o2 += `<ellipse cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" rx="${((3 + r() * 2.5) * k).toFixed(1)}" ry="${((2.2 + r() * 1.5) * k).toFixed(1)}" fill="${cs[by < y - 5 * k ? 0 : 1]}"/>`; } return o2; };
    const BU = [[58, 178], [96, 162], [128, 168], [70, 198], [112, 190], [150, 206], [262, 208], [322, 172], [344, 194], [378, 186], [404, 206], [22, 206], [300, 188], [166, 160], [238, 150], [44, 170], [72, 158]].map(([x, y]) => [x, y, PK(y) * .8]);
    const bueschN = put(s, BU.map(([x, y, k], q) => BUSCH(x, y, k, q * 7 + 3, ['#141a3e', '#0a0e26'])).join(''));
    const bueschM = put(s, BU.map(([x, y, k], q) => BUSCH(x, y, k, q * 7 + 3, q % 3 ? ['#8e9a66', '#56623e'] : ['#7c8c58', '#4a5838'])).join(''));
    const strauch = put(s, `<path d="M307 121l-3 -13m3 13l2 -16m-2 16l7 -11m-10 -2l-4 -6m4 6l1 -7m4 -3l3 -6m-3 6l-3 -5m9 9l5 -4m-17 2l-3 -3" stroke-width="1.1" fill="none" stroke-linecap="round"/>`);
    const trocken = put(s, (() => { const r = RND(53); r(); let o2 = ''; for (let q = 0; q < 30; q++) { const g = GP(r()), nb = 2 + Math.floor(r() * 3); for (let n2 = 0; n2 < nb; n2++) { const h = 3 + r() * 6, dx = (r() - .5) * 6; o2 += `<path d="M${(g.x + (n2 - nb / 2) * 1.4).toFixed(1)} ${(g.y + 2).toFixed(1)}q${(dx * .3).toFixed(1)} ${(-h * .6).toFixed(1)} ${dx.toFixed(1)} ${(-h - 2).toFixed(1)}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`; } }
      BR.forEach(([bx, by, g]) => { const k = PK(by) * g; [-10, 9].forEach(dx => { if (r() > .35) for (let n2 = -1; n2 <= 1; n2++) { const h = (4 + r() * 4) * Math.min(1.2, k); o2 += `<path d="M${(bx + dx * k).toFixed(1)} ${(by + 1).toFixed(1)}q${(n2 * .9).toFixed(1)} ${(-h * .6).toFixed(1)} ${(n2 * 2.2).toFixed(1)} ${(-h).toFixed(1)}" stroke-width="1" fill="none" stroke-linecap="round"/>`; } }); });
      for (let q = 0; q < 70; q++) { const x = r() * 420, top = OY(x) + 8, y = top + r() * (218 - top), k = PK(y); for (let n2 = -2; n2 <= 2; n2++) { const h = (4 + r() * 4) * k; o2 += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(n2 * .9 * k).toFixed(1)} ${(-h * .6).toFixed(1)} ${(n2 * 2.2 * k).toFixed(1)} ${(-h).toFixed(1)}" stroke-width="${(.8 + .4 * k).toFixed(1)}" fill="none" stroke-linecap="round"/>`; } } return o2; })());
    /* Kreuze: drei gleiche Kreuze oben auf dem Plateau, mit leicht ungleichen Abständen */
    /* Kreuze: grob behauene, oft gebrauchte Balken – leicht schief, ungleich dick, mit rissigen, schräg abgesägten Enden.
       Alle drei etwa gleich groß, aber keines wie das andere. [x, y, Höhe, Balkenlänge, Dicke, Neigung, Balkenschräge, Versatz, Zufall] */
    const KS = [[142, 134, 91, 52, 7, -2.2, 2.4, -2, 5], [216, 130, 93, 56, 7.5, 1.5, -1.8, 3, 9], [298, 127, 89, 54, 7, -.9, 2.8, 1, 13]];
    const BALKEN = ([x, y, h, w, b, lean, tilt, off, sd]) => { const r = RND(sd); r(); const j = a => (r() - .5) * a, f = v => v.toFixed(1), pts = A => A.map(q => f(q[0]) + ' ' + f(q[1])).join('L');
      const Lk = [], Rk = []; for (let q = 0; q <= 8; q++) { const t = q / 8, bw = b / 2 + .9 - t * 1.4 + j(.9), sw = Math.sin(t * 5 + sd) * .7; Lk.push([-bw + sw, -t * h]); Rk.push([bw + sw, -t * h]); }
      Lk[8][1] += 1.5 + r() * 2.5; Rk[8][1] -= r() * 1.5;
      const post = 'M' + pts(Lk) + 'L' + pts(Rk.reverse()) + 'Z', by = -h * .76, th = b * .85, c = by + th / 2, T = [], B = [];
      for (let q = 0; q <= 6; q++) { const u = -w / 2 + off + w * q / 6; T.push([u, by + j(1) + (q === 0 || q === 6 ? .8 : 0)]); B.push([u + (q === 0 ? 1.5 + r() * 2.5 : q === 6 ? -1 - r() * 2.5 : 0), by + th + j(1) + (q === 3 ? .8 : 0)]); }
      const bar = 'M' + pts(T) + 'L' + pts(B.reverse()) + 'Z', rad = lean * Math.PI / 180;
      return { tf: `translate(${x} ${y}) rotate(${lean})`, bt: `rotate(${tilt} ${off} ${f(c)})`, post, bar,
        grain: `M${f(-b * .15)} ${f(-h * .08)}q1 ${f(-h * .2)} -.5 ${f(-h * .4)}M${f(b * .2)} ${f(-h * .28)}q-1 ${f(-h * .15)} .4 ${f(-h * .3)}M${f(-b * .1)} ${f(-h * .82)}l.6 ${f(-h * .14)}M${f(j(1.5))} ${f(-h + 1)}l${f(j(1.2))} ${f(6 + r() * 5)}`,
        risse: `M${f(-w / 2 + off + 1)} ${f(c)}l${f(5 + r() * 5)} ${f(j(1.2))}M${f(w / 2 + off - 1)} ${f(c - 1)}l${f(-4 - r() * 6)} ${f(j(1.4))}M${f(off - w * .28)} ${f(by + 1)}l${f(6 + r() * 4)} .6`,
        cx: x + Math.sin(rad) * h * .76 + off * Math.cos(rad), cy: y - Math.cos(rad) * h * .76 + off * Math.sin(rad) }; };
    const KB = KS.map(BALKEN), FORM = (k, at = '') => `<g transform="${k.tf}"><path d="${k.post}" ${at}/><path d="${k.bar}" transform="${k.bt}" ${at}/></g>`;
    /* Fuß jedes Kreuzes: Schatten, aufgeworfene Erde und Keilsteine, damit es fest im Boden steht */
    put(s, KS.map(([x, y, h, w, b]) => `<ellipse cx="${x - 4}" cy="${y + 1.5}" rx="13" ry="3" fill="#1a1020" opacity=".4"/>`).join(''));
    const rand = put(s, KB.map(k => FORM(k, 'fill="#ffe8b0"')).join(''), { transform: 'translate(1.5 -.4)' });
    const mondrand = put(s, KB.map(k => FORM(k, 'fill="#8a9ad8"')).join(''), { transform: 'translate(-1.1 0)' });
    const kreuze = put(s, KB.map(k => FORM(k)).join(''));
    const holz = put(s, KB.map(k => `<g transform="${k.tf}"><path d="${k.grain}" stroke="#140a06" stroke-width=".9" fill="none" opacity=".75"/><path d="${k.risse}" stroke="#140a06" stroke-width=".9" fill="none" opacity=".8" transform="${k.bt}"/><path d="${k.grain}" stroke="#8a6a48" stroke-width=".6" fill="none" opacity=".5" transform="translate(1.1 0)"/></g>`).join(''));
    const schatten = put(s, '');
    const keile = put(s, KS.map(([x, y, h, w, b]) => `<path d="M${x - 9} ${y + 2}c0 -5 3 -7 6 -6s4 3 3 6ZM${x + 3} ${y + 2}c0 -4 2 -6 5 -5s4 2 4 5ZM${x - 3} ${y + 3}c1 -3 3 -4 5 -3s2 2 2 3Z"/>`).join(''));
    /* Tuch */
    const lein = LG(s, [[0, '#d9d2e2'], [.35, '#f6f2ea'], [.75, '#fffaf0'], [1, '#ffe6b4']], 0), leinD = LG(s, [[0, '#c4bcd2'], [.6, '#e8e2dc'], [1, '#f8eedc']], 0);
    /* Leinentuch über dem Querbalken: zwei Bahnen, jede mit eigenem Fall (Breite, Länge, Schwung, Zahl und Tiefe der Falten, Saum).
       Ortskoordinaten: x = 0 ist die Kreuzmitte, y = 0 die Oberkante des Querbalkens. */
    const BAHN = (sg, [xo, len, flare, n, drift, tilt, tiefe], seed) => { const r = RND(seed); r(); const xi = sg * 4.5, xa = sg * xo, y0 = 2, bi = [xi + drift, len + tilt / 2], bo = [xa + sg * flare + drift, len - tilt / 2];
      const P = Array.from({ length: n + 1 }, (_, q) => { const t = q / n; return [bo[0] + (bi[0] - bo[0]) * t + (q && q < n ? (r() - .5) * 2.4 : 0), bo[1] + (bi[1] - bo[1]) * t + (q && q < n ? (r() - .5) * 3 : 0)]; });
      let d = `M${xi} ${y0}L${xa} ${y0}C${(xa + sg * flare * .15).toFixed(1)} ${(len * .4).toFixed(1)} ${(bo[0] - sg * flare * .2).toFixed(1)} ${(len * .8).toFixed(1)} ${bo[0].toFixed(1)} ${bo[1].toFixed(1)}`;
      for (let q = 1; q <= n; q++) d += `Q${((P[q - 1][0] + P[q][0]) / 2).toFixed(1)} ${((P[q - 1][1] + P[q][1]) / 2 + (q % 2 ? 3.2 : -2.2)).toFixed(1)} ${P[q][0].toFixed(1)} ${P[q][1].toFixed(1)}`;
      d += `C${(bi[0] - drift * .3).toFixed(1)} ${(len * .7).toFixed(1)} ${xi} ${(len * .4).toFixed(1)} ${xi} ${y0}Z`;
      let f = ''; for (let q = 1; q < n; q++) { const tx0 = xi + (xa - xi) * (1 - q / n), c = sg * tiefe * (.6 + r() * .8) * (q % 2 ? 1 : -.6), fd = `M${tx0.toFixed(1)} ${y0 + 1}C${(tx0 + c).toFixed(1)} ${(len * .35).toFixed(1)} ${(P[q][0] - c * .6).toFixed(1)} ${(len * .7).toFixed(1)} ${P[q][0].toFixed(1)} ${(P[q][1] - 1).toFixed(1)}`;
        f += `<path d="${fd}" stroke="#c9bfd6" stroke-width="${(1.2 + r() * .9).toFixed(1)}" fill="none"/><path d="${fd}" stroke="#fff" stroke-width="1" fill="none" opacity=".85" transform="translate(${1.4 * sg} 0)"/>`; }
      const kante = sg > 0 ? `<path d="M${xa} ${y0}C${(xa + flare * .15).toFixed(1)} ${(len * .4).toFixed(1)} ${(bo[0] - flare * .2).toFixed(1)} ${(len * .8).toFixed(1)} ${bo[0].toFixed(1)} ${bo[1].toFixed(1)}" stroke="#ffdc98" stroke-width="1.5" fill="none"/>` : '';
      return `<path d="${d}" fill="${lein}"/>` + f + kante; };
    const TUECHER = [
      [[23, 54, 9, 4, -2, 3, 2], [22, 49, 11, 3, 2, -4, 3]],     /* links etwas länger, rechts drei breite Falten */
      [[22, 51, 7, 4, 1, -2, 2.6], [23, 54, 8, 4, 2, 3, 2.6]],   /* beide Bahnen fast gleich, eng gefältelt */
      [[22, 47, 6, 3, -1, -3, 2.8], [24, 57, 9, 5, 2, 4, 2]]];   /* links kürzer, rechts länger mit feinen Falten */
    const tuch = sv('g', { style: 'transition:opacity 1.4s' }); s.append(tuch); const bahnen = [];
    KS.forEach(([x, y, h], i) => { const [pl, pr] = TUECHER[i], g = put(tuch, `<path d="M${-pl[0] - 3} 4C${-pl[0] * .5} -6 ${pr[0] * .5} -6 ${pr[0] + 3} 4C${pr[0] * .5} 1 ${-pl[0] * .5} 1 ${-pl[0] - 3} 4Z" fill="${leinD}"/>`, { transform: `translate(${KB[i].cx.toFixed(1)} ${KB[i].cy.toFixed(1)}) rotate(${(KS[i][6] * .7).toFixed(1)})` });
      bahnen.push([put(g, BAHN(-1, pl, 11 + i * 5), { style: 'transform-box:fill-box;transform-origin:top center' }), 1.4 + i * .2, i * 1.1], [put(g, BAHN(1, pr, 23 + i * 7), { style: 'transform-box:fill-box;transform-origin:top center' }), 1.8 - i * .2, i * 1.1 + .7]);
      put(g, `<path d="M${-pl[0] - 1} 3C${-pl[0] * .5} -5 ${pr[0] * .5} -5 ${pr[0] + 1} 3C${pr[0] * .5} -1 ${-pl[0] * .5} -1 ${-pl[0] - 1} 3Z" fill="${lein}"/><path d="M${-pl[0] + 1} 1.5C${-pl[0] * .5} -4 ${pr[0] * .5} -4 ${pr[0] - 1} 1.5" stroke="#fff" stroke-width="1.3" fill="none"/>`); });
    if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t += dt; bahnen.forEach(([b, a, ph]) => { b.style.transform = `skewX(${(a * Math.sin(t * 1.1 + ph)).toFixed(2)}deg)`; }); } }); }
    /* Vordergrund: Gras als klare Silhouette, Blumen im Licht */
    const vg = 'M0 230V210C30 204 60 206 90 212S150 220 190 216S260 206 300 210S380 220 420 212V230Z';
    const vorn = sv('path', { d: vg }); s.append(vorn);
    const halme = put(s, (() => { const r = RND(5); r(); let o2 = ''; for (let i = 0; i < 120; i++) { const x = r() * 420, h = 6 + r() * 14, y = 214 + r() * 16; o2 += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(r() * 6 - 3).toFixed(1)} ${(-h * .6).toFixed(1)} ${(r() * 8 - 4).toFixed(1)} ${(-h).toFixed(1)}" stroke-width="1.3" fill="none"/>`; } return o2; })());
    const blumen = put(s, (() => { const r = RND(12); r(); let o2 = ''; for (let i = 0; i < 26; i++) { const x = 8 + r() * 404, y = 212 + r() * 14, c = ['#fff6e0', '#ffd25a', '#ff8fb0', '#c8a8ff'][i % 4], k = .8 + r() * .6;
      o2 += `<path d="M${x.toFixed(1)} ${(y + 10).toFixed(1)}q1 -6 0 -10" stroke="#3a5a2a" stroke-width="1.2" fill="none"/>` + [0, 72, 144, 216, 288].map(a => `<ellipse cx="${(x + 2.4 * k * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(y + 2.4 * k * Math.sin(a * Math.PI / 180)).toFixed(1)}" rx="${(2 * k).toFixed(1)}" ry="${(1.4 * k).toFixed(1)}" fill="${c}" transform="rotate(${a} ${(x + 2.4 * k * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(y + 2.4 * k * Math.sin(a * Math.PI / 180)).toFixed(1)})"/>`).join('') + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.2 * k).toFixed(1)}" fill="#e8a020"/>`; } return o2; })(), { style: 'transition:opacity 1.4s' });
    const vogel = (x, y, k) => `<path d="M${x - 7 * k} ${y - 2 * k}q${4 * k} ${-4 * k} ${7 * k} ${2 * k}q${3 * k} ${-6 * k} ${7 * k} ${-2 * k}" stroke="#3a2a3a" stroke-width="${1.4 * k}" fill="none" stroke-linecap="round"/>`;
    const voegel = put(s, vogel(58, 72, 1.2) + vogel(80, 62, .9) + vogel(346, 34, 1));
    if (!REDUCED) { let t = 0; ctx.add({ tick(dt) { t += dt; voegel.setAttribute('transform', `translate(${(8 * Math.sin(t * .4)).toFixed(1)} ${(3 * Math.sin(t * .9)).toFixed(1)})`); } }); }
    const set = v => { const k = v / 10, e = k * k * (3 - 2 * k);
      himM.setAttribute('opacity', e.toFixed(2)); sterne.setAttribute('opacity', clamp(1 - k * 1.6, 0, 1).toFixed(2)); mond.setAttribute('opacity', clamp(1 - k * 1.3, 0, 1).toFixed(2));
      wolkN.setAttribute('opacity', (1 - e).toFixed(2)); wolkM.setAttribute('opacity', e.toFixed(2));
      sonne.setAttribute('transform', `translate(${SX} ${(206 - 110 * e).toFixed(1)})`); sonne.setAttribute('opacity', clamp(k * 1.4, 0, 1).toFixed(2)); strahlen.setAttribute('opacity', clamp((k - .4) * 1.7, 0, 1).toFixed(2));
      fern.setAttribute('fill', LERPC('#1e2656', '#a79ac4', e)); stadt.setAttribute('fill', LERPC('#161c48', '#8e80ae', e)); fenster.setAttribute('opacity', (1 - e).toFixed(2)); mitte.setAttribute('fill', LERPC('#141b44', '#7c6a98', e));
      felsM.setAttribute('opacity', e.toFixed(2)); wandLicht.setAttribute('opacity', e.toFixed(2)); saum.setAttribute('opacity', e.toFixed(2)); mondsaum.setAttribute('opacity', (1 - e).toFixed(2)); brockenM.setAttribute('opacity', e.toFixed(2)); bueschM.setAttribute('opacity', e.toFixed(2)); geroell.setAttribute('fill', LERPC('#161a40', '#b8a48c', e)); strauch.setAttribute('stroke', LERPC('#0a0e26', '#5a4a3c', e)); trocken.setAttribute('stroke', LERPC('#10143a', '#a89a5c', e)); keile.setAttribute('fill', LERPC('#10142e', '#8a7672', e));
      kreuze.setAttribute('fill', LERPC('#05071a', '#3a2418', e)); rand.setAttribute('opacity', e.toFixed(2)); holz.setAttribute('opacity', e.toFixed(2)); mondrand.setAttribute('opacity', (1 - e).toFixed(2)); schatten.setAttribute('opacity', 0);
      vorn.setAttribute('fill', LERPC('#070a1e', '#2a2034', e)); halme.setAttribute('stroke', LERPC('#0c1028', '#3c3048', e)); voegel.setAttribute('opacity', v >= 9 ? 1 : 0);
      tuch.style.opacity = v === 10 ? 1 : 0; blumen.style.opacity = v >= 8 ? 1 : 0;
      ctx.cap(v === 0 ? 'Karfreitag: Jesus stirbt am Kreuz wie ein Verbrecher, einer von vielen.' : v < 10 ? 'Am dritten Tag, früh am Morgen …' : 'Ostern: Der Tod hat nicht das letzte Wort. Weiße Tücher sind in vielen Kirchen das Zeichen dafür.'); };
    slider(ctx, { label: o.label || 'Ostermorgen', min: 0, max: 10, step: 1, value: 0, fmt: v => v === 0 ? 'Karfreitag' : v === 10 ? 'Ostern' : '…', on: set }); set(0);
    return s;
  },
});