shader_type spatial;
render_mode cull_back, diffuse_burley, specular_schlick_ggx;

uniform sampler2D restinga_albedo : source_color, repeat_enable;
uniform sampler2D sand_albedo : source_color, repeat_enable;
uniform sampler2D wet_sand_albedo : source_color, repeat_enable;
uniform sampler2D granite_albedo : source_color, repeat_enable;
uniform sampler2D restinga_normal : hint_normal, repeat_enable;
uniform sampler2D sand_normal : hint_normal, repeat_enable;
uniform sampler2D wet_sand_normal : hint_normal, repeat_enable;
uniform sampler2D granite_normal : hint_normal, repeat_enable;
uniform float texture_scale = 0.095;
uniform bool detail_normals_enabled = true;

varying vec3 world_position;

void vertex() {
	world_position = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec2 uv = world_position.xz * texture_scale;
	float sand = smoothstep(13.0, 36.0, world_position.x) * (1.0 - smoothstep(56.0, 68.0, world_position.x));
	float shore = smoothstep(50.0, 57.0, world_position.x) * (1.0 - smoothstep(66.0, 78.0, world_position.x));
	float rock = smoothstep(51.0, 59.0, world_position.x) * (1.0 - smoothstep(73.0, 84.0, world_position.x));
	float dune_height = smoothstep(0.18, 1.25, world_position.y) * sand;
	float restinga = clamp(1.0 - sand + dune_height * 0.28 - rock, 0.0, 1.0);
	sand = clamp(sand - dune_height * 0.22 - rock * 0.32, 0.0, 1.0);
	float wet = shore * (1.0 - dune_height);
	rock = clamp(rock + max(0.0, world_position.y - 1.2) * 0.09, 0.0, 1.0);
	float total = max(restinga + sand + wet + rock, 0.001);
	vec4 c = texture(restinga_albedo, uv) * restinga
		+ texture(sand_albedo, uv * 1.13) * sand
		+ texture(wet_sand_albedo, uv * 1.19) * wet
		+ texture(granite_albedo, uv * 0.78) * rock;
	float r = 0.88 * restinga + 0.78 * sand + 0.55 * wet + 0.94 * rock;
	if (detail_normals_enabled) {
		vec3 n = (texture(restinga_normal, uv).rgb * 2.0 - 1.0) * restinga
			+ (texture(sand_normal, uv * 1.13).rgb * 2.0 - 1.0) * sand
			+ (texture(wet_sand_normal, uv * 1.19).rgb * 2.0 - 1.0) * wet
			+ (texture(granite_normal, uv * 0.78).rgb * 2.0 - 1.0) * rock;
		NORMAL_MAP = normalize(n / total) * 0.5 + vec3(0.5);
	}
	ALBEDO = c.rgb / total;
	ROUGHNESS = clamp(r / total, 0.16, 1.0);
	METALLIC = 0.0;
}
