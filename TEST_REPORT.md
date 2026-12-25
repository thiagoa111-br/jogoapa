# Relatório de testes — IUNA 2.0

## Automatizados

- `npm.cmd test`: 3 testes passaram, 0 falharam (terreno determinístico e limites de perfis/adaptação).
- `npm.cmd exec tsc -- -b`: passou.
- `npm.cmd run build`: passou após adaptar o bootstrap assíncrono ao target ES2020.
- `git diff --check`: passou; somente avisos de conversão de LF/CRLF do Git.

## Navegador

No servidor `vite preview` sobre `dist/`, a cena abriu com WebGPU e também com `?renderer=webgl`. As duas configurações exibiram o perfil e o backend selecionados. Não houve erros de console nem respostas HTTP malsucedidas na amostra. Os GLBs de rocha, vegetação e costão retornaram HTTP 200.

No servidor de desenvolvimento, foi observado movimento de teclado: mantendo S por 1,6 s em prévia de baixa taxa, Iuna mudou X de 43 para aproximadamente 42,38. M expandiu/recolheu o minimapa; J abriu e fechou o diário. O teste não alterou progresso de missão.

## Não verificado nesta execução

- Desempenho no Intel HD 620 físico e em celular físico.
- Fluxo completo de salto/corrida, colisões em toda a região e todas as missões.
- Cache offline/PWA, GitHub Pages e carregamento sob conexão limitada.
- Regressão visual controlada com câmeras e configurações idênticas antes/depois.
- Conteúdo científico ou precisão geográfica além das fontes já registradas.

Consulte `PERFORMANCE_REPORT.md` para limites das leituras de FPS e tamanhos do bundle.

## Configurações gráficas

- Os testes unitários verificam os cinco perfis, a progressão de árvores e arbustos e os limites do ajuste adaptativo.
- A revisão estática confirmou que o seletor aplica parâmetros de renderização e alterna os slots entre vegetação GLB e procedural. Ultra está limitado aos 57 slots de arbustos disponíveis.
- A seleção dos perfis foi exercitada em prévias anteriores com WebGL 2 e WebGPU; isso não mede FPS no computador ou em celular físico.
