/* --- Thema moeder: boeket met pioenen en ranonkels, ontbijt op bed, dwarrelende bloemblaadjes --- */
Object.assign(THEMA.moeder, {
  decor() {
    const R0 = '#8f5566', R1 = '#b87587', R2 = '#d9a3b1', W1 = '#b9b0a6', W2 = '#ded5ca', LOOF = '#4f7358', LOOFD = '#2f4a38', PORS = '#a9a3a0';
    // gerimpeld bloemblad met drie golfjes aan de rand
    const golfblad = (l, b) => `M0 0C${r1(-b)} ${r1(-l * .2)} ${r1(-b * 1.2)} ${r1(-l * .75)} ${r1(-b * .75)} ${r1(-l * .9)}Q${r1(-b * .5)} ${r1(-l * 1.04)} ${r1(-b * .25)} ${r1(-l * .94)}Q0 ${r1(-l * 1.08)} ${r1(b * .28)} ${r1(-l * .93)}Q${r1(b * .5)} ${r1(-l * 1.03)} ${r1(b * .75)} ${r1(-l * .88)}C${r1(b * 1.2)} ${r1(-l * .75)} ${r1(b)} ${r1(-l * .2)} 0 0Z`;
    // pioen: breed uitstaande buitenbladen met daarin een kom van gekrulde bladen
    const pioen = (R, z, wit) => {
      const k = wit ? [W1, W1, W2, W2] : [R0, R1, R1, R2], v = wit ? ['#0b0a0a', '#121010', '#1b1817', '#25211f'] : ['#10080b', '#1a0d11', '#26131a', '#331a22'];
      const rij = (n, l, b, i, y) => reeks(n, j => { const u = l * (.93 + .13 * toeval(z + j * 3 + i)); return `<g transform="translate(0 ${r1(y)}) rotate(${r1(j * 360 / n + z * 37 + i * 31 + (toeval(z + j + i * 5) - .5) * 18)})">` + vlak(golfblad(u, b), v[i], k[i], i > 1 ? 2.1 : 2.4) + (i < 2 ? lijn(`M0 ${r1(-u * .84)}Q${r1(-b * .16)} ${r1(-u * .68)} 0 ${r1(-u * .5)}`, k[i], 1.2) : '') + '</g>'; });
      let s = rij(6, R, R * .52, 0, 0) + rij(5, R * .76, R * .46, 1, -R * .03);
      // de kom: van achteren naar voren, elk blad een schelp met de rand omhoog
      s += [[0, -.16, .4, .3], [-.2, -.06, .36, .3], [.2, -.05, .36, .3], [-.09, .05, .32, .27], [.12, .08, .3, .25], [0, .2, .36, .24]].map((q, i) => { const x = R * q[0], y = R * q[1], b = R * q[2], h = R * q[3], m = i > 2 ? 3 : 2;
        return vlak(`M${r1(x - b)} ${r1(y - h * .35)}Q${r1(x - b * .75)} ${r1(y - h * .95)} ${r1(x - b * .4)} ${r1(y - h * .6)}Q${r1(x - b * .05)} ${r1(y - h * 1.15)} ${r1(x + b * .3)} ${r1(y - h * .6)}Q${r1(x + b * .7)} ${r1(y - h)} ${r1(x + b)} ${r1(y - h * .3)}C${r1(x + b * .95)} ${r1(y + h * .6)} ${r1(x + b * .45)} ${r1(y + h)} ${r1(x)} ${r1(y + h)}S${r1(x - b * .95)} ${r1(y + h * .6)} ${r1(x - b)} ${r1(y - h * .35)}Z`, v[m], k[m], 2.2) + lijn(`M${r1(x - b * .3)} ${r1(y - h * .1)}Q${r1(x - b * .3)} ${r1(y + h * .4)} ${r1(x - b * .05)} ${r1(y + h * .7)}`, k[1], 1.2); }).join('');
      return `<g transform="rotate(${r1((toeval(z) - .5) * 30)}) scale(1 .92)">${s}</g>`;
    };
    // ranonkel: strakke kringen van dunne blaadjes om een groen hart
    const ranonkel = (R, z, k, kl) => {
      let s = reeks(7, j => `<g transform="rotate(${r1(j * 51.4 + z * 29)})">` + vlak(`M0 0C${r1(-R * .62)} ${r1(-R * .3)} ${r1(-R * .5)} ${r1(-R)} 0 ${-R}C${r1(R * .5)} ${r1(-R)} ${r1(R * .62)} ${r1(-R * .3)} 0 0Z`, '#0f0b0a', k, 2.2) + '</g>');
      [.8, .65, .51, .38, .26].forEach((q, i) => {
        s += stip(0, 0, r1(R * q), i % 2 ? '#0f0b0a' : '#1a1210');
        let d = ''; const n = 5 - (i > 2 ? 1 : 0);
        for (let j = 0; j < n; j++) { const a = j * 6.283 / n + i * .7 + z, b = a + 6.283 / n * 1.15, p = R * q, o = R * (q - .055); d += `M${r1(Math.cos(a) * p)} ${r1(Math.sin(a) * p)}A${r1(p)} ${r1(p)} 0 0 1 ${r1(Math.cos(b) * o)} ${r1(Math.sin(b) * o)}`; }
        s += lijn(d, i > 1 ? kl : k, 2);
      });
      return s + stip(0, 0, r1(R * .13), '#6d8a5a');
    };
    const blad = (l, b, k) => vlak(`M0 0C${r1(-b)} ${r1(-l * .3)} ${r1(-b * .85)} ${r1(-l * .75)} 0 ${-l}C${r1(b * .85)} ${r1(-l * .75)} ${r1(b)} ${r1(-l * .3)} 0 0Z`, '#070b08', k || LOOF, 2.2) + lijn(`M0 0V${r1(-l * .86)}` + reeks(3, i => `M0 ${r1(-l * (.24 + i * .2))}l${r1(-b * .42)} ${r1(-l * .13)}M0 ${r1(-l * (.24 + i * .2))}l${r1(b * .42)} ${r1(-l * .13)}`), k || LOOFD, 1.4);
    const knop = (k, r) => vlak(`M0 0C${-r} ${-r * .3} ${-r} ${-r * 1.7} 0 ${-r * 2}C${r} ${-r * 1.7} ${r} ${-r * .3} 0 0Z`, '#180c10', k, 2.2) + lijn(`M${r1(-r * .3)} ${r1(-r * 1.8)}Q${r1(r * .5)} ${-r} 0 ${r1(-r * .2)}`, k, 1.5) + vlak(`M0 2C${-r} 0 ${r1(-r * .9)} ${r1(-r * .7)} ${r1(-r * .7)} ${r1(-r)}Q${r1(-r * .2)} ${r1(-r * .5)} 0 ${r1(-r * .9)}Q${r1(r * .2)} ${r1(-r * .5)} ${r1(r * .7)} ${r1(-r)}C${r1(r * .9)} ${r1(-r * .7)} ${r} 0 0 2Z`, '#0a100c', LOOF, 1.8);
    const gips = (x, y, h) => op(x, y, lijn('M0 0Q3 -22 0 -40M1 -14L-14 -32M1 -20L15 -36M-8 -25L-20 -28M9 -29L20 -26', LOOFD, 1.6) + [[0, -43], [-15, -35], [17, -38], [-23, -29], [23, -26], [-7, -38], [8, -44]].map(p => stip(p[0], p[1], 3.2, W1)).join(''), h);
    const B1 = (x, y, b, sec, fase, graden) => op(x, y, leef(`z ${graden || 2} ${sec} ${fase}`, b));
    let s = '';
    // tak met bloemen die van rechtsboven over de klok komt
    s += lijn('M566 -84C520 -130 420 -150 250 -128S-60 -92 -250 -140M470 -128C520 -60 548 0 566 96M250 -128Q170 -150 110 -172M60 -112Q10 -80 -40 -62', LOOFD, 3.4);
    [[566, 98, 172, 34, 11], [548, 26, 120, 40, 13], [560, 40, 215, 38, 13], [530, -30, 110, 44, 15], [330, -140, 20, 46, 15], [300, -125, 160, 48, 15], [215, -128, 200, 42, 14], [160, -155, -30, 37, 12], [110, -172, -78, 34, 11], [90, -116, 25, 40, 13], [20, -92, 190, 34, 11], [-40, -62, -110, 32, 10], [-70, -112, 15, 36, 11], [-110, -114, 200, 36, 11], [-170, -122, -20, 32, 10], [-200, -128, 215, 30, 9], [-250, -140, -80, 32, 10]].forEach(q => { s += op(q[0], q[1], blad(q[3], q[4]), q[2]); });
    s += gips(180, -140, -20) + gips(270, -112, 170) + gips(0, -108, 10) + gips(545, 24, 56);
    s += op(-212, -134, B1(0, 0, knop(R1, 11), 9, .2, 4), -60) + op(-120, -118, knop(R2, 13), -20) + op(566, 120, knop(R1, 12), 180);
    s += B1(40, -122, ranonkel(27, 3, W1, W2), 10, .7, 3) + B1(142, -140, pioen(43, 5, 1), 11, .3) + B1(248, -106, ranonkel(33, 1, '#b98a6a', '#d8ae8c'), 9, .5, 3) + B1(548, -56, ranonkel(34, 6, W1, W2), 10, .1, 3) + B1(364, -114, pioen(62, 2), 12, 0) + B1(470, -124, pioen(56, 8), 13, .6);
    // boeket in een kan
    s += lijn('M-480 392Q-500 300 -560 214M-480 392Q-470 280 -466 206M-480 392Q-440 320 -384 268M-480 392Q-540 330 -592 316', LOOFD, 3);
    [[-556, 230, -40, 50, 15], [-560, 350, -80, 52, 16], [-400, 340, 75, 50, 16], [-392, 290, 50, 44, 13], [-430, 240, 25, 46, 13], [-512, 236, -16, 36, 12], [-420, 376, 105, 46, 14], [-545, 384, -110, 46, 14]].forEach(q => { s += op(q[0], q[1], blad(q[3], q[4]), q[2]); });
    s += gips(-568, 262, -36) + gips(-375, 300, 40);
    s += op(-560, 196, knop(R1, 13), -28);
    // kan
    s += vlak('M-522 384C-522 410 -540 424 -540 452C-540 480 -520 492 -480 492S-420 480 -420 452C-420 424 -438 410 -438 384Z', '#000', PORS, 3) + lijn('M-436 398C-398 390 -388 440 -424 458M-526 384Q-480 398 -434 384M-538 444Q-480 460 -422 444M-537 463Q-480 479 -423 463', PORS, 2.6)
      + [-515, -480, -445].map((x, i) => op(x, 459 + (i === 1 ? 3 : 0), reeks(5, j => stip(4 * Math.cos(j * 1.257), 4 * Math.sin(j * 1.257), 2.4, R1)) + stip(0, 0, 1.8, GOUD))).join('');
    s += B1(-576, 312, ranonkel(30, 4, '#b98a6a', '#d8ae8c'), 10, .4, 3) + B1(-396, 252, ranonkel(28, 9, W1, W2), 9, .8, 3) + B1(-468, 246, pioen(48, 11, 1), 12, .2) + B1(-404, 340, pioen(48, 14), 11, .9) + B1(-540, 262, pioen(48, 17), 13, .5) + B1(-484, 336, pioen(64, 20), 14, .1) + B1(-548, 368, ranonkel(27, 12, W1, W2), 10, .6, 3);
    // dienblad met thee en een ei
    s += lijn('M348 488H598M348 488Q336 474 344 462M598 488Q610 474 602 462', '#8a6b4a', 4) + lijn('M360 496H586', '#5c4a38', 2.4);
    s += op(436, 482, vlak('M-68 -8Q0 10 68 -8Q40 4 0 4T-68 -8Z', '#000', PORS, 2.6) + lijn('M50 -70C88 -78 88 -30 34 -30', PORS, 5) + vlak('M-56 -84C-54 -40 -34 -12 -18 -8H18C34 -12 54 -40 56 -84Z', '#000', PORS, 3) + `<ellipse cy="-84" rx="56" ry="11" fill="#120d08" stroke="${PORS}" stroke-width="3"/>` + lijn('M-42 -81Q0 -72 42 -81', '#8a6040', 2.4)
      + lijn('M-34 -40Q-14 -28 0 -38T34 -44', LOOF, 2) + op(-20, -44, ranonkel(9, 2, R1, R2)) + op(4, -42, ranonkel(11, 5, R1, R2)) + op(27, -48, ranonkel(8, 1, R1, R2)));
    s += [[-20, 0], [4, .35], [26, .7]].map((q, i) => op(436 + q[0], 380, leef(`g .15 ${7 + i} ${q[1]}`, lijn(`M0 0C-14 -20 14 -36 0 -58S${i === 1 ? '14 -92 2 -112' : '10 -80 2 -88'}`, '#77716c', 2.6)))).join('');
    s += op(553, 484, vlak('M-24 -46C-22 -22 -10 -18 -7 -10L-16 0H16L7 -10C10 -18 22 -22 24 -46Z', '#000', PORS, 2.8) + vlak('M-20 -46C-22 -74 -10 -94 0 -94S22 -74 20 -46Q0 -38 -20 -46Z', '#0d0b0a', '#c2a78e', 2.8) + lijn('M-24 -46Q0 -36 24 -46', PORS, 2.8) + lijn('M-9 -74Q-6 -83 0 -86', '#8d7a68', 2));
    return s;
  },
  lucht(x, s) {                               // losse bloemblaadjes die schommelend omlaag dwarrelen
    const k = ['#a9707f', '#c79aa5', '#a39a92'];
    for (let i = 0; i < 26; i++) {
      const f = s.t / 1000 / (38 + 22 * toeval(i)) + toeval(i + 60), n = Math.floor(f), g = s.t / 1000 / (4 + 3 * toeval(i + 9)) + i;
      const px = (toeval(i * 5 + n) + Math.sin(g) * .02) * s.b, py = ((f - n) * 1.1 - .05) * s.h, R = (4 + 5 * toeval(i + 30)) * s.h / 800;
      x.globalAlpha = .7 * vrij(px, py, R + 4);
      if (x.globalAlpha < .02) continue;
      x.save(); x.translate(px, py); x.rotate(Math.cos(g) * .9 + i); x.scale(1, .45 + .4 * Math.sin(g * .7 + i)); x.fillStyle = k[i % 3];
      x.beginPath(); x.moveTo(0, R); x.bezierCurveTo(-R * 1.3, R * .2, -R, -R, -R * .2, -R); x.quadraticCurveTo(0, -R * .7, R * .2, -R); x.bezierCurveTo(R, -R, R * 1.3, R * .2, 0, R); x.fill(); x.restore();
    }
  }
});
