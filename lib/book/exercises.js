import { DATA } from './data.js';
import { I18N, itemsFor } from './i18n.js';

/* Lumi Livros — geradores de exercícios por matéria, faixa etária, idioma e tema */

let CTX = { L: I18N.pt, lang: 'pt', items: itemsFor('aventuras', 'pt') };

export function setExContext({ lang = 'pt', theme = 'aventuras' } = {}) {
  const L = I18N[lang] || I18N.pt;
  CTX = { L, lang, items: itemsFor(theme, lang) };
}

function makeRng(seed) {
  let s = (seed || Date.now()) >>> 0;
  const next = () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    i: (a, b) => a + Math.floor(next() * (b - a + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    shuffle: (arr) => {
      const c = arr.slice();
      for (let i = c.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [c[i], c[j]] = [c[j], c[i]];
      }
      return c;
    },
  };
}

function exObj(subject, title, instruction, body, answers) {
  return { subject, title, instruction, body, answers };
}

function stripAcc(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function hintTpl(tpl, vars) {
  return Object.keys(vars).reduce((acc, k) => acc.replace(`{${k}}`, vars[k]), tpl);
}

function pickItem(rng) {
  return rng.pick(CTX.items);
}

/* ============================ MATEMÁTICA ============================ */

function exCount(rng) {
  const item = pickItem(rng);
  const n = rng.i(3, 10);
  const body = `<div class="count-emojis"><span class="big-emoji">${('' + item.e).repeat(n)}</span></div><div class="write-line" style="width:60mm;margin:6mm auto 0"></div>`;
  return exObj('mat', T('countT'), T('countI'), body, [String(n)]);
}

function exAddPics(rng) {
  const a = rng.i(1, 3), b = rng.i(1, 3);
  const f1 = pickItem(rng), f2 = pickItem(rng);
  const body = `<div class="big-emoji" style="text-align:center">${(f1.e).repeat(a)} &nbsp;➕&nbsp; ${(f2.e).repeat(b)} &nbsp;🟰&nbsp; <span class="blank"></span></div>`;
  return exObj('mat', T('addPicsT'), T('addPicsI'), body, [String(a + b)]);
}

function exMatchCount(rng, tier) {
  const maxN = tier === 0 ? 6 : 10;
  const ns = rng.shuffle(Array.from({ length: maxN }, (_, i) => i + 1)).slice(0, 4).sort((a, b) => a - b);
  const item = pickItem(rng);
  const left = ns.map((n, i) => `<div class="m-item"><b>${'ABCD'[i]})</b> <span class="m-digit">${n}</span></div>`).join('');
  const groups = rng.shuffle(ns);
  const right = groups.map((n, i) => `<div class="m-item"><b>${i + 1})</b> <span class="m-emoji">${item.e.repeat(n)}</span></div>`).join('');
  const body = `<div class="matching"><div class="m-col">${left}</div><div class="m-col">${right}</div></div><p class="trace-guide" style="margin-top:5mm">${T('matchCountG2')}</p>`;
  const answers = ns.map((n, i) => `${'ABCD'[i]} (${n}) → ${groups.indexOf(n) + 1}`);
  return exObj('mat', T('matchCountT'), T('matchCountI'), body, answers);
}

function exTraceNums(rng) {
  const digits = rng.shuffle(['1', '2', '3', '4', '5', '6', '7', '8', '9']).slice(0, 3);
  const body = `<div class="trace-row">${digits.map(d => `<span class="trace">${d}</span>`).join('')}</div><p class="trace-guide">${T('traceNumsG')}</p>`;
  return exObj('mat', T('traceNumsT'), T('traceNumsI'), body, digits);
}

function exAddSub20(rng) {
  const probs = [];
  for (let i = 0; i < 8; i++) {
    const plus = rng.next() < 0.5;
    let a, b, txt, ans;
    if (plus) { a = rng.i(1, 15); b = rng.i(1, 20 - a); txt = `${a} + ${b}`; ans = a + b; }
    else { a = rng.i(5, 20); b = rng.i(1, a); txt = `${a} − ${b}`; ans = a - b; }
    probs.push({ txt, ans });
  }
  const body = `<div class="problem-grid">${probs.map(p => `<div class="problem">${p.txt} = <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('mat', T('addSubT'), T('addSubI'), body, probs.map(p => `${p.txt} = ${p.ans}`));
}

function exMissing(rng) {
  const probs = [];
  for (let i = 0; i < 6; i++) {
    const x = rng.i(1, 15), y = rng.i(1, 15);
    if (rng.next() < 0.5) probs.push({ txt: `${x + y} = ${x} + ___`, ans: String(y) });
    else probs.push({ txt: `${x + y} − ${y} = ___`, ans: String(x) });
  }
  const body = `<div class="problem-grid">${probs.map(p => `<div class="problem">${p.txt}</div>`).join('')}</div>`;
  return exObj('mat', T('missingT'), T('missingI'), body, probs.map(p => p.ans));
}

function exSeq(rng) {
  const steps = rng.shuffle([2, 3, 5, 10]).slice(0, 2);
  const seqs = steps.map(st => {
    const start = rng.i(1, 12);
    return [start, start + st, start + 2 * st, start + 3 * st, start + 4 * st, st];
  });
  const body = `<div class="problem-grid">${seqs.map(q => `<div class="problem">${q.slice(0, 4).join(', ')}, ___ , ___</div>`).join('')}</div>`;
  const answers = seqs.map(q => T('seqA')(q[4] + q[5], q[5]));
  return exObj('mat', T('seqT'), T('seqI'), body, answers);
}

function exWordSimple(rng) {
  const stories = [];
  for (let i = 0; i < 3; i++) {
    const p = rng.pick(CTX.L.names);
    const item = pickItem(rng);
    const a = rng.i(2, 9), b = rng.i(1, 6);
    const itemWord = (a + b) > 1 ? item.w + 's' : item.w;
    stories.push({ txt: T('wordHad')(p, a, itemWord, b), ans: a + b });
  }
  const body = stories.map(s => `<div class="story">${s.txt}</div>`).join('') + `<div class="problem-grid"><div class="problem">1) <span class="blank"></span></div><div class="problem">2) <span class="blank"></span></div><div class="problem">3) <span class="blank"></span></div></div>`;
  return exObj('mat', T('wordSimpleT'), T('wordSimpleI'), body, stories.map((s, i) => `${i + 1}) ${s.ans}`));
}

function exMultDiv(rng) {
  const probs = [];
  for (let i = 0; i < 10; i++) {
    if (rng.next() < 0.5) {
      const a = rng.i(2, 9), b = rng.i(2, 9);
      probs.push({ txt: `${a} × ${b} =`, ans: a * b });
    } else {
      const b = rng.i(2, 9), q = rng.i(2, 9);
      probs.push({ txt: `${b * q} ÷ ${b} =`, ans: q });
    }
  }
  const body = `<div class="problem-grid">${probs.map(p => `<div class="problem">${p.txt} <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('mat', T('multDivT'), T('multDivI'), body, probs.map(p => `${p.txt} ${p.ans}`));
}

function exFractions(rng) {
  const qs = [];
  const fracs = [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4]];
  for (let i = 0; i < 4; i++) {
    const [num, den] = rng.pick(fracs);
    const base = den * rng.i(2, 6);
    qs.push({ txt: T('fractionOf')(num, den, base), ans: base / den });
  }
  const [a, b] = rng.pick([[1, 2, 1, 3], [2, 3, 1, 2], [1, 4, 1, 2], [3, 4, 2, 3]]);
  const other = a === 1 && b === 2 ? '1/3' : '2/3';
  qs.push({ txt: T('fractionBigger')(`${a}/${b}`, other), ans: `${a}/${b} > ${other}` });
  const body = `<div class="problem-grid">${qs.map((q, i) => `<div class="problem">${i + 1}) ${q.txt} <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('mat', T('fractionsT'), T('fractionsI'), body, qs.map((q, i) => `${i + 1}) ${q.ans}`));
}

