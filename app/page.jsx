'use client';

import { useEffect, useRef, useState } from 'react';
import { DATA } from '@/lib/book/data.js';
import { LANGS, THEMES, PAGE_TARGETS, I18N } from '@/lib/book/i18n.js';
import { buildBookHtml, slugify } from '@/lib/book/book.js';

export default function HomePage() {
  const [lang, setLang] = useState('pt');
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [theme, setTheme] = useState(THEMES[0].id);
  const [band, setBand] = useState(DATA.bands[0].id);
  const [subjects, setSubjects] = useState(DATA.defaultSubjects[DATA.bands[0].id]);
  const [totalPages, setTotalPages] = useState(24);
  const [seedText, setSeedText] = useState('');
  const [html, setHtml] = useState(null);
  const [saveState, setSaveState] = useState(null);
  const [saving, setSaving] = useState(false);
  const lastCfg = useRef(null);

  const t = I18N[lang].ui;
  const bandInfo = I18N[lang].bands[band] || I18N[lang].bands['3-5'];

  useEffect(() => {
    setSubjects(DATA.defaultSubjects[band]);
  }, [band]);

  function makeConfig(newSeed) {
    let s = newSeed;
    if (!newSeed && seedText.trim()) {
      s = 0;
      for (const ch of seedText.trim()) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
    }
    return {
      name,
      title: title.trim() || 'Meu Livro de Aventuras',
      band,
      subjects: subjects.length ? subjects : ['mat'],
      lang,
      theme,
      totalPages,
      seed: s || Math.floor(Math.random() * 1e9),
    };
  }

  function generate(newSeed) {
    const cfg = makeConfig(newSeed);
    lastCfg.current = cfg;
    setHtml(buildBookHtml(cfg));
    setSaveState(null);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function toggleSubject(id) {
    setSubjects(cur => (cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id]));
  }

  function download() {
    if (!html) return;
    const doc = `<!DOCTYPE html><html lang="${lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><style>body{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#fff}.book{display:flex;flex-direction:column;align-items:center}</style></head><body><div class="book">${html}</div></body></html>`;
    const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = slugify(title) + '.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  async function save() {
    if (!html || !lastCfg.current) return;
    setSaving(true);
    setSaveState(null);
    try {
      const cfg = lastCfg.current;
      const res = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: cfg.title,
          readerName: cfg.name,
          band: cfg.band,
          subjects: cfg.subjects,
          lang: cfg.lang,
          theme: cfg.theme,
          totalPages: cfg.totalPages,
          seed: cfg.seed,
          html,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error');
      setSaveState({ ok: true, text: t.savedOk });
    } catch (err) {
      setSaveState({ ok: false, text: `${t.savedErr}${err.message}` });
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <header className="hero no-print">
        <span className="tag">{t.heroTag}</span>
        <h1>{t.heroTitle}</h1>
        <p>{t.heroDesc}</p>
        <nav>
          <a href="/books">{t.navSaved}</a>
        </nav>
      </header>

      <main className="container no-print">
        <section className="card">
          <h2>{t.sec1}</h2>
          <p className="sub">{t.sec1Sub}</p>
          <div className="grid">
            <div>
              <label htmlFor="sel-lang">{t.labelLang}</label>
              <select id="sel-lang" value={lang} onChange={e => setLang(e.target.value)}>
                {LANGS.map(l => (
                  <option key={l.id} value={l.id}>{l.flag} {l.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="inp-name">{t.labelName}</label>
              <input id="inp-name" type="text" placeholder={t.labelNamePh} value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="inp-title">{t.labelTitle}</label>
              <input id="inp-title" type="text" placeholder={t.labelTitlePh} value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div>
              <label htmlFor="sel-theme">{t.labelTheme}</label>
              <select id="sel-theme" value={theme} onChange={e => setTheme(e.target.value)}>
                {THEMES.map(th => (
                  <option key={th.id} value={th.id}>{th.icon} {th.id}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sel-band">{t.labelBand}</label>
              <select id="sel-band" value={band} onChange={e => setBand(e.target.value)}>
                {DATA.bands.map(b => (
                  <option key={b.id} value={b.id}>{b.icon} {I18N[lang].bands[b.id]?.label || b.id} — {I18N[lang].bands[b.id]?.stage}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sel-pages">{t.labelTotal}</label>
              <select id="sel-pages" value={totalPages} onChange={e => setTotalPages(parseInt(e.target.value, 10))}>
                {PAGE_TARGETS.map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <label>{t.labelSubjects}</label>
            <div className="chips">
              {DATA.subjects.map(s => (
                <button
                  key={s.id}
                  type="button"
                  className={`chip ${subjects.includes(s.id) ? 'on' : ''}`}
                  onClick={() => toggleSubject(s.id)}
                >
                  {s.icon} {I18N[lang].subjects[s.id] || s.name}
                </button>
              ))}
            </div>
            <p className="hint">{bandInfo?.hint}</p>
          </div>

          <div style={{ marginTop: 16 }}>
            <label htmlFor="inp-seed">
              {t.labelSeed} <span style={{ fontWeight: 400, color: 'var(--muted)' }}>{t.labelSeedHint}</span>
            </label>
            <input id="inp-seed" type="text" placeholder="Ex.: 42" style={{ maxWidth: 220 }} value={seedText} onChange={e => setSeedText(e.target.value)} />
          </div>

          <div className="actions">
            <button className="btn btn-primary" onClick={() => generate(false)}>{t.btnGenerate}</button>
            {html && (
              <>
                <button className="btn btn-ghost" onClick={() => generate(true)}>{t.btnNew}</button>
                <button className="btn btn-ghost" onClick={() => window.print()}>{t.btnPrint}</button>
                <button className="btn btn-ghost" onClick={download}>{t.btnDownload}</button>
                <button className="btn btn-primary" onClick={save} disabled={saving}>
                  {saving ? t.saving : t.btnSave}
                </button>
              </>
            )}
          </div>
          {saveState && <div className={`msg ${saveState.ok ? 'msg-ok' : 'msg-err'}`}>{saveState.text}</div>}
        </section>
      </main>

      <div id="book" className="book" dangerouslySetInnerHTML={{ __html: html || '' }} />
      {!html && (
        <main className="container no-print">
          <div className="empty">{t.empty}</div>
        </main>
      )}

      <footer className="app-foot no-print">{t.foot}</footer>
    </>
  );
}
