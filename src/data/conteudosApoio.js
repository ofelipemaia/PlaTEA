// Campos de cada conteúdo:
// - ano, titulo, descricao: aparecem no card da Home e da lista.
// - autores, resumo, linkOriginal: aparecem na página do conteúdo.
//   Se "resumo" for omitido, a página usa a descricao.
//   Se "autores" estiver vazio, o bloco de autores não aparece.
//   Se "linkOriginal" estiver vazio, o botão aparece desativado.
// Para separar parágrafos do resumo, use "\n\n" dentro do texto.
const conteudosApoio = [
  {
    id: 1,
    ano: 2023,
    titulo: 'Narrativa e Identidade em “The Last of Us”',
    descricao:
      'Uma análise da construção de personagens e do impacto emocional na série The Last of Us, explorando temas de perda e resiliência.',
    autores: [], // ex.: ['Nome Sobrenome', 'Nome Sobrenome']
    // resumo: '',
    linkOriginal: '', // ex.: 'https://...'
  },
  {
    id: 2,
    ano: 2022,
    titulo: 'Mechanics as Metaphor: O Design de “Papers, Please”',
    descricao:
      'Investigação sobre como os mecanismos de jogo em Papers, Please servem como metáfora para a burocracia e o controle social.',
    autores: [],
    // resumo: '',
    linkOriginal: '',
  },
  {
    id: 3,
    ano: 2024,
    titulo: 'A Evolução do Gênero Roguelike: De “Rogue” a “Hades”',
    descricao:
      'Um estudo histórico sobre a evolução dos jogos roguelike, desde os primórdios em ASCII até as produções contemporâneas.',
    autores: [],
    // resumo: '',
    linkOriginal: '',
  },
]

export default conteudosApoio
