# Relatório de desempenho — IUNA 2.0

## Equipamento detectado nesta sessão

- CPU: Intel Core i7-7600U, 2 núcleos / 4 threads.
- GPU: Intel HD Graphics 620 integrada.
- RAM: aproximadamente 15,9 GB.
- Blender e QGIS não foram localizados no PATH.

## Observações do navegador de prévia

Uma amostra do painel F3 em 1440 × 900, perfil Econômico e backend WebGL 2 mostrou 2 FPS, aproximadamente 402 ms/quadro, 181 draw calls, 184 meshes ativos, 136.360 triângulos ativos, 39 texturas e heap JS estimado em 123 MB. O painel estava em uma prévia automatizada em segundo plano; essa leitura é instável e **não é benchmark do equipamento acima**. Uma observação anterior no mesmo harness, em WebGPU/Médio, mostrou 4 FPS e 266 ms/quadro, mas foi feita em configuração diferente. Os números não permitem concluir qual backend é mais rápido.

## Build de produção

O build final desta revisão concluiu em 52,48 s. O chunk principal Babylon.js ficou em 3,47 MB minificado / 814,13 KB gzip; Vite continua avisando que há chunks acima de 500 KB. Phaser permanece em chunk separado de 1,48 MB / 339,86 KB gzip e é usado pela entrada 2D.

## Alterações desta iteração

- Troncos repetidos agora compartilham geometria por instâncias, organizadas em três formas base por tipo de árvore. A redução efetiva de draw calls ainda precisa de comparação controlada.
- A costa usa variação procedural mais ampla; a borda do oceano acompanha a margem e a espuma segue a mesma curva. A água recebeu ondas menores. Esta revisão foi visualmente inspecionada em captura; não há comparação quantitativa controlada de desempenho ou fidelidade visual.
- Corrigida a transformação de coordenadas herdada pelo modelo GLB do costão; o marco agora é posicionado em coordenadas mundiais explícitas.
- Em prévia automatizada de desenvolvimento, uma amostra F3 no perfil Alto / WebGL 2 marcou 2 FPS, 402 ms/quadro, 204 draw calls, 193 meshes ativos, 314.706 triângulos ativos, 45 texturas e heap JS estimado em 95 MB. A janela era 1280 × 800, com harness em segundo plano; não representa benchmark do computador. Os números variam entre capturas e não são diretamente comparáveis.
- A revisão visual encontrou uma borda reta na malha oceânica e um costão preto/recortado. A costa foi deformada e o costão foi retirado do carregamento da cena. A captura seguinte confirmou que a silhueta preta sumiu; ainda não há comparação visual controlada com câmera de referência.
- `npm.cmd test`: 3 aprovados, 0 falhas. `npm.cmd run build`: passou; o Vite manteve o alerta de chunks grandes. `git diff --check`: passou, com avisos normais de conversão LF/CRLF no Windows.
- No preview de produção, WebGL 2 iniciou a cena; uma captura após o carregamento não mostrou erros no console nem recursos HTTP falhos. Não foi repetido teste WebGPU nesta compilação final.

## Estado das metas

As metas de 30 FPS e 60 FPS não foram verificadas no Intel HD 620. O perfil Econômico carregou e a cena iniciou em WebGPU e WebGL 2 no navegador de prévia, mas isso não demonstra desempenho aceitável no computador ou em celular físico. Reduzir draw calls/objetos e medir em hardware real continuam como prioridade do roadmap.

## Perfis gráficos aplicados nesta revisão

Os cinco níveis configuram escala do hardware, sombras, reflexos e intensidade das ondas, relevo normal da água, neblina, iluminação ambiental e número de slots de vegetação GLB. O Ultra usa até 36 árvores e 57 arbustos; os outros níveis crescem progressivamente a partir do Econômico. Automático verifica FPS em janelas periódicas e exige várias amostras antes de subir ou descer, reduzindo oscilações frequentes.

Esses valores são opções de qualidade, não garantias de FPS. O cenário possui 57 slots elegíveis de arbusto após as regras espaciais, por isso o limite Ultra corresponde ao total disponível. Não foi estabelecido ganho de desempenho controlado nesta sessão; as leituras do harness não servem como benchmark de hardware.

## Inicialização gráfica

Novas sessões usam Alto por padrão em equipamentos não identificados como limitados e Médio em dispositivos móveis ou com até quatro threads lógicas reportadas. O modo Automático permanece disponível, aguarda 12 segundos para compilar shaders/carregar texturas e só reduz após quatro medições abaixo de 27 FPS. Preferências manuais explícitas são preservadas na migração; a antiga seleção Automática deixa de forçar o perfil Econômico durante a inicialização.
