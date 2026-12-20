# Assets — versão nativa Godot

| Recurso | Uso | Origem | Licença |
|---|---|---|---|
| `assets/models/characters/iuna-kenney-female.glb` | Base rigada de Iuna; pacote Mini Characters 2.0 | [Kenney — Mini Characters](https://kenney.nl/assets/mini-characters) | CC0 1.0; crédito não obrigatório |
| `assets/models/nature/*.glb` | Árvores, arbustos, gramíneas e rochas ilustrativas | [Kenney — Nature Kit](https://kenney.nl/assets/nature-kit) | CC0 1.0; crédito não obrigatório |
| `assets/textures/coastal/*` | Materiais PBR de solo e costa | Poly Haven: aerial_grass_rock, coast_sand_02, damp_beach_sand_02, coast_land_rocks_01 | CC0 1.0; fontes individuais em `../public/assets/materials/coastal/ASSET_CREDITS.md` |
| `assets/wildlife/*` | Fotografias de referência do diário | iNaturalist; autores/licenças individuais | CC BY-NC; distribuição não comercial com atribuição. Consulte `../public/assets/wildlife/ATTRIBUTIONS.md` |
| `assets/maps/apa-baleia-franca-zoneamento.geojson` | Camada 2D para mapa de referência do zoneamento | ICMBio; cópia já documentada no projeto | Fonte oficial indicada em `../RESEARCH.md`; mapa simplificado, não orientação de campo |

As árvores do Kenney são modelos genéricos de asset pack. O jogo não as classifica como espécies nativas específicas. Os encontros de fauna e a enseada 3D são uma simulação educativa; não são georreferenciados. A versão com fotografias NC é destinada a uso não comercial/educativo.


## Higher-fidelity resources added

| Optimized resource | Use | Creators | Source/license |
|---|---|---|---|
| `assets/models/nature/coastal_cliff_01/coastal_cliff_01_optimized.glb` | Main coastal cliff formation | Rob Tuytel (photography/processing), Rico Cilliers (cleanup) | [Poly Haven - Coastal Cliff 01](https://polyhaven.com/a/coastal_cliff_01), CC0 1.0 |
| `assets/models/nature/polyhaven/rock_07/rock_07_optimized.glb` | Instanced photogrammetric boulder | Jenelle van Heerden | [Poly Haven - Rock 07](https://polyhaven.com/a/rock_07), CC0 1.0 |
| `assets/models/nature/polyhaven/rock_face_01/rock_face_01_optimized.glb` | Instanced coastal rock | Dario Barresi | [Poly Haven - Rock Face 01](https://polyhaven.com/a/rock_face_01), CC0 1.0 |
| `assets/environments/belfast_sunset_2k.hdr` | HDRI panorama and environment lighting | Greg Zaal (processing), Dimitrios Savva (photography), Jarod Guest (sky edits) | [Poly Haven - Belfast Sunset Pure Sky](https://polyhaven.com/a/belfast_sunset_puresky), CC0 1.0 |

The GLB models were produced with glTF Transform 4.5.1. The cliff was simplified to a 0.25 vertex ratio with maximum error 0.02; both rocks to 0.45 with maximum error 0.015. Model textures are 1K; the HDRI is 2K. Each optimized GLB uses adjacent 1K image files for base color, normal, and roughness. These assets are illustrative and do not identify local geological or biological occurrences.
