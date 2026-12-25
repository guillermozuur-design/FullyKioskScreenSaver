/* --- Thema nieuwjaar: vuurwerk dat langzaam opengaat boven grachtenhuizen, proostende glazen, oliebollen --- */
Object.assign(THEMA.nieuwjaar, {
  decor() {
    const blauw = '#4a689f', diep = '#26395f', koper = '#a87a3a', licht = '#c9bfa6';
    // champagneglas, voet op 0,0; scheef = hoek waarin het staat, zodat de drank waterpas blijft
    const glas = (scheef, fase) => {
      const h = Math.tan(scheef / 57.3) * 25, y = -172;
      return vlak('M-21-214C-31-168-29-112-3-90L-2.5-13Q-3-6-32-3-37 0-30 3 0 8 30 3 37 0 32-3 3-6 2.5-13L3-90C29-112 31-168 21-214', '#000')
        + vlak(`M-26 ${r1(y + h)}C-28-138-22-112 0-94 22-112 28-138 26 ${r1(y - h)}Z`, '#4a3614')
        + lijn(`M-26 ${r1(y + h)}Q0 ${y + 5} 26 ${r1(y - h)}`, GOUD, 2.6)
        + lijn('M-21-214C-31-168-29-112-3-90L-2.5-13Q-3-6-32-3-37 0-30 3 0 8 30 3 37 0 32-3 3-6 2.5-13L3-90C29-112 31-168 21-214', licht, 2.6)
        + lijn('M-21-214Q0-209 21-214Q0-219-21-214', licht, 2) + lijn('M-19-196Q-23-160-18-134', '#6f6a5c', 2)
        + reeks(6, i => leef(`g .1 ${5 + i % 3} ${r1((fase + i * .29) * 10) / 10}`, stip([-3, 5, -8, 9, 1, -12][i], -108 - i * 10, [2.2, 1.8, 2.4, 2, 2.6, 1.8][i], '#e0c384')));
    };
    const oliebol = (x, y, r, z) => {
      const p = Array.from({ length: 11 }, (_, i) => { const a = i / 11 * 6.283, q = r * (.93 + .15 * toeval(z + i)); return [x + Math.cos(a) * q, y + Math.sin(a) * q * .94]; });
      const m = i => { const a = p[i % 11], b = p[(i + 1) % 11]; return r1((a[0] + b[0]) / 2) + ' ' + r1((a[1] + b[1]) / 2); };
      const d = 'M' + m(0) + reeks(11, i => `Q${r1(p[(i + 1) % 11][0])} ${r1(p[(i + 1) % 11][1])} ${m(i + 1)}`) + 'Z';
      let suiker = '', krent = '';
      for (let i = 0; i < 30; i++) { const a = -Math.PI * (.08 + .84 * toeval(z + i * 3)), q = r * (.3 + .56 * Math.sqrt(toeval(z + i * 5))); suiker += `M${r1(x + Math.cos(a) * q)} ${r1(y + Math.sin(a) * q)}h.1`; }
      for (let i = 0; i < 4; i++) { const a = .5 + i * .75 + toeval(z + i) * .4, q = r * (.35 + .35 * toeval(z + i * 7)); krent += `M${r1(x + Math.cos(a) * q)} ${r1(y + Math.sin(a) * q)}l3 1.5`; }
      return vlak(d, '#38230f', koper, 2.8) + lijn(`M${r1(x - r * .6)} ${r1(y + r * .25)}q${r1(r * .3)} ${r1(r * .3)} ${r1(r * .7)} ${r1(r * .22)}`, '#6d4a22', 2.2) + lijn(krent, '#130a04', 5) + lijn(suiker, '#cfc8b8', 3);
    };
    let s = '';
    s += op(-566, 484, leef('z 1.6 9 0', op(0, 0, glas(15, 0), 15, 1.14))) + op(-398, 484, leef('z 1.6 9 .5', op(0, 0, glas(-15, .4), -15, 1.14)));
    s += op(-482, 216, leef('g .25 8 .2', lijn('M0-4V-26M13-1L25-19M-13-1L-25-19M21 8L40 0M-21 8L-40 0', GOUD, 3)));
    // schaal met oliebollen
    s += oliebol(408, 414, 33, 3) + oliebol(552, 414, 33, 40) + oliebol(480, 412, 36, 21) + oliebol(444, 362, 34, 61) + oliebol(516, 364, 33, 82) + oliebol(480, 314, 33, 104);
    s += op(480, 436, vlak('M-124-6Q-104 26-22 30L-10 46Q-44 50-48 57H48Q44 50 10 46L22 30Q104 26 124-6Q0 12-124-6Z', '#000', blauw, 3) + lijn('M-108 6Q0 24 108 6', diep, 2.4) + lijn(reeks(9, i => `M${-72 + i * 18} ${r1(19 - Math.abs(i - 4) * 1.5)}l5 4-5 4-5-4z`), blauw, 1.8));
    // grachtenhuizen in de verte
    let x = -322, h = '', ramen = '', n = 7;
    [[44, 40, 0], [38, 52, 1], [48, 44, 2], [40, 56, 3], [46, 46, 0], [36, 54, 2], [50, 42, 1], [42, 57, 3], [40, 45, 0], [46, 54, 1], [38, 43, 2], [48, 55, 0], [40, 46, 3], [44, 52, 2], [44, 41, 1]].forEach((q, i) => {
      const w = q[0], t = 495 - q[1], c = x + w / 2, l = x + 1, r = x + w - 1, d = t + 15;
      h += `M${l} 495V${d}` + [`h6v-5h6v-5h${r1(w / 2 - 17)}v-5h8v5h${r1(w / 2 - 17)}v5h6v5h6`, `Q${l + 2} ${t + 9} ${c - 9} ${t + 7}Q${c - 7} ${t} ${c} ${t}Q${c + 7} ${t} ${c + 9} ${t + 7}Q${r - 2} ${t + 9} ${r} ${d}`, `L${c - 5} ${t + 3}V${t}H${c + 5}V${t + 3}L${r} ${d}`, `H${c - 9}V${t + 4}L${c} ${t}L${c + 9} ${t + 4}V${d}H${r}`][q[2]] + 'V495';
      for (let a = 0; a < 3; a++) for (let b = 0; b < (q[1] > 50 ? 2 : 1); b++) { const lx = r1(x + w * (.24 + a * .26)), ly = 495 - q[1] + 23 + b * 14; if (toeval(n++) < .3) s += leef(`g .3 ${8 + n % 5} ${r1(toeval(n) * 10) / 10}`, lijn(`M${lx} ${ly}v5`, '#c79a4a', 4)); else ramen += `M${lx} ${ly}v5`; }
      x += w;
    });
    s = lijn(ramen, diep, 3.4) + lijn(h, blauw, 2.2) + lijn('M-340 497H340', diep, 2.6) + s;
    return s;
  },
  // vuurwerk: elke bloem gaat in een paar tellen open, zakt iets door en dooft uit
  lucht(x, s) {
    if (!tekst.length) return;
    const em = Math.min(.18 * s.b, .36 * s.h), u = em * 4.1 / 1000, mx = (tekst[0].left + tekst[0].right) / 2, my = tekst[0].top + .195 * em;
    const plekken = [[-490, -100, 104], [130, -104, 92], [-270, -112, 84], [500, -98, 104], [-80, -110, 82], [320, -112, 86]];
    const kleur = [['#c79a4a', '#e6cf9f'], ['#5877b3', '#a9bbdc'], ['#b5a883', '#e0dacb'], ['#b9813c', '#e3b45c']];
    x.lineCap = 'round';
    plekken.forEach((p, i) => {
      const f = s.t / 1000 / 17 + i * .382, n = Math.floor(f), q = f - n, z = n * 13 + i * 5;
      const open = 1 - Math.pow(1 - Math.min(1, q / .55), 3), uit = q < .1 ? q / .1 : q > .5 ? Math.max(0, 1 - (q - .5) / .42) : 1;
      if (uit < .02) return;
      const cx = p[0] + (toeval(z) - .5) * 36, cy = p[1] + (toeval(z + 1) - .5) * 12, R = p[2] * (.25 + .75 * open), k = kleur[(i + n) % 4], soort = Math.floor(toeval(z + 3) * 3), aantal = 18, val = 20 * q * q;
      for (let a = 0; a < aantal; a++) for (let ring = 0; ring < 2; ring++) {
        const h = (a + ring * .5) / aantal * 6.283 + z, r = R * (ring ? .56 : .94 + .12 * toeval(a + z)), c = Math.cos(h), g = Math.sin(h);
        const px = mx + (cx + c * r) * u, py = my + (cy + g * r + val) * u, bx = mx + (cx + c * r * .45) * u, by = my + (cy + g * r * .45 + val * .2) * u;
        const v = Math.min(vrij(px, py, 8), vrij(bx, by, 8)) * uit;
        if (v < .02) continue;
        x.globalAlpha = v * (ring ? .55 : .8); x.strokeStyle = x.fillStyle = k[ring ? 1 : 0]; x.lineWidth = (ring ? 1.6 : 2.2) * u;
        if (soort !== 1 || ring) { x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(mx + (cx + c * r * .8) * u, my + (cy + g * r * .8 + val * .3) * u, px, py); x.stroke(); }
        x.fillStyle = k[1]; x.beginPath(); x.arc(px, py, (ring ? 1.6 : soort === 1 ? 3.6 : 2.6) * u, 0, 7); x.fill();
      }
    });
  }
});
