# 🎨 Lumi Livros — Livros para Colorir & Aprender

Plataforma **full-stack** para criar livros educacionais personalizados para colorir, com níveis de dificuldade por faixa etária, prontos para impressão A4 — com **Next.js (React)**, **API Node.js**, **PostgreSQL** e **Docker**.

## ✨ Funcionalidades

- **6 faixas etárias / níveis de dificuldade:**
  | Nível | Faixa | Etapa | Exemplos de conteúdo |
  |---|---|---|---|
  | 🧸 | **3 a 5 anos** | Pré-escola | Contar até 10, somar com desenhos, traçar números, vogais, primeiras letras |
  | ✏️ | **6 a 8 anos** | 1º ao 3º ano | Somar/subtrair até 20, sequências, sílabas, rimas, ciclo da água, mini-sudoku |
  | 📚 | **9 a 10 anos** | 4º e 5º ano | Multiplicação/divisão, frações, classes de palavras, plurais, cadeia alimentar |
  | 🧪 | **12 a 14 anos** | 6º ao 9º ano | Equações, ordem das operações, porcentagem, crase, figuras de linguagem, célula, cifra de César |
  | 🧠 | **15 a 17 anos** | Ensino Médio | Funções, quadráticas, regência, interpretação de texto, literatura, genética, desafios de mestre |
  | 🏆 | **18 a 24 anos** | Jovem adulto | Combinatória, probabilidade, finanças, logaritmos, semântica, redação ENEM, enigmas avançados |

- **4 matérias selecionáveis:** Matemática 🔢 · Português & Gramática 📖 · Ciências & Mundo 🔬 · Desafios & Raciocínio 🧩
- **3 idiomas do livro:** Português 🇧🇷 · English 🇺🇸 · Español 🇪🇸 — capas, instruções, enigmas e gabarito traduzidos
- **10 temas de atividades:** 🌈 Aventuras · 🚀 Espaço · 🚜 Fazenda · 🌊 Oceano · 🦖 Dinos · 🌳 Floresta · 🌷 Jardim · 🎉 Festa · ⚽ Esportes · 🚗 Transporte — emojis, palavras e desenhos temáticos em todos os exercícios; **o desenho central da capa também muda conforme o tema**
- **Quantidade de páginas configurável:** 12 a 60 páginas, distribuídas automaticamente entre as matérias (capa, introdução, gabarito e diploma incluídos)
- **Desenhos para colorir em SVG** (mandalas, animais, cenários, letras e números) com complexidade por nível e arte ligada ao tema
- **Livro completo:** capa personalizada, separadores por tema, atividades alternadas com colorir, **gabarito** e **diploma**
- **Banco de dados PostgreSQL:** salve livros gerados e reabra depois pela biblioteca (`/books`)
- **API REST:** `GET/POST /api/books`, `GET/DELETE /api/books/:id`
- **Impressão A4** otimizada e **download do livro como HTML**
- **Semente de geração reproduzível:** a mesma semente recria exatamente o mesmo livro

## 🐳 Rodando com Docker (recomendado)

Pré-requisito: Docker (com Compose).

```bash
cp .env.example .env       # opcional — padrões já funcionam
docker compose up --build
```

Abra **http://localhost:3000** — o PostgreSQL sobe junto, com esquema criado automaticamente (`db/init.sql`) e volume persistente (`dbdata`).

Comandos úteis:

```bash
docker compose logs -f app     # logs da aplicação
docker compose down            # parar (dados persistem no volume)
docker compose down -v         # parar e apagar os dados
```

## 💻 Rodando sem Docker (desenvolvimento)

Pré-requisitos: Node.js 18+ e um PostgreSQL acessível.

```bash
npm install
cp .env.example .env           # ajuste o DATABASE_URL se necessário
npm run dev                    # http://localhost:3000
```

O esquema (`CREATE TABLE IF NOT EXISTS`) é aplicado automaticamente na primeira consulta.

## 🗂️ Estrutura

```
├── app/
│   ├── page.jsx                  # criador de livros (gerar, imprimir, baixar, salvar)
│   ├── layout.jsx                # layout raiz
│   ├── globals.css               # estilos do app + páginas A4 do livro
│   ├── books/page.jsx            # biblioteca de livros salvos
│   ├── books/[id]/page.jsx       # visualizar livro salvo + imprimir
│   └── api/books/…               # API REST (Next route handlers, Node runtime)
├── components/PrintButton.jsx
├── lib/
│   ├── book/data.js              # faixas etárias, matérias e temas de conteúdo
│   ├── book/i18n.js              # idiomas (pt/en/es), 10 temas e todo o conteúdo traduzido
│   ├── book/coloring.js          # geradores de desenhos SVG para colorir
│   ├── book/exercises.js         # geradores de exercícios por matéria e nível
│   ├── book/book.js              # montagem do livro (capa → gabarito → diploma)
│   └── db.js                     # pool pg + ensureSchema
├── db/init.sql                   # esquema inicial do PostgreSQL
├── test/smoke.test.js            # teste automatizado (Node)
├── Dockerfile                    # build multi-stage (node:20-alpine)
└── docker-compose.yml            # app + postgres:16 + volume + healthcheck
```

## 🧪 Testes

```bash
npm test
```

Valida geração de livros nas 6 faixas etárias × 3 idiomas, os 10 temas, a contagem exata de páginas, as 648 combinações de geradores e a reprodutibilidade por semente.

## 🛠️ Personalização

- **Novos enigmas/quizzes/palavras:** edite os bancos por idioma em `lib/book/i18n.js` (+ `i18n-en.js`, `i18n-es.js`)
- **Novos exercícios:** crie `exMeuExercicio(rng, tier)` retornando `exObj(...)` e registre-a na faixa em `lib/book/exercises.js` (`MAT_GENS`, `buildPortGens`, `CIE_GENS`, `DES_GENS`)
- **Novos temas:** adicione uma entrada em `THEMES` (`lib/book/i18n.js`) com itens `[emoji, pt, en, es]` e a lista `art` (nomes de desenhos: `cat`, `rocket`, `flower`, `scenery`, …)
- **Novos desenhos:** adicione uma função SVG em `lib/book/coloring.js` e registre em `animals`/`nature` ou em `bySubject`
- **Variáveis de ambiente:** veja `.env.example` (`DATABASE_URL`, `POSTGRES_*`, `APP_PORT`)
