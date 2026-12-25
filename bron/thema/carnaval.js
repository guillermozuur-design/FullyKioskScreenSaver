/* --- Thema carnaval: masker met pluimen, krullende serpentines, narrenkap, toeter --- */
Object.assign(THEMA.carnaval, {
  decor() {
    const rood = '#b9483d', geel = '#cf9f45', groen = '#4f8a5b', dr = '#34110e', dg = '#33260d', dgr = '#10261a', wit = '#b9b2a3';
    // serpentine: lint in lussen langs een lijn; f(t) geeft de plek, t 0 tot 1
    const slang = (f, lussen, r, k, kd) => {
      let voor = '', achter = ''; const P = t => { const q = f(t), a = t * lussen * 6.283, w = r * (1 - .35 * t); return [q[0] + Math.cos(a) * w, q[1] + Math.sin(a) * w * .42]; }, n = lussen * 14;
      let was = null;
      for (let i = 0; i < n; i++) { const a = P(i / n), b = P((i + 1) / n), v = Math.sin((i + .5) / n * lussen * 6.283) > 0, d = (was === v ? '' : `M${r1(a[0])} ${r1(a[1])}`) + `L${r1(b[0])} ${r1(b[1])}`; if (v) voor += d; else achter += d; was = v; }
      return lijn(achter, kd, 6) + lijn(voor, k, 7);
    };
    const pluim = (hoek, l, k, kd, fase) => {
      let a = '', b = '';
      for (let i = 2; i < 24; i++) { const t = i / 24, y = -l * t, x = 16 * t * t, w = 22 * Math.sin(Math.PI * Math.pow(t, .7)) + 3; const d = `M${r1(x)} ${r1(y)}q${r1(-w * .5)} -3 ${r1(-w)} ${r1(6 - 16 * t)}M${r1(x)} ${r1(y)}q${r1(w * .5)} -3 ${r1(w)} ${r1(8 - 12 * t)}`; if (i % 2) a += d; else b += d; }
      return op(0, 0, leef(`z 1.6 9 ${fase}`, lijn(a, kd, 2.6) + lijn(b, k, 2.4) + lijn(`M0 0Q0 ${r1(-l * .6)} 16 ${-l}`, wit, 1.8)), hoek);
    };
    const masker = () => {
      const om = 'M0-26C-34-50-96-54-132-34-138 6-112 48-66 50-34 50-16 32 0 18 16 32 34 50 66 50 112 48 138 6 132-34 96-54 34-50 0-26Z';
      const half = 'M0-26C-34-50-96-54-132-34-138 6-112 48-66 50-34 50-16 32 0 18Z';
      return vlak(half, dr) + `<g transform="scale(-1 1)">${vlak(half, dgr)}</g>` + lijn('M0-26V18', geel, 2.6)
        + lijn('M-120-22C-126 4-104 36-66 38-42 38-24 26-10 12M-118-26C-90-42-40-36-10-20', rood, 2) + lijn('M120-22C126 4 104 36 66 38 42 38 24 26 10 12M118-26C90-42 40-36 10-20', groen, 2)
        + [-1, 1].map(z => `<g transform="scale(${z} 1)">` + vlak('M-98-4C-84-26-46-24-28 4-46 18-84 18-98-4Z', '#000', geel, 3) + lijn('M-104-12C-88-34-46-34-24-8', geel, 1.8) + reeks(5, i => stip(-92 + i * 14, 21 + Math.sin(i / 4 * 3.1) * 8, 2.2, geel)) + '</g>').join('')
        + vlak(om, 'none', geel, 3.4) + reeks(9, i => { const a = (i - 4) * 29, y = -39 - 9 * Math.sin(Math.abs(i - 4) / 4 * 3.1) + (i === 4 ? 14 : 0); return i === 4 ? vlak('M0-36l9 11-9 11-9-11z', '#000', geel, 2.6) : stip(a, y, 2.6, geel); });
    };
    const bel = (x, y, fase, h) => op(x, y, leef(`z 12 5 ${fase}`, lijn('M0-4V4', geel, 3) + `<circle cy="14" r="11" fill="${dg}" stroke="${GOUD}" stroke-width="3"/>` + lijn('M-10 12H10M0 16V24', GOUD, 2.4) + stip(0, 16, 2.6, GOUD)), h);
    const kap = () => vlak('M-58 0C-60-40-52-70-30-96-60-124-112-112-126-58-140-84-146-160-64-172-20-176 10-140 0-90Z', dr, rood, 3.4)
      + vlak('M58 0C60-40 52-70 30-96 60-124 112-112 126-58 140-84 146-160 64-172 20-176-10-140 0-90Z', dgr, groen, 3.4)
      + vlak('M-34 0C-44-60-34-110 0-150 34-110 44-60 34 0Z', dg, geel, 3.4) + lijn('M0-118l9 13-9 13-9-13zM0-82l9 13-9 13-9-13zM0-46l9 13-9 13-9-13z', geel, 2.2)
      + lijn('M-64-150C-90-150-112-130-118-100M64-150C90-150 112-130 118-100', '#7a5f30', 2)
      + bel(-126, -56, 0) + bel(126, -56, .4) + bel(0, -156, .7, 180)
      + reeks(6, i => { const x = -70 + i * 28; return vlak(`M${x - 14} 0H${x + 14}L${x} 40Z`, [dr, dg, dgr][i % 3], [rood, geel, groen][i % 3], 3) + stip(x, 45, 4, GOUD); }) + vlak('M-86-10Q0 4 86-10V4Q0 18-86 4Z', '#000', geel, 3);
    // toeter: gestreepte kegel met mondstuk en franje
    const toeter = () => vlak('M0-7L150-44Q160 0 150 44L0 7Z', '#000') + [[30, dr], [62, dg], [94, dgr], [126, dr]].map(q => { const w = 16, a = q[0], b = q[0] + w, h = v => r1(7 + v * .247); return vlak(`M${a} ${-h(a)}Q${a + 5} 0 ${a} ${h(a)}L${b} ${h(b)}Q${b + 5} 0 ${b} ${-h(b)}Z`, q[1], [rood, geel, groen][[dr, dg, dgr].indexOf(q[1])], 2.6); }).join('')
      + vlak('M0-7L150-44Q160 0 150 44L0 7Z', 'none', wit, 3) + `<ellipse cx="151" rx="10" ry="44" fill="#000" stroke="${geel}" stroke-width="3.2"/>` + vlak('M0-8H-26Q-34-14-38-9V9Q-34 14-26 8H0Z', dg, geel, 3);
    const snip = (x, y, h, i) => op(x, y, leef(`d 4 6 ${7 + i % 4} ${r1(i * 3.3 % 10) / 10}`, i % 3 === 2 ? `<circle r="4.5" fill="none" stroke="${[rood, geel, groen][i % 3]}" stroke-width="2.6"/>` : `<rect x="-6" y="-3" width="12" height="6" fill="${[rood, geel, groen][(i >> 1) % 3]}" opacity=".8"/>`), h);
    let s = '';
    s += slang(t => [-188 - t * 384, -150 + 70 * Math.sin(t * 3.4) - t * 10], 9, 26, geel, '#6b5021') + slang(t => [188 + t * 384, -150 + 70 * Math.sin(t * 3.4) - t * 10], 9, 26, rood, '#5e231d');
    s += [[-70, 132, 0], [70, 132, 2], [-50, 116, 1], [50, 116, 1], [-30, 96, 2], [30, 96, 0], [-10, 86, 0], [10, 86, 2]].map((q, i) => op(q[0] * .7, -92, pluim(q[0], q[1], [rood, geel, groen][q[2]], ['#5e231d', '#6b5021', '#274a31'][q[2]], i * .13))).join('');
    s += op(0, -70, leef('z .8 12 .2', masker()));
    s += op(-478, 432, kap(), -5, .92);
    s += op(392, 462, leef('z 1.5 8 0', toeter()), -38, 1.05) + slang(t => [530 + 40 * t, 318 - 130 * t], 5, 20, groen, '#274a31') + slang(t => [512 - 100 * t, 312 - 80 * t], 4, 17, geel, '#6b5021') + slang(t => [560 + 14 * t, 372 + 110 * t], 5, 19, rood, '#5e231d');
    [[470, 250, 20], [440, 300, 70], [500, 220, -20], [590, 300, 40], [400, 280, 10], [380, 220, -30], [575, 170, 15], [548, 120, 60], [585, 70, -15], [480, 470, 30], [520, 440, 80], [-585, 90, 20], [-548, 40, -40], [-575, 160, 60], [-540, 200, 10], [-560, -20, 30], [560, 10, -30]].forEach((q, i) => { s += snip(q[0], q[1], q[2], i); });
    return s;
  },
  // confetti die kantelend omlaag dwarrelt
  lucht(x, s) {
    const m = Math.min(s.b, s.h) / 800, k = ['#a8443a', '#b98d3c', '#467a51', '#8d877a'];
    for (let i = 0; i < 36; i++) {
      const f = s.t / 1000 / (22 + i % 7 * 3) + i * .618, n = Math.floor(f), q = f - n, z = i * 19 + n * 7;
      const px = (toeval(z) + Math.sin(q * 9 + i) * .018) * s.b, py = (q * 1.1 - .05) * s.h, a = .75 * vrij(px, py, 10);
      if (a < .02) continue;
      x.save(); x.translate(px, py); x.rotate(i + s.t / 6000 * (i % 2 ? 1 : -1)); x.scale(m, m * Math.cos(s.t / 1400 + i * 1.3)); x.globalAlpha = a; x.fillStyle = k[i % 4];
      if (i % 3) x.fillRect(-5, -3, 10, 6); else { x.beginPath(); x.arc(0, 0, 4, 0, 7); x.fill(); }
      x.restore();
    }
  }
});
