/*
  COMO PUBLICAR UM NOVO CONTO
  1. Duplique o objeto de exemplo abaixo.
  2. Atualize numero, id, titulo, categoria, data e os textos.
  3. Envie a imagem para fotos/contos/ com o nome indicado em "imagem".
  4. Troque publicado para true. Salve/Commit changes no GitHub.

  PRIMEIRA IMAGEM RESERVADA: fotos/contos/conto_04.png
  Para os próximos contos, use conto_05.png, conto_06.png e assim por diante.
*/
window.CONTOS_SISSY = [
  {
    numero: 'Conto 04',
    id: 'conto-04',
    titulo: 'Título do seu novo conto',
    categoria: 'Categoria',
    data: 'Dezembro de 2026',
    descricao: 'Uma breve chamada para apresentar a história.',
    imagem: 'fotos/contos/conto_04.png',
    imagemAlt: 'Imagem de capa do conto 04',
    legenda: 'Uma pequena legenda para a imagem. 💗',
    publicado: false,
    paragrafos: [
      'Escreva aqui o primeiro parágrafo da sua história.',
      'Escreva aqui o segundo parágrafo. Para adicionar mais partes, copie uma linha e altere o texto.',
      'Escreva aqui o último parágrafo.'
    ],
    fraseFinal: true
  }
];
