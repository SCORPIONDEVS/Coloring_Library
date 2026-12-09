import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pool, ensureSchema } from '@/lib/db.js';
import PrintButton from '@/components/PrintButton.jsx';

export const dynamic = 'force-dynamic';

export default async function SavedBookPage({ params }) {
  let row = null;
  let error = null;
  try {
    await ensureSchema();
    const { rows } = await pool.query('SELECT * FROM books WHERE id = $1', [params.id]);
    row = rows[0] || null;
  } catch (err) {
    error = err.message;
  }
  if (error) {
    return (
      <main className="container no-print">
        <div className="msg msg-err">Banco de dados indisponível: {error}</div>
        <Link className="btn btn-ghost" href="/books">← Voltar</Link>
      </main>
    );
  }
  if (!row) notFound();

  return (
    <>
      <div className="container no-print" style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <Link className="btn btn-ghost" href="/books">← Biblioteca</Link>
        <strong>{row.title}</strong>
        <span style={{ color: 'var(--muted)', fontSize: 13 }}>
          {row.reader_name ? `Para ${row.reader_name} · ` : ''}nível {row.band} · semente {row.seed}
        </span>
        <span style={{ flex: 1 }} />
        <PrintButton />
      </div>
      <div className="book" dangerouslySetInnerHTML={{ __html: row.html }} />
      <footer className="app-foot no-print">Lumi Livros · livro #{row.id} salvo em {new Date(row.created_at).toLocaleString('pt-BR')}</footer>
    </>
  );
}
