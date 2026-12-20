extends CharacterBody3D

@export var walk_speed := 5.2
@export var acceleration := 18.0
@export var gravity := 19.0
var animation_player: AnimationPlayer
var camera_pivot: Node3D

func _physics_process(delta: float) -> void:
	var input_2d := Input.get_vector("move_left", "move_right", "move_forward", "move_back")
	var direction := Vector3(input_2d.x, 0.0, input_2d.y)
	if camera_pivot and direction.length_squared() > 0.001:
		direction = direction.rotated(Vector3.UP, camera_pivot.global_rotation.y).normalized()
	var target_velocity := direction * walk_speed
	velocity.x = move_toward(velocity.x, target_velocity.x, acceleration * delta)
	velocity.z = move_toward(velocity.z, target_velocity.z, acceleration * delta)
	if not is_on_floor():
		velocity.y -= gravity * delta
	else:
		velocity.y = -0.1
	move_and_slide()
	if direction.length_squared() > 0.001:
		rotation.y = lerp_angle(rotation.y, atan2(direction.x, direction.z), min(1.0, delta * 12.0))
	if animation_player and animation_player.has_animation("walk") and animation_player.has_animation("idle"):
		var next_animation := "walk" if direction.length_squared() > 0.01 else "idle"
		if animation_player.current_animation != next_animation:
			animation_player.play(next_animation, 0.18)
