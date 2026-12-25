/* --- Thema suiker: grote sikkel met lantaarn in de holte, opengewerkte lantaarns aan kralensnoeren, koffiekan met dadels en baklava --- */
Object.assign(THEMA.suiker, {
  decor() {
    const DOF = '#8f7036', BLAD = '#4f8459', BRUIN = '#9a6238';
    const maan = (R, r, dx) => {               // sikkel met de opening naar rechts, punten op de snijpunten van twee cirkels
      const px = (R * R - r * r + dx * dx) / (2 * dx), py = Math.sqrt(R * R - px * px);
      return `M${r1(px)} ${r1(-py)}A${R} ${R} 0 1 0 ${r1(px)} ${r1(py)}A${r} ${r} 0 1 1 ${r1(px)} ${r1(-py)}Z`;
    };
    // kralensnoer dat naar boven toe wegvalt
    const snoer = l => reeks(Math.floor(l / 9), i => stip(0, l - 5 - i * 9, i % 4 ? 1.7 : 2.8, i * 9 > l * .66 ? '#4a3c20' : DOF));
    // opengewerkte lantaarn, b breed; hangt met de ring op 0,0
    const lantaarn = (b, fase, k2) => {
      const q = b / 100, p = (x, y) => r1(x * q) + ' ' + r1(y * q), w = Math.max(2, 2.9 * Math.sqrt(q)), fijn = Math.max(1.5, 2 * q);
      const romp = `M${p(-34, 62)}L${p(-48, 98)}L${p(-34, 160)}L${p(34, 160)}L${p(48, 98)}L${p(34, 62)}Z`;
      const venster = (x, h, bw, y) => `M${p(x - bw, y + h)}V${r1((y + bw) * q)}Q${p(x - bw, y + bw * .3)} ${p(x, y - bw * .5)}Q${p(x + bw, y + bw * .3)} ${p(x + bw, y + bw)}V${r1((y + h) * q)}Z`;
      const ruit = (x, y, a, c) => `M${p(x, y - c)}L${p(x + a, y)}L${p(x, y + c)}L${p(x - a, y)}Z`;
      return `<circle cy="${r1(5 * q)}" r="${r1(6 * q)}" fill="none" stroke="${GOUD}" stroke-width="${w}"/>`
        + vlak(`M${p(0, 11)}Q${p(5, 24)} ${p(18, 31)}Q${p(32, 40)} ${p(33, 54)}H${r1(-33 * q)}Q${p(-32, 40)} ${p(-18, 31)}Q${p(-5, 24)} ${p(0, 11)}Z`, '#000', GOUD, w)
        + lijn(`M${p(0, 20)}V${r1(54 * q)}M${p(-6, 27)}Q${p(-17, 38)} ${p(-17, 54)}M${p(6, 27)}Q${p(17, 38)} ${p(17, 54)}`, DOF, fijn)
        + vlak(romp, '#000', GOUD, w)
        + leef(`g .3 ${8 + b % 4} ${fase}`, vlak(venster(0, 62, 14, 82), k2, 0) + vlak(ruit(-31, 98, 6, 12) + ruit(31, 98, 6, 12) + ruit(-28, 128, 5, 11) + ruit(28, 128, 5, 11), k2))
        + vlak(`M${p(-37, 54)}H${r1(37 * q)}V${r1(62 * q)}H${r1(-37 * q)}Z`, '#000', GOUD, w)
        + lijn(`M${p(-16, 62)}L${p(-20, 98)}L${p(-16, 160)}M${p(16, 62)}L${p(20, 98)}L${p(16, 160)}`, DOF, fijn)
        + leef(`g .3 ${8 + b % 4} ${fase}`, `<g transform="translate(0 ${r1(115 * q)}) scale(${r1(q * 10) / 10})">` + vlak(punten(8, 11, 5.5), '#000') + '</g>')
        + vlak(`M${p(-38, 160)}H${r1(38 * q)}L${p(30, 170)}H${r1(-30 * q)}Z`, '#000', GOUD, w)
        + vlak(`M${p(-14, 170)}Q${p(0, 176)} ${p(0, 190)}Q${p(0, 176)} ${p(14, 170)}Z`, GOUD);
    };
    const hang = (x, l, b, f, k2) => op(x, -190, leef(`z ${b > 80 ? 1.1 : 2.4} ${9 + f * 5} ${f}`, snoer(l) + op(0, l, lantaarn(b, f, k2))));
    const ster = (x, l, R, k, f) => op(x, -190, leef(`z 3 ${8 + f * 5} ${f}`, snoer(l) + op(0, l + R, vlak(punten(8, R, R * .62), '#000', k, 2.4) + vlak(punten(8, R * .42, R * .22), k))));
    // schaal dadels
    const dadel = (x, y, h) => op(x, y, `<ellipse rx="22" ry="11.5" fill="#1d1009" stroke="${BRUIN}" stroke-width="2.6"/>` + lijn('M-13 -3Q-3 -7 8 -4M-10 3Q0 0 13 3', '#6d4427', 1.8), h);
    const schaal = b => {
      const q = b / 110;
      return dadel(-62 * q, -62, -14) + dadel(62 * q, -62, 16) + dadel(-22, -66, 8) + dadel(24, -66, -10) + dadel(-42, -80, -24) + dadel(42, -80, 22) + dadel(0, -84, 4) + dadel(-20, -99, -16) + dadel(22, -99, 14) + dadel(1, -113, -5)
        + vlak(`M${-b} -56Q${-b + 8} -14 -34 -10L-40 0H40L34 -10Q${b - 8} -14 ${b} -56Z`, '#000', GOUD, 3)
        + lijn(`M${-b + 6} -45H${b - 6}`, DOF, 2)
        + reeks(7, i => op((i - 3) * 25 * q, -30 + Math.abs(i - 3) * -1.6, vlak('M0 -9L7 0L0 9L-7 0Z', i % 2 ? BLAD : 'none', i % 2 ? 0 : DOF, 2)));
    };
    // koffiekan
    const kan = lijn('M-34 -92C-78 -100 -78 -30 -38 -34', '#000', 14) + lijn('M-30 -96C-76 -104 -76 -26 -40 -34', GOUD, 3) + lijn('M-31 -88C-64 -92 -64 -36 -41 -42', DOF, 2)
      + vlak('M22 -92C44 -98 48 -124 78 -128C66 -118 60 -86 36 -62Z', '#000', GOUD, 3)
      + vlak('M-24 -98C-30 -74 -46 -58 -46 -34C-46 -14 -34 -8 -30 0H30C34 -8 46 -14 46 -34C46 -58 30 -74 24 -98Z', '#000', GOUD, 3)
      + vlak('M-27 -98C-24 -128 -8 -132 0 -152C8 -132 24 -128 27 -98Z', '#000', GOUD, 3) + stip(0, -159, 5, GOUD)
      + lijn('M-22 -111H22M-29 -80Q0 -72 29 -80M-45 -40Q0 -28 45 -40M-41 -16Q0 -6 41 -16', DOF, 2)
      + reeks(5, i => op((i - 2) * 17, -54 + (2 - Math.abs(i - 2)) * 2.5, vlak('M0 -10Q8 0 0 10Q-8 0 0 -10Z', i % 2 ? '#000' : BLAD, i % 2 ? BLAD : 0, 2)));
    // baklava
    const baklava = (x, y) => op(x, y, vlak('M0 -13L20 -4L0 5L-20 -4Z', '#000', GOUD, 2.4) + vlak('M-20 -4V7L0 16V5ZM20 -4V7L0 16V5Z', '#000', DOF, 2.2) + vlak('M0 -8L8 -4L0 0L-8 -4Z', BLAD));
    let s = '';
    // grote sikkel als hoofdbeeld, lantaarn in de holte
      const R = 128;
    s += op(-478, 356, vlak(maan(R, 104, 46), '#000', GOUD, 3.6)
        + lijn(maan(R - 11, 106, 32), DOF, 2)
        + reeks(9, i => { const a = Math.PI * (.66 + i * .085), d = i % 2 ? 0 : 1; const m = 104 - Math.abs(i - 4) * -2.6; return op(m * Math.cos(a), m * Math.sin(a), vlak(punten(8, 12 - Math.abs(i - 4) * 1.4, 7 - Math.abs(i - 4) * .8), d ? BLAD : '#000', d ? 0 : GOUD, 2)); }), -24);
    s += op(-444, 222, leef('z 2.4 11 .2', snoer(30) + op(0, 30, lantaarn(72, .2, '#b98a3c'))));
    s += hang(-560, 70, 90, .1, BLAD) + hang(562, 118, 90, .6, '#b98a3c') + hang(-388, 26, 66, .4, '#b98a3c') + hang(402, 34, 66, .8, BLAD) + hang(-96, 22, 70, .7, BLAD) + hang(170, 40, 58, .3, '#b98a3c')
        + ster(-470, 100, 16, GOUD, .3) + ster(-300, 88, 20, GOUD, .9) + ster(-200, 46, 13, BLAD, .4) + ster(30, 92, 20, GOUD, .5) + ster(290, 84, 18, GOUD, .2) + ster(480, 60, 13, BLAD, .15);
    s += op(532, 492, `<g transform="scale(-1 1)">${kan}</g>`) + op(424, 494, schaal(92));
    s += op(216, 494, reeks(4, i => baklava((i - 1.5) * 38, -22)) + reeks(3, i => baklava((i - 1) * 38, -38)) + vlak('M-100 -14Q-88 0 -14 1H14Q88 0 100 -14Z', '#000', GOUD, 3) + lijn('M-84 -7H84', DOF, 2));
    return s;
  },
  lucht(x, s) { sterren(x, s, 26, [GOUD, '#a9a596', '#7f9c84']); }
});
