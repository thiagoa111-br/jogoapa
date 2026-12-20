# Qualidade e melhoria contínua

## Linha de base observada — 17/12/2026

- **Stack:** TypeScript, Vite e Phaser 3.90; aplicação web estática, sem backend.
- **Escopo jogável:** uma enseada ilustrativa. Não há mapas do Parque Estadual da Serra do Tabuleiro.
- **Recursos presentes:** exploração, colisões, interação, controles de teclado e toque, álbum de fauna/flora, observação simulada de baleia e progresso local em `localStorage`.
- **Conteúdo:** fichas, fotos de referência e avisos editoriais; a própria pesquisa documenta ocorrências ainda pendentes de confirmação local. Consulte `RESEARCH.md` e `ASSETS.md`.
- **Qualidade automatizada:** `npm run build` está disponível; não há scripts de testes unitários ou ponta a ponta no `package.json`.
- **Medições de desempenho:** não coletadas nesta linha de base. FPS, consumo de memória, desempenho móvel e tempo de carregamento não foram medidos.
- **Estado do repositório antes do ciclo:** limpo, branch `main`, commit `0eeb0ec`.

## Ciclo PDCA 01 — robustez do salvamento

**Plan:** leitura do progresso pressupunha que JSON válido também teria todos os campos corretos. Dados editados, antigos ou parciais podiam resultar em estado inconsistente. Objetivo: validar o formato sem alterar a chave nem o esquema de salvamento existentes.

**Do:** normalizar `discovered` para IDs conhecidos, remover duplicatas, validar booleanos e manter a compatibilidade com `iuna-save-v1`. Capturar falhas de leitura/escrita do armazenamento do navegador para que restrições de privacidade ou quota não interrompam a execução.

**Critérios de aceitação:** TypeScript e build de produção compilam; saves válidos continuam compatíveis; entradas desconhecidas/duplicadas não entram no progresso; falha de storage não derruba a cena.

**Check:** `npm.cmd run build` concluiu com sucesso (TypeScript e bundle de produção). O Vite reportou bundle JavaScript de aproximadamente 1,53 MB sem minificar e 355 KB gzip, acima do aviso padrão de 500 KB minificados. Não há testes automatizados para simular saves corrompidos ou indisponibilidade do storage; esses casos foram tratados no código, mas ainda não foram exercitados por teste. Nenhuma medição de FPS ou memória foi feita.

**Act / backlog:** criar testes automatizados de migração e falha de storage quando uma infraestrutura de testes for escolhida; mostrar ao jogador uma indicação explícita quando o navegador não conseguir persistir o progresso; avaliar painel apenas depois de existir uma fonte de dados e um caso de uso real.

## Ciclo PDCA 02 — expansão do mapa, minimapa e diário

**Plan:** o pedido foi conectar a APA ao Parque Estadual e implementar o prompt de interface fornecido: minimapa real, mapa expandido, HUD compacto, diário por abas e indicadores de exploração.

**Do:** aumentei o mundo para 1920 × 2384 unidades, reposicionei a enseada na metade sul e acrescentei ao norte um trecho contínuo inspirado na Serra do Tabuleiro, com zonas ilustradas de Centro de Visitantes/Maciambu, Restinga, Mata Atlântica, rios e araucárias. Adicionei 8 fichas candidatas de flora, 8 de fauna e 5 missões sequenciais; o álbum agora separa Fauna, Flora, Baleia-franca, Ecossistemas, Missões, Descobertas e Informações. A HUD mostra objetivo, região e contagem. O minimapa usa coordenadas do jogador, câmera e pontos de interesse; M ou o botão o expande.

**Check:** `npm.cmd run build` passou e `git diff --check` passou. A prévia no navegador mostrou o HUD, o minimapa compacto e o mapa expandido com a Serra acima da APA. A navegação completa entre regiões, o fluxo das cinco missões e a adaptação móvel ainda não foram percorridos ponta a ponta. O bundle continua acima do aviso do Vite (>500 KB minificados; cerca de 364 KB gzip). Não foram feitas medições de FPS/memória.