function exWordMid(rng) {
  const stories = [];
  for (let i = 0; i < 3; i++) {
    const p = rng.pick(CTX.L.names);
    if (i === 0) {
      const per = rng.i(3, 9), boxes = rng.i(3, 9);
      stories.push({ txt: T('pencilBox')(per, boxes), ans: per * boxes });
    } else if (i === 1) {
      const total = rng.i(12, 48), kids = rng.pick([3, 4, 6]);
      stories.push({ txt: T('stickers')(p, total, kids), ans: total / kids });
    } else {
      const price = rng.i(2, 9), qty = rng.i(4, 12);
      stories.push({ txt: T('notebook')(price, qty), ans: price * qty });
    }
  }
  const body = stories.map((s, i) => `<div class="story"><b>${i + 1}.</b> ${s.txt}</div>`).join('');
  return exObj('mat', T('wordMidT'), T('wordMidI'), body, stories.map((s, i) => `${i + 1}) ${s.ans}`));
}

function exOrderOps(rng) {
  const probs = [];
  for (let i = 0; i < 6; i++) {
    const a = rng.i(2, 9), b = rng.i(2, 9), c = rng.i(2, 9), d = rng.i(2, 6);
    const kind = rng.i(0, 2);
    let txt, ans;
    if (kind === 0) { txt = `${a} + ${b} × ${c}`; ans = a + b * c; }
    else if (kind === 1) { txt = `(${a} + ${b}) × ${c}`; ans = (a + b) * c; }
    else { txt = `${b * c} ÷ ${b} + ${a} × ${d}`; ans = c + a * d; }
    probs.push({ txt, ans });
  }
  const body = `<div class="problem-grid">${probs.map(p => `<div class="problem">${p.txt} = <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('mat', T('orderOpsT'), T('orderOpsI'), body, probs.map(p => `${p.txt} = ${p.ans}`));
}

function exIntegers(rng) {
  const probs = [];
  for (let i = 0; i < 8; i++) {
    const kind = rng.i(0, 3);
    let txt, ans;
    if (kind === 0) { const a = -rng.i(1, 15), b = rng.i(1, 15); txt = `(${a}) + ${b}`; ans = a + b; }
    else if (kind === 1) { const a = rng.i(1, 12), b = -rng.i(1, 12); txt = `${a} − (${b})`; ans = a - b; }
    else if (kind === 2) { const a = -rng.i(1, 9), b = -rng.i(1, 9); txt = `(${a}) × (${b})`; ans = a * b; }
    else { const a = -rng.i(2, 12), b = rng.i(2, 6); txt = `(${a * b}) ÷ ${b}`; ans = a; }
    probs.push({ txt, ans });
  }
  const body = `<div class="problem-grid">${probs.map(p => `<div class="problem">${p.txt} = <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('mat', T('integersT'), T('integersI'), body, probs.map(p => `${p.txt} = ${p.ans}`));
}

