# Pizza di Casabona

Site institucional em português, com página inicial, cardápio completo em `/cardapio/` e publicação estática. Os componentes React geram HTML no build. O Tailwind processa o CSS e Motion cuida das revelações ao rolar. As páginas entregam títulos, itens, preços, imagens e links no HTML inicial.

## Visualizar e gerar

Para uma visita rápida sem instalar nada, abra `dist/index.html` em um navegador. Para testar os endereços e metadados como serão servidos pela hospedagem, use o servidor local.

Requisitos de edição: Node.js 22 ou superior e npm.

```sh
npm ci
npm run build
npm start
```

Abra `http://127.0.0.1:4178/` ou `http://127.0.0.1:4178/cardapio/`. O servidor escuta apenas na máquina local. Após editar conteúdo ou fotos, execute o build novamente e recarregue a página. Para hospedar, publique o conteúdo de `dist/` preservando as pastas. Configure o servidor para servir `index.html` nos diretórios.

## Cardápio e pizza do mês

Edite `src/data/menu.json`. Cada categoria tem um identificador, um rótulo e a lista de itens. Mantenha os identificadores para preservar as abas. Altere `name`, `ingredients`, `price` e as etiquetas opcionais em `tags`. O preço é um número em reais, sem o prefixo monetário. Omita o campo quando não houver preço fornecido. Para trocar a pizza do mês, edite `monthly` e atualize `edition`. O empório da página inicial e da carta usa a mesma lista de produtos.

## Horários e contatos

Em `src/data/hours.json`, mantenha os sete dias na ordem domingo a sábado. Use horários de 24 horas no formato `HH:MM`. Use `null` em abertura e fechamento nos dias fechados. Os horários alimentam a tabela, o resumo, os dados estruturados e o status, calculado no fuso `America/Sao_Paulo`. O fechamento é exclusivo: às 22h30 a casa já aparece fechada.

Em `src/data/contacts.json`, atualize endereço, coordenadas, número telefônico, WhatsApp, mensagem inicial e links de redes e pedidos. O Google Maps usa o endereço completo e o Waze usa as coordenadas. O mapa é uma imagem estática da região. Se a casa mudar de endereço, atualize também `public/assets/boqueirao.svg`.

## Fotos

A prévia usa quatro estudos gerados por IA a partir do Instagram da casa na capa, em A Casa, na Tartufo e em O Balcão. Os arquivos AVIF e WebP estão em `public/assets/estudos/`. Cada entrada em `src/data/media.json` inclui um campo `credit`, exibido na imagem. Ao substituir um estudo por uma foto autorizada, atualize esse campo com o crédito correspondente.

Guarde fotos autorizadas em `public/assets/fotos/`. Exporte versões WebP e, quando possível, AVIF, com a mesma proporção em cada grupo. Use nomes sem espaços. Em `src/data/media.json`, selecione o espaço apropriado e configure o texto alternativo em português, as dimensões da foto maior e a lista `files`.

```json
{
  "caption": "Eduardo Casabona no balcão.",
  "alt": "Eduardo Casabona abrindo a massa no balcão da pizzaria",
  "width": 1200,
  "height": 960,
  "files": [
    {"type":"image/avif","path":"assets/fotos/eduardo-600.avif","width":600},
    {"type":"image/avif","path":"assets/fotos/eduardo-1200.avif","width":1200},
    {"type":"image/webp","path":"assets/fotos/eduardo-600.webp","width":600},
    {"type":"image/webp","path":"assets/fotos/eduardo-1200.webp","width":1200}
  ]
}
```

A página monta os `srcset` automaticamente. A capa recebe prioridade de carregamento e ocupa toda a seção quando `hero.files` tem uma foto. A legenda de material pendente desaparece após o preenchimento. Campos vazios mantêm os quadros provisórios. Para vídeo, use a imagem aprovada da capa como pôster, respeite redução de movimento e mantenha o arquivo abaixo de 3 MB.

## Textos autorizados

Use `src/data/editorial.json` para inserir a frase autorizada do chef (`chefQuote`, texto), a avaliação real (`review`, objeto com `text`, `author`, `source` e `url`) e o crédito da agência (`agency`, texto). Os valores começam em `null`. Veja `PENDENCIAS.md` para a relação de materiais, preços e informações a confirmar antes do lançamento público.

## Domínio, compartilhamento e medição

A variável de ambiente `SITE_URL` define a origem usada pelo endereço canônico, Open Graph, JSON-LD e sitemap durante o build. O valor padrão é o endereço da prévia privada. Ao colocar o site em outro domínio, ajuste a variável e gere `dist/` novamente. A imagem social de 1200 × 630 fica em `public/assets/compartilhar.png`.

Os cliques em pedidos, WhatsApp, rotas e ligação registram no `dataLayer` o evento `contato_pizzaria`, com os parâmetros `acao` e `destino`. No GTM, vincule esse evento a uma tag de evento do GA4. Se o Meta Pixel autorizado estiver carregado, o site também chama `fbq("trackCustom", "ContatoPizzaria", {acao})`. Adicione o gerenciador de tags e o consentimento apropriado ao domínio de produção. O projeto não inclui IDs de terceiros.

## Origem dos ativos

- Logo original extraído do campo de marca da [Goomer](https://static.goomer.app/stores/32794/products/mobile_menu/templates/43087/logo_v1593021305.png). Arquivo preservado em `public/assets/logo-original.png`. A versão WebP mantém a marca, e o favicon é um recorte da fatia original.
- Fontes Bodoni Moda e Jost obtidas no Google Fonts, hospedadas localmente com as licenças OFL em `public/fonts/`.
- Mapa construído a partir das vias públicas do [OpenStreetMap](https://www.openstreetmap.org/copyright). O ponto usa as coordenadas da Goomer.
- As quatro cenas da prévia foram geradas com base nas publicações oficiais da [pizza na pá](https://www.instagram.com/pizzadicasabona/p/DgTLIMkJxfl/), do [chef](https://www.instagram.com/pizzadicasabona/p/DXJe5-EkTSi/), da [Tartufo](https://www.instagram.com/pizzadicasabona/p/DgiwjGoJVqM/) e do [salão](https://www.instagram.com/pizzadicasabona/p/DTbddzHiS5l/).
- A gravura original continua disponível como alternativa de capa quando `hero.files` está vazio. Seu briefing está em `ARTE.txt`.
- Cardápio e dados da casa fornecidos pelo cliente. As colocações e o lançamento da Tartufo também constam na [matéria do DGABC](https://www.dgabc.com.br/Noticia/4318065/pizzaria-de-santos-entre-melhores-da-america-latina-e-opcao-no-litoral).
