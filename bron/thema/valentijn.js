/* --- Thema valentijn: open envelop waaruit harten opstijgen, een doorlopende lijn met twee harten, rozen --- */
Object.assign(THEMA.valentijn, {
  decor() {
    const rood = '#a8453f', diep = '#4a1a1c', roze = '#b77d88', blad = '#4a6650', bdiep = '#2c4032', papier = '#b5a896';
    const hart = (r, k, vul, w) => `<path transform="scale(${r1(r / 1.6) / 10}) translate(0 -17)" d="${HART}" fill="${vul || 'none'}" stroke="${k}" stroke-width="${r1((w || 2.6) * 16 / r)}"/>`;
    // roos van opzij: kelk van omgeslagen bladeren rond een gedraaid hart; r ongeveer 40
    const roos = (k, v) => vlak('M0 40C-14 40-26 50-32 60-16 60-6 54 1 48 8 56 20 62 34 58 28 48 16 40 0 40Z', '#0d140f', blad, 2.4)
      + vlak('M-37-12C-52-40-22-56-5-45 8-60 48-46 39-12L2 20Z', v, k, 2.8)
      + vlak('M-22-10C-28-40 24-46 25-12 14 2-10 3-22-10Z', '#170607', k, 2.6) + lijn('M-13-13C-15-34 16-37 17-16 14-4-5-3-6-15-5-25 9-26 9-17 8-11 2-11 2-15M-24-22C-20-40-8-42-2-42M28-20C27-32 22-38 14-41', k, 2.2)
      + vlak('M-40-16C-58-12-55 18-33 34-20 44-8 47 2 45-14 30-27 10-21-10-26-17-33-19-40-16Z', v, k, 2.8) + vlak('M42-17C60-10 55 20 34 34 22 44 11 47 2 45 19 30 29 8 24-12 29-19 36-21 42-17Z', v, k, 2.8)
      + vlak('M-21-10C-27 10-13 34 2 45 19 32 30 8 24-12 13 3-9 3-21-10Z', v, k, 2.8) + lijn('M-43-4C-42 10-34 22-24 30M45-4C44 10 37 22 27 30M-10 8C-9 18-4 26 1 32', k, 1.8);
    const knop = (k, v) => vlak('M0 2C-14 0-17-18-10-32-4-36 6-36 11-31 17-18 13 0 0 2Z', v, k, 2.6) + lijn('M-10-31C-6-22 6-18 9-8M11-31C4-28-2-24-5-18', k, 2) + lijn('M0 2C-8-2-12-8-12-14M0 2C8-2 11-8 12-14', blad, 2.6);
    const rblad = (x, y, h, m) => op(x, y, vlak('M0 0C8-16 26-20 44-12 34 6 16 12 0 0Z', '#0d140f', blad, 2.4) + lijn('M2-1Q20-8 40-11M12-4L18-13M20-7L28-14M14-4L22 3M22-7L30-1', bdiep, 1.8), h, m || 1);
    let s = '';
    // doorlopende lijn met twee verstrengelde harten
    [-1, 1].forEach(z => {
      s += `<g transform="scale(${z} 1)">` + lijn(`M604-66C544-150 474-152 444-102 418-56 472-40 480-80 488-130 394-154 332-110 262-62 190-30 112-38 70-42 48-44 ${z > 0 ? 25 : 18}-42`, rood, 3.2)
        + lijn('M332-110Q318-132 294-138M222-58Q204-82 180-88M380-136Q394-160 420-168', blad, 2.8) + rblad(306, -134, 205, .8) + rblad(268, -76, -62, .8) + rblad(226, -58, 85, .7) + rblad(396, -160, -5, .7) + rblad(560, -108, -60, .7) + '</g>'
        + op(z * 290, -142, leef(`z 4 9 ${z > 0 ? .5 : 0}`, knop('#9c5a62', '#221013')), z * -50) + op(z * 176, -92, leef(`z 4 10 ${z > 0 ? .8 : .3}`, knop(rood, '#260c0d')), z * -40);
    });
    s += op(-27, -104, leef('d 0 2 12 0', hart(66, rood, '', 3.4)), -9) + op(34, -96, leef('d 0 2 12 .3', hart(54, roze, '', 3)), 11);
    // rozenblaadjes op de grond
    [[-262, 486, 20, 1], [-214, 478, -40, .8], [-120, 489, 200, 1.1], [-36, 482, 10, .8], [58, 488, 160, 1], [128, 476, -20, .75], [204, 487, 30, 1.1], [276, 480, 190, .85]].forEach((b, i) => { s += op(b[0], b[1], vlak('M-13 2C-12-9 4-13 13-4 13 5 2 9-13 2Z', i % 2 ? '#221013' : '#260c0d', i % 2 ? '#9c5a62' : rood, 2.4) + lijn('M-6 1Q2-3 7-2', i % 2 ? '#9c5a62' : rood, 1.6), b[2], b[3]); });
    // envelop
    s += op(-482, 424, leef('d 0 2 11 0', vlak('M-104-58L0-134 104-58V62H-104Z', '#0b0908', papier, 3) + vlak('M-78-20V-102H78V-20L0 34Z', '#15110f', '#8d8377', 2.4) + lijn('M-56-78H30M-56-60H50M-56-42H12', '#5c554c', 2.4)
      + op(48, -40, hart(13, rood, diep)) + vlak('M-104-58L-8 14Q0 20 8 14L104-58V62H-104Z', '#0b0908', papier, 3) + lijn('M-104 62L-22 4M104 62L22 4', papier, 2.6) + leef('g .6 9 .2', `<circle cy="22" r="19" fill="${diep}" stroke="${rood}" stroke-width="3"/>` + op(0, 23, hart(9, '#c9605a', '#7a2c2a')))));
    [[-556, 268, 13, -14, 0], [-498, 236, 19, 10, 1], [-430, 262, 12, 16, 2], [-566, 196, 10, 12, 2], [-548, 124, 17, -10, 0], [-572, 62, 11, 14, 1], [-546, 6, 14, -6, 2], [-410, 214, 10, -12, 0]].forEach((h, i) => { s += op(h[0], h[1], leef(`d 5 7 ${9 + i % 4} ${r1(i * 2.7 % 10) / 10}`, hart(h[2], [rood, roze, '#8d4a4c'][h[4]], [diep, '', '#2a1012'][h[4]])), h[3]); });
    // rozen
    s += lijn('M486 318C490 380 474 440 462 496M420 372C424 420 444 460 458 496M550 366C548 420 486 460 464 496', blad, 4);
    s += rblad(484, 400, -20) + rblad(478, 424, 200, .9) + rblad(540, 424, 10, .9) + rblad(430, 430, 170, 1) + rblad(470, 470, 30, 1) + rblad(450, 476, 160, .9);
    s += op(490, 262, leef('z 2 10 0', roos(rood, '#260c0d')), 0, 1.28) + op(414, 352, leef('z 2 12 .4', roos('#9c5a62', '#221013')), -14, .92) + op(556, 344, leef('z 2 11 .7', roos('#8f3b38', '#200a0b')), 12, 1);
    s += lijn('M436 470Q462 482 490 470M438 477Q462 489 488 477', roze, 3) + lijn('M462 478C430 462 420 484 460 480 500 462 510 486 464 480L446 497M464 480L484 497', roze, 2.8);
    return s;
  },
  // harten stijgen langzaam op en wiegen
  lucht(x, s) {
    const m = Math.min(s.b, s.h) / 800, pad = hartPad;
    for (let i = 0; i < 22; i++) {
      const f = s.t / 1000 / (30 + i % 6 * 5) + i * .618, n = Math.floor(f), q = f - n, z = i * 17 + n * 5;
      const px = (toeval(z) + Math.sin(s.t / 5000 + i) * .012) * s.b, py = (1.05 - q * 1.1) * s.h, r = (.22 + toeval(z + .5) * .3) * m;
      const a = .6 * Math.sin(q * 3.14) * vrij(px, py, 14);
      if (a < .02) continue;
      x.save(); x.translate(px, py); x.rotate(Math.sin(s.t / 4000 + i * 2) * .35); x.scale(r, r); x.globalAlpha = a;
      if (i % 3) { x.fillStyle = i % 2 ? '#7d3633' : '#7a525a'; x.fill(pad); } else { x.strokeStyle = '#b77d88'; x.lineWidth = 4; x.stroke(pad); }
      x.restore();
    }
  }
});
