from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSET = ROOT / 'public/assets/models/characters/kenney-protagonists'
SOURCE = ASSET / 'skater-feminine.png'
PALETTES = {
    'restinga': ((44, 82, 58), (116, 94, 63)),
    'ocean': ((43, 83, 119), (186, 178, 145)),
    'sunset': ((130, 62, 43), (72, 64, 57)),
    'forest': ((75, 86, 46), (100, 76, 51)),
}

image = Image.open(SOURCE).convert('RGBA')
width, height = image.size
pixels = image.load()

def shade(base, factor):
    factor = max(0.65, min(1.28, factor))
    return tuple(max(0, min(255, round(channel * factor))) for channel in base)

for name, (jacket, trousers) in PALETTES.items():
    output = image.copy()
    out = output.load()
    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            if not a:
                continue
            # UV island for the dark torso panel; retain its original painted shading.
            if 128 <= x < 486 and 490 <= y < 1000 and max(r, g, b) < 92:
                luminance = (r * .2126 + g * .7152 + b * .0722) / 40
                out[x, y] = (*shade(jacket, luminance), a)
            # Red sleeve/side panels in the same outfit atlas.
            elif ((y >= 490 and x < 640) or (130 <= y < 525 and 640 <= x < 825)) and r > g * 1.75 and r > b * 1.55 and r > 115:
                luminance = (r * .2126 + g * .7152 + b * .0722) / 190
                out[x, y] = (*shade(jacket, luminance), a)
            # Lower-right UV island is the trousers; recolor its dark cloth only.
            elif x >= 610 and y >= 760 and max(r, g, b) < 84:
                luminance = (r * .2126 + g * .7152 + b * .0722) / 40
                out[x, y] = (*shade(trousers, luminance), a)
    output.save(ASSET / f'iuna-{name}.png', optimize=True)
