extends Node3D

const PLAYER_MODEL: PackedScene = preload("res://assets/models/characters/iuna-kenney-female.glb")
const TerrainShader: Shader = preload("res://shaders/terrain.gdshader")
const WaterShader: Shader = preload("res://shaders/water.gdshader")
const NATURE := {
	"palm": preload("res://assets/models/nature/tree_palmDetailedShort.glb"),
	"palm_tall": preload("res://assets/models/nature/tree_palmTall.glb"),
	"tree": preload("res://assets/models/nature/tree_default.glb"),
	"oak": preload("res://assets/models/nature/tree_oak.glb"),
	"pine": preload("res://assets/models/nature/tree_pineTallB.glb"),
	"bush": preload("res://assets/models/nature/plant_bushDetailed.glb"),
	"grass": preload("res://assets/models/nature/grass_leafsLarge.glb"),
	"rock_a": preload("res://assets/models/nature/polyhaven/rock_07/rock_07_optimized.glb"),
	"rock_b": preload("res://assets/models/nature/polyhaven/rock_face_01/rock_face_01_optimized.glb"),
	"cliff": preload("res://assets/models/nature/coastal_cliff_01/coastal_cliff_01_optimized.glb"),
}

var player: CharacterBody3D
var player_anim: AnimationPlayer
var map_panel: Control
var objective_label: Label
var interaction_hint: Label
var journal_panel: PanelContainer
var journal_photo: TextureRect
var journal_name: Label
var journal_latin: Label
var journal_text: Label
var whale: Node3D
var time_alive := 0.0
var current_nearby := -1
var discovered: Array[String] = []
var entries: Array[Dictionary] = []
var scene_environment: Environment
var terrain_material_ref: ShaderMaterial
var quality_choice: OptionButton
var map_update_clock := 0.0
var quality_level := 2
var quality_auto := true
var quality_sample_clock := 0.0
var quality_slow_samples := 0
var quality_fast_samples := 0

func _ready() -> void:
	_setup_world()
	_build_terrain()
	_build_ocean()
	_build_coastal_assets()
	_build_whale()
	_spawn_player()
	_build_ui()
	_build_discovery_points()
	_load_progress()
	_set_quality(0)

func _process(delta: float) -> void:
	time_alive += delta
	if whale:
		whale.position.y = -0.36 + sin(time_alive * 0.74) * 0.11
		whale.rotation.z = sin(time_alive * 0.46) * 0.035
	if quality_auto:
		_update_automatic_quality(delta)
	if player and map_panel and not map_panel.expanded:
		map_update_clock += delta
		if map_update_clock >= 0.12:
			map_update_clock = 0.0
			map_panel.player_world = player.global_position
			map_panel.queue_redraw()
	_update_interaction_hint()

func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("interact"):
		_try_interact()
		get_viewport().set_input_as_handled()
	elif event.is_action_pressed("open_journal"):
		journal_panel.visible = not journal_panel.visible
		get_viewport().set_input_as_handled()
	elif event.is_action_pressed("open_map"):
		map_panel.toggle()
		get_viewport().set_input_as_handled()
	elif event is InputEventKey and event.pressed and event.keycode == KEY_ESCAPE:
		if map_panel.expanded:
			map_panel.toggle()
		elif journal_panel.visible:
			journal_panel.visible = false
		else:
			Input.mouse_mode = Input.MOUSE_MODE_VISIBLE if Input.mouse_mode == Input.MOUSE_MODE_CAPTURED else Input.MOUSE_MODE_CAPTURED
		get_viewport().set_input_as_handled()
	elif event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT and Input.mouse_mode == Input.MOUSE_MODE_VISIBLE:
		Input.mouse_mode = Input.MOUSE_MODE_CAPTURED
		get_viewport().set_input_as_handled()
	elif event is InputEventMouseMotion and Input.mouse_mode == Input.MOUSE_MODE_CAPTURED:
		if player and player.has_meta("camera_pivot"):
			var pivot: Node3D = player.get_meta("camera_pivot")
			pivot.rotation.y -= event.relative.x * 0.0028
			pivot.rotation.x = clamp(pivot.rotation.x - event.relative.y * 0.0018, deg_to_rad(5.0), deg_to_rad(36.0))

