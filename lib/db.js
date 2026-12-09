import pg from 'pg';

const { Pool } = pg;

const connectionString =
  process.env.DATABASE_URL || 'postgres://lumi:lumi@localhost:5432/lumilivros';

export const pool = new Pool({ connectionString });

let schemaReady = null;

export function ensureSchema() {
  if (!schemaReady) {
    schemaReady = pool.query(`
      CREATE TABLE IF NOT EXISTS books (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        reader_name TEXT DEFAULT '',
        band TEXT NOT NULL,
        subjects JSONB NOT NULL DEFAULT '[]',
        pages_per_subject INT NOT NULL DEFAULT 3,
        seed BIGINT NOT NULL DEFAULT 0,
        html TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now()
      );
      ALTER TABLE books ADD COLUMN IF NOT EXISTS lang TEXT NOT NULL DEFAULT 'pt';
      ALTER TABLE books ADD COLUMN IF NOT EXISTS theme TEXT NOT NULL DEFAULT 'aventuras';
      ALTER TABLE books ADD COLUMN IF NOT EXISTS total_pages INT NOT NULL DEFAULT 24;
    `).catch(err => {
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}
