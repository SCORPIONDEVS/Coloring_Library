/* Lumi Livros — montagem do livro e interface */

function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function slugify(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'livro';
}

/* ---------- construção do livro (função pura, testável) ---------- */

function buildBookHtml(cfg) {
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

  /* capa */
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

  /* intro do dono */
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

  /* páginas por tema */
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
          ${ex.body}
        `, 'exercise'));
      }
    }
  }

  /* gabarito */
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

  /* certificado */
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

function s_color(id) {
  return (DATA.subjects.find(s => s.id === id) || {}).badge || 'sub-mat';
}

/* ---------- interface ---------- */

if (typeof document !== 'undefined' && document.getElementById) {
  const $ = (id) => document.getElementById(id);

  function initForm() {
    const selBand = $('sel-band');
    DATA.bands.forEach(b => {
      const o = document.createElement('option');
      o.value = b.id;
      o.textContent = `${b.icon} ${b.label} — ${b.stage}`;
      selBand.appendChild(o);
    });
    renderSubjectChips();
    selBand.addEventListener('change', () => { renderSubjectChips(); updateHint(); });
    updateHint();
  }

  function renderSubjectChips() {
    const bandId = $('sel-band').value;
    const defaults = DATA.defaultSubjects[bandId] || DATA.subjects.map(s => s.id);
    $('chips-subjects').innerHTML = DATA.subjects.map(s => `
      <label class="chip ${defaults.includes(s.id) ? 'on' : ''}">
        <input type="checkbox" value="${s.id}" ${defaults.includes(s.id) ? 'checked' : ''}>
        ${s.icon} ${s.name}
      </label>`).join('');
    $('chips-subjects').querySelectorAll('input').forEach(inp => {
      inp.addEventListener('change', () => inp.closest('.chip').classList.toggle('on', inp.checked));
    });
  }

  function updateHint() {
    const band = DATA.bands.find(b => b.id === $('sel-band').value);
    if (band) $('band-hint').textContent = band.hint;
  }

  function currentConfig(newSeed) {
    const subjects = Array.from($('chips-subjects').querySelectorAll('input:checked')).map(i => i.value);
    const seedTxt = $('inp-seed').value.trim();
    let seed = newSeed;
    if (!newSeed && seedTxt) {
      seed = 0;
      for (const ch of seedTxt) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    }
    return {
      name: $('inp-name').value,
      title: $('inp-title').value,
      band: $('sel-band').value,
      subjects: subjects.length ? subjects : ['mat'],
      pagesPerSubject: parseInt($('sel-pages').value, 10),
      seed: seed || Math.floor(Math.random() * 1e9),
    };
  }

  let lastBookHtml = null;

  function generate(newSeed) {
    const cfg = currentConfig(newSeed);
    const html = buildBookHtml(cfg);
    lastBookHtml = html;
    $('book').innerHTML = html;
    ['btn-print', 'btn-download', 'btn-regen'].forEach(id => { $(id).style.display = 'inline-block'; });
    $('book').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function download() {
    if (!lastBookHtml) return;
    const css = $('main-style').textContent;
    const title = $('inp-title').value || 'Meu Livro de Aventuras';
    const doc = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><style>${css}</style></head><body><main class="container"><div class="book">${lastBookHtml}</div></main></body></html>`;
    const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = slugify(title) + '.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initForm();
    $('btn-generate').addEventListener('click', () => generate(false));
    $('btn-regen').addEventListener('click', () => generate(true));
    $('btn-print').addEventListener('click', () => window.print());
    $('btn-download').addEventListener('click', download);
  });
}
