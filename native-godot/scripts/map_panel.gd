extends Control

var expanded := false
var official_map := false
var player_world := Vector3.ZERO
var _polygons: Array[Dictionary] = []
var _bounds := Rect2(0.0, 0.0, 1.0, 1.0)

func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	_load_official_zones()
	_apply_rect()

func _notification(what: int) -> void:
	if what == NOTIFICATION_RESIZED:
		queue_redraw()

func _apply_rect() -> void:
	if expanded:
		set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
		z_index = 20
	else:
		anchor_left = 1.0
		anchor_right = 1.0
		anchor_top = 0.0
		anchor_bottom = 0.0
		offset_left = -296.0
		offset_top = 22.0
		offset_right = -22.0
		offset_bottom = 204.0
		z_index = 0

func toggle() -> void:
	expanded = not expanded
	official_map = expanded
	_apply_rect()
	queue_redraw()

func _load_official_zones() -> void:
	var file := FileAccess.open("res://assets/maps/apa-baleia-franca-zoneamento.geojson", FileAccess.READ)
	if file == null:
		return
	var data: Variant = JSON.parse_string(file.get_as_text())
	if not data is Dictionary or not data.has("features"):
		return
	var min_x := INF
	var min_y := INF
	var max_x := -INF
	var max_y := -INF
	for feature in data.features:
		var geometry: Dictionary = feature.get("geometry", {})
		var polygons: Array = []
		if geometry.get("type") == "Polygon":
			polygons = [geometry.get("coordinates", [])]
		elif geometry.get("type") == "MultiPolygon":
			polygons = geometry.get("coordinates", [])
		for polygon in polygons:
			if polygon.is_empty():
				continue
			var ring: Array = polygon[0]
			var points := PackedVector2Array()
			for coordinate in ring:
				var lon := float(coordinate[0])
				var lat := float(coordinate[1])
				points.append(Vector2(lon, lat))
				min_x = min(min_x, lon)
				max_x = max(max_x, lon)
				min_y = min(min_y, lat)
				max_y = max(max_y, lat)
			if points.size() >= 3:
				_polygons.append({"points": points, "zone": String(feature.get("properties", {}).get("zone", ""))})
	if min_x < max_x and min_y < max_y:
		_bounds = Rect2(min_x, min_y, max_x - min_x, max_y - min_y)

func _draw() -> void:
	if expanded:
		draw_rect(Rect2(Vector2.ZERO, size), Color(0.025, 0.07, 0.075, 0.96))
		_draw_official_map(Rect2(Vector2(54, 80), size - Vector2(108, 150)))
		var font := ThemeDB.fallback_font
		draw_string(font, Vector2(52, 45), "ZONEAMENTO OFICIAL · ICMBio", HORIZONTAL_ALIGNMENT_LEFT, -1, 20, Color("f2d59c"))
		draw_string(font, Vector2(52, size.y - 42), "Referência cartográfica. Iuna não está georreferenciada nesta cena didática.", HORIZONTAL_ALIGNMENT_LEFT, -1, 13, Color("d8dfce"))
	else:
		draw_rect(Rect2(Vector2.ZERO, size), Color(0.025, 0.07, 0.075, 0.82))
		draw_rect(Rect2(Vector2.ZERO, size), Color("c9b17c"), false, 1.0)
		var map_rect := Rect2(Vector2(12, 32), size - Vector2(24, 44))
		draw_rect(map_rect, Color("477457"))
		draw_rect(Rect2(map_rect.position + Vector2(map_rect.size.x * 0.64, 0), Vector2(map_rect.size.x * 0.36, map_rect.size.y)), Color("357783"))
		var shore_x := map_rect.position.x + map_rect.size.x * 0.64
		draw_line(Vector2(shore_x, map_rect.position.y), Vector2(shore_x, map_rect.end.y), Color("e8d5ab"), 3.0)
		var dune_rect := Rect2(map_rect.position + Vector2(map_rect.size.x * 0.42, 0), Vector2(map_rect.size.x * 0.22, map_rect.size.y))
		draw_rect(dune_rect, Color(0.78, 0.68, 0.48, 0.75))
		var marker := Vector2(map_rect.position.x + clamp((player_world.x + 85.0) / 170.0, 0.04, 0.96) * map_rect.size.x, map_rect.position.y + clamp((player_world.z + 105.0) / 210.0, 0.04, 0.96) * map_rect.size.y)
		draw_circle(marker, 6.0, Color("f7f1df"))
		draw_arc(marker, 8.0, 0, TAU, 32, Color("173f46"), 2.0)
		var font := ThemeDB.fallback_font
		draw_string(font, Vector2(12, 20), "MAPA DA ENSEADA", HORIZONTAL_ALIGNMENT_LEFT, -1, 12, Color("f2d59c"))
		draw_string(font, Vector2(12, size.y - 10), "M · referência ICMBio", HORIZONTAL_ALIGNMENT_LEFT, -1, 10, Color("d8dfce"))

func _draw_official_map(rect: Rect2) -> void:
	draw_rect(rect, Color("bad0c3"))
	for zone in _polygons:
		var source: PackedVector2Array = zone.points
		var points := PackedVector2Array()
		for point in source:
			var x := (point.x - _bounds.position.x) / _bounds.size.x
			var y := 1.0 - (point.y - _bounds.position.y) / _bounds.size.y
			points.append(rect.position + Vector2(x * rect.size.x, y * rect.size.y))
		if points.size() < 3:
			continue
		var zone_name: String = zone.zone
		var fill := Color("708c73")
		if zone_name.to_lower().contains("intensivo"):
			fill = Color("b57454")
		elif zone_name.to_lower().contains("restrito"):
			fill = Color("7b6d89")
		elif zone_name.to_lower().contains("conflito"):
			fill = Color("aa7e4f")
		draw_colored_polygon(points, fill)
		var outline := points.duplicate()
		outline.append(points[0])
		draw_polyline(outline, Color(0.1, 0.2, 0.19, 0.65), 1.0, true)
