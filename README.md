# Iuna — Guardiã da Baleia Franca

Protótipo jogável de exploração ambiental que conecta uma enseada ilustrativa da APA da Baleia Franca a um trecho educativo inspirado no Parque Estadual da Serra do Tabuleiro. A Serra aparece acima da APA no mapa de jogo. Vilas, trilhas, pontos de encontro e ocorrências são ilustrações, não cartografia nem registros de campo.

## Executar

Requer Node.js 20 ou posterior.

```sh
npm install
npm run dev
```

Abra o endereço local indicado pelo Vite (neste ambiente: `http://localhost:4173/`). Para gerar os arquivos de distribuição: `npm run build`; para servir `dist/`: `npm run preview`.

## Instalar como aplicativo

O projeto agora inclui uma configuração PWA: nome e ícones próprios, janela sem a barra do navegador e cache do jogo para uso offline depois da primeira carga online. Publique a pasta `dist/` em um endereço HTTPS; no Chrome ou Edge, use **Instalar Iuna** no menu ou na barra de endereço. No Android, use **Instalar app** no menu do navegador. No iPhone/iPad, abra o menu de compartilhamento do Safari e selecione **Adicionar à Tela de Início**.

Esta opção instala o jogo como PWA e mantém o progresso no dispositivo. Para Windows, também há um executável separado descrito abaixo; isso não gera pacotes Android (`.apk`) ou publicação em lojas.

## Aplicativo Windows (.exe)

Para criar o executável de janela própria com Python, instale Node.js 20+ e Python 3.14+, depois execute no PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File desktop/build.ps1
```

O arquivo sai em `release/Iuna.exe` e inclui o jogo e seus recursos; não precisa baixar conteúdo ao abrir. O Windows precisa ter o **Microsoft Edge WebView2 Runtime**, que já acompanha a maioria das instalações atuais do Windows 10/11. As partidas ficam salvas no perfil local do usuário. Este empacotamento é para Windows x64; o projeto continua disponível como PWA para celulares.

## Controles e objetivo

- WASD ou setas: caminhar.
- E: interagir com guia, flora, praia e mirante.
- J: abrir/fechar o diário.
- M: expandir/recolher o mapa de campo; também é possível tocar no minimapa.
- Esc: pausar, retomar ou reiniciar progresso (com confirmação).
- Celular: use na horizontal; toque no direcional, no botão Ação e no minimapa. O diário e a pausa também têm botões táteis.

Converse com a guia, visite a praia, use os binóculos no mirante e siga ao norte para a Serra. O diário contém cinco missões educativas e fichas de fauna e flora. Os registros são salvos apenas no `localStorage` deste navegador. Nenhum dado pessoal é coletado.

## Conteúdo e limites desta fase

- Um mapa contínuo ampliado com a enseada da APA e trechos nomeados como Centro de Visitantes do Maciambu, Restinga, Mata Atlântica, rios e araucárias. A área do Parque Estadual fica ao norte da APA; estes não são mapas oficiais separados nem apresentam limites geográficos reais.
- Álbum com 14 fichas de flora e 17 de fauna. Todas as fichas têm fotografia de referência com crédito e licença no diário; as novas espécies da Serra continuam marcadas como candidatas e dependem de validação de ocorrência por inventários e fontes oficiais.
- Minimapa gerado a partir das dimensões e coordenadas do mundo, com marcador de Iuna, janela da câmera, objetivo ativo e descobertas registradas. Use M para expandir; espécies ainda não observadas não aparecem como descobertas.
- Cinco missões sequenciais educativas na Serra; as fichas e diálogos indicam que a cena é ilustrativa e que não substitui regras oficiais de visitação.
- O tuco-tuco-das-dunas (*Ctenomys minutus*) aparece em uma missão nas dunas do setor sul da APA, conforme registros regionais. O lagarto-de-Imbituba está identificado como *Tropidurus imbituba* e aparece sobre um afloramento rochoso costeiro ilustrado.
- Fotos de referência estão empacotadas localmente em WebP e JPEG, com créditos e licenças em `public/assets/wildlife/ATTRIBUTIONS.md`. São retratos de referência das espécies, não registros de presença nos locais ilustrados. Como várias têm cláusula NC, a distribuição comercial exige novas permissões ou a substituição dessas imagens.
- O encontro com a baleia é uma simulação; nenhum avistamento real é garantido. A recomendação é observar de terra e nunca perseguir, alimentar ou perturbar animais.
- O mapa ilustrativo não substitui orientações oficiais de visitação.
- A expansão é uma única área contínua com zonas nomeadas, não cinco mapas independentes. Ainda não inclui trilha sonora, medição de desempenho móvel ou validação científica de ocorrência no Parque.
- Phaser escolhe WebGL quando disponível e tem Canvas como fallback; não foi feita medição de desempenho em Intel HD Graphics 620.

## Arte e substituição

Sprites do jogo desenhados no projeto com primitivas rasterizadas em baixa resolução. Fotografias de referência obtidas no iNaturalist e armazenadas localmente; não há chamadas de rede necessárias durante o jogo. Consulte [ASSETS.md](./ASSETS.md), os [créditos/licenças](./public/assets/wildlife/ATTRIBUTIONS.md) e o [resumo da pesquisa](./RESEARCH.md). Para substituir sprites, atualize os geradores `sprite(...)` em `src/main.ts` e preserve as chaves de textura usadas no mapa.

## Desenvolvimento e qualidade

O [documento mestre](./docs/IUNA_MASTER_PROMPT.md) orienta as próximas etapas sem tratar o roadmap como uma única entrega. A [linha de base, ciclo PDCA e backlog](./docs/QUALITY_AND_IMPROVEMENT.md) registram o estado observado e as melhorias pendentes.
