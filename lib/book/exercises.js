import { DATA } from './data.js';

/* Lumi Livros — geradores de exercícios por matéria e faixa etária */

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

/* ============================ MATEMÁTICA ============================ */

function exCount(rng) {
  const item = rng.pick(DATA.fruits.concat(DATA.things, DATA.animals));
  const n = rng.i(3, 10);
  const body = `<div class="count-emojis"><span class="big-emoji">${('' + item.e).repeat(n)}</span></div><div class="write-line" style="width:60mm;margin:6mm auto 0"></div>`;
  return exObj('mat', 'Contando com alegria', 'Conte quantos itens você vê e escreva o número na linha:', body, [String(n)]);
}

function exAddPics(rng) {
  const a = rng.i(1, 3), b = rng.i(1, 3);
  const f1 = rng.pick(DATA.fruits), f2 = rng.pick(DATA.things);
  const body = `<div class="big-emoji" style="text-align:center">${(f1.e).repeat(a)} &nbsp;➕&nbsp; ${(f2.e).repeat(b)} &nbsp;🟰&nbsp; <span class="blank"></span></div>`;
  return exObj('mat', 'Somando desenhos', 'Junte os dois grupos e escreva o total:', body, [String(a + b)]);
}

function exMatchCount(rng, tier) {
  const maxN = tier === 0 ? 6 : 10;
  const ns = rng.shuffle(Array.from({ length: maxN }, (_, i) => i + 1)).slice(0, 4).sort((a, b) => a - b);
  const item = rng.pick(DATA.fruits.concat(DATA.things));
  const left = ns.map((n, i) => `<div class="m-item"><b>${'ABCD'[i]})</b> <span class="m-digit">${n}</span></div>`).join('');
  const groups = rng.shuffle(ns);
  const right = groups.map((n, i) => `<div class="m-item"><b>${i + 1})</b> <span class="m-emoji">${item.e.repeat(n)}</span></div>`).join('');
  const body = `<div class="matching"><div class="m-col">${left}</div><div class="m-col">${right}</div></div><p class="trace-guide" style="margin-top:5mm">De um lado os NÚMEROS, do outro os GRUPOS de objetos. Conte e ligue cada letra ao número certo! 😉</p>`;
  const answers = ns.map((n, i) => `${'ABCD'[i]} (${n}) liga com ${groups.indexOf(n) + 1}`);
  return exObj('mat', 'Ligue o número à quantidade', 'Conte os itens de cada grupo e ligue ao número correspondente:', body, answers);
}

function exTraceNums(rng) {
  const digits = rng.shuffle(['1', '2', '3', '4', '5', '6', '7', '8', '9']).slice(0, 3);
  const body = `<div class="trace-row">${digits.map(d => `<span class="trace">${d}</span>`).join('')}</div><p class="trace-guide">Passe o dedo e depois o lápis por cima dos números, começando no pontinho.</p>`;
  return exObj('mat', 'Vamos treinar os números', 'Complete os números com cuidado, respeitando os contornos:', body, digits);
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
  return exObj('mat', 'Somar e subtrair até 20', 'Resolva as contas e escreva o resultado:', body, probs.map(p => `${p.txt} = ${p.ans}`));
}

function exMissing(rng) {
  const probs = [];
  for (let i = 0; i < 6; i++) {
    const x = rng.i(1, 15), y = rng.i(1, 15);
    if (rng.next() < 0.5) probs.push({ txt: `${x + y} = ${x} + ___`, ans: String(y) });
    else probs.push({ txt: `${x + y} − ${y} = ___`, ans: String(x) });
  }
  const body = `<div class="problem-grid">${probs.map(p => `<div class="problem">${p.txt}</div>`).join('')}</div>`;
  return exObj('mat', 'Número escondido', 'Descubra qual número está escondido:', body, probs.map(p => p.ans));
}

function exSeq(rng) {
  const steps = rng.shuffle([2, 3, 5, 10]).slice(0, 2);
  const seqs = steps.map(st => {
    const start = rng.i(1, 12);
    return [start, start + st, start + 2 * st, start + 3 * st, start + 4 * st, st];
  });
  const body = `<div class="problem-grid">${seqs.map(q => `<div class="problem">${q.slice(0, 4).join(', ')}, ___ , ___</div>`).join('')}</div>`;
  const answers = seqs.map(q => `continua com ${q[4]} e ${q[5] > 0 ? '+' + q[5] : ''} (soma ${q[5]} a cada passo): ${q[4]}, ${q[4] + q[5]}`);
  return exObj('mat', 'Sequências mágicas', 'Descubra o segredo da sequência e complete os dois números que faltam:', body, answers);
}

