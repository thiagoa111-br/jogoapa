# Iuna — Guardiã da Baleia Franca

Protótipo jogável de uma região costeira fictícia inspirada na APA da Baleia Franca. A vila, o traçado e as ocorrências retratadas são ilustrações, não cartografia nem registros de campo.

## Executar

Requer Node.js 20 ou posterior.

```sh
npm install
npm run dev
```

Abra o endereço local indicado pelo Vite (neste ambiente: `http://localhost:4173/`). Para gerar os arquivos de distribuição: `npm run build`; para servir `dist/`: `npm run preview`.

## Controles e objetivo

- WASD ou setas: caminhar.
- E: interagir com guia, flora, praia e mirante.
- J: abrir/fechar o diário.
- Esc: pausar, retomar ou reiniciar progresso (com confirmação).
- Celular: use na horizontal; toque no direcional e no botão Ação. O álbum e a pausa também têm botões táteis.

Converse com a guia, visite a praia, observe três plantas e use os binóculos no mirante. Os registros são salvos apenas no `localStorage` deste navegador. Nenhum dado pessoal é coletado.

## Conteúdo e limites desta fase

- Uma única região fictícia inspirada na costa catarinense, sem coordenadas oficiais.
- Álbum com seis candidatas botânicas e nove fichas de fauna, incluindo cetáceos, tartaruga, aves marinhas, leão-marinho-do-sul e lobo-marinho-do-sul. As ocorrências de flora no mapa são demonstrativas; requerem inventário e validação na APA antes de publicação.
- O tuco-tuco-das-dunas (*Ctenomys minutus*) aparece em uma missão nas dunas do setor sul da APA, conforme registros regionais. O lagarto-de-Imbituba está identificado como *Tropidurus imbituba* e aparece sobre um afloramento rochoso costeiro ilustrado.
- Fotos locais de referência estão empacotadas no projeto com créditos e licenças em `public/assets/wildlife/ATTRIBUTIONS.md`. As licenças atuais são CC BY-NC ou CC BY-NC-SA, inadequadas para distribuição comercial sem novas permissões/substituição.
- O encontro com a baleia é uma simulação; nenhum avistamento real é garantido. A recomendação é observar de terra e nunca perseguir, alimentar ou perturbar animais.
- O mapa ilustrativo não substitui orientações oficiais de visitação.
- Fase 1 não inclui expansões geográficas, trilhas sonoras nem validação científica externa.
- Phaser escolhe WebGL quando disponível e tem Canvas como fallback; não foi feita medição de desempenho em Intel HD Graphics 620.

## Arte e substituição

Sprites do jogo desenhados no projeto com primitivas rasterizadas em baixa resolução. Fotografias de referência obtidas no iNaturalist e armazenadas localmente; não há chamadas de rede necessárias durante o jogo. Consulte [ASSETS.md](./ASSETS.md), os [créditos/licenças](./public/assets/wildlife/ATTRIBUTIONS.md) e o [resumo da pesquisa](./RESEARCH.md). Para substituir sprites, atualize os geradores `sprite(...)` em `src/main.ts` e preserve as chaves de textura usadas no mapa.
