import { NextResponse } from 'next/server';
import { pool, ensureSchema } from '@/lib/db.js';
import { DATA } from '@/lib/book/data.js';
import { LANGS, THEMES } from '@/lib/book/i18n.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureSchema();
    const { rows } = await pool.query(
      'SELECT id, title, reader_name, band, subjects, lang, theme, total_pages, seed, created_at FROM books ORDER BY created_at DESC LIMIT 100'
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
    const validLangs = LANGS.map(l => l.id);
    const validThemes = THEMES.map(t => t.id);
    const errors = [];
    if (!body.title || typeof body.title !== 'string') errors.push('title é obrigatório');
    if (!validBands.includes(body.band)) errors.push('band inválida');
    if (!Array.isArray(body.subjects) || !body.subjects.length) errors.push('subjects deve ser uma lista não vazia');
    if (body.lang && !validLangs.includes(body.lang)) errors.push('lang inválido');
    if (body.theme && !validThemes.includes(body.theme)) errors.push('theme inválido');
    if (typeof body.html !== 'string' || body.html.length < 500) errors.push('html inválido');

    if (errors.length) return NextResponse.json({ error: errors.join('; ') }, { status: 400 });

    const totalPages = Math.min(80, Math.max(8, parseInt(body.totalPages, 10) || 24));

    const { rows } = await pool.query(
      `INSERT INTO books (title, reader_name, band, subjects, lang, theme, total_pages, seed, html)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
      [
        String(body.title).slice(0, 200),
        String(body.readerName || '').slice(0, 200),
        body.band,
        JSON.stringify(body.subjects),
        validLangs.includes(body.lang) ? body.lang : 'pt',
        validThemes.includes(body.theme) ? body.theme : 'aventuras',
        totalPages,
        Number(body.seed) || 0,
        body.html,
      ]
    );
    return NextResponse.json({ id: rows[0].id }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Erro ao salvar: ' + err.message }, { status: 500 });
  }
}