function exWordSimple(rng) {
  const stories = [];
  for (let i = 0; i < 3; i++) {
    const p = rng.pick(DATA.names), item = rng.pick(DATA.fruits.concat(DATA.things));
    const a = rng.i(2, 9), b = rng.i(1, 6);
    stories.push({ txt: `${p} tinha ${a} ${item.w}${a > 1 ? 's' : ''} e ganhou mais ${b}. Quantos ${item.w}${(a + b) > 1 ? 's' : ''} tem agora?`, ans: a + b });
  }
  const body = stories.map(s => `<div class="story">${s.txt}</div>`).join('') + `<div class="problem-grid"><div class="problem">1) <span class="blank"></span></div><div class="problem">2) <span class="blank"></span></div><div class="problem">3) <span class="blank"></span></div></div>`;
  return exObj('mat', 'Histórias com números', 'Leia cada história e resolva:', body, stories.map((s, i) => `${i + 1}) ${s.ans}`));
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
  return exObj('mat', 'Multiplicação e divisão', 'Use a tabuada e complete:', body, probs.map(p => `${p.txt} ${p.ans}`));
}

function exFractions(rng) {
  const qs = [];
  const fracs = [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4]];
  for (let i = 0; i < 4; i++) {
    const [num, den] = rng.pick(fracs);
    const base = den * rng.i(2, 6);
    qs.push({ txt: `Quanto é ${num}/${den} de ${base}?`, ans: base / den });
  }
  const [a, b] = rng.pick([[1, 2, 1, 3], [2, 3, 1, 2], [1, 4, 1, 2], [3, 4, 2, 3]]);
  qs.push({ txt: `Qual é maior: ${a}/${b} ou ${a === 1 && b === 2 ? '1/3' : '2/3'}?`, ans: `${a}/${b} > ${a === 1 && b === 2 ? '1/3' : '2/3'}` });
  const body = `<div class="problem-grid">${qs.map((q, i) => `<div class="problem">${i + 1}) ${q.txt} <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('mat', 'Frações no papel', 'Resolva as questões de fração:', body, qs.map((q, i) => `${i + 1}) ${q.ans}`));
}

function exWordMid(rng) {
  const stories = [];
  for (let i = 0; i < 3; i++) {
    const p = rng.pick(DATA.names);
    if (i === 0) {
      const per = rng.i(3, 9), boxes = rng.i(3, 9);
      stories.push({ txt: `Uma caixa tem ${per} lápis. Quantos lápis há em ${boxes} caixas iguais?`, ans: per * boxes });
    } else if (i === 1) {
      const total = rng.i(12, 48), kids = rng.pick([3, 4, 6]);
      stories.push({ txt: `${p} quer dividir ${total} figurinhas igualmente entre ${kids} amigos. Quantas figurinhas cada um recebe?`, ans: total / kids });
    } else {
      const price = rng.i(2, 9), qty = rng.i(4, 12);
      stories.push({ txt: `Cada caderno custa R$ ${price},00. Quanto custam ${qty} cadernos?`, ans: price * qty });
    }
  }
  const body = stories.map((s, i) => `<div class="story"><b>${i + 1}.</b> ${s.txt}</div>`).join('');
  return exObj('mat', 'Problemas do dia a dia', 'Resolva os problemas mostrando as contas:', body, stories.map((s, i) => `${i + 1}) ${s.ans}`));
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
  return exObj('mat', 'Ordem das operações', 'Lembre-se: primeiro parênteses, depois × e ÷, por fim + e −:', body, probs.map(p => `${p.txt} = ${p.ans}`));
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
  return exObj('mat', 'Números inteiros', 'Cuidado com os sinais — resolva:', body, probs.map(p => `${p.txt} = ${p.ans}`));
}

function exEquations(rng) {
  const probs = [];
  for (let i = 0; i < 6; i++) {
    const x = rng.i(1, 12), a = rng.i(2, 6), b = rng.i(1, 20);
    if (rng.next() < 0.5) { probs.push({ txt: `${a}x + ${b} = ${a * x + b}`, ans: `x = ${x}` }); }
    else { probs.push({ txt: `${a}x − ${b} = ${a * x - b}`, ans: `x = ${x}` }); }
  }
  const body = `<div class="problem-grid">${probs.map(p => `<div class="problem">${p.txt} &nbsp;→&nbsp; <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('mat', 'Equações do 1º grau', 'Isole o x e encontre o valor que torna a igualdade verdadeira:', body, probs.map(p => p.ans));
}

function exPercent(rng) {
  const probs = [];
  const pcts = [10, 20, 25, 50];
  for (let i = 0; i < 3; i++) {
    const p = rng.pick(pcts), v = rng.pick([60, 80, 120, 150, 200, 240, 360]);
    probs.push({ txt: `${p}% de ${v}`, ans: v * p / 100 });
  }
  const kg = rng.i(2, 5), preco = rng.i(6, 20), kg2 = kg + rng.i(1, 4);
  probs.push({ txt: `${kg} kg de maçã custam R$ ${kg * preco},00. Quanto custam ${kg2} kg?`, ans: kg2 * preco });
  const body = `<div class="problem-grid">${probs.map((p, i) => `<div class="problem">${i < 3 ? `${p.txt} =` : `<b>Problema:</b> ${p.txt}`} <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('mat', 'Porcentagem e proporção', 'Calcule as porcentagens e resolva o problema de proporção:', body, probs.map((p, i) => `${i + 1}) ${p.ans}`));
}