**Limitações científicas e de escopo:** a Serra foi acrescentada como uma área contínua com zonas nomeadas, não como mapas carregáveis independentes. As 16 fichas novas indicam explicitamente que ocorrência na unidade/ponto do jogo precisa de confirmação oficial; elas ainda não têm fotos licenciadas próprias. O minimapa simplifica a textura do terreno e mostra pontos de espécies somente depois da descoberta; não há camada de névoa de exploração.

**Act / backlog:** testar o percurso completo e os controles em tela móvel; validar espécie por espécie com inventários e fontes oficiais do Parque; avaliar arte/fotos licenciadas para as fichas novas; considerar mapas separados apenas se a progressão ou o desempenho justificarem.

## Ciclo PDCA 03 — referência cartográfica e apresentação 3D

**Plan:** atender ao pedido de elevar a qualidade visual do jogo e aproximar a referência regional da APA, mantendo explícita a diferença entre cartografia oficial e cena ilustrativa. O repositório já continha a cena Babylon.js e uma mudança em andamento com materiais de água/céu, geometrias de dunas e o arquivo vetorial oficial. Na primeira compilação, o TypeScript apontou incompatibilidades de tipos na textura procedural e no uso de `NodeList`.

**Do:** mantive a stack existente e concluí a cena com céu atmosférico, água reflexiva, normal procedural, iluminação, sombras, relevo esculpido e ecossistemas já posicionados no cenário. Implementei uma alternância no mapa expandido entre o minimapa da cena e a camada do zoneamento oficial do ICMBio (139 polígonos, incluindo MultiPolygon), com legenda, fonte e ressalvas editoriais. A camada não substitui o mapa legal; Imbituba está marcada como orientação regional e a Serra do Tabuleiro apenas ao norte, sem desenhar limite. Corrigi os tipos que impediam compilar.

**Check:** `npm.cmd run build` passou em 1 min 11 s; o bundle de produção foi gerado. Vite ainda avisa que os chunks Babylon (1,91 MB minificados; 453 KB gzip) e Phaser (1,48 MB; 340 KB gzip) superam 500 KB. Os 139 polígonos foram verificados no arquivo (136 Polygon e 3 MultiPolygon). A sessão não incluiu inspeção visual interativa ponta a ponta nem ensaio de desempenho em dispositivos móveis; não há alegação de medição FPS.

**Act / backlog:** conferir a interação visual nas duas abas em navegador desktop e celular; revisar a simplificação cartográfica e conteúdo educativo com especialistas do ICMBio/IMA e educadores antes de adoção curricular; avaliar carregamento tardio do Babylon para reduzir custo inicial sem regressão.

## Ciclo PDCA 04 — personagens, materiais e ambientação 3D

**Plan:** elevar a presença de Iuna e da guia, aprofundar os materiais do litoral e as formas dos animais já usados na primeira região, sem mudar a história, os pontos de missão ou depender de modelos sem licença registrada. Preservar controles e reduzir a carga gráfica em dispositivos de toque ou com poucos núcleos.

**Do:** reorganizei Iuna em camadas de roupa de campo e acessórios e separei braços e pernas em pivôs animados; acrescentei detalhes ao rosto, tranças, caderno e bolsa. A guia recebeu rosto, roupas, chapéu e caderno mais legíveis. Reforcei os modelos educativos do tuco-tuco, do Tropidurus sobre o costão e da baleia, com movimento discreto. Criei texturas procedurais originais para areia e granito, variação de telhados/fachadas, balanço sutil de arbustos, ajuste de câmera e exposição e uma redução automática de resolução de sombra/renderização em dispositivos mais limitados. Corrigi também a atualização do minimapa compacto quando o jogador fecha o mapa na aba oficial.

**Check:** `npx.cmd tsc -b` passou e `npm.cmd run build` passou com `GITHUB_ACTIONS=true` em 52,88 s; os caminhos de produção usam `/jogoapa/` e o GeoJSON oficial foi incluído no build. `git diff --check` passou (o Git emitiu apenas avisos de conversão LF/CRLF em arquivos existentes). Na prévia local, Babylon.js inicializou em WebGL2 e a interface foi inspecionada em emulação Pixel 7 retrato e paisagem. Foram exercitados interação com a guia, gravação e restauração do progresso, abertura do diário com fontes, minimapa, aba oficial (139 geometrias e 9 itens de legenda), movimento por teclado e direcional tátil, incluindo atualização do minimapa após recolher a aba oficial. Não foi medida taxa de quadros nem memória. O Vite mantém avisos de chunks grandes: Babylon 1,91 MB (453 KB gzip) e Phaser 1,48 MB (340 KB gzip); o primeiro carregamento pode pesar em celulares mais modestos.

