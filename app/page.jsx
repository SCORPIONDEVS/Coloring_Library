'use client';

import { useEffect, useRef, useState } from 'react';
import { DATA } from '@/lib/book/data.js';
import { buildBookHtml, slugify } from '@/lib/book/book.js';

export default function HomePage() {
  const [name, setName] = useState('');
  const [title, setTitle] = useState('Meu Livro de Aventuras');
  const [band, setBand] = useState(DATA.bands[0].id);
  const [subjects, setSubjects] = useState(DATA.defaultSubjects[DATA.bands[0].id]);
  const [pagesPerSubject, setPagesPerSubject] = useState(3);
  const [seedText, setSeedText] = useState('');
  const [html, setHtml] = useState(null);
  const [saveState, setSaveState] = useState(null);
  const [saving, setSaving] = useState(false);
  const lastCfg = useRef(null);

  const bandObj = DATA.bands.find(b => b.id === band);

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
      title,
      band,
      subjects: subjects.length ? subjects : ['mat'],
      pagesPerSubject,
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
    const doc = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><style>body{margin:0;font-family:'Segoe UI',Arial,sans-serif;background:#fff}.book{display:flex;flex-direction:column;align-items:center}</style></head><body><div class="book">${html}</div></body></html>`;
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
          pagesPerSubject: cfg.pagesPerSubject,
          seed: cfg.seed,
          html,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Falha ao salvar');
      setSaveState({ ok: true, text: `Livro salvo! Veja em /books/${data.id} ou na lista de livros salvos.` });
    } catch (err) {
      setSaveState({ ok: false, text: `Erro ao salvar: ${err.message}` });
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <header className="hero no-print">
        <span className="tag">🎨 Criação · Impressão · Banco de dados · Gabarito incluso</span>
        <h1>Lumi Livros — Livros para Colorir &amp; Aprender</h1>
        <p>
          Monte em segundos um livro educacional personalizado: páginas para colorir + atividades de Matemática,
          Português, Ciências e Desafios, com níveis por faixa etária — de 3 a 10 anos e desafios avançados de 12 a 24 anos.
        </p>
        <nav>
          <a href="/books">📚 Livros salvos</a>
        </nav>
      </header>

      <main className="container no-print">
        <section className="card">
          <h2>1 · Personalize o livro</h2>
          <p className="sub">Escolha o nível, os temas e o tamanho — depois gere, imprima e salve no banco.</p>
          <div className="grid">
            <div>
              <label htmlFor="inp-name">Nome de quem vai usar o livro</label>
              <input id="inp-name" type="text" placeholder="Ex.: Maria, Pedro, você…" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="inp-title">Título do livro</label>
              <input id="inp-title" type="text" value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div>
              <label htmlFor="sel-band">Faixa etária / nível</label>
              <select id="sel-band" value={band} onChange={e => setBand(e.target.value)}>
                {DATA.bands.map(b => (
                  <option key={b.id} value={b.id}>{b.icon} {b.label} — {b.stage}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sel-pages">Páginas de atividades por tema</label>
              <select id="sel-pages" value={pagesPerSubject} onChange={e => setPagesPerSubject(parseInt(e.target.value, 10))}>
                <option value="2">2 (livro rápido)</option>
                <option value="3">3 (equilibrado)</option>
                <option value="4">4 (completo)</option>
                <option value="5">5 (maratona)</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <label>Temas do livro</label>
            <div className="chips">
              {DATA.subjects.map(s => (
                <button
                  key={s.id}
                  type="button"
                  className={`chip ${subjects.includes(s.id) ? 'on' : ''}`}
                  onClick={() => toggleSubject(s.id)}
                >
                  {s.icon} {s.name}
                </button>
              ))}
            </div>
            <p className="hint">{bandObj?.hint}</p>
          </div>

          <div style={{ marginTop: 16 }}>
            <label htmlFor="inp-seed">
              Semente de geração <span style={{ fontWeight: 400, color: 'var(--muted)' }}>(opcional — a mesma semente recria exatamente o mesmo livro)</span>
            </label>
            <input id="inp-seed" type="text" placeholder="Ex.: 42" style={{ maxWidth: 220 }} value={seedText} onChange={e => setSeedText(e.target.value)} />
          </div>

          <div className="actions">
            <button className="btn btn-primary" onClick={() => generate(false)}>✨ Gerar livro</button>
            {html && (
              <>
                <button className="btn btn-ghost" onClick={() => generate(true)}>🎲 Nova versão</button>
                <button className="btn btn-ghost" onClick={() => window.print()}>🖨️ Imprimir / Salvar em PDF</button>
                <button className="btn btn-ghost" onClick={download}>💾 Baixar livro (HTML)</button>
                <button className="btn btn-primary" onClick={save} disabled={saving}>
                  {saving ? '⏳ Salvando…' : '🗄️ Salvar no servidor'}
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
          <div className="empty">Configure acima e clique em <b>✨ Gerar livro</b> — a pré-visualização das páginas aparece aqui.</div>
        </main>
      )}

      <footer className="app-foot no-print">Lumi Livros · Next.js + Node + PostgreSQL · pronto para impressão A4</footer>
    </>
  );
}