function exFunctions(rng) {
  const a = rng.i(2, 5), b = rng.i(1, 9), x1 = rng.i(1, 8);
  const a2 = rng.i(1, 3), x2 = rng.i(2, 5);
  const body = `<div class="problem-grid">
    <div class="problem">1) Se f(x) = ${a}x − ${b}, quanto vale f(${x1})? <span class="blank"></span></div>
    <div class="problem">2) Se g(x) = ${a2}x² + 1, quanto vale g(${x2})? <span class="blank"></span></div>
    <div class="problem">3) Qual é o coeficiente angular da reta que passa por (0, ${rng.i(1, 9)}) e (2, ${rng.i(5, 15)})? <span class="blank"></span></div>
    <div class="problem">4) Em f(x) = 2x + ${rng.i(1, 6)}, qual valor de x faz f(x) = ${2 * rng.i(2, 9) + 3}? <span class="blank"></span></div>
  </div>`;
  const q4x = rng.i(2, 9);
  const answers = [
    `1) f(${x1}) = ${a * x1 - b}`,
    `2) g(${x2}) = ${a2 * x2 * x2 + 1}`,
    '3) coeficiente angular = (y₂ − y₁) / (x₂ − x₁)',
    `4) x = (valor − c) / 2`,
  ];
  return exObj('mat', 'Funções e gráficos', 'Resolva as questões sobre funções:', body, answers);
}

function exQuadratic(rng) {
  const r1 = rng.i(1, 6), r2 = rng.i(1, 6);
  const B = -(r1 + r2), C = r1 * r2;
  const signB = B >= 0 ? `+ ${B}` : `− ${-B}`;
  const body = `<div class="problem-grid">
    <div class="problem">1) x² ${signB}x + ${C} = 0 &nbsp;→&nbsp; x₁ = <span class="blank"></span>, x₂ = <span class="blank"></span></div>
    <div class="problem">2) x² − ${(() => { const k = rng.i(2, 12); return k * k; })()} = 0 &nbsp;→&nbsp; x = ± <span class="blank"></span></div>
    <div class="problem">3) Para x² − 4x + 4 = 0, quantas raízes reais distintas existem? <span class="blank"></span></div>
  </div>`;
  const answers = [`1) x₁ = ${r1}, x₂ = ${r2}`, '2) raiz quadrada do termo constante', '3) uma única raiz (x = 2)'];
  return exObj('mat', 'Equações quadráticas', 'Resolva as equações do 2º grau (fórmula de Bhaskara, se precisar):', body, answers);
}

function exSystems(rng) {
  const x = rng.i(1, 9), y = rng.i(1, 9);
  const s = rng.i(1, 4);
  const body = `<div class="story" style="font-size:17px">x + y = ${x + y}<br>${s}x − y = ${s * x - y}</div>
  <div class="problem">x = <span class="blank"></span> &nbsp;&nbsp; y = <span class="blank"></span></div>`;
  return exObj('mat', 'Sistemas de equações', 'Resolva o sistema pelo método da sua preferência:', body, [`x = ${x}`, `y = ${y}`]);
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
  return exObj('mat', 'Potências e raízes', 'Simplifique ou calcule:', body,
    ['1) a⁵', '2) a⁶', '3) 32', '4) 12', '5) a²', '6) 81']);
}

function exCombinatorics(rng) {
  const n = rng.i(5, 8), k = 2;
  const word = rng.pick(['CASA', 'BOLA', 'PORTA', 'LIVRO', 'FLORA']);
  const body = `<div class="problem-grid">
    <div class="problem">1) De quantas formas ${n} pessoas podem se cumprimentar duas a duas? <span class="blank"></span></div>
    <div class="problem">2) Quantos anagramas tem a palavra ${word}? <span class="blank"></span></div>
    <div class="problem">3) Quantas combinações de ${k} cores podem ser feitas com ${n} cores disponíveis? <span class="blank"></span></div>
  </div>`;
  const letters = word.split('');
  const repeated = new Set(letters.filter((l, i) => letters.indexOf(l) !== i)).size;
  const answers = [`1) n(n−1)/2 = ${n * (n - 1) / 2}`, `2) ${word.length}!${repeated ? ' (atenção às letras repetidas)' : ''}`, `3) C(${n},2) = ${n * (n - 1) / 2}`];
  return exObj('mat', 'Análise combinatória', 'Calcule:', body, answers);
}

function exProbability(rng) {
  const body = `<div class="problem-grid">
    <div class="problem">1) Ao lançar 2 dados, qual a probabilidade da soma ser 7? <span class="blank"></span></div>
    <div class="problem">2) Ao lançar 1 moeda 3 vezes, qual a probabilidade de dar 3 caras? <span class="blank"></span></div>
    <div class="problem">3) Em um baralho de 52 cartas, qual a probabilidade de sortear uma dama? <span class="blank"></span></div>
  </div>`;
  return exObj('mat', 'Probabilidade', 'Dê a resposta como fração simplificada:', body,
    ['1) 6/36 = 1/6', '2) (1/2)³ = 1/8', '3) 4/52 = 1/13']);
}

