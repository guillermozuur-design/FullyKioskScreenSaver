/* --- Thema ketikoti: verbroken ketting, banen pangistof, faya lobi --- */
Object.assign(THEMA.ketikoti, {
  decor() {
    const RD = '#b34a3c', OR = '#cc7a3e', GD = '#c49a48', GR = '#5a8a62', WT = '#b5ac99', BL = '#52749e', IJ = '#8a867e', IJD = '#4c4a45', LOOF = '#4c7a5a', LOOFD = '#2c4a37';
    // schakels: om en om plat en op zijn kant, langs een kromme van p0 via p1 naar p2
    const plat = vlak('M-9 -11H9A11 11 0 0 1 9 11H-9A11 11 0 0 1 -9 -11Z', 'none', IJ, 6.4) + lijn('M-9 -12.6H9', '#b3aea3', 1.4), kant = lijn('M-12 0H12', '#6d6a63', 7) + lijn('M-11 -1.6H11', '#a29d92', 1.4);
    const ketting = (p0, p1, p2, stap) => {
      let s = '', t = 0, i = 0, plt = '';
      const P = u => [0, 1].map(k => (1 - u) * (1 - u) * p0[k] + 2 * u * (1 - u) * p1[k] + u * u * p2[k]);
      while (t <= 1) { const a = P(t), b = P(t + .002), h = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3, v = Math.hypot(b[0] - a[0], b[1] - a[1]) / .002; if (i % 2) s += op(a[0], a[1], kant, h); else plt += op(a[0], a[1], plat, h); t += (stap || 23) / v; i++; }
      return plt + s;
    };
    const breuk = lijn('M13 -19C12 -12 6 -11 0 -11H-9A11 11 0 0 0 -9 11H-1C7 11 13 14 21 9', IJ, 6.4) + lijn('M-9 -12.6H1', '#b3aea3', 1.4);
    // faya lobi: bol van vierpuntige bloempjes op dunne buisjes
    const ster4 = (r, k, v, h) => { let d = ''; for (let i = 0; i < 4; i++) { const a = i * 1.5708 + (h || 0), c = Math.cos(a), t = Math.sin(a), P = (x, y) => r1(x * r * c - y * r * t) + ' ' + r1(x * r * t + y * r * c); d += `M0 0C${P(-.36, -.3)} ${P(-.34, -.72)} ${P(0, -1)}C${P(.34, -.72)} ${P(.36, -.3)} 0 0Z`; } return vlak(d, v, k, 2.1) + stip(0, 0, 2.6, GD); };
    const blad = (l, b) => vlak(`M0 0C${-b} ${r1(-l * .25)} ${r1(-b * .95)} ${r1(-l * .7)} 0 ${-l}C${r1(b * .95)} ${r1(-l * .7)} ${b} ${r1(-l * .25)} 0 0Z`, '#060b08', LOOF, 2.4) + lijn(`M0 -4V${r1(-l * .88)}` + reeks(4, i => `M0 ${r1(-l * (.2 + i * .16))}L${r1(-b * .5)} ${r1(-l * (.3 + i * .16))}M0 ${r1(-l * (.2 + i * .16))}L${r1(b * .5)} ${r1(-l * (.3 + i * .16))}`), LOOFD, 1.5);
    const faya = (R, z) => {
      const pl = []; [[1, 10], [.6, 7], [.24, 3]].forEach((q, i) => { for (let j = 0; j < q[1]; j++) { const a = j * 6.283 / q[1] + i * .4 + z; pl.push([Math.cos(a) * R * q[0], Math.sin(a) * R * q[0] * .8 - R * .1 * (1 - q[0]), i, z + j + i * 5]); } });
      return lijn(pl.slice(0, 10).map(p => `M0 ${r1(R * .75)}Q${r1(p[0] * .4)} ${r1(R * .3)} ${r1(p[0])} ${r1(p[1])}`).join(''), '#6b2f28', 1.8) + pl.map((p, n) => op(p[0], p[1], ster4(r1(R * .33 + 3), [RD, '#c25a3c', OR][p[2]], ['#180806', '#1f0a07', '#271108'][p[2]], toeval(p[3]) * 1.57))).join('');
    };
    // pangi: geruite baan met kruissteekruiten, licht golvend zoals hangende stof
    const pangi = (x0, x1, y0, y1, z) => {
      const G = (x, y) => r1(x + 4 * Math.sin(y / 74 + z) * ((x - x0) / (x1 - x0) * .6 + .4)), W = (x, y) => r1(y + 3 * Math.sin((x - x0) / 15 + z));
      const vert = x => { let d = ''; for (let y = y0; y <= y1; y += 15) d += (d ? 'L' : 'M') + G(x, y) + ' ' + W(x, y); return d; }, hor = y => { let d = ''; for (let x = x0; x <= x1; x += 6) d += (d ? 'L' : 'M') + G(x, y) + ' ' + W(x, y); return d + `L${G(x1, y)} ${W(x1, y)}`; };
      const b = x1 - x0; let s = '';
      [[.12, GR, 2], [.17, GR, 2], [.29, RD, 5], [.36, GD, 2], [.64, GD, 2], [.71, RD, 5], [.83, GR, 2], [.88, GR, 2]].forEach(q => { s += lijn(vert(x0 + b * q[0]), q[1], q[2]).replace('/>', ' opacity=".62"/>'); });
      const blok = 96; let i = 0;
      for (let y = y0 + 8; y < y1 - 20; y += blok, i++) {
        [[0, RD, 5], [8, GD, 2], [18, GR, 2], [23, GR, 2]].forEach(q => { if (y + q[0] < y1 - 4) s += lijn(hor(y + q[0]), q[1], q[2]).replace('/>', ' opacity=".62"/>'); });
        const m = y + 59; if (m > y1 - 26) continue;
        const cx = G((x0 + x1) / 2, m); let d = '';
        for (let r = -3; r <= 3; r++) for (let k = -3; k <= 3; k++) if (Math.abs(r) + Math.abs(k) === 3 || (r === 0 && k === 0)) d += `M${r1(cx + k * 7.4 - 2.6)} ${r1(m + r * 7.4 - 2.6)}l5.2 5.2m0 -5.2l-5.2 5.2`;
        s += lijn(d, [WT, OR, BL][i % 3], 2);
      }
      s += lijn(vert(x0) + vert(x1) + hor(y0), RD, 2.8) + lijn(hor(y1) + hor(y1 - 6), GD, 2.4);
      let fr = ''; for (let x = x0 + 2; x < x1; x += 6) fr += `M${G(x, y1)} ${W(x, y1)}l${r1((toeval(x) - .5) * 5)} 13`;
      return s + lijn(fr, WT, 1.6).replace('/>', ' opacity=".7"/>');
    };
    const bloei = (x, y, R, z, sec) => op(x, y, leef(`z 1.8 ${sec} ${r1(z * 3.3 % 10) / 10}`, faya(R, z)));
    let s = '';
    s += pangi(-601, -511, -184, 478, 0) + pangi(511, 601, -184, 478, 2);
    s += [-1, 1].map(z => lijn(`M${z * 506} -184H${z * 606}`, GD, 5)).join('');
    // twee helften van de ketting; de laatste schakel is opengebroken
    [-1, 1].forEach(z => {
      s += op(z * 500, -150, leef(`z 1.4 ${z > 0 ? 9 : 10} ${z > 0 ? .1 : .6}`, `<g transform="scale(${z} 1)">` + op(-355, 54, breuk, 205, 1.12) + ketting([0, 0], [-160, 170], [-330, 64]) + '</g>')) + `<circle cx="${z * 508}" cy="-150" r="9" fill="#000" stroke="${GD}" stroke-width="4"/>`;
    });
    s += op(-104, -44, leef('d 4 4 9 .2', lijn('M-10 8C-10 -4 -2 -11 11 -9', IJ, 6.4) + lijn('M-9 3C-7 -5 0 -10 8 -10', '#b3aea3', 1.4)), 20) + op(106, -40, leef('d 4 4 10 .7', lijn('M10 8C10 -4 2 -11 -11 -9', IJ, 6.4) + lijn('M9 3C7 -5 0 -10 -8 -10', '#b3aea3', 1.4)), -30);
    s += lijn('M0 -24V-60M0 -30Q-30 -34 -52 -30M0 -30Q30 -34 52 -30', LOOFD, 3.4) + [[-8, -36, -68, 78, 22], [8, -36, 68, 78, 22], [-6, -48, -104, 60, 17], [6, -48, 104, 60, 17], [-20, -90, -62, 82, 20], [20, -90, 62, 82, 20]].map(q => op(q[0], q[1], blad(q[3], q[4]), q[2])).join('') + bloei(0, -108, 62, 1, 11);
    [-1, 1].forEach(z => {
      s += lijn(`M${z * 440} 494C${z * 440} 440 ${z * 400} 420 ${z * 392} 400M${z * 440} 494Q${z * 452} 380 ${z * 458} 300M${z * 440} 494Q${z * 480} 460 ${z * 490} 430`, LOOFD, 3.6);
      [[440, 488, -62, 74, 22], [448, 488, 62, 70, 21], [450, 380, -58, 62, 18], [452, 370, 58, 58, 17], [412, 430, -88, 62, 18], [455, 335, -40, 52, 15], [456, 335, 44, 50, 15]].forEach(q => { s += op(z * q[0], q[1], blad(q[3], q[4]), z * q[2]); });
      s += bloei(z * 458, 262, 46, 2 + z, 10) + bloei(z * 392, 400, 40, 5 + z, 12) + bloei(z * 492, 418, 44, 7 + z, 11);
    });
    return s;
  },
  lucht(x, s) {                               // losse faya lobi-bloempjes die vrij omhoog zweven
    const k = ['#a8483b', '#b87038', '#a88440'];
    for (let i = 0; i < 26; i++) {
      const f = s.t / 1000 / (50 + 30 * toeval(i)) + toeval(i + 33), n = Math.floor(f), q = f - n;
      const px = (toeval(i * 5 + n * 3) + Math.sin(s.t / 5000 + i) * .02) * s.b, py = (1.05 - q * 1.1) * s.h, R = (i % 3 ? 3 + 2 * toeval(i) : 7 + 3 * toeval(i)) * s.h / 800;
      x.globalAlpha = .75 * vrij(px, py, R + 4);
      if (x.globalAlpha < .02) continue;
      x.save(); x.translate(px, py); x.rotate(i + s.t / 9000 * (i % 2 ? 1 : -1)); x.fillStyle = k[i % 3]; x.beginPath();
      for (let j = 0; j < 4; j++) { x.rotate(Math.PI / 2); x.moveTo(0, 0); x.quadraticCurveTo(-R * .5, -R * .5, 0, -R); x.quadraticCurveTo(R * .5, -R * .5, 0, 0); }
      x.fill(); x.restore();
    }
  }
});
