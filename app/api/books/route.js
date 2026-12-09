import { NextResponse } from 'next/server';
import { pool, ensureSchema } from '@/lib/db.js';
import { DATA } from '@/lib/book/data.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureSchema();
    const { rows } = await pool.query(
      'SELECT id, title, reader_name, band, subjects, pages_per_subject, seed, created_at FROM books ORDER BY created_at DESC LIMIT 100'
    );
    return NextResponse.json(rows);
  } catch (err) {
    return NextResponse.json({ error: 'Banco de dados indisponível: ' + err.message }, { status: 503 });
  }
}

export async function POST(request) {
  try {
    await ensureSchema();
    const body = await request.json();
    const validBands = DATA.bands.map(b => b.id);
    const errors = [];
    if (!body.title || typeof body.title !== 'string') errors.push('title é obrigatório');
    if (!validBands.includes(body.band)) errors.push('band inválida');
    if (!Array.isArray(body.subjects) || !body.subjects.length) errors.push('subjects deve ser uma lista não vazia');
    if (typeof body.html !== 'string' || body.html.length < 500) errors.push('html inválido');

    if (errors.length) return NextResponse.json({ error: errors.join('; ') }, { status: 400 });

    const { rows } = await pool.query(
      `INSERT INTO books (title, reader_name, band, subjects, pages_per_subject, seed, html)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
      [
        String(body.title).slice(0, 200),
        String(body.readerName || '').slice(0, 200),
        body.band,
        JSON.stringify(body.subjects),
        Math.min(6, Math.max(1, parseInt(body.pagesPerSubject, 10) || 3)),
        Number(body.seed) || 0,
        body.html,
      ]
    );
    return NextResponse.json({ id: rows[0].id }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Erro ao salvar: ' + err.message }, { status: 500 });
  }
}