function exFinance(rng) {
  const C = rng.pick([500, 1000, 2000]), i = rng.pick([5, 10, 20]), t = rng.i(2, 3);
  const body = `<div class="problem-grid">
    <div class="problem">1) Juros simples: R$ ${C},00 a ${i}% ao mês, por ${t} meses. Quanto de juros? <span class="blank"></span></div>
    <div class="problem">2) Juros compostos: R$ ${C},00 a ${i}% ao ano, por 2 anos. Qual o montante? <span class="blank"></span></div>
    <div class="problem">3) Um produto de R$ 200,00 tem 15% de desconto. Qual o preço final? <span class="blank"></span></div>
  </div>`;
  return exObj('mat', 'Educação financeira', 'Resolva as situações de juros e desconto:', body,
    [`1) J = C·i·t = ${C} × ${(i / 100).toFixed(2)} × ${t}`, `2) M = C·(1+i)² = ${C} × ${(1 + i / 100).toFixed(2)}²`, '3) 200 × 0,85 = R$ 170,00']);
}

function exLogs(rng) {
  const body = `<div class="problem-grid">
    <div class="problem">1) log₂ 8 = <span class="blank"></span></div>
    <div class="problem">2) log₂ 32 = <span class="blank"></span></div>
    <div class="problem">3) Se 2ˣ = 64, então x = <span class="blank"></span></div>
    <div class="problem">4) log 1000 (base 10) = <span class="blank"></span></div>
  </div>`;
  return exObj('mat', 'Logaritmos', 'Resolva:', body, ['1) 3', '2) 5', '3) 6', '4) 3']);
}

/* ============================ PORTUGUÊS ============================ */

function exVowels(rng) {
  const words = [
    ['CACHORRO', 3, '🐶'], ['ELEFANTE', 4, '🐘'], ['BANANA', 1, '🍌'], ['FOGUETE', 4, '🚀'],
    ['TARTARUGA', 5, '🐢'], ['BORBOLETA', 4, '🦋'], ['GOLFINHO', 4, '🐬'], ['ABACAXI', 0, '🍍'],
  ];
  const picked = rng.shuffle(words).slice(0, 4);
  const body = picked.map(([w, idx, e]) => {
    const shown = w.slice(0, idx) + '__' + w.slice(idx + 1);
    return `<div class="story"><span style="font-size:26px">${e}</span> &nbsp; ${shown} → <span class="blank" style="min-width:14mm"></span></div>`;
  }).join('');
  return exObj('port', 'As vogais perdidas', 'Qual vogal fugiu de cada palavra? Escreva no espaço:', body, picked.map(([w, idx]) => `letra "${w[idx]}"`));
}

function exFirstLetter(rng) {
  const items = rng.shuffle(DATA.animals.concat(DATA.fruits, DATA.things)).slice(0, 5);
  const body = items.map(it => `<div class="story"><span style="font-size:26px">${it.e}</span> &nbsp; ${it.w.toUpperCase()} começa com a letra <span class="blank" style="min-width:12mm"></span></div>`).join('');
  return exObj('port', 'A primeira letra', 'Descubra e escreva a primeira letra de cada palavra:', body, items.map(it => `"${it.w[0].toUpperCase()}"`));
}

function exMatchEmoji(rng) {
  const items = rng.shuffle(DATA.animals.concat(DATA.fruits, DATA.things)).slice(0, 4);
  const shuffled = rng.shuffle(items);
  const left = items.map((it, i) => `<div class="m-item"><b>${'ABCD'[i]})</b> <span class="m-emoji">${it.e}</span></div>`).join('');
  const right = shuffled.map((it, i) => `<div class="m-item"><b>${i + 1})</b> <span>${it.w}</span></div>`).join('');
  const body = `<div class="matching"><div class="m-col">${left}</div><div class="m-col">${right}</div></div><p class="trace-guide" style="margin-top:5mm">Do lado esquerdo ficam as LETRAS com os desenhos; do lado direito, os NÚMEROS com as palavras. Ligue cada letra ao número certo! 😉</p>`;
  const answers = items.map((it, i) => `${'ABCD'[i]} liga com ${shuffled.indexOf(it) + 1}`);
  return exObj('port', 'Ligue e aprenda', 'Cada desenho tem uma palavra. Qual é o par de cada um?', body, answers);
}

function exSyllables(rng) {
  const picked = rng.shuffle(DATA.syllableWords).slice(0, 5);
  const body = `<div class="bank"><b>Como fazer:</b> bata palmas ao falar a palavra devagar — cada palma é uma sílaba!</div>` +
    picked.map(([w]) => `<div class="story">${w.toUpperCase()} → <span class="blank"></span> sílabas</div>`).join('');
  return exObj('port', 'Contando sílabas', 'Separe as palavras em sílabas e escreva quantas têm:', body, picked.map(([w, sep, n]) => `${w} = ${sep} (${n} sílabas)`));
}