function exEquations(rng) {
  const probs = [];
  for (let i = 0; i < 6; i++) {
    const x = rng.i(1, 12), a = rng.i(2, 6), b = rng.i(1, 20);
    if (rng.next() < 0.5) { probs.push({ txt: `${a}x + ${b} = ${a * x + b}`, ans: `x = ${x}` }); }
    else { probs.push({ txt: `${a}x − ${b} = ${a * x - b}`, ans: `x = ${x}` }); }
  }
  const body = `<div class="problem-grid">${probs.map(p => `<div class="problem">${p.txt} &nbsp;→&nbsp; <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('mat', T('equationsT'), T('equationsI'), body, probs.map(p => p.ans));
}

function exPercent(rng) {
  const probs = [];
  const pcts = [10, 20, 25, 50];
  for (let i = 0; i < 3; i++) {
    const p = rng.pick(pcts), v = rng.pick([60, 80, 120, 150, 200, 240, 360]);
    probs.push({ txt: `${p}% × ${v}`, ans: v * p / 100 });
  }
  const kg = rng.i(2, 5), preco = rng.i(6, 20), kg2 = kg + rng.i(1, 4);
  probs.push({ txt: T('kgApples')(kg, kg * preco, kg2), ans: kg2 * preco });
  const body = `<div class="problem-grid">${probs.map((p, i) => `<div class="problem">${i < 3 ? `${p.txt} =` : `<b>${T('problemWord')}</b> ${p.txt}`} <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('mat', T('percentT'), T('percentI'), body, probs.map((p, i) => `${i + 1}) ${p.ans}`));
}

function exFunctions(rng) {
  const a = rng.i(2, 5), b = rng.i(1, 9), x1 = rng.i(1, 8);
  const a2 = rng.i(1, 3), x2 = rng.i(2, 5);
  const y1 = rng.i(1, 9), y2 = rng.i(5, 15);
  const body = `<div class="problem-grid">
    <div class="problem">1) ${T('ifFx')(a, b, x1)} <span class="blank"></span></div>
    <div class="problem">2) ${T('ifGx')(a2, x2)} <span class="blank"></span></div>
    <div class="problem">3) ${T('slopeQ')(y1, y2)} <span class="blank"></span></div>
  </div>`;
  const answers = [
    `1) f(${x1}) = ${a * x1 - b}`,
    `2) g(${x2}) = ${a2 * x2 * x2 + 1}`,
    '3) (y₂ − y₁) / (x₂ − x₁)',
  ];
  return exObj('mat', T('functionsT'), T('functionsI'), body, answers);
}

function exQuadratic(rng) {
  const r1 = rng.i(1, 6), r2 = rng.i(1, 6);
  const B = -(r1 + r2), C = r1 * r2;
  const signB = B >= 0 ? `+ ${B}` : `− ${-B}`;
  const k = rng.i(2, 12);
  const body = `<div class="problem-grid">
    <div class="problem">1) x² ${signB}x + ${C} = 0 &nbsp;→&nbsp; x₁ = <span class="blank"></span>, x₂ = <span class="blank"></span></div>
    <div class="problem">2) x² − ${k * k} = 0 &nbsp;→&nbsp; x = ± <span class="blank"></span></div>
    <div class="problem">3) ${T('quadRootsQ')} <span class="blank"></span></div>
  </div>`;
  const answers = [`1) x₁ = ${r1}, x₂ = ${r2}`, `2) x = ± ${k}`, '3) 1 (x = 2)'];
  return exObj('mat', T('quadT'), T('quadI'), body, answers);
}

function exSystems(rng) {
  const x = rng.i(1, 9), y = rng.i(1, 9);
  const s = rng.i(1, 4);
  const body = `<div class="story" style="font-size:17px">x + y = ${x + y}<br>${s}x − y = ${s * x - y}</div>
  <div class="problem">x = <span class="blank"></span> &nbsp;&nbsp; y = <span class="blank"></span></div>`;
  return exObj('mat', T('sysT'), T('sysI'), body, [`x = ${x}`, `y = ${y}`]);
}

function exExponents(rng) {
  const body = `<div class="problem-grid">
    <div class="problem">1) a³ · a² = <span class="blank"></span></div>
    <div class="problem">2) (a²)³ = <span class="blank"></span></div>
    <div class="problem">3) 2⁵ = <span class="blank"></span></div>
    <div class="problem">4) √144 = <span class="blank"></span></div>
    <div class="problem">5) a⁷ ÷ a⁵ = <span class="blank"></span></div>
    <div class="problem">6) (3²)² = <span class="blank"></span></div>
  </div>`;
  return exObj('mat', T('expT'), T('expI'), body,
    ['1) a⁵', '2) a⁶', '3) 32', '4) 12', '5) a²', '6) 81']);
}

