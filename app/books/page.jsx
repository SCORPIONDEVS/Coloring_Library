import Link from 'next/link';
import { pool, ensureSchema } from '@/lib/db.js';
import { DATA } from '@/lib/book/data.js';

export const dynamic = 'force-dynamic';

function bandLabel(id) {
  const b = DATA.bands.find(x => x.id === id);
  return b ? `${b.icon} ${b.label} — ${b.stage}` : id;
}

export default async function BooksPage() {
  let rows = [];
  let error = null;
  try {
    await ensureSchema();
    const result = await pool.query(
      'SELECT id, title, reader_name, band, lang, theme, total_pages, created_at FROM books ORDER BY created_at DESC LIMIT 100'
    );
    rows = result.rows;
  } catch (err) {
    error = err.message;
  }

  return (
    <>
      <header className="hero no-print">
        <span className="tag">🗄️ Biblioteca</span>
        <h1>📚 Livros salvos</h1>
        <p>Todos os livros gerados e salvos no banco de dados PostgreSQL.</p>
        <nav><Link href="/">✨ Criar novo livro</Link></nav>
      </header>
      <main className="container no-print">
        {error ? (
          <div className="msg msg-err">Banco de dados indisponível: {error}</div>
        ) : rows.length === 0 ? (
          <div className="empty">Nenhum livro salvo ainda. Crie um na <Link href="/">página inicial</Link> e clique em <b>🗄️ Salvar no servidor</b>.</div>
        ) : (
          <div className="saved-list">
            {rows.map(row => (
              <div key={row.id} className="saved-item">
                <div>
                  <Link href={`/books/${row.id}`}>{row.title}</Link>
                  <div className="meta">
                    {row.reader_name ? `Para ${row.reader_name} · ` : ''}
                    {bandLabel(row.band)} · {row.lang ? String(row.lang).toUpperCase() : 'PT'} · {row.theme || ''} · {row.total_pages || 24} pág. · {new Date(row.created_at).toLocaleString('pt-BR')}
                  </div>
                </div>
                <Link className="btn btn-ghost" href={`/books/${row.id}`}>Abrir</Link>
              </div>
            ))}
          </div>
        )}
      </main>
      <footer className="app-foot no-print">Lumi Livros · Next.js + Node + PostgreSQL</footer>
    </>
  );
}
