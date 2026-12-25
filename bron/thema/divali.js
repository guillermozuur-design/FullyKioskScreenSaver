/* --- Thema divali: de klok ligt in een grote rangoli, met diya-lampjes en goudsbloemen --- */
Object.assign(THEMA.divali, {
  decor() {
    const goud = '#c0934a', oranje = '#c9702f', magenta = '#a83f74', roze = '#c4688f', klei = '#a35f3a', mos = '#5f7d4e', vlam = '#e6b159', teal = '#3f7d7d';
    let s = '';
    // de rand: een afgeronde rechthoekige lus op gelijke afstanden, met de richting naar buiten
    const A = 566, B = 300, M = 160, e = 2 / 3.4, ruw = [];
    for (let i = 0; i <= 1440; i++) { const a = i / 1440 * 6.283185 - 1.570796, c = Math.cos(a), q = Math.sin(a); ruw.push([A * Math.sign(c) * Math.pow(Math.abs(c), e), M + B * Math.sign(q) * Math.pow(Math.abs(q), e)]); }
    const som = [0]; for (let i = 1; i <= 1440; i++) som.push(som[i - 1] + Math.hypot(ruw[i][0] - ruw[i - 1][0], ruw[i][1] - ruw[i - 1][1]));
    const rand = u => { const w = (u % 1 + 1) % 1 * som[1440]; let i = 1; while (som[i] < w) i++; const p = ruw[i - 1], q = ruw[i], v = (w - som[i - 1]) / (som[i] - som[i - 1] || 1), h = Math.atan2(q[1] - p[1], q[0] - p[0]); return [p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v, h]; };
    // onder de melding blijft de rand open, daar staan de lampjes; alles per soort in een pad, dat scheelt veel tekst
    let open = .5; while (rand(open)[0] < 364) open -= .0005;
    const stuk = v => rand(1 - open + v * 2 * open);
    const zet = (aantal, af, start, vorm) => reeks(aantal, i => { const p = stuk((i + start) / aantal), c = Math.cos(p[2]), q = Math.sin(p[2]); return vorm.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => { const X = +a, Y = +b - af; return r1(p[0] + X * c - Y * q) + ' ' + r1(p[1] + X * q + Y * c); }); });
    const lus = af => 'M' + Array.from({ length: 121 }, (_, i) => { const p = stuk(i / 120); return r1(p[0] + Math.sin(p[2]) * af) + ' ' + r1(p[1] - Math.cos(p[2]) * af); }).join('L');
    const blad = (b, h) => `M0 0C${-b} ${r1(-h * .3)} ${r1(-b * .8)} ${r1(-h * .75)} 0 ${-h}C${r1(b * .8)} ${r1(-h * .75)} ${b} ${r1(-h * .3)} 0 0Z`;
    const N = 31, stippen = (aantal, af, start, k, w) => lijn(zet(aantal, af, start, 'M0 0L0.1 0'), k, w);
    s += vlak(zet(N, 5, .75, blad(12, 26)), '#000', magenta, 2.4) + lijn(zet(N, 5, .75, 'M0 -4L0 -15'), roze, 2) + vlak(zet(N, 5, .25, blad(9, 20)), '#000', oranje, 2.4) + stippen(N, 14, .25, goud, 4)
      + lijn(lus(3), goud, 2.6) + lijn(lus(-9), '#7a4a26', 1.8) + stippen(N * 2, -3, .5, goud, 5.2) + stippen(N * 2, -3, .02, teal, 3.6)
      + lijn(zet(N * 2, -9, .5, 'M-19.6 0Q0 17 19.6 0'), magenta, 2.2) + stippen(N * 2, -23.5, .5, oranje, 4.4);

    // goudsbloem: drie kransen gekartelde blaadjes
    const krans = (r, k, d) => { let p = ''; for (let i = 0; i <= k; i++) { const a = (i + d) / k * 6.2832, c = [r * Math.cos(a), r * Math.sin(a)]; p += i ? `A${r1(r * 3.3 / k)} ${r1(r * 3.3 / k)} 0 0 1 ${r1(c[0])} ${r1(c[1])}` : `M${r1(c[0])} ${r1(c[1])}`; } return p + 'Z'; };
    const bloemVol = (r, a, b) => vlak(krans(r, 11, 0), '#000', a, 2.2) + lijn(krans(r * .64, 8, .4), b, 1.9) + lijn(krans(r * .3, 5, .2), a, 1.8);
    const mango = l => vlak(`M0 0C-9 ${r1(l * .35)} -6 ${r1(l * .75)} 0 ${l}C6 ${r1(l * .75)} 9 ${r1(l * .35)} 0 0Z`, '#000', mos, 2.2) + lijn(`M0 3V${r1(l * .82)}`, mos, 1.5);
    // elke soort bloem staat er een keer in, de rest verwijst ernaar
    s += '<defs>' + [[17, 0], [12.5, 0], [12.5, 1]].map((q, i) => `<g id="dv${i}">${bloemVol(q[0], q[1] ? goud : oranje, q[1] ? oranje : goud)}</g>`).join('') + `<g id="dvm">${mango(27)}</g></defs>`;
    const bloem = i => `<use href="#dv${i}"/>`;
    [0, 1].forEach(i => { const p = stuk(i); s += op(p[0], p[1], bloem(0)); });
    // slinger van bloemen, mangoblad ertussen, in drie bogen onder de bovenrand
    [-1, 0, 1].forEach(z => {
      const w = 148, q = v => [z * 300 + v * w, -104 + 40 * (1 - v * v) + Math.abs(z * 300 + v * w) * .012];
      const heel = 13;
      for (let i = 0; i < heel - 1; i++) { const p = q((i + .5) / (heel - 1) * 2 - 1); if (i % 2) s += op(p[0], p[1] + 6, '<use href="#dvm"/>', -((i + .5) / (heel - 1) * 2 - 1) * 14); }
      for (let i = 0; i < heel; i++) { const p = q(i / (heel - 1) * 2 - 1), eind = i === 0 || i === heel - 1; if (z > -1 && i === 0) continue; s += op(p[0], p[1], bloem(eind ? 0 : 1 + i % 2), i * 25); }
    });

    // diya: schaaltje van klei met tuit, kartelrand en vlam
    const diya = (x, y, sch, fase, versier) => op(x, y,
      vlak('M-62 -34C-56 -6 -30 0 0 0C34 0 58 -10 78 -40C60 -36 40 -30 0 -30C-32 -30 -50 -32 -62 -34Z', '#000', klei, 3)
      + vlak('M-62 -34C-50 -46 -24 -48 4 -47C36 -46 60 -48 78 -40C62 -32 40 -28 0 -28C-34 -28 -52 -30 -62 -34Z', '#000', goud, 2.8)
      + lijn('M-46 -36C-20 -42 30 -42 58 -40', '#6b4527', 2)
      + (versier ? lijn('M-50 -21Q-42 -12 -34 -19Q-25 -9 -15 -17Q-6 -7 4 -17Q14 -8 24 -18Q34 -11 42 -21Q50 -15 57 -26', magenta, 2.3) + [-41, -24, -5, 14, 33, 49].map((q, i) => stip(q, [-23, -21, -20, -21, -23, -27][i], 2, goud)).join('') + vlak('M-20 0H22L27 8H-25Z', '#000', klei, 2.6) : '')
      + lijn('M34 -40L66 -45', '#8b7a5c', 3)
      + op(66, -44, leef(`z 4 ${4 + fase * 2} ${fase}`, leef(`g .62 ${3.4 + fase * 2} ${fase}`, vlak('M0 2C-14 -4 -15 -22 -6 -36C-3 -42 -1 -50 1 -58C5 -46 15 -34 14 -18C13 -6 8 0 0 2Z', oranje) + vlak('M0 0C-8 -4 -9 -16 -3 -26C0 -31 1 -35 2 -40C5 -30 9 -22 8 -13C7 -5 4 -1 0 0Z', vlam))))
      , 0, sch);
    // twee grote in de onderhoeken, een rij kleine in de opening onder de melding
    s += diya(-440, 384, 1, .1, 1) + op(440, 384, op(0, 0, diya(0, 0, 1, .6, 1)).replace('scale(1)', 'scale(-1 1)'));
    [[-275, .3], [-165, .8], [-55, .5], [55, .05], [165, .7], [275, .35]].forEach(q => { const p = [q[0], 492]; s += op(p[0], p[1], op(0, 0, diya(0, 0, .5, q[1])).replace('scale(1)', q[0] < 0 ? 'scale(-1 1)' : 'scale(1)')); });
    // kleine rangoli-bloemen onder en naast de grote lampjes
    const roosVol = (r, k1, k2) => reeks(8, i => op(0, 0, vlak(blad(r1(r * .3), r), '#000', i % 2 ? k1 : k2, 2.2), i * 45)) + `<circle r="${r1(r * .3)}" fill="#000" stroke="${goud}" stroke-width="2.2"/>` + stip(0, 0, 2.6, goud) + reeks(8, i => { const a = (i + .5) * .7854; return stip(Math.cos(a) * r * 1.02, Math.sin(a) * r * 1.02, 2, teal); });
    s += `<defs><g id="dvr0">${roosVol(40, magenta, oranje)}</g><g id="dvr1">${roosVol(40, oranje, magenta)}</g></defs>`;
    const roos = (x, y, r, i) => op(x, y, `<use href="#dvr${i}"/>`, 0, r / 40);
    s += roos(-458, 246, 38, 0) + roos(458, 246, 38, 1)
      + roos(-562, -142, 42, 1) + roos(562, -142, 42, 0) + roos(-562, 452, 42, 0) + roos(562, 452, 42, 1);
    return s;
  },
  lucht(x, s) {                                // vonkjes stijgen langzaam op, zoals boven kaarsvlammen
    const m = Math.min(s.b, s.h) / 800;
    for (let i = 0; i < 38; i++) {
      const f = s.t / 1000 / (17 + i % 7 * 3) + i * .618, n = Math.floor(f), u = f - n;
      const px = (.02 + .96 * toeval(i * 17 + n * 3)) * s.b + Math.sin(u * 9 + i) * 14 * m, py = (1.02 - u * (.5 + .55 * toeval(i + 60))) * s.h, r = (1.1 + toeval(i + 30) * 1.7) * m;
      x.globalAlpha = .75 * Math.sin(u * Math.PI) * (.65 + .35 * Math.sin(s.t / 500 + i * 3)) * vrij(px, py, 6);
      if (x.globalAlpha < .02) continue;
      x.fillStyle = [GOUD, ORANJE, '#c4688f'][i % 3]; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
    }
  }
});