function exCombinatorics(rng) {
  const n = rng.i(5, 8), k = 2;
  const word = rng.pick(CTX.L.caesarWords);
  const body = `<div class="problem-grid">
    <div class="problem">1) ${T('combHand')(n)} <span class="blank"></span></div>
    <div class="problem">2) ${T('combAnagram')(word)} <span class="blank"></span></div>
    <div class="problem">3) ${T('combColors')(k, n)} <span class="blank"></span></div>
  </div>`;
  const letters = word.split('');
  const repeated = new Set(letters.filter((l, i) => letters.indexOf(l) !== i)).size;
  const answers = [`1) n(n−1)/2 = ${n * (n - 1) / 2}`, `2) ${word.length}!${repeated ? ' (!)' : ''}`, `3) C(${n},2) = ${n * (n - 1) / 2}`];
  return exObj('mat', T('combT'), T('combI'), body, answers);
}

function exProbability(rng) {
  const body = `<div class="problem-grid">
    <div class="problem">1) ${T('probDice')} <span class="blank"></span></div>
    <div class="problem">2) ${T('probCoins')} <span class="blank"></span></div>
    <div class="problem">3) ${T('probCard')} <span class="blank"></span></div>
  </div>`;
  return exObj('mat', T('probT'), T('probI'), body,
    ['1) 6/36 = 1/6', '2) (1/2)³ = 1/8', '3) 4/52 = 1/13']);
}

function exFinance(rng) {
  const C = rng.pick([500, 1000, 2000]), i = rng.pick([5, 10, 20]), t = rng.i(2, 3);
  const body = `<div class="problem-grid">
    <div class="problem">1) ${T('finSimple')(C, i, t)} <span class="blank"></span></div>
    <div class="problem">2) ${T('finCompound')(C, i)} <span class="blank"></span></div>
    <div class="problem">3) ${T('finDiscount')} <span class="blank"></span></div>
  </div>`;
  return exObj('mat', T('finT'), T('finI'), body,
    [`1) J = C·i·t = ${C} × ${(i / 100).toFixed(2)} × ${t}`, `2) M = C·(1+i)² = ${C} × ${(1 + i / 100).toFixed(2)}²`, '3) 200 × 0,85 = 170']);
}

function exLogs(rng) {
  const body = `<div class="problem-grid">
    <div class="problem">1) log₂ 8 = <span class="blank"></span></div>
    <div class="problem">2) log₂ 32 = <span class="blank"></span></div>
    <div class="problem">3) 2ˣ = 64 → x = <span class="blank"></span></div>
    <div class="problem">4) log 1000 (base 10) = <span class="blank"></span></div>
  </div>`;
  return exObj('mat', T('logsT'), T('logsI'), body, ['1) 3', '2) 5', '3) 6', '4) 3']);
}

/* ============================ LÍNGUA ============================ */

function exVowels(rng) {
  const picked = rng.shuffle(CTX.L.vowelWords).slice(0, 4);
  const body = picked.map(([w, idx, e]) => {
    const shown = w.slice(0, idx) + '__' + w.slice(idx + 1);
    return `<div class="story"><span style="font-size:26px">${e}</span> &nbsp; ${shown} → <span class="blank" style="min-width:14mm"></span></div>`;
  }).join('');
  return exObj('port', T('vowelsT'), T('vowelsI'), body, picked.map(([w, idx]) => `"${w[idx]}"`));
}

function exFirstLetter(rng) {
  const items = rng.shuffle(CTX.items).slice(0, 5);
  const body = items.map(it => `<div class="story"><span style="font-size:26px">${it.e}</span> &nbsp; ${T('startsWith')(it.w.toUpperCase())} <span class="blank" style="min-width:12mm"></span></div>`).join('');
  return exObj('port', T('firstLetterT'), T('firstLetterI'), body, items.map(it => `"${stripAcc(it.w[0]).toUpperCase()}"`));
}

function exMatchEmoji(rng) {
  const items = rng.shuffle(CTX.items).slice(0, 4);
  const shuffled = rng.shuffle(items);
  const left = items.map((it, i) => `<div class="m-item"><b>${'ABCD'[i]})</b> <span class="m-emoji">${it.e}</span></div>`).join('');
  const right = shuffled.map((it, i) => `<div class="m-item"><b>${i + 1})</b> <span>${it.w}</span></div>`).join('');
  const body = `<div class="matching"><div class="m-col">${left}</div><div class="m-col">${right}</div></div><p class="trace-guide" style="margin-top:5mm">${T('matchEmojiG')}</p>`;
  const answers = items.map((it, i) => `${'ABCD'[i]} → ${shuffled.indexOf(it) + 1}`);
  return exObj('port', T('matchEmojiT'), T('matchEmojiI'), body, answers);
}

function exSyllables(rng) {
  const picked = rng.shuffle(CTX.L.syllableWords).slice(0, 5);
  const body = `<div class="bank"><b>${T('syllablesG')}</b></div>` +
    picked.map(([w]) => `<div class="story">${T('syllLine')(w.toUpperCase())} <span class="blank"></span></div>`).join('');
  return exObj('port', T('syllablesT'), T('syllablesI'), body, picked.map(([w, sep, n]) => `${w} = ${sep} (${n})`));
}

function exRhymes(rng) {
  const picked = rng.shuffle(CTX.L.rhymeBank).slice(0, 4);
  const body = picked.map(([word, opts]) => {
    const shuffled = rng.shuffle(opts);
    return `<div class="q"><div class="q-title">${T('rhymeQ')(word.toUpperCase())}</div><div class="options">${shuffled.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div></div>`;
  }).join('');
  return exObj('port', T('rhymesT'), T('rhymesI'), body,
    picked.map(([word, , correct]) => `${word} → ${correct}`));
}

