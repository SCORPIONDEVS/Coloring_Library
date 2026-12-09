/* Lumi Livros — geradores de desenhos para colorir (SVG line-art) */

const COLORING = (() => {

  function svgWrap(inner, vb) {
    return `<svg viewBox="${vb || '0 0 400 400'}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">` + inner + `</svg>`;
  }

  function starPoints(cx, cy, rO, rI, n, startDeg) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 === 0 ? rO : rI;
      const a = ((startDeg || -90) + (i * 180) / n) * Math.PI / 180;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ');
  }

  /* ---------- Mandala ---------- */
  function mandala(complexity, rand) {
    const c = complexity || 2;
    const rings = Math.min(2 + c, 5);
    let s = `<circle cx="200" cy="200" r="196" stroke-width="3.5"/>`;
    const petalCfg = [8, 10, 12, 16, 20];
    for (let r = 0; r < rings; r++) {
      const n = petalCfg[Math.min(r + (c > 2 ? 1 : 0), petalCfg.length - 1)];
      const rIn = 30 + r * 24, rOut = rIn + 30 + (rand ? rand() * 8 : 0);
      const mid = (rIn + rOut) / 2, len = (rOut - rIn) / 2;
      for (let i = 0; i < n; i++) {
        const a = (360 / n) * i + (r % 2 ? 180 / n : 0);
        s += `<ellipse cx="200" cy="${(200 - mid).toFixed(1)}" rx="${(len * 0.62).toFixed(1)}" ry="${(len + 6).toFixed(1)}" transform="rotate(${a.toFixed(1)} 200 200)"/>`;
      }
      s += `<circle cx="200" cy="200" r="${rOut + 10}"/>`;
    }
    if (c >= 2) {
      s += `<polygon points="${starPoints(200, 200, 26, 12, 8, -90)}"/>`;
    }
    if (c >= 3) {
      s += `<polygon points="${starPoints(200, 200, 180, 150, 12, -90)}" stroke-width="2.5"/>`;
      for (let i = 0; i < 24; i++) {
        const a = i * 15 * Math.PI / 180;
        s += `<circle cx="${(200 + 188 * Math.cos(a)).toFixed(1)}" cy="${(200 + 188 * Math.sin(a)).toFixed(1)}" r="4" stroke-width="2"/>`;
      }
    }
    s += `<circle cx="200" cy="200" r="10"/>`;
    return svgWrap(s);
  }

  /* ---------- Animais ---------- */
  function cat() {
    return svgWrap(`
      <path d="M138 100 L118 34 L178 66 Z"/><path d="M262 100 L282 34 L222 66 Z"/>
      <circle cx="200" cy="150" r="86"/>
      <circle cx="168" cy="135" r="9"/><circle cx="232" cy="135" r="9"/>
      <path d="M192 172 L200 182 L208 172 Z"/>
      <path d="M200 182 Q200 198 186 200"/><path d="M200 182 Q200 198 214 200"/>
      <path d="M120 150 L60 140"/><path d="M120 165 L58 168"/>
      <path d="M280 150 L340 140"/><path d="M280 165 L342 168"/>
      <ellipse cx="200" cy="280" rx="88" ry="70"/>
      <path d="M288 290 Q360 300 350 230 Q344 196 320 210"/>
      <path d="M140 340 Q160 318 180 340"/><path d="M220 340 Q240 318 260 340"/>
      <path d="M112 300 Q136 280 156 302"/>`);
  }

  function butterfly() {
    return svgWrap(`
      <ellipse cx="200" cy="210" rx="13" ry="66"/>
      <circle cx="200" cy="130" r="16"/>
      <path d="M193 118 Q168 78 148 70"/><path d="M207 118 Q232 78 252 70"/>
      <circle cx="148" cy="70" r="4"/><circle cx="252" cy="70" r="4"/>
      <ellipse cx="130" cy="180" rx="72" ry="55" transform="rotate(-20 130 180)"/>
      <ellipse cx="270" cy="180" rx="72" ry="55" transform="rotate(20 270 180)"/>
      <ellipse cx="145" cy="285" rx="52" ry="42" transform="rotate(-14 145 285)"/>
      <ellipse cx="255" cy="285" rx="52" ry="42" transform="rotate(14 255 285)"/>
      <circle cx="120" cy="170" r="16"/><circle cx="280" cy="170" r="16"/>
      <circle cx="145" cy="290" r="11"/><circle cx="255" cy="290" r="11"/>`);
  }

  function fish() {
    return svgWrap(`
      <path d="M60 200 Q140 110 260 140 Q320 155 330 200 Q320 245 260 260 Q140 290 60 200 Z"/>
      <path d="M60 200 L10 150 L28 200 L10 250 Z"/>
      <path d="M200 128 Q220 90 250 100 Q240 128 226 138"/>
      <path d="M190 272 Q205 300 235 296 Q230 268 214 258"/>
      <circle cx="286" cy="186" r="10"/><circle cx="286" cy="186" r="3"/>
      <path d="M120 178 Q150 200 122 224"/><path d="M160 168 Q195 200 162 234"/>
      <circle cx="80" cy="120" r="10"/><circle cx="55" cy="90" r="7"/><circle cx="72" cy="60" r="5"/>`);
  }

  function turtle() {
    return svgWrap(`
      <path d="M80 240 A120 120 0 1 1 320 240 Z"/>
      <path d="M80 240 L320 240"/>
      <polygon points="200,120 260,150 260,210 200,240 140,210 140,150"/>
      <path d="M200 120 L200 240"/><path d="M140 150 L260 210"/><path d="M260 150 L140 210"/>
      <circle cx="330" cy="200" r="30"/>
      <circle cx="340" cy="192" r="5"/>
      <path d="M344 212 Q352 218 348 224"/>
      <ellipse cx="110" cy="262" rx="22" ry="14" transform="rotate(24 110 262)"/>
      <ellipse cx="290" cy="262" rx="22" ry="14" transform="rotate(-24 290 262)"/>
      <ellipse cx="150" cy="272" rx="22" ry="13" transform="rotate(12 150 272)"/>
      <ellipse cx="250" cy="272" rx="22" ry="13" transform="rotate(-12 250 272)"/>
      <path d="M78 238 Q60 252 70 264"/>`);
  }

  function owl() {
    return svgWrap(`
      <ellipse cx="200" cy="200" rx="105" ry="130"/>
      <path d="M108 170 Q140 90 200 84 Q260 90 292 170"/>
      <circle cx="160" cy="160" r="34"/><circle cx="240" cy="160" r="34"/>
      <circle cx="160" cy="160" r="14"/><circle cx="240" cy="160" r="14"/>
      <path d="M186 186 L200 208 L214 186 Z"/>
      <path d="M118 220 Q160 250 130 300"/><path d="M282 220 Q240 250 270 300"/>
      <path d="M150 262 Q200 282 250 262"/><path d="M160 292 Q200 308 240 292"/>
      <path d="M60 336 Q200 306 340 336"/>
      <path d="M172 328 L166 344"/><path d="M188 326 L184 342"/>
      <path d="M212 326 L216 342"/><path d="M228 328 L234 344"/>`);
  }

  function bee() {
    return svgWrap(`
      <ellipse cx="200" cy="220" rx="70" ry="92"/>
      <path d="M132 190 Q268 190 268 220 Q268 250 132 220"/>
      <path d="M140 250 Q264 250 262 278"/>
      <circle cx="200" cy="110" r="46"/>
      <circle cx="184" cy="102" r="7"/><circle cx="216" cy="102" r="7"/>
      <path d="M186 132 L200 144 L214 132 Z"/>
      <path d="M176 66 Q150 20 120 34"/><path d="M224 66 Q250 20 280 34"/>
      <ellipse cx="112" cy="150" rx="42" ry="26" transform="rotate(-30 112 150)"/>
      <ellipse cx="288" cy="150" rx="42" ry="26" transform="rotate(30 288 150)"/>
      <path d="M148 306 Q136 330 116 336"/><path d="M252 306 Q264 330 284 336"/>`);
  }

  /* ---------- Objetos / natureza ---------- */
  function house() {
    return svgWrap(`
      <rect x="100" y="190" width="200" height="150"/>
      <polygon points="80,190 200,90 320,190"/>
      <rect x="170" y="260" width="60" height="80"/>
      <circle cx="218" cy="302" r="4"/>
      <rect x="120" y="215" width="52" height="46"/><path d="M146 215 L146 261"/><path d="M120 238 L172 238"/>
      <rect x="230" y="215" width="52" height="46"/><path d="M256 215 L256 261"/><path d="M230 238 L282 238"/>
      <circle cx="330" cy="70" r="30"/>
      <path d="M330 22 L330 8"/><path d="M330 138 L330 124"/><path d="M282 70 L268 70"/><path d="M392 70 L378 70"/>
      <path d="M296 36 L286 26"/><path d="M374 114 L364 104"/><path d="M364 36 L374 26"/><path d="M286 114 L296 104"/>
      <path d="M20 340 L380 340"/>
      <path d="M60 300 Q80 270 100 300 Q120 270 140 300"/>`);
  }

  function tree() {
    return svgWrap(`
      <path d="M175 350 L180 220 L220 220 L225 350"/>
      <path d="M180 260 L150 230"/><path d="M220 250 L252 224"/>
      <circle cx="140" cy="190" r="62"/><circle cx="260" cy="190" r="62"/>
      <circle cx="200" cy="120" r="70"/>
      <circle cx="170" cy="160" r="10"/><circle cx="240" cy="150" r="10"/><circle cx="205" cy="195" r="10"/>
      <path d="M40 350 L360 350"/>
      <path d="M300 340 Q330 310 356 336"/>`);
  }

  function flower() {
    return svgWrap(`
      <circle cx="200" cy="140" r="26"/>
      <ellipse cx="200" cy="82" rx="24" ry="36"/><ellipse cx="200" cy="198" rx="24" ry="36"/>
      <ellipse cx="142" cy="140" rx="36" ry="24"/><ellipse cx="258" cy="140" rx="36" ry="24"/>
      <ellipse cx="159" cy="99" rx="26" ry="26" transform="rotate(45 159 99)"/>
      <ellipse cx="241" cy="99" rx="26" ry="26" transform="rotate(-45 241 99)"/>
      <ellipse cx="159" cy="181" rx="26" ry="26" transform="rotate(135 159 181)"/>
      <ellipse cx="241" cy="181" rx="26" ry="26" transform="rotate(-135 241 181)"/>
      <path d="M200 224 Q190 300 200 360"/>
      <path d="M198 300 Q150 280 140 320 Q180 330 198 306"/>
      <path d="M202 330 Q250 312 262 350 Q220 358 202 336"/>
      <path d="M30 360 L370 360"/>`);
  }

  function rocket() {
    return svgWrap(`
      <path d="M200 30 Q250 90 250 200 L150 200 Q150 90 200 30 Z"/>
      <path d="M150 200 L110 260 L150 250"/><path d="M250 200 L290 260 L250 250"/>
      <circle cx="200" cy="130" r="24"/><circle cx="200" cy="130" r="14"/>
      <path d="M160 200 L160 240 L200 226 L240 240 L240 200"/>
      <polygon points="182,238 200,306 218,238"/>
      <path d="M60 110 L52 124"/><path d="M84 60 L78 72"/>
      <path d="M330 90 L338 102"/><path d="M320 250 L328 262"/>
      <polygon points="70,190 82,210 58,210"/><polygon points="320,320 330,336 310,336"/>`);
  }

  function car() {
    return svgWrap(`
      <path d="M50 250 L50 210 Q110 200 140 160 L260 160 Q310 200 350 210 L350 250 Z"/>
      <path d="M150 162 L150 205 L245 205 L245 162"/>
      <path d="M160 162 L160 200"/><path d="M235 162 L235 200"/>
      <circle cx="130" cy="262" r="34"/><circle cx="130" cy="262" r="14"/>
      <circle cx="290" cy="262" r="34"/><circle cx="290" cy="262" r="14"/>
      <path d="M30 226 L50 226"/><path d="M350 226 L372 226"/>
      <path d="M20 296 L380 296"/>`);
  }

  function star() {
    return svgWrap(`
      <polygon points="${starPoints(200, 190, 160, 68, 5, -90)}" stroke-width="4"/>
      <circle cx="168" cy="196" r="8"/><circle cx="232" cy="196" r="8"/>
      <path d="M182 224 Q200 238 218 224"/>
      <circle cx="60" cy="60" r="14"/><circle cx="340" cy="60" r="14"/>
      <circle cx="60" cy="330" r="14"/><circle cx="340" cy="330" r="14"/>`);
  }

  /* ---------- Cenário ---------- */
  function scenery(complexity) {
    const c = complexity || 1;
    let s = `<circle cx="310" cy="90" r="44"/>`;
    for (let i = 0; i < 12; i++) {
      const a = i * 30 * Math.PI / 180;
      s += `<path d="M${(310 + 52 * Math.cos(a)).toFixed(0)} ${(90 + 52 * Math.sin(a)).toFixed(0)} L${(310 + 70 * Math.cos(a)).toFixed(0)} ${(90 + 70 * Math.sin(a)).toFixed(0)}"/>`;
    }
    s += `<ellipse cx="110" cy="90" rx="52" ry="24"/><ellipse cx="150" cy="74" rx="40" ry="22"/><ellipse cx="70" cy="76" rx="36" ry="20"/>`;
    s += `<path d="M20 270 Q110 210 200 262 Q290 214 390 268"/>`;
    s += `<path d="M160 268 L160 200"/><path d="M160 200 Q200 216 222 246 L160 246 Z"/>`;
    s += `<path d="M120 268 L200 268 L186 306 L134 306 Z"/><path d="M20 320 Q80 306 140 320 Q200 334 260 320 Q320 306 380 320"/>`;
    s += `<path d="M60 220 Q70 210 80 220"/><path d="M100 190 Q110 180 120 190"/>`;
    if (c >= 2) {
      s += `<path d="M40 200 Q200 40 360 200" /><path d="M70 200 Q200 80 330 200"/>`;
      s += `<path d="M280 280 L280 250 M280 250 L268 262 M280 250 L292 262"/><path d="M258 306 L302 306"/>`;
    }
    if (c >= 3) {
      s += `<circle cx="90" cy="300" r="18"/><path d="M76 312 Q90 326 104 312"/><circle cx="84" cy="298" r="2.5"/><circle cx="96" cy="298" r="2.5"/>`;
      s += `<polygon points="${starPoints(60, 60, 22, 9, 5, -90)}"/><polygon points="${starPoints(352, 160, 18, 7, 5, -90)}"/>`;
    }
    return svgWrap(s, '0 0 400 360');
  }

  /* ---------- Letra / Número ---------- */
  function letterArt(ch) {
    let deco = '';
    for (let i = 0; i < 4; i++) {
      const pos = [[45, 45], [355, 45], [45, 355], [355, 355]][i];
      deco += `<polygon points="${starPoints(pos[0], pos[1], 26, 11, 5, -90)}" stroke-width="2.5"/>`;
    }
    return svgWrap(deco +
      `<text x="200" y="292" text-anchor="middle" font-family="'Arial Black',Arial,sans-serif" font-weight="900" font-size="290" fill="#fff" stroke="#111" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${ch}</text>`, '0 0 400 400');
  }

  function numberArt(n, emoji) {
    let objs = '';
    const cols = Math.min(n, 5);
    const rows = Math.ceil(n / cols);
    for (let i = 0; i < n; i++) {
      const col = i % cols, row = Math.floor(i / cols);
      const x = 200 + (col - (cols - 1) / 2) * 62;
      const y = 250 + (row - (rows - 1) / 2) * 62;
      objs += `<text x="${x}" y="${y}" text-anchor="middle" font-size="46" stroke="none" fill="#111">${emoji}</text>`;
    }
    return svgWrap(`<circle cx="200" cy="200" r="192" stroke-width="3.5"/>` +
      `<text x="200" y="168" text-anchor="middle" font-family="'Arial Black',Arial,sans-serif" font-weight="900" font-size="150" fill="#fff" stroke="#111" stroke-width="6" paint-order="stroke" stroke-linejoin="round">${n}</text>` +
      objs, '0 0 400 400');
  }

  /* ---------- API ---------- */
  const animals = [cat, butterfly, fish, turtle, owl, bee];
  const nature = [house, tree, flower, rocket, car, star];

  function bySubject(subjectId, bandTier, rand) {
    const c = Math.min(1 + Math.floor(bandTier / 2), 3);
    switch (subjectId) {
      case 'mat':  return rand() < 0.5 ? numberArt(2 + Math.floor(rand() * 9), '⭐') : mandala(c, rand);
      case 'port': return rand() < 0.5 ? letterArt('ABCDEFGH'[Math.floor(rand() * 8)]) : animals[Math.floor(rand() * animals.length)]();
      case 'cie':  return rand() < 0.5 ? animals[Math.floor(rand() * animals.length)]() : scenery(c);
      case 'des':  return mandala(Math.min(c + 1, 3), rand);
      default:     return animals[0]();
    }
  }

  function randomArt(bandTier, rand) {
    const all = [() => mandala(Math.min(1 + bandTier, 3), rand), ...animals, ...nature, () => scenery(Math.min(1 + bandTier, 3))];
    return all[Math.floor(rand() * all.length)]();
  }

  const COVER_SCENES = {
    aventuras() {
      return `
      <path d="M50 260 A150 150 0 0 1 350 260" stroke-width="4"/>
      <path d="M72 260 A128 128 0 0 1 328 260" stroke-width="4"/>
      <path d="M94 260 A106 106 0 0 1 306 260" stroke-width="4"/>
      <path d="M116 260 A84 84 0 0 1 284 260" stroke-width="4"/>
      <ellipse cx="48" cy="262" rx="26" ry="14"/><ellipse cx="30" cy="268" rx="15" ry="9"/><ellipse cx="66" cy="268" rx="15" ry="9"/>
      <ellipse cx="352" cy="262" rx="26" ry="14"/><ellipse cx="334" cy="268" rx="15" ry="9"/><ellipse cx="370" cy="268" rx="15" ry="9"/>
      <ellipse cx="106" cy="296" rx="19" ry="25"/><path d="M106 321 Q100 338 112 344"/><path d="M103 288 Q98 294 104 297"/><path d="M110 288 Q114 294 108 297"/>
      <ellipse cx="296" cy="300" rx="17" ry="22"/><path d="M296 322 Q302 336 292 342"/><path d="M293 293 Q289 298 294 300"/><path d="M299 293 Q303 298 298 300"/>
      <polygon points="${starPoints(200, 316, 34, 15, 5, -90)}" stroke-width="3.5"/>
      <circle cx="192" cy="313" r="2.6" fill="#111" stroke="none"/><circle cx="208" cy="313" r="2.6" fill="#111" stroke="none"/>
      <path d="M191 322 Q200 330 209 322"/>
      <path d="M170 322 Q158 328 162 336"/><path d="M230 322 Q242 328 238 336"/>`;
    },
    espaco() {
      return `
      <path d="M200 66 Q238 122 238 205 L162 205 Q162 122 200 66 Z" stroke-width="3.5"/>
      <circle cx="200" cy="145" r="22"/><circle cx="200" cy="145" r="12"/>
      <path d="M162 205 L126 252 L162 240 Z"/><path d="M238 205 L274 252 L238 240 Z"/>
      <path d="M184 207 Q200 248 216 207"/>
      <circle cx="318" cy="176" r="26"/>
      <ellipse cx="318" cy="176" rx="44" ry="11" transform="rotate(-18 318 176)"/>
      <circle cx="76" cy="214" r="5"/><circle cx="60" cy="184" r="3.5"/>`;
    },
    fazenda() {
      return `
      <path d="M128 260 L128 182 L152 158 L248 158 L272 182 L272 260 Z" stroke-width="3.5"/>
      <path d="M128 182 L272 182"/>
      <circle cx="200" cy="196" r="11"/>
      <path d="M182 260 L182 212 L218 212 L218 260"/><path d="M182 212 L218 260 M218 212 L182 260"/>
      <path d="M56 260 L56 226 M76 260 L76 226 M48 236 L84 236 M48 248 L84 248"/>
      <path d="M318 260 L318 214"/>
      <circle cx="318" cy="186" r="30"/><circle cx="296" cy="196" r="18"/><circle cx="340" cy="196" r="18"/>`;
    },
    oceano() {
      return `
      <ellipse cx="195" cy="195" rx="82" ry="52" stroke-width="3.5"/>
      <path d="M272 178 L322 152 L322 238 L272 212"/>
      <circle cx="158" cy="180" r="6" fill="#111" stroke="none"/>
      <path d="M128 208 Q145 222 162 212"/>
      <path d="M236 168 Q244 195 236 222 M252 172 Q260 195 252 218"/>
      <path d="M40 300 Q90 288 140 298 Q190 308 240 298 Q290 288 340 300"/>
      <path d="M60 316 Q110 306 160 314 Q210 322 260 314 Q300 308 344 316"/>
      <circle cx="120" cy="120" r="7"/><circle cx="102" cy="95" r="5"/><circle cx="88" cy="70" r="3.5"/>
      <path d="M70 262 Q62 244 72 228 Q80 214 70 198 Q66 188 74 178"/>
      <path d="M84 262 Q78 248 86 234 Q92 224 86 212"/>
      <path d="M330 262 Q338 244 328 228 Q320 214 330 198 Q334 188 326 178"/>
      <path d="M316 262 Q322 248 314 234 Q308 224 314 212"/>`;
    },
    dinos() {
      return `
      <ellipse cx="205" cy="235" rx="72" ry="46" stroke-width="3.5"/>
      <path d="M252 205 Q288 175 278 128"/>
      <ellipse cx="270" cy="116" rx="26" ry="19"/>
      <circle cx="280" cy="110" r="4.5" fill="#111" stroke="none"/>
      <path d="M262 122 Q270 128 278 122"/>
      <path d="M165 276 L165 294 M205 280 L205 298 M245 276 L245 294"/>
      <path d="M138 222 Q98 214 82 182"/>
      <path d="M92 260 Q86 214 96 178"/>
      <path d="M96 178 Q76 172 62 180 M96 178 Q86 158 70 154 M96 178 Q106 156 122 154 M96 178 Q116 170 130 178"/>
      <path d="M320 260 L344 208 L368 260 Z"/>
      <circle cx="344" cy="196" r="8"/>`;
    },
    floresta() {
      return `
      <ellipse cx="200" cy="195" rx="54" ry="62" stroke-width="3.5"/>
      <path d="M168 142 L156 112 L188 134"/><path d="M232 142 L244 112 L212 134"/>
      <circle cx="181" cy="172" r="14"/><circle cx="219" cy="172" r="14"/>
      <circle cx="181" cy="172" r="5" fill="#111" stroke="none"/><circle cx="219" cy="172" r="5" fill="#111" stroke="none"/>
      <path d="M200 184 L191 197 L209 197 Z"/>
      <path d="M150 200 Q140 220 152 238"/><path d="M250 200 Q260 220 248 238"/>
      <path d="M172 236 Q200 250 228 236"/>
      <path d="M80 262 Q200 246 320 260"/>
      <path d="M110 252 Q116 240 126 246 M290 250 Q284 238 274 244"/>
      <path d="M60 260 L68 220 L76 260 M68 236 L64 196 M68 236 L72 196"/>
      <path d="M332 260 L340 222 L348 260 M340 238 L336 200 M340 238 L344 200"/>`;
    },
    jardim() {
      return `
      <path d="M200 262 Q194 210 200 158" stroke-width="3.5"/>
      <circle cx="200" cy="128" r="24"/>
      <ellipse cx="200" cy="86" rx="20" ry="26"/><ellipse cx="200" cy="170" rx="20" ry="26"/>
      <ellipse cx="158" cy="128" rx="26" ry="20"/><ellipse cx="242" cy="128" rx="26" ry="20"/>
      <ellipse cx="171" cy="99" rx="22" ry="14" transform="rotate(-45 171 99)"/>
      <ellipse cx="229" cy="99" rx="22" ry="14" transform="rotate(45 229 99)"/>
      <ellipse cx="171" cy="157" rx="22" ry="14" transform="rotate(45 171 157)"/>
      <ellipse cx="229" cy="157" rx="22" ry="14" transform="rotate(-45 229 157)"/>
      <path d="M199 230 Q182 222 170 232 Q184 240 199 230 Z"/>
      <path d="M201 214 Q218 206 230 216 Q216 224 201 214 Z"/>
      <ellipse cx="310" cy="196" rx="4" ry="13"/>
      <ellipse cx="297" cy="185" rx="13" ry="9" transform="rotate(-35 297 185)"/>
      <ellipse cx="323" cy="185" rx="13" ry="9" transform="rotate(35 323 185)"/>
      <ellipse cx="299" cy="208" rx="10" ry="7" transform="rotate(35 299 208)"/>
      <ellipse cx="321" cy="208" rx="10" ry="7" transform="rotate(-35 321 208)"/>
      <path d="M308 184 Q306 174 300 170 M312 184 Q314 174 320 170"/>
      <circle cx="297" cy="185" r="2.2" fill="#111" stroke="none"/><circle cx="323" cy="185" r="2.2" fill="#111" stroke="none"/>
      <ellipse cx="96" cy="150" rx="14" ry="10"/>
      <path d="M90 142 Q87 150 90 158 M100 142 Q97 150 100 158"/>
      <ellipse cx="92" cy="138" rx="6" ry="4"/><ellipse cx="102" cy="138" rx="6" ry="4"/>
      <path d="M86 146 Q78 144 76 138"/>
      <path d="M110 146 Q126 130 142 134"/>`;
    },
    festa() {
      return `
      <rect x="138" y="228" width="124" height="34" rx="6" stroke-width="3.5"/>
      <rect x="158" y="188" width="84" height="40" rx="6" stroke-width="3.5"/>
      <path d="M138 236 Q152 246 166 236 Q180 226 194 236 Q208 246 222 236 Q236 226 250 236 Q256 240 262 238"/>
      <path d="M158 196 Q170 206 182 196 Q194 186 206 196 Q218 206 230 196 Q236 192 242 194"/>
      <path d="M178 188 L178 164 M200 188 L200 160 M222 188 L222 164"/>
      <ellipse cx="178" cy="158" rx="6" ry="9"/><ellipse cx="200" cy="154" rx="6" ry="9"/><ellipse cx="222" cy="158" rx="6" ry="9"/>
      <ellipse cx="86" cy="196" rx="17" ry="22"/><path d="M86 218 Q80 234 92 240"/>
      <ellipse cx="314" cy="192" rx="15" ry="20"/><path d="M314 212 Q320 226 310 232"/>`;
    },
    esportes() {
      return `
      <circle cx="180" cy="200" r="58" stroke-width="3.5"/>
      <polygon points="${starPoints(180, 200, 22, 12, 5, -90)}"/>
      <path d="M180 178 L180 142 M199 192 L234 179 M192 214 L216 244 M168 214 L144 244 M161 192 L126 179"/>
      <path d="M268 160 L328 160 L322 202 Q300 220 274 202 Z"/>
      <path d="M268 168 Q252 172 258 188 Q262 198 276 196 M328 168 Q344 172 338 188 Q334 198 320 196"/>
      <path d="M298 220 L298 236"/>
      <path d="M282 236 L314 236 L318 250 L278 250 Z"/>
      <circle cx="82" cy="220" r="22"/>
      <path d="M74 200 L68 176 L84 190 M90 200 L96 176 L80 190"/>
      <polygon points="${starPoints(82, 220, 12, 5, 5, -90)}" stroke-width="2.5"/>`;
    },
    transporte() {
      return `
      <path d="M118 224 L134 186 Q142 168 168 166 L232 166 Q258 168 268 190 L282 224 Z" stroke-width="3.5"/>
      <path d="M148 190 L160 174 L182 174 L182 190 Z M192 190 L192 174 L228 174 Q244 176 252 190 Z"/>
      <circle cx="156" cy="238" r="18"/><circle cx="156" cy="238" r="7"/>
      <circle cx="246" cy="238" r="18"/><circle cx="246" cy="238" r="7"/>
      <path d="M40 288 L96 288 M136 288 L192 288 M232 288 L288 288 M328 288 L368 288"/>`;
    }
  };

  function coverArt(themeId) {
    const rays = [];
    for (let i = 0; i < 10; i++) {
      const a = (i * 36) * Math.PI / 180;
      rays.push(`<path d="M${(62 + 32 * Math.cos(a)).toFixed(1)} ${(58 + 32 * Math.sin(a)).toFixed(1)} L${(62 + 44 * Math.cos(a)).toFixed(1)} ${(58 + 44 * Math.sin(a)).toFixed(1)}"/>`);
    }
    const confetti = [];
    [[150, 52], [246, 40], [330, 130], [40, 150], [372, 210], [28, 230], [86, 120], [312, 112]].forEach(([x, y], i) => {
      confetti.push(i % 2 === 0 ? `<circle cx="${x}" cy="${y}" r="3.5"/>` : `<path d="M${x - 5} ${y} L${x + 5} ${y} M${x} ${y - 5} L${x} ${y + 5}"/>`);
    });
    const sky = `
      ${rays.join('')}
      <circle cx="62" cy="58" r="26"/>
      <circle cx="54" cy="54" r="2.6" fill="#111" stroke="none"/><circle cx="70" cy="54" r="2.6" fill="#111" stroke="none"/>
      <path d="M52 64 Q62 73 72 64"/>
      <ellipse cx="330" cy="58" rx="30" ry="15"/><ellipse cx="304" cy="64" rx="19" ry="11"/><ellipse cx="356" cy="64" rx="19" ry="11"/>
      <polygon points="${starPoints(104, 122, 13, 6, 5, -90)}" stroke-width="2.5"/>
      <polygon points="${starPoints(298, 122, 10, 5, 5, -90)}" stroke-width="2.5"/>
      ${confetti.join('')}`;
    const ground = `<path d="M20 348 Q110 334 200 346 Q290 358 380 342"/>`;
    const scene = (COVER_SCENES[themeId] || COVER_SCENES.aventuras)();
    return svgWrap(sky + scene + ground, '0 0 400 360');
  }

  function certificateFrame() {
    return svgWrap(`
      <rect x="14" y="14" width="372" height="372" stroke-width="4"/>
      <rect x="30" y="30" width="340" height="340" stroke-width="2"/>
      <polygon points="${starPoints(60, 60, 30, 13, 5, -90)}" stroke-width="2.5"/>
      <polygon points="${starPoints(340, 60, 30, 13, 5, -90)}" stroke-width="2.5"/>
      <polygon points="${starPoints(60, 340, 30, 13, 5, -90)}" stroke-width="2.5"/>
      <polygon points="${starPoints(340, 340, 30, 13, 5, -90)}" stroke-width="2.5"/>`);
  }

  return { mandala, scenery, letterArt, numberArt, animals, nature, bySubject, randomArt, coverArt, certificateFrame, svgWrap };
})();

export { COLORING };