func _setup_world() -> void:
	var world := WorldEnvironment.new()
	world.name = "Southern Atlantic atmosphere"
	scene_environment = Environment.new()
	scene_environment.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	var sky_material := PanoramaSkyMaterial.new()
	sky_material.panorama = load("res://assets/environments/belfast_sunset_2k.hdr") as Texture2D
	sky_material.energy_multiplier = 0.78
	sky.sky_material = sky_material
	scene_environment.sky = sky
	scene_environment.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	scene_environment.tonemap_exposure = 1.08
	scene_environment.tonemap_white = 5.2
	scene_environment.background_energy_multiplier = 0.62
	scene_environment.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	scene_environment.ambient_light_sky_contribution = 0.72
	scene_environment.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	scene_environment.fog_enabled = true
	scene_environment.fog_light_color = Color("9bb8b1")
	scene_environment.fog_density = 0.004
	scene_environment.ssao_enabled = true
	scene_environment.ssao_radius = 2.1
	scene_environment.ssao_intensity = 1.05
	scene_environment.ssr_enabled = true
	scene_environment.ssr_max_steps = 48
	scene_environment.glow_enabled = true
	scene_environment.glow_intensity = 0.28
	world.environment = scene_environment
	add_child(world)
	var sun := DirectionalLight3D.new()
	sun.name = "Warm coastal sun"
	sun.rotation = Vector3(deg_to_rad(-42.0), deg_to_rad(-34.0), deg_to_rad(0.0))
	sun.light_color = Color("ffe3bf")
	sun.light_energy = 1.55
	sun.shadow_enabled = true
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
	sun.directional_shadow_max_distance = 95.0
	sun.directional_shadow_blend_splits = true
	sun.shadow_bias = 0.045
	add_child(sun)
	var fill := DirectionalLight3D.new()
	fill.name = "Cool ocean fill"
	fill.rotation = Vector3(deg_to_rad(-20.0), deg_to_rad(154.0), 0.0)
	fill.light_color = Color("9fcbd0")
	fill.light_energy = 0.22
	add_child(fill)

func _terrain_height(x: float, z: float) -> float:
	var rolling: float = sin(x * 0.047 + z * 0.031) * 0.3 + sin(z * 0.091 - x * 0.022) * 0.16
	var dune_center: float = exp(-pow((x - 35.0) / 18.0, 2.0)) * exp(-pow((z + 38.0) / 80.0, 2.0))
	var dune: float = dune_center * (0.72 + max(0.0, sin(x * 0.12 + z * 0.037)) * 1.32)
	var inland_hills: float = exp(-pow((x + 48.0) / 41.0, 2.0)) * (0.75 + sin(z * 0.031 + x * 0.04) * 0.7)
	var shore_blend: float = smoothstep(57.0, 76.0, x)
	var height: float = (0.32 + rolling + dune + inland_hills) * (1.0 - shore_blend) - 0.42 * shore_blend
	return clampf(height, -0.55, 4.2)

func _build_terrain() -> void:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var nx := 88
	var nz := 104
	var min_x := -92.0
	var min_z := -116.0
	var dx := 2.23
	var dz := 2.23
	for iz in range(nz):
		for ix in range(nx):
			var x0 := min_x + ix * dx
			var x1 := x0 + dx
			var z0 := min_z + iz * dz
			var z1 := z0 + dz
			var a := Vector3(x0, _terrain_height(x0, z0), z0)
			var b := Vector3(x1, _terrain_height(x1, z0), z0)
			var c := Vector3(x0, _terrain_height(x0, z1), z1)
			var d := Vector3(x1, _terrain_height(x1, z1), z1)
			_add_terrain_vertex(st, a)
			_add_terrain_vertex(st, c)
			_add_terrain_vertex(st, b)
			_add_terrain_vertex(st, b)
			_add_terrain_vertex(st, c)
			_add_terrain_vertex(st, d)
	st.generate_normals()
	var mesh := st.commit()
	var ground := MeshInstance3D.new()
	ground.name = "Blended coastal terrain"
	ground.mesh = mesh
	terrain_material_ref = _terrain_material()
	ground.material_override = terrain_material_ref
	add_child(ground)
	var body := StaticBody3D.new()
	body.name = "Terrain collision"
	var collision := CollisionShape3D.new()
	collision.shape = mesh.create_trimesh_shape()
	body.add_child(collision)
	add_child(body)

