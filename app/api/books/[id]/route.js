import { NextResponse } from 'next/server';
import { pool, ensureSchema } from '@/lib/db.js';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    await ensureSchema();
    const { rows } = await pool.query('SELECT * FROM books WHERE id = $1', [params.id]);
    if (!rows.length) return NextResponse.json({ error: 'Livro não encontrado' }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (err) {
    return NextResponse.json({ error: 'Banco de dados indisponível: ' + err.message }, { status: 503 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await ensureSchema();
    const { rowCount } = await pool.query('DELETE FROM books WHERE id = $1', [params.id]);
    if (!rowCount) return NextResponse.json({ error: 'Livro não encontrado' }, { status: 404 });
    return NextResponse.json({ deleted: true });
  } catch (err) {
    return NextResponse.json({ error: 'Erro ao excluir: ' + err.message }, { status: 500 });
  }
}