**Act / backlog:** revisar a leitura visual em orientação horizontal de celular e em computador; medir desempenho real em dispositivos-alvo; considerar um pipeline de modelos rigados licenciados se a equipe decidir substituir a arte procedural, preservando créditos e licenças.

## Backlog priorizado

- **P1 — aviso de falha ao salvar:** informar no jogo quando o progresso permanecer apenas na sessão atual.
- **P1 — validação científica local:** substituir afirmações com ocorrência pendente por fichas validadas em fonte oficial ou manter claramente o estado pendente.
- **P2 — cobertura de testes:** selecionar ferramenta compatível com Phaser/TypeScript e cobrir armazenamento, progresso e missões antes de ampliar a lógica.
- **P2 — desempenho e divisão do bundle:** investigar o aviso de bundle acima de 500 KB e medir carregamento em condições reproduzíveis (navegador, dispositivo, resolução, versão, cenário e duração); sem dados, não publicar KPIs.
- **P2 — acessibilidade:** revisar controles por teclado/toque, escala de textos, contraste e preferência por movimento reduzido.
- **P3 — aprofundar a expansão da Serra:** validar ocorrências em fontes oficiais e, se necessário, dividir o trecho contínuo em mapas independentes; manter a APA existente intacta.
- **P3 — painel de qualidade:** só avançar quando houver dados necessários, consentimento/privacidade adequados e proteção administrativa se houver dados compartilhados.

## Ciclo PDCA 05 — primeira entrega gráfica 3D e perfis adaptativos

**Plan:** utilizar a enseada existente como região demonstrativa, preservando as missões, o mapa, a versão Phaser 2D e o progresso local. A versão instalada é Babylon.js 9.40.0; a cena já usa WebGL 2, `WaterMaterial`, `SkyMaterial`, iluminação direcional e materiais procedurais. Evitar migração de engine e dependências externas.

**Do:** converti as superfícies de praia/dunas e os afloramentos rochosos principais para `PBRMaterial`, mantendo as texturas procedurais existentes. Acrescentei uma `DefaultRenderingPipeline` opcional com FXAA e bloom discreto; erros de criação caem para a renderização direta. Um menu persistente oferece Automático e Econômico/Baixo/Médio/Alto/Ultra. Os perfis modulam escala de renderização, sombras, reflexos da água e pós-processamento; o modo automático reduz qualidade após três amostras de FPS <29 (intervalos de 2s) e só eleva após oito amostras >51 FPS, com limites conservadores em dispositivos touch/baixo número de núcleos. As matrizes dos meshes estáticos são congeladas, preservando os objetos animados. Um painel somente de desenvolvimento mostra FPS, tempo/quadro, meshes ativos e triângulos. Atualizei o cache PWA para v4 e incluí o zoneamento GeoJSON no conjunto offline.

**Check:** `npm.cmd test` passou (2 testes da política de perfis/adaptação); `git diff --check` passou; `npm.cmd run build` concluiu. Na prévia Chrome 152, viewport em emulação Pixel 7 paisagem (915 × 412 CSS px), WebGL 2, o diagnóstico após a inicialização indicou 57 FPS, ~18 ms/quadro, 686 meshes ativos e 136.667 triângulos no perfil Econômico. É uma única observação no navegador emulado, não medição em aparelho físico nem comparação A/B com baseline; o seletor visual foi verificado, mas o acionamento automatizado posterior ficou indisponível por timeout do navegador. Houve avisos WebGL antigos de feedback loop no histórico da página; após a recarga mais recente o log capturado mostrou inicialização WebGL2 sem aviso novo. Esta captura não comprova correção da origem desse aviso.

**Limitações e próximo Act:** a região ainda é procedural e não possui personagem rigada GLB, assets externos, HDRI, WebGPU, SSAO, LOD, thin instances, colisão ajustada à altura do relevo ou áudio. Os perfis reduzem custos de renderização, porém não reduzem a densidade de vegetação/meshes; o nome Ultra não implica suporte a WebGPU. FPS e draw calls precisam de medições repetidas em dispositivos físicos representativos. Próximo ciclo: perfil por dispositivo e orçamento de draw calls, ensaio A/B repetível em celular real, investigar feedback loop/reflexos da água e planejar um asset GLB com licença documentada.

