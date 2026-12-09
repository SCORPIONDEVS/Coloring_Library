/* Lumi Livros — banco de dados pedagógico por faixa etária */
const DATA = {
  bands: [
    { id: '3-5',   label: '3 a 5 anos',  stage: 'Pré-Escola',      icon: '🧸', tier: 0, hint: 'Contar até 10, vogais, primeiras letras, desenhos de contornos grossos.' },
    { id: '6-8',   label: '6 a 8 anos',  stage: '1º ao 3º ano',    icon: '✏️', tier: 1, hint: 'Adição e subtração, sílabas, rimas e ciências do dia a dia.' },
    { id: '9-10',  label: '9 a 10 anos', stage: '4º e 5º ano',     icon: '📚', tier: 2, hint: 'Multiplicação, frações, classes de palavras e cadeia alimentar.' },
    { id: '12-14', label: '12 a 14 anos', stage: '6º ao 9º ano',   icon: '🧪', tier: 3, hint: 'Equações, crase, figuras de linguagem, célula e desafios de lógica.' },
    { id: '15-17', label: '15 a 17 anos', stage: 'Ensino Médio',   icon: '🧠', tier: 4, hint: 'Funções e quadráticas, regência, genética, redação e enigmas avançados.' },
    { id: '18-24', label: '18 a 24 anos', stage: 'Jovem Adulto',   icon: '🏆', tier: 5, hint: 'Probabilidade, finanças, semântica, redação argumentativa e desafios de mestre.' },
  ],
  subjects: [
    { id: 'mat',  name: 'Matemática',            icon: '🔢', badge: 'sub-mat' },
    { id: 'port', name: 'Português & Gramática', icon: '📖', badge: 'sub-port' },
    { id: 'cie',  name: 'Ciências & Mundo',      icon: '🔬', badge: 'sub-cie' },
    { id: 'des',  name: 'Desafios & Raciocínio', icon: '🧩', badge: 'sub-des' },
  ],
  defaultSubjects: {
    '3-5': ['mat', 'port', 'cie'],
    '6-8': ['mat', 'port', 'cie'],
    '9-10': ['mat', 'port', 'cie', 'des'],
    '12-14': ['mat', 'port', 'cie', 'des'],
    '15-17': ['mat', 'port', 'cie', 'des'],
    '18-24': ['mat', 'port', 'cie', 'des'],
  },

  animals: [
    { e: '🐶', w: 'cachorro' }, { e: '🐱', w: 'gato' }, { e: '🐘', w: 'elefante' },
    { e: '🦁', w: 'leão' }, { e: '🐸', w: 'sapo' }, { e: '🐢', w: 'tartaruga' },
    { e: '🦉', w: 'coruja' }, { e: '🐝', w: 'abelha' }, { e: '🐬', w: 'golfinho' },
  ],
  fruits: [
    { e: '🍎', w: 'maçã' }, { e: '🍌', w: 'banana' }, { e: '🍇', w: 'uva' },
    { e: '🍓', w: 'morango' }, { e: '🍍', w: 'abacaxi' }, { e: '🍉', w: 'melancia' },
    { e: '🍐', w: 'pera' }, { e: '🍊', w: 'laranja' },
  ],
  things: [
    { e: '⭐', w: 'estrela' }, { e: '🚗', w: 'carro' }, { e: '🏠', w: 'casa' },
    { e: '🌳', w: 'árvore' }, { e: '🌸', w: 'flor' }, { e: '☁️', w: 'nuvem' },
    { e: '🚀', w: 'foguete' }, { e: '🎈', w: 'balão' }, { e: '⛵', w: 'barco' },
  ],
  names: ['Ana', 'Bia', 'Caio', 'Dudu', 'Eva', 'Fábio', 'Gabi', 'Hugo', 'Ivo', 'Lia', 'Nina', 'Otto'],

  /* palavras para sílabas: [palavra, separação, nº de sílabas] */
  syllableWords: [
    ['bola', 'bo-la', 2], ['gato', 'ga-to', 2], ['urso', 'ur-so', 2], ['flor', 'flor', 1],
    ['leão', 'le-ão', 2], ['cadeira', 'ca-dei-ra', 3], ['cachorro', 'ca-cho-rro', 3],
    ['banana', 'ba-na-na', 3], ['pipoca', 'pi-po-ca', 3], ['sapato', 'sa-pa-to', 3],
    ['borboleta', 'bor-bo-le-ta', 4], ['elefante', 'e-le-fan-te', 4],
    ['gelatina', 'ge-la-ti-na', 4], ['biblioteca', 'bi-blio-te-ca', 4],
  ],

  /* palavras com uma letra oculta: [exibição, letra que falta, emoji] */
  hiddenLetterWords: [
    ['ga_o', 't', '🐱'], ['bo_a', 'l', '⚽'], ['ca_a', 's', '🏠'], ['fl_re', 'o', '🌸'],
    ['li_ro', 'v', '📚'], ['me_a', 's', '🪑'], ['pa_to', 'i', '🦆'], ['z_oo', 'o', '🦓'],
    ['ne_ve', 'v', '❄️'], ['sole', 'l', '☀️'],
  ],

  rhymeBank: [
    ['pato', ['gato', 'bola', 'carro'], 'gato'],
    ['flor', ['colher', 'dor', 'mar'], 'dor'],
    ['bola', ['escola', 'mesa', 'nuvem'], 'escola'],
    ['mão', ['pão', 'pé', 'dedo'], 'pão'],
    ['casa', ['massa', 'parede', 'janela'], 'massa'],
    ['coração', ['limão', 'leão', 'caneta'], 'leão'],
    ['verão', ['chão', 'inverno', 'sol'], 'chão'],
    ['apelido', ['ouvido', 'nome', 'família'], 'ouvido'],
  ],

  pluralBank: [
    ['pão', 'pães'], ['animal', 'animais'], ['cidadão', 'cidadãos'], ['lápis', 'lápis'],
    ['flor', 'flores'], ['coração', 'corações'], ['qualquer', 'quaisquer'], ['cão', 'cães'],
  ],

  synonymBank: [
    ['feliz', 'contente', 'triste'], ['grande', 'enorme', 'pequeno'],
    ['rápido', 'veloz', 'lento'], ['bonito', 'belo', 'feio'],
    ['esperto', 'astuto', 'bobo'], ['começo', 'início', 'fim'],
  ],

  punctuationBank: [
    ['você vem amanhã', 'Você vem amanhã?'],
    ['que dia bonito', 'Que dia bonito!'],
    ['onde está meu livro', 'Onde está meu livro?'],
    ['comprei maçãs peras e uvas', 'Comprei maçãs, peras e uvas.'],
    ['cuidado com o degrau', 'Cuidado com o degrau!'],
    ['ana pediu suco mas não bebeu', 'Ana pediu suco, mas não bebeu.'],
  ],

  craseBank: [
    ['Vou ___ escola agora.', 'à'], ['Cheguei ___ uma hora exata.', 'à'],
    ['Fui ___ festa ontem.', 'à'], ['Começou ___ chover.', 'a'],
    ['Refiro-me ___ ele sempre.', 'a'], ['Entreguei o relatório ___ diretora.', 'à'],
  ],

  figureBank: [
    ['Seus olhos são duas estrelas.', 'metáfora'],
    ['Chorei um rio de lágrimas.', 'hipérbole'],
    ['O vento sussurrou segredos na floresta.', 'personificação'],
    ['Estava frio como gelo.', 'comparação'],
    ['Já te disse um milhão de vezes!', 'hipérbole'],
    ['A vida é um palco.', 'metáfora'],
    ['Meu relógio me acordou às seis.', 'personificação'],
  ],
  figureOptions: ['metáfora', 'hipérbole', 'personificação', 'comparação'],

  concordanciaBank: [
    ['Fazem dois anos que não o vejo.', 'Faz dois anos que não o vejo.'],
    ['Houveram problemas na reunião.', 'Houve problemas na reunião.'],
    ['Existe várias soluções possíveis.', 'Existem várias soluções possíveis.'],
    ['Faltou muitos alunos hoje.', 'Faltaram muitos alunos hoje.'],
    ['Bateu dez horas no relógio.', 'Bateram dez horas no relógio.'],
  ],

  regenciaBank: [
    ['Assistir ___ filme (ver, com preposição)', 'ao'],
    ['Obedecer ___ pais', 'aos'],
    ['Visar ___ sucesso', 'ao'],
    ['Namorar ___ namorada (verbo sem preposição)', 'a'],
    ['Pagar ___ motorista (pessoa)', 'ao'],
    ['Chegar ___ casa', 'a'],
  ],

  interpretacaoTexts: [
    {
      title: 'A fonte',
      text: 'No sertão, a água era mais valiosa que o ouro. Dona Lídia caminhava quatro quilômetros todos os dias para buscar água na única fonte que não havia secado. Cansada, mas firme, dizia: "Enquanto eu tiver forças, ninguém da vila ficará sem beber." Com o tempo, os vizinhos passaram a ajudá-la, e o caminho difícil virou uma trilha de encontros e conversas.',
      questions: [
        ['Qual é a ideia central do texto?', ['A riqueza do ouro no sertão', 'A solidariedade construída em torno da água', 'A história de uma fonte famosa', 'As dificuldades do transporte rural'], 1],
        ['A expressão "trilha de encontros" sugere que:', ['O caminho foi asfaltado', 'A caminhada aproximou as pessoas', 'A fonte ficava longe', 'Lídia vendia água aos vizinhos'], 1],
        ['A palavra "firme" caracteriza Dona Lídia como:', ['Teimosa e orgulhosa', 'Determinada e generosa', 'Rica e poderosa', 'Cansada e triste'], 1],
      ],
    },
    {
      title: 'O relógio do avô',
      text: 'O relógio do avô vivia atrasando sete minutos por dia, e ninguém conseguia consertá-lo. Em vez de brigar com o tempo, o avô ajustava-o todas as manhãs, com paciência de relojoeiro, dizendo que "algumas coisas não se corrigem de uma vez — se corrigem todo dia". Décadas depois, o neto entendeu que a frase servia para muito mais que relógios.',
      questions: [
        ['O ensinamento do avô resume-se a:', ['Relógios antigos valem muito', 'Constância vence a pressa', 'Nunca conserte nada', 'O tempo sempre atrapalha'], 1],
        ['"Brigar com o tempo" é um uso:', ['Denotativo, literal', 'Conotativo, figurado', 'Técnico-científico', 'Regional'], 1],
        ['A estrutura do texto termina com:', ['Uma ordem', 'Uma generalização da lição', 'Um diálogo direto', 'Uma descrição física'], 1],
      ],
    },
  ],

  literaturaBank: [
    ['Quem escreveu "Dom Casmurro"?', ['Machado de Assis', 'José de Alencar', 'Graciliano Ramos', 'Jorge Amado'], 0],
    ['"O Cortiço", de Aluísio Azevedo, pertence a qual escola?', ['Romantismo', 'Naturalismo', 'Modernismo', 'Barroco'], 1],
    ['A Semana de Arte Moderna ocorreu em:', ['1889', '1908', '1922', '1945'], 2],
    ['Quem escreveu "Vidas Secas"?', ['Rachel de Queiroz', 'Érico Veríssimo', 'Graciliano Ramos', 'Lima Barreto'], 2],
    ['"Os Lusíadas" foi escrito por:', ['Camões', 'Fernando Pessoa', 'Gil Vicente', 'Bocage'], 0],
    ['"Capitães da Areia" é obra de:', ['Jorge Amado', 'Machado de Assis', 'Clarice Lispector', 'Cecília Meireles'], 0],
  ],

  cohesionBank: [
    ['O projeto falhou; ____, a equipe aprendeu muito.', ['portanto', 'entretanto', 'porque', 'além disso'], 1],
    ['Não comparei à prova; ____, estudei demais.', ['apesar de', 'embora', 'na verdade', 'logo'], 2],
    ['Estudou muito; ____, passou no vestibular.', ['porém', 'consequentemente', 'embora', 'contudo'], 1],
    ['____ chovesse, a partida seria mantida.', ['Caso', 'Porque', 'Já que', 'Visto que'], 0],
    ['O relatório era claro; ____, o gestor o aprovou.', ['assim sendo', 'no entanto', 'posto que', 'ainda assim'], 0],
    ['____ as objeções, seguiremos o plano.', ['Sempre que', 'Não obstante', 'Porquanto', 'Uma vez que'], 1],
  ],

  semanticBank: [
    ['Em "quebrou o silêncio", a palavra está em sentido:', ['denotativo', 'conotativo', 'técnico', 'próprio'], 1],
    ['"Vi o homem com binóculos" é um exemplo de frase:', ['ambígua', 'inteiramente correta', 'crioula', 'hiperbática'], 0],
    ['Corrigindo a ambiguidade, a melhor versão é:', ['Vi, com binóculos, o homem', 'Vi o homem que usava binóculos', 'Os binóculos viram o homem', 'O homem viu os binóculos'], 1],
    ['Pleonasmo vicioso está em:', ['subir para cima', 'entrar em casa', 'falar a verdade', 'sair do quarto'], 0],
    ['"Emprestar" e "ceder" não são trocáveis sempre; a diferença envolve:', ['tempo verbal', 'direção da ação', 'registro formal', 'região do país'], 1],
  ],

  essayPrompts: [
    'O impacto das redes sociais na formação da opinião pública: como equilibrar liberdade de expressão e combate à desinformação?',
    'Trabalho remoto e qualidade de vida: quais os limites entre flexibilidade e invasão da vida privada?',
    'Inteligência artificial no cotidiano: como preparar a sociedade para as transformações do trabalho?',
    'Cuidado ambiental como prática cotidiana: de que forma pequenos hábitos individuais produzem mudanças coletivas?',
    'Saúde mental dos jovens: qual o papel da escola, da família e das políticas públicas?',
  ],
  essayChecklist: [
    'Introdução com contextualização e tese clara',
    '2 parágrafos de desenvolvimento com repertório legitimado',
    'Argumentação com causa, consequência e exemplo',
    'Proposta de intervenção completa (agente, ação, meio, fim, detalhamento)',
    'Conclusão amarrada à tese, sem repetição mecânica',
  ],

  /* ===== Ciências ===== */
  sciQuiz: {
    '3-5': [
      ['Onde o peixe vive?', ['Na água', 'Na árvore', 'No céu', 'Embaixo da terra'], 0],
      ['O que usamos para ouvir?', ['Os olhos', 'As orelhas', 'Os pés', 'O nariz'], 1],
      ['Quantos dedos tem uma mão?', ['3', '4', '5', '6'], 2],
      ['O que a galinha dá para nós?', ['Leite', 'Ovos', 'Mel', 'Lã'], 1],
      ['Quem faz mel para nós?', ['A abelha', 'O gato', 'O peixe', 'O pato'], 0],
      ['O que precisamos para ficar forte e crescer?', ['Brincar e comer bem', 'Dormir só de dia', 'Ver TV', 'Comer só doce'], 0],
    ],
    '6-8': [
      ['Qual planeta nós moramos?', ['Marte', 'Terra', 'Vênus', 'Júpiter'], 1],
      ['Qual é o planeta vermelho?', ['Marte', 'Saturno', 'Mercúrio', 'Netuno'], 0],
      ['O que uma planta precisa para viver?', ['Sol, água e terra', 'Só areia', 'Sombra total', 'Refrigerante'], 0],
      ['O que acontece com a água no congelador?', ['Vira gelo', 'Vira vapor', 'Desaparece', 'Vira sal'], 0],
      ['Qual animal põe ovos?', ['A galinha', 'O cachorro', 'O gato', 'O cavalo'], 0],
      ['A água da chuva vem de:', ['Nuvens', 'Poços', 'Torneiras', 'Vulcões'], 0],
    ],
    '9-10': [
      ['O gelo é água em qual estado?', ['Sólido', 'Líquido', 'Gasoso', 'Plasma'], 0],
      ['Na cadeia alimentar, as plantas são:', ['Produtoras', 'Consumidoras', 'Decompositoras', 'Predadoras'], 0],
      ['Qual órgão bombeia o sangue?', ['O pulmão', 'O coração', 'O fígado', 'O estômago'], 1],
      ['A respiração nos pulmões serve para:', ['Captar oxigênio', 'Digerir comida', 'Bombear sangue', 'Produzir bile'], 0],
      ['Fotossíntese é quando a planta:', ['Produz alimento com luz', 'Dorme à noite', 'Perde folhas', 'Bebe água da chuva'], 0],
      ['Qual NÃO é estado da matéria?', ['Sólido', 'Líquido', 'Gasoso', 'Molhado'], 3],
    ],
    '12-14': [
      ['A "usina de energia" da célula é:', ['A mitocôndria', 'O núcleo', 'O ribossomo', 'A vacúolo'], 0],
      ['Onde fica o DNA da célula?', ['No núcleo', 'Na membrana', 'No citoplasma livre', 'No lisossomo'], 0],
      ['A unidade de força no SI é:', ['Joule (J)', 'Newton (N)', 'Watt (W)', 'Pascal (Pa)'], 1],
      ['O símbolo químico do ferro é:', ['Fe', 'Fr', 'F', 'Fo'], 0],
      ['A fórmula da água é:', ['CO₂', 'H₂O', 'O₂', 'NaCl'], 1],
      ['Fotossíntese ocorre principalmente no:', ['Cloroplasto', 'Núcleo', 'Mitocôndria', 'Ribossomo'], 0],
    ],
    '15-17': [
      ['No cruzamento Aa × Aa, a proporção de aa é:', ['100%', '75%', '50%', '25%'], 3],
      ['As bases do DNA pareiam:', ['A-T e C-G', 'A-C e T-G', 'A-G e C-T', 'Todas entre si'], 0],
      ['"A toda ação corresponde uma reação" é a:', ['1ª lei de Newton', '2ª lei de Newton', '3ª lei de Newton', 'Lei de Ohm'], 2],
      ['F = m · a expressa:', ['1ª lei de Newton', '2ª lei de Newton', '3ª lei de Newton', 'Lei de Hooke'], 1],
      ['A molécula orgânica com grupo —OH é um:', ['álcool', 'ácido', 'éter', 'aldeído'], 0],
      ['A união de gametas na reprodução sexuada gera célula:', ['haploide (n)', 'diploide (2n)', 'tetraploide', 'sem núcleo'], 1],
    ],
    '18-24': [
      ['A entropia de um sistema isolado tende a:', ['Aumentar', 'Diminuir', 'Permanecer sempre igual', 'Zerar'], 0],
      ['O zero absoluto equivale aproximadamente a:', ['0 °C', '−273 °C', '−100 °C', '273 K'], 1],
      ['A mediana do conjunto {2, 4, 4, 7, 9} é:', ['4', '4,4', '7', '2'], 0],
      ['Um viés de seleção na amostra compromete principalmente a:', ['validade externa', 'estética', 'coleta de dados', 'apresentação'], 0],
      ['A radioatividade foi descoberta por:', ['Marie Curie', 'Isaac Newton', 'Charles Darwin', 'Gregor Mendel'], 0],
      ['A seleção natural foi proposta por:', ['Darwin e Wallace', 'Mendel', 'Pasteur', 'Kepler'], 0],
    ],
  },

  /* ===== Desafios / enigmas por nível ===== */
  riddles: {
    0: [
      ['Que animal faz "miau"?', 'o gato'],
      ['Que fruta amarela o macaco adora?', 'a banana'],
      ['O que brilha no céu durante o dia?', 'o sol'],
      ['O que usamos para cortar papel?', 'a tesoura'],
      ['Quantas rodas tem um triciclo?', '3'],
      ['Que animal põe ovos e faz "có có có"?', 'a galinha'],
    ],
    1: [
      ['Tenho cidades sem casas e montanhas sem árvores. O que sou?', 'o mapa'],
      ['Fica maior quanto mais você tira dele. O que é?', 'o buraco'],
      ['Ando com você de dia e desapareço à noite. Sou?', 'a sombra'],
      ['Tenho pescoço, mas não tenho cabeça. O que sou?', 'a garrafa'],
      ['Tenho dentes, mas não mordo. O que sou?', 'o pente'],
      ['Tenho pernas, mas não ando. O que sou?', 'a mesa (ou a cadeira)'],
    ],
    2: [
      ['Se você me conta, deixo de existir. Sou?', 'o segredo'],
      ['Quanto mais seca, mais molhada deixa o que toca. O que é?', 'a toalha'],
      ['Atravessa o vidro sem quebrá-lo. O que é?', 'a luz'],
      ['Sou cheio de buracos, mas seguro água. Sou?', 'a esponja'],
      ['O que pesa mais: 1 kg de algodão ou 1 kg de ferro?', 'pesam igual'],
      ['Ando sempre à sua frente e não posso ser vista. Sou?', 'o futuro'],
    ],
    3: [
      ['Um tijolo pesa 1 kg mais meio tijolo. Quanto pesa o tijolo?', '2 kg'],
      ['5 máquinas fazem 5 peças em 5 minutos. Quanto tempo 100 máquinas levam para 100 peças?', '5 minutos'],
      ['Um morcego e uma bola custam R$ 1,10. O morcego custa R$ 1,00 a mais que a bola. Quanto custa a bola?', 'R$ 0,05'],
      ['Dois pais e dois filhos pescaram um peixe cada; no total, 3 peixes. Como?', 'eram avô, pai e filho'],
      ['Quantas vezes é possível subtrair 5 de 25?', 'uma vez (depois não é mais 25)'],
      ['O que sobe e desce sem sair do lugar?', 'a escada'],
    ],
    4: [
      ['3 interruptores, 1 lâmpada na sala fechada. Como descobrir o interruptor certo com UMA visita?', 'liga o 1º por minutos, desliga, liga o 2º: acesa = 2º; apagada quente = 1º; fria = 3º'],
      ['Um sino bate a cada 2 s. Quanto tempo leva para dar 10 badaladas?', '18 segundos (9 intervalos)'],
      ['Em uma corrida você ultrapassa o 2º colocado. Em que posição fica?', '2º lugar'],
      ['O pai de João tem 5 filhos: Lala, Lele, Lili, Lolo e… quem?', 'João'],
      ['Quantos meses têm 28 dias?', 'todos (12)'],
      ['Um trem elétrico segue para o norte com vento sul. Para onde vai a fumaça?', 'não há fumaça: é elétrico'],
    ],
    5: [
      ['Duas cordas queimam em 1 h cada (queima irregular). Como medir 45 minutos?', 'acende a 1ª pelas duas pontas e a 2ª por uma; quando a 1ª acabar (30 min), acende a 2ª pela outra ponta: +15 min'],
      ['No problema de Monty Hall, vale a pena trocar de porta? Por quê?', 'sim: trocar eleva a chance de 1/3 para 2/3'],
      ['9 bolas idênticas, uma mais pesada, balança de 2 pratos. Mínimo de pesagens para achá-la?', '2 pesagens'],
      ['Três caixas (maçãs, laranjas, mistura) estão todas rotuladas errado. Quantas frutas tirar e de qual caixa?', '1 fruta, da caixa rotulada "mistura"'],
      ['Um fazendeiro deve atravessar um rio com lobo, cabra e repolho, levando um por vez. Qual a ordem correta?', 'cabra → volta → lobo → traz cabra → repolho → volta → cabra'],
      ['100 pessoas apertam as mãos duas a duas, uma vez cada par. Quantos apertos?', '4950 apertos'],
    ],
  },
};

export { DATA };