func _add_terrain_vertex(st: SurfaceTool, v: Vector3) -> void:
	st.set_uv(Vector2(v.x, v.z) * 0.095)
	st.set_color(Color(1.0, 1.0, 1.0, 1.0))
	st.add_vertex(v)

func _terrain_material() -> ShaderMaterial:
	var material := ShaderMaterial.new()
	material.shader = TerrainShader
	var pairs := {
		"restinga": "restinga",
		"sand": "dry-sand",
		"wet_sand": "wet-sand",
		"granite": "granite",
	}
	for key in pairs:
		var prefix: String = key
		var stem: String = pairs[key]
		material.set_shader_parameter(prefix + "_albedo", load("res://assets/textures/coastal/%s.jpg" % stem))
		material.set_shader_parameter(prefix + "_normal", load("res://assets/textures/coastal/%s-normal.jpg" % stem))
	return material

func _build_ocean() -> void:
	var plane := PlaneMesh.new()
	plane.size = Vector2(118.0, 260.0)
	plane.subdivide_width = 46
	plane.subdivide_depth = 90
	var water_mesh := MeshInstance3D.new()
	water_mesh.name = "Animated Atlantic water"
	water_mesh.mesh = plane
	water_mesh.position = Vector3(112.0, 0.04, 0.0)
	var material := ShaderMaterial.new()
	material.shader = WaterShader
	water_mesh.material_override = material
	add_child(water_mesh)

func _build_coastal_assets() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 442011
	for i in range(88):
		var x := rng.randf_range(-82.0, 26.0)
		var z := rng.randf_range(-104.0, 102.0)
		if absf(x + 14.0) < 18.0 and absf(z) < 21.0:
			continue
		if x > 14.0 and absf(z) < 58.0:
			continue
		var tree: PackedScene = NATURE.tree if i % 3 == 0 else NATURE.oak if i % 4 == 0 else NATURE.pine
		_queue_model(tree, Vector3(x, _terrain_height(x, z), z), rng.randf_range(0.72, 1.32), rng.randf_range(-PI, PI))
	for i in range(42):
		var x := rng.randf_range(-68.0, 53.0)
		var z := rng.randf_range(-108.0, 108.0)
		if x > 17.0 and absf(z) < 61.0:
			continue
		_queue_model(NATURE.bush, Vector3(x, _terrain_height(x, z), z), rng.randf_range(0.55, 1.14), rng.randf_range(-PI, PI))
	for i in range(68):
		var x := rng.randf_range(8.0, 53.0)
		var z := rng.randf_range(-108.0, 108.0)
		if absf(x - 34.0) < 7.0 and absf(z + 38.0) < 18.0:
			continue
		_queue_model(NATURE.grass, Vector3(x, _terrain_height(x, z), z), rng.randf_range(0.65, 1.18), rng.randf_range(-PI, PI))
	for i in range(8):
		var x := rng.randf_range(54.0, 72.0)
		var z := rng.randf_range(-70.0, 78.0)
		var rock: PackedScene = NATURE.rock_a if i % 2 == 0 else NATURE.rock_b
		var rock_scale := rng.randf_range(12.0, 18.0) if i % 2 == 0 else rng.randf_range(0.48, 0.72)
		_queue_model(rock, Vector3(x, _terrain_height(x, z) - 0.08, z), rock_scale, rng.randf_range(-PI, PI))
	for i in range(8):
		var x := rng.randf_range(29.0, 44.0)
		var z := rng.randf_range(-88.0, -18.0)
		_queue_model(NATURE.palm, Vector3(x, _terrain_height(x, z), z), rng.randf_range(0.82, 1.12), rng.randf_range(-PI, PI))
	_queue_model(NATURE.palm_tall, Vector3(22.0, _terrain_height(22.0, -24.0), -24.0), 1.15, -0.7)
	_queue_model(NATURE.cliff, Vector3(68.0, _terrain_height(68.0, 48.0) - 0.08, 48.0), 0.48, PI * 0.5)
	_queue_model(NATURE.cliff, Vector3(67.0, _terrain_height(67.0, -56.0) - 0.08, -56.0), 0.4, PI * 0.5 + 0.28)
	_flush_model_batches()

