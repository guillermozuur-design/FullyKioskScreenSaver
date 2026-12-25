/* --- Thema halloween: kale boom die over de klok buigt, volle maan, web, uitgesneden pompoenen, vleermuizen --- */
Object.assign(THEMA.halloween, {
  decor() {
    const schors = '#6a5240', diep = '#40332b', oranje = '#c96f2e', rib = '#7d451f', gloed = '#e0a044', maan = '#a89a78', web = '#77757c', groen = '#66744a';
    let s = '';

    // maan met zeeën en kraters, dunne wolkenbanden ervoor
    s += op(438, -100, `<circle r="80" fill="#000" stroke="${maan}" stroke-width="3.2"/>`
      + lijn('M-52 -34C-40 -56 -14 -56 -10 -40C-6 -24 -30 -22 -32 -8C-36 6 -60 -6 -52 -34ZM8 -14C26 -28 50 -16 46 4C40 22 18 12 10 22C2 30 -8 4 8 -14Z', '#5d553f', 2.4)
      + `<circle cx="22" cy="-52" r="8" fill="none" stroke="#5d553f" stroke-width="2.2"/><circle cx="-34" cy="34" r="12" fill="none" stroke="#5d553f" stroke-width="2.2"/><circle cx="56" cy="-34" r="5" fill="none" stroke="#5d553f" stroke-width="2"/><circle cx="-4" cy="54" r="6" fill="none" stroke="#5d553f" stroke-width="2"/>`
      + lijn('M-66 26A71 71 0 0 0 40 59', '#5d553f', 2)
      + leef('d 14 0 46 .1', vlak('M-104 56H4Q20 56 19 43Q15 31 -1 34Q-6 15 -27 19Q-38 6 -55 16Q-68 22 -66 34Q-86 30 -97 41Q-108 48 -104 56Z', '#000', '#5d6474', 2.8) + lijn('M-46 28Q-36 24 -30 32M-82 47H-58M-20 47H-4', '#444a58', 2)));

    // boom: hoofdtakken langs vaste punten, spits toelopend, met zijtwijgen; een twijg die niet past wordt korter of blijft weg
    let nerf = '', n = 5, twijg = '', fijn = '';
    const mag = (x, y) => x > -604 && x < 600 && y > -186 && !(x > -508 && y > -16 && y < 190) && !(x > -360 && y > -16);
    const vloei = p => {                       // vloeiende lijn door de punten, als losse stapjes [x, y, richting, deel]
      const uit = [], m = p.length - 1;
      for (let i = 0; i < m; i++) for (let k = 0; k < 6; k++) {
        const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(m, i + 2)], u = k / 6;
        uit.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u)));
      }
      uit.push(p[m]);
      return uit.map((q, i) => { const a = uit[Math.max(0, i - 1)], b = uit[Math.min(uit.length - 1, i + 1)]; return [q[0], q[1], Math.atan2(b[1] - a[1], b[0] - a[0]), i / (uit.length - 1)]; });
    };
    const spitsToe = (q, w) => { const kant = z => q.map(p => { const h = z * (w * Math.pow(1 - p[3], .8) + 1.2) / 2; return r1(p[0] - Math.sin(p[2]) * h) + ' ' + r1(p[1] + Math.cos(p[2]) * h); }); return 'M' + kant(1).concat(kant(-1).reverse()).join('L') + 'Z'; };
    const spruit = (x, y, h, l, diep2) => {
      for (let k = 0; k < 4; k++, l *= .68) {
        const b = (toeval(n++) - .5) * .7, mx = x + Math.cos(h) * l * .5, my = y + Math.sin(h) * l * .5, ex = mx + Math.cos(h + b) * l * .5, ey = my + Math.sin(h + b) * l * .5;
        if (!mag(ex, ey) || !mag(mx, my) || l < 7) continue;
        const d = `M${r1(x)} ${r1(y)}Q${r1(mx)} ${r1(my)} ${r1(ex)} ${r1(ey)}`;
        if (diep2 > 1) twijg += d; else fijn += d;
        if (diep2 > 0) { spruit(mx, my, h + (b > 0 ? -.75 : .75), l * .55, diep2 - 1); spruit(ex, ey, h + b + .42, l * .5, diep2 - 1); spruit(ex, ey, h + b - .38, l * .56, diep2 - 1); }
        return;
      }
    };
    const lijnen = [
      [[[-556, -36], [-522, -76], [-470, -98], [-408, -100], [-340, -120], [-268, -112], [-196, -128], [-128, -118]], 17],
      [[[-556, -44], [-574, -92], [-564, -132], [-580, -170]], 15],
      [[[-526, -74], [-508, -122], [-476, -146], [-452, -178]], 7],
      [[[-440, -98], [-396, -134], [-342, -152], [-296, -178]], 7],
      [[[-404, -101], [-356, -78], [-300, -76], [-244, -54], [-186, -60]], 7],
      [[[-300, -117], [-246, -144], [-196, -152], [-158, -174]], 5],
      [[[-540, 216], [-512, 214], [-488, 204], [-462, 208], [-436, 200]], 7],
      [[[-576, 160], [-590, 138], [-590, 118], [-600, 100]], 5]
    ].map((q, i) => { const p = vloei(q[0]); for (let k = i < 6 ? 5 : 40, z = 1; k < p.length; k += 3, z = -z) spruit(p[k][0], p[k][1], p[k][2] + z * (.6 + toeval(n++) * .35), 46 - 18 * p[k][3], p[k][3] > .85 ? 1 : 2); return spitsToe(p, q[1]); });
    const dik = lijnen[0] + lijnen[1];
    // stam: gebogen lijnen van wortel tot kruin
    const stam = 'M-606 492C-590 470 -588 420 -584 340C-580 240 -580 160 -574 80C-572 20 -580 -20 -567 -52L-546 -46C-551 -20 -546 20 -542 80C-540 160 -536 240 -530 330C-526 410 -522 460 -494 492Z';
    s += lijn(twijg, '#574538', 2.4) + lijn(fijn, '#4d3d32', 1.7) + vlak(lijnen.slice(2).join(''), schors) + vlak(stam, '#000', schors, 6) + vlak(dik, '#000', schors, 6) + vlak(stam, '#000') + vlak(dik, '#000');
    for (let i = 0; i < 9; i++) { const u = (i + .7) / 9.4; nerf += `M${r1(-592 + u * 82)} ${r1(486 - toeval(i) * 40)}C${r1(-583 + u * 52)} ${r1(420)} ${r1(-582 + u * 48)} ${r1(300 - toeval(i + 9) * 40)} ${r1(-579 + u * 40)} ${r1(170 - toeval(i + 20) * 90)}`; if (i % 2) nerf += `M${r1(-576 + u * 32)} ${r1(60 - i * 5)}C${r1(-572 + u * 28)} 20 ${r1(-574 + u * 28)} -20 ${r1(-568 + u * 22)} -60`; }
    s += lijn(nerf, diep, 2.2) + vlak('M-564 262C-572 246 -566 222 -556 222C-546 224 -544 250 -550 264C-555 272 -560 270 -564 262Z', '#000', schors, 2.6)
      + leef('g .1 13 .4', stip(-560, 244, 2.4, gloed) + stip(-552, 244, 2.4, gloed));

    // web in de oksel van de boom, met een spin aan een draad
    const midden = [-470, 262], stralen = [-3.0, -2.55, -2.05, -1.55, -1.05, -.5, 0, .55, 1.05, 1.6, 2.1, 2.65], lang = i => 62 + 20 * toeval(i + 3);
    const wp = (i, u) => { const a = stralen[i % 12], l = lang(i % 12) * u; return [midden[0] + Math.cos(a) * l, midden[1] + Math.sin(a) * l]; };
    let draad = reeks(12, i => { const p = wp(i, 1); return `M${midden[0]} ${midden[1]}L${r1(p[0])} ${r1(p[1])}`; });
    [.2, .36, .53, .71, .9].forEach(u => { draad += reeks(12, i => { const a = wp(i, u), b = wp(i + 1, u), m = wp(i, u * .86), k = wp(i + 1, u * .86); return `M${r1(a[0])} ${r1(a[1])}Q${r1((m[0] + k[0]) / 2)} ${r1((m[1] + k[1]) / 2)} ${r1(b[0])} ${r1(b[1])}`; }); });
    const h1 = wp(3, 1), h2 = wp(10, 1), h3 = wp(11, 1);
    s += lijn(draad, web, 1.5) + lijn(`M${r1(h1[0])} ${r1(h1[1])}L-466 207M${r1(h2[0])} ${r1(h2[1])}L-530 372M${r1(h3[0])} ${r1(h3[1])}L-534 296M${r1(wp(0, 1)[0])} ${r1(wp(0, 1)[1])}L-540 244`, web, 1.5);
    s += op(-420, 262, leef('d 0 12 13 .2', lijn('M0 14V84', web, 1.5) + lijn('M-4 88C-14 80 -18 84 -20 92M-5 91C-14 88 -18 93 -18 101M-5 95C-12 96 -14 101 -13 107M4 88C14 80 18 84 20 92M5 91C14 88 18 93 18 101M5 95C12 96 14 101 13 107', '#8b8890', 1.8) + `<ellipse cy="96" rx="6.5" ry="8" fill="#000" stroke="#8b8890" stroke-width="2.2"/><circle cy="86" r="3.6" fill="#8b8890"/>`));

    // pompoen: ribben, steel en een vriendelijk gezicht met kaarslicht
    const pompoen = (x, y, b, h, gezicht, fase, hoek) => {
      const vorm = (u, w) => `M0 ${r1(-h * .97)}C${r1(b * u * 1.25)} ${r1(-h * 1.09)} ${r1(b * u * 1.32)} ${r1(h * .05)} 0 ${r1(-h * .02)}`;
      let d = vlak(vorm(1) + `C${r1(-b * 1.32)} ${r1(h * .05)} ${r1(-b * 1.25)} ${r1(-h * 1.09)} 0 ${r1(-h * .97)}Z`, '#000', oranje, 3.2);
      d += lijn(vorm(.66) + vorm(-.66) + vorm(.3) + vorm(-.3), rib, 2.2);
      d += vlak(`M-7 ${r1(-h * .93)}C-6 ${r1(-h - 8)} -14 ${r1(-h - 14)} -12 ${r1(-h - 24)}L2 ${r1(-h - 27)}C0 ${r1(-h - 14)} 6 ${r1(-h - 8)} 9 ${r1(-h * .93)}Q0 ${r1(-h * .89)} -7 ${r1(-h * .93)}Z`, '#000', groen, 2.6) + lijn(`M0 ${r1(-h * .94)}C0 ${r1(-h - 6)} -6 ${r1(-h - 14)} -5 ${r1(-h - 22)}`, groen, 1.6);
      const g = b / 100;
      d += `<g transform="translate(0 ${r1(-h * .47)}) scale(${r1(g * 100) / 100})">` + lijn(gezicht, '#000', 9) + vlak(gezicht, '#000', '#a35a24', 5) + leef(`g .45 ${5 + fase * 3} ${fase}`, vlak(gezicht, gloed)) + '</g>';
      return op(x, y, d, hoek || 0);
    };
    const lach = 'M-52 -14L-34 -44L-17 -14ZM52 -14L34 -44L17 -14ZM-7 4L0 -9L7 4ZM-62 12Q-50 22 -40 25L-37 15L-24 19L-22 30Q0 34 14 31L16 20L29 17L32 26Q50 22 62 12Q50 52 14 55L12 44L-2 45L-4 56Q-48 52 -62 12Z';
    const rond = 'M-44 -22A13 16 0 1 0 -18 -22A13 16 0 1 0 -44 -22ZM18 -22A13 16 0 1 0 44 -22A13 16 0 1 0 18 -22ZM-48 14Q0 44 48 14Q38 48 8 50V40H-8V50Q-38 48 -48 14Z';
    const scheef = 'M-50 -16Q-36 -40 -16 -22Q-32 -10 -50 -16ZM50 -16Q36 -40 16 -22Q32 -10 50 -16ZM-6 4L0 -6L6 4ZM-44 18H44Q34 46 18 46V34H4V48H-16V36H-26V44Q-40 38 -44 18Z';
    s += pompoen(568, 486, 37, 66, rond, .3, 3) + pompoen(389, 488, 34, 54, scheef, .8, -4) + pompoen(479, 490, 72, 126, lach, 0);
    s += op(-440, 488, pompoen(0, 0, 38, 60, rond, .55, 4));
    // ranken en gras
    s += lijn('M482 348C500 326 530 340 552 328C574 318 590 330 584 342C578 350 568 342 574 336', groen, 2.4) + op(532, 335, vlak('M0 0C-4 -14 4 -24 14 -20C22 -28 34 -18 28 -8C34 2 20 10 12 4C6 8 0 6 0 0Z', '#000', groen, 2.2) + lijn('M2 0L22 -10M12 -5L14 -14', groen, 1.5), -40);
    const gras = (a, b, z) => reeks(Math.round((b - a) / 8), i => { const x = a + i * 8 + toeval(z + i) * 5, h = 6 + toeval(z + i + 40) * 12, w = (toeval(z + i + 80) - .5) * 14; return `M${r1(x)} 494q${r1(w * .2)} ${r1(-h * .6)} ${r1(w)} ${r1(-h)}`; });
    s += lijn(gras(-500, -478, 9) + gras(-404, -372, 30) + gras(352, 370, 60) + gras(590, 606, 90), '#4d5a3c', 2.2) + lijn('M-608 496Q-500 490 -366 496M350 496Q480 491 608 496', diep, 2.6);
    return s;
  },
  lucht(x, s) {                                // vleermuizen trekken in een losse boog over, met slaande vleugels
    sterren(x, s, 12, ['#a9a596', '#8b8478']);
    const m = Math.min(s.b, s.h) / 800;
    for (let i = 0; i < 9; i++) {
      const f = s.t / 1000 / (46 + i * 5) + i * .618, n = Math.floor(f), u = f - n, z = i % 2 ? 1 : -1, L = (15 + toeval(i + n) * 15) * m;
      const px = (z > 0 ? u * 1.2 - .1 : 1.1 - u * 1.2) * s.b, basis = i % 3 === 2 ? .87 : .11, py = (basis + .07 * Math.sin(u * 7 + i * 2) + .05 * (toeval(i * 7 + n) - .5)) * s.h;
      x.globalAlpha = .8 * vrij(px, py, L * 1.5);
      if (x.globalAlpha < .02) continue;
      const slag = Math.sin(s.t / 210 + i * 2) * (.55 + .45 * Math.sin(s.t / 1700 + i));
      x.save(); x.translate(px, py + slag * 2 * m); x.rotate(z * .12 * Math.cos(u * 7 + i * 2)); x.scale(L / 20, L / 20); x.fillStyle = '#4c4658'; x.strokeStyle = '#8a8199'; x.lineWidth = 1.5; x.lineJoin = 'round';
      const t = -9 * slag, w = 30 - 4 * Math.abs(slag);
      x.beginPath(); x.moveTo(0, -4); x.lineTo(2.2, -9); x.lineTo(4, -4.5);
      x.quadraticCurveTo(12, -9 + t * .7, w, -5 + t); x.quadraticCurveTo(w - 6, -1 + t * .8, w - 7, 6 + t * .5); x.quadraticCurveTo(w - 13, t * .4, 12, 7 + t * .1); x.quadraticCurveTo(8, 3, 0, 11);
      x.quadraticCurveTo(-8, 3, -12, 7 + t * .1); x.quadraticCurveTo(13 - w, t * .4, 7 - w, 6 + t * .5); x.quadraticCurveTo(6 - w, -1 + t * .8, -w, -5 + t); x.quadraticCurveTo(-12, -9 + t * .7, -4, -4.5); x.lineTo(-2.2, -9); x.closePath();
      x.fill(); x.stroke(); x.restore();
    }
  }
});