**Atualização do ciclo 05:** após revisão do tamanho, deixei os materiais PBR costeiros em chunk dinâmico (`babylon-pbr`) e o Vite separa esse chunk do núcleo da engine. `npm.cmd run build` concluiu; bundles reportados: Babylon comum 578,07 KB gzip, PBR dinâmico 26,01 KB gzip e Phaser 339,86 KB gzip. O aviso do Vite para chunk acima de 500 KB permanece; PBR já não é bloqueio de carregamento inicial, mas o chunk base Babylon segue grande. O build incluiu a página 3D, mapa e service worker versionado.

## Ciclo PDCA 06 � eleva��o do terreno e otimiza��o de inst�ncias

**Plan:** tornar o enquadramento de entrada mais costeiro e evitar que a personagem atravesse o relevo elevado, preservando as coordenadas educativas e os saves existentes.

**Do:** adicionei eleva��o determin�stica � malha principal e alinhei praia, �guas rasas, dunas, trilhas, vegeta��o, constru��es, guia, Iuna e sombra � fun��o de terreno. O in�cio foi reposicionado para aproximar a enseada e o oceano do enquadramento da c�mera. Folhagem e afloramentos repetidos compartilham meshes-fonte e usam `InstancedMesh`. Os materiais PBR de areia e granito s� s�o aplicados nos perfis M�dio ou superiores; nos perfis menores ficam os materiais procedurais Standard. A tela de carregamento tem fallback temporal para n�o permanecer indefinidamente.

**Check:** `npm.cmd test` passou (3 testes); `git diff --check` passou. TypeScript e build de produ��o foram iniciados, mas ainda n�o conclu�ram durante esta atualiza��o. A pr�via anterior em Chrome 152, emula��o Pixel 7 paisagem (915 � 412 CSS px), mostrou o oceano no enquadramento inicial; essa captura antecede a �ltima revis�o de materiais. N�o foi realizado novo percurso visual ap�s a altera��o mais recente nem medi��o controlada de desempenho.

**Limita��es e Act:** o terreno, os personagens, as rochas e a vegeta��o continuam sendo recursos procedurais: n�o h� GLB/GLTF licenciado no reposit�rio e Blender n�o est� dispon�vel no PATH. O uso de inst�ncias reduz objetos repetidos em algumas categorias, mas n�o � um or�amento de draw calls medido. N�o houve compara��o de engine ou benchmark reproduz�vel. Pr�ximo passo: concluir build e TypeScript, inspecionar intera��o visual no navegador e planejar importa��o de modelos GLB licenciados para substituir os placeholders procedurais.

## Ciclo PDCA 07 - materiais e leitura visual costeira

**Plan:** a previa inicial estava salva no perfil Economico, com escala interna de 1,8, o que deixava a imagem bastante serrilhada. A cena tambem precisava de materiais com mais detalhe de superficie.

**Do:** reequilibrei as cinco escalas graficas: Economico 1,45; Baixo 1,15; Medio 1; Alto 0,9; Ultra 0,8. FXAA fica ativo no perfil Baixo. Baixei mapas 1K CC0 da Poly Haven para restinga, areia seca e umida, e granito costeiro; creditos e fontes estao em `public/assets/materials/coastal/ASSET_CREDITS.md`. A cena usa PBR no Medio ou superior e aplica so mapas de cor no carregamento inicial; normais e rugosidade sao carregadas sob demanda nos perfis superiores. A placa interpretativa da enseada agora mostra a fotografia licenciada do butia. O cache PWA foi versionado como v5.

**Check:** os 3 testes passaram e o TypeScript compilou. Chrome 152/WebGL2 em emulacao Pixel 7 paisagem carregou os 13 arquivos de imagem usados na cena (12 mapas de materiais e a foto do butia) com HTTP 200; a verificacao visual confirmou texturas e materiais PBR aplicados. A previa estava em segundo plano durante a leitura do FPS, portanto nenhum valor foi considerado benchmark. Build de producao em execucao.

