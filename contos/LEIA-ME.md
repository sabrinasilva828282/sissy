# Como adicionar um conto

Você pode publicar histórias diretamente pelo GitHub, sem editar o HTML.

1. Abra o arquivo [historias.js](historias.js) nesta pasta.
2. Clique no lápis (**Edit this file**).
3. Duplique o objeto de exemplo completo, começando em `{` e terminando em `}`, dentro da lista.
4. Edite título, categoria, data e os parágrafos. Mantenha vírgulas entre os campos e entre os objetos.
5. Para o primeiro conto novo, envie a imagem para `fotos/contos/conto_04.png`. O nome já está reservado no modelo.
6. Quando estiver pronto, altere `publicado: false` para `publicado: true`.
7. Clique em **Commit changes**. O site será atualizado pelo GitHub Pages.

Para o conto seguinte, use um novo ID (por exemplo `conto-05`) e o arquivo de imagem `fotos/contos/conto_05.png`.

**Importante:** não apague os colchetes `[` e `]` de `window.CONTOS_SISSY`, nem as vírgulas entre os objetos. Use caminhos relativos exatamente como no exemplo.