var model_batches: Dictionary = {}

func _queue_model(scene: PackedScene, at: Vector3, scale_value: float, yaw: float) -> void:
	var key := scene.resource_path
	if not model_batches.has(key):
		model_batches[key] = {"scene": scene, "transforms": []}
	var transform := Transform3D(Basis(Vector3.UP, yaw).scaled(Vector3.ONE * scale_value), at)
	model_batches[key].transforms.append(transform)

func _flush_model_batches() -> void:
	for batch: Dictionary in model_batches.values():
		var source := (batch.scene as PackedScene).instantiate() as Node3D
		var source_meshes: Array[MeshInstance3D] = []
		_collect_meshes(source, Transform3D.IDENTITY, source_meshes)
		for source_mesh: MeshInstance3D in source_meshes:
			if source_mesh.mesh == null:
				continue
			var instances := MultiMeshInstance3D.new()
			instances.name = "%s instances" % source_mesh.name
			var multi := MultiMesh.new()
			multi.transform_format = MultiMesh.TRANSFORM_3D
			multi.mesh = source_mesh.mesh
			multi.instance_count = batch.transforms.size()
			var mesh_local: Transform3D = source_mesh.get_meta("batch_local_transform")
			for i in range(batch.transforms.size()):
				multi.set_instance_transform(i, batch.transforms[i] * mesh_local)
			instances.multimesh = multi
			instances.material_override = source_mesh.material_override
			instances.cast_shadow = source_mesh.cast_shadow
			instances.visibility_range_end = 145.0
			instances.visibility_range_end_margin = 18.0
			instances.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_SELF
			add_child(instances)
		source.free()
	model_batches.clear()


func _collect_meshes(node: Node, parent_transform: Transform3D, output: Array[MeshInstance3D]) -> void:
	var current_transform := parent_transform
	if node is Node3D:
		current_transform = parent_transform * (node as Node3D).transform
	if node is MeshInstance3D:
		node.set_meta("batch_local_transform", current_transform)
		output.append(node)
	for child in node.get_children():
		_collect_meshes(child, current_transform, output)

func _build_whale() -> void:
	whale = Node3D.new()
	whale.name = "Educational southern right whale simulation"
	whale.position = Vector3(105.0, -0.36, 33.0)
	var body := MeshInstance3D.new()
	body.name = "Organic whale body silhouette"
	body.mesh = _make_whale_body()
	var mat := StandardMaterial3D.new()
	mat.albedo_color = Color("242f31")
	mat.roughness = 0.82
	mat.metallic = 0.0
	mat.cull_mode = BaseMaterial3D.CULL_DISABLED
	body.material_override = mat
	whale.add_child(body)
	for i in range(7):
		var callosity := MeshInstance3D.new()
		var mesh := SphereMesh.new()
		mesh.radius = 0.13 + float(i % 3) * 0.035
		mesh.height = mesh.radius * 1.4
		callosity.mesh = mesh
		var callosity_mat := StandardMaterial3D.new()
		callosity_mat.albedo_color = Color("b8a989")
		callosity_mat.roughness = 0.95
		callosity.material_override = callosity_mat
		callosity.position = Vector3(sin(float(i) * 1.7) * 0.62, 0.73, 3.65 + float(i % 3) * 0.22)
		whale.add_child(callosity)
	var fluke := MeshInstance3D.new()
	fluke.mesh = _make_flukes()
	fluke.material_override = mat
	fluke.position.z = -4.75
	whale.add_child(fluke)
	add_child(whale)

func _make_whale_body() -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var rings := 40
	var around := 32
	for ring in range(rings):
		var t0 := float(ring) / float(rings - 1)
		var t1 := float(ring + 1) / float(rings - 1)
		if ring == rings - 1:
			break
		for side in range(around):
			var a0 := TAU * float(side) / float(around)
			var a1 := TAU * float(side + 1) / float(around)
			var v0 := _whale_point(t0, a0)
			var v1 := _whale_point(t0, a1)
			var v2 := _whale_point(t1, a0)
			var v3 := _whale_point(t1, a1)
			st.add_vertex(v0)
			st.add_vertex(v2)
			st.add_vertex(v1)
			st.add_vertex(v1)
			st.add_vertex(v2)
			st.add_vertex(v3)
	st.generate_normals()
	return st.commit()