**Limitacoes:** terreno, vegetacao e personagens ainda sao modelos procedurais. Nao havia Blender nem modelos GLB no repositorio; esta etapa nao adicionou modelos rigados nem promete qualidade de jogo 3D comercial. Os quatro conjuntos somam 9,3 MB em JPG; perfis baixos carregam inicialmente apenas os quatro mapas de cor. O perfil Ultra pode exigir mais da GPU e o FPS precisa ser medido em aparelhos reais.

## Ciclo PDCA 08 - tratamento cinematografico da luz

**Plan:** responder à referência do jogador por jogos de grande orçamento com uma imagem mais rica e legível, sem copiar assets ou estilos protegidos e sem alterar a engine.

**Do:** apliquei tone mapping ACES, contraste e exposição moderados, reduzi a névoa que lavava a distância, e separei a luz quente do sol da luz fria do céu. O bloom permanece restrito aos perfis Alto e Ultra, com pesos pequenos para preservar detalhes e reduzir halo.

**Check:** TypeScript e build ainda precisam ser repetidos após estes ajustes. A captura anterior não serve como validação visual desta mudança; não há benchmark controlado nem teste em aparelho físico.

**Limitacoes e Act:** os personagens e o ambiente seguem procedurais e esta alteração não adiciona geometria, texturas nem animações de qualidade AAA. O próximo salto visual exige modelos GLB licenciados e rigados para Iuna/fauna, mais autoria artística no cenário e validação em primeiro plano em vários dispositivos.

## Ciclo PDCA 09 - fatia nativa e executável Windows

**Plan:** testar um motor nativo diferente para uma cena 3D jogável, substituindo os limites de renderização do navegador sem apagar a versão web existente. Prioridade em modelo rigado, materiais PBR, mapa oficial separado do mundo ilustrativo e empacotamento sem Python ou navegador.

**Do:** criei `native-godot/` no Godot 4.8 com renderer Forward+, terreno com mistura de quatro superfícies PBR, oceano animado, sombras direcionais, SSAO/SSR selecionáveis por perfil, câmera de terceira pessoa, descoberta/diário e salvamento local. Iuna usa o modelo feminino rigado do pacote Mini Characters da Kenney e alterna `idle`/`walk`; vegetação/rochas usam modelos GLB do Nature Kit. O mapa M desenha o zoneamento GeoJSON do ICMBio em uma camada de referência separada, sem fingir que a personagem está georreferenciada. O executável Release Windows foi exportado com PCK embutido para `release/IunaNextGen.exe` (120.421.568 bytes).

**Check:** Godot 4.8 importou o projeto sem erros de script; a execução headless da cena por 20 quadros passou; `release/IunaNextGen.exe --headless --quit-after 30` passou; a exportação Release terminou com código 0. A cena não foi validada visualmente em janela de GPU nem em outro dispositivo e não há benchmark de FPS. O arquivo é um executável portátil autocontido; não é um assistente MSI/Setup.

**Limitações e Act:** a fatia nativa contém quatro pontos de descoberta, não migra todo o conteúdo, mapa jogável contínuo ou progresso da versão web. A personagem e o ambiente são estilizados; os modelos genéricos de árvores Kenney não identificam espécies botânicas. A baleia e a topografia são ilustrações/simulações, e a posição de Iuna não aparece no zoneamento real. As quatro fotos usadas no diário têm licença NC, portanto esta build é não comercial/educativa. Próximo ciclo: revisar visual e controles com a janela aberta em GPU real, ajustar escalas/orientação dos GLB, ampliar fauna/modelos CC0 licenciados e avaliar instalação com assistente se necessária.
## Ciclo PDCA 10 - otimização nativa para GPU integrada

**Plan:** reduzir custo de CPU/GPU da fatia Godot preservando a cena, os GLB e as descobertas. A linha de base registrada anteriormente observou Intel HD Graphics 620 e Core i7-7600U, com cerca de 25 FPS e 40 ms/quadro numa captura pontual; não foi um benchmark controlado.

