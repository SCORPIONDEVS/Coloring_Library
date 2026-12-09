/* Lumi Livros — montagem do livro (função pura, usada no cliente e no servidor) */

import { DATA } from './data.js';
import { COLORING } from './coloring.js';
import { generateExercise, makeRng } from './exercises.js';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

export function slugify(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'livro';
}

function s_color(id) {
  return (DATA.subjects.find(s => s.id === id) || {}).badge || 'sub-mat';
}

export function buildBookHtml(cfg) {
  const rng = makeRng(cfg.seed);
  const band = DATA.bands.find(b => b.id === cfg.band) || DATA.bands[0];
  const name = (cfg.name || '').trim();
  const title = (cfg.title || 'Meu Livro de Aventuras').trim();
  const chosen = DATA.subjects.filter(s => cfg.subjects.includes(s.id));

  const answerRegistry = [];
  let pageNo = 0;
  const pages = [];

  function pageHtml(inner, cls) {
    pageNo++;
    return `<section class="page ${cls || ''}">${inner}<div class="page-foot">★ ${esc(title)} ★ página ${pageNo} ★</div></section>`;
  }

  pages.push(pageHtml(`
    <div class="deco">${COLORING.coverArt()}</div>
    <h1>${esc(title)}</h1>
    <p class="for">${chosen.map(s => s.icon + ' ' + s.name).join(' &nbsp;·&nbsp; ')}</p>
    <span class="band-badge">${band.icon} Nível: ${esc(band.label)} — ${esc(band.stage)}</span>
    <div class="belong">Este livro pertence a:</div>
    <div class="name-line"></div>
    ${name ? `<p class="for" style="font-weight:700;font-size:19px">${esc(name)}</p>` : ''}
    <p class="date">Criado com Lumi Livros · ${new Date().toLocaleDateString('pt-BR')}</p>
  `, 'cover'));

  pages.push(pageHtml(`
    <div class="page-head"><h2>📚 Este livro é meu!</h2></div>
    <p style="font-size:15px;line-height:1.7">Olá, ${name ? '<b>' + esc(name) + '</b>' : 'explorador(a)'}! Este livro foi criado especialmente com atividades de nível <b>${esc(band.label)}</b>.</p>
    <p style="font-size:15px;line-height:1.7">Nele você vai encontrar páginas para <b>colorir</b> e desafios de <b>${chosen.map(s => s.name).join('</b>, <b>')}</b>.</p>
    <div class="bank" style="margin-top:6mm"><b>Como usar este livro:</b>
      <ul style="margin:6px 0 0 18px;line-height:1.8">
        <li>Resolva as atividades com calma — errar faz parte de aprender!</li>
        <li>Use lápis de cor, giz de cera ou canetinha nas páginas de colorir.</li>
        <li>As respostas estão no <b>gabarito</b>, no final. Confira só depois! 😉</li>
        <li>No fim há um <b>diploma</b> esperando por você.</li>
      </ul>
    </div>
    <div style="display:flex;gap:8mm;margin-top:10mm">
      ${chosen.map(s => `<div style="flex:1;text-align:center;border:2px dashed #d8d2c8;border-radius:14px;padding:6mm"><div style="font-size:34px">${s.icon}</div><div style="font-size:13px;font-weight:700;margin-top:3mm">${s.name}</div></div>`).join('')}
    </div>
  `));

  const per = Math.max(1, Math.min(6, cfg.pagesPerSubject || 3));
  for (const subject of chosen) {
    pages.push(pageHtml(`
      <div class="page-head"><span class="subject-badge ${s_color(subject.id)}">${subject.icon} ${esc(subject.name).toUpperCase()}</span></div>
      <div style="display:flex;flex-direction:column;justify-content:center;min-height:220mm;text-align:center">
        <div style="font-size:64px">${subject.icon}</div>
        <h2 style="font-size:26px;color:var(--primary);margin:6mm 0 2mm">${esc(subject.name)}</h2>
        <p style="color:var(--muted);font-size:14px">Nível ${esc(band.label)} · ${per} página(s) de atividades + colorir</p>
        <div style="margin:8mm auto 0;width:70%">${COLORING.mandala(1, rng.next)}</div>
      </div>
    `));

    for (let i = 0; i < per; i++) {
      const isColoring = per >= 3 ? (i === 2 || (i === 4)) : (i === per - 1 && per === 1);
      if (isColoring) {
        pages.push(pageHtml(`
          <div class="coloring">
            ${COLORING.bySubject(subject.id, band.tier, rng.next)}
            <div class="color-caption">✏️ Capriche nas cores! Dica: use cores diferentes em cada parte do desenho.</div>
          </div>
        `, 'coloring'));
      } else {
        const ex = generateExercise(subject.id, band.id, rng);
        answerRegistry.push({ page: pageNo + 1, title: ex.title, subject, answers: ex.answers });
        pages.push(pageHtml(`
          <div class="page-head"><span class="subject-badge ${s_color(subject.id)}">${subject.icon} ${esc(subject.name)}</span><h2>${esc(ex.title)}</h2></div>
          <p class="instruction">${esc(ex.instruction)}</p>
          <div class="exercise-body">${ex.body}</div>
        `, 'exercise'));
      }
    }
  }

  if (answerRegistry.length) {
    const groups = chosen.map(s => ({ s, items: answerRegistry.filter(a => a.subject.id === s.id) })).filter(g => g.items.length);
    pages.push(pageHtml(`
      <div class="page-head"><h2>✅ Gabarito</h2></div>
      <p class="instruction">Respostas das atividades — para conferir depois de terminar (ou para quem está cuidando).</p>
      <div class="answers">
        ${groups.map(g => `<h3 style="margin:4mm 0 2mm;font-size:15px">${g.s.icon} ${esc(g.s.name)}</h3>` +
          g.items.map(a => `<div class="ans-item"><span class="ans-page">Página ${a.page} — ${esc(a.title)}</span><br>${a.answers.map(x => esc(x)).join('<br>')}</div>`).join('')).join('')}
      </div>
    `, 'answers'));
  }

  pages.push(pageHtml(`
    <div class="certificate" style="min-height:255mm">
      <div class="cert-emoji">🏅</div>
      <h1>Diploma do Explorador</h1>
      <p>Certificamos que</p>
      <div class="cert-name">${esc(name || '____________________')}</div>
      <p>concluiu com dedicação o livro <b>${esc(title)}</b>, nível <b>${esc(band.label)}</b>,<br>com atividades de ${chosen.map(s => esc(s.name).toLowerCase()).join(', ')} e muitas páginas coloridas.</p>
      <p style="margin-top:5mm">🏆 Parabéns pela dedicação! 🏆</p>
      <div class="cert-foot"><span>Data: ${new Date().toLocaleDateString('pt-BR')}</span><span>Assinatura de quem celebra:</span></div>
    </div>
  `, 'certificate'));

  return pages.join('\n');
}
