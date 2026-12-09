/* Lumi Livros — montagem do livro (função pura, usada no cliente e no servidor) */

import { DATA } from './data.js';
import { COLORING } from './coloring.js';
import { I18N, themeById } from './i18n.js';
import { generateExercise, makeRng, setExContext } from './exercises.js';

export function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

export function slugify(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'livro';
}

const LOCALES = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' };

const TITLE_PALETTE = ['#ff595e', '#ff924c', '#e9b517', '#43aa5b', '#1982c4', '#7c5cff'];

function rainbowTitle(t) {
  let i = 0;
  return [...t].map(ch => {
    if (/\s/.test(ch)) return ' ';
    const c = TITLE_PALETTE[i++ % TITLE_PALETTE.length];
    return `<span style="color:${c}">${esc(ch)}</span>`;
  }).join('');
}

const ART_MAP = {
  cat: () => COLORING.animals[0](),
  butterfly: () => COLORING.animals[1](),
  fish: () => COLORING.animals[2](),
  turtle: () => COLORING.animals[3](),
  owl: () => COLORING.animals[4](),
  bee: () => COLORING.animals[5](),
  house: () => COLORING.nature[0](),
  tree: () => COLORING.nature[1](),
  flower: () => COLORING.nature[2](),
  rocket: () => COLORING.nature[3](),
  car: () => COLORING.nature[4](),
  star: () => COLORING.nature[5](),
};

