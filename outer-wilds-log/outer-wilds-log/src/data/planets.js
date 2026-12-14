export const planets = [
  {
    id: 'timber-hearth',
    name: 'Timber Hearth',
    type: 'Planeta',
    color: '#4f8f5b',
    image: 'planets/timber-hearth.jpg',
    danger: 1,
    summary: 'O lar dos Hearthians e o ponto de partida de toda expedição.',
    description:
      'Um planeta pequeno e verdejante, cheio de florestas e cavernas. É aqui que fica a vila, a fogueira e o centro de lançamento onde você decola em direção ao desconhecido.',
    curiosity: 'Sente na fogueira e asse um marshmallow antes de partir. Faz bem para o moral.'
  },
  {
    id: 'hourglass-twins',
    name: 'Hourglass Twins',
    type: 'Gêmeos',
    color: '#d9a441',
    image: 'planets/hourglass-twins.jpg',
    danger: 2,
    summary: 'Dois mundos ligados por uma coluna de areia.',
    description:
      'Ash Twin e Ember Twin trocam areia entre si por uma coluna contínua. Conforme a areia desce, partes de cada planeta ficam expostas ou soterradas.',
    curiosity: 'O que você pode visitar depende de quanto tempo já passou no ciclo.'
  },
  {
    id: 'brittle-hollow',
    name: 'Brittle Hollow',
    type: 'Planeta',
    color: '#7a6f9b',
    image: 'planets/brittle-hollow.jpg',
    danger: 4,
    summary: 'Um planeta frágil que desmorona rumo ao seu próprio buraco negro.',
    description:
      'Sua superfície rachada cai aos poucos em direção a um buraco negro no centro. Há ruínas e estruturas antigas, mas o chão pode sumir sob seus pés.',
    curiosity: 'Vá com combustível sobrando e com o propulsor pronto.'
  },
  {
    id: 'giants-deep',
    name: "Giant's Deep",
    type: 'Planeta',
    color: '#3d7ea6',
    image: 'planets/giants-deep.jpg',
    danger: 4,
    summary: 'Um oceano global com tornados e ilhas à deriva.',
    description:
      'Correntes fortes e tornados carregam as ilhas pelo planeta. Pousar no lugar errado pode lançar você para o alto sem aviso.',
    curiosity: 'Observe para onde as ilhas estão sendo levadas antes de pousar.'
  },
  {
    id: 'dark-bramble',
    name: 'Dark Bramble',
    type: 'Anomalia',
    color: '#8a3b3b',
    image: 'planets/dark-bramble.jpg',
    danger: 5,
    summary: 'Um emaranhado de espinhos que esconde um espaço maior por dentro.',
    description:
      'De fora parece apenas uma massa espinhosa. Por dentro, o espaço se dobra e cada passagem pode levar a um lugar inesperado. O perigo é alto.',
    curiosity: 'Leve a nave escaneada e não se afaste do sinal.'
  },
  {
    id: 'quantum-moon',
    name: 'Quantum Moon',
    type: 'Lua',
    color: '#b8b8d1',
    image: 'planets/quantum-moon.jpg',
    danger: 3,
    summary: 'Uma lua que muda de lugar quando ninguém está olhando.',
    description:
      'Seu comportamento segue regras quânticas: ela aparece em pontos diferentes do sistema, e só pode ser alcançada se você a observar do jeito certo.',
    curiosity: 'Se você piscar, ela pode já não estar onde você viu.'
  }
]

export const planetTypes = ['Planeta', 'Lua', 'Gêmeos', 'Anomalia']
