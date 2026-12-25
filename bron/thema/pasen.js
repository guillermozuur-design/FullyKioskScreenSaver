/* --- Thema pasen: vaas met wilgentakken die langs de klok omhoog en eroverheen groeien, versierde eieren, haas tussen narcissen en tulpen --- */
Object.assign(THEMA.pasen, {
  decor() {
    const GEEL = '#d8b34e', ZACHT = '#cf8fa0', BLAD = '#6f9a5c', DONKER = '#3f5f38', TAK = '#7a5f45', VEL = '#b09a7e';
    // ei met een patroon, hangt aan 0,0 of staat met st = 1 op 0,0
    const EI = 'M0 -31C15 -31 23 -8 23 5C23 20 13 29 0 29C-13 29 -23 20 -23 5C-23 -8 -15 -31 0 -31Z';
    const ei = (k, k2, soort) => vlak(EI, '#000', k, 3) + [
      lijn('M-18 -11L-12 -5L-6 -11L0 -5L6 -11L12 -5L18 -11', k2, 2.4) + lijn('M-22 4H22M-22 14H22', k, 2.2) + reeks(5, i => stip((i - 2) * 9, 9, 2.3, k2)) + lijn('M-17 -16Q0 -12 17 -16', k, 2.2),
      reeks(5, i => op(0, 0, `<ellipse cy="-9" rx="3.4" ry="6" fill="${k2}"/>`, i * 72)) + stip(0, 0, 3.4, k) + lijn('M-18 -14Q0 -22 18 -14M-19 17Q0 25 19 17', k, 2.2) + stip(-15, 5, 1.8, k) + stip(15, 5, 1.8, k),
      lijn('M-20 -6Q-10 -14 0 -6T20 -6M-23 5Q-11 -3 0 5T23 5M-20 16Q-10 8 0 16T20 16', k2, 2.4) + stip(-8, -18, 2, k) + stip(8, -18, 2, k) + stip(0, -20, 2, k)
    ][soort];
    const hangEi = (x, y, l, k, k2, n, f) => op(x, y, leef(`z 5 ${8 + f * 5} ${f}`, lijn(`M0 0V${l}`, '#8a8474', 1.8) + lijn(`M0 ${l}q-8 -9 -10 -1q3 4 10 1q8 -9 10 -1q-3 4 -10 1`, k2, 2) + op(0, l + 32, ei(k, k2, n))));
    const narcis = (r, h) => op(0, 0, reeks(6, i => op(0, 0, vlak('M0 0C-11 -8 -10 -22 0 -29C10 -22 11 -8 0 0Z', '#000', GEEL, 2.4) + lijn('M0 -10V-20', '#7d6a33', 1.6), i * 60)) + vlak(punten(9, 11.5, 9.5), '#000', ORANJE, 2.6) + stip(0, 0, 3.4, ORANJE), h, r);
    const tulp = (k, r, h) => op(0, 0, vlak('M-15 -34C-20 -16 -18 0 0 2C18 0 20 -16 15 -34L7 -23L0 -38L-7 -23Z', '#000', k, 2.6) + lijn('M-7 -23C-12 -12 -8 -2 0 2C8 -2 12 -12 7 -23', k, 2), h, r);
    const blad = (x, h, bocht) => vlak(`M${x - 5} 0Q${x + bocht * .1 - 7} ${-h * .55} ${x + bocht} ${-h}Q${x + bocht * .3 + 8} ${-h * .5} ${x + 5} 0`, '#000', DONKER, 2.4);
    // bloem met steel die op 0,0 in de grond staat en licht wiegt
    const bloem = (x, y, h, soort, k, f, b) => op(x, y, blad(-6, h * .62, -20) + blad(6, h * .5, 20) + leef(`z 2.2 ${8 + f * 5} ${f}`, lijn(`M0 0Q${b * .1} ${-h * .5} ${b} ${-h}`, BLAD, 3) + op(b, -h, soort ? tulp(k, 1, b * .6) : narcis(.92, b * .8))));
    const gras = (x1, x2, y, zaad) => { let d = ''; for (let x = x1, i = zaad; x < x2; x += 7, i++) d += `M${r1(x)} ${r1(y + 3 * toeval(i + 4))}q${r1((toeval(i) - .5) * 6)} -8 ${r1((toeval(i + 50) - .5) * 14)} ${r1(-10 - 12 * toeval(i + 99))}`; return lijn(d, DONKER, 2.4); };
    // haas die rechtop zit en naar rechts kijkt
    const haar = (n, x, y, b, h, a, zaad) => lijn(reeks(n, i => { const px = x + (toeval(zaad + i) - .5) * b, py = y + (toeval(zaad + i + 40) - .5) * h; return `M${r1(px)} ${r1(py)}l${r1(Math.cos(a) * 9)} ${r1(Math.sin(a) * 9)}`; }), '#5d5040', 2);
    const haas = () => vlak('M-76 -40Q-84 -50 -92 -42Q-104 -42 -101 -31Q-110 -23 -100 -16Q-98 -6 -87 -9Q-78 -4 -70 -12Z', '#000', '#c9c1b0', 2.6)
      + op(28, -196, vlak('M-10 6C-30 -22 -42 -66 -30 -92C-14 -76 4 -34 8 2Z', '#000', VEL, 3) + lijn('M-8 -4C-20 -28 -28 -54 -27 -74', ZACHT, 2.2))
      + vlak('M22 -178C6 -166 6 -146 0 -132C-20 -110 -70 -106 -84 -52C-90 -26 -80 -4 -62 0H40L52 -60C62 -80 66 -110 58 -138Z', '#000', VEL, 3.2)
      + vlak('M38 -96C34 -60 34 -30 32 -10C32 -2 38 0 44 0H64C70 -1 70 -9 62 -11L54 -13C54 -40 60 -66 62 -92', '#000', VEL, 3)
      + vlak('M-62 -44C-52 -78 -8 -80 4 -48C10 -30 2 -16 -8 -13H18C30 -12 30 0 20 0H-60', '#000', VEL, 3)
      + haar(9, -44, -88, 50, 20, 2.4, 3) + haar(8, 20, -112, 30, 40, 2, 60) + haar(7, -30, -44, 40, 26, 2.3, 90)
      + op(40, -196, leef('z 3 9 .1', vlak('M-10 8C-20 -26 -18 -76 0 -98C14 -74 14 -28 8 4Z', '#000', VEL, 3) + lijn('M-2 -4C-7 -30 -6 -58 0 -78', ZACHT, 2.4)))
      + vlak('M18 -166C16 -190 34 -204 54 -198C72 -192 86 -176 92 -162C96 -152 88 -144 78 -142C62 -134 30 -136 18 -166Z', '#000', VEL, 3.2)
      + vlak('M86 -166L95 -163L90 -156Z', ZACHT) + lijn('M90 -156Q86 -149 78 -150', VEL, 2.2) + stip(62, -174, 5.4, VEL) + stip(63.5, -175.5, 1.8, '#000')
      + lijn('M76 -154L106 -146M76 -151L102 -138M76 -157L108 -156', '#6f6350', 1.6) + haar(5, 36, -160, 20, 20, 2.6, 130);
    // wilgentak: pad als lijst punten, met katjes en jonge blaadjes om en om
    const tak = (p, dik, stap, zaad) => {
      const f = t => { const n = p.length - 1, i = Math.min(n - 1, Math.floor(t * n)), u = t * n - i, a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n, i + 2)];
        return [0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
      let d = '', l = 0, uit = ''; const m = p.length * 12;
      for (let i = 0; i <= m; i++) { const q = f(i / m); d += (i ? 'L' : 'M') + r1(q[0]) + ' ' + r1(q[1]); }
      let vorig = f(0), n = 0;
      for (let i = 1; i <= m * 4; i++) {
        const q = f(i / m / 4); l += Math.hypot(q[0] - vorig[0], q[1] - vorig[1]);
        const h = Math.atan2(q[1] - vorig[1], q[0] - vorig[0]) * 57.3 + 90; vorig = q;
        if (l > stap) { l = 0; n++; const z = n % 2 ? 1 : -1;
          uit += op(q[0], q[1], (n + zaad) % 3 ? vlak('M0 0C-8 -6 -7 -20 0 -25C7 -20 8 -6 0 0Z', '#15130f', '#a39c8c', 2.2) + lijn('M-5 -2Q0 -9 5 -2', TAK, 3) + lijn('M-2 -14v-4M2 -10v-4', '#77715f', 1.6) : vlak('M0 0C-8 -8 -6 -20 1 -28C8 -18 7 -8 0 0Z', '#000', BLAD, 2.2) + lijn('M0 -4V-18', DONKER, 1.6), h + z * 42); }
      }
      return { f, s: lijn(d, TAK, dik) + uit };
    };
    let s = '';
      // een vaas met wilgentakken die langs de klok omhoog en eroverheen groeien
      const t1 = tak([[528, 392], [556, 280], [566, 150], [562, 20], [532, -80], [430, -138], [290, -150], [130, -134], [-30, -140], [-190, -158], [-350, -146]], 5.5, 27, 0);
      const t2 = tak([[520, 392], [476, 320], [440, 250], [420, 196]], 3.6, 25, 1), t3 = tak([[532, 392], [574, 330], [584, 260], [578, 204]], 3.2, 26, 2), t4 = tak([[562, 10], [582, -50], [580, -110], [556, -152]], 3.4, 25, 1), t5 = tak([[430, -138], [350, -168], [240, -170]], 3, 24, 2), t6 = tak([[512, 392], [440, 350], [380, 330]], 3, 24, 0);
    s += t3.s + t6.s + t2.s + t4.s + t5.s + t1.s;
    s += op(520, 494, vlak('M-26 -108C-22 -92 -52 -74 -52 -42C-52 -14 -34 0 -24 0H24C34 0 52 -14 52 -42C52 -74 22 -92 26 -108Z', '#000', '#8fa6a0', 3.2) + vlak('M-30 -108A30 6 0 1 0 30 -108A30 6 0 1 0 -30 -108Z', '#000', '#8fa6a0', 3) + lijn('M-46 -62Q0 -50 46 -62M-51 -34Q0 -20 51 -34', '#5e716c', 2.2) + reeks(5, i => stip((i - 2) * 18, -42 + (2 - Math.abs(i - 2)) * 3, 3.6, i % 2 ? GEEL : ZACHT)));
      const e = [[.955, 14, BLAD, ZACHT, 1, .9], [.875, 30, ZACHT, GEEL, 0, .4], [.80, 12, GEEL, ZACHT, 0, .1], [.715, 34, BLAD, GEEL, 2, .5], [.63, 14, ZACHT, GEEL, 1, .8], [.555, 40, GEEL, BLAD, 2, .3], [.49, 16, BLAD, ZACHT, 1, .65]];
      e.forEach(q => { const p = t1.f(q[0]); s += hangEi(p[0], p[1], q[1], q[2], q[3], q[4], q[5]); });
    s += hangEi(428, 222, 18, ZACHT, BLAD, 0, .45);
    s += gras(-600, -300, 492, 7);
    s += bloem(-572, 494, 150, 0, 0, .1, -4) + bloem(-548, 494, 214, 1, ZACHT, .5, 2);
    s += op(-452, 492, haas()) + bloem(-340, 496, 100, 0, 0, .3, 6) + bloem(-306, 496, 58, 1, ZACHT, .7, 10) + gras(-596, -290, 495, 300);
      [[-240, GEEL, ZACHT, 0], [-184, BLAD, GEEL, 2], [440, ZACHT, GEEL, 1]].forEach(q => { s += op(q[0], 468, ei(q[1], q[2], q[3]), q[0] % 13); });
    s += gras(-280, -152, 495, 60) + gras(410, 470, 495, 80);
    return s;
  },
  lucht(x, s) { vallen(x, s, 'blad', ['#a87883', '#8a7a45', '#a87883'], 20); }
});
