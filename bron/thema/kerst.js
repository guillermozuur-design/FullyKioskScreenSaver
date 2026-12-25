/* --- Thema kerst: dennenslinger met lampjes, sparren in de sneeuw, sterrenlucht --- */
Object.assign(THEMA.kerst, {
  decor() {
    // slinger: twee bogen, het hoogst bij de ster in het midden
    const boog = x => { const t = Math.abs(x) / 560; return -140 + 74 * Math.sin(Math.min(1, t) * Math.PI) - t * 26; };
    const naalden = (z, stap, lang, zaad, k, w) => {
      let d = '', n = zaad;
      for (let x = 6; x < 552; x += stap) {
        const h = Math.atan2(boog(x + 1) - boog(x), 1), krimp = x > 500 ? (560 - x) / 60 : 1;
        [-1, 1].forEach(s => { const a = h + s * (.4 + toeval(n) * .65), l = (lang + toeval(n + 50) * lang * .8) * krimp; n++; d += `M${r1(z * x)} ${r1(boog(x))}l${r1(z * Math.cos(a) * l)} ${r1(Math.sin(a) * l)}`; });
      }
      return lijn(d, k, w);
    };
    const lamp = k => `<rect x="-3" y="0" width="6" height="7" fill="${GRIJS}"/><ellipse cy="17" rx="6.5" ry="10.5" fill="${k}"/>`;
    const bes = [0, 1, 2].map(i => stip([-6, 6, 0][i], [0, 0, 9][i], 5.5, '#a8443b')).join('');
    const bal = (l, k, soort) => lijn(`M0 0V${l}`, GRIJS, 1.8) + `<rect x="-4.5" y="${l}" width="9" height="6" fill="${GRIJS}"/><circle cy="${l + 25}" r="19" fill="#000" stroke="${k}" stroke-width="3"/>`
      + (soort ? lijn(`M-18 ${l + 20}Q0 ${l + 27} 18 ${l + 20}M-18 ${l + 30}Q0 ${l + 37} 18 ${l + 30}`, k, 2.4) : vlak(punten(8, 10, 4), k).replace('<path', `<path transform="translate(0 ${l + 25})"`));
    let s = '';
    [-1, 1].forEach(z => {
      s += lijn(`M0 ${boog(0)}` + reeks(26, i => `L${z * (i + 1) * 20} ${r1(boog((i + 1) * 20))}`), '#000', 20) + naalden(z, 6, 17, 1, DIEP, 2.6) + naalden(z, 9, 14, 400, DENNE, 2.2);
      [[70, 0], [168, 1], [262, 2], [330, 3], [480, 1], [534, 2]].forEach((q, i) => { s += op(z * q[0], boog(q[0]) + 5, leef(`g .2 ${7 + i % 4} ${r1(i * 1.7 + (z > 0 ? 5 : 0)) / 10}`, lamp([GOUD, ROOD, WIT, GOUD][q[1]]))); });
      [218, 392].forEach(x => { s += op(z * x, boog(x), bes); });
      s += op(z * 118, boog(118), leef(`z 5 9 ${z > 0 ? .4 : 0}`, bal(14, z > 0 ? ROOD : GOUD, z < 0))) + op(z * 432, boog(432), leef(`z 5 11 ${z > 0 ? .1 : .6}`, bal(12, z > 0 ? GOUD : ROOD, z > 0)));
    });
    s += op(0, -140, leef('g .6 10 0', vlak(punten(8, 44, 13), GOUD) + vlak(punten(8, 18, 7), '#000')));

    // spar van losse naalden in vijf lagen, met lichtjes; h = hoogte
    const spar = (x, y, h, fase, ster) => {
      const lagen = 5, half = u => h * .37 * (.12 + .88 * u) * (.62 + .38 * (u * lagen % 1));      // halve breedte op deel u van de hoogte
      let diep = '', licht = '', rand = `M0 ${-h}`, l = '', n = Math.round(h + x);
      const voet = 16, yy = u => -h + (h - voet) * u;
      // rijen naalden die van de stam naar buiten waaieren, onderaan elke laag het langst
      for (let u = .03; u < 1; u += 9 / h) {
        const b = half(Math.min(u, .999)), m = Math.max(1, Math.round(b / 11));
        for (let i = -m; i <= m; i++) {
          const q = (i + (toeval(n++) - .5) * .7) / m, w = (h < 180 ? 8 : 10) + toeval(n++) * 5, a = Math.max(-1, Math.min(1, q)) * 1.02;
          const d = `M${r1(q * b * .82)} ${r1(yy(u) - (1 - Math.abs(q)) * 5)}l${r1(Math.sin(a) * w)} ${r1(Math.cos(a) * w)}`;
          if (toeval(n++) < .3 + .5 * (u * lagen % 1)) licht += d; else diep += d;
        }
      }
      [-1, 1].forEach(z => { rand += `M0 ${-h}`; for (let i = 1; i <= lagen; i++) rand += `L${r1(z * half(i / lagen - .001))} ${r1(yy(i / lagen))}L${r1(z * half(i / lagen + .001))} ${r1(yy(i / lagen))}`; rand += `L0 ${-voet}Z`; });
      for (let i = 1; i <= lagen; i++) [-1, 1].forEach(z => {
        if (h < 180 && (i + (z > 0)) % 2) return;
        const u = (i - .25) / lagen, k = (i * 2 + (z > 0)) % 3;
        l += leef(`g .15 ${7 + i % 3} ${r1((fase + i * .37 + (z > 0 ? .5 : 0)) * 10) / 10}`, stip(z * half(u) * (.35 + .4 * toeval(i * 3 + z + h)), yy(u), h < 180 ? 4.2 : 5.2, [ROOD, GOUD, WIT][k]));
      });
      return op(x, y, vlak(rand, '#000') + lijn(`M0 0V${-voet - 4}`, '#5c4a38', h < 180 ? 5 : 8) + lijn(diep, DIEP, 2.4) + lijn(licht, h < 180 ? '#3b6248' : DENNE, 2.2) + l + (ster ? op(0, -h - 4, leef('g .5 9 0', vlak(punten(5, 16, 7), GOUD))) : ''));
    };
    s += spar(-566, 484, 132, .7) + spar(-396, 484, 148, .4) + spar(-482, 488, 256, 0, 1) + spar(564, 484, 120, .1) + spar(390, 484, 164, .6) + spar(478, 488, 232, .2, 1);
    s += lijn('M-610 495Q-560 481-505 490T-410 488-326 496M610 495Q556 481 501 490T406 488 322 496', '#59636b', 2.8);
    return s;
  },
  lucht(x, s) { sterren(x, s, 18, [GOUD, '#a9a596', '#a9a596']); vallen(x, s, 'sneeuw', ['#8d959c'], 45); }
});
