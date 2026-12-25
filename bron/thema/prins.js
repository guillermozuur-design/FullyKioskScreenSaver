/* --- Thema prins: stoet over het Voorhout boven de klok, de Ridderzaal links, koffertje en hoed rechts --- */
Object.assign(THEMA.prins, {
  decor() {
    const goud = '#b98f45', oranje = '#cc7434', blauw = '#4a6a9e', nacht = '#263c63', steen = '#94694a', dof = '#5b4334', licht = '#d9a04e';
    let s = '';

    // Ridderzaal: puntgevel met hogels, roosvenster tussen twee spitsboogvensters, twee ranke torens, portaal met trap
    const spits = (x, y, b, h) => `M${x - b} ${y}V${y - h + b * 1.3}Q${x - b} ${y - h + b * .4} ${x} ${y - h}Q${x + b} ${y - h + b * .4} ${x + b} ${y - h + b * 1.3}V${y}Z`;
    const voegen = (x0, x1, y0, y1, n, zaad) => reeks(n, i => `M${r1(x0 + toeval(zaad + i) * (x1 - x0))} ${r1(y0 + Math.round(toeval(zaad + i + 90) * (y1 - y0) / 6) * 6)}h${4 + i % 3 * 2}`);
    const toren = z => op(z * 99, 0,
      vlak('M-18 0V-92H18V0Z', '#000', steen, 2.6) + vlak('M-15 -92V-196H15V-92Z', '#000', steen, 2.6)
      + lijn('M-19 -92H19M-5 -98V-190M5 -98V-190', steen, 2) + lijn(spits(-10, -104, 2.6, 34) + spits(0, -104, 3, 34) + spits(10, -104, 2.6, 34) + spits(-10, -148, 2.6, 36) + spits(0, -148, 3, 36) + spits(10, -148, 2.6, 36), dof, 1.5)
      + lijn(voegen(-14, 8, -86, -6, 12, z * 7 + 20), dof, 1.6)
      + vlak('M-20 -196H20V-205H-20Z', '#000', steen, 2.4) + vlak('M-18 -205Q-6 -240 0 -287Q6 -240 18 -205Z', '#000', blauw, 2.6) + lijn('M-9 -207Q-3 -240 0 -280M9 -207Q3 -240 0 -280', nacht, 1.8)
      + lijn('M0 -287V-303', goud, 2) + vlak('M0 -302L10 -299L0 -295Z', goud) + stip(0, -287, 2.6, goud));
    const helling = u => [81 * (1 - u), -128 - 118 * u];
    let zaal = vlak('M-82 0V-128L0 -246L82 -128V0Z', '#000', steen, 3) + lijn('M-75 -127L0 -235L75 -127', dof, 1.8);
    [-1, 1].forEach(z => { zaal += reeks(8, i => { const q = helling((i + .6) / 8.6); return stip(z * (q[0] + 3), q[1] - 3, 2.5, steen); }); });
    zaal += lijn('M0 -246V-256M0 -256C-8 -254 -9 -262 -5 -264M0 -256C8 -254 9 -262 5 -264M0 -256C-4 -262 -2 -266 0 -269C2 -266 4 -262 0 -256', steen, 2.2)
      + lijn('M-82 -88H82M-64 -153H64', steen, 2.2)
      + lijn(spits(-27, -160, 9, 27) + spits(0, -160, 10, 32) + spits(27, -160, 9, 27) + spits(-9, -196, 7, 22) + spits(9, -196, 7, 22), dof, 1.8)
      + `<circle cy="-119" r="23" fill="#000" stroke="${steen}" stroke-width="3"/>`
      + leef('g .6 11 0', reeks(8, i => op(0, -119, `<ellipse cy="-12.5" rx="3.7" ry="6" fill="${licht}"/>`, i * 45)) + stip(0, -119, 4, licht))
      + voegenPad();
    function voegenPad() { return lijn(voegen(-76, -34, -80, -8, 12, 300) + voegen(32, 70, -80, -8, 12, 500) + voegen(-74, -62, -140, -96, 5, 340) + voegen(60, 70, -140, -96, 5, 360), dof, 1.6); }
    [-1, 1].forEach((z, i) => {
      zaal += vlak(spits(z * 48, -92, 11, 45), '#000', steen, 2.2) + leef(`g .4 ${9 + i * 2} ${i * .4}`, vlak(spits(z * 48 - 4.6, -95, 3.2, 30) + spits(z * 48 + 4.6, -95, 3.2, 30), licht))
        + `<rect x="${z * 53 - 9}" y="-62" width="18" height="38" fill="#000" stroke="${steen}" stroke-width="2.2"/>`
        + leef(`g .35 ${10 + i} ${i * .3 + .2}`, vlak([0, 1].map(a => [0, 1, 2].map(b => `M${z * 53 - 6 + a * 6.6} ${-59 + b * 11}h5.2v9h-5.2Z`).join('')).join(''), licht));
    });
    zaal += toren(-1) + toren(1)
      + vlak('M-27 0V-40L0 -76L27 -40V0Z', '#000', steen, 2.8) + lijn('M-33 -34L0 -78L33 -34', blauw, 2.8) + vlak(spits(0, -10, 14, 38), '#000', steen, 2.2) + leef('g .5 9 .7', vlak(spits(0, -11, 8, 28), licht))
      + vlak('M-22 -10H22L25 -5H29V0H-29V-5H-25Z', '#000', steen, 2);
    s += op(-481, 489, zaal);
    s += lijn('M-608 491H-350', dof, 2.6);

    // glazen koets met twee paarden, op de rand van de klok; geen wapens of letters
    const wiel = (x, r, n) => op(x, -r, `<circle r="${r}" fill="none" stroke="${goud}" stroke-width="3.4"/><circle r="${r - 5}" fill="none" stroke="${goud}" stroke-width="1.4"/>` + lijn(reeks(n, i => { const a = i * 6.2832 / n + .2; return `M${r1(6 * Math.cos(a))} ${r1(6 * Math.sin(a))}L${r1((r - 5) * Math.cos(a))} ${r1((r - 5) * Math.sin(a))}`; }), goud, 2) + `<circle r="6" fill="#000" stroke="${goud}" stroke-width="2.4"/>`);
    let koets = lijn('M-126 -42C-150 -62 -146 -100 -124 -98C-108 -96 -108 -78 -120 -78M-124 -98L-84 -74M62 -36C84 -40 92 -62 82 -84', goud, 3.4)
      + lijn('M-116 -36C-70 -28 0 -26 62 -42', oranje, 3)
      + vlak('M-86 -78C-86 -48 -66 -36 -40 -36H16C42 -36 58 -52 62 -78Z', '#000', blauw, 3) + lijn('M-76 -70C-72 -52 -58 -44 -38 -44H14C34 -44 46 -54 51 -70', nacht, 2)
      + lijn('M-89 -78H65M-88 -86H64', goud, 2.4) + lijn(reeks(9, i => `M${-80 + i * 17} -82a4 4 0 0 0 8 0`), goud, 1.4)
      + vlak('M-88 -86L-94 -134H70L64 -86Z', '#000', goud, 2.8)
      + leef('g .5 12 .2', vlak('M-81 -92L-85 -127H-49L-48 -92Z', '#3a2415') + vlak('M-41 -92V-127H17V-92Z', '#3a2415') + vlak('M24 -92L25 -127H61L57 -92Z', '#3a2415')
        + lijn('M-81 -125Q-76 -106 -81 -96M-53 -125Q-58 -106 -52 -96M-37 -125Q-31 -106 -38 -95M13 -125Q7 -106 14 -95M29 -125Q34 -106 28 -96M57 -125Q52 -106 55 -96', oranje, 2.4))
      + lijn('M-81 -92L-85 -127H-49L-48 -92ZM24 -92L25 -127H61L57 -92ZM-41 -44V-127H17V-44', goud, 1.8)
      + vlak('M-98 -134Q-12 -148 74 -134L72 -140Q-12 -154 -96 -140Z', '#000', goud, 2.2)
      + vlak('M-40 -148Q-12 -164 16 -148', '#000', oranje, 2.6)
      + lijn('M-22 -160L-25 -172L-18 -167L-12 -177L-6 -167L1 -172L-2 -160Z', goud, 2.2) + stip(-12, -179, 2, goud)
      + vlak('M84 -92L96 -128H146L158 -92Z', '#000', oranje, 2.8) + lijn('M100 -126L90 -94M110 -126L104 -94M121 -126V-94M132 -126L138 -94M142 -126L152 -94', '#7c4622', 2) + lijn('M82 -92' + reeks(7, i => 'q5.6 8 11.2 0') + 'M94 -130H148', goud, 2.4)
      + lijn('M90 -84C104 -56 136 -54 150 -84M112 -58L118 -40', goud, 3)
      + wiel(-88, 41, 12) + wiel(116, 33, 10);
    const paard = (kleur, f) => {
      const lijf = 'M-62 -78C-60 -90 -44 -94 -30 -90C-16 -86 -4 -84 8 -88C16 -91 20 -96 24 -104C30 -118 40 -128 52 -130L54 -139L60 -130C66 -126 69 -119 73 -110L80 -97C82 -92 79 -88 74 -89C69 -90 66 -93 61 -96C57 -98 54 -96 53 -91C52 -82 52 -72 46 -62C43 -56 38 -52 36 -46L34 -28L33 -22L31 -8L37 0H26L25 -8V-24C24 -32 20 -38 16 -43C2 -38 -14 -38 -26 -46C-30 -40 -34 -36 -36 -31C-38 -26 -41 -26 -41 -22L-40 -8L-34 0H-45L-47 -8L-49 -24C-50 -28 -52 -30 -52 -34C-53 -42 -62 -50 -65 -60C-67 -68 -64 -74 -62 -78Z';
      return vlak('M34 -50C42 -54 52 -52 60 -50C65 -48 65 -44 63 -41L57 -28L61 -21L53 -19L50 -27L54 -41C46 -42 40 -40 34 -38ZM-30 -46C-24 -40 -22 -34 -23 -28L-14 -8L-6 -1L-16 0L-21 -6L-30 -26C-32 -32 -36 -36 -40 -42Z', '#000', kleur, 2.2)
        + vlak(lijf, '#000', kleur, 2.6)
        + lijn('M49 -129C38 -124 30 -112 26 -101M46 -127l-9 -1M40 -122l-9 0M35 -116l-8 1M31 -109l-8 2', kleur, 2.2) + stip(64, -115, 1.6, kleur)
        + lijn('M12 -89C10 -74 14 -58 22 -46M12 -76C28 -66 42 -68 52 -80M-61 -70H12M-34 -90C-32 -74 -34 -60 -42 -50', goud, 1.8)
        + lijn('M57 -129C61 -118 64 -108 63 -97M71 -112L61 -106', goud, 1.6)
        + vlak('M50 -131C50 -143 41 -149 30 -145C37 -143 41 -137 50 -131Z', oranje)
        + op(-63, -78, leef(`z 5 7 ${f}`, lijn('M0 0C-14 4 -16 26 -12 48M0 2C-8 10 -9 30 -7 46M-1 1C-18 10 -20 28 -18 40', kleur, 2.4)));
    };
    koets += lijn('M146 -46H300M150 -98C200 -94 260 -100 318 -96', '#7c4622', 2.2) + op(246, 0, paard('#54678a', .5), 0, .97) + op(226, 0, paard('#8395b5', 0));
    s += op(-86, -22, koets, 0, .925);

    // linden van het Voorhout, bladerdek van losse blaadjes
    const linde = (x, h, zaad) => {
      let d = '', n = zaad, l = '';
      for (let i = 0; i < 100; i++) {
        const a = toeval(n++) * 6.2832, r = Math.sqrt(toeval(n++)), px = Math.cos(a) * r * h * .33, py = -h * .64 + Math.sin(a) * r * h * .36, w = toeval(n++) * 3;
        const b = `M${r1(px)} ${r1(py)}q${r1(3 * Math.cos(w) + 2)} ${r1(3 * Math.sin(w) - 2)} ${r1(8 * Math.cos(w))} ${r1(8 * Math.sin(w))}`;
        if (i % 7 === 0) l += b; else d += b;
      }
      return op(x, -22, lijn(`M0 0V${r1(-h * .5)}M0 ${r1(-h * .32)}L${r1(-h * .13)} ${r1(-h * .56)}M0 ${r1(-h * .38)}L${r1(h * .13)} ${r1(-h * .6)}`, dof, 3) + lijn(d, '#3d5a55', 2.4) + lijn(l, oranje, 2.4));
    };
    [[-566, 128, 1], [-476, 146, 300], [-378, 132, 600], [368, 134, 900], [466, 148, 1200], [566, 126, 1500]].forEach(q => { s += linde(q[0], q[1], q[2]); });
    s += lijn('M-606 -21H606', dof, 2.4);

    // koffertje met een sierlijke hoed erop
    s += op(484, 489, lijn('M-122 2H124', dof, 2.6)
      + vlak('M-98 -8Q-98 0 -90 0H90Q98 0 98 -8V-112Q98 -120 90 -120H-90Q-98 -120 -98 -112Z', '#000', oranje, 3.2)
      + lijn('M-98 -78H98', oranje, 2.6) + lijn('M-91 -12V-108Q-91 -113 -86 -113H86Q91 -113 91 -108V-12Q91 -7 86 -7H-86Q-91 -7 -91 -12Z', '#7c4622', 1.6)
      + reeks(4, i => { const x = i % 2 ? 1 : -1, y = i > 1 ? 1 : 0; return op(x * 98, y ? 0 : -120, lijn(`M${-x * 22} 0H${-x * 8}Q0 0 0 ${y ? -8 : 8}V${y ? -22 : 22}`, goud, 4.4)); })
      + [-58, 58].map(x => `<rect x="${x - 9}" y="-88" width="18" height="21" rx="3" fill="#000" stroke="${goud}" stroke-width="2.6"/>` + stip(x, -76, 2.4, goud)).join('')
      + vlak('M-24 -78V-68Q-24 -60 -16 -60H16Q24 -60 24 -68V-78', '#000', goud, 3.4));
    s += op(478, 366, vlak('M-118 -10C-104 -36 -66 -34 -44 -30L50 -34C76 -44 112 -46 118 -26C122 -10 84 6 10 8C-60 10 -122 8 -118 -10Z', '#000', blauw, 3)
      + vlak('M-46 -26C-50 -66 -36 -94 2 -96C40 -98 54 -70 54 -32C30 -18 -20 -14 -46 -26Z', '#000', blauw, 3)
      + lijn('M-47 -42C-20 -30 28 -32 54 -48M-46 -30C-18 -18 28 -20 54 -36', oranje, 2.8) + lijn('M-104 -8C-60 4 60 4 106 -20M-34 -78C-24 -88 -8 -91 8 -90', nacht, 2)
      + op(-34, -38, leef('z 3 9 .3', (() => {
        const p = u => [-6 - 62 * u + 22 * u * u, -96 * u + 14 * u * u * u];
        let v = 'M0 0', d = '', e = '';
        for (let i = 1; i <= 26; i++) { const u = i / 26, q = p(u), w = 22 * Math.sin(Math.PI * Math.min(1, u * .86 + .1)) + 5; v += `L${r1(q[0])} ${r1(q[1])}`; d += `M${r1(q[0])} ${r1(q[1])}q${r1(-w * .7)} ${r1(-2)} ${r1(-w)} ${r1(w * .55)}`; e += `M${r1(q[0])} ${r1(q[1])}q${r1(w * .5)} ${r1(-w * .5)} ${r1(w * .95)} ${r1(-w * .1)}`; }
        return lijn(d + e, oranje, 2.2) + lijn(v, goud, 2.4);
      })()))
      + op(-34, -36, lijn(reeks(6, i => { const a = i * 60, c = Math.cos(a / 57.3), q = Math.sin(a / 57.3); return `M0 0Q${r1(14 * c - 7 * q)} ${r1(14 * q + 7 * c)} ${r1(15 * c)} ${r1(15 * q)}Q${r1(14 * c + 7 * q)} ${r1(14 * q - 7 * c)} 0 0`; }), goud, 2.2) + stip(0, 0, 3.4, goud)));
    return s;
  },
  lucht(x, s) {                                // losse veertjes die wiegend dalen
    const m = Math.min(s.b, s.h) / 800, r = tekst[0] || { left: 0, right: s.b, top: 0 }, e = Math.min(.18 * s.b, .36 * s.h), q0 = e * .0041;
    // 0 waar de tekening staat, zodat er geen veertje door de koets of de zaal loopt
    const los = (px, py) => { const X = Math.abs(px - (r.left + r.right) / 2) / q0, Y = (py - r.top - .195 * e) / q0; const uit = (a, b, c, d) => Math.max(a - X, X - b, c - Y, Y - d, 0) / 30; return Math.min(1, uit(0, 620, -190, -5), uit(350, 620, 175, 500)); };
    for (let i = 0; i < 16; i++) {
      const f = s.t / 1000 / (52 + i % 5 * 9) + i * .618, n = Math.floor(f), u = f - n, w = Math.sin(s.t / 2600 + i * 2);
      const px = (.03 + .94 * toeval(i * 13 + n * 5)) * s.b + w * 26 * m, py = (u * 1.1 - .05) * s.h, L = (8 + i % 4 * 2.5) * m;
      x.globalAlpha = .6 * los(px, py) * vrij(px, py, L + 4);
      if (x.globalAlpha < .02) continue;
      x.save(); x.translate(px, py); x.rotate(.5 * w + i); x.strokeStyle = [ORANJE, '#8f8874', GOUD][i % 3]; x.lineWidth = 1.3 * m; x.lineCap = 'round';
      x.beginPath(); x.moveTo(-L, 0); x.quadraticCurveTo(0, -L * .5, L, 0);
      for (let k = 0; k < 6; k++) { const q = -L + (k + 1.4) * L * .27, y = -L * .25 * (1 - q * q / L / L); x.moveTo(q, y); x.lineTo(q + L * .24, y - L * .34); x.moveTo(q, y); x.lineTo(q + L * .3, y + L * .28); }
      x.stroke(); x.restore();
    }
    sterren(x, s, 9, [GOUD, '#a9a596']);
  }
});
