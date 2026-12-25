# Modelos 3D para a versão web

| Arquivo | Uso | Origem / autoria | Licença |
|---|---|---|---|
| `nature/polyhaven/rock_07_optimized.glb` | Afloramentos rochosos ilustrativos junto ao habitat didático do *Tropidurus imbituba*; modelo glTF 2.0 GLB com material PBR e mapas incorporados | [Poly Haven — Rock 07](https://polyhaven.com/a/rock_07), Jenelle van Heerden | CC0 1.0 |
| `nature/polyhaven/coastal-cliff-01/coastal-cliff-01.glb` | Recurso CC0 preservado no acervo, desativado na cena: o teste visual no fallback WebGL 2 mostrou uma silhueta escura e recorte defeituoso | [Poly Haven — Coastal Cliff 01](https://polyhaven.com/a/coastal_cliff_01), Rob Tuytel (fotografia/processamento) e Rico Cilliers (limpeza) | CC0 1.0 |

O modelo é compartilhado por instâncias da Babylon.js para limitar duplicação de geometria. A rocha é uma referência visual de formação costeira, não uma identificação geológica local. O ponto do lagarto é ilustrativo, não um registro de campo.

| `nature/kenney/tree_oak.glb` | Modelo CC0 legado mantido no projeto; não é carregado pela cena atual | [Kenney — Nature Kit](https://kenney.nl/assets/nature-kit), Kenney | CC0 1.0 |
| `nature/kenney/plant_bushDetailed.glb` | Modelo CC0 legado mantido no projeto; não é carregado pela cena atual | [Kenney — Nature Kit](https://kenney.nl/assets/nature-kit), Kenney | CC0 1.0 |

| `nature/polyhaven/island-tree-optimized.glb` | Árvore 3D genérica para a mata de fundo; modelo normalizado e reduzido a aproximadamente 6 mil triângulos com Blender; não representa identificação botânica local | [Poly Haven — Island Tree 02](https://polyhaven.com/a/island_tree_02), Poly Haven | CC0 1.0 |
| `nature/polyhaven/wild-rooibos-optimized.glb` | Arbusto 3D genérico usado como referência visual de vegetação costeira; modelo reduzido a aproximadamente 1,5 mil triângulos; a espécie do asset não é apresentada como nativa da APA | [Poly Haven — Wild Rooibos Bush](https://polyhaven.com/a/wild_rooibos_bush), Poly Haven | CC0 1.0 |
| `environments/coastal-sunrise-1k.hdr` | Imagem HDR de ambiente para iluminação indireta e reflexos PBR; usada apenas como referência de luz, não como céu ou local do jogo | [Poly Haven — Blouberg Sunrise 1](https://polyhaven.com/a/blouberg_sunrise_1), Poly Haven | CC0 1.0 |

Os scripts [tools/prepare_glb_cutouts.py](../../../tools/prepare_glb_cutouts.py) e [tools/optimize_glb_asset.py](../../../tools/optimize_glb_asset.py) documentam a recuperação de transparência das folhas e a redução/normalização dos modelos com Pillow e Blender. Os modelos de vegetação permanecem recursos ilustrativos; não sustentam afirmações de ocorrência de espécies na APA.
| `characters/kenney-protagonists/character-feminine.glb` | Iuna: modelo humano feminino esquelético, substituindo a silhueta procedural; animações idle/walk/run/jump são reorientadas ao esqueleto | [Kenney — Animated Characters Protagonists](https://kenney.nl/assets/animated-characters-protagonists), Kenney | CC0 1.0 |
| `characters/kenney-protagonists/{idle,walk,run,jump}.glb` | Clipes esqueléticos do personagem humano feminino | [Kenney — Animated Characters Protagonists](https://kenney.nl/assets/animated-characters-protagonists), Kenney | CC0 1.0 |
| `characters/kenney-protagonists/skater-feminine.png` | Atlas UV do personagem feminino, aplicado ao modelo GLB como textura base | [Kenney — Animated Characters Protagonists](https://kenney.nl/assets/animated-characters-protagonists), Kenney | CC0 1.0 |
| `characters/kenney-protagonists/iuna-{restinga,ocean,sunset,forest}.png` | Variantes de roupa preparadas a partir do atlas UV CC0; jaqueta e calça usam paletas da personagem e da guia | [Kenney — Animated Characters Protagonists](https://kenney.nl/assets/animated-characters-protagonists), base por Kenney, variantes procedurais locais | CC0 1.0 |