function exRhymes(rng) {
  const picked = rng.shuffle(DATA.rhymeBank).slice(0, 4);
  const body = picked.map(([word, opts]) => {
    const shuffled = rng.shuffle(opts);
    return `<div class="q"><div class="q-title">Qual palavra rima com <b>${word.toUpperCase()}</b>?</div><div class="options">${shuffled.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div></div>`;
  }).join('');
  return exObj('port', 'Caça às rimas', 'Escolha a opção que rima com a palavra dada:', body,
    picked.map(([word, opts, correct]) => `${word} → ${correct}`));
}

function exCompleteWord(rng) {
  const picked = rng.shuffle(DATA.hiddenLetterWords).slice(0, 5);
  const body = picked.map(([shown, , e]) => `<div class="story"><span style="font-size:26px">${e}</span> &nbsp; ${shown} → <span class="blank" style="min-width:12mm"></span></div>`).join('');
  return exObj('port', 'Complete a palavra', 'Uma letra sumiu! Olhe o desenho e complete:', body, picked.map(([, missing]) => `"${missing}"`));
}

function exWordClasses(rng) {
  const bank = [
    ['correndo', 'verbo'], ['beleza', 'substantivo'], ['feliz', 'adjetivo'], ['cantar', 'verbo'],
    ['mesa', 'substantivo'], ['rápido', 'adjetivo'], ['amizade', 'substantivo'], ['pular', 'verbo'],
    ['doce', 'adjetivo'], ['janela', 'substantivo'],
  ];
  const picked = rng.shuffle(bank).slice(0, 6);
  const body = `<div class="bank"><b>Classes:</b> substantivo · adjetivo · verbo</div>` +
    `<div class="problem-grid">${picked.map(([w]) => `<div class="problem">${w} → <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('port', 'Classes de palavras', 'Classifique cada palavra de acordo com o banco acima:', body, picked.map(([w, c]) => `${w} = ${c}`));
}

function exPlurals(rng) {
  const picked = rng.shuffle(DATA.pluralBank).slice(0, 6);
  const body = `<div class="problem-grid">${picked.map(([s]) => `<div class="problem">${s} → <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('port', 'Formando o plural', 'Escreva o plural de cada palavra:', body, picked.map(([s, p]) => `${s} → ${p}`));
}

function exSynAnt(rng) {
  const picked = rng.shuffle(DATA.synonymBank).slice(0, 4);
  const bank = `<div class="bank"><b>Banco de palavras:</b> ${picked.flatMap(p => [p[1], p[2]]).sort().join(' · ')}</div>`;
  const body = bank + picked.map(([w]) => `<div class="problem">${w} → sinônimo: <span class="blank" style="min-width:34mm"></span> antônimo: <span class="blank" style="min-width:34mm"></span></div>`).join('');
  return exObj('port', 'Sinônimos e antônimos', 'Use o banco de palavras para completar:', body, picked.map(([w, s, a]) => `${w}: sin. ${s} / ant. ${a}`));
}

function exPunctuation(rng) {
  const picked = rng.shuffle(DATA.punctuationBank).slice(0, 4);
  const body = picked.map(([bad]) => `<div class="story">${bad} <span class="blank" style="min-width:20mm"></span></div>`).join('');
  return exObj('port', 'Policiais da pontuação', 'Reescreva cada frase usando letras maiúsculas e a pontuação correta (., ! ou ?):', body, picked.map(([, good]) => `"${good}"`));
}

function exCrase(rng) {
  const picked = rng.shuffle(DATA.craseBank).slice(0, 5);
  const body = `<div class="bank"><b>Opções:</b> a · à · aos · às</div>` +
    picked.map(([q]) => `<div class="story">${q} <span class="blank" style="min-width:10mm"></span></div>`).join('');
  return exObj('port', 'O mistério da crase', 'Complete com a, à, aos ou às — apenas uma forma correta por frase:', body, picked.map(([q, a]) => `${q.split(' ')[0]}… → ${a}`));
}

function exFigures(rng) {
  const picked = rng.shuffle(DATA.figureBank).slice(0, 5);
  const body = `<div class="bank"><b>Figuras:</b> ${DATA.figureOptions.join(' · ')}</div>` +
    picked.map(([sent]) => `<div class="q"><div class="q-title">"${sent}"</div><div class="options">${DATA.figureOptions.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div></div>`).join('');
  return exObj('port', 'Figuras de linguagem', 'Identifique a figura de linguagem de cada frase:', body, picked.map(([sent, fig]) => `"${sent}" → ${fig}`));
}

function exConjunctions(rng) {
  const picked = rng.shuffle(DATA.cohesionBank).slice(0, 4);
  const body = picked.map(([sent, opts, correct]) => {
    const shuffled = rng.shuffle(opts);
    return `<div class="q"><div class="q-title">${sent.replace(/____/, '______')}</div><div class="options">${shuffled.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div></div>`;
  }).join('');
  return exObj('port', 'Conectivos e conjunções', 'Escolha o conectivo que dá sentido correto à frase:', body, picked.map(([sent, , correct]) => `${sent} → ${correct}`));
}

function exConcordancia(rng) {
  const picked = rng.shuffle(DATA.concordanciaBank).slice(0, 4);
  const body = picked.map(([bad]) => `<div class="story">❌ ${bad}</div>`).join('');
  return exObj('port', 'Concordância em ação', 'Cada frase tem um erro de concordância. Reescreva-a corretamente:', body, picked.map(([, good]) => `"${good}"`));
}