**Do:** agrupei vegetação e rochas estáticas por modelo/submalha usando `MultiMeshInstance3D`; os pontos educativos e a personagem continuam objetos separados. Reduzi a malha do terreno de 28.160 para 18.304 triângulos calculados (cerca de 35% menos) e a malha da água de 16.833 para 4.277 vértices calculados (cerca de 75% menos). Corrigi a normal da água para acompanhar as ondas. No shader do terreno, roughness passou de quatro leituras de textura a valores de material; as normais são opcionais no perfil Econômico. Isso reduz as leituras desses mapas de 12 para 4 no Econômico e 8 nos demais perfis, sem contar leituras de outros efeitos. Reduzi a sombra direcional de quatro para duas divisões, o mapa de sombras de 4096 para 2048, e removi a combinação simultânea de FXAA e TAA. Adicionei o perfil Automático: identifica Intel/CPU de até quatro núcleos como ponto de partida Econômico e muda gradualmente de qualidade após amostras sustentadas de FPS, com histerese.

**Check:** Godot 4.8 importou o projeto e iniciou a cena em modo headless por 30 quadros sem erros. A exportação Windows Release terminou com código 0; `release/IunaNextGen.exe --headless --quit-after 30` também encerrou sem erro, com 120.424.800 bytes. `npm test` passou (3 testes); TypeScript e build Vite passaram. O build web continua exibindo aviso de chunks grandes: Babylon 579 KB gzip e Phaser 340 KB gzip. Nenhuma taxa de quadros, memória, draw calls ou qualidade visual foi medida nesta rodada; headless valida inicialização e lógica, não renderização numa GPU.

**Limitações e Act:** as reduções de geometria e as chamadas esperadas pelo instanciamento são derivadas da estrutura, não medições do renderizador. Não foi possível validar artefatos do shader, popping de LOD ou estabilidade visual em tela com a HD 620 durante este ciclo. O perfil Automático precisa de ensaio prolongado em GPU real para ajustar os limiares; um build headless não fornece FPS representativo. Próximo passo: abrir a build em janela no computador-alvo, comparar captura e métricas em rota e resolução fixas e ajustar os limiares com esses dados.
## Ciclo PDCA 11 - materiais fotogrametricos e iluminacao HDRI

**Plan:** a stack ja estava nas versoes atuais consultadas (Godot 4.8 stable e Babylon.js 9.40.0). O principal limite visual da versao nativa era o conteudo: costoes e rochas usavam modelos genericos de baixa densidade e o ceu era procedural. A meta foi adicionar detalhe real de superficie e iluminacao baseada em imagem sem trocar a engine nem perder compatibilidade com a GPU integrada.

**Do:** adicionei um penhasco costeiro e dois modelos de rocha fotogrametricos CC0 da Poly Haven. O glTF Transform 4.5.1 simplificou os modelos para 25% ou 45% da densidade original e exportou GLB com texturas adjacentes de 1K. Os modelos agora substituem as rochas simplificadas do costao e formam dois marcos costeiros. Adicionei o panorama HDRI Belfast Sunset Pure Sky em 2K para o ceu e a iluminacao ambiental. Autoria, URLs, licencas e parametros de simplificacao estao em `native-godot/ASSET_LICENSES.md`.

**Check:** `gltf-transform validate` concluiu sem erros nos tres GLB; relata apenas aviso de tangentes ausentes nas malhas com normal map. Godot 4.8 importou o HDRI e os tres modelos e executou a cena headless por 60 quadros sem erros. O executavel Windows foi exportado (148.612.880 bytes), iniciou em modo headless e tambem abriu uma janela com o titulo IUNA durante a verificacao. Os 3 testes web, TypeScript e build Vite passaram; Vite ainda avisa sobre Babylon (579 KB gzip) e Phaser (340 KB gzip). A captura da tela foi bloqueada porque o Device Hub nao esta habilitado neste ambiente.

**Limitacoes e Act:** nao medi FPS em GPU real nem fiz comparacao fotografica antes/depois. A execucao headless valida inicializacao, nao desempenho ou imagem. A protagonista ainda usa o modelo Kenney Mini Characters e parte da vegetacao continua sendo generica; a fatia ainda nao tem o realismo de producoes AAA. Para chegar mais perto dessa meta, a proxima etapa precisa de uma personagem rigada de maior qualidade, vegetacao costeira modelada com referencias botanicas, animacao autoral e revisao artistica em tela. O custo dos novos recursos adicionados ao repositorio e de aproximadamente 19,7 MiB, alem do cache de importacao local ignorado pelo Git.