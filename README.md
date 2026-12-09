# 🎨 Lumi Livros — Plataforma de Livros para Colorir & Aprender

Plataforma web (sem dependências, roda 100% no navegador) para **criar livros educacionais personalizados para colorir**, com níveis de dificuldade por faixa etária, prontos para **impressão A4** ou exportação em HTML/PDF.

## ✨ Funcionalidades

- **6 faixas etárias / níveis de dificuldade:**
  | Nível | Faixa | Etapa | Exemplos de conteúdo |
  |---|---|---|---|
  | 🧸 | **3 a 5 anos** | Pré-escola | Contar até 10, somar com desenhos, traçar números, vogais, primeiras letras, partes do corpo |
  | ✏️ | **6 a 8 anos** | 1º ao 3º ano | Somar/subtrair até 20, sequências, sílabas, rimas, ciclo da água, mini-sudoku |
  | 📚 | **9 a 10 anos** | 4º e 5º ano | Multiplicação/divisão, frações, classes de palavras, plurais, cadeia alimentar, quadrado mágico |
  | 🧪 | **12 a 14 anos** | 6º ao 9º ano | Equações, ordem das operações, inteiros, porcentagem, crase, figuras de linguagem, célula, cifra de César |
  | 🧠 | **15 a 17 anos** | Ensino Médio | Funções, quadráticas, sistemas, regência, interpretação de texto, literatura, genética, desafios de mestre |
  | 🏆 | **18 a 24 anos** | Jovem adulto | Combinatória, probabilidade, educação financeira, logaritmos, semântica, redação argumentativa, enigmas avançados |

- **4 temas selecionáveis:** Matemática 🔢 · Português & Gramática 📖 · Ciências & Mundo 🔬 · Desafios & Raciocínio 🧩
- **Desenhos para colorir gerados em SVG** (mandalas, animais, cenários, letras e números) com complexidade que acompanha o nível.
- **Livro completo gerado em segundos:** capa personalizada, página "Este livro é meu!", separadores por tema, páginas de atividades alternadas com colorir, **gabarito completo** e **diploma** final.
- **Impressão A4** otimizada (Ctrl+P → salvar em PDF) e **download do livro como HTML** autônomo.
- **Semente de geração:** a mesma semente recria exatamente o mesmo livro; botão "Nova versão" gera outra combinação.

## 🚀 Como usar

Basta abrir o `index.html` no navegador (duplo clique) ou servir a pasta:

```bash
cd plataforma-livros-colorir
python3 -m http.server 8080
# abra http://localhost:8080
```

1. Preencha o nome, o título do livro e escolha a faixa etária.
2. Marque os temas e o número de páginas por tema.
3. Clique em **✨ Gerar livro**.
4. Use **🖨️ Imprimir / Salvar em PDF** ou **💾 Baixar livro (HTML)**.

## 📁 Estrutura

```
plataforma-livros-colorir/
├── index.html          # interface + estilos (inclui CSS de impressão A4)
├── js/
│   ├── data.js         # currículo: faixas, bancos de palavras, enigmas, quizzes
│   ├── coloring.js     # geradores de desenhos para colorir em SVG
│   ├── exercises.js    # geradores de exercícios por matéria e faixa etária
│   └── app.js          # montagem do livro, gabarito, exportação
└── test/smoke.test.js  # teste automatizado (Node) de todas as faixas
```

## 🧪 Testes

```bash
node test/smoke.test.js
```

## 🛠️ Personalização

- **Novos enigmas/quizzes:** edite os bancos em `js/data.js` (`riddles`, `sciQuiz`, etc.).
- **Novos exercícios:** crie uma função `exMeuExercicio(rng, tier)` retornando `exObj(...)` e adicione-a ao gerador da faixa em `exercises.js` (`MAT_GENS`, `PORT_GENS`, `CIE_GENS`, `DES_GENS`).
- **Novos desenhos:** adicione uma função SVG em `js/coloring.js` e registre-a em `animals`/`nature` ou em `bySubject`.
