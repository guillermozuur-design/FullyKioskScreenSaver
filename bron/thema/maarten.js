/* --- Thema maarten: lampionnen aan stokken steken van opzij het beeld in, suikerbiet met lichtje, stoet over de dijk --- */
Object.assign(THEMA.maarten, {
  decor() {
    const oranje = '#cf7a35', goud = '#d6a24b', rood = '#b5503c', hout = '#7d5d42', creme = '#b8a684', dof = '#6d6048', blauw = '#5b7396', groen = '#61794c', licht = '#dca24c';
    let s = '';
    // lange buigzame stokken staan in de grond en buigen boven de klok; de lampions hangen eraan en wiegen
    const boog = z => `M${z * 600} ${z < 0 ? 492 : 482}C${z * 604} 250 ${z * 606} 70 ${z * 598} -10C${z * 584} -112 ${z * 470} -178 ${z * 300} -184`;
    const hang = (x, y, sec, f, inhoud, l) => op(x, y, leef(`z 5 ${sec} ${f}`, lijn(`M0 0V${l || 12}`, '#8a8172', 1.8) + op(0, l || 12, inhoud)));
    const bodem = (y, b, k) => `<rect x="${-b}" y="${y}" width="${b * 2}" height="6" rx="2" fill="#000" stroke="${k}" stroke-width="2.4"/>`;
    // ronde papieren lampion met ribbels
    const rond = (b, h, k, k2, fase) => { let d = ''; for (let i = 1; i < 8; i++) { const v = i / 8 * 2 - 1, w = b * Math.sqrt(1 - v * v); d += `M${r1(-w)} ${r1(h + v * h)}Q0 ${r1(h + v * h + 7)} ${r1(w)} ${r1(h + v * h)}`; }
      return `<ellipse cy="${h}" rx="${b}" ry="${h}" fill="#000"/>` + leef(`g .45 7 ${fase}`, `<ellipse cy="${h}" rx="${b * .5}" ry="${h * .6}" fill="#5a3114"/>`) + `<ellipse cy="${h}" rx="${b}" ry="${h}" fill="none" stroke="${k}" stroke-width="3"/>` + lijn(d, k2, 1.9) + bodem(-3, 13, goud) + bodem(h * 2 - 3, 13, goud) + lijn(`M-6 ${h * 2 + 4}v9M0 ${h * 2 + 4}v13M6 ${h * 2 + 4}v9`, k, 2); };
    // vouwlampion: harmonica met zigzagzijden
    const vouw = (b, h, k, k2, fase) => { const m = 7; let l = `M${-b * .7} 3`, r = `M${b * .7} 3`, d = ''; for (let i = 0; i < m; i++) { const y = 3 + h * (i + .5) / m, y2 = 3 + h * (i + 1) / m; l += `L${-b} ${r1(y)}L${r1(-b * .7)} ${r1(y2)}`; r += `L${b} ${r1(y)}L${r1(b * .7)} ${r1(y2)}`; d += `M${-b} ${r1(y)}H${b}`; }
      return `<rect x="${-b * .8}" width="${b * 1.6}" height="${h}" fill="#000"/>` + leef(`g .4 8 ${fase}`, `<rect x="${-b * .5}" y="${h * .18}" width="${b}" height="${h * .7}" rx="10" fill="#4d1f17"/>`) + lijn(l + r, k, 2.8) + lijn(d, k2, 1.8) + bodem(-3, b * .74, goud) + bodem(h + 3, b * .74, goud); };
    const sterL = (R, fase) => { const p = punten(5, R, R * .45); return op(0, R, vlak(p, '#000') + leef(`g .4 9 ${fase}`, vlak(punten(5, R * .62, R * .3), '#5e4417')) + lijn(p, goud, 3) + lijn(reeks(5, i => { const a = i * 1.25664; return `M0 0L${r1(R * Math.sin(a))} ${r1(-R * Math.cos(a))}`; }), '#80622c', 1.8)); };
    const zonL = (R, fase) => op(0, R, vlak(punten(12, R, R * .68), '#000', goud, 2.8) + leef(`g .45 10 ${fase}`, `<circle r="${R * .36}" fill="#5e4417"/>`) + `<circle r="${R * .5}" fill="none" stroke="${oranje}" stroke-width="2.6"/>` + lijn(reeks(12, i => { const a = (i + .0) * .5236; return `M${r1(R * .56 * Math.sin(a))} ${r1(-R * .56 * Math.cos(a))}L${r1(R * .86 * Math.sin(a))} ${r1(-R * .86 * Math.cos(a))}`; }), '#80622c', 1.8));

    [-1, 1].forEach(z => { s += lijn(boog(z), hout, 5.4) + stip(z * 300, -184, 3.8, hout); });
    s += lijn('M-608 494Q-576 484 -538 495', '#4f5c40', 2.8) + lijn('M-588 489q-2 -8 -6 -13M-582 489q0 -8 4 -14M-570 489q-1 -6 -4 -10M-558 491q1 -6 5 -9M-604 492q0 -7 -2 -11', '#4f5c40', 2);
    s += hang(-478, -146, 9, 0, rond(45, 47, oranje, '#8d4f22', 0), 12) + hang(-300, -182, 11, .4, sterL(52, .5), 16)
      + hang(478, -146, 10, .3, vouw(38, 92, rood, '#7a3528', .3), 12) + hang(300, -182, 12, .7, zonL(50, .8), 16);
    // maan en sterren in het midden boven de klok
    s += op(16, -112, vlak('M10 -44A46 46 0 1 0 34 26A38 38 0 0 1 10 -44Z', '#000', creme, 3) + lijn('M-18 -22A36 36 0 0 0 -8 34', dof, 2)
      + leef('g .35 9 .2', vlak(punten(5, 12, 5), goud).replace('<path', '<path transform="translate(38 -20)"')));
    [[-190, -96, 8, .1], [-104, -142, 6, .5], [-84, -56, 5, .8], [124, -128, 9, .3], [196, -70, 6, .6], [228, -150, 5, .9]].forEach(q => { s += op(q[0], q[1], leef(`g .2 ${8 + q[3] * 5} ${q[3]}`, vlak(punten(4, q[2] * 1.7, q[2] * .45), creme))); });

    // suikerbiet aan een stok: kapje, bladstompjes, uitgesneden ster, maan en sterretjes, wortelpunt
    const biet = 'M-52 -92C-78 -80 -88 -46 -80 -12C-72 26 -44 58 -22 80C-12 92 -8 112 2 128C4 108 8 94 20 80C44 56 72 26 80 -12C86 -46 78 -80 52 -92C28 -100 -28 -100 -52 -92Z';
    const gaten = [vlak(punten(5, 27, 12), '#000').replace('<path', '<path transform="translate(-27 -36) rotate(-8)"'), op(34, -30, vlak('M6 -26A26 26 0 1 0 14 22A22 22 0 0 1 6 -26Z', '#000')), op(2, 26, vlak(punten(5, 15, 6.5), '#000')), stip(-32, 18, 5, '#000'), stip(-50, -2, 4, '#000'), stip(38, 16, 5, '#000'), stip(2, -70, 5, '#000'), stip(-3, 56, 4, '#000')].join('');
    const rand = gaten.replace(/fill="#000"/g, `fill="#000" stroke="${oranje}" stroke-width="5"`), vol = gaten.replace(/#000/g, licht);
    s += lijn('M-603 262Q-560 212 -474 208', hout, 4.6) + stip(-474, 208, 3.6, hout) + lijn('M-608 250l10 8M-608 258l10 8', dof, 2.4) + op(-474, 210, leef('z 2.4 13 .1', lijn('M0 0L-46 62M0 0L46 62', '#8a8172', 1.8)
      + op(0, 156, lijn('M-24 -106C-34 -122 -40 -124 -46 -134M-10 -108C-12 -124 -20 -130 -18 -142M6 -108C6 -122 14 -128 12 -142M20 -106C28 -118 36 -120 40 -132', groen, 7) + lijn('M-24 -106C-34 -122 -40 -124 -46 -134M-10 -108C-12 -124 -20 -130 -18 -142M6 -108C6 -122 14 -128 12 -142M20 -106C28 -118 36 -120 40 -132', '#000', 2.4)
        + vlak(biet, '#000', creme, 3.2) + vlak('M-52 -92C-40 -110 40 -110 52 -92C28 -84 -28 -84 -52 -92Z', '#000', creme, 2.8)
        + lijn('M-79 -30C-72 -28 -68 -26 -62 -27M-72 8C-64 12 -58 12 -52 9M78 -8C70 -4 66 -4 60 -6M-46 46C-38 50 -34 50 -26 46M52 44C44 48 38 48 30 46M-14 86C-6 88 4 88 12 84M-6 102C-2 103 2 103 6 100M72 -56C66 -52 62 -52 56 -54M-74 -62C-68 -58 -62 -58 -58 -62', dof, 2)
        + lijn('M-20 80C-34 88 -36 98 -46 102M14 90C26 96 28 106 38 108', dof, 2)
        + rand + leef('g .5 5 .3', vol))));

    // stoet over de dijk: kinderen op de rug gezien, met haar tussen muts en sjaal
    const kind = (x, y, h, jas, muts, haar, vlecht, soort, fase) => op(x, y,
      lijn('M-8 -26V-6M8 -26V-9', dof, 7) + lijn('M-8 -26V-10M8 -26V-13', '#000', 2) + vlak('M-14 -9H-3V0H-15ZM3 -12H14L15 -3H3Z', '#000', dof, 2.4)
      + lijn('M12 -66C20 -58 22 -48 21 -38', jas, 10) + lijn('M12 -66C20 -58 22 -48 21 -38', '#000', 5) + stip(21, -35, 4, muts)
      + vlak('M-13 -74C-18 -56 -21 -40 -23 -24Q0 -19 22 -24C20 -42 17 -58 13 -74Z', '#000', jas, 2.8) + lijn('M0 -40V-23M-8 -46H8', jas, 1.8)
      + lijn('M-10 -66C-18 -62 -24 -60 -33 -64', jas, 10) + lijn('M-9 -66C-18 -62 -24 -60 -33 -64', '#000', 5)
      + vlak('M-13 -90C-17 -80 -15 -73 -11 -71H11C15 -73 17 -80 13 -90Z', '#000', haar, 2.4) + lijn('M-8 -88V-74M-3 -88V-73M3 -88V-73M8 -88V-74', haar, 2.6)
      + lijn('M-13 -73Q0 -67 13 -73', muts, 7) + lijn('M5 -70C9 -62 6 -56 9 -49', muts, 5) + (vlecht ? [-1, 1].map(z => lijn(`M${z * 11} -79l${z * 3} 6l${-z * 2} 5l${z * 3} 5l${-z * 2} 5`, haar, 4) + stip(z * 13, -56, 2.6, muts)).join('') : '')
      + vlak('M-17 -87C-19 -112 19 -112 17 -87Q0 -93 -17 -87Z', '#000', muts, 2.8) + lijn('M-17 -93Q0 -99 17 -93M-7 -97C-7 -101 -5 -104 -3 -106M7 -97C7 -101 5 -104 3 -106', muts, 1.9) + stip(0, -110, 5, muts)
      + lijn('M-30 -48L-48 -108', hout, 3) + stip(-35, -64, 4.4, muts)
      + op(-48, -107, leef(`z 8 ${6 + fase * 3} ${fase}`, lijn('M0 0V8', '#8a8172', 1.5) + (soort ? `<circle cy="24" r="15" fill="#4a2a12" stroke="${oranje}" stroke-width="2.4"/>` + lijn('M-14 19Q0 24 14 19M-14 29Q0 34 14 29', oranje, 1.6) + stip(0, 24, 5, licht) : `<rect x="-11" y="9" width="22" height="30" rx="2" fill="#4a2a12" stroke="${goud}" stroke-width="2.4"/>` + lijn('M-11 17H11M-11 31H11', goud, 1.6) + stip(0, 24, 5, licht)))), 0, h);
    s += kind(454, 470, 1.42, blauw, rood, '#8a6340', 0, 1, .1) + kind(553, 472, 1.2, '#8a6f8e', goud, '#a5713f', 1, 0, .5);
    const gras = reeks(24, i => { const x = 358 + i * 10.4; return `M${r1(x)} ${r1(486 - 16 * Math.sin((x - 350) / 262 * 3.1416))}q-2 -6 ${r1((toeval(i) - .5) * 10)} ${r1(-6 - toeval(i + 30) * 6)}`; });
    s += lijn('M350 488Q480 454 608 486M372 496Q480 474 596 494', '#4f5c40', 2.8) + lijn(gras, '#4f5c40', 2);
    return s;
  },
  lucht(x, s) {                                // herfstblad: draait en zwiert omlaag
    const m = Math.min(s.b, s.h) / 800;
    for (let i = 0; i < 22; i++) {
      const f = s.t / 1000 / (30 + i % 6 * 6) + i * .618, n = Math.floor(f), u = f - n, w = s.t / 1900 + i * 1.7;
      const px = (toeval(i * 11 + n * 7) * 1.1 - .05 + u * .09) * s.b + Math.sin(w) * 24 * m, py = (u * 1.12 - .06) * s.h, L = (7 + i % 4 * 2.2) * m;
      x.globalAlpha = .7 * vrij(px, py, L + 5);
      if (x.globalAlpha < .02) continue;
      x.save(); x.translate(px, py); x.rotate(Math.cos(w) * .9 + i); x.scale(L / 10, L / 10 * (.45 + .55 * Math.abs(Math.sin(w * .8)))); x.strokeStyle = [ORANJE, '#a8573a', '#b08a45', '#7d5d42'][i % 4]; x.fillStyle = '#000'; x.lineWidth = 1.6; x.lineJoin = x.lineCap = 'round';
      x.beginPath();
      if (i % 2) { x.moveTo(0, 14); x.lineTo(0, 7); x.quadraticCurveTo(-9, 9, -7, 3); x.quadraticCurveTo(-13, 0, -7, -3); x.quadraticCurveTo(-9, -10, -2, -8); x.quadraticCurveTo(0, -15, 2, -8); x.quadraticCurveTo(9, -10, 7, -3); x.quadraticCurveTo(13, 0, 7, 3); x.quadraticCurveTo(9, 9, 0, 7); x.lineTo(0, -4); }
      else { x.moveTo(0, 15); x.lineTo(0, 9); x.bezierCurveTo(-10, 4, -8, -6, 0, -13); x.bezierCurveTo(8, -6, 10, 4, 0, 9); x.lineTo(0, -8); x.moveTo(0, 3); x.lineTo(-4, -1); x.moveTo(0, 3); x.lineTo(4, -1); x.moveTo(0, -2); x.lineTo(-3, -5); x.moveTo(0, -2); x.lineTo(3, -5); }
      x.stroke(); x.restore();
    }
    sterren(x, s, 8, ['#a9a596', GOUD]);
  }
});
