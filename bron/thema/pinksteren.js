/* --- Thema pinksteren: neerdalende duif, kring van vlammen, pinksterbloemen --- */
Object.assign(THEMA.pinksteren, {
  decor() {
    const W1 = '#cfc8ba', W2 = '#8f897d', LILA = '#a48bb8', LILAD = '#6d5a80', G1 = '#54785a', G2 = '#2f4a38', RO = '#b8483c', OR = '#c9793a';
    const veer = (l, b, k, w) => vlak(`M0 0C${-b} ${r1(l * .3)} ${r1(-b * 1.1)} ${r1(l * .86)} 0 ${l}C${r1(b * 1.1)} ${r1(l * .86)} ${b} ${r1(l * .3)} 0 0Z`, '#0a0a09', k, w || 2.2);
    const duif = () => {
      const vleugel = () => {
        const P = t => [14 * (1 - t) * (1 - t) + 2 * 84 * t * (1 - t) + 168 * t * t, -112 * (1 - t) * (1 - t) - 2 * 196 * t * (1 - t) - 142 * t * t];
        let s = '';
        for (let i = 8; i >= 0; i--) { const p = P(.72 + i * .035); s += op(p[0], p[1], veer(r1(64 + 26 * Math.sin((i + 1) / 9 * 2.2)), 9, W1) + (i % 2 ? '' : lijn('M0 18V52', W2, 1.2)), -14 - i * 8.6); }
        for (let i = 8; i >= 0; i--) { const p = P(.1 + i * .072); s += op(p[0], p[1], veer(48 + i * 2, 8.5, W1), 4 - i * 2.4); }
        for (let i = 13; i >= 0; i--) { const p = P(.1 + i * .066); s += op(p[0], p[1], veer(r1(25 + i * .6), 7.5, W2, 2), 2 - i * 4.4); }
        const q = P(1);
        return s + lijn(`M14 -112Q84 -196 ${q[0]} ${q[1]}`, W1, 4.6);
      };
      let s = [-3, 3, -2, 2, -1, 1, 0].map(i => op(i * 3.4, -128, veer(56 - Math.abs(i) * 3, 9.5, W1) + lijn('M0 18V42', W2, 1.2), 180 + i * 13)).join('');
      s += vleugel() + `<g transform="scale(-1 1)">${vleugel()}</g>`;
      // borst, hals en opzij gedraaide kop
      s += vlak('M0 -140C-20 -138 -31 -116 -28 -94C-26 -76 -15 -66 -13 -56C-16 -40 -7 -28 5 -29C10 -29 14 -32 16 -36L27 -34L18 -44C19 -51 16 -55 15 -60C19 -70 27 -78 28 -94C30 -116 20 -138 0 -140Z', '#1b1a17', W1, 3.2);
      s += lijn('M-15 -114q5 6 10 0q5 6 10 0q5 6 10 0M-19 -99q5 6 9.5 0q5 6 9.5 0q5 6 9.5 0q5 6 9.5 0M-14 -84q5 6 9.5 0q5 6 9.5 0q5 6 9.5 0M-6 -70q4 5 7 0q4 5 7 0', W2, 1.7) + stip(8, -43, 2.6, W1) + lijn('M17 -40L25 -35', OR, 2.6);
      return s;
    };
    // vuurtong: slank, met een krul in de punt; m = 1 of -1 voor de kant
    const vlam = (h, f, m) => leef(`z 4 ${5 + r1(f * 3)} ${r1(f * 10) / 10}`, `<g transform="scale(${r1(m * h / .8) / 100} ${r1(h / .8) / 100})">` + vlak('M0 0C-15 -3 -20 -20 -12 -36C-5 -50 7 -58 1 -80C17 -66 21 -50 15 -36C24 -20 14 -2 0 0Z', '#140504', RO, 3.6) + lijn('M1 -9C-8 -14 -8 -25 -1 -34C5 -42 9 -47 8 -57', OR, 3) + lijn('M5 -10C10 -16 9 -24 6 -29', GOUD, 2.6) + '</g>');
    // pinksterbloem: tros met vierbladige bloempjes, knoppen bovenin, hauwtjes en smalle geveerde blaadjes
    const kruisbloem = (r, z) => {
      let d = '', n = '';
      for (let i = 0; i < 4; i++) {
        const a = i * 1.5708 + z * .7, c = Math.cos(a), t = Math.sin(a), P = (x, y) => r1((x * c - y * t) * r) + ' ' + r1((x * t + y * c) * r);
        d += `M0 0C${P(-.35, -.3)} ${P(-.62, -.95)} ${P(-.2, -1)}Q${P(0, -.9)} ${P(.2, -1)}C${P(.62, -.95)} ${P(.35, -.3)} 0 0Z`; n += `M${P(0, -.35)}L${P(0, -.75)}`;
      }
      return [d, n];
    };
    const bloem = (h, b, z, sec) => {
      const X = u => b * u * u, Y = u => -h * u;                 // stengel op deel u
      let s = lijn(`M0 0Q0 ${r1(-h * .5)} ${b} ${-h}`, G1, 2.8), blad = '';
      for (let i = 0; i < Math.floor(h / 62); i++) {
        const u = .16 + i * 58 / h, k = i % 2 ? 1 : -1, l = 40 - i * 3; if (u > .72) break;
        const a = -.75, dx = k * Math.cos(a) * l, dy = Math.sin(a) * l; blad += `M${r1(X(u))} ${r1(Y(u))}l${r1(dx)} ${r1(dy)}`;
        [.35, .6, .85].forEach(q => { blad += `M${r1(X(u) + dx * q)} ${r1(Y(u) + dy * q)}l${r1(k * 13)} ${-1}M${r1(X(u) + dx * q)} ${r1(Y(u) + dy * q)}l${r1(k * 1)} -13`; });
      }
      s += lijn(blad, G1, 2.2);
      let steel = [.74, .8].map((u, i) => `M${r1(X(u))} ${r1(Y(u))}l${i ? 16 : -16} -8l${i ? 4 : -4} -20`).join('');
      const t = [[[-27, 20], [26, 15], [-2, 27], [-19, -8], [19, -11], [0, 4]], [[-23, 12], [28, 22], [5, 30], [-14, -12], [22, -6], [2, 6]], [[-29, 10], [18, 26], [-11, 28], [-9, -12], [27, 0], [4, 5]]][Math.floor(z) % 3], kn = [[-9, -28], [5, -31], [15, -26], [-1, -41], [9, -40]];
      steel += t.map(q => `M${b} ${r1(-h + 34)}L${r1(b + q[0])} ${r1(-h + q[1])}`).join('') + kn.map(q => `M${b} ${-h}L${b + q[0]} ${-h + q[1] + 4}`).join('');
      s += lijn(steel, G2, 2) + vlak(kn.map(q => `M${b + q[0]} ${-h + q[1] - 5.4}c4.6 2 4.6 8.8 0 10.8c-4.6 -2 -4.6 -8.8 0 -10.8Z`).join(''), '#130e18', LILA, 2);
      // hartjes in een keer: een streep zonder lengte met ronde kop is een stip
      s += t.map((q, i) => { const k = kruisbloem(i === 5 ? 15.5 : 14.5, z + i * .7); return op(b + q[0], -h + q[1], vlak(k[0], '#130e18', LILA, 2) + lijn(k[1], LILAD, 1.3)); }).join('') + lijn(t.map(q => `M${b + q[0]} ${-h + q[1]}h.1`).join(''), '#b9a45c', 5);
      return leef(`z 1.1 ${sec} ${z % 1}`, s);
    };
    const gras = (x0, x1, y) => { let d = ''; for (let x = x0; x < x1; x += 7) { const h = 14 + 34 * toeval(x); d += `M${x} ${y}q0 ${r1(-h * .6)} ${r1((toeval(x + 1) - .5) * 22)} ${r1(-h)}`; } return lijn(d, G2, 2.4); };
    let s = '';
    // stralen vanuit de duif naar beneden
    s += reeks(13, i => { const a = (-78 + i * 13) / 57.3, r = 44, q = Math.min(146, 61 / Math.max(.2, Math.cos(a))); return Math.abs(i - 6) < 2 || Math.abs(i - 6) === 6 ? '' : leef(`g .2 ${8 + i % 3} ${r1(i * 1.3 % 10) / 10}`, lijn(`M${r1(Math.sin(a) * r * 1.2)} ${r1(-80 + Math.cos(a) * r)}L${r1(Math.sin(a) * q)} ${r1(-80 + Math.cos(a) * q)}`, '#8d6f3a', 2.6)); }) + duif();
    [[182, -22, 52], [246, -34, 62], [318, -50, 70], [396, -72, 76], [478, -98, 76], [556, -124, 62]].forEach((q, i) => [-1, 1].forEach(z => { s += op(z * q[0], q[1], vlam(q[2], (i * .37 + (z > 0 ? .5 : 0)) % 1, i % 2 ? z : -z), z * i * 2.5); }));
    s += gras(-598, -330, 494) + gras(336, 598, 494);
    [[-566, 440, 10, 0], [-538, 264, 2, 1], [-506, 196, 6, 2], [-462, 246, 10, 0], [-420, 158, 10, 1], [-378, 92, 6, 2], [566, 402, -8, 1], [540, 278, -4, 0], [508, 180, -6, 2], [464, 244, -10, 0], [414, 150, -10, 1], [370, 84, -4, 2]].forEach((q, i) => { s += op(q[0], 494, bloem(q[1], q[2], q[3] + i * .083, 9 + i % 4)); });
    return s;
  },
  lucht(x, s) {                               // vonkjes die rustig neerdalen en onderweg doven
    const k = ['#c9793a', '#b8483c', '#c79c50'];
    for (let i = 0; i < 40; i++) {
      const f = s.t / 1000 / (22 + 16 * toeval(i)) + toeval(i + 70), n = Math.floor(f), q = f - n, z = i * 3 + n * 11;
      const bx = toeval(z), px = (bx + Math.sin(s.t / 3000 + i) * .008) * s.b, py = (-.02 + q * 1.02) * s.h, R = (1 + 1.5 * toeval(i + 5)) * s.h / 800;
      x.globalAlpha = .85 * (1 - q) * (.6 + .4 * Math.sin(s.t / 500 + i * 2)) * vrij(px, py, 6);
      if (x.globalAlpha < .02) continue;
      x.fillStyle = k[i % 3]; x.beginPath(); x.ellipse(px, py, R, R * 1.9, 0, 0, 7); x.fill();
    }
  }
});
