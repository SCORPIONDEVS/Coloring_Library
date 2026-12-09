-- Lumi Livros — esquema inicial do PostgreSQL
CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  reader_name TEXT DEFAULT '',
  band TEXT NOT NULL,
  subjects JSONB NOT NULL DEFAULT '[]',
  pages_per_subject INT NOT NULL DEFAULT 3,
  seed BIGINT NOT NULL DEFAULT 0,
  html TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'pt',
  theme TEXT NOT NULL DEFAULT 'aventuras',
  total_pages INT NOT NULL DEFAULT 24,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_books_created_at ON books (created_at DESC);
