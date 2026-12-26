# Registro de alterações

## IUNA 2.0 — vertical slice (em desenvolvimento)

- Introduzido inicializador de renderização que tenta WebGPU e recua para WebGL 2 se indisponível ou se a inicialização falhar.
- Adicionado parâmetro de diagnóstico `?renderer=webgl` para exercitar o backend de compatibilidade.
- O painel de desenvolvimento F3 agora inclui backend, draw calls, triângulos ativos, texturas e heap quando mensurável.
- Adicionado um modelo CC0 de costão da Poly Haven à cena e aos créditos.
- Tornada irregular a borda da faixa de praia; reduzida a intensidade da ondulação da água e a largura das trilhas.
- Compartilhada por instâncias a geometria repetida dos troncos da vegetação procedural; mantidas as silhuetas e escalas por tipo de árvore.
- Reposicionada a espuma procedural para acompanhar a costa curva, com ondas visuais menos altas e menos agressivas.
- Corrigida a transformação herdada do glTF no marco de costão para colocá-lo em coordenadas absolutas da enseada.
- A borda inicial da malha oceânica agora segue a mesma curva da praia, eliminando a linha reta do retângulo de água.
- Desativado o costão fotogramétrico CC0 após a inspeção revelar silhueta escura e recorte defeituoso no WebGL 2; o recurso continua documentado e preservado.
- Preservadas a versão 2D, a arquitetura Vite, o progresso local e os arquivos gráficos locais que já estavam alterados.

Esta branch não foi publicada nem enviada ao GitHub.

## Configurações gráficas dinâmicas

- Econômico, Baixo, Médio, Alto e Ultra aplicam resolução interna, sombras, água, neblina, iluminação ambiental e quantidade de árvores e arbustos GLB em tempo real. Automático ajusta qualidade com histerese a partir do FPS observado.
- O limite de arbustos do Ultra foi alinhado aos 57 slots disponíveis após os recortes de posição do cenário.
- Os modelos GLB substituem a vegetação procedural nos slots escolhidos pelo perfil; se o carregamento falhar, a vegetação procedural permanece disponível.
- Testes cobrem a progressão dos presets e os limites da adaptação. A medição em hardware físico continua pendente.

## Ajuste do perfil inicial

- Novas sessões iniciam em Alto em dispositivos comuns e Médio em dispositivos móveis/de baixo desempenho; o modo Automático continua disponível no seletor.
- Preferências explícitas anteriores são mantidas; o valor antigo Automático é migrado para o novo padrão para evitar que a primeira compilação de shaders derrube imediatamente a qualidade.
- A adaptação automática espera 12 segundos após ser ativada e usa quatro amostras lentas antes de reduzir o perfil.

## Personagem humano rigado

- Iuna recebeu um modelo GLB humano feminino com skinning e clipes esqueléticos de idle, caminhada, corrida e salto, do pacote CC0 Animated Characters Protagonists de Kenney.
- O modelo procedural existente permanece como contingência de carregamento. O nome do jogador e controles continuam ligados ao mesmo root de navegação.
- A guia Marina também usa personagem humano feminino GLB com a variante de roupa florestal e pose idle esquelética, substituindo a figura procedural anterior.

## Personalização e gestos da personagem

- As escolhas de tom de pele, cabelo, olhos e roupa agora alteram a textura UV do modelo humano de Iuna; as combinações são geradas localmente no navegador e limitadas em cache.
- O material da guia Marina é independente para impedir que a personalização de Iuna altere a aparência da NPC.
- Adicionados gestos esqueléticos próprios de conversa, observação e registro no diário. Os clipes base continuam cobrindo idle, caminhada, corrida e salto.

## Correção de pose e caminhada

- Os braços dos modelos GLB são reposicionados após a avaliação dos clipes, evitando a pose em T do material de animação idle.
- O balanço leve dos braços de Iuna acompanha a velocidade da caminhada e da corrida; os gestos de observação, conversa e registro continuam com prioridade enquanto ativos.
- O ajuste de pose agora usa a malha realmente ligada ao esqueleto e roda imediatamente antes da renderização, para aplicar a pose corrigida depois dos clipes.