function exRegencia(rng) {
  const picked = rng.shuffle(DATA.regenciaBank).slice(0, 5);
  const body = `<div class="bank"><b>Opções:</b> a · ao · aos · à · às · (nada)</div>` +
    picked.map(([q]) => `<div class="story">${q.replace('___', '______')} → <span class="blank" style="min-width:12mm"></span></div>`).join('');
  return exObj('port', 'Regência verbal', 'Complete com a preposição correta (ou deixe sem preposição):', body, picked.map(([q, a]) => `${q} → "${a}"`));
}

function exInterpretacao(rng) {
  const t = rng.pick(DATA.interpretacaoTexts);
  const body = `<div class="story" style="font-size:14.5px"><b>${t.title}.</b> ${t.text}</div>` +
    t.questions.map(([q, opts], i) => `<div class="q"><div class="q-title">${i + 1}) ${q}</div><div class="options">${opts.map((o, j) => `<div class="opt"><b>${'ABCD'[j]})</b> ${o}</div>`).join('')}</div></div>`).join('');
  return exObj('port', `Interpretação de texto — ${t.title}`, 'Leia o texto com atenção e responda:', body,
    t.questions.map(([q, opts, c], i) => `${i + 1}) ${'ABCD'[c]}) ${opts[c]}`));
}

function exLiteratura(rng) {
  const picked = rng.shuffle(DATA.literaturaBank).slice(0, 5);
  const body = picked.map(([q, opts]) => `<div class="q"><div class="q-title">${q}</div><div class="options">${opts.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div></div>`).join('');
  return exObj('port', 'Literatura brasileira', 'Marque a alternativa correta:', body, picked.map(([q, opts, c]) => `${q.split('?')[0]}? → ${opts[c]}`));
}

function exEssay(rng) {
  const theme = rng.pick(DATA.essayPrompts);
  const body = `<div class="story"><b>Tema:</b> ${theme}</div>
  <div class="bank"><b>Roteiro:</b><ul style="margin:4px 0 0 18px">${DATA.essayChecklist.map(c => `<li>${c}</li>`).join('')}</ul></div>
  <div class="write-line"></div><div class="write-line"></div><div class="write-line"></div><div class="write-line"></div><div class="write-line"></div>`;
  return exObj('port', 'Redação argumentativa', 'Escreva um texto dissertativo-argumentativo sobre o tema:', body, ['produção livre — use o roteiro acima para revisar']);
}

function exSemantics(rng) {
  const picked = rng.shuffle(DATA.semanticBank).slice(0, 4);
  const body = picked.map(([q, opts]) => `<div class="q"><div class="q-title">${q}</div><div class="options">${opts.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div></div>`).join('');
  return exObj('port', 'Semântica e precisão', 'Marque a alternativa correta:', body, picked.map(([q, opts, c]) => `${q} → ${opts[c]}`));
}

function exCohesion(rng) {
  return exConjunctions(rng);
}

/* ============================ CIÊNCIAS ============================ */

function exSciQuiz(rng, tier) {
  const bank = DATA.sciQuiz[String(3 + tier * 3)] || DATA.sciQuiz['3-5'];
  const picked = rng.shuffle(bank).slice(0, 5);
  const body = picked.map(([q, opts]) => `<div class="q"><div class="q-title">${q}</div><div class="options">${opts.map((o, i) => `<div class="opt"><b>${'ABCD'[i]})</b> ${o}</div>`).join('')}</div>`).join('');
  return exObj('cie', 'Explorando o mundo', 'Marque a resposta certa:', body, picked.map(([q, opts, c]) => `${q} → ${opts[c]}`));
}

function exAnimalHomes(rng) {
  const pairs = rng.shuffle([
    ['🐟', 'peixe', 'na água'], ['🐦', 'pássaro', 'na árvore'], ['🐝', 'abelha', 'na colmeia'],
    ['🐕', 'cachorro', 'na casinha'], ['🐻', 'urso', 'na caverna'], ['🐜', 'formiga', 'no formigueiro'],
  ]).slice(0, 4);
  const left = pairs.map((p, i) => `<div class="m-item"><b>${'ABCD'[i]})</b> <span class="m-emoji">${p[0]}</span> ${p[1]}</div>`).join('');
  const homes = rng.shuffle(pairs);
  const right = homes.map((p, i) => `<div class="m-item"><b>${i + 1})</b> <span>${p[2]}</span></div>`).join('');
  return exObj('cie', 'Quem mora onde?', 'Ligue cada animal à sua casa:', `<div class="matching"><div class="m-col">${left}</div><div class="m-col">${right}</div></div>`,
    pairs.map((p, i) => `${p[1]} → ${homes.indexOf(p) + 1} (${p[2]})`));
}

