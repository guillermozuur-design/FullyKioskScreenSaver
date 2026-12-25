/* --- Thema hemelvaart: dauwtrappen op de dijk: fiets in het natte gras, opkomende zon, wolken en zwaluwen --- */
Object.assign(THEMA.hemelvaart, {
  decor() {
    const BL = '#7d9bb0', BLD = '#465c6b', G1 = '#54785a', G2 = '#2f4a38', ZON = '#c99a4c', ZOND = '#7d6236', STAAL = '#93a3ad';
    const rond = (x, y, r, k, w, v) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${v || 'none'}" stroke="${k}" stroke-width="${w}"/>`;
    const grond = x => 475 + 7 * Math.sin(x / 150) - 5 * Math.cos(x / 67);
    // wolk met lichte rand, schaduwkrullen en goud onderaan
    const wolk = (goud) => vlak('M-92 0C-124 0 -126 -34 -96 -37C-98 -64 -62 -76 -44 -57C-32 -96 28 -98 38 -61C58 -78 92 -64 86 -37C120 -38 122 0 90 0Z', '#000', BL, 2.8)
      + lijn('M-44 -57Q-34 -52 -30 -42M38 -61Q26 -56 24 -46M-80 -22Q-70 -30 -58 -24M58 -22Q70 -30 80 -20M-14 -72Q0 -80 14 -72', BLD, 2.2) + lijn(goud ? 'M-84 -9H-20M-6 -9H40M56 -9H80' : 'M-74 -9H-30M10 -9H64', goud ? ZOND : BLD, 2.4);
    const zwaluw = vlak('M-7 -5C-16 -17 -30 -23 -52 -19C-33 -13 -20 -4 -9 8C-8 16 -10 22 -19 40C-9 33 -4 27 0 20C4 27 9 33 19 40C10 22 8 16 9 8C20 -4 33 -13 52 -19C30 -23 16 -17 7 -5C6 -15 3 -19 0 -21C-3 -19 -6 -15 -7 -5Z', '#0b1014', BL, 2.4) + lijn('M-3 -12Q0 -8 3 -12', '#a8694f', 2.6) + lijn('M-14 -8Q-26 -15 -36 -16M14 -8Q26 -15 36 -16', BLD, 1.4);
    const fiets = () => {
      let s = '';
      [-72, 76].forEach((x, i) => {
        s += rond(x, -52, 50, STAAL, 3.4) + rond(x, -52, 45, BLD, 1.4) + lijn(reeks(14, j => { const a = j * Math.PI / 7 + .1, b = a + (j % 2 ? .35 : -.35); return `M${r1(x + 5 * Math.cos(b))} ${r1(-52 + 5 * Math.sin(b))}L${r1(x + 45 * Math.cos(a))} ${r1(-52 + 45 * Math.sin(a))}`; }), BLD, 1.3) + rond(x, -52, 5, STAAL, 2.6, '#000');
        s += i ? lijn('M34 -88A56 56 0 0 1 127 -75', BL, 3.6) : lijn('M-128 -42A57 57 0 0 1 -26 -86', BL, 3.6);
      });
      s += lijn('M-72 -52L-34 -112M-72 -52L-12 -46', BL, 3.4) + vlak('M-76 -62C-56 -64 -30 -62 -14 -60C4 -58 4 -34 -14 -33C-32 -34 -56 -42 -76 -42C-88 -44 -88 -60 -76 -62Z', '#05080a', BL, 3) + lijn('M-12 -46L-38 -126', BL, 4.6);
      s += lijn('M51 -112C40 -62 14 -48 -10 -46M49 -122C34 -76 2 -70 -28 -90', BL, 4.6) + lijn('M46 -132L55 -98C58 -80 66 -64 76 -52', BL, 4.6);
      s += lijn('M45 -130L42 -146C38 -156 26 -152 12 -144', STAAL, 3.6) + lijn('M22 -150L10 -143', '#8a6b4a', 7) + vlak('M-60 -132C-50 -140 -30 -136 -16 -131C-24 -126 -36 -126 -42 -122C-54 -120 -62 -126 -60 -132Z', '#1a130c', '#8a6b4a', 3);
      s += lijn('M-118 -110H-44M-112 -110L-74 -56M-92 -110L-72 -56', STAAL, 3) + rond(-11, -46, 7, STAAL, 2.6, '#000') + lijn('M-11 -46L4 -22M-3 -21H12', STAAL, 3.6);
      // mandje met veldbloemen
      s += [[60, -168, -14], [74, -174, 0], [90, -166, 16]].map((q, i) => lijn(`M${74 + (i - 1) * 6} -140L${q[0]} ${q[1]}`, G1, 2) + reeks(6, j => stip(q[0] + 5 * Math.cos(j * 1.047), q[1] + 5 * Math.sin(j * 1.047), 2.9, i === 1 ? '#b9b4a6' : '#8f9fc0')) + stip(q[0], q[1], 2.8, ZON)).join('') + lijn('M66 -146L52 -158M84 -146L100 -156', G1, 2.4);
      s += vlak('M54 -148H98L91 -114H60Z', '#0e0a06', '#8a6b4a', 2.8) + lijn('M57 -137H96M59 -126H93M68 -148L70 -114M84 -148L81 -114', '#5c4a38', 1.8);
      return s;
    };
    const vogel = (x, y, h, sch, f) => op(x, y, leef(`d 14 7 ${11 + f * 6} ${f}`, op(0, 0, zwaluw, h, sch)));
    let s = '';
    // zon half boven de dijk
    const zx = -466, zy = 470;
    // straal van r tot q, ingekort waar hij de tekst of de rand zou raken
    const straal = (a, r, q) => { while (q > r && (zx + q * Math.cos(a) < -604 || (zx + q * Math.cos(a) > -362 && zy - q * Math.sin(a) < 385))) q -= 4; return q - r < 8 ? '' : `M${r1(zx + r * Math.cos(a))} ${r1(zy - r * Math.sin(a))}L${r1(zx + q * Math.cos(a))} ${r1(zy - q * Math.sin(a))}`; };
    s += lijn(reeks(19, i => { const a = Math.PI * (i + .5) / 19; return straal(a, 86, 100) + (i % 2 ? '' : straal(a, 112, 160)); }), ZOND, 3);
    s += reeks(19, i => { const d = straal(Math.PI * (i + .5) / 19, i % 2 ? 112 : 172, i % 2 ? 134 : 200 + 22 * (i % 4 ? 1 : 0)); return d && leef(`g .1 8 ${r1(i * 3 % 10) / 10}`, lijn(d, i % 2 ? ZON : ZOND, 2.6)); });
    s += vlak(`M${zx - 70} ${zy}A70 70 0 0 1 ${zx + 70} ${zy}Z`, '#1c1408') + lijn(`M${zx - 70} ${zy}A70 70 0 0 1 ${zx + 70} ${zy}`, ZON, 3.4) + lijn(`M${zx - 54} ${zy}A54 54 0 0 1 ${zx + 54} ${zy}M${zx - 37} ${zy}A37 37 0 0 1 ${zx + 37} ${zy}`, ZOND, 2.4);
    s += op(-546, 432, leef('d 10 0 40 .2', op(0, 0, wolk(1), 0, .42))) + op(-392, 448, leef('d 8 0 34 .7', op(0, 0, wolk(1), 0, .34)));
    // wolken en zwaluwen boven de klok
    [[-474, -74, .98, .1, 1], [-334, -112, .7, .5, 0], [474, -84, 1, .8, 1], [318, -52, .62, .3, 1], [150, -140, .5, .6, 0]].forEach(q => { s += op(q[0], q[1], leef(`d 13 3 ${36 + q[2] * 12} ${q[3]}`, op(0, 0, wolk(q[4]), 0, q[2]))); });
    s += vogel(-196, -78, 22, .8, .1) + vogel(-78, -112, 14, 1.05, .5) + vogel(34, -80, 28, .72, .8) + vogel(222, -96, 8, .62, .3) + vogel(554, 60, -24, .7, .6) + vogel(-560, 96, 30, .62, .9);
    // verte: rij populieren en een kerktorentje
    s += [136, 160, 187, 216].map((x, i) => op(x, grond(x), vlak(`M0 0V-8C-11 -14 -9 ${-38 - i % 2 * 6} 0 ${-50 - i % 2 * 6}C9 ${-38 - i % 2 * 6} 11 -14 0 -8Z`, '#040708', '#456573', 2.2))).join('');
    s += op(-170, grond(-170), vlak('M8 0V-20L16 -33H62L70 -20V0Z', '#040708', '#456573', 2.2) + lijn('M8 -20H70M24 -5V-13M38 -5V-13M52 -5V-13', '#456573', 1.8) + vlak('M-10 0V-34L0 -54L10 -34V0ZM-10 -34H10', '#040708', '#456573', 2.2) + stip(0, -25, 2.6, ZOND));
    s += op(474, 480, fiets(), 0, '-1 1');
    // gras over de hele breedte, hoog in de hoeken en laag onder de melding, met dauw op de toppen
    let d1 = '', d2 = '', n = 3;
    for (let x = -606; x <= 606; x += 5) {
      const rand = Math.min(1, Math.max(0, (Math.abs(x) - 250) / 250)), h = 9 + 13 * toeval(n) + rand * (8 + 26 * toeval(n + 1)), b = (toeval(n + 2) - .5) * h * .9, y = grond(x) + 5 + 8 * toeval(n + 4); n += 5;
      const p = `M${x} ${r1(y)}Q${r1(x + b * .2)} ${r1(y - h * .6)} ${r1(Math.max(-609, Math.min(609, x + b)))} ${r1(y - h)}`;
      if (toeval(n) > .5) d1 += p; else d2 += p;
    }
    s += lijn(d2, G2, 2.6) + lijn(d1, G1, 2.2);
    for (let i = 0; i < 24; i++) {
      const x = -596 + i * 51.8 + 16 * toeval(i), h = 14 + 16 * toeval(i + 8) + Math.min(1, Math.abs(x) / 500) * 12, y = grond(x) + 4, b = (toeval(i + 2) - .5) * 14;
      s += lijn(`M${r1(x)} ${r1(y)}Q${r1(x)} ${r1(y - h * .7)} ${r1(x + b)} ${r1(y - h)}`, G1, 2.2) + leef(`g .15 ${5 + i % 4} ${r1(i * 3.7) / 10}`, stip(x + b, y - h, 3.4, '#a9c3d0') + stip(x + b - 1, y - h - 1, 1.2, '#e6eef0'));
    }
    return s;
  },
  lucht(x, s) {                               // ochtendnevel: druppeltjes die langzaam opstijgen
    for (let i = 0; i < 38; i++) {
      const f = s.t / 1000 / (45 + 30 * toeval(i)) + toeval(i + 40), n = Math.floor(f), q = f - n;
      const px = (toeval(i * 3 + n * 7) + Math.sin(s.t / 5000 + i) * .01) * s.b, py = (1.02 - q * 1.05) * s.h, R = (1 + 1.6 * toeval(i + 5)) * s.h / 800;
      x.globalAlpha = .75 * Math.sin(q * Math.PI) * vrij(px, py, 6);
      if (x.globalAlpha < .02) continue;
      x.fillStyle = q < .35 ? '#b79a66' : '#8fa9b8';
      x.beginPath(); x.arc(px, py, R, 0, 7); x.fill();
    }
  }
});