function exCompleteWord(rng) {
  const picked = rng.shuffle(CTX.L.hiddenLetterWords).slice(0, 5);
  const body = picked.map(([shown, , e]) => `<div class="story"><span style="font-size:26px">${e}</span> &nbsp; ${shown} → <span class="blank" style="min-width:12mm"></span></div>`).join('');
  return exObj('port', T('completeT'), T('completeI'), body, picked.map(([, missing]) => `"${missing}"`));
}

function exWordClasses(rng) {
  const picked = rng.shuffle(CTX.L.wordClassBank).slice(0, 6);
  const body = `<div class="bank"><b>${T('classesBank')}</b> ${CTX.L.classOptions.join(' · ')}</div>` +
    `<div class="problem-grid">${picked.map(([w]) => `<div class="problem">${w} → <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('port', T('wordClassesT'), T('wordClassesI'), body, picked.map(([w, c]) => `${w} = ${c}`));
}

function exPlurals(rng) {
  const picked = rng.shuffle(CTX.L.pluralBank).slice(0, 6);
  const body = `<div class="problem-grid">${picked.map(([s]) => `<div class="problem">${s} → <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('port', T('pluralsT'), T('pluralsI'), body, picked.map(([s, p]) => `${s} → ${p}`));
}

function exSynAnt(rng) {
  const picked = rng.shuffle(CTX.L.synonymBank).slice(0, 4);
  const bank = `<div class="bank"><b>${T('synAntBank')}</b> ${picked.flatMap(p => [p[1], p[2]]).sort().join(' · ')}</div>`;
  const body = bank + picked.map(([w]) => `<div class="problem">${w} → ${T('syn')}: <span class="blank" style="min-width:34mm"></span> ${T('ant')}: <span class="blank" style="min-width:34mm"></span></div>`).join('');
  return exObj('port', T('synAntT'), T('synAntI'), body, picked.map(([w, s, a]) => `${w}: ${T('syn')} ${s} / ${T('ant')} ${a}`));
}

function exPunctuation(rng) {
  const picked = rng.shuffle(CTX.L.punctuationBank).slice(0, 4);
  const body = picked.map(([bad]) => `<div class="story">${bad} <span class="blank" style="min-width:20mm"></span></div>`).join('');
  return exObj('port', T('punctT'), T('punctI'), body, picked.map(([, good]) => `"${good}"`));
}

function exCrase(rng) {
  const picked = rng.shuffle(CTX.L.craseBank).slice(0, 5);
  const body = `<div class="bank"><b>${T('craseBank')}</b> a · à · aos · às</div>` +
    picked.map(([q]) => `<div class="story">${q.replace('___', '______')} <span class="blank" style="min-width:10mm"></span></div>`).join('');
  return exObj('port', T('craseT'), T('craseI'), body, picked.map(([q, a]) => `${q.split(' ')[0]}… → ${a}`));
}

function exFigures(rng) {
  const picked = rng.shuffle(CTX.L.figureBank).slice(0, 5);
  const body = `<div class="bank"><b>${T('figuresBank')}</b> ${CTX.L.figureOptions.join(' · ')}</div>` +
    picked.map(([sent]) => `<div class="q"><div class="q-title">"${sent}"</div><div class="options">${CTX.L.figureOptions.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div></div>`).join('');
  return exObj('port', T('figuresT'), T('figuresI'), body, picked.map(([sent, fig]) => `"${sent}" → ${CTX.L.figureOptions[fig]}`));
}

function exConjunctions(rng) {
  const picked = rng.shuffle(CTX.L.cohesionBank).slice(0, 4);
  const body = picked.map(([sent, opts, correct]) => {
    const shuffled = rng.shuffle(opts);
    return `<div class="q"><div class="q-title">${sent.replace(/____/, '______')}</div><div class="options">${shuffled.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div></div>`;
  }).join('');
  return exObj('port', T('conjT'), T('conjI'), body, picked.map(([sent, , correct]) => `${sent} → ${correct}`));
}

function exConcordancia(rng) {
  const picked = rng.shuffle(CTX.L.concordanciaBank).slice(0, 4);
  const body = picked.map(([bad]) => `<div class="story">❌ ${bad}</div>`).join('');
  return exObj('port', T('concT'), T('concI'), body, picked.map(([, good]) => `"${good}"`));
}

function exRegencia(rng) {
  const picked = rng.shuffle(CTX.L.regenciaBank).slice(0, 5);
  const body = `<div class="bank"><b>${T('craseBank')}</b> a · ao · aos · à · às</div>` +
    picked.map(([q]) => `<div class="story">${q.replace('___', '______')} → <span class="blank" style="min-width:12mm"></span></div>`).join('');
  return exObj('port', T('regT'), T('regI'), body, picked.map(([q, a]) => `${q} → "${a}"`));
}

function exInterpretacao(rng) {
  const t = rng.pick(CTX.L.interpretacaoTexts);
  const body = `<div class="story" style="font-size:14.5px"><b>${t.title}.</b> ${t.text}</div>` +
    t.questions.map(([q, opts], i) => `<div class="q"><div class="q-title">${i + 1}) ${q}</div><div class="options">${opts.map((o, j) => `<div class="opt"><b>${'ABCD'[j]})</b> ${o}</div>`).join('')}</div></div>`).join('');
  return exObj('port', T('interpT')(t.title), T('interpI'), body,
    t.questions.map(([q, opts, c], i) => `${i + 1}) ${'ABCD'[c]}) ${opts[c]}`));
}

