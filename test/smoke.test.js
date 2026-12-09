/* Teste automatizado: gera livros de todas as faixas etárias e valida a saída */
import { buildBookHtml } from '../lib/book/book.js';
import { DATA } from '../lib/book/data.js';
import { PAGE_TARGETS } from '../lib/book/i18n.js';
import { generateExercise, makeRng, setExContext } from '../lib/book/exercises.js';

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

function pageDistribution(totalPages, nSubjects) {
  const fixed = 4;
  const content = Math.max(4, totalPages - fixed);
  const acts = Math.max(nSubjects, content - nSubjects);
  return content + fixed;
}

console.log('Gerando livros de teste para todas as faixas etárias, idiomas e temas…\n');
const LANGS = ['pt', 'en', 'es'];
const THEMES = ['aventuras', 'espaco', 'fazenda', 'oceano', 'dinos', 'floresta', 'jardim', 'festa', 'esportes', 'transporte'];

for (const band of DATA.bands.map(b => b.id)) {
  for (const lang of LANGS) {
    const html = buildBookHtml({
      name: `Teste ${band}`,
      title: `Livro ${band}`,
      band,
      subjects: subjectSets[band],
      lang,
      theme: 'espaco',
      totalPages: 24,
      seed: 1000 + band.length + lang.length,
    });
    check(`[${band}/${lang}] livro não vazio`, html && html.length > 3000, `${(html || '').length} chars`);
    check(`[${band}/${lang}] tem capa`, html.includes('class="page cover"'));
    const answerKey = lang === 'en' ? 'Answer Key' : lang === 'es' ? 'Soluciones' : 'Gabarito';
    check(`[${band}/${lang}] tem gabarito em ${lang}`, html.includes(answerKey), answerKey);
    check(`[${band}/${lang}] tem certificado`, html.includes('certificate'));
    const coloringPages = (html.match(/class="page coloring"/g) || []).length;
    const exercisePages = (html.match(/class="page exercise"/g) || []).length;
    check(`[${band}/${lang}] tem páginas de colorir`, coloringPages >= 1, `${coloringPages}`);
    check(`[${band}/${lang}] tem páginas de exercícios`, exercisePages >= 2, `${exercisePages}`);
    check(`[${band}/${lang}] SVGs bem formados`, (html.match(/<svg/g) || []).length === (html.match(/<\/svg>/g) || []).length);
    check(`[${band}/${lang}] sem "undefined" no HTML`, !html.includes('undefined'), html.match(/.{40}undefined.{20}/)?.[0]);
    check(`[${band}/${lang}] sem "NaN" no HTML`, !html.includes('NaN'));
    const pageCount = (html.match(/class="page /g) || []).length;
    check(`[${band}/${lang}] quantidade de páginas = 24`, pageCount === 24, `${pageCount}`);
  }
}

/* temas variados geram livros válidos */
for (const theme of THEMES) {
  const html = buildBookHtml({
    name: 'Ana', title: 'Livro Tema', band: '6-8', subjects: ['mat', 'port', 'cie'],
    lang: 'en', theme, totalPages: 16, seed: 77,
  });
  const pageCount = (html.match(/class="page /g) || []).length;
  check(`[tema ${theme}] válido com 16 páginas`, !html.includes('undefined') && !html.includes('NaN') && pageCount === 16, `${pageCount}`);
}

/* todas as quantidades de páginas do seletor */
for (const target of PAGE_TARGETS) {
  for (const nSub of [1, 2, 4]) {
    const subjects = DATA.subjects.slice(0, nSub).map(s => s.id);
    const html = buildBookHtml({
      name: 'X', title: 'T', band: '9-10', subjects,
      lang: 'pt', theme: 'oceano', totalPages: target, seed: 5,
    });
    const pageCount = (html.match(/class="page /g) || []).length;
    const expected = pageDistribution(target, nSub);
    check(`[páginas ${target}/${nSub} temas] ${pageCount} páginas`, pageCount === expected, `esperado ${expected}`);
  }
}

/* gabarito coerente: todo gerador retorna respostas (todos os idiomas) */
const broken = [];
for (const lang of LANGS) {
  for (const b of DATA.bands) {
    for (const s of DATA.subjects) {
      for (let i = 0; i < 12; i++) {
        const rng = makeRng(i * 7 + 3);
        setExContext({ lang, theme: 'espaco' });
        const ex = generateExercise(s.id, b.id, rng);
        if (!ex || !ex.title || !ex.body || !ex.answers || !ex.answers.length || String(ex.title).includes('undefined')) broken.push(`${lang}/${b.id}/${s.id}/${i}`);
      }
    }
  }
}
check('todos os geradores retornam respostas (648 combinações)', broken.length === 0, broken.slice(0, 10).join(', '));

/* semente reproduzível */
const a = buildBookHtml({ name: 'X', title: 'T', band: '9-10', subjects: ['mat'], lang: 'pt', theme: 'espaco', totalPages: 24, seed: 42 });
const b2 = buildBookHtml({ name: 'X', title: 'T', band: '9-10', subjects: ['mat'], lang: 'pt', theme: 'espaco', totalPages: 24, seed: 42 });
check('mesma semente gera o mesmo livro', a === b2);
const c = buildBookHtml({ name: 'X', title: 'T', band: '9-10', subjects: ['mat'], lang: 'pt', theme: 'espaco', totalPages: 24, seed: 43 });
check('semente diferente gera livro diferente', a !== c);

console.log(failures === 0 ? '\n✅ Todos os testes passaram.' : `\n✗ ${failures} falha(s).`);
process.exit(failures === 0 ? 0 : 1);
