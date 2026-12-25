/* --- Thema sint: daken met maan boven de klok, links boek, mijter en staf, rechts schoen met wortel en pakjes --- */
Object.assign(THEMA.sint, {
  decor() {
    const rood = '#b3443a', diep = '#6d2b28', goud = '#c0934a', paars = '#7f669f', nacht = '#4a3d63', steen = '#8a5b48', creme = '#b8ab90', licht = '#dba552', oranje = '#c9702f', groen = '#5b7f57', bruin = '#8a6340';
    let s = '';

    // maan achter de daken
    s += op(150, -128, `<circle r="50" fill="#000" stroke="${creme}" stroke-width="3"/>` + lijn('M-30 -20C-22 -34 -6 -32 -8 -22C-10 -14 -22 -14 -24 -6C-32 -4 -34 -12 -30 -20ZM8 -30C18 -34 28 -26 26 -18C18 -14 6 -20 8 -30Z', '#6b634f', 2) + `<circle cx="-20" cy="16" r="6" fill="none" stroke="#6b634f" stroke-width="2"/>`);

    // grachtenhuizen: trap-, klok-, hals- en puntgevels, elk met eigen ramen; de cijfers zijn hun stoep
    const gevel = {
      trap: (b, h) => { let l = `M${-b} 0V${-h}`, r = ''; const st = 4, dx = (b - 7) / st, dy = 11; for (let i = 0; i < st; i++) l += `h${r1(dx)}v${-dy}`; l += 'h14'; for (let i = 0; i < st; i++) r += `v${dy}h${r1(dx)}`; return [l + r + `V0Z`, st * dy]; },
      klok: (b, h) => [`M${-b} 0V${-h}C${-b * .5} ${-h - 2} ${-b * .72} ${-h - 34} ${-b * .3} ${-h - 38}Q0 ${-h - 56} ${b * .3} ${-h - 38}C${b * .72} ${-h - 34} ${b * .5} ${-h - 2} ${b} ${-h}V0Z`, 47],
      hals: (b, h) => [`M${-b} 0V${-h}H${-b * .84}C${-b * .8} ${-h - 14} ${-b * .5} ${-h - 10} ${-b * .5} ${-h - 24}V${-h - 34}H${-b * .6}L0 ${-h - 50}L${b * .6} ${-h - 34}H${b * .5}V${-h - 24}C${b * .5} ${-h - 10} ${b * .8} ${-h - 14} ${b * .84} ${-h}H${b}V0Z`, 50],
      punt: (b, h) => [`M${-b} 0V${-h}L0 ${-h - 46}L${b} ${-h}V0Z`, 46]
    };
    let nr = 0;
    const huis = (x, b, h, soort, k, kd) => {
      const g = gevel[soort](b, h), z = nr++, rijen = Math.floor((h - 6) / 33), kol = b > 40 ? 3 : 2;
      let d = '', aan = '';
      // schoorsteen eerst, zodat hij achter het dak staat
      if (z % 2 === 0) d += vlak(`M${r1(b * .42)} ${-h - 4}V${-h - 48}H${r1(b * .42 + 14)}V${-h - 4}Z`, '#000', kd, 2.4) + lijn(`M${r1(b * .42 - 3)} ${-h - 48}H${r1(b * .42 + 17)}`, k, 2.6)
        + op(b * .42 + 7, -h - 50, leef(`d 3 2 ${14 + z} ${z * .13}`, lijn(h > 100 ? 'M0 -4C-6 -9 5 -12 0 -17' : 'M0 -4C-6 -10 6 -15 0 -21C-4 -25 3 -28 1 -31', '#5d5968', 2.2)));
      d += vlak(g[0], '#000', k, 2.8) + lijn(`M${-b + 3} ${-h}H${b - 3}`, kd, 2);
      d += vlak(`M-6 ${-h - 9}V${-h - 22}Q0 ${-h - 29} 6 ${-h - 22}V${-h - 9}Z`, '#000', k, 2) + lijn(`M0 ${-h - 9}V${-h - 25}`, kd, 1.5);
      for (let r = 0; r < rijen; r++) for (let c = 0; c < kol; c++) {
        const wx = (c - (kol - 1) / 2) * (b * 2 - 14) / kol, wy = -h + 9 + r * 33, brandt = toeval(z * 9 + r * 4 + c * 2.3) < .52, raam = `M${r1(wx - 7)} ${wy}h14v21h-14Z`;
        if (r === rijen - 1 && c === (z % kol)) { d += vlak(`M${r1(wx - 8)} 0V${wy + 5}Q${r1(wx)} ${wy - 5} ${r1(wx + 8)} ${wy + 5}V0Z`, '#000', k, 2.2) + stip(wx + 4, wy + 17, 1.6, goud); continue; }
        if (brandt) aan += raam; d += lijn(raam, k, 1.9) + (brandt ? '' : lijn(`M${r1(wx)} ${wy}v21M${r1(wx - 7)} ${wy + 9}h14`, kd, 1.5));
      }
      const kruis = aan.replace(/M(-?[\d.]+) (-?[\d.]+)h14v21h-14Z/g, (_, a, c) => `M${+a + 7} ${c}v21M${a} ${+c + 9}h14`);
      return op(x, -25, d + (aan ? leef(`g .45 ${9 + z % 4 * 2} ${z * .17}`, vlak(aan, '#a8742f') + lijn(kruis, '#000', 2)) : ''));
    };
    s += huis(-566, 38, 78, 'trap', steen, '#54392f') + huis(-484, 42, 108, 'klok', rood, diep) + huis(-406, 34, 74, 'punt', paars, nacht) + huis(-332, 38, 96, 'trap', '#a0683f', '#5d3f2a') + huis(-252, 40, 72, 'hals', steen, '#54392f') + huis(-172, 38, 104, 'trap', paars, nacht) + huis(-98, 34, 76, 'klok', '#a0683f', '#5d3f2a')
      + huis(-22, 40, 92, 'hals', rood, diep) + huis(56, 36, 70, 'trap', steen, '#54392f') + huis(136, 42, 50, 'punt', paars, nacht) + huis(216, 36, 74, 'klok', steen, '#54392f') + huis(292, 38, 100, 'trap', rood, diep) + huis(368, 36, 72, 'hals', '#a0683f', '#5d3f2a') + huis(446, 40, 106, 'klok', paars, nacht) + huis(522, 34, 78, 'trap', steen, '#54392f') + huis(582, 24, 66, 'punt', rood, diep);
    s += lijn('M-606 -23H606', '#54392f', 2.6);

    // staf met krul, groot boek en mijter
    const st = 'M0 0V-216';
    s += op(-380, 490, lijn(st + 'C0 -272 -62 -274 -62 -232C-62 -204 -24 -204 -24 -228C-24 -242 -42 -242 -42 -230', goud, 11) + lijn(st + 'C0 -272 -62 -274 -62 -232C-62 -204 -24 -204 -24 -228C-24 -242 -42 -242 -42 -230', '#000', 5)
      + reeks(3, i => `<ellipse cy="${-206 + i * 9}" rx="${[9, 12, 9][i]}" ry="5" fill="#000" stroke="${goud}" stroke-width="2.4"/>`) + lijn('M-5 -112H5M-5 -104H5M-5 -8H5', goud, 2.4), 5);
    // het boek ligt plat: rug links, bladzijden rechts zichtbaar
    s += op(-494, 490, vlak('M-104 -66H88V-54H-104ZM-104 -12H88V0H-104Z', '#000', rood, 3) + vlak('M-104 -66C-116 -60 -116 -6 -104 0', '#000', rood, 3.2) + vlak('M-96 -54H82V-12H-96Z', '#000', creme, 2.4)
      + lijn('M-92 -46H80M-92 -39H80M-92 -32H80M-92 -25H80M-92 -18H80', '#5f5745', 1.5) + lijn('M-112 -48H-103M-113 -34H-103M-112 -18H-103', goud, 2.6)
      + vlak('M88 -66V-54H70L74 -66ZM88 0V-12H70L74 0Z', '#000', goud, 2.4) + lijn('M22 -66V-54M22 -12V0M40 -66V-54M40 -12V0', goud, 2.6) + vlak('M22 -54H40V-12H22Z', '#000', goud, 2.6) + stip(31, -33, 3.6, goud));
    s += op(-508, 424, vlak('M-66 0C-74 -44 -62 -92 0 -152C62 -92 74 -44 66 0Q0 14 -66 0Z', '#000', rood, 3.4)
      + lijn('M-54 -14C-60 -46 -48 -86 0 -134C48 -86 60 -46 54 -14', diep, 2) + lijn('M-67 -8Q0 6 67 -8M-69 -32Q0 -18 69 -32', goud, 3.2) + lijn('M-9 -20V-142M9 -20V-142', goud, 2.8)
      + reeks(5, i => op(-48 + i * 24, -17 + (i === 2 ? 5 : i % 2 ? 4 : 1), vlak('M0 -6L6 0L0 6L-6 0Z', '#000', i % 2 ? paars : goud, 2.2)))
      + [-38, -59, -101, -122].map(y => stip(0, y, 3, goud)).join('') + op(0, -80, leef('g .5 10 .2', vlak('M0 -15L10 0L0 15L-10 0Z', oranje)) + lijn('M0 -15L10 0L0 15L-10 0Z', goud, 2.2))
      + lijn('M-38 -44q5 -8 0 -16q-5 8 0 16M38 -44q5 -8 0 -16q-5 8 0 16M-30 -74q4 -6 0 -13q-4 7 0 13M30 -74q4 -6 0 -13q-4 7 0 13', goud, 2));

    // schoen met wortel en stro
    s += op(470, 490, op(-68, -78, op(0, 0, lijn('M-4 -46C-14 -60 -24 -62 -30 -74M0 -46C-2 -64 -8 -70 -4 -86M4 -46C10 -60 18 -62 20 -76M2 -46C6 -66 10 -70 12 -82', groen, 3) + vlak('M-15 -40C-14 -50 14 -50 15 -40C14 -10 8 24 0 48C-8 24 -14 -10 -15 -40Z', '#000', oranje, 3) + lijn('M-13 -30h9M4 -20h8M-11 -10h8M12 -36h-6M3 0h6', oranje, 2), -14))
      + lijn('M-108 -74L-120 -96M-98 -76L-100 -104M-42 -76L-26 -100M-34 -72L-12 -88M-50 -76L-46 -98', '#a08a4c', 2.4)
      + vlak('M-116 -78C-112 -54 -118 -34 -116 -12H-18C10 -10 34 -10 46 -14C54 -30 36 -46 10 -50C-10 -54 -22 -64 -28 -80C-52 -70 -92 -70 -116 -78Z', '#000', bruin, 3.2)
      + vlak('M-120 -12H48V-2Q48 0 44 0H-68V-4H-80V0H-120Z', '#000', bruin, 3) + lijn('M10 -48C6 -34 12 -20 22 -14M-88 -70C-92 -48 -84 -30 -88 -14', '#5b422c', 2.2)
      + lijn('M-34 -66L-14 -74M-26 -58L-6 -66M-16 -52L4 -60', creme, 2.6));
    // pakjes met strik, pepernoten
    const strik = (x, y, k) => op(x, y, lijn('M0 0C-6 -16 -26 -18 -22 -6C-20 2 -6 2 0 0C6 -16 26 -18 22 -6C20 2 6 2 0 0M0 0L-10 11M0 0L10 11', k, 2.6));
    const doos = (x, y, b, h, k, lint, motief, hoek) => op(x, y, vlak(`M${-b} 0V${-h}H${b}V0Z`, '#000', k, 3) + lijn(motief, k, 1.9) + lijn(`M-4 0V${-h}M4 0V${-h}M${-b} ${-h * .5 - 4}H${b}M${-b} ${-h * .5 + 4}H${b}`, lint, 2.2) + strik(0, -h, lint), hoek || 0);
    s += doos(566, 490, 36, 84, paars, goud, 'M-26 -70l5 5M-14 -58l5 5M-27 -20l5 5M-14 -30l5 5M14 -70l5 5M24 -58l5 5M14 -24l5 5M25 -14l5 5')
      + doos(574, 391, 27, 46, rood, creme, 'M-20 -38v6M-12 -36v5M14 -38v6M21 -34v5M-18 -14v6M15 -13v6', -4);
    s += [[525, 485]].map(q => op(q[0], q[1], vlak('M-9 4C-11 -5 -4 -9 2 -8C9 -7 12 0 8 5C4 8 -6 8 -9 4Z', '#000', '#a8743f', 2.6) + stip(-2, -2, 1.2, '#a8743f') + stip(3, 1, 1.2, '#a8743f'))).join('');
    s += lijn('M-606 493H-352M350 493H606', '#54392f', 2.6);
    return s;
  },
  lucht(x, s) {                                // pepernoten en kruidnoten strooien, af en toe
    const m = Math.min(s.b, s.h) / 800;
    sterren(x, s, 12, ['#a9a596', GOUD]);
    for (let i = 0; i < 22; i++) {
      const f = s.t / 1000 / (24 + i % 5 * 5) + i * .618, n = Math.floor(f), u = f - n, px = (.02 + .96 * toeval(i * 19 + n * 5)) * s.b + Math.sin(u * 4 + i) * 12 * m, py = (.24 + .8 * u) * s.h, R = (4 + i % 3 * 1.6) * m;
      x.globalAlpha = .75 * Math.min(1, u * 9) * vrij(px, py, R + 4);
      if (x.globalAlpha < .02) continue;
      x.save(); x.translate(px, py); x.rotate(i + s.t / 3000 * (i % 2 ? 1 : -1)); x.strokeStyle = ['#a8743f', '#8a6340', '#b98a4a'][i % 3]; x.fillStyle = '#1c130b'; x.lineWidth = 1.6 * m;
      x.beginPath(); x.ellipse(0, 0, R * 1.12, R * .9, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = x.strokeStyle;
      x.beginPath(); x.arc(-R * .3, -R * .2, R * .14, 0, 7); x.arc(R * .32, R * .22, R * .14, 0, 7); x.fill(); x.restore();
    }
  }
});
