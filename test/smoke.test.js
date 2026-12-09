/* Teste automatizado: gera livros de todas as faixas etárias e valida a saída */
import { buildBookHtml } from '../lib/book/book.js';
import { DATA } from '../lib/book/data.js';
import { generateExercise, makeRng } from '../lib/book/exercises.js';

let failures = 0;
function check(name, cond, extra) {
  if (!cond) { failures++; console.error(`  ✗ ${name}${extra ? ' — ' + extra : ''}`); }
  else console.log(`  ✓ ${name}`);
}

const subjectSets = {
  '3-5': ['mat', 'port', 'cie'],
  '6-8': ['mat', 'port', 'cie'],
  '9-10': ['mat', 'port', 'cie', 'des'],
  '12-14': ['mat', 'port', 'cie', 'des'],
  '15-17': ['mat', 'port', 'cie', 'des'],
  '18-24': ['mat', 'port', 'cie', 'des'],
};

console.log('Gerando livros de teste para todas as faixas etárias…\n');
for (const band of DATA.bands.map(b => b.id)) {
  for (let trial = 0; trial < 5; trial++) {
    const html = buildBookHtml({
      name: `Teste ${band}`,
      title: `Livro ${band}`,
      band,
      subjects: subjectSets[band],
      pagesPerSubject: 3,
      seed: 1000 + trial,
    });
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

/* gabarito coerente: todo gerador retorna respostas (180 combinações) */
const broken = [];
for (const b of DATA.bands) {
  for (const s of DATA.subjects) {
    for (let i = 0; i < 12; i++) {
      const rng = makeRng(i * 7 + 3);
      const ex = generateExercise(s.id, b.id, rng);
      if (!ex || !ex.title || !ex.body || !ex.answers || !ex.answers.length) broken.push(`${b.id}/${s.id}/${i}`);
    }
  }
}
check('todos os geradores retornam respostas (180 combinações)', broken.length === 0, broken.join(', '));

/* semente reproduzível */
const a = buildBookHtml({ name: 'X', title: 'T', band: '9-10', subjects: ['mat'], pagesPerSubject: 3, seed: 42 });
const b2 = buildBookHtml({ name: 'X', title: 'T', band: '9-10', subjects: ['mat'], pagesPerSubject: 3, seed: 42 });
check('mesma semente gera o mesmo livro', a === b2);

console.log(failures === 0 ? '\n✅ Todos os testes passaram.' : `\n❌ ${failures} falha(s).`);
process.exit(failures === 0 ? 0 : 1);
