shader_type spatial;
render_mode blend_mix, depth_draw_opaque, cull_back, diffuse_burley, specular_schlick_ggx;

uniform vec3 deep_color : source_color = vec3(0.025, 0.16, 0.22);
uniform vec3 shallow_color : source_color = vec3(0.12, 0.38, 0.38);
uniform float wave_height = 0.13;
uniform float wave_speed = 0.62;
uniform float wave_scale = 0.055;

varying vec3 world_position;
varying float wave_value;

void vertex() {
	world_position = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	float phase = TIME * wave_speed;
	float phase_x = world_position.x * wave_scale + phase;
	float phase_z = world_position.z * wave_scale * 1.42 - phase * 0.77;
	wave_value = sin(phase_x) * 0.58 + sin(phase_z) * 0.42;
	VERTEX.y += wave_value * wave_height;
	float slope_x = cos(phase_x) * wave_scale * 0.58 * wave_height;
	float slope_z = cos(phase_z) * wave_scale * 1.42 * 0.42 * wave_height;
	NORMAL = normalize(vec3(-slope_x, 1.0, -slope_z));
}

void fragment() {
	float glint = pow(max(0.0, dot(normalize(NORMAL), normalize(VIEW + vec3(0.0, 1.0, 0.0)))), 32.0);
	ALBEDO = mix(deep_color, shallow_color, clamp((world_position.x - 54.0) / 55.0, 0.0, 1.0)) + vec3(glint * 0.16);
	ROUGHNESS = 0.23;
	METALLIC = 0.04;
	SPECULAR = 0.62;
}
