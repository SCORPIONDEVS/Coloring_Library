import './globals.css';

export const metadata = {
  title: 'Lumi Livros — Livros para Colorir & Aprender',
  description: 'Plataforma para criar livros educacionais para colorir, com níveis por faixa etária (3–10 anos e desafios de 12–24 anos).',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
