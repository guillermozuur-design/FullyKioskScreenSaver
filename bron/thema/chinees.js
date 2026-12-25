/* --- Thema chinees: lampionnen aan lange koorden, een pruimentak die om de klok heen groeit, wolken --- */
Object.assign(THEMA.chinees, {
  decor() {
    const rood = '#b8453a', diep = '#5e211c', goud = '#c79a4a', tak = '#6b4a38';
    // lampion: bovenkant van de kap op 0,0; r = halve breedte
    const lampion = (r, fase, plat) => {
      const h = r * (plat || .82), y = 12 + h, k = r * .42;
      let s = `<ellipse cy="${r1(y)}" rx="${r}" ry="${r1(h)}" fill="#240b09" stroke="${rood}" stroke-width="3.2"/>`;
      s += leef(`g .25 9 ${fase}`, `<ellipse cy="${r1(y)}" rx="${r1(r * .5)}" ry="${r1(h * .8)}" fill="#6a2018"/>`);
      s += [.34, .68].map(q => `<ellipse cy="${r1(y)}" rx="${r1(r * q)}" ry="${r1(h)}" fill="none" stroke="${rood}" stroke-width="2.2"/>`).join('') + lijn(`M0 12V${r1(y + h)}`, rood, 2.2);
      const kap = q => vlak(`M${r1(-k)} ${q}h${r1(2 * k)}v9h${r1(-2 * k)}z`, '#4a3614', GOUD, 2.4);
      const v = y + h, d = r * .95;
      s += kap(4) + kap(r1(v - 3)) + lijn(`M0 4V-6`, goud, 2.4);
      s += op(0, v + 6, leef(`z 4 7 ${fase}`, lijn(`M0 0V${r1(r * .3)}`, goud, 2.4) + `<circle cy="${r1(r * .3 + 5)}" r="5" fill="#000" stroke="${GOUD}" stroke-width="2.4"/>` + lijn(reeks(7, i => `M${r1((i - 3) * 1.1)} ${r1(r * .3 + 12)}Q${r1((i - 3) * 2.6)} ${r1(r * .3 + d * .5)} ${r1((i - 3) * 2.8)} ${r1(r * .3 + d - Math.abs(i - 3))}`), rood, 2.2) + lijn(`M-5 ${r1(r * .3 + 15)}h10`, GOUD, 3)));
      return s;
    };
    const bloem = (x, y, r, hoek, soort) => {
      const k = soort ? '#c98f92' : '#b0555a', v = soort ? '#3a1a1c' : '#401416';
      return op(x, y, reeks(5, i => `<path transform="rotate(${i * 72})" d="M0-1C${r1(-r * .62)} ${r1(-r * .3)} ${r1(-r * .62)} ${r1(-r * 1.02)} 0 ${-r}C${r1(r * .62)} ${r1(-r * 1.02)} ${r1(r * .62)} ${r1(-r * .3)} 0-1Z" fill="${v}" stroke="${k}" stroke-width="2.4"/>`)
        + lijn(reeks(10, i => { const a = i * .628 + .3, q = r * (i % 2 ? .52 : .4); return `M0 0L${r1(Math.cos(a) * q)} ${r1(Math.sin(a) * q)}`; }), '#8a6a34', 1.4) + reeks(10, i => { const a = i * .628 + .3, q = r * (i % 2 ? .55 : .43); return stip(Math.cos(a) * q, Math.sin(a) * q, 1.6, GOUD); }), hoek);
    };
    const knop = (x, y, r) => stip(x, y, r, '#8f3f42');
    const krul = (x, y, r, z, w) => { let d = ''; for (let i = 0; i <= 26; i++) { const a = i / 26 * 9.6, q = r * (1 - i / 26 * .86); d += (i ? 'L' : 'M') + r1(x + z * -Math.cos(a) * q) + ' ' + r1(y - Math.sin(a) * q); } return d; };
    // wolk met krullen: naar binnen gedraaide spiralen op een golvende voet
    const wolk = (x, y, s, z) => op(x, y, `<g transform="scale(${z} 1)">` + vlak('M-52-12C-52-34-26-32-23-32-20-51 20-51 24-28 44-36 56-22 55-12V5H-34Q-54 4-52-12Z', '#000') + lijn(krul(-34, -12, 17, 1) + krul(0, -26, 24, 1) + krul(38, -13, 17, -1) + 'M-51-12Q-54 4-34 5H96Q118 4 128-6M55-13Q56 5 34 5M-74 13H60M-20 21H112', goud, 2.6 / s) + '</g>', 0, s);
    let s = '';
    // tak: dikke stam rechtsonder, steeds dunner naar linksboven
    const stam = [[562, 472], [560, 430], [585, 350], [552, 262], [574, 170], [556, 70], [566, -20], [520, -88], [430, -112], [330, -96], [230, -128], [130, -118], [40, -146], [-60, -138]];
    let links = [], rechts = [];
    stam.forEach((p, i) => { const a = stam[Math.max(0, i - 1)], b = stam[Math.min(13, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), w = 11 * (1 - i / 13.5) + 1; const nx = -(b[1] - a[1]) / l * w, ny = (b[0] - a[0]) / l * w; links.push([p[0] + nx, p[1] + ny]); rechts.unshift([p[0] - nx, p[1] - ny]); });
    const vloei = (p, start) => p.slice(1).map((q, i) => { const a = p[i], v = p[Math.max(0, i - 1)], n = p[Math.min(p.length - 1, i + 2)]; return `C${r1(a[0] + (q[0] - v[0]) / 6)} ${r1(a[1] + (q[1] - v[1]) / 6)} ${r1(q[0] - (n[0] - a[0]) / 6)} ${r1(q[1] - (n[1] - a[1]) / 6)} ${r1(q[0])} ${r1(q[1])}`; }).join('');
    s += lijn('M560 430Q520 400 478 408T400 372M585 350Q606 320 602 286M552 262Q520 236 476 246T412 226M430-112Q400-152 350-158T276-172M330-96Q296-62 250-60T176-44M130-118Q96-80 44-78M520-88Q560-120 596-126M478 408Q450 440 420 446M230-128Q200-160 160-166', tak, 4.5);
    s += vlak('M' + links[0].map(r1).join(' ') + vloei(links) + 'L' + rechts[0].map(r1).join(' ') + vloei(rechts) + 'Z', '#1a100b', tak, 3);
    s += lijn('M578 340Q566 306 560 280M566 158Q562 120 562 92M480-104Q440-110 410-106', '#43302a', 2.2);
    [[400, 372, 24, 10, 1], [446, 396, 19, 50, 0], [520, 404, 25, 20, 0], [420, 446, 18, 0, 1], [412, 228, 21, 30, 0], [470, 246, 25, 5, 1], [585, 300, 20, 15, 0], [540, 300, 16, 60, 1], [556, 110, 23, 12, 1], [582, 40, 17, 40, 0], [545, -62, 25, 0, 0], [592, -126, 17, 20, 1], [470, -122, 18, 33, 1], [350, -156, 24, 8, 0], [278, -170, 15, 50, 1], [384, -94, 22, 25, 1], [252, -64, 23, 0, 0], [180, -46, 16, 30, 1], [204, -126, 20, 14, 1], [100, -128, 22, 40, 0], [48, -80, 18, 10, 1], [-20, -146, 17, 22, 1]].forEach((b, i) => { s += i % 3 ? bloem(b[0], b[1], b[2], b[3], b[4]) : op(b[0], b[1], leef(`z 5 ${8 + i % 4} ${r1(i * 3.7 % 10) / 10}`, bloem(0, 0, b[2], b[3], b[4]))); });
    s += knop(-60, -138, 6) + knop(-84, -140, 4) + knop(160, -166, 5) + knop(312, -170, 5) + knop(602, 284, 5) + knop(446, 236, 5) + knop(380, 356, 5) + knop(74, -140, 5);
    s += lijn('M-60-138L-84-140', tak, 3);
    // lampionnen links, op eigen hoogte
    const hang = (x, y, r, fase, plat) => op(x, -190, leef(`z .7 13 ${fase}`, lijn(`M0 0V${y + 190}`, '#8a6a34', 2.2) + op(0, y + 190, lampion(r, fase, plat))));
    s += hang(-508, 214, 74, 0) + hang(-586, -30, 22, .4, 1.1) + hang(-400, -142, 36, .7) + hang(-250, -168, 27, .2, 1.05);
    s += op(0, 0, leef('d 5 0 15 0', wolk(-300, 474, .95, 1) + wolk(236, 476, .85, 1))) + op(0, 0, leef('d -5 0 17 .3', wolk(-20, 474, .95, -1))) + wolk(552, 476, .76, -1);
    return s;
  },
  lucht(x, s) { sterren(x, s, 8, [GOUD]); vallen(x, s, 'blad', ['#8f4a4e', '#a87a7c', '#7a3034'], 26); }
});