function exBodyParts(rng) {
  const qs = rng.shuffle([
    ['Com o que você vê o mundo?', 'os olhos'],
    ['Com o que você escuta música?', 'as orelhas'],
    ['Com o que você sente o cheiro do bolo?', 'o nariz'],
    ['Com o que você abraça quem você ama?', 'os braços'],
    ['Com o que você corre e pula?', 'as pernas'],
    ['Com o que você fala e canta?', 'a boca'],
  ]).slice(0, 5);
  const body = qs.map(([q]) => `<div class="story">${q} → <span class="blank"></span></div>`).join('');
  return exObj('cie', 'Meu corpo incrível', 'Escreva a parte do corpo que usamos para cada coisa:', body, qs.map(([q, a]) => `${q} → ${a}`));
}

function exWaterCycle(rng) {
  const words = rng.shuffle(['evaporação', 'condensação', 'precipitação']);
  const body = `<div class="bank"><b>Banco de palavras:</b> ${words.join(' · ')}</div>
  <p class="q-title">O sol aquece a água do rio e ela sobe como vapor — essa etapa é a <span class="blank" style="min-width:26mm"></span>.</p>
  <p class="q-title">Lá no alto, o vapor esfria e forma as nuvens — essa etapa é a <span class="blank" style="min-width:26mm"></span>.</p>
  <p class="q-title">Quando as nuvens ficam pesadas, a água volta como chuva — essa etapa é a <span class="blank" style="min-width:26mm"></span>.</p>`;
  return exObj('cie', 'O ciclo da água', 'Complete as etapas com o banco de palavras:', body, words.map(w => w));
}

function exMatter(rng) {
  const items = rng.shuffle([
    ['🧊 gelo', 'sólido'], ['💧 suco', 'líquido'], ['☁️ vapor', 'gasoso'], ['🪨 pedra', 'sólido'],
    ['🥛 leite', 'líquido'], ['🎈 ar', 'gasoso'],
  ]).slice(0, 6);
  const body = `<div class="bank"><b>Estados:</b> sólido · líquido · gasoso</div>` +
    `<div class="problem-grid">${items.map(([n]) => `<div class="problem">${n} → <span class="blank"></span></div>`).join('')}</div>`;
  return exObj('cie', 'Estados da matéria', 'Classifique cada item de acordo com o estado em que se apresenta:', body, items.map(([n, s]) => `${n} = ${s}`));
}

function exFoodChain(rng) {
  const chain = rng.shuffle([
    ['🌱 capim', 'produtor'], ['🦗 gafanhoto', 'consumidor I'], ['🐸 sapo', 'consumidor II'],
    ['🐍 cobra', 'consumidor III'], ['🦅 gavião', 'consumidor IV'],
  ]);
  const shuffled = rng.shuffle(chain);
  const body = `<p class="q-title">1) Numere os seres na ordem da cadeia alimentar (1 = quem começa):</p>
  <div class="problem-grid">${shuffled.map(([n]) => `<div class="problem">( ) ${n}</div>`).join('')}</div>
  <p class="q-title" style="margin-top:4mm">2) Por que o capim é chamado de "produtor"?</p><div class="write-line"></div>`;
  const order = shuffled.map(([n]) => `${n} → ${chain.indexOf(shuffled.find(c => c === n)) + 1}`);
  return exObj('cie', 'A cadeia alimentar', 'Organize a cadeia alimentar e responda:', body,
    [...shuffled.map(([n]) => `${n} = posição ${chain.indexOf(shuffled.find(c => c === n)) + 1}`), 'capim = produtor, porque fabrica seu próprio alimento pela fotossíntese']);
}

/* ============================ DESAFIOS ============================ */

function exRiddle(rng, tier) {
  const tiers = tier >= 2 ? [tier - 1, tier] : [tier];
  const picked = [];
  for (const t of tiers) {
    const bank = DATA.riddles[t] || DATA.riddles[0];
    picked.push(...rng.shuffle(bank).slice(0, t === tier ? 2 : 1));
  }
  const body = picked.map(([q], i) => `<div class="story"><b>Enigma ${i + 1}:</b> ${q}</div>`).join('');
  return exObj('des', 'Enigmas do mistério', 'Pense com calma — a resposta está mais perto do que parece:', body, picked.map(([, a]) => a));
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
  const cells = [];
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
  t += `</table><p class="trace-guide">Cada linha, coluna e quadrado 2×2 deve ter os números 1, 2, 3 e 4 sem repetir.</p>`;
  return exObj('des', 'Mini-sudoku', 'Complete os quadrinhos vazios:', t,
    solution.map((row, r) => `linha ${r + 1}: ${row.join(' ')}`));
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
  t += `</table><p class="trace-guide">A soma de cada linha, coluna e diagonal é sempre <b>15</b>.</p>`;
  return exObj('des', 'Quadrado mágico', 'Complete os números que faltam:', t,
    g.map((row, r) => `linha ${r + 1}: ${row.join(' ')}`));
}

