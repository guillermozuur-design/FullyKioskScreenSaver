/* --- Thema koningen: ster met staart, karavaan over de duinen, drie kronen --- */
Object.assign(THEMA.koningen, {
  decor() {
    const paars = '#7d62a6', diep = '#3d2f56', donker = '#1b1329', goud = '#c79a4a', zand = '#6b5638';
    const omlijn = (d, k, vul, w) => lijn(d, k, w || 5) + vlak(d, vul);      // losse delen vloeien samen tot een silhouet
    // kameel met koning, kijkt naar links, voeten op y 0
    const kameel = (kroon, klein) => {
      const d = klein ? 2.3 : 1;                     // klein in de verte: dikkere lijnen en minder details
      const ver = 'M-46-84L-34-84Q-34-60-30-44-28-20-20-5L-18 0H-32Q-36-20-41-42-46-60-46-84ZM42-90L68-86Q76-66 69-48 76-26 81-5L84 0H69Q63-24 55-46 46-64 42-90Z';
      const lijf = 'M-112-158C-114-164-106-170-96-174-92-177-88-178-85-177L-81-184-77-176C-71-170-72-160-73-150-74-132-70-114-50-116-34-118-28-140-14-156-4-167 10-167 18-154 28-138 34-122 52-116 68-110 76-98 73-82 71-70 64-62 60-54 57-46 60-42 57-34L48-6 51 0H36Q43-26 44-42C41-52 40-62 36-72 20-64-20-62-34-72-39-60-44-52-48-42L-58-6-54 0H-69Q-63-24-63-42C-63-56-61-66-60-76-82-84-90-104-90-124-90-136-91-144-94-148-102-146-111-150-112-158Z';
      let s = omlijn(ver, diep, '#0c0813', 5 * d) + omlijn(lijf, klein ? '#8d6cb8' : paars, donker, 5 * d) + op(73, -92, leef('z 7 6 .3', lijn('M0 0Q9 14 5 34', paars, 3.4 * d) + lijn('M5 34v7', paars, 5 * d)));
      // mantel en hoofd
      s += vlak('M-20-150C-22-176-20-204-8-212L6-212C20-204 30-176 42-138 20-128-6-134-20-150Z', '#000', goud, 3 * d) + (klein ? '' : lijn('M4-210C10-186 16-162 24-136M-6-208C-6-184-6-164-2-144', '#7a5f30', 2.4));
      s += `<circle cx="-2" cy="-223" r="10" fill="#000" stroke="${goud}" stroke-width="${3 * d}"/>` + vlak(kroon, '#4a3614', goud, 2.6 * d);
      if (klein) return s + vlak('M-24-140C-8-128 20-124 38-134L42-92Q8-80-22-94Z', '#4a3614', goud, 6);
      s += lijn('M-9-196Q-22-186-32-178', goud, 3) + vlak('M-44-190H-28V-176H-44Z', '#000', GOUD, 2.6) + lijn('M-44-184H-28', goud, 2);
      // zadelkleed met kwastjes en teugel
      s += vlak('M-24-140C-8-128 20-124 38-134L42-92Q8-80-22-94Z', donker, goud, 2.8) + lijn('M-21-104Q8-90 41-102', goud, 2) + lijn(reeks(6, i => `M${r1(-14 + i * 10)} ${r1(-112 + Math.sin(i / 5 * 3.1) * 7)}l5-9 5 9`), goud, 2) + lijn(reeks(7, i => `M${r1(-18 + i * 9.5)} ${r1(-91 + Math.sin(i / 6 * 3.1) * 5)}v8`), goud, 2.4);
      s += lijn('M-98-173L-94-149M-78-176L-94-160M-95-154C-80-130-60-150-32-178', goud, 2) + stip(-97, -165, 1.8, GOUD);
      return s;
    };
    const kr = ['M-13-231L-16-246-8-239-2-250 4-239 12-246 9-231Z', 'M-12-231V-242L-7-238-7-246-2-241 3-246 3-238 8-242V-231Z', 'M-12-231Q-18-244-2-250 14-244 8-231Z'];
    // kronen: zelfde maat, drie eigen vormen
    const kroon = (soort, k, steen) => {
      let s = vlak('M-62 0Q0-22 62 0Q0 18-62 0Z', '#120c1c', '#6d5428', 2.4);
      const punt = [[-62, -56], [-34, -70], [0, -78], [34, -70], [62, -56]];
      if (soort === 0) { s += vlak('M-62 0L-74-60-42-26-34-76-10-28 0-88 10-28 34-76 42-26 74-60 62 0Q0 20-62 0Z', '#000', k, 3.4); [[-74, -66], [-34, -83], [0, -95], [34, -83], [74, -66]].forEach((p, i) => { s += leef(`g .45 ${8 + i} ${i * .23}`, stip(p[0], p[1], 6, i % 2 ? steen : GOUD)); }); }
      if (soort === 1) {
        s += vlak('M-60-8C-86-62-34-84 0-66 34-84 86-62 60-8Q0 10-60-8Z', '#1e1530') + lijn('M-60-4C-90-66-30-86 0-66 30-86 90-66 60-4M0-66V6M-30 4C-46-40-24-66 0-66M30 4C46-40 24-66 0-66', k, 3.2);
        s += lijn(reeks(9, i => { const a = -1 + i / 4; return `M${r1(a * 72 * Math.cos(a * .5))} ${r1(-46 - (1 - a * a) * 14)}h.1`; }), '#d8cfb8', 5) + leef('g .5 9 .3', `<circle cy="-77" r="8" fill="#000" stroke="${GOUD}" stroke-width="3"/>` + lijn('M0-86V-100M-6-94H6', GOUD, 3));
      }
      if (soort === 2) { const lelie = 'M0 0V-30M0-30C-10-36-8-48 0-56 8-48 10-36 0-30M0-26C-6-40-20-40-20-28-20-20-12-18-10-23M0-26C6-40 20-40 20-28 20-20 12-18 10-23'; s += vlak('M-62 0V-26Q0-8 62-26V0Q0 20-62 0Z', '#000'); [[-54, -22, -10, .85], [0, -14, 0, 1.15], [54, -22, 10, .85]].forEach(p => { s += op(p[0], p[1], lijn(lelie, k, 3.2), p[2], p[3]); }); [-28, 28].forEach(x => { s += lijn(`M${x}-17V-34`, k, 3) + leef(`g .45 9 ${x > 0 ? .1 : .6}`, stip(x, -40, 5.5, steen)); }); }
      s += vlak('M-63-18Q0 4 63-18L62 4Q0 26-62 4Z', '#2b2010', k, 3) + reeks(5, i => { const a = (i - 2) * 25, y = r1(6 - a * a / 280); return i % 2 ? vlak(`M${a} ${y - 6}l6 6-6 6-6-6z`, '#000', steen, 2.6) : `<ellipse cx="${a}" cy="${y}" rx="7" ry="5" fill="${steen}"/>`; });
      return s;
    };
    // ster met staart: losse streken die uitwaaieren en dunner worden
    const ster = (x, y, dx, dy, bol) => {
      let staart = ['', '', ''];
      for (let i = 0; i < 46; i++) {
        const a = (i * 5 % 46 + toeval(i + 5)) / 46 * .82, b = a + .1 + toeval(i + 60) * .16, w = i * 7 % 23 / 11 - 1, P = t => { t = Math.min(1, t); return r1(x + dx * t - w * 6 * t) + ' ' + r1(y + dy * t - bol * 4 * t * (1 - t) + w * (11 + 24 * t)); };
        staart[a < .28 ? 0 : a < .56 ? 1 : 2] += `M${P(a)}Q${P((a + b) / 2)} ${P(b)}`;
      }
      return lijn(staart[2], diep, 2.4) + leef('g .5 11 .5', lijn(staart[1], '#8a6d9a', 2.4)) + leef('g .55 11 .25', lijn(staart[0], goud, 2.6))
        + op(x, y, leef('g .65 10 0', op(0, 0, vlak(punten(4, 50, 13), '#000', goud, 3), 45) + vlak(punten(4, 76, 14), '#000', GOUD, 3.4) + lijn('M0-60V-22M0 60V22M-60 0H-22M60 0H22', goud, 2) + vlak(punten(4, 17, 6), GOUD)));
    };
    let s = '';
    s += ster(-380, -106, 960, 6, 48);
    s += lijn('M-610 470Q-540 452-470 474T-330 488', zand, 3) + lijn('M-350 486C-260 470-220 497-110 496-30 495 30 476 120 494 200 505 270 480 350 488', zand, 2.6) + lijn('M356 490C420 476 500 498 606 484', zand, 2.6) + lijn('M-590 484Q-540 472-490 487M-180 497Q-60 503 20 494M160 497Q240 492 300 494', '#43361f', 2.2);
    s += op(-476, 472, kameel(kr[0]), 0, 1.06) + op(-120, 497, leef('d 0 1.5 5 0', kameel(kr[1], 1)), 0, .25) + op(10, 495, leef('d 0 1.5 5 .4', kameel(kr[2], 1)), 0, .25);
    s += op(484, 330, kroon(1, goud, '#8d6cb8'), 0, 1.02) + op(421, 464, kroon(2, goud, '#a24b45'), -4, .8) + op(546, 464, kroon(0, goud, '#8d6cb8'), 4, .78);
    return s;
  },
  lucht(x, s) { sterren(x, s, 26, [GOUD, '#8f7bab', '#a9a596']); }
});
