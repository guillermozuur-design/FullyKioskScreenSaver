/* --- Thema veteranen: losse witte anjers, een gestrikt bosje met een smal rood-wit-blauw lint --- */
Object.assign(THEMA.veteranen, {
  decor() {
    const W1 = '#aeaba1', W2 = '#dad6ca', LOOF = '#5d7a6a', LOOFD = '#3b5247', LR = '#9c3f3a', LW = '#c4c0b6', LB = '#40609a';
    // rand van gekartelde bloembladen in een enkele lijn: n bladen tussen hoek a0 en a1
    const rand = (R, n, a0, a1, z, diep) => {
      let d = '';
      for (let i = 0; i < n; i++) {
        const b = (a1 - a0) / n, a = a0 + i * b, q = R * (.9 + .18 * toeval(z + i * 3));
        [[.02, diep], [.14, .8], [.24, .92], [.34, .88], [.45, 1.03], [.56, .92], [.67, 1.02], [.78, .87], [.88, .82], [.98, diep]].forEach(p => { const h = a + b * p[0]; d += (d ? 'L' : 'M') + `${r1(Math.sin(h) * q * p[1])} ${r1(-Math.cos(h) * q * p[1])}`; });
      }
      return d;
    };
    const plooi = (R, n, a0, a1, z) => reeks(n, i => { const h = a0 + (a1 - a0) * (i + .3 + .4 * toeval(z + i)) / n, p = R * (.74 + .1 * toeval(z + i + 9)), q = p - R * .17, s = Math.sin(h), c = -Math.cos(h); return `M${r1(s * p)} ${r1(c * p)}L${r1(s * q)} ${r1(c * q)}`; });
    // open anjer, schuin van boven
    const anjer = (R, z) => `<g transform="rotate(${r1((toeval(z) - .5) * 50)}) scale(1 .88)">` + [[1, 7, W1, '#0a0a0a', 0, .6], [.79, 6, W1, '#121211', .05, .62], [.59, 5, W2, '#1a1a18', .1, .62], [.4, 4, W2, '#232320', .14, .6], [.21, 3, W2, '#2b2b27', .17, .55]].map((q, i) =>
      `<g transform="translate(0 ${r1(-R * q[4])})">` + vlak(rand(R * q[0], q[1], i * .5 + z, i * .5 + z + 6.283, z + i * 7, q[5]) + 'Z', q[3], q[2], i > 2 ? 1.9 : 2.2) + (i < 3 ? lijn(plooi(R * q[0], q[1] * 2, i * .5 + z, i * .5 + z + 6.283, z + i), q[2], 1.2) : '') + '</g>').join('') + '</g>';
    // anjer van opzij: volle, gekartelde kraag boven een groene kelk
    const zij = (R, z) => [[1.02, 5, 1.5, W1, '#0c0c0b'], [.84, 4, 1.12, W2, '#141413'], [.62, 3, .85, W2, '#1d1d1b']].map((q, i) => vlak('M0 0L' + rand(R * q[0], q[1], -q[2], q[2], z + i * 7, .7).slice(1) + 'Z', q[4], q[3], 2.1) + lijn(plooi(R * q[0], q[1] * 2, -q[2] * .9, q[2] * .9, z + i), q[3], 1.2)).join('')
      + vlak(`M${r1(-R * .22)} ${r1(-R * .2)}Q0 ${r1(-R * .02)} ${r1(R * .22)} ${r1(-R * .2)}L${r1(R * .14)} ${r1(R * .46)}Q0 ${r1(R * .6)} ${r1(-R * .14)} ${r1(R * .46)}Z`, '#0a0f0c', LOOF, 2.4);
    const knop = r => vlak(`M${r1(-r * .6)} ${r1(-r * 1.6)}L${r1(-r * .4)} ${r1(-r * 2.5)}L${r1(-r * .1)} ${r1(-r * 2.1)}L${r1(r * .15)} ${r1(-r * 2.7)}L${r1(r * .35)} ${r1(-r * 2.1)}L${r1(r * .6)} ${r1(-r * 2.4)}L${r1(r * .6)} ${r1(-r * 1.6)}Z`, '#141413', W2, 2) + vlak(`M0 0C${-r} ${r1(-r * .4)} ${r1(-r * .8)} ${r1(-r * 1.5)} ${r1(-r * .7)} ${r1(-r * 1.9)}L0 ${r1(-r * 1.5)}L${r1(r * .7)} ${r1(-r * 1.9)}C${r1(r * .8)} ${r1(-r * 1.5)} ${r} ${r1(-r * .4)} 0 0Z`, '#0a0f0c', LOOF, 2.2);
    // paar smalle, gekrulde bladeren op een knoop van de steel
    const paar = (l, m) => vlak([-1, 1].map(z => `M0 0C${r1(z * l * .16)} ${r1(-l * .35)} ${r1(z * l * .3)} ${r1(-l * .7)} ${r1(z * l * (z === m ? .8 : .5))} ${r1(-l * .92)}C${r1(z * l * .46)} ${r1(-l * .5)} ${r1(z * l * .3)} ${r1(-l * .14)} 0 0Z`).join(''), '#080c0a', LOOF, 2);
    // losse anjer: bloem in de oorsprong, steel van lengte L naar beneden met bocht b; bladparen op de delen in v
    const tak = (bl, L, b, v) => {
      const X = u => 2 * u * (1 - u) * b, H = u => Math.atan2(-2 * (1 - 2 * u) * b, L) * 57.3;
      return lijn(`M0 0Q${b} ${L / 2} 0 ${L}`, LOOF, 3) + v.map((u, i) => op(X(u), L * u, paar(46 - i * 2, i % 2 ? 1 : -1), H(u))).join('') + bl;
    };
    let s = '';
    // links: los gebonden bosje
    const kx = -470, ky = 412, bos = [[-560, 282, 45, -44, 1], [-540, 222, 43, -20, 1], [-402, 236, 46, 24, 1], [-380, 312, 43, 50, 1], [-470, 236, 47, 0, 0], [-524, 338, 51, 0, 0], [-434, 322, 56, 0, 0]];
    s += lijn(bos.map(q => `M${kx} ${ky}Q${r1(kx + (q[0] - kx) * .35)} ${r1(ky - (ky - q[1]) * .6)} ${q[0]} ${q[1]}`).join('') + `M${kx - 5} ${ky}L-528 490M${kx - 2} ${ky}L-500 496M${kx} ${ky}L-468 498M${kx + 3} ${ky}L-440 495M${kx + 5} ${ky}L-414 488`, LOOF, 3);
    s += op(-508, 398, paar(50, -1), -58) + op(-436, 394, paar(50, 1), 58) + op(-497, 462, paar(30, -1), -150) + op(-438, 460, paar(30, 1), 150) + op(-590, 214, knop(9), -34) + lijn('M-590 214Q-560 300 -500 370', LOOFD, 2.4);
    bos.forEach((q, i) => { s += op(q[0], q[1], leef(`z 1.8 ${10 + i % 4} ${r1(i * 3.7 % 10) / 10}`, q[4] ? zij(q[2], i * 5 + 3) : anjer(q[2], i * 2 + 1)), q[3]); });
    // lint om de stelen, met een speels wapperend eind
    const banen = (f, w) => [LR, LW, LB].map((k, i) => lijn(f((i - 1) * w), k, w)).join('');
    s += banen(o => `M-468 ${414 + o}C-440 ${424 + o} -424 ${456 + o} -392 ${448 + o}S-352 ${428 + o} -326 ${452 + o}`, 5) + banen(o => `M-474 ${414 + o}C-500 ${424 + o} -520 ${442 + o} -548 ${430 + o}S-584 ${428 + o} -600 ${446 + o}`, 5);
    s += [-1, 1].map(z => vlak(`M${kx} 412C${kx + z * 14} 388 ${kx + z * 54} 384 ${kx + z * 54} 405C${kx + z * 54} 424 ${kx + z * 16} 424 ${kx} 412Z`, '#000', LR, 4.4) + lijn(`M${kx + z * 9} 411C${kx + z * 20} 395 ${kx + z * 47} 391 ${kx + z * 47} 405C${kx + z * 47} 418 ${kx + z * 20} 419 ${kx + z * 9} 411`, LW, 4) + lijn(`M${kx + z * 17} 410C${kx + z * 25} 401 ${kx + z * 40} 398 ${kx + z * 40} 405C${kx + z * 40} 412 ${kx + z * 26} 414 ${kx + z * 17} 410`, LB, 3.4)).join('') + lijn(`M${kx - 9} 407H${kx + 9}`, LR, 5) + lijn(`M${kx - 9} 412H${kx + 9}`, LW, 5) + lijn(`M${kx - 9} 417H${kx + 9}`, LB, 5);
    // rechts: anjers die vrij omhoog groeien, elk op eigen hoogte
    [[556, 20, 43, 474, 26, 4, 1, [.24, .5, .78]], [548, 172, 45, 326, -24, -3, 0, [.36, .7]], [466, 250, 53, 246, 22, -8, 0, [.42, .76]], [398, 340, 45, 164, -14, -20, 1, [.5]]].forEach((q, i) => {
      s += op(q[0], q[1], op(0, 0, tak(leef(`z 2 ${10 + i} ${i * .27}`, q[6] ? zij(q[2], i * 7 + 2) : anjer(q[2], i * 3 + 2)), q[3], q[4], q[7])), q[5]);
    });
    s += lijn('M566 250Q590 210 588 148', LOOFD, 2.6) + op(588, 150, knop(10), 4) + lijn('M503 440Q548 420 560 366', LOOFD, 2.6) + op(560, 368, knop(10), 10);
    // boven: drie los neergelegde anjers, elk in een eigen richting
    [[-300, -112, 47, 280, 22, 80, 1, [.4, .7], .1], [40, -98, 48, 262, 14, -83, 0, [.42, .74], .5], [440, -118, 45, 236, 18, 76, 1, [.38, .7], .8]].forEach((q, i) => {
      s += op(q[0], q[1], leef(`z 1.2 ${13 + i} ${q[8]}`, tak(q[6] ? zij(q[2], i * 9 + 4) : anjer(q[2], i * 5 + 3), q[3], q[4], q[7])), q[5]);
    });
    return s;
  },
  lucht(x, s) {                               // enkele witte bloemblaadjes, heel langzaam, en stille lichtpuntjes
    for (let i = 0; i < 30; i++) {
      const blad = i < 11, f = s.t / 1000 / ((blad ? 70 : 100) + 40 * toeval(i)) + toeval(i + 20), n = Math.floor(f), q = f - n;
      const px = (toeval(i * 7 + n) + Math.sin(s.t / 7000 + i) * .02) * s.b, py = (q * 1.08 - .04) * s.h, R = (blad ? 5 + 3 * toeval(i + 5) : 1 + toeval(i)) * s.h / 800;
      x.globalAlpha = (blad ? .6 : .45) * vrij(px, py, R + 4);
      if (x.globalAlpha < .02) continue;
      x.save(); x.translate(px, py); x.fillStyle = blad ? '#aaa79d' : '#7f8a86'; x.beginPath();
      if (blad) { x.rotate(i + Math.sin(s.t / 5000 + i) * .8); x.scale(1, .5 + .3 * Math.sin(s.t / 6000 + i)); x.moveTo(0, R); [[-1, -.5], [-.6, -.85], [-.35, -.65], [0, -1], [.3, -.65], [.6, -.9], [1, -.5]].forEach(p => x.lineTo(p[0] * R, p[1] * R)); x.closePath(); } else x.arc(0, 0, R, 0, 7);
      x.fill(); x.restore();
    }
  }
});
