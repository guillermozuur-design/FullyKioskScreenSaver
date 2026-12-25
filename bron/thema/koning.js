/* --- Thema koning: vlag met oranje wimpel aan de mast, kroon, grachtenpanden met kerktoren, tompouce en een sloep --- */
Object.assign(THEMA.koning, {
  decor() {
    const STEEN = '#a3694c', STEEN2 = '#8f8572', STEEN3 = '#8c5442', DOFGOUD = '#8f7036', DOFORANJE = '#a3622c';
    // grachtenpand: x = midden, b = breedte, h = hoogte tot de geveltop begint, y = straat
    const huis = (x, b, h, soort, k, rij, zaad) => {
      const a = b / 2, y = -h, g = {
        trap: () => { let d = `M${-a} ${y}`; for (let i = 0; i < 4; i++) d += `v-14h${r1(a * .23)}`; d += `v-12H${r1(a * .08 + 0)}`; let e = `H${r1(a * .08)}`; e += 'v12'; for (let i = 0; i < 4; i++) e += `h${r1(a * .23)}v14`; return { d: d + e, t: 62 }; },
        klok: () => ({ d: `M${-a} ${y}C${-a} ${y - 16} ${-a * .62} ${y - 12} ${-a * .56} ${y - 34}C${-a * .52} ${y - 54} ${-a * .3} ${y - 62} 0 ${y - 62}C${a * .3} ${y - 62} ${a * .52} ${y - 54} ${a * .56} ${y - 34}C${a * .62} ${y - 12} ${a} ${y - 16} ${a} ${y}`, t: 62 }),
        hals: () => ({ d: `M${-a} ${y}Q${-a * .5} ${y - 4} ${-a * .5} ${y - 32}V${y - 46}H${-a * .58}V${y - 52}L0 ${y - 72}L${a * .58} ${y - 52}V${y - 46}H${a * .5}V${y - 32}Q${a * .5} ${y - 4} ${a} ${y}`, t: 72 }),
        tuit: () => ({ d: `M${-a} ${y}L${-a * .2} ${y - 54}V${y - 66}H${a * .2}V${y - 54}L${a} ${y}`, t: 66 })
      }[soort]();
      const n = b > 74 ? 3 : 2, bw = (b - 14) / n; let r = '';
      for (let i = 0; i < rij; i++) for (let j = 0; j < n; j++) {
        const wx = -a + 7 + bw * (j + .5), hh = 30 - i * 3, wy = -58 - i * ((h - 56) / rij) - hh, w = Math.min(9, bw * .36), aan = toeval(zaad + i * 5 + j * 3) > .55;
        const ruit = `M${r1(wx - w)} ${r1(wy)}h${r1(w * 2)}v${hh}h${r1(-w * 2)}Z`;
        r += (aan ? leef(`g .3 ${9 + (i + j) % 4} ${r1(toeval(zaad + i + j) * 10) / 10}`, vlak(ruit, '#7d5a2c')) : '') + lijn(ruit + `M${r1(wx)} ${r1(wy)}v${hh}M${r1(wx - w)} ${r1(wy + hh * .4)}h${r1(w * 2)}`, k, 1.9);
      }
      const dx = n === 3 ? -a + 7 + bw / 2 : -a + 7 + bw / 2;
      r += vlak(`M${r1(dx - 9)} 0V-40H${r1(dx + 9)}V0Z`, '#000', k, 2.4) + lijn(`M${r1(dx - 9)} -31H${r1(dx + 9)}`, k, 1.8) + stip(dx + 4, -17, 1.6, GOUD) + lijn(`M${r1(dx + 18)} -8V-40H${r1(a - 7)}V-8ZM${r1((dx + 11 + a) / 2)} -8V-40`, k, 1.9) + lijn(`M${-a} -48H${a}`, k, 2)
        + vlak(`M-6 ${y - 8}h12v-16q-6 -7 -12 0Z`, '#000', k, 2) + lijn(`M0 ${y - 34}v-6`, GRIJS, 3);
      return op(x, 498, vlak(g.d + 'V0H' + (-a) + 'Z', '#000', k, 2.8) + r);
    };
    const vlaggetjes = (x1, y1, x2, y2, zak, n, f) => {
      const p = t => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + zak * 4 * t * (1 - t)];
      return lijn('M' + Array.from({ length: 25 }, (_, i) => p(i / 24).map(r1).join(' ')).join('L'), GRIJS, 2)
        + reeks(n, i => { const q = p((i + .5) / n), r = p((i + .6) / n); return op(q[0], q[1], leef(`z 7 ${6 + i % 4} ${r1((f + i * .17) * 10) / 10}`, vlak('M-10 1H10L0 24Z', i % 2 ? '#000' : '#7a451b', ORANJE, 2.4)), Math.atan2(r[1] - q[1], r[0] - q[0]) * 57.3); });
    };
    // kroon met beugels, rijksappel en kruis
    const parels = (d, n) => reeks(n, i => { const q = d(i / (n - 1)); return stip(q[0], q[1], 3, WIT); });
    const kroon = vlak('M-70 -26C-116 -84 -52 -128 0 -106C52 -128 116 -84 70 -26Z', '#000', GOUD, 3)
      + lijn('M-60 -28C-92 -74 -44 -112 0 -100M60 -28C92 -74 44 -112 0 -100', DOFGOUD, 2)
      + vlak('M-40 -28C-58 -70 -28 -104 -4 -106H4C28 -104 58 -70 40 -28Z', '#1f1009', GOUD, 2.6) + vlak('M-11 -28C-15 -60 -10 -92 0 -106C10 -92 15 -60 11 -28Z', '#000', GOUD, 2.6)
      + parels(t => [-81 + 52 * t * t - 0 + 0 * t, -68 - 38 * Math.sin(t * 1.57)], 6) + parels(t => [81 - 52 * t * t, -68 - 38 * Math.sin(t * 1.57)], 6) + parels(t => [0, -44 - 48 * t], 5)
      + vlak('M-76 -24Q0 -6 76 -24V0Q0 20 -76 0Z', '#000', GOUD, 3) + lijn('M-76 -17Q0 1 76 -17M-76 -7Q0 11 76 -7', DOFGOUD, 1.8)
      + [[-56, -9], [-28, -3], [0, -1], [28, -3], [56, -9]].map((q, i) => op(q[0], q[1], i % 2 ? vlak('M0 -7L8 0L0 7L-8 0Z', '#4a6ca3') : `<ellipse rx="8" ry="6" fill="${ORANJE}"/>`)).join('')
      + [[-70, -24, .8], [-38, -17, .95], [0, -14, 1.05], [38, -17, .95], [70, -24, .8]].map(q => op(q[0], q[1], vlak('M-7 0Q-6 -8 -13 -12Q-18 -21 -8 -21Q-7 -31 0 -34Q7 -31 8 -21Q18 -21 13 -12Q6 -8 7 0Z', '#000', GOUD, 2.4), 0, q[2])).join('')
      + `<circle cy="-117" r="11" fill="#000" stroke="${GOUD}" stroke-width="2.8"/>` + lijn('M-11 -117H11M0 -128V-117', DOFGOUD, 2) + vlak('M-3 -128V-135H-10V-141H-3V-149H3V-141H10V-135H3V-128Z', GOUD);
    // oranje tompouce op een bordje
    const laag = (y, h) => vlak(`M-92 ${y}H62L92 ${y - 24}V${y + h - 24}L62 ${y + h}H-92Z`, '#000', '#b98a55', 2.8) + lijn(`M62 ${y}V${y + h}M-88 ${y + h * .36}H58M-88 ${y + h * .68}H58M66 ${y + h * .3}L90 ${y + h * .3 - 20}M66 ${y + h * .65}L90 ${y + h * .65 - 20}`, '#7d5c38', 1.8);
    const tompouce = vlak('M-128 -4A128 17 0 1 0 128 -4A128 17 0 1 0 -128 -4Z', '#000', WIT, 2.6) + lijn('M-108 -4A108 11 0 0 0 108 -4', '#7d776a', 2)
      + laag(-24, 18) + vlak('M-88 -62H60L88 -86V-48L60 -24H-88C-94 -36 -94 -50 -88 -62Z', '#000', '#d6c48d', 2.8) + lijn('M60 -62Q64 -44 60 -24M-78 -50Q-40 -44 -10 -50T50 -49M-78 -36Q-46 -30 -14 -36T50 -36M70 -62L82 -72M70 -44L82 -54', '#8a7d55', 2)
      + laag(-80, 18) + vlak('M-94 -82C-96 -88 -94 -92 -88 -94L-60 -116C-56 -119 -52 -119 -48 -119H90C96 -118 97 -112 94 -108L64 -84C62 -72 54 -72 52 -82C46 -84 40 -84 36 -80C32 -70 24 -72 22 -82H-30C-34 -72 -42 -72 -44 -82H-72C-76 -74 -90 -74 -94 -82Z', '#3b1f0c', ORANJE, 3) + lijn('M-70 -98L-50 -110H-8M10 -110H26', '#f0b070', 2.4)
      ;
    let s = '';
    s += lijn('M-598 498V-180', '#a59c88', 5) + stip(-598, -183, 7, GOUD) + lijn('M-604 60L-598 66L-592 60M-598 66V72', GRIJS, 2.4);
    s += op(236, -36, leef('g .72 11 0', kroon));
      // kerktoren met keizerskroon achter de huizen
      const galm = (y, b, h) => vlak(`M${-b} ${y}V${y - h + b}Q0 ${y - h - b * .7} ${b} ${y - h + b}V${y}Z`, '#000', DOFGOUD, 2.2) + lijn(reeks(Math.floor((h - b) / 9), i => `M${-b} ${y - 6 - i * 9}H${b}`), '#5f4b27', 1.8);
      const trans = (y, b) => vlak(`M${-b} ${y}H${b}V${y - 7}H${-b}Z`, '#000', STEEN2, 2.4) + lijn(`M${-b + 2} ${y - 17}H${b - 2}` + reeks(6, i => `M${r1((i - 2.5) * (b - 2) / 2.5)} ${y - 17}v10`), '#6b6455', 1.8);
    s += op(562, 0, vlak('M-34 498V150H34V498Z', '#000', STEEN, 2.8) + lijn('M-25 498V164H25V498M-34 262H34', '#70493a', 1.8) + galm(246, 14, 68)
        + vlak('M-25 126V58H25V126Z', '#000', STEEN2, 2.6) + galm(120, 10, 46) + lijn('M-18 126V58M18 126V58', '#6b6455', 1.8) + trans(150, 38) + vlak('M-18 40V-14H18V40Z', '#000', STEEN2, 2.6) + galm(34, 8, 38) + trans(58, 29)
        + vlak('M-11 -30V-62H11V-30Z', '#000', STEEN2, 2.4) + galm(-34, 4.5, 22) + trans(-14, 22) + vlak('M-13 -62C-30 -80 -26 -106 0 -112C26 -106 30 -80 13 -62Z', '#14213a', '#4a6ca3', 2.6) + lijn('M0 -112V-62M-6 -62C-15 -80 -12 -100 0 -112M6 -62C15 -80 12 -100 0 -112', GOUD, 1.8) + vlak('M-15 -56H15V-64H-15Z', '#000', GOUD, 2.4)
        + stip(0, -117, 4.5, GOUD) + lijn('M0 -120V-140M-6 -132H6', GOUD, 2.4));
    s += huis(576, 64, 206, 'trap', STEEN, 3, 3) + huis(372, 60, 176, 'tuit', STEEN2, 3, 40) + huis(438, 70, 226, 'klok', STEEN3, 4, 11) + huis(509, 68, 190, 'hals', STEEN2, 3, 27);
    s += vlaggetjes(340, 424, 474, 412, 20, 7, .2) + vlaggetjes(474, 412, 603, 420, 20, 7, .5);
    s += op(-452, 484, tompouce) + op(-446, 364, lijn('M0 6V-64', '#a59c88', 2.6) + leef('z 4 7 .2', ['#c4493d', WIT, '#4a6ca3'].map((k, i) => lijn(`M2 ${-62 + i * 13}q14 -5 28 0t28 0M2 ${-57 + i * 13}q14 -5 28 0t28 0M2 ${-53 + i * 13}q14 -5 28 0t28 0`, k, 3.4)).join('')));
    s += lijn('M-600 498H-560', GRIJS, 3) + lijn('M-290 497q14 -6 28 0t28 0 28 0 28 0M-170 484q12 -5 24 0t24 0M200 497q14 -6 28 0t28 0 28 0 28 0M170 484q12 -5 24 0t24 0', '#4a6ca3', 2.4);
      // sloep met slinger
    s += op(10, 494, leef('z 1.4 9 .1', vlak('M-104 -28Q-94 0 -70 2H74Q96 -4 108 -34Q0 -18 -104 -28Z', '#000', STEEN2, 3) + lijn('M-96 -16Q0 -6 102 -21', DOFORANJE, 3) + lijn('M-60 -26V-54M66 -26V-56', GRIJS, 2.6) + lijn('M-60 -54Q3 -36 66 -56', GRIJS, 2) + reeks(6, i => { const t = (i + .5) / 6; return op(-60 + 126 * t, -54 + 40 * t * (1 - t), vlak('M-7 0H7L0 14Z', i % 2 ? '#000' : '#7a451b', ORANJE, 2.2)); })));
    return s;
  },
  lucht(x, s) {
    vallen(x, s, 'confetti', ['#a3622c', '#8f7036', '#a3622c', '#7d776a'], 18);
    // vlag met oranje wimpel, op de mast in de tekening; golft echt
    const r = el('stil').getBoundingClientRect(), m = r.width / 1240, t = s.t / 1000;
    x.save(); x.translate(r.left + 620 * m, r.top + 200 * m); x.scale(m, m); x.lineCap = 'round'; x.lineJoin = 'round';
    const golf = (u, a) => a * u * Math.sin(u * 7.5 - t * 1.5) + a * .35 * u * Math.sin(u * 13 - t * 2.1);
    const baan = (y, B, k, dik) => { x.strokeStyle = k; x.lineWidth = dik; x.beginPath(); for (let i = 0; i <= 26; i++) { const u = i / 26; x.lineTo(-594 + B * u - 5 * u * Math.cos(u * 7.5 - t * 1.5), y + golf(u, 5)); } x.stroke(); };
    x.globalAlpha = vrij(r.left + 100 * m, r.top + 100 * m, 0);
    const H = 114, B = 171, boven = -141;
    // elke baan: donkere stof met lichtere draden erover
    [['#6d2c26', '#bd473c'], ['#77736a', '#c6c0b1'], ['#28406a', '#456aa8']].forEach((k, b) => { for (let i = 0; i < 6; i++) baan(boven + H / 3 * (b + (i + .5) / 6), B, k[0], 7.2); for (let i = 0; i < 6; i++) baan(boven + H / 3 * (b + (i + .5) / 6), B, k[1], 3.8); });
    // wimpel: loopt in een punt toe
    for (let i = -2; i <= 2; i++) { x.strokeStyle = ORANJE; x.lineWidth = 3.2; x.beginPath(); for (let j = 0; j <= 40; j++) { const u = j / 40; x.lineTo(-594 + 470 * u, -170 + i * 4 * (1 - u) + 10 * u * Math.sin(u * 13 - t * 1.6) - u * 4); } x.stroke(); }
    x.restore();
  }
});
