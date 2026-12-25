/* --- Thema april: ondeugende kikker aan de waterkant onder water, en een vis die in een bootje zit te vissen met een laars aan de haak --- */
Object.assign(THEMA.april, {
  decor() {
    const ZEE = '#6f9fa3', DIEPZEE = '#365658', WIER = '#4f8459', DONKER = '#2f5239', ZALM = '#c98468', HOUT = '#9a7350';
    // vis die naar rechts zwemt, 150 lang
    const vis = (k, k2, bang) => vlak('M-10 -31C0 -52 24 -54 34 -46C30 -40 30 -34 34 -26ZM0 29C2 42 -8 50 -18 50C-18 42 -20 36 -24 27Z', '#000', k2, 2.6) + lijn('M4 -34L12 -46M16 -32L24 -45', k2, 1.8)
      + op(-46, 0, leef(`z 11 3.4 ${(k2.charCodeAt(3) % 10) / 10}`, vlak('M4 -8C-10 -14 -24 -32 -38 -34C-32 -18 -30 -8 -30 0C-30 8 -32 18 -38 34C-24 32 -10 14 4 8Z', '#000', k2, 2.6) + lijn('M-6 -6L-26 -20M-8 0H-24M-6 6L-26 20', k2, 1.8)))
      + vlak('M70 2C52 -30 6 -44 -48 -8Q-54 0 -48 8C2 40 52 30 70 2Z', '#000', k, 3)
      + lijn('M34 -27Q22 0 34 25', k, 2.4) + lijn('M20 -18q-8 7 0 14M20 0q-8 7 0 14M4 -22q-8 7 0 14M4 -5q-8 7 0 14M4 12q-7 5 -1 11M-12 -16q-8 6 0 13M-12 1q-8 6 0 13M-28 -10q-7 5 0 11M-28 4q-6 4 0 9', k2, 2)
      + (bang ? `<circle cx="48" cy="-8" r="8" fill="#000" stroke="${k}" stroke-width="2.4"/>` + stip(50, -8, 3.4, WIT) + lijn('M70 2Q62 8 58 5', k, 2.2) : stip(48, -8, 4.6, WIT) + stip(49.5, -9, 1.7, '#000') + lijn('M69 3Q58 12 48 8', k, 2.2));
    // zittende kikker van voren, 250 breed en 262 hoog, met de voeten op 0,0; hij gluurt opzij naar de klok
    const KIKKER = '#7fae5e', PLOOI = '#4f7a42', BUIK = '#b3ad7c';
    const kikker = () => {
      const poot = z => `<g transform="scale(${z} 1)">`
        + vlak('M46 -112C92 -140 134 -96 122 -52C116 -28 96 -12 66 -10Z', '#000', KIKKER, 3.4) + lijn('M62 -30C92 -30 108 -52 104 -78', PLOOI, 2.4)
        + vlak('M52 -16C74 -26 92 -22 102 -16L122 -17Q131 -15 122 -10L108 -8L124 -1Q130 6 119 5L100 0L106 6Q104 12 96 7L82 0H54Z', '#000', KIKKER, 3) + '</g>';
      const arm = z => `<g transform="scale(${z} 1)">` + vlak('M52 -128C64 -96 46 -62 42 -26L56 -12Q60 -4 51 -6L42 -12L42 0Q37 8 33 0L31 -12L20 -3Q12 -1 16 -9L26 -26C24 -60 28 -84 24 -112', '#000', KIKKER, 3.2) + '</g>';
      const oog = (x, r, lid) => `<circle cx="${x}" cy="-218" r="${r}" fill="#000" stroke="${KIKKER}" stroke-width="3.4"/>`
        + `<circle cx="${x}" cy="-215" r="19" fill="#cfc48c"/>` + op(x + 7, -211, leef('d 3 0 11 0', '<ellipse rx="9" ry="7" fill="#000"/>' + stip(3, -3, 2, WIT)))
        + vlak(lid, '#1d2f18', KIKKER, 3);
      return poot(1) + poot(-1)
        + vlak('M-62 -150C-84 -92 -72 -30 -40 -10H40C72 -30 84 -92 62 -150Z', '#000', KIKKER, 3.4)
        + lijn('M-40 -118C-50 -70 -40 -34 -22 -20M40 -118C50 -70 40 -34 22 -20', PLOOI, 2) + lijn('M-20 -88Q0 -80 20 -88M-22 -68Q0 -58 22 -68M-18 -48Q0 -40 18 -48', BUIK, 2.2)
        + arm(1) + arm(-1)
        + oog(-47, 29, 'M-70 -222C-68 -250 -28 -252 -25 -214Z')
        + oog(47, 29, 'M25 -210C27 -248 66 -250 69 -220Z')
        + vlak('M-77 -204C-112 -186 -112 -140 -72 -126C-40 -114 40 -114 72 -126C112 -140 112 -186 77 -204C64 -190 34 -188 20 -204Q0 -210 -20 -204C-34 -188 -64 -190 -77 -204Z', '#000', KIKKER, 3.4)
        // scheve grijns, met kuiltjes en een puntje van de tong
        + lijn('M-76 -160C-50 -138 34 -132 84 -176', KIKKER, 4) + lijn('M-82 -168Q-82 -158 -72 -154M78 -184Q92 -182 90 -168', KIKKER, 3)
        + vlak('M22 -146C26 -124 52 -126 52 -154Q38 -148 22 -146Z', '#3b1c1a', ZALM, 2.8) + lijn('M38 -147L40 -136', ZALM, 2)
        + stip(-9, -184, 2.4, KIKKER) + stip(9, -184, 2.4, KIKKER)
        + reeks(6, i => `<circle cx="${[-90, -80, 94, 86, -108, 110][i]}" cy="${[-152, -140, -156, -144, -84, -72][i]}" r="${[4, 2.6, 3.4, 2.4, 5, 4][i]}" fill="none" stroke="${PLOOI}" stroke-width="2"/>`)
        // opgetrokken wenkbrauw
        + op(47, -258, leef('d 0 3 7 .2', lijn('M-22 2Q-2 -14 20 -2', KIKKER, 4))) + lijn('M-72 -250L-34 -252', KIKKER, 4);
    };
    // leliebladen met een bloem, drijvend op het water
    const lelie = vlak('M-56 0C-50 -13 50 -13 56 0C48 9 -48 9 -56 0Z', '#000', WIER, 2.8) + lijn('M-40 0H-8M10 0L38 -3', DONKER, 2) + vlak('M-20 -7C-34 -18 -32 -30 -28 -34C-18 -30 -12 -20 -8 -8M20 -7C34 -18 32 -30 28 -34C18 -30 12 -20 8 -8', '#000', '#b98592', 2.6) + vlak('M-12 -7C-20 -26 -12 -38 -8 -42C0 -34 2 -20 0 -8ZM12 -7C20 -26 12 -38 8 -42C0 -34 -2 -20 0 -8Z', '#000', '#b98592', 2.6) + vlak('M0 -6C-11 -22 -6 -40 0 -47C6 -40 11 -22 0 -6Z', '#000', '#d3a0ac', 2.6);
    const blad = b => vlak(`M${-b} 0C${-b * .9} -11 ${b * .9} -11 ${b} 0C${b * .85} 8 ${-b * .85} 8 ${-b} 0Z`, '#000', WIER, 2.8) + lijn(`M${-b * .7} 0H${b * .5}`, DONKER, 2);
    const slak = vlak('M-24 0C-16 -8 10 -8 20 -10C24 -20 30 -18 31 -12C32 -4 24 0 18 0Z', '#000', '#8d8775', 2.4) + lijn('M25 -17L24 -26M29 -16L33 -24', '#8d8775', 2) + '<circle cx="-2" cy="-19" r="15" fill="#000" stroke="' + HOUT + '" stroke-width="2.6"/>' + lijn('M-2 -8C-14 -8 -14 -27 -1 -27C9 -27 9 -13 0 -14C-6 -15 -5 -22 0 -21', HOUT, 2.2);
    const wier = (x, y, h, f, k) => op(x, y, leef(`z 3.5 ${8 + f * 5} ${f}`, lijn('M0 0' + reeks(Math.round(h / 26), i => `q${i % 2 ? -12 : 12} -13 0 -26`), k, 3.2) + reeks(Math.round(h / 26) - 1, i => { const z = i % 2 ? -1 : 1, yy = -26 * i - 13; return vlak(`M${z * 6} ${yy}q${z * 14} -4 ${z * 17} -20q${-z * 14} 2 ${-z * 17} 12Z`, '#000', k, 2.2); })));
    const golf = (y, x1, x2, k, w, f) => lijn(`M${x1} ${y}` + reeks(Math.round((x2 - x1) / 44), i => `q11 ${-9} 22 0t22 0`), k, w);
    const laars = lijn('M0 -14V0', '#8a8474', 1.8) + vlak('M-30 2H22C24 30 20 48 24 62C40 68 58 72 58 90V98H-24C-30 70 -34 40 -30 2Z', '#000', HOUT, 3.2) + vlak('M-27 98H60V106H34V102H-4V108H-26Z', '#000', HOUT, 2.8) + vlak('M-33 0H25V13H-32Z', '#000', HOUT, 2.8)
      + lijn('M2 26L22 30M2 38L21 42M4 50L23 55M22 26L2 34M21 38L3 46', GOUD, 2.2) + lijn('M38 74Q34 84 36 98M-22 30Q-24 60 -18 84', '#6a4f38', 2) + lijn('M-6 13V22', HOUT, 2.4);
    let s = '';
    // onder water: een vis zit in het bootje en heeft een laars aan de haak
    s += golf(-52, -606, 226, ZEE, 3) + golf(-52, 460, 590, ZEE, 3) + golf(-37, -566, 580, DIEPZEE, 2.4);
      // het bootje
    s += leef('d 0 3 9 0', op(345, -47,
        op(6, -58, vis(ORANJE, '#a8672f'), -48)
        + op(28, -113, vlak('M-32 10Q-2 -6 34 8Q38 14 30 15Q0 4 -30 18Q-38 16 -32 10Z', '#000', GOUD, 2.6) + vlak('M-22 6C-20 -22 14 -26 22 3Q0 -5 -22 6Z', '#000', GOUD, 2.6) + lijn('M-22 1Q0 -10 21 -2', ROOD, 3), -14)
        + lijn('M22 -36L211 -134', HOUT, 3.6) + lijn('M26 -34L10 -28', HOUT, 6) + vlak('M12 -44C22 -50 38 -46 42 -38C34 -32 20 -32 12 -36Z', '#000', ORANJE, 2.6)
        + vlak('M-112 -24Q-104 22 -66 24H66Q100 20 116 -30Q0 -14 -112 -24Z', '#000', HOUT, 3.2) + lijn('M-105 -8Q0 4 108 -13M-92 9Q0 18 94 5', '#6a4f38', 2.2) + vlak('M-84 -24V-46H-52V-22Z', '#000', GRIJS, 2.6) + lijn('M-84 -46Q-68 -66 -52 -46', GRIJS, 2.2)) + op(556, -181, leef('z .9 11 .3', lijn('M0 0V469', '#8a8474', 1.8) + op(0, 482, leef('z 5 7 .3', `<g transform="scale(-1 1)">${laars}</g>`)))));
    s += op(-430, -52, leef('d 4 2 12 .4', lelie)) + op(-318, -49, leef('d 3 2 10 .1', blad(34))) + op(-532, -47, leef('d 3 2 11 .7', blad(30)));
    s += golf(-28, 232, 452, ZEE, 3);
    s += lijn('M-606 492Q-540 478 -450 488T-250 492 -60 486 130 493 320 486 470 492 604 484', '#6f6450', 3) + reeks(30, i => stip(-590 + toeval(i + 3) * 1180, 491 + toeval(i + 5) * 5, 1.2 + toeval(i) * 1.2, '#6f6450'));
    s += wier(-577, 490, 122, .1, WIER) + wier(-326, 490, 62, .8, WIER) + wier(-300, 490, 40, .3, DONKER) + wier(420, 488, 150, .2, WIER) + wier(446, 490, 100, .6, DONKER) + wier(394, 488, 80, .9, DONKER);
    s += op(-462, 452, vlak('M-128 38C-124 8 -84 -14 -40 -12C10 -18 96 -14 124 38Z', '#000', '#77705f', 3) + lijn('M-96 18Q-70 4 -44 8M30 4Q70 2 92 22M-10 24H22', '#57523f', 2.2)) + op(-462, 451, kikker(), 0, .94);
    s += op(262, 487, slak) + stip(330, 484, 5, '#3a3d3c') + stip(342, 486, 3.4, '#3a3d3c') + stip(-226, 486, 4, '#3a3d3c');
    return s;
  },
  lucht(x, s) {
    const m = Math.min(s.b, s.h) / 800;
    // luchtbellen
    for (let i = 0; i < 22; i++) {
      const v = 26 + toeval(i) * 30, h = s.h * 1.1, y = s.h * 1.05 - (s.t / 1000 * v * m * .5 + toeval(i + 30) * h) % h, px = toeval(i + 60) * s.b + Math.sin(s.t / 1800 + i) * 7, r = (2 + toeval(i + 90) * 5) * m;
      x.globalAlpha = .5 * vrij(px, y, r + 4); if (x.globalAlpha < .02) continue;
      x.strokeStyle = '#6f9fa3'; x.lineWidth = 1.5 * m; x.beginPath(); x.arc(px, y, r, 0, 7); x.stroke();
      x.beginPath(); x.arc(px, y, r * .55, 3.5, 4.6); x.stroke();
    }
    // een paar visjes op afstand; eentje zwemt achteruit
    for (let i = 0; i < 6; i++) {
      const naar = i % 2 ? -1 : 1, br = s.b + 160, q = (s.t / 1000 * (9 + i * 2) * m + toeval(i + 7) * br) % br, px = naar > 0 ? q - 80 : s.b + 80 - q, y = s.h * [.61, .9, .2, .8, .66, .95][i] + Math.sin(s.t / 2500 + i) * 6;
      x.globalAlpha = .6 * vrij(px, y, 26 * m); if (x.globalAlpha < .02) continue;
      const k = i === 3 ? -naar : naar, st = Math.sin(s.t / 260 + i) * 3;
      x.save(); x.translate(px, y); x.scale(k * m * 1.1, m * 1.1); x.strokeStyle = ['#a8743c', '#47787c', '#8d8775'][i % 3]; x.lineWidth = 2; x.lineJoin = 'round';
      x.beginPath(); x.moveTo(18, 0); x.quadraticCurveTo(4, -13, -12, 0); x.lineTo(-22, -8 + st); x.lineTo(-22, 8 + st); x.lineTo(-12, 0); x.quadraticCurveTo(4, 13, 18, 0); x.stroke();
      x.fillStyle = x.strokeStyle; x.beginPath(); x.arc(9, -2, 1.7, 0, 7); x.fill(); x.restore();
    }
  }
});
