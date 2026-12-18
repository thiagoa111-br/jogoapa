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

## Backlog priorizado

- **P1 — aviso de falha ao salvar:** informar no jogo quando o progresso permanecer apenas na sessão atual.
- **P1 — validação científica local:** substituir afirmações com ocorrência pendente por fichas validadas em fonte oficial ou manter claramente o estado pendente.
- **P2 — cobertura de testes:** selecionar ferramenta compatível com Phaser/TypeScript e cobrir armazenamento, progresso e missões antes de ampliar a lógica.
- **P2 — desempenho e divisão do bundle:** investigar o aviso de bundle acima de 500 KB e medir carregamento em condições reproduzíveis (navegador, dispositivo, resolução, versão, cenário e duração); sem dados, não publicar KPIs.
- **P2 — acessibilidade:** revisar controles por teclado/toque, escala de textos, contraste e preferência por movimento reduzido.
- **P3 — aprofundar a expansão da Serra:** validar ocorrências em fontes oficiais e, se necessário, dividir o trecho contínuo em mapas independentes; manter a APA existente intacta.
- **P3 — painel de qualidade:** só avançar quando houver dados necessários, consentimento/privacidade adequados e proteção administrativa se houver dados compartilhados.