func _whale_point(t: float, angle: float) -> Vector3:
	var longitudinal := t * 10.4 - 5.2
	var body_shape := pow(max(0.0, sin(PI * t)), 0.62)
	var head_bulge := 1.0 + 0.13 * exp(-pow((t - 0.8) / 0.12, 2.0))
	var x := cos(angle) * 1.35 * body_shape * head_bulge
	var y := sin(angle) * 0.92 * body_shape * head_bulge
	return Vector3(x, y, longitudinal)

func _make_flukes() -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var left := PackedVector3Array([Vector3(0, 0, 0), Vector3(-0.65, 0.08, -0.35), Vector3(-2.05, 0.05, -0.92), Vector3(-1.55, 0.0, 0.28), Vector3(0, 0.0, 0.34)])
	var right := PackedVector3Array([Vector3(0, 0, 0), Vector3(0.65, 0.08, -0.35), Vector3(2.05, 0.05, -0.92), Vector3(1.55, 0.0, 0.28), Vector3(0, 0.0, 0.34)])
	for points in [left, right]:
		for i in range(points.size() - 2):
			st.add_vertex(points[0])
			st.add_vertex(points[i + 1])
			st.add_vertex(points[i + 2])
	st.generate_normals()
	return st.commit()

func _spawn_player() -> void:
	player = CharacterBody3D.new()
	player.name = "Iuna"
	player.set_script(load("res://scripts/player.gd"))
	player.position = Vector3(-12.0, _terrain_height(-12.0, 4.0) + 0.12, 4.0)
	var capsule := CollisionShape3D.new()
	var capsule_shape := CapsuleShape3D.new()
	capsule_shape.radius = 0.34
	capsule_shape.height = 1.68
	capsule.position.y = 0.84
	capsule.shape = capsule_shape
	player.add_child(capsule)
	var model := PLAYER_MODEL.instantiate() as Node3D
	model.name = "Rigged Iuna — Kenney Mini Character"
	model.scale = Vector3.ONE * 1.8
	model.position.y = -0.02
	player.add_child(model)
	player_anim = _find_animation_player(model)
	player.animation_player = player_anim
	if player_anim and player_anim.has_animation("idle"):
		player_anim.play("idle")
	var pivot := Node3D.new()
	pivot.name = "Third person camera pivot"
	pivot.position.y = 1.75
	pivot.rotation.x = deg_to_rad(15.0)
	player.add_child(pivot)
	var arm := SpringArm3D.new()
	arm.spring_length = 7.8
	arm.margin = 0.18
	arm.collision_mask = 1
	pivot.add_child(arm)
	var camera := Camera3D.new()
	camera.current = true
	camera.fov = 61.0
	camera.near = 0.08
	camera.far = 260.0
	arm.add_child(camera)
	player.camera_pivot = pivot
	player.set_meta("camera_pivot", pivot)
	add_child(player)
	Input.mouse_mode = Input.MOUSE_MODE_CAPTURED

func _find_animation_player(node: Node) -> AnimationPlayer:
	if node is AnimationPlayer:
		return node
	for child in node.get_children():
		var found := _find_animation_player(child)
		if found:
			return found
	return null

