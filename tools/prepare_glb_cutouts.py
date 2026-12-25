"""Restore alpha cutouts for Poly Haven foliage whose source atlas is JPEG.

Poly Haven's foliage GLTF marks billboards as BLEND but ships RGB JPEG atlases.
This creates an RGBA PNG from the dark empty atlas pixels and updates the glTF
references before Blender's game-asset optimizer imports it.
Requires Pillow in the Python environment used to run this helper.
Install the optional asset-tool dependency with:
  python -m pip install -r requirements-assets.txt
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from PIL import Image


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("gltf", type=Path)
    source = parser.parse_args().gltf.resolve()
    data = json.loads(source.read_text(encoding="utf-8"))
    texture_sources = data.get("textures", [])
    image_data = data.get("images", [])
    alpha_images: set[int] = set()
    for material in data.get("materials", []):
        if material.get("alphaMode") not in {"BLEND", "MASK"}:
            continue
        texture_index = material.get("pbrMetallicRoughness", {}).get("baseColorTexture", {}).get("index")
        if texture_index is not None and texture_index < len(texture_sources):
            image_index = texture_sources[texture_index].get("source")
            if image_index is not None:
                alpha_images.add(image_index)

    if not alpha_images:
        raise RuntimeError("The glTF has no BLEND/MASK base-color texture to prepare")

    for index in sorted(alpha_images):
        item = image_data[index]
        uri = item.get("uri")
        if not uri:
            continue
        image_path = (source.parent / uri).resolve()
        with Image.open(image_path) as original:
            image = original.convert("RGBA")
        pixels = image.load()
        for y in range(image.height):
            for x in range(image.width):
                red, green, blue, _ = pixels[x, y]
                peak = max(red, green, blue)
                alpha = max(0, min(255, round((peak - 8) * 255 / 32)))
                pixels[x, y] = (red, green, blue, alpha)
        output = image_path.with_suffix(".png")
        image.save(output, optimize=True)
        item["uri"] = output.relative_to(source.parent).as_posix()
        item["mimeType"] = "image/png"

    source.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Prepared {len(alpha_images)} transparent foliage texture(s) in {source.parent}")


if __name__ == "__main__":
    main()