function exCaesar(rng, tier) {
  const words = ['SOL', 'LUA', 'GATO', 'BOLA', 'PLANETA', 'ESTRELA', 'MONTANHA', 'LABIRINTO', 'AVENTURA', 'DESAFIO', 'TESOURO', 'ASTRONAUTA'];
  const word = rng.pick(words);
  const shift = tier >= 4 ? rng.i(3, 7) : rng.i(1, 3);
  const enc = word.split('').map(ch => String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26) + 65)).join('');
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const body = `<div class="bank"><b>Regra:</b> cada letra foi deslocada <b>${shift}</b> posição(ões) para frente no alfabeto.</div>
  <p class="q-title" style="text-align:center;font-size:24px;letter-spacing:6px">${enc}</p>
  <p class="trace-guide" style="font-size:12px">${alphabet}</p>`;
  return exObj('des', 'Código secreto (cifra de César)', 'Decifre a mensagem deslocando cada letra de volta:', body, [`${enc} → ${word} (deslocamento ${shift})`]);
}

function exSequencePuzzle(rng, tier) {
  let seq, hint;
  const kind = tier <= 1 ? rng.i(0, 1) : tier === 2 ? rng.i(0, 2) : rng.i(0, 4);
  if (kind === 0) { const a = rng.i(1, 6), s = rng.i(2, 6); seq = [a, a + s, a + 2 * s, a + 3 * s, a + 4 * s]; hint = `soma ${s} a cada passo`; }
  else if (kind === 1) { const a = rng.i(1, 4), q = rng.pick([2, 3]); seq = [a, a * q, a * q * q, a * q ** 3, a * q ** 4]; hint = `multiplica por ${q} a cada passo`; }
  else if (kind === 2) { const n0 = rng.i(1, 3); seq = [1, 4, 9, 16, 25].map(v => v * n0 * n0 / (n0 * n0)); hint = 'quadrados perfeitos'; seq = [1, 4, 9, 16, 25]; }
  else if (kind === 3) { seq = [1, 1, 2, 3, 5]; hint = 'Fibonacci: soma dos dois anteriores'; }
  else { seq = [2, 3, 5, 7, 11]; hint = 'números primos'; }
  const next = kind === 1 ? seq[4] * (seq[1] / seq[0]) : kind === 3 ? seq[4] + seq[3] : kind === 4 ? 13 : seq[4] + (seq[1] - seq[0]);
  const body = `<p class="q-title" style="font-size:26px;text-align:center;letter-spacing:8px">${seq.join(', ')}, <span class="blank" style="min-width:14mm"></span></p>`;
  return exObj('des', 'Qual vem depois?', 'Descubra o padrão da sequência e complete o próximo número:', body, [`próximo: ${next} — padrão: ${hint}`]);
}

function exLogicCompare(rng) {
  const names = rng.shuffle(DATA.names).slice(0, 3);
  const older = rng.next() < 0.5;
  const prop = older ? 'mais velho' : 'mais novo';
  const facts = older
    ? [`<b>${names[0]}</b> é mais velho(a) que <b>${names[1]}</b>`, `<b>${names[1]}</b> é mais velho(a) que <b>${names[2]}</b>`]
    : [`<b>${names[0]}</b> é mais novo(a) que <b>${names[1]}</b>`, `<b>${names[1]}</b> é mais novo(a) que <b>${names[2]}</b>`];
  const body = `<div class="story">${facts[0]}.<br>${facts[1]}.</div>
  <p class="q-title">1) Quem é o(a) ${prop} de todos? <span class="blank"></span></p>
  <p class="q-title">2) Quem está exatamente no meio? <span class="blank"></span></p>`;
  return exObj('des', 'Detetive da lógica', 'Leia as pistas e responda:', body,
    [`1) ${names[older ? 2 : 0]}`, `2) ${names[1]}`]);
}

function exMasterChallenge(rng, tier) {
  const bank = tier >= 5 ? DATA.riddles[5] : DATA.riddles[4];
  const picked = rng.shuffle(bank).slice(0, 2);
  const body = picked.map(([q], i) => `<div class="story"><b>Desafio ${i + 1}:</b> ${q}</div>`).join('');
  return exObj('des', 'Desafio de mestre', 'Estes enigmas já enganaram muita gente boa. Respire fundo:', body, picked.map(([, a]) => a));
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
const PORT_GENS = {
  '3-5': [exVowels, exFirstLetter, exMatchEmoji],
  '6-8': [exSyllables, exRhymes, exCompleteWord],
  '9-10': [exWordClasses, exPlurals, exSynAnt, exPunctuation],
  '12-14': [exCrase, exFigures, exConjunctions, exConcordancia],
  '15-17': [exRegencia, exInterpretacao, exLiteratura],
  '18-24': [exEssay, exSemantics, exCohesion, exInterpretacao],
};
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

function generateExercise(subjectId, bandId, rng) {
  const tier = (DATA.bands.find(b => b.id === bandId) || DATA.bands[0]).tier;
  let gens;
  if (subjectId === 'mat') gens = MAT_GENS[bandId];
  else if (subjectId === 'port') gens = PORT_GENS[bandId];
  else if (subjectId === 'cie') gens = CIE_GENS[bandId];
  else gens = DES_GENS[bandId] || DES_GENS['9-10'];
  const gen = rng.pick(gens);
  return gen(rng, tier);
}

export { makeRng, generateExercise, exObj };
