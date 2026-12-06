import math
import pathlib
import bpy

# Reset scene cleanly
bpy.ops.wm.read_factory_settings(use_empty=True)

# Create materials (Principled BSDF PBR)
def make_pbr_material(name, base_color, metallic, roughness, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = (*base_color, 1.0)
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
        if emission is not None and "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat

mat_obsidian = make_pbr_material(
    "MatteObsidian",
    base_color=(0.045, 0.045, 0.055),
    metallic=0.35,
    roughness=0.42,
)
mat_bronze = make_pbr_material(
    "BrushedBronze",
    base_color=(0.784, 0.663, 0.494),
    metallic=0.92,
    roughness=0.22,
    emission=(0.784, 0.663, 0.494),
    emission_strength=0.08,
)
mat_ivory = make_pbr_material(
    "WarmIvory",
    base_color=(0.949, 0.937, 0.914),
    metallic=0.15,
    roughness=0.28,
    emission=(0.949, 0.937, 0.914),
    emission_strength=0.12,
)

# 1. Core faceted geometric prism (Icosahedron with slight bevel)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.68, location=(0, 0, 0))
core = bpy.context.active_object
core.name = "ObsidianCore"
core.data.materials.append(mat_obsidian)
bevel = core.modifiers.new(name="Bevel", type="BEVEL")
bevel.width = 0.028
bevel.segments = 1

# 2. Outer machined bronze gimbal ring 1
bpy.ops.mesh.primitive_torus_add(
    major_radius=1.18,
    minor_radius=0.022,
    major_segments=36,
    minor_segments=8,
    location=(0, 0, 0),
    rotation=(math.radians(62), math.radians(18), 0),
)
ring1 = bpy.context.active_object
ring1.name = "BronzeGimbalOuter"
ring1.data.materials.append(mat_bronze)

# 3. Inner offset gimbal ring 2
bpy.ops.mesh.primitive_torus_add(
    major_radius=0.94,
    minor_radius=0.014,
    major_segments=32,
    minor_segments=8,
    location=(0, 0, 0),
    rotation=(math.radians(-42), math.radians(52), 0),
)
ring2 = bpy.context.active_object
ring2.name = "BronzeGimbalInner"
ring2.data.materials.append(mat_bronze)

# 4. Precision calibration nodes on orbital ring
node_positions = [
    (1.18, 0.0, 0.0),
    (-1.18, 0.0, 0.0),
    (0.0, 0.85, 0.82),
    (0.0, -0.85, -0.82),
]
for idx, pos in enumerate(node_positions):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.048, location=pos)
    node = bpy.context.active_object
    node.name = f"CalibrationNode_{idx + 1}"
    node.data.materials.append(mat_ivory)

# Export lightweight binary GLTF (.glb)
dest = pathlib.Path(r"D:\best-website\public\models\studio-prism.glb")
dest.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.export_scene.gltf(
    filepath=str(dest),
    export_format="GLB",
    export_apply=True,
    export_materials="EXPORT",
    export_draco_mesh_compression_enable=False,
)
print(f"Exported GLB: {dest} ({dest.stat().st_size} bytes)")
