# IUNA — fatia nativa Godot

Versão nativa para Windows, feita como projeto paralelo para experimentar renderização Forward+ do Godot 4.8. A versão web Babylon.js/Phaser continua preservada.

## Executar no editor

1. Baixe Godot 4.8 Standard no site oficial e abra `project.godot`.
2. Aguarde a importação dos modelos GLB.
3. Inicie a cena principal.

WASD move, Espaço pula, Ctrl corre enquanto pressionado, mouse gira a câmera, E observa, J abre o diário, M abre o zoneamento oficial simplificado e Esc libera/recaptura a câmera ou alterna pausa.

## Build Windows

O executável de distribuição fica em `../release/IunaNextGen.exe`. O preset usa pacote de dados embutido; não requer Python nem navegador instalado. O perfil Godot é `Forward+` e possui opções Econômico, Equilibrado e Imersivo.

`build.ps1` aceita `-GodotExe` para apontar para um editor Godot 4.8. Requer o template Windows Release da mesma versão. Os artefatos de build e caches ficam ignorados pelo Git.

## Dados e limites

O mapa oficial do ICMBio no diário é uma referência 2D separada do mundo 3D ilustrativo. A posição de Iuna não é projetada no GeoJSON, pois a cena não é georreferenciada. Fotos de fauna/flora ficam no diário, com crédito e licença; não comprovam ocorrência no ponto retratado.
