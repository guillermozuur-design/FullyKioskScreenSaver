/* --- Thema vrouwen: krans van mimosa in de vorm van het vrouwensymbool, tulpenveld dat naar de hoeken oploopt --- */
Object.assign(THEMA.vrouwen, {
  decor() {
    const paars = '#7f63a8', dp = '#1d1429', wit = '#b9b3a6', geel = '#c9a03f', dgeel = '#7d6223', groen = '#4f7a57', dgr = '#2b4532';
    // mimosatak: stengel met gevederd blad en donzige bolletjes; groeit langs +x, lengte l
    const mimosa = (l, z, bocht, dicht) => {
      let s = '', veer = '', steel = '', bol = '', dons = '', n = z;
      const P = t => [l * t, bocht * Math.sin(t * 2.6)];
      steel = 'M0 0' + reeks(12, i => { const p = P((i + 1) / 12); return `L${r1(p[0])} ${r1(p[1])}`; });
      for (let i = 1; i < 7; i++) {
        const t = i / 7.4, p = P(t), k = i % 2 ? 1 : -1, a = k * (.75 + toeval(n++) * .3), w = l * .24 * (1.15 - t * .7), c = Math.cos(a), g = Math.sin(a);
        steel += `M${r1(p[0])} ${r1(p[1])}l${r1(c * w)} ${r1(g * w)}`;
        for (let j = 2; j < 10; j++) { const q = j / 10 * w, h = 9 * Math.sin(j / 10 * 2.9) + 2; [-1, 1].forEach(m => { veer += `M${r1(p[0] + c * q)} ${r1(p[1] + g * q)}l${r1(Math.cos(a + m * 1) * h)} ${r1(Math.sin(a + m * 1) * h)}`; }); }
        // trosje aan de andere kant: dicht opeen, naar de punt smaller
        const b = -k * (.55 + toeval(n++) * .35), tl = w * .95, ex = p[0] + Math.cos(b) * tl, ey = p[1] + Math.sin(b) * tl;
        steel += `M${r1(p[0])} ${r1(p[1])}L${r1(ex)} ${r1(ey)}`;
        for (let j = 0; j < 11; j++) { const q = .2 + j / 10 * .85, dw = (j % 3 - 1) * 8.5 * (1.15 - q * .7) + toeval(n++) * 3 - 1.5, r = 4.3 + toeval(n++) * 1.7, x = p[0] + Math.cos(b) * tl * q - Math.sin(b) * dw, y = p[1] + Math.sin(b) * tl * q + Math.cos(b) * dw; bol += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${['#c9a03f', '#9c7a2a', '#b58f36'][j % 3]}" stroke="#000" stroke-width="1"/>`; dons += `M${r1(x - 1.2)} ${r1(y - 1.4)}h.1`; }
      }
      const e = P(1); for (let j = 0; j < 5; j++) bol += stip(e[0] + toeval(n++) * 14 - 8, e[1] + toeval(n++) * 16 - 8, 4 + j % 2, geel);
      return lijn(veer, dgr, 2) + lijn(steel, groen, 2.6) + bol + lijn(dons, '#e2c67c', 2);
    };
    const tulp = (k, v, open) => { const o = open || 0; return vlak(`M0 2C-26 4-36-22-${30 + o}-62-20-54-12-46-8-38L8-38C12-46 20-54 ${30 + o}-62 36-22 26 4 0 2Z`, v, k, 2.8) + vlak('M0 2C-20-6-24-40 0-68 24-40 20-6 0 2Z', v, k, 2.8) + lijn('M0-8V-44M-22-14Q-27-32-25-46M22-14Q27-32 25-46', k, 1.6); };
    const tk = [[paars, dp], [wit, '#171614'], [geel, '#241b09'], ['#a48fc0', '#1b1526']];
    const steelTulp = (x, voet, h, kl, helling, sch, i) => {
      const dx = helling * h, k = tk[kl], q = sch;
      return lijn(`M${x} ${voet}Q${r1(x + dx * .2)} ${r1(voet - h * .5)} ${r1(x + dx)} ${r1(voet - h)}`, groen, 3.6)
        + vlak(`M${x} ${voet}C${r1(x - 26 * q)} ${r1(voet - h * .3)} ${r1(x - 24 * q)} ${r1(voet - h * .6)} ${r1(x - 34 * q)} ${r1(voet - h * .78)}C${r1(x - 6 * q)} ${r1(voet - h * .6)} ${r1(x + 2)} ${r1(voet - h * .3)} ${x} ${voet}Z`, '#0b130e', i % 2 ? groen : '#3d6146', 2.6)
        + vlak(`M${x} ${voet}C${r1(x + 24 * q)} ${r1(voet - h * .25)} ${r1(x + 20 * q)} ${r1(voet - h * .4)} ${r1(x + 32 * q)} ${r1(voet - h * .58)}C${r1(x + 4 * q)} ${r1(voet - h * .45)} ${r1(x - 2)} ${r1(voet - h * .2)} ${x} ${voet}Z`, '#0b130e', '#3d6146', 2.6)
        + op(x + dx, voet - h, leef(`z 3 ${9 + i % 4} ${r1(i * 3.1 % 10) / 10}`, tulp(k[0], k[1], i % 3 * 3)), helling * 40, sch);
    };
    let s = '';
    // symbool: dunne ring en kruis, met mimosa eromheen
    s += `<circle cy="-130" r="48" fill="none" stroke="${paars}" stroke-width="4"/>` + lijn('M0-82V-20M-24-50H24', paars, 4);
    s += op(-4, -82, leef('z 1.2 12 0', mimosa(256, 3, -22)), 184) + op(4, -82, `<g transform="scale(1 -1)">` + leef('z 1.2 12 .5', mimosa(256, 9, -22)) + '</g>', -4);
    s += op(-596, -112, leef('z 1 13 .3', mimosa(268, 21, 14)), 3) + op(596, -112, `<g transform="scale(-1 1)">` + leef('z 1 13 .8', mimosa(268, 33, 14)) + '</g>', -3);
    [-1, 1].forEach(z => {
      [[572, 222, 0, .03, .88], [388, 122, 1, -.05, .8], [540, 170, 2, .06, .84], [438, 176, 3, -.08, .9], [490, 226, 0, -.02, 1.02], [562, 100, 1, .06, .76], [418, 84, 2, -.12, .7], [500, 124, z > 0 ? 1 : 3, .05, .86]].forEach((t, i) => { s += steelTulp(z * (t[0] - (t[1] > 200 && i === 0 ? 14 : 0)), 496, t[1], (t[2] + (z > 0 ? 1 : 0)) % 4, z * t[3], t[4], i + (z > 0 ? 3 : 0)); });
    });
    // laag gras en knoppen in het midden
    s += lijn(reeks(110, i => { const x = -345 + i * 6.3 + toeval(i) * 5, h = 10 + 20 * Math.pow(Math.abs(x) / 345, 2) + toeval(i + 9) * 14; return `M${r1(x)} 497q${r1((toeval(i + 3) - .5) * 8)} ${r1(-h * .6)} ${r1((toeval(i + 5) - .5) * 18)} ${r1(-h)}`; }), dgr, 2.2);
    [[-318, 34, 1], [-262, 24, 0], [-196, 30, 2], [-122, 20, 3], [-44, 27, 1], [36, 21, 0], [112, 29, 2], [178, 20, 1], [250, 30, 3], [316, 36, 0]].forEach((b, i) => { const k = tk[b[2]]; s += lijn(`M${b[0]} 497V${497 - b[1]}`, groen, 2.6) + op(b[0], 497 - b[1], leef(`z 5 ${7 + i % 4} ${r1(i * 3.3 % 10) / 10}`, vlak('M0 2C-12 0-15-14-11-27L-4-19 0-30 4-19 11-27C15-14 12 0 0 2Z', k[1], k[0], 2.4)), i % 2 ? 6 : -6); });
    return s;
  },
  // stuifmeel dat opstijgt en zacht oplicht
  lucht(x, s) {
    const m = Math.min(s.b, s.h) / 800;
    for (let i = 0; i < 40; i++) {
      const f = s.t / 1000 / (26 + i % 7 * 4) + i * .618, n = Math.floor(f), q = f - n, z = i * 23 + n * 3;
      const px = (toeval(z) + Math.sin(q * 7 + i) * .03) * s.b, py = (1.02 - q * .95) * s.h, r = (1.2 + toeval(z + .3) * 2) * m, a = .75 * Math.sin(q * 3.14) * vrij(px, py, 8);
      if (a < .02) continue;
      x.globalAlpha = a; x.fillStyle = ['#c9a03f', '#8f78b4', '#a9a596'][i % 3]; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
    }
  }
});
