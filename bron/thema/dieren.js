/* --- Thema dieren: kat boven op de klok, hond die omhoog kijkt, vogels en konijn, wandelende pootafdrukken --- */
Object.assign(THEMA.dieren, {
  decor() {
    const bruin = '#b5875a', zand = '#cdb08a', donker = '#6f5138', mos = '#5f8258', blad = '#3f5c3f', rood = '#b5654a', goud = '#b98f45';
    const buis = (d, k, w) => lijn(d, k, w) + lijn(d, '#000', w - 5.6);
    const vacht = (p, k) => lijn(p.map(q => `M${q[0]} ${q[1]}q${q[2] * .5 + 1} ${q[3] * .5 - 1} ${q[2]} ${q[3]}`).join(''), k, 2);
    let s = '';

    // kat, slapend op de cijfers: kop op de voorpoten, schouder, rug, heup, staart langs de zijkant
    const kat = vlak('M66 -24C44 -31 22 -33 2 -31C-13 -29 -13 -13 2 -13H60Z', '#000', zand, 2.8)
      + vlak('M78 -84C98 -106 128 -118 160 -112C186 -107 204 -110 230 -115C274 -121 308 -92 312 -50C314 -22 304 0 284 0H100C84 -6 74 -30 78 -84Z', '#000', zand, 3.2)
      + lijn('M150 -112C147 -97 149 -84 155 -74M172 -110C170 -96 172 -84 178 -75M194 -109C193 -97 196 -87 201 -80M218 -112C217 -103 219 -97 223 -91M246 -115C243 -106 244 -100 247 -94M274 -106C268 -99 266 -94 267 -88M297 -86C289 -83 285 -79 283 -74', donker, 3.4)
      + vlak('M226 -4C212 -18 214 -54 236 -70C260 -86 290 -76 300 -52C308 -28 300 0 282 0H196C180 0 180 -18 196 -19C206 -20 216 -19 224 -17', '#000', zand, 3) + lijn('M192 -14v8M200 -15v8', zand, 2)
      + vlak('M116 -82C140 -70 146 -40 134 -16C130 -5 122 0 112 0H22C6 0 6 -19 22 -20C48 -21 72 -22 96 -30', '#000', zand, 3) + lijn('M18 -15v8M27 -16v8', zand, 2) + lijn('M118 -62q8 6 10 15M108 -54q8 6 9 14', donker, 2.6)
      + op(66, -56, vlak('M-39 -14L-42 -45C-34 -45 -23 -37 -16 -30Q0 -35 16 -30C23 -37 34 -45 42 -45L39 -14C48 2 43 20 26 28C13 34 -13 34 -26 28C-43 20 -48 2 -39 -14Z', '#000', zand, 3.2)
        + lijn('M-33 -21L-35 -35L-24 -27M33 -21L35 -35L24 -27', rood, 2.2) + lijn('M0 -32v12M-9 -31l2 9M9 -31l-2 9M-42 2l11 1M-41 11l10 -2M42 2l-11 1M41 11l-10 -2', donker, 2.8)
        + lijn('M-28 -2Q-19 7 -10 0M10 0Q19 7 28 -2', zand, 2.8) + vlak('M-5 8H5L0 14Z', rood, rood, 1.4) + lijn('M0 14V18M0 18Q-6 24 -11 19M0 18Q6 24 11 19', zand, 2.2)
        + lijn('M-20 15L-58 9M-20 19L-57 23M20 15L58 9M20 19L57 23', '#8a7a66', 1.4), -7)
      + op(300, -26, leef('z 2 8 0', buis('M0 0C30 -6 44 18 41 56C38 96 24 118 34 148C40 164 56 160 56 146', zand, 21) + stip(-3, 1, 12.5, '#000') + lijn('M33 40l17 4M33 62l16 3M28 84l16 4M24 104l17 3', donker, 3.4)));
    s += op(204, -19, kat);

    // kluwen wol en een muisje aan de andere kant, de draad loopt naar de kat
    s += lijn('M-420 -22C-380 -14 -372 -30 -340 -22C-316 -16 -300 -20 -262 -20H-150C-110 -20 -104 -44 -84 -40C-64 -36 -78 -14 -98 -20C-60 -22 -20 -18 20 -20C70 -24 96 -20 128 -24C150 -26 164 -40 186 -40', rood, 2.4)
      + op(-446, -61, '<circle r="42" fill="#000" stroke="' + rood + '" stroke-width="3"/>' + lijn('M-39 -14C-18 -34 14 -40 30 -29M-42 -2C-18 -26 20 -32 38 -17M-41 10C-16 -14 24 -20 42 -4M-34 24C-30 -2 -14 -28 8 -41M-22 35C-20 8 -4 -20 24 -34M-8 41C-6 24 2 12 14 2M8 41C10 30 16 20 26 12M24 34C26 28 30 22 36 18', '#8a4b3d', 2.2))
      + op(-256, -20, leef('z 5 5 .3', lijn('M-26 -4C-52 2 -56 -22 -76 -18C-88 -15 -88 -4 -98 -6', donker, 3))
        + vlak('M-28 0C-40 -16 -34 -44 -10 -48C0 -50 8 -48 14 -44C26 -48 42 -42 54 -30C56 -26 52 -23 46 -22C38 -18 30 -16 26 -16L24 0Z', '#000', '#a08c78', 2.8)
        + '<circle cx="12" cy="-50" r="12" fill="#000" stroke="#a08c78" stroke-width="2.8"/>' + lijn('M7 -50a5.5 5.5 0 0 1 10 -2', rood, 2) + stip(33, -34, 2.4, zand) + stip(54, -29, 3, rood)
        + lijn('M44 -26L58 -18M42 -25L50 -14', '#8a7a66', 1.4) + lijn('M26 -16C30 -12 32 -8 36 -10M-10 0C-22 -8 -16 -26 -2 -24C10 -22 10 -6 2 0H12', '#a08c78', 2.4));

    // hond, zittend, neus omhoog naar de kat
    s += op(-484, 490, op(-74, -16, leef('z 9 3.2 0', buis('M4 0C-20 -4 -32 -20 -28 -46C-27 -54 -22 -60 -18 -64', bruin, 17)))
      + vlak('M8 -214C-14 -186 -44 -146 -64 -104C-84 -62 -92 -24 -80 0H72C80 -10 70 -20 54 -20C50 -52 58 -88 64 -124C68 -152 62 -176 54 -194Z', '#000', bruin, 3.4)
      + lijn('M27 -96C22 -66 24 -40 24 -20C24 -10 26 -4 32 0M-26 -92C4 -92 20 -64 10 -36C4 -22 -6 -16 -16 -14C8 -18 24 -12 26 0M58 0v-9M65 -1v-8M12 0v-8M19 0v-7', bruin, 3)
      + vacht([[52, -150, -6, 14], [44, -140, -6, 14], [54, -128, -6, 13], [42, -118, -5, 13], [-34, -132, -7, 13], [-24, -128, -7, 13], [-48, -104, -6, 13], [-62, -72, -4, 13], [-52, -66, -4, 13], [-14, -78, 4, 12], [-4, -66, 3, 12], [-70, -40, -2, 12], [-60, -30, -1, 12], [-34, -40, 2, 12]], donker)
      + op(26, -204, vlak('M-20 14C-30 -14 -18 -50 14 -56C28 -58 41 -53 47 -43C58 -43 70 -43 79 -38C87 -33 88 -18 80 -12C72 -6 62 -7 54 1C46 10 38 14 28 16Z', '#000', bruin, 3.4)
        + `<ellipse cx="80" cy="-33" rx="8" ry="6.5" fill="${donker}"/>` + lijn('M80 -14C72 -12 62 -14 55 -20', bruin, 2.6) + stip(43, -33, 4.4, zand) + lijn('M35 -43Q43 -47 50 -41', bruin, 2.4) + lijn('M61 -28h.1M68 -30h.1M66 -23h.1', donker, 3)
        + vlak('M0 -46C-20 -38 -34 -10 -32 16C-30 32 -10 30 -4 12C2 -8 14 -30 0 -46Z', '#000', bruin, 3.2) + vacht([[-10, -26, -7, 14], [-18, -8, -4, 14], [-8, -6, -5, 14], [-24, 8, 0, 11]], donker), -14)
      + lijn('M6 -188C20 -174 42 -172 59 -178', rood, 8) + op(38, -174, leef('z 14 3.2 .2', lijn('M0 0V6', goud, 2.4) + `<circle cy="14" r="8" fill="#000" stroke="${goud}" stroke-width="2.8"/>`)));

    // tak met twee vogels
    const bl = (x, y, h, k, sch) => op(x, y, vlak('M0 0C8 -14 24 -16 38 -4C26 8 10 10 0 0Z', '#000', k, 2.4) + lijn('M4 -1Q18 -5 32 -4M12 -3l5 -5M20 -4l5 -4M14 -2l6 4', k, 1.5), h, sch);
    const vogel = (rug, borst) => vlak('M-34 6C-30 -20 -14 -32 0 -38C4 -52 26 -54 32 -40L43 -36L32 -31C34 -10 22 10 0 14C-10 16 -22 14 -34 6Z', '#000', rug, 2.8)
      + lijn('M-28 2L-62 20L-54 24L-22 12M-60 21L-40 9', rug, 2.6) + lijn('M4 -22C-8 -26 -24 -14 -30 4C-14 8 0 0 4 -22ZM-22 2C-14 0 -6 -6 -2 -14', rug, 2.2)
      + lijn('M31 -27C32 -10 20 6 4 9M25 -22C26 -10 18 0 8 4M20 -18C20 -10 15 -5 10 -2', borst, 2.6) + stip(20, -42, 2.6, zand) + lijn('M-2 14V25M8 13V25', donker, 2.4);
    s += op(486, 0, lijn('M122 300C80 304 30 316 -30 314C-62 313 -88 304 -112 292M40 312C28 296 10 288 -8 274M-40 314C-58 326 -72 330 -92 334', donker, 4.6) + lijn('M122 306C80 310 40 320 6 320', '#4b3828', 2.4)
      + bl(-112, 292, 188, mos, .68) + bl(-92, 304, 100, blad, .74) + bl(-92, 334, 162, mos, .84) + bl(-70, 328, 70, blad, .7) + bl(-8, 274, 222, mos, .8) + bl(12, 290, 140, blad, .6) + bl(104, 302, 60, mos, .8) + bl(88, 303, -60, blad, .75) + bl(20, 317, 80, mos, .7)
      + op(62, 278, leef('z 2.5 6 .2', vogel(bruin, rood))) + op(-40, 288, leef('z 2.5 7 .7', op(0, 0, vogel('#7c93a0', goud), 0, .82).replace('scale(0.82)', 'scale(-0.82 0.82)'))));

    // konijn in het gras
    s += op(500, 488, op(26, -88, leef('z 3 6 .5', vlak('M-2 2C-16 -18 -20 -52 -8 -58C4 -54 10 -24 8 2Z', '#000', zand, 2.8) + lijn('M-2 -6C-8 -22 -10 -36 -7 -46', rood, 2)))
      + vlak('M-74 0C-92 -22 -78 -66 -38 -74C-18 -78 0 -74 10 -66C10 -86 26 -98 44 -92C60 -88 70 -76 68 -66C66 -56 54 -52 42 -52C44 -36 42 -20 38 -8C46 -8 52 -4 50 0Z', '#000', zand, 3)
      + op(40, -88, leef('z 3 7 .1', vlak('M-4 2C-10 -22 -6 -56 6 -60C16 -52 14 -20 8 4Z', '#000', zand, 2.8) + lijn('M2 -4C0 -20 2 -36 6 -46', rood, 2)))
      + `<circle cx="-78" cy="-18" r="12" fill="#000" stroke="${zand}" stroke-width="2.8"/>` + lijn('M-46 0C-60 -20 -48 -48 -22 -46C0 -44 6 -20 -8 -8H10Q16 -6 14 0M24 -2C22 -14 24 -26 28 -36', zand, 2.6)
      + stip(48, -76, 3.2, zand) + vlak('M64 -72h6l-3 5Z', rood) + lijn('M58 -64L80 -60M58 -62L78 -54', '#8a7a66', 1.4) + vacht([[-52, -62, -7, 8], [-40, -58, -7, 8], [-62, -46, -5, 9], [-64, -30, -3, 9], [-26, -64, -6, 7]], donker));
    const gras = (a, b, z) => lijn(reeks(Math.round((b - a) / 9), i => { const x = a + i * 9 + toeval(z + i) * 6, h = 7 + toeval(z + i + 40) * 13, w = (toeval(z + i + 80) - .5) * 14; return `M${r1(x)} 493q${r1(w * .2)} ${r1(-h * .6)} ${r1(w)} ${r1(-h)}`; }), blad, 2.3);
    s += lijn('M-606 494Q-480 488 -352 495M356 495Q480 488 606 494', blad, 2.6) + gras(-602, -568, 1) + gras(-396, -354, 20) + gras(360, 416, 40) + gras(566, 602, 60);
    return s;
  },
  lucht(x, s) {                                // twee dieren lopen om de klok heen: elke afdruk komt op en dooft langzaam
    const m = Math.min(s.b, s.h) / 800;
    const loop = (route, tijd, start, k, maat, tenen) => {
      const f = s.t / 1000 / tijd + start, u = f - Math.floor(f), stap = .026;
      for (let i = Math.floor(u / stap); i >= 0 && i > u / stap - 11; i--) {
        const v = i * stap; if (v > 1) continue;
        const p = route(v), q = route(v + .004), h = Math.atan2((q[1] - p[1]) * s.h, (q[0] - p[0]) * s.b), z = i % 2 ? 1 : -1;
        const px = p[0] * s.b - Math.sin(h) * z * maat * .8 * m, py = p[1] * s.h + Math.cos(h) * z * maat * .8 * m, oud = u / stap - i;
        x.globalAlpha = .62 * Math.min(1, oud * 1.4) * Math.pow(Math.max(0, 1 - oud / 11), .8) * vrij(px, py, maat * m);
        if (x.globalAlpha < .02) continue;
        x.save(); x.translate(px, py); x.rotate(h + 1.5708); x.scale(maat * m / 20, maat * m / 20); x.fillStyle = k;
        x.beginPath(); x.moveTo(0, -2); x.bezierCurveTo(7, -2, 12, 8, 9, 12); x.bezierCurveTo(6, 15, 3, 11, 0, 11); x.bezierCurveTo(-3, 11, -6, 15, -9, 12); x.bezierCurveTo(-12, 8, -7, -2, 0, -2); x.fill();
        [[-11, -3, -.4], [-4.5, -10, -.12], [4.5, -10, .12], [11, -3, .4]].forEach(t => { x.save(); x.translate(t[0], t[1]); x.rotate(t[2]); x.scale(1, 1.5); x.beginPath(); x.arc(0, 0, tenen, 0, 7); x.fill(); x.restore(); });
        x.restore();
      }
    };
    loop(v => [-.04 + v * 1.1, .925 + .03 * Math.sin(v * 9)], 74, .35, '#a07a52', 17, 3.3);
    loop(v => [.6 - v * .66, .055 + .02 * Math.sin(v * 8)], 88, .12, '#8f8470', 12, 2.9);
  }
});
