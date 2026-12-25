/* --- Thema vader: gereedschap aan een houten rek, emaillen koffiemok, boord met stropdas --- */
Object.assign(THEMA.vader, {
  decor() {
    const ST = '#8799ad', STD = '#4a5a6e', BLW = '#5b7ba8', MES = '#b8934f', MESD = '#6e5a34', HOUT = '#8a6b4a', HOUTD = '#54422f';
    const ring = (x, y, r, k, w, v) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${v || '#000'}" stroke="${k}" stroke-width="${w}"/>`;
    const steel = (y0, y1, a, b) => vlak(`M${-a} ${y0}C${-a - 2} ${y0 + (y1 - y0) * .4} ${-b - 2} ${y0 + (y1 - y0) * .6} ${-b} ${y1 - 6}Q0 ${y1 + 5} ${b} ${y1 - 6}C${b + 2} ${y0 + (y1 - y0) * .6} ${a + 2} ${y0 + (y1 - y0) * .4} ${a} ${y0}Z`, '#0d0906', HOUT, 3) + lijn(`M-2 ${y0 + 12}Q-4 ${(y0 + y1) / 2} -2 ${y1 - 14}M3 ${y0 + 22}V${y1 - 26}`, HOUTD, 1.6);
    const hamer = steel(40, 150, 6, 9) + vlak('M-10 14H14L20 10H36V44H20L14 40H-10C-26 38 -38 44 -46 56C-48 32 -32 14 -10 14Z', '#080b0f', ST, 3) + lijn('M14 14V40M-34 34Q-24 25 -10 24', STD, 2) + vlak('M-7 7H7V14H-7Z', '#0d0906', HOUT, 2.4);
    const draaier = vlak('M-8 8Q-10 0 0 0T8 8L13 20V52Q10 62 5 66H-5Q-10 62 -13 52V20Z', '#070b12', BLW, 3) + lijn('M-5 14V56M0 12V60M5 14V56', BLW, 1.7) + vlak('M-7 66H7V74H-7Z', '#120e06', MES, 2.4) + vlak('M-3.5 74H3.5V130L6 140L4 150H-4L-6 140L-3.5 130Z', '#080b0f', ST, 2.4);
    const sleutel = ring(0, 16, 16, ST, 3, '#080b0f') + vlak('M-7 31H7L9 112H-9Z', '#080b0f', ST, 3) + vlak(punten(6, 9, 8), '#000', ST, 2.2).replace('<path', '<path transform="translate(0 16)"') + vlak('M-9 110C-26 116 -28 138 -17 150L-9 143V130L0 125L9 130V143L17 150C28 138 26 116 9 110Z', '#080b0f', ST, 3) + lijn('M0 44V98', STD, 2.4);
    const tang = [-1, 1].map(z => lijn(`M${z * 5} 50C${z * 28} 72 ${z * 26} 118 ${z * 17} 146`, BLW, 13) + lijn(`M${z * 5} 50C${z * 28} 72 ${z * 26} 118 ${z * 17} 146`, '#070b12', 7.5)).join('') + vlak('M-3 2C-17 8 -22 28 -15 44L-9 56H9L15 44C22 28 17 8 3 2V26H-3Z', '#080b0f', ST, 3) + lijn('M-3 9H3M-3 15H3M-3 21H3', STD, 1.8) + ring(0, 45, 6, MES, 2.6);
    const kwast = vlak('M-5 6Q0 -2 5 6C6 26 9 40 20 56H-20C-9 40 -6 26 -5 6Z', '#0d0906', HOUT, 3) + ring(0, 12, 2.6, HOUT, 1.8) + vlak('M-23 56H23V78H-23Z', '#120e06', MES, 3) + lijn('M-23 63H23M-23 71H23', MESD, 1.8) + vlak('M-22 78H22L25 122Q14 140 -2 134Q-18 132 -25 120Z', '#0b0906', '#8d8371', 2.6) + lijn(reeks(9, i => `M${-18 + i * 4.5} 82L${r1(-20 + i * 5)} ${118 + 10 * toeval(i)}`), '#5d5547', 1.8) + lijn('M-24 116Q-10 124 2 119T24 118', BLW, 3);
    const haak = vlak('M-8 0H86V17H-8Z', '#080b0f', ST, 2.8) + lijn(reeks(15, i => `M${20 + i * 4.4} 17V${i % 5 ? 12 : 8}`), STD, 1.6) + vlak('M-13 -4H13V122Q0 130 -13 122Z', '#0d0906', HOUT, 3) + [12, 60, 108].map(y => ring(0, y, 3, MES, 2)).join('') + lijn('M-7 26V50M6 72V98', HOUTD, 1.6);
    const beitel = vlak('M-7 6Q0 -2 7 6L12 24L9 56H-9L-12 24Z', '#0d0906', HOUT, 3) + lijn('M-4 14V50M4 16V46', HOUTD, 1.7) + vlak('M-9 56H9V66H-9Z', '#120e06', MES, 2.6) + vlak('M-5 66H5L10 82V146H-10V82Z', '#080b0f', ST, 2.6) + lijn('M-10 132H10', STD, 2);
    let tand = 'M226 46'; for (let x = 226; x > 52; x -= 8) tand += `L${x - 3} ${r1(46 + (226 - x) * .185 + 7)}L${x - 8} ${r1(46 + (226 - x + 8) * .185)}`;
    const zaag = vlak(`M44 6L222 20Q228 21 226 46${tand.slice(7)}L46 82Z`, '#080b0f', ST, 2.8) + lijn('M70 22L200 31', STD, 1.8) + vlak('M50 4C36 -6 14 -8 0 -4C-14 0 -8 12 -12 28C-16 46 -30 62 -20 76C-10 86 10 78 22 84C36 90 48 88 56 80L62 40Z', '#0d0906', HOUT, 3) + vlak('M34 18C22 10 10 12 8 22C6 38 -2 48 2 58C8 66 26 62 36 60Q42 40 34 18Z', '#000', HOUT, 2.6) + ring(50, 24, 3, MES, 2) + ring(50, 64, 3, MES, 2);
    const mok = () => {
      let s = lijn('M52 -88C98 -96 100 -26 50 -30', BLW, 13) + lijn('M52 -88C98 -96 100 -26 50 -30', '#05080d', 7.5);
      s += vlak('M-56 -108V-12Q-56 0 -40 2Q0 8 40 2Q56 0 56 -12V-108Z', '#05080d', BLW, 3.4) + `<ellipse cy="-108" rx="56" ry="13" fill="#120b06" stroke="${ST}" stroke-width="4"/>` + lijn('M-42 -104Q0 -93 42 -104', '#7a5638', 2.6) + lijn('M-56 -8Q0 6 56 -8', ST, 2.6) + lijn('M-46 -92V-24', '#34465f', 2.6);
      s += vlak('M0 -58C-6 -70 -22 -70 -28 -58C-32 -50 -40 -50 -43 -56C-44 -40 -24 -34 -10 -42Q-4 -46 0 -50Q4 -46 10 -42C24 -34 44 -40 43 -56C40 -50 32 -50 28 -58C22 -70 6 -70 0 -58Z', '#1a1408', MES, 2.8) + lijn('M-8 -56Q-18 -60 -26 -48M8 -56Q18 -60 26 -48', MESD, 1.7);
      s += [[-24, .1, -70], [2, .45, -100], [26, .8, -64]].map((q, i) => op(q[0], -126, leef(`g .12 ${7 + i} ${q[1]}`, lijn(`M0 0C-15 -18 15 -34 0 ${q[2] * .55}S12 ${q[2] * .85} 2 ${q[2]}`, '#69737f', 2.8)))).join('');
      return s;
    };
    const das = () => {                       // boord met geknoopte das, strepen op maat van de breedte
      const L = y => y < 270 ? -15 - (y - 46) * .108 : -39 + (y - 270) * .98, H = 270;
      let s = vlak('M-18 44L-15 60L-38 270L0 306L38 270L15 60L18 44Z', '#070b12', BLW, 3.2);
      for (let y = 82; y < 300; y += 25) { const w = y2 => y2 < H ? 15 + (y2 - 60) * .11 : Math.max(0, 38 - (y2 - H) * 1.05); s += lijn(`M${r1(-w(y + 13) + 2)} ${y + 13}L${r1(w(y - 13) - 2)} ${y - 13}`, MES, 2.8) + (y < 278 ? lijn(`M${r1(-w(y + 20) + 2)} ${y + 20}L${r1(w(y - 6) - 2)} ${y - 6}`, '#34507a', 2.2) : ''); }
      s += vlak('M-21 12Q0 4 21 12L15 46Q0 54 -15 46Z', '#0a111c', BLW, 3.2) + lijn('M-17 34L16 14M-11 44L17 26', MES, 2.4);
      s = vlak('M-80 -10Q0 -34 80 -10L30 14H-30Z', '#050607', '#5c646e', 2.4) + lijn('M-72 -4Q0 -22 72 -4', '#3e4a59', 1.6) + s;
      s += [-1, 1].map(z => vlak(`M${z * 13} 10C${z * 30} -2 ${z * 56} -12 ${z * 80} -10Q${z * 94} 10 ${z * 100} 34L${z * 62} 88Z`, '#0b0c0e', '#a4aab0', 3) + lijn(`M${z * 26} 14C${z * 40} 4 ${z * 58} -3 ${z * 75} -2Q${z * 86} 14 ${z * 91} 32L${z * 63} 72Z`, '#565c64', 1.5).replace('/>', ' stroke-dasharray="5 5"/>')).join('');
      return s + vlak('M-27 176H29V185H-27Z', '#1d160a', MES, 2.4);
    };
    let s = '';
    s += vlak('M-600 -190H600V-172H-600Z', '#0b0805', HOUT, 2.8) + lijn('M-588 -184Q-420 -178 -260 -183T60 -180T330 -184T588 -179M-500 -177Q-430 -180 -380 -176M120 -176Q200 -179 260 -176', HOUTD, 1.6) + [-576, 576].map(x => ring(x, -181, 4, MES, 2.2)).join('');
    [[-540, sleutel, .1, 3], [-424, hamer, .6, 2], [-318, draaier, .3, 3], [120, tang, .8, 2.4], [262, haak, .2, 1.6], [446, kwast, .5, 2.6], [550, beitel, .9, 3]].forEach((q, i) => { s += lijn(`M${q[0]} -172v5q0 8 8 7`, MES, 3) + op(q[0], q[1] === haak ? -160 : -166, leef(`z ${q[3]} ${8 + i % 4} ${q[2]}`, op(0, 0, q[1], 0, .84))); });
    s += lijn('M-193 -172V-152M-33 -172V-137', MES, 3) + op(-200, -148, leef('z .7 11 .3', op(0, 0, zaag, 0, .92)));
    s += op(-484, 484, mok(), 0, 1.12) + lijn('M-606 494Q-540 490 -470 493T-352 492', HOUTD, 3);
    s += op(484, 206, leef('z .5 12 .2', das()), 0, .95);
    return s;
  },
  lucht(x, s) {                               // messingkleurig stof dat in strijklicht door de werkplaats zweeft
    for (let i = 0; i < 36; i++) {
      const f = s.t / 1000 / (60 + 40 * toeval(i)) + toeval(i + 20), n = Math.floor(f), q = f - n;
      const px = (q * 1.06 - .03) * s.b, py = (toeval(i * 7 + n) + Math.sin(s.t / 6000 + i) * .03 - q * .08) * s.h, R = (.9 + 1.6 * toeval(i + 5)) * s.h / 800;
      x.globalAlpha = (.3 + .4 * Math.sin(s.t / 1800 + i * 1.7)) * vrij(px, py, 6);
      if (x.globalAlpha < .02) continue;
      x.fillStyle = i % 3 ? '#b8934f' : '#8799ad'; x.beginPath(); x.arc(px, py, R, 0, 7); x.fill();
    }
  }
});