func _build_discovery_points() -> void:
	entries = [
		{"id": "butia", "name": "Butiá-da-praia", "latin": "Butia catarinensis", "habitat": "Restinga costeira", "photo": "res://assets/wildlife/butia-catarinensis.webp", "position": Vector3(22.0, _terrain_height(22.0, -24.0) + 0.3, -24.0), "text": "Palmeira associada a ambientes costeiros arenosos do sul do Brasil. Os frutos alimentam animais e também fazem parte da cultura regional. Esta localização é uma representação didática; a ocorrência exata deve ser consultada em fontes botânicas."},
		{"id": "lizard", "name": "Lagarto-de-Imbituba", "latin": "Tropidurus imbituba", "habitat": "Costão rochoso", "photo": "res://assets/wildlife/tropidurus-imbituba.webp", "position": Vector3(58.0, _terrain_height(58.0, 28.0) + 0.6, 28.0), "text": "Espécie ligada aos afloramentos rochosos costeiros na região de Imbituba. Observe sem tocar, capturar ou perseguir. O encontro no jogo é ilustrativo e não comprova presença neste ponto."},
		{"id": "tuco", "name": "Tuco-tuco-das-dunas", "latin": "Ctenomys minutus", "habitat": "Dunas do setor sul", "photo": "res://assets/wildlife/tuco-tuco-das-dunas.webp", "position": Vector3(38.0, _terrain_height(38.0, -50.0) + 0.2, -50.0), "text": "Roedor subterrâneo que constrói galerias em solo arenoso. Evite pisar em dunas vegetadas ou perturbar tocas. A representação ao sul da APA é didática e não georreferenciada."},
		{"id": "whale", "name": "Baleia-franca-austral", "latin": "Eubalaena australis", "habitat": "Águas costeiras do sul do Brasil", "photo": "res://assets/wildlife/baleia-franca-austral.webp", "position": Vector3(53.0, _terrain_height(53.0, 34.0) + 1.0, 34.0), "text": "A baleia-franca-austral é um dos valores de conservação da APA. Esta aparição é uma simulação educativa e não um registro, previsão sazonal ou orientação de observação. Na natureza, observe de locais autorizados e mantenha distância."},
	]
	for entry in entries:
		var marker := MeshInstance3D.new()
		var sphere := SphereMesh.new()
		sphere.radius = 0.12
		sphere.height = 0.24
		marker.mesh = sphere
		marker.position = entry.position + Vector3(0.0, 1.2, 0.0)
		var material := StandardMaterial3D.new()
		material.albedo_color = Color("f2ca70")
		material.emission_enabled = true
		material.emission = Color("de9a37")
		material.emission_energy_multiplier = 0.8
		marker.material_override = material
		add_child(marker)

func _build_ui() -> void:
	var layer := CanvasLayer.new()
	layer.name = "Field interface"
	add_child(layer)
	var root := Control.new()
	root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	layer.add_child(root)
	var top := PanelContainer.new()
	top.position = Vector2(24.0, 22.0)
	top.custom_minimum_size = Vector2(408.0, 104.0)
	top.add_theme_stylebox_override("panel", _panel_style(Color(0.025, 0.09, 0.10, 0.84), Color("c9ae74")))
	root.add_child(top)
	var top_box := VBoxContainer.new()
	top_box.add_theme_constant_override("separation", 5)
	top.add_child(top_box)
	var title := Label.new()
	title.text = "IUNA  ·  ENSEADA DO VENTO"
	title.add_theme_font_size_override("font_size", 18)
	title.add_theme_color_override("font_color", Color("f4d8a5"))
	top_box.add_child(title)
	objective_label = Label.new()
	objective_label.text = "Missão 1 · Observe a restinga e encontre o butiá"
	objective_label.add_theme_font_size_override("font_size", 14)
	top_box.add_child(objective_label)
	var hint := Label.new()
	hint.text = "WASD mover  ·  E observar  ·  J diário  ·  M mapa  ·  Clique para capturar/soltar câmera"
	hint.position = Vector2(24.0, 820.0)
	hint.add_theme_font_size_override("font_size", 13)
	hint.add_theme_color_override("font_color", Color("f2ead8"))
	root.add_child(hint)
	interaction_hint = Label.new()
	interaction_hint.text = "E · Observar"
	interaction_hint.visible = false
	interaction_hint.add_theme_font_size_override("font_size", 18)
	interaction_hint.add_theme_color_override("font_color", Color("fff2d2"))
	interaction_hint.set_anchors_and_offsets_preset(Control.PRESET_CENTER_BOTTOM)
	interaction_hint.position = Vector2(-90.0, -94.0)
	root.add_child(interaction_hint)
	map_panel = Control.new()
	map_panel.set_script(load("res://scripts/map_panel.gd"))
	root.add_child(map_panel)
	var right := VBoxContainer.new()
	right.anchor_left = 1.0
	right.anchor_right = 1.0
	right.offset_left = -208.0
	right.offset_right = -22.0
	right.offset_top = 216.0
	right.offset_bottom = 308.0
	root.add_child(right)
	var quality_label := Label.new()
	quality_label.text = "RENDERIZAÇÃO"
	quality_label.add_theme_font_size_override("font_size", 11)
	quality_label.add_theme_color_override("font_color", Color("ead5a5"))
	right.add_child(quality_label)
	quality_choice = OptionButton.new()
	quality_choice.add_item("Automático", 0)
	quality_choice.add_item("Econômico", 1)
	quality_choice.add_item("Equilibrado", 2)
	quality_choice.add_item("Imersivo", 3)
	quality_choice.select(0)
	quality_choice.item_selected.connect(_set_quality)
	right.add_child(quality_choice)
	_build_journal(root)

