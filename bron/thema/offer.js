/* --- Thema offer: een schaap in het gras voor een moskee, gezien door een poort met een smalle rand tegelwerk --- */
Object.assign(THEMA.offer, {
  decor() {
    const DOF = '#8f7036', BLAD = '#4f8459', DONKER = '#2f5239', ZAND = '#b9ad8c';
    const sikkel = R => `M${r1(R * .5)} ${r1(-R * .86)}A${R} ${R} 0 1 0 ${r1(R * .5)} ${r1(R * .86)}A${r1(R * .88)} ${r1(R * .88)} 0 1 1 ${r1(R * .5)} ${r1(-R * .86)}Z`;
    const top = (y, R) => lijn(`M0 ${y}V${y - R * 1.1}`, GOUD, 2.6) + stip(0, y - R * .6, R * .28, GOUD) + op(0, y - R * 2.1, vlak(sikkel(R), GOUD), -60);
    const boog = (x, y, b, h) => `M${r1(x - b)} ${y}V${r1(y - h + b)}Q${r1(x - b)} ${r1(y - h + b * .25)} ${x} ${r1(y - h - b * .35)}Q${r1(x + b)} ${r1(y - h + b * .25)} ${r1(x + b)} ${r1(y - h + b)}V${y}Z`;
    const raam = (x, y, b, h, f) => leef(`g .35 ${8 + f * 5} ${f}`, vlak(boog(x, y, b, h), '#b98a3c', 0));
    const koepel = (b, h, k, ribben) => vlak(`M${-b} 0C${-b * 1.28} ${-h * .42} ${-b * .5} ${-h * .74} 0 ${-h}C${b * .5} ${-h * .74} ${b * 1.28} ${-h * .42} ${b} 0Z`, '#000', k, 3)
      + lijn(reeks(ribben, i => { const q = (i + 1) / (ribben + 1) * 2 - 1; return `M${r1(q * b)} 0C${r1(q * b * 1.28)} ${-h * .42} ${r1(q * b * .5)} ${-h * .74} 0 ${-h}`; }), DONKER, 2);
    // achtpuntige sterren die elkaar raken, met kruisen ertussen
    const tegel = (R, k, w, hart) => vlak(punten(8, R, R * .765), 'none', k, w) + (hart ? vlak(punten(8, R * .46, R * .3), hart) : lijn(punten(8, R * .5, R * .38), k, w * .8));
    const minaret = (x, f) => op(x, 0,
      vlak('M-27 500V126H27V500Z', '#000', BLAD, 3) + vlak('M-20 104V-34H20V104Z', '#000', BLAD, 3) + vlak('M-13 -54V-98H13V-54Z', '#000', BLAD, 2.8)
      + op(0, -98, koepel(15, 40, GOUD, 1)) + top(-138, 9)
      + [[115, 27, 40], [-44, 20, 31]].map(q => vlak(`M${-q[1]} ${q[0] + 12}L${-q[2]} ${q[0] - 4}V${q[0] - 18}H${q[2]}V${q[0] - 4}L${q[1]} ${q[0] + 12}Z`, '#000', GOUD, 2.8) + lijn(`M${-q[2]} ${q[0] - 4}H${q[2]}` + '', DOF, 1.8)).join('')
      + raam(0, -58, 5, 26, f) + raam(0, 92, 7, 34, (f + .4) % 1) + raam(0, 200, 9, 44, (f + .7) % 1)
      + lijn('M-27 146H27M-27 268H27M-27 440H27', DOF, 2) + op(0, 300, tegel(20, BLAD, 2.2, GOUD)) + (x > 0 ? raam(0, 500, 11, 44, f) : ''));
    // rustig staand schaap dat naar rechts kijkt, 230 breed en 190 hoog, hoeven op y 0
    const WOL = '#bdb7a6', PLUIS = '#7f7a6b', KOP = '#a88a63';
    const wolk = (rx, ry, n, r) => { const p = i => { const a = i / n * 6.2832; return r1(rx * Math.cos(a)) + ' ' + r1(ry * Math.sin(a)); }; return 'M' + p(0) + reeks(n, i => `A${r} ${r} 0 0 1 ${p(i + 1)}`) + 'Z'; };
    const schaap = () => {
      const poot = (x, k) => vlak(`M${x - 9} -58L${x - 6} -8H${x + 7}L${x + 9} -58Z`, '#000', k, 2.8) + vlak(`M${x - 7} -9H${x + 7}L${x + 9} 0H${x - 8}Z`, k);
      const krul = (x, y, h) => op(x, y, lijn('M-9 3C-10 -8 6 -10 7 0C7 7 -3 7 -3 1', PLUIS, 2.2), h);
      return poot(-42, '#6d5a41') + poot(50, '#6d5a41') + poot(-62, KOP) + poot(32, KOP)
        + op(-96, -112, vlak(wolk(11, 17, 7, 8), '#000', WOL, 2.8), 18)
        + op(-8, -100, vlak(wolk(88, 50, 17, 15), '#000', WOL, 3.2))
        + reeks(15, i => krul([-72, -44, -14, 18, 50, -84, -56, -28, 2, 34, -64, -36, -6, 24, 54][i], [-122, -132, -136, -132, -122, -98, -106, -108, -108, -104, -78, -80, -80, -80, -90][i], toeval(i) * 60 - 30))
        + op(66, -128, leef('z 3 12 0', op(4, -6, vlak(wolk(28, 32, 10, 11), '#000', WOL, 3), 20)
          + vlak('M6 -40C16 -54 40 -52 50 -34L70 -4C76 8 68 20 54 18C38 16 20 4 8 -10Z', '#000', KOP, 3) + lijn('M57 14Q62 8 70 8', KOP, 2.2) + stip(65, -1, 2.2, KOP) + stip(38, -28, 3.6, WOL)
          + op(10, -46, vlak(wolk(17, 10, 8, 7), '#000', WOL, 2.6), 14)
          + lijn('M12 -34C-16 -48 -36 -18 -20 2C-6 18 20 8 14 -10C10 -20 -4 -18 -4 -8', GOUD, 15) + lijn('M12 -34C-16 -48 -36 -18 -20 2C-6 18 20 8 14 -10C10 -20 -4 -18 -4 -8', '#000', 9.6)
              + lijn('M-2 -43L0 -34M-14 -38L-9 -30M-25 -26L-17 -22M-29 -12L-19 -12M-25 2L-16 -3M-13 12L-9 3M3 13L1 4M17 4L10 0', DOF, 2)));
    };
    const gras = (x1, x2, y, zaad) => { let d = ''; for (let x = x1, i = zaad; x < x2; x += 9, i++) if (toeval(i + 7) > .3) d += `M${r1(x)} ${y}q${r1((toeval(i) - .5) * 6)} -8 ${r1((toeval(i + 50) - .5) * 12)} ${r1(-8 - 10 * toeval(i + 99))}`; return lijn(d, BLAD, 2.4); };
    let s = '';
      // zicht door een poort: spitsboog met tegelwerk in de hoeken, minaretten als zuilen
    const b = 'M-512 -26C-470 -96 -330 -112 -220 -124C-110 -136 -40 -156 0 -184C40 -156 110 -136 220 -124C330 -112 470 -96 512 -26';
    let t = '';
    for (let i = -9; i <= 9; i++) for (let j = 0; j < 2; j++) { const x = i * 54, y = -159 + j * 54; if (Math.abs(x) > 200) t += op(x, y, tegel(27, DONKER, 2.2, (i + j) % 2 ? 0 : '#6b5429')); }
    s += `<clipPath id="offerpoort"><path d="${b}V-186H-512Z"/></clipPath><g clip-path="url(#offerpoort)">${t}</g>` + lijn(b, GOUD, 3.4) + lijn('M-512 -186H512', BLAD, 3);
    s += op(0, -84, leef('z 4 13 0', vlak(sikkel(46), '#000', GOUD, 3.2) + op(18, 0, vlak(punten(8, 15, 9), GOUD))), -30);
    s += minaret(-555, .6) + minaret(555, .2);
    s += op(430, 0, vlak('M-84 500V372H84V500Z', '#000', BLAD, 3) + vlak('M-62 372V340H62V372Z', '#000', BLAD, 2.8) + op(0, 340, koepel(60, 104, GOUD, 3)) + top(236, 11)
      + reeks(3, i => raam((i - 1) * 36, 368, 6, 18, i * .3)) + vlak(boog(0, 500, 27, 92), '#000', GOUD, 2.8) + raam(0, 500, 18, 72, .3) + lijn('M-84 388H84', DOF, 2));
    s += lijn('M-600 498Q-470 488 -330 494T40 498H346', BLAD, 2.8) + op(-452, 494, `<g transform="scale(1.12)">${schaap()}</g>`) + gras(-600, -300, 497, 5) + gras(-180, -110, 498, 60) + gras(150, 210, 498, 90);
    return op(0, -2, s);
  },
  lucht(x, s) { sterren(x, s, 14, ['#a9a596', GOUD, '#7f9c84']); }
});
