# Roteiro IUNA 2.0

## Vertical slice — em andamento

- [x] Criar branch isolada `iuna-2.0-vertical-slice` sem descartar as alterações locais existentes.
- [x] Acrescentar inicialização WebGPU com fallback WebGL 2 e opção local de comparação `?renderer=webgl`.
- [x] Expandir o diagnóstico de desenvolvimento; F3 mostra métricas observáveis da cena.
- [x] Incorporar um costão fotogramétrico CC0 à região ilustrativa e registrar sua origem.
- [x] Deformar a borda da faixa de praia e reduzir a intensidade das ondas e a largura visual das trilhas.
- [ ] Validar o costão e a composição em mais de um ângulo e perfil gráfico.
- [ ] Medir desempenho em hardware real; a prévia automatizada não substitui esse teste.

## Próximas etapas

1. Corrigir as transições visuais entre terreno, faixa de areia, águas rasas e oceano; rever a composição inicial e os marcos de navegação.
2. Substituir a personagem procedural por modelo feminino rigado com dependências de textura verificadas e animações compatíveis, mantendo edição de aparência e nome.
3. Reduzir custo e draw calls da vegetação; validar LOD/instancing por perfil em vez de presumir ganho.
4. Integrar dados geográficos públicos com metadados, escala e licença documentados; manter claramente separado o mapa oficial da cena ilustrativa.
5. Automatizar testes funcionais e capturas determinísticas, incluindo toque, colisão, diário, progresso, PWA e build publicado localmente.
6. Expandir regiões somente depois de aprovar visualmente a enseada e medir a configuração mínima.

## Bloqueios de validação

O computador informado pelo sistema tem Intel HD Graphics 620 e CPU i7-7600U; não foi executado benchmark local nessa máquina. Blender e QGIS não foram encontrados no PATH nesta auditoria. Nenhum status científico ou ocorrência específica deve ser inferido da posição dos modelos no cenário.