function exLiteratura(rng) {
  const picked = rng.shuffle(CTX.L.literaturaBank).slice(0, 5);
  const body = picked.map(([q, opts]) => `<div class="q"><div class="q-title">${q}</div><div class="options">${opts.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div></div>`).join('');
  return exObj('port', T('litT'), T('litI'), body, picked.map(([q, opts, c]) => `${q.split('?')[0]}? → ${opts[c]}`));
}

function exEssay(rng) {
  const theme = rng.pick(CTX.L.essayPrompts);
  const body = `<div class="story"><b>${T('essayTheme')}</b> ${theme}</div>
  <div class="bank"><b>${T('essayGuide')}</b><ul style="margin:4px 0 0 18px">${CTX.L.essayChecklist.map(c => `<li>${c}</li>`).join('')}</ul></div>
  <div class="write-line"></div><div class="write-line"></div><div class="write-line"></div><div class="write-line"></div><div class="write-line"></div>`;
  return exObj('port', T('essayT'), T('essayI'), body, [T('essayA')]);
}

function exSemantics(rng) {
  const picked = rng.shuffle(CTX.L.semanticBank).slice(0, 4);
  const body = picked.map(([q, opts]) => `<div class="q"><div class="q-title">${q}</div><div class="options">${opts.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div></div>`).join('');
  return exObj('port', T('semT'), T('semI'), body, picked.map(([q, opts, c]) => `${q} → ${opts[c]}`));
}

/* ============================ CIÊNCIAS ============================ */

function exSciQuiz(rng, tier) {
  const bank = CTX.L.sciQuiz[String(3 + tier * 3)] || CTX.L.sciQuiz['3-5'];
  const picked = rng.shuffle(bank).slice(0, 5);
  const body = picked.map(([q, opts]) => `<div class="q"><div class="q-title">${q}</div><div class="options">${opts.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div>`).join('');
  return exObj('cie', T('sciQuizT'), T('sciQuizI'), body, picked.map(([q, opts, c]) => `${q} → ${opts[c]}`));
}

function exAnimalHomes(rng) {
  const pairs = rng.shuffle(CTX.L.homesPairs).slice(0, 4);
  const left = pairs.map((p, i) => `<div class="m-item"><b>${'ABCD'[i]})</b> <span class="m-emoji">${p[0]}</span> ${p[1]}</div>`).join('');
  const homes = rng.shuffle(pairs);
  const right = homes.map((p, i) => `<div class="m-item"><b>${i + 1})</b> <span>${p[2]}</span></div>`).join('');
  return exObj('cie', T('homesT'), T('homesI'), `<div class="matching"><div class="m-col">${left}</div><div class="m-col">${right}</div></div>`,
    pairs.map((p, i) => `${p[1]} → ${homes.indexOf(p) + 1} (${p[2]})`));
}

function exBodyParts(rng) {
  const qs = rng.shuffle(CTX.L.bodyPartsQs).slice(0, 5);
  const body = qs.map(([q]) => `<div class="story">${q} → <span class="blank"></span></div>`).join('');
  return exObj('cie', T('bodyT'), T('bodyI'), body, qs.map(([q, a]) => `${q} → ${a}`));
}

function exWaterCycle(rng) {
  const words = rng.shuffle(CTX.L.waterCycleWords);
  const lines = CTX.L.waterCycleLines;
  const body = `<div class="bank"><b>${T('waterBank')}</b> ${words.join(' · ')}</div>` +
    lines.map(l => `<p class="q-title">${l} <span class="blank" style="min-width:26mm"></span>.</p>`).join('');
  return exObj('cie', T('waterT'), T('waterI'), body, words.map(w => w));
}

function exMatter(rng) {
  const items = rng.shuffle(CTX.L.matterItems).slice(0, 6);
  const body = `<div class="bank"><b>${T('matterBank')}</b> ${CTX.L.matterBank.join(' · ')}</div>` +
    `<div class="problem-grid">${items.map(([n]) => `<div class="problem">${n} → <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('cie', T('matterT'), T('matterI'), body, items.map(([n, s]) => `${n} = ${s}`));
}

function exFoodChain(rng) {
  const chain = rng.shuffle(CTX.L.chainItems);
  const shuffled = rng.shuffle(chain);
  const body = `<p class="q-title">1) ${T('chainQ1')}</p>
  <div class="problem-grid">${shuffled.map(([n]) => `<div class="problem">( ) ${n}</div>`).join('')}</div>
  <p class="q-title" style="margin-top:4mm">2) ${T('chainQ2')}</p><div class="write-line"></div>`;
  return exObj('cie', T('chainT'), T('chainI'), body,
    [...shuffled.map(([n]) => `${n} = ${chain.indexOf(shuffled.find(c => c === n)) + 1}`), T('chainA2')]);
}

/* ============================ DESAFIOS ============================ */

function exRiddle(rng, tier) {
  const tiers = tier >= 2 ? [tier - 1, tier] : [tier];
  const picked = [];
  for (const t of tiers) {
    const bank = CTX.L.riddles[t] || CTX.L.riddles[0];
    picked.push(...rng.shuffle(bank).slice(0, t === tier ? 2 : 1));
  }
  const body = picked.map(([q], i) => `<div class="story"><b>${T('riddleN')(i + 1)}</b> ${q}</div>`).join('');
  return exObj('des', T('riddleT'), T('riddleI'), body, picked.map(([, a]) => a));
}

