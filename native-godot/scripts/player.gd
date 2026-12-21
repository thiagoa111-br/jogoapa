extends CharacterBody3D

@export var walk_speed := 5.2
@export var sprint_speed := 8.0
@export var acceleration := 18.0
@export var gravity := 19.0
@export var jump_velocity := 7.2
var animation_player: AnimationPlayer
var camera_pivot: Node3D

func _physics_process(delta: float) -> void:
	var input_2d := Input.get_vector("move_left", "move_right", "move_forward", "move_back")
	var direction := Vector3(input_2d.x, 0.0, input_2d.y)
	if camera_pivot and direction.length_squared() > 0.001:
		direction = direction.rotated(Vector3.UP, camera_pivot.global_rotation.y).normalized()
	var sprinting := Input.is_action_pressed("sprint") and direction.length_squared() > 0.001
	var target_velocity := direction * (sprint_speed if sprinting else walk_speed)
	velocity.x = move_toward(velocity.x, target_velocity.x, acceleration * delta)
	velocity.z = move_toward(velocity.z, target_velocity.z, acceleration * delta)
	if is_on_floor():
		if Input.is_action_just_pressed("jump"):
			velocity.y = jump_velocity
		else:
			velocity.y = -0.1
	else:
		velocity.y -= gravity * delta
	move_and_slide()
	if direction.length_squared() > 0.001:
		rotation.y = lerp_angle(rotation.y, atan2(direction.x, direction.z), min(1.0, delta * 12.0))
	if animation_player and animation_player.has_animation("idle"):
		var next_animation := "idle"
		if not is_on_floor() and animation_player.has_animation("jump"):
			next_animation = "jump"
		elif direction.length_squared() > 0.01:
			if sprinting and animation_player.has_animation("run"):
				next_animation = "run"
			elif animation_player.has_animation("walk"):
				next_animation = "walk"
		if animation_player.current_animation != next_animation:
			animation_player.play(next_animation, 0.16)
		animation_player.speed_scale = 1.0 if next_animation != "walk" or not sprinting else 1.42
