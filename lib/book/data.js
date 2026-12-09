/* Lumi Livros — dados estruturais (faixas etárias, temas de conteúdo, nomes) */
const DATA = {
  bands: [
    { id: '3-5',   icon: '🧸', tier: 0 },
    { id: '6-8',   icon: '✏️', tier: 1 },
    { id: '9-10',  icon: '📚', tier: 2 },
    { id: '12-14', icon: '🧪', tier: 3 },
    { id: '15-17', icon: '🧠', tier: 4 },
    { id: '18-24', icon: '🏆', tier: 5 },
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
};

export { DATA };