function genSudoku4(rng) {
  const digits = rng.shuffle([1, 2, 3, 4]);
  let rows = [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]].map(r => r.map(v => digits[v - 1]));
  if (rng.next() < 0.5) [rows[0], rows[1]] = [rows[1], rows[0]];
  if (rng.next() < 0.5) [rows[2], rows[3]] = [rows[3], rows[2]];
  if (rng.next() < 0.5) rows = [rows[2], rows[3], rows[0], rows[1]];
  return rows;
}

function exSudoku(rng, tier) {
  const solution = genSudoku4(rng);
  const blanks = tier >= 4 ? 9 : 7;
  const all = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3], [3, 0], [3, 1], [3, 2], [3, 3]];
  const hidden = rng.shuffle(all).slice(0, blanks);
  let t = `<table class="grid-table">`;
  for (let r = 0; r < 4; r++) {
    t += `<tr>`;
    for (let c = 0; c < 4; c++) {
      const isHidden = hidden.some(([hr, hc]) => hr === r && hc === c);
      const cls = (c === 1 ? 'thick-r ' : '') + (r === 1 ? 'thick-b ' : '') + (isHidden ? '' : 'given');
      t += `<td class="${cls}">${isHidden ? '' : solution[r][c]}</td>`;
    }
    t += `</tr>`;
  }
  t += `</table><p class="trace-guide">${T('sudokuG')}</p>`;
  return exObj('des', T('sudokuT'), T('sudokuI'), t,
    solution.map((row, r) => `${r + 1}: ${row.join(' ')}`));
}

function genMagicSquare(rng) {
  const base = [[8, 1, 6], [3, 5, 7], [4, 9, 2]];
  let g = base.map(r => r.slice());
  const k = rng.i(0, 3);
  for (let i = 0; i < k; i++) g = g[0].map((_, c) => g.map(r => r[c]).reverse());
  if (rng.next() < 0.5) g = g.map(r => r.reverse());
  return g;
}

function exMagicSquare(rng, tier) {
  const g = genMagicSquare(rng);
  const cells = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push([r, c]);
  const blanks = rng.shuffle(cells).slice(0, tier >= 4 ? 5 : 4);
  let t = `<table class="grid-table">`;
  for (let r = 0; r < 3; r++) {
    t += `<tr>`;
    for (let c = 0; c < 3; c++) {
      const isBlank = blanks.some(([br, bc]) => br === r && bc === c);
      t += `<td class="${isBlank ? '' : 'given'}">${isBlank ? '' : g[r][c]}</td>`;
    }
    t += `</tr>`;
  }
  t += `</table><p class="trace-guide">${T('magicG')}</p>`;
  return exObj('des', T('magicT'), T('magicI'), t,
    g.map((row, r) => `${r + 1}: ${row.join(' ')}`));
}

function exCaesar(rng, tier) {
  const word = stripAcc(rng.pick(CTX.L.caesarWords)).toUpperCase().replace(/[^A-Z]/g, '');
  const shift = tier >= 4 ? rng.i(3, 7) : rng.i(1, 3);
  const enc = word.split('').map(ch => String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26) + 65)).join('');
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const body = `<div class="bank"><b>${T('caesarRule')(shift)}</b></div>
  <p class="q-title" style="text-align:center;font-size:24px;letter-spacing:6px">${enc}</p>
  <p class="trace-guide" style="font-size:12px">${alphabet}</p>`;
  return exObj('des', T('caesarT'), T('caesarI'), body, [`${enc} → ${word}`]);
}

function exSequencePuzzle(rng, tier) {
  const hints = CTX.L.seqHints;
  let seq, hint;
  const kind = tier <= 1 ? rng.i(0, 1) : tier === 2 ? rng.i(0, 2) : rng.i(0, 4);
  if (kind === 0) { const a = rng.i(1, 6), s = rng.i(2, 6); seq = [a, a + s, a + 2 * s, a + 3 * s, a + 4 * s]; hint = hintTpl(hints[0], { s }); }
  else if (kind === 1) { const a = rng.i(1, 4), q = rng.pick([2, 3]); seq = [a, a * q, a * q * q, a * q ** 3, a * q ** 4]; hint = hintTpl(hints[1], { q }); }
  else if (kind === 2) { seq = [1, 4, 9, 16, 25]; hint = hints[2]; }
  else if (kind === 3) { seq = [1, 1, 2, 3, 5]; hint = hints[3]; }
  else { seq = [2, 3, 5, 7, 11]; hint = hints[4]; }
  const next = kind === 1 ? seq[4] * (seq[1] / seq[0]) : kind === 3 ? seq[4] + seq[3] : kind === 4 ? 13 : seq[4] + (seq[1] - seq[0]);
  const body = `<p class="q-title" style="font-size:26px;text-align:center;letter-spacing:8px">${seq.join(', ')}, <span class="blank" style="min-width:14mm"></span></p>`;
  return exObj('des', T('seqPzT'), T('seqPzI'), body, [T('seqPzA')(next, hint)]);
}

