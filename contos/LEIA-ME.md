# Como publicar um conto pelo GitHub

Agora cada história fica em seu próprio arquivo Markdown (.md). Você não precisa editar o HTML nem escrever JavaScript.

## Arquivos

- `modelo.md`: modelo para copiar quando criar uma história.
- `manifest.json`: lista dos contos que o site deve carregar.
- `conto_04.md` e `conto_05.md`: contos já publicados (veja `manifest.json`).
- `../fotos/contos/`: pasta das imagens de capa.

## Publicar uma história

1. Abra `contos/modelo.md` e copie todo o conteúdo.
2. Crie um arquivo novo nesta pasta, por exemplo `conto_05.md`, e cole o modelo.
3. Edite os campos entre os dois blocos `---`: título, número, categoria, data, imagem, legenda e publicação.
4. Escreva a história abaixo do segundo `---`. Separe os parágrafos com uma linha em branco. Você pode usar **negrito**, *itálico* e títulos começando com `## `.
5. Envie a imagem para `fotos/contos/` com o nome indicado no campo `imagem`. Exemplo: `fotos/contos/conto_05.png`.
6. Abra `contos/manifest.json` e acrescente uma entrada na lista `contos`, com o caminho do Markdown e `publicado: true`. É esse campo do manifesto que controla a publicação.
7. Faça Commit changes. O site carregará o arquivo Markdown e exibirá a história automaticamente.

## Atenção

- O caminho da imagem é relativo à raiz do site: use `fotos/contos/nome-da-imagem.png`.
- O caminho do Markdown no manifesto é relativo à raiz do site: use `contos/conto_05.md`.
- Para deixar uma história em rascunho, mantenha `publicado: false` no manifesto. O campo `publicado` dentro do Markdown é apenas informativo.
- Atenção: como este repositório é público, um rascunho só fica fora da listagem do site — o arquivo continua acessível por link direto no GitHub. Não coloque nada realmente privado aqui.
- Se a imagem de capa ainda não foi enviada, omita o campo `imagem` do Markdown (mantenha `imagemAlt` e `legenda` para depois); assim o conto publica sem imagem quebrada.
- Use um ID diferente para cada conto, como `conto-05`, `conto-06` etc.
- O GitHub não mantém pastas vazias; os arquivos de instrução e modelo garantem que as pastas apareçam.