export function buildBookHtml(cfg) {
  const rand = makeRng(cfg.seed);
  const lang = I18N[cfg.lang] ? cfg.lang : 'pt';
  const L = I18N[lang];
  const theme = themeById(cfg.theme);
  setExContext({ lang, theme: theme.id });

  const band = DATA.bands.find(b => b.id === cfg.band) || DATA.bands[0];
  const bandInfo = L.bands[band.id] || L.bands['3-5'];
  const name = (cfg.name || '').trim();
  const title = (cfg.title || 'Meu Livro de Aventuras').trim();
  const chosen = DATA.subjects.filter(s => cfg.subjects.includes(s.id));
  const sName = (s) => L.subjects[s.id] || s.name;
  const dateStr = new Date().toLocaleDateString(LOCALES[lang] || 'pt-BR');

  const total = Math.min(80, Math.max(8, parseInt(cfg.totalPages, 10) || 24));
  const fixed = 4;
  const content = Math.max(4, total - fixed);
  const n = chosen.length || 1;
  const acts = Math.max(n, content - n);
  const base = Math.floor(acts / n);
  const rem = acts % n;

  const sizeCls = title.length > 30 ? ' xlong' : title.length > 18 ? ' long' : '';
  const answerRegistry = [];
  let pageNo = 0;
  const pages = [];

  function pageHtml(inner, cls) {
    pageNo++;
    return `<section class="page ${cls || ''}">${inner}<div class="page-foot">${L.cover.foot(esc(title), pageNo)}</div></section>`;
  }

  function themedColoring(subject) {
    if (theme.art.length && rand.next() < 0.7) {
      const name2 = theme.art[Math.floor(rand.next() * theme.art.length)];
      if (name2 === 'scenery') return COLORING.scenery(Math.min(1 + Math.floor(band.tier / 2), 3));
      if (ART_MAP[name2]) return ART_MAP[name2]();
    }
    if (subject.id === 'mat' && rand.next() < 0.5) {
      return COLORING.numberArt(2 + Math.floor(rand.next() * 9), theme.items[lang]?.[0]?.[0] || '⭐');
    }
    if (subject.id === 'port' && rand.next() < 0.5) {
      return COLORING.letterArt('ABCDEFGH'[Math.floor(rand.next() * 8)]);
    }
    return COLORING.bySubject(subject.id, band.tier, rand.next);
  }

  pages.push(pageHtml(`
    <h1 class="rainbow${sizeCls}">${rainbowTitle(title)}</h1>
    <div class="ribbon">${esc(L.cover.ribbon)}</div>
    <div class="deco">${COLORING.coverArt(theme.id)}</div>
    <div class="party">${theme.icon} 🌈 ⭐ 🎈 😸 🎨 🎉</div>
    <p class="for">${chosen.map(s => s.icon + ' ' + esc(sName(s))).join(' &nbsp;·&nbsp; ')}</p>
    <span class="band-badge">${band.icon} ${esc(bandInfo.label)} — ${esc(bandInfo.stage)}</span>
    <div class="belong">${esc(L.cover.belongsTo)}</div>
    <div class="name-line"></div>
    ${name ? `<p class="for for-name">${esc(name)}</p>` : ''}
    <p class="date">${esc(L.cover.createdWith)} · ${dateStr}</p>
  `, 'cover'));

  pages.push(pageHtml(`
    <div class="page-head"><h2>${L.cover.mineTitle}</h2></div>
    <p style="font-size:15px;line-height:1.7">${L.cover.mineIntro1(name ? '<b>' + esc(name) + '</b>' : esc(L.cover.mineHello), esc(bandInfo.label))}</p>
    <p style="font-size:15px;line-height:1.7">${L.cover.mineIntro2(chosen.map(s => `<b>${esc(sName(s))}</b>`).join(', '))}</p>
    <div class="bank" style="margin-top:6mm"><b>${esc(L.cover.howToUse)}</b>
      <ul style="margin:6px 0 0 18px;line-height:1.8">
        ${L.cover.howTo.map(h => `<li>${esc(h)}</li>`).join('')}
      </ul>
    </div>
    <div style="display:flex;gap:8mm;margin-top:10mm">
      ${chosen.map(s => `<div style="flex:1;text-align:center;border:2px dashed #d8d2c8;border-radius:14px;padding:6mm"><div style="font-size:34px">${s.icon}</div><div style="font-size:13px;font-weight:700;margin-top:3mm">${esc(sName(s))}</div></div>`).join('')}
    </div>
  `));

  for (let si = 0; si < chosen.length; si++) {
    const subject = chosen[si];
    const per = base + (si < rem ? 1 : 0);

    pages.push(pageHtml(`
      <div class="page-head"><span class="subject-badge ${subject.badge}">${subject.icon} ${esc(sName(subject)).toUpperCase()}</span></div>
      <div style="display:flex;flex-direction:column;justify-content:center;min-height:220mm;text-align:center">
        <div style="font-size:64px">${theme.icon}</div>
        <h2 style="font-size:26px;color:var(--primary);margin:6mm 0 2mm">${esc(sName(subject))}</h2>
        <p style="color:var(--muted);font-size:14px">${esc(bandInfo.label)} · ${per} ${esc(L.cover.activitiesWord)}</p>
        <div style="margin:8mm auto 0;width:70%">${COLORING.mandala(1, rand.next)}</div>
      </div>
    `));

    for (let i = 0; i < per; i++) {
      const isColoring = per === 1 ? false : per === 2 ? i === 1 : (i % 3 === 2);
      if (isColoring) {
        pages.push(pageHtml(`
          <div class="coloring">
            ${themedColoring(subject)}
            <div class="color-caption">${L.cover.coloringTip}</div>
          </div>
        `, 'coloring'));
      } else {
        const ex = generateExercise(subject.id, band.id, rand);
        answerRegistry.push({ page: pageNo + 1, title: ex.title, subject, answers: ex.answers });
        pages.push(pageHtml(`
          <div class="page-head"><span class="subject-badge ${subject.badge}">${subject.icon} ${esc(sName(subject))}</span><h2>${esc(ex.title)}</h2></div>
          <p class="instruction">${esc(ex.instruction)}</p>
          <div class="exercise-body">${ex.body}</div>
        `, 'exercise'));
      }
    }
  }

  if (answerRegistry.length) {
    const groups = chosen.map(s => ({ s, items: answerRegistry.filter(a => a.subject.id === s.id) })).filter(g => g.items.length);
    pages.push(pageHtml(`
      <div class="page-head"><h2>${L.cover.answersTitle}</h2></div>
      <p class="instruction">${esc(L.cover.answersIntro)}</p>
      <div class="answers">
        ${groups.map(g => `<h3 style="margin:4mm 0 2mm;font-size:15px">${g.s.icon} ${esc(sName(g.s))}</h3>` +
          g.items.map(a => `<div class="ans-item"><span class="ans-page">${esc(L.cover.pageWord)} ${a.page} — ${esc(a.title)}</span><br>${a.answers.map(x => esc(x)).join('<br>')}</div>`).join('')).join('')}
      </div>
    `, 'answers'));
  }

  pages.push(pageHtml(`
    <div class="certificate" style="min-height:255mm">
      <div class="cert-emoji">🏆</div>
      <h1>${esc(L.cover.diplomaTitle)}</h1>
      <p>${esc(L.cover.diplomaLine1)}</p>
      <div class="cert-name">${esc(name || '____________________')}</div>
      <p>${L.cover.diplomaBody(esc(title), esc(bandInfo.label), chosen.map(s => esc(sName(s)).toLowerCase()).join(', '))}</p>
      <p style="margin-top:5mm">${L.cover.congrats}</p>
      <div class="cert-foot"><span>${esc(L.cover.certDate)} ${dateStr}</span><span>${esc(L.cover.certSign)}</span></div>
    </div>
  `, 'certificate'));

  return pages.join('\n');
}