function exLogicCompare(rng) {
  const names = rng.shuffle(CTX.L.names).slice(0, 3);
  const older = rng.next() < 0.5;
  const facts = older
    ? [T('logicOlder')(names[0], names[1]), T('logicOlder')(names[1], names[2])]
    : [T('logicYounger')(names[0], names[1]), T('logicYounger')(names[1], names[2])];
  const body = `<div class="story">${facts[0]}.<br>${facts[1]}.</div>
  <p class="q-title">1) ${older ? T('logicQYoungest') : T('logicQOldest')} <span class="blank"></span></p>
  <p class="q-title">2) ${T('logicQMiddle')} <span class="blank"></span></p>`;
  return exObj('des', T('logicT'), T('logicI'), body,
    [`1) ${names[older ? 2 : 0]}`, `2) ${names[1]}`]);
}

function exMasterChallenge(rng, tier) {
  const bank = tier >= 5 ? CTX.L.riddles[5] : CTX.L.riddles[4];
  const picked = rng.shuffle(bank).slice(0, 2);
  const body = picked.map(([q], i) => `<div class="story"><b>${T('masterN')(i + 1)}</b> ${q}</div>`).join('');
  return exObj('des', T('masterT'), T('masterI'), body, picked.map(([, a]) => a));
}

/* ============================ ÍNDICE POR NÍVEL ============================ */

const MAT_GENS = {
  '3-5': [exCount, exAddPics, exTraceNums, exMatchCount],
  '6-8': [exAddSub20, exMissing, exSeq, exWordSimple, exMatchCount],
  '9-10': [exMultDiv, exFractions, exWordMid, exSeq],
  '12-14': [exOrderOps, exIntegers, exEquations, exPercent],
  '15-17': [exFunctions, exQuadratic, exSystems, exExponents],
  '18-24': [exCombinatorics, exProbability, exFinance, exLogs],
};

function buildPortGens(lang) {
  if (lang === 'pt') {
    return {
      '3-5': [exVowels, exFirstLetter, exMatchEmoji],
      '6-8': [exSyllables, exRhymes, exCompleteWord],
      '9-10': [exWordClasses, exPlurals, exSynAnt, exPunctuation],
      '12-14': [exCrase, exFigures, exConjunctions, exConcordancia],
      '15-17': [exRegencia, exInterpretacao, exLiteratura],
      '18-24': [exEssay, exSemantics, exConjunctions, exInterpretacao],
    };
  }
  return {
    '3-5': [exVowels, exFirstLetter, exMatchEmoji],
    '6-8': [exSyllables, exRhymes, exCompleteWord],
    '9-10': [exWordClasses, exPlurals, exSynAnt, exPunctuation],
    '12-14': [exFigures, exConjunctions, exPlurals, exSynAnt],
    '15-17': [exFigures, exConjunctions, exSemantics, exEssay],
    '18-24': [exEssay, exSemantics, exConjunctions, exFigures],
  };
}

const CIE_GENS = {
  '3-5': [(r) => exSciQuiz(r, 0), exAnimalHomes, exBodyParts],
  '6-8': [(r) => exSciQuiz(r, 1), exWaterCycle, (r) => exSciQuiz(r, 1)],
  '9-10': [exMatter, exFoodChain, (r) => exSciQuiz(r, 2)],
  '12-14': [(r) => exSciQuiz(r, 3), (r) => exSciQuiz(r, 3)],
  '15-17': [(r) => exSciQuiz(r, 4), (r) => exSciQuiz(r, 4)],
  '18-24': [(r) => exSciQuiz(r, 5), (r) => exSciQuiz(r, 5)],
};

const DES_GENS = {
  '3-5': [(r, t) => exRiddle(r, 0), (r, t) => exSequencePuzzle(r, 0)],
  '6-8': [(r, t) => exRiddle(r, 1), (r, t) => exSudoku(r, 1), (r, t) => exSequencePuzzle(r, 1)],
  '9-10': [(r, t) => exRiddle(r, 2), (r, t) => exSudoku(r, 2), (r, t) => exMagicSquare(r, 2), (r, t) => exLogicCompare(r)],
  '12-14': [(r, t) => exRiddle(r, 3), (r, t) => exCaesar(r, 3), (r, t) => exMagicSquare(r, 3), (r, t) => exSudoku(r, 3)],
  '15-17': [(r, t) => exRiddle(r, 4), (r, t) => exCaesar(r, 4), (r, t) => exMasterChallenge(r, 4), (r, t) => exLogicCompare(r)],
  '18-24': [(r, t) => exMasterChallenge(r, 5), (r, t) => exCaesar(r, 5), (r, t) => exSequencePuzzle(r, 5), (r, t) => exRiddle(r, 5)],
};

function T(key) {
  const ex = CTX.L.ex;
  return ex[key] != null ? ex[key] : I18N.pt.ex[key];
}

function generateExercise(subjectId, bandId, rng) {
  const tier = (DATA.bands.find(b => b.id === bandId) || DATA.bands[0]).tier;
  let gens;
  if (subjectId === 'mat') gens = MAT_GENS[bandId];
  else if (subjectId === 'port') gens = buildPortGens(CTX.lang)[bandId];
  else if (subjectId === 'cie') gens = CIE_GENS[bandId];
  else gens = DES_GENS[bandId] || DES_GENS['9-10'];
  const gen = rng.pick(gens);
  return gen(rng, tier);
}

export { makeRng, generateExercise, exObj };
