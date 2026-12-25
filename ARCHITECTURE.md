# Arquitetura do IUNA

## Estado da versão 2.0

- O projeto continua sendo TypeScript + Vite, com Phaser 3.90 na experiência 2D e Babylon.js 9.40 na cena 3D.
- `src/game3d/main.ts` mantém mundo, personagem, câmera, missões e HUD da cena atual.
- `src/game3d/renderer.ts` inicializa WebGPU de forma assíncrona quando o navegador oferece `navigator.gpu`; falhas de inicialização e ausência de suporte usam WebGL 2. `?renderer=webgl` força o caminho de compatibilidade para comparação local.
- `src/game3d/coastal-terrain.ts` fornece elevação procedural determinística, ilustrativa e não georreferenciada.
- A cena usa glTF/GLB licenciados, mapas PBR locais e recursos procedurais. Recursos ambientais são carregados no cliente; não há servidor gráfico nem serviço pago.
- No modo de desenvolvimento, F3 abre o diagnóstico de FPS, frame time, draw calls, meshes, triângulos ativos, texturas, heap quando exposto pelo navegador, backend e perfil.
- A versão Godot em `native-godot/` continua paralela e independente. Não substitui a versão web nem compartilha automaticamente o progresso.

## Dados e persistência

O progresso e as preferências atuais permanecem em `localStorage`. A camada cartográfica oficial simplificada do ICMBio é exibida no mapa 2D como referência editorial; o terreno 3D é didático e não projeta coordenadas reais.

## Limites conhecidos

A inicialização WebGPU é opcional e validada no navegador de prévia desta execução; WebGL 2 também foi exercitado. Isso não prova compatibilidade de todo navegador/GPU. A cena ainda mistura assets 3D e personagens/fauna procedurais, e não representa um levantamento geográfico da APA.
