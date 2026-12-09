/* Teste automatizado: gera livros de todas as faixas etárias e valida a saída */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const ctx = { console, Date, Math, module: undefined };
vm.createContext(ctx);
for (const f of ['data.js', 'coloring.js', 'exercises.js', 'app.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), ctx, { filename: f });
}

let failures = 0;
function check(name, cond, extra) {
  if (!cond) { failures++; console.error(`  ✗ ${name}${extra ? ' — ' + extra : ''}`); }
  else console.log(`  ✓ ${name}`);
}

const bands = vm.runInContext('DATA.bands.map(b => b.id)', ctx);
const subjectSets = {
  '3-5': ['mat', 'port', 'cie'],
  '6-8': ['mat', 'port', 'cie'],
  '9-10': ['mat', 'port', 'cie', 'des'],
  '12-14': ['mat', 'port', 'cie', 'des'],
  '15-17': ['mat', 'port', 'cie', 'des'],
  '18-24': ['mat', 'port', 'cie', 'des'],
};

console.log('Gerando livros de teste para todas as faixas etárias…\n');
for (const band of bands) {
  for (let trial = 0; trial < 5; trial++) {
    const html = vm.runInContext(
      `buildBookHtml({ name: 'Teste ${band}', title: 'Livro ${band}', band: '${band}', subjects: ${JSON.stringify(subjectSets[band])}, pagesPerSubject: 3, seed: ${1000 + trial} })`,
      ctx
    );
    check(`[${band} #${trial}] livro não vazio`, html && html.length > 3000, `${(html || '').length} chars`);
    check(`[${band} #${trial}] tem capa`, html.includes('class="page cover"'));
    check(`[${band} #${trial}] tem gabarito`, html.includes('Gabarito'));
    check(`[${band} #${trial}] tem certificado`, html.includes('certificate'));
    const coloringPages = (html.match(/class="page coloring"/g) || []).length;
    const exercisePages = (html.match(/class="page exercise"/g) || []).length;
    check(`[${band} #${trial}] tem páginas de colorir`, coloringPages >= 1, `${coloringPages}`);
    check(`[${band} #${trial}] tem páginas de exercícios`, exercisePages >= 2, `${exercisePages}`);
    check(`[${band} #${trial}] SVGs bem formados`, (html.match(/<svg/g) || []).length === (html.match(/<\/svg>/g) || []).length);
    check(`[${band} #${trial}] sem "undefined" no HTML`, !html.includes('undefined'), html.match(/.{40}undefined.{20}/)?.[0]);
    check(`[${band} #${trial}] sem "NaN" no HTML`, !html.includes('NaN'));
  }
}

/* gabarito coerente: todo exercício registrado tem respostas */
const probe = vm.runInContext(
  `(() => { const out = []; for (const b of DATA.bands) { for (const s of DATA.subjects) { for (let i=0;i<12;i++){ const r = makeRng(i*7+3); const ex = generateExercise(s.id, b.id, r); if (!ex || !ex.title || !ex.body || !ex.answers || !ex.answers.length) out.push(b.id+'/'+s.id+'/'+i); } } } return out; })()`,
  ctx
);
check('todos os geradores retornam respostas (180 combinações)', probe.length === 0, probe.join(', '));

console.log(failures === 0 ? '\n✅ Todos os testes passaram.' : `\n❌ ${failures} falha(s).`);
process.exit(failures === 0 ? 0 : 1);