func _panel_style(background: Color, border: Color) -> StyleBoxFlat:
	var style := StyleBoxFlat.new()
	style.bg_color = background
	style.border_color = border
	style.set_border_width_all(1)
	style.set_corner_radius_all(10)
	style.content_margin_left = 16.0
	style.content_margin_right = 16.0
	style.content_margin_top = 12.0
	style.content_margin_bottom = 12.0
	style.shadow_color = Color(0.0, 0.0, 0.0, 0.28)
	style.shadow_size = 12
	return style

func _build_journal(root: Control) -> void:
	journal_panel = PanelContainer.new()
	journal_panel.visible = false
	journal_panel.set_anchors_and_offsets_preset(Control.PRESET_CENTER)
	journal_panel.offset_left = -390.0
	journal_panel.offset_top = -300.0
	journal_panel.offset_right = 390.0
	journal_panel.offset_bottom = 300.0
	journal_panel.add_theme_stylebox_override("panel", _panel_style(Color("f0e5ce"), Color("b49861")))
	root.add_child(journal_panel)
	var content := VBoxContainer.new()
	content.add_theme_constant_override("separation", 10)
	journal_panel.add_child(content)
	var heading := HBoxContainer.new()
	content.add_child(heading)
	var title := Label.new()
	title.text = "DIÁRIO DE CAMPO"
	title.add_theme_font_size_override("font_size", 22)
	title.add_theme_color_override("font_color", Color("3b5145"))
	title.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	heading.add_child(title)
	var close := Button.new()
	close.text = "Fechar · J"
	close.pressed.connect(func() -> void: journal_panel.visible = false)
	heading.add_child(close)
	var row := HBoxContainer.new()
	row.size_flags_vertical = Control.SIZE_EXPAND_FILL
	row.add_theme_constant_override("separation", 18)
	content.add_child(row)
	journal_photo = TextureRect.new()
	journal_photo.custom_minimum_size = Vector2(330.0, 265.0)
	journal_photo.expand_mode = TextureRect.EXPAND_FIT_WIDTH_PROPORTIONAL
	journal_photo.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	row.add_child(journal_photo)
	var notes := VBoxContainer.new()
	notes.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	row.add_child(notes)
	journal_name = Label.new()
	journal_name.add_theme_font_size_override("font_size", 24)
	journal_name.add_theme_color_override("font_color", Color("3b5145"))
	journal_name.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	notes.add_child(journal_name)
	journal_latin = Label.new()
	journal_latin.add_theme_font_size_override("font_size", 15)
	journal_latin.add_theme_color_override("font_color", Color("8b7350"))
	notes.add_child(journal_latin)
	journal_text = Label.new()
	journal_text.size_flags_vertical = Control.SIZE_EXPAND_FILL
	journal_text.add_theme_font_size_override("font_size", 14)
	journal_text.add_theme_color_override("font_color", Color("3c493d"))
	journal_text.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	notes.add_child(journal_text)
	var footer := Label.new()
	footer.text = "Fonte das imagens e licenças: ASSET_LICENSES.md · Cena ilustrativa; não é cartografia de campo."
	footer.add_theme_font_size_override("font_size", 11)
	footer.add_theme_color_override("font_color", Color("756e5b"))
	content.add_child(footer)
	_show_entry(0)

func _update_interaction_hint() -> void:
	if not player or journal_panel.visible or map_panel.expanded:
		interaction_hint.visible = false
		return
	current_nearby = -1
	var closest := 4.8
	for i in range(entries.size()):
		if discovered.has(entries[i].id):
			continue
		var d: float = player.global_position.distance_to(entries[i].position)
		if d < closest:
			closest = d
			current_nearby = i
	interaction_hint.visible = current_nearby >= 0
	if current_nearby >= 0:
		interaction_hint.text = "E  ·  Observar " + entries[current_nearby].name

