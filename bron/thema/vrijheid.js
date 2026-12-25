/* --- Thema vrijheid: vrijheidsvuur in een schaal, duiven die er in een boog van wegvliegen, wapperende vlaggen zonder wimpel --- */
Object.assign(THEMA.vrijheid, {
  decor() {
    const STAAL = '#8d959c', DOF = '#59636b', BRONS = '#b98a4c', DIEPBRONS = '#7d5c33';
    // duif die naar links vliegt; de vleugels slaan rustig
    const vleugel = 'M-16 -2C-22 -36 6 -72 46 -86Q45 -77 39 -71Q46 -70 51 -72Q47 -60 37 -55Q44 -53 49 -55Q43 -43 31 -38Q38 -35 43 -37Q37 -23 25 -20Q20 -5 8 3';
    const veren = 'M-6 -10C-6 -36 12 -58 36 -71M2 -8C4 -30 18 -46 35 -54M8 -6C12 -20 20 -30 30 -37';
    const duif = (x, y, sch, h, f, neer) => { const w = Math.max(1.6, 2.6 / Math.max(.75, sch)), v = neer ? 'scale(1 -.8)' : 'scale(1)', k = '#cfcabd';
      return op(x, y, leef(`d 7 6 ${11 + f * 5} ${f}`,
        leef(`z ${neer ? -10 : 10} ${3 + f} ${f}`, `<g transform="translate(-6 -2) rotate(${neer ? 14 : -26}) ${v}">` + vlak(vleugel, '#000', '#8f8b80', w) + '</g>')
        + vlak('M-57 -3L-47 -9C-44 -20 -30 -21 -23 -11C-10 -8 8 -6 24 1L64 -6Q63 1 57 4Q66 6 67 11Q61 14 54 13Q59 18 58 22Q48 22 22 14C2 23 -24 20 -36 4C-40 0 -45 0 -57 -3Z', '#000', k, w) + lijn('M34 5L56 4M34 9L54 13', '#8f8b80', w * .7) + stip(-37, -10, 2, k)
        + leef(`z ${neer ? 12 : -12} ${3 + f} ${f}`, `<g transform="${v}">` + vlak(vleugel, '#000', k, w) + lijn(veren, '#8f8b80', w * .75) + '</g>')), h, sch); };
    let s = '';
    const mast = (x, y, d) => lijn(`M${x} 498V${y}`, '#a59c88', d) + stip(x, y - d, d * 1.25, GOUD);
    // schaal met het vrijheidsvuur
    const schaal = vlak('M-96 -100C-90 -58 -46 -44 -20 -42L-13 -14H13L20 -42C46 -44 90 -58 96 -100Z', '#000', BRONS, 3.2) + vlak('M-102 -112H102V-99H-102Z', '#000', BRONS, 3) + lijn('M-82 -80Q0 -56 82 -80M-60 -62Q0 -46 60 -62', DIEPBRONS, 2.2) + reeks(9, i => op((i - 4) * 20, -83 + (4 - Math.abs(i - 4)) * 2.6, vlak('M0 -7L5 0L0 7L-5 0Z', DIEPBRONS)))
      + vlak('M-26 -14H26V-6H-26Z', '#000', BRONS, 2.8) + vlak('M-46 0V-6H46V0Z', '#000', STAAL, 2.8) + vlak('M-70 12V0H70V12Z', '#000', STAAL, 2.8);
    s += op(478, 486, schaal);
    s += mast(-598, 196, 5) + mast(-476, 352, 4) + mast(-352, 438, 3) + lijn('M-606 498H-330', DOF, 3);
    s += duif(554, 120, .52, 34, .1) + duif(566, 8, .58, 30, .6, 1) + duif(498, -78, .72, 22, .3) + duif(370, -128, .7, 14, .8, 1) + duif(250, -82, .92, 8, .5) + duif(92, -112, .86, 0, .15, 1) + duif(-86, -72, 1.08, -4, .7) + duif(-300, -112, 1, -8, .4, 1) + duif(-498, -72, 1.08, -2, .9);
    return s;
  },
  lucht(x, s) {
    const r = el('stil').getBoundingClientRect(), m = r.width / 1240, t = s.t / 1000;
    x.save(); x.translate(r.left + 620 * m, r.top + 200 * m); x.scale(m, m); x.lineCap = 'round'; x.lineJoin = 'round';
    const dekking = (px, py) => vrij(r.left + (px + 620) * m, r.top + (py + 200) * m, 0);
    // vlaggen, van boven naar onder rood, wit en blauw
    const vlag = (px, py, B, n, f) => {
      const H = B * 2 / 3, st = H / 3 / n, a = B * .045; x.globalAlpha = dekking(px + B / 2, py + H / 2);
      // elke baan: donkere stof met lichtere draden erover
      [['#6d2c26', '#bd473c'], ['#77736a', '#c6c0b1'], ['#28406a', '#456aa8']].forEach((kl, b) => { for (let i = 0; i < n * 2; i++) { x.strokeStyle = kl[i < n ? 0 : 1]; x.lineWidth = st * (i < n ? 1.12 : .58); x.beginPath(); for (let j = 0; j <= 26; j++) { const u = j / 26, w = u * 7.5 - t * 1.4 + f; x.lineTo(px + B * u - a * .6 * u * Math.cos(w), py + H / 3 * b + st * (i % n + .5) + a * u * (Math.sin(w) + .35 * Math.sin(u * 13 - t * 2 + f))); } x.stroke(); } });
    };
    // vlam: tongen van buiten naar binnen, met opstijgende vonken
    const vlam = (px, py, b, h, f, k, dik, vul) => {
      const z = (u, q) => b * q * Math.pow(Math.sin(Math.PI * Math.pow(u, .62)), .8) * (1 - u * .35) + u * u * b * .55 * Math.sin(t * 1.7 + f + u * 3) + u * b * .16 * Math.sin(t * 3.1 + f * 2 - u * 7);
      const H = h * (1 + .07 * Math.sin(t * 2.3 + f)); x.beginPath();
      for (let i = 0; i <= 22; i++) x.lineTo(px + z(i / 22, -1), py - H * i / 22);
      for (let i = 22; i >= 0; i--) x.lineTo(px + z(i / 22, 1), py - H * i / 22);
      x.fillStyle = vul; x.fill(); x.strokeStyle = k; x.lineWidth = dik; x.stroke();
    };
    const vuur = (px, py, q) => {
      x.globalAlpha = dekking(px, py - 60 * q);
      vlam(px - 34 * q, py, 26 * q, 112 * q, 1, '#a8443b', 3, '#000'); vlam(px + 36 * q, py, 25 * q, 98 * q, 3.4, '#a8443b', 3, '#000');
      vlam(px, py, 47 * q, 186 * q, 0, '#c4603a', 3.2, '#000'); vlam(px - 6 * q, py, 33 * q, 136 * q, .5, ORANJE, 3, '#1c0d04'); vlam(px + 5 * q, py, 21 * q, 92 * q, 1.2, GOUD, 3, '#3a2409'); vlam(px, py, 10 * q, 50 * q, 2, '#ecd9a4', 2.6, '#7a5a24');
      for (let i = 0; i < 12; i++) { const u = (t * (.07 + toeval(i) * .06) + toeval(i + 20)) % 1, vx = px + (toeval(i + 40) - .5) * 80 * q + Math.sin(t + i) * 9, vy = py - (60 + 190 * u) * q; x.globalAlpha = Math.sin(u * 3.14) * .85 * dekking(vx, vy); x.fillStyle = i % 2 ? GOUD : ORANJE; x.beginPath(); x.arc(vx, vy, 1.6 + toeval(i + 60) * 1.4, 0, 7); x.fill(); }
    };
    vuur(478, 378, 1); vlag(-594, 206, 204, 6, 0); vlag(-473, 362, 112, 4, 1.6); vlag(-350, 446, 64, 3, 3);
    x.restore();
    // vogels in de verte
    for (let i = 0; i < 9; i++) {
      const br = s.b + 120, px = s.b + 60 - (t * (10 + i % 4 * 3) * m + toeval(i + 3) * br) % br, y = s.h * (.05 + .9 * toeval(i + 11)) + Math.sin(t / 2 + i) * 8, w = (7 + i % 3 * 3) * m, sl = Math.sin(t * 2.4 + i * 2) * .5;
      x.globalAlpha = .55 * vrij(px, y, 14 * m); if (x.globalAlpha < .02) continue;
      x.strokeStyle = '#8d959c'; x.lineWidth = 1.8 * m; x.lineCap = 'round'; x.beginPath(); x.moveTo(px - w, y - w * (.25 + sl)); x.quadraticCurveTo(px - w * .4, y - w * (.45 + sl * .6), px, y); x.quadraticCurveTo(px + w * .4, y - w * (.45 + sl * .6), px + w, y - w * (.25 + sl)); x.stroke();
    }
  }
});
