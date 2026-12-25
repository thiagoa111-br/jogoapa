"""Normalize, decimate, and export a single CC0 glTF asset with Blender.

Example (from repository root):
  blender --background --python tools/optimize_glb_asset.py -- \
    --input build/source/tree.gltf --output public/assets/models/tree.glb \
    --height 10 --triangles 14000

The source file and its texture folder must remain together. Images are packed
into the resulting GLB so the runtime needs only one local request per model.
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

import bpy
from mathutils import Matrix, Vector


def arguments() -> argparse.Namespace:
    raw = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--height", required=True, type=float)
    parser.add_argument("--triangles", required=True, type=int)
    return parser.parse_args(raw)


def main() -> None:
    args = arguments()
    source = args.input.resolve()
    destination = args.output.resolve()
    if not source.is_file():
        raise FileNotFoundError(source)
    if args.height <= 0 or args.triangles <= 0:
        raise ValueError("height and triangles must be positive")

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(source))
    meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    if not meshes:
        raise RuntimeError(f"No renderable meshes found in {source}")

    bpy.ops.object.select_all(action="DESELECT")
    for obj in meshes:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    if len(meshes) > 1:
        bpy.ops.object.join()
    asset = bpy.context.view_layer.objects.active

    world_matrix = asset.matrix_world.copy()
    world_points = [world_matrix @ Vector(corner) for corner in asset.bound_box]
    low = Vector((min(v.x for v in world_points), min(v.y for v in world_points), min(v.z for v in world_points)))
    high = Vector((max(v.x for v in world_points), max(v.y for v in world_points), max(v.z for v in world_points)))
    size = high - low
    if size.y <= 1e-5:
        raise RuntimeError("Asset has no usable vertical extent")
    center_x = (low.x + high.x) * 0.5
    center_z = (low.z + high.z) * 0.5
    factor = args.height / size.y
    for vertex in asset.data.vertices:
        point = world_matrix @ vertex.co
        vertex.co = ((point.x - center_x) * factor, (point.y - low.y) * factor, (point.z - center_z) * factor)
    asset.matrix_world = Matrix.Identity(4)
    asset.location = (0.0, 0.0, 0.0)
    asset.rotation_euler = (0.0, 0.0, 0.0)
    asset.scale = (1.0, 1.0, 1.0)

    before = sum(len(polygon.vertices) - 2 for polygon in asset.data.polygons)
    ratio = min(1.0, args.triangles / max(1, before))
    if ratio < 0.999:
        modifier = asset.modifiers.new("Controlled game-ready reduction", "DECIMATE")
        modifier.decimate_type = "COLLAPSE"
        modifier.ratio = ratio
        bpy.context.view_layer.objects.active = asset
        bpy.ops.object.modifier_apply(modifier=modifier.name)
    after = sum(len(polygon.vertices) - 2 for polygon in asset.data.polygons)

    for image in bpy.data.images:
        if image.source == "FILE" and image.size[0] > 0:
            try:
                image.pack()
            except RuntimeError:
                pass

    destination.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    asset.select_set(True)
    bpy.context.view_layer.objects.active = asset
    bpy.ops.export_scene.gltf(
        filepath=str(destination),
        export_format="GLB",
        export_image_format="AUTO",
        export_materials="EXPORT",
        export_texcoords=True,
        export_normals=True,
        export_apply=True,
        use_selection=True,
    )
    print(f"Optimized {source.name}: {before:,} → {after:,} triangles; {destination.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