func _try_interact() -> void:
	if current_nearby < 0:
		return
	var entry: Dictionary = entries[current_nearby]
	if not discovered.has(entry.id):
		discovered.append(entry.id)
		_save_progress()
		_show_entry(current_nearby)
		journal_panel.visible = true
		_update_objective()

func _show_entry(index: int) -> void:
	if entries.is_empty() or index < 0 or index >= entries.size():
		return
	var entry: Dictionary = entries[index]
	journal_name.text = String(entry.name)
	journal_latin.text = "%s  ·  %s" % [entry.latin, entry.habitat]
	journal_text.text = String(entry.text)
	journal_photo.texture = load(String(entry.photo)) as Texture2D

func _update_objective() -> void:
	var complete := discovered.size()
	if complete >= entries.size():
		objective_label.text = "Missão concluída · Obrigada por observar sem perturbar"
	else:
		var next: Dictionary = entries[complete]
		objective_label.text = "Missão %d · Observe: %s" % [complete + 1, next.name]

func _load_progress() -> void:
	var config := ConfigFile.new()
	if config.load("user://iuna-native.cfg") == OK:
		var values: Variant = config.get_value("progress", "discovered", [])
		if values is Array:
			for value in values:
				if entries.any(func(entry: Dictionary) -> bool: return entry.id == value):
					discovered.append(String(value))
	_update_objective()

func _save_progress() -> void:
	var config := ConfigFile.new()
	config.set_value("progress", "discovered", discovered)
	config.save("user://iuna-native.cfg")

func _set_quality(index: int) -> void:
	quality_auto = index == 0
	if quality_auto:
		quality_level = 1 if _is_low_end_adapter() else 2
	else:
		quality_level = index
	_apply_quality(quality_level)
	quality_slow_samples = 0
	quality_fast_samples = 0

func _is_low_end_adapter() -> bool:
	var adapter := (RenderingServer.get_video_adapter_vendor() + " " + RenderingServer.get_video_adapter_name()).to_lower()
	return adapter.contains("intel") or OS.get_processor_count() <= 4

func _update_automatic_quality(delta: float) -> void:
	quality_sample_clock += delta
	if quality_sample_clock < 2.0:
		return
	quality_sample_clock = 0.0
	var fps := Engine.get_frames_per_second()
	quality_slow_samples = quality_slow_samples + 1 if fps < 29 else 0
	quality_fast_samples = quality_fast_samples + 1 if fps > 52 else 0
	if quality_slow_samples >= 3 and quality_level > 1:
		quality_level -= 1
		quality_slow_samples = 0
		quality_fast_samples = 0
		_apply_quality(quality_level)
	elif quality_fast_samples >= 8 and quality_level < 3:
		quality_level += 1
		quality_fast_samples = 0
		quality_slow_samples = 0
		_apply_quality(quality_level)

func _apply_quality(level: int) -> void:
	var viewport := get_viewport()
	if terrain_material_ref:
		terrain_material_ref.set_shader_parameter("detail_normals_enabled", level >= 2)
	match level:
		1:
			scene_environment.ssao_enabled = false
			scene_environment.ssr_enabled = false
			scene_environment.glow_enabled = false
			viewport.scaling_3d_scale = 0.82
			viewport.msaa_3d = Viewport.MSAA_DISABLED
			viewport.use_taa = false
			if has_node("Warm coastal sun"):
				(get_node("Warm coastal sun") as DirectionalLight3D).shadow_enabled = false
		2:
			scene_environment.ssao_enabled = true
			scene_environment.ssr_enabled = false
			scene_environment.glow_enabled = false
			viewport.scaling_3d_scale = 0.92
			viewport.msaa_3d = Viewport.MSAA_2X
			viewport.use_taa = true
			if has_node("Warm coastal sun"):
				(get_node("Warm coastal sun") as DirectionalLight3D).shadow_enabled = true
		_:
			scene_environment.ssao_enabled = true
			scene_environment.ssr_enabled = true
			scene_environment.glow_enabled = true
			viewport.scaling_3d_scale = 1.0
			viewport.msaa_3d = Viewport.MSAA_2X
			viewport.use_taa = true
			if has_node("Warm coastal sun"):
				(get_node("Warm coastal sun") as DirectionalLight3D).shadow_enabled = true
