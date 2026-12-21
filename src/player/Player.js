import * as THREE from 'three';
const WALK_SPEED = 4.2, SPRINT_SPEED = 6.4, ACCEL = 12, GRAVITY = 18, JUMP_V = 6.5, EYE = 1.65, RADIUS = .35;
export class Player {
  constructor(camera, input, world) {
    this.camera = camera; this.input = input; this.world = world;
    this.pos = new THREE.Vector3(0, EYE, 8); this.vel = new THREE.Vector3();
    this.onGround = true; this.health = 100; this.maxHealth = 100;
  }
  get position() { return this.pos; }
  update(dt) {
    const yaw = this.camera.rotation.y;
    const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const wish = new THREE.Vector3();
    if (this.input.isDown('KeyW')) wish.add(forward);
    if (this.input.isDown('KeyS')) wish.sub(forward);
    if (this.input.isDown('KeyD')) wish.add(right);
    if (this.input.isDown('KeyA')) wish.sub(right);
    if (wish.lengthSq()) wish.normalize();
    const speed = (this.input.isDown('ShiftLeft') || this.input.isDown('ShiftRight')) ? SPRINT_SPEED : WALK_SPEED;
    this.vel.x += (wish.x * speed - this.vel.x) * Math.min(1, ACCEL * dt);
    this.vel.z += (wish.z * speed - this.vel.z) * Math.min(1, ACCEL * dt);
    if (this.onGround && this.input.isDown('Space')) { this.vel.y = JUMP_V; this.onGround = false; }
    this.vel.y -= GRAVITY * dt;
    this.pos.x += this.vel.x * dt; this.resolveAxis('x');
    this.pos.z += this.vel.z * dt; this.resolveAxis('z');
    this.pos.y += this.vel.y * dt; this.resolveVertical();
    this.camera.position.copy(this.pos);
  }
  playerBox() {
    return new THREE.Box3().setFromCenterAndSize(this.pos, new THREE.Vector3(RADIUS * 2, EYE * 2, RADIUS * 2));
  }
  resolveAxis(axis) {
    for (const c of this.world.colliders) {
      const box = this.playerBox();
      if (!box.intersectsBox(c)) continue;
      const center = c.getCenter(new THREE.Vector3());
      if (axis === 'x') {
        const sign = this.pos.x >= center.x ? 1 : -1;
        this.pos.x = (sign > 0 ? c.max.x : c.min.x) + sign * RADIUS; this.vel.x = 0;
      } else {
        const sign = this.pos.z >= center.z ? 1 : -1;
        this.pos.z = (sign > 0 ? c.max.z : c.min.z) + sign * RADIUS; this.vel.z = 0;
      }
    }
  }
  resolveVertical() {
    if (this.pos.y <= EYE && this.vel.y <= 0) { this.pos.y = EYE; this.vel.y = 0; this.onGround = true; }
    else this.onGround = false;
    for (const c of this.world.colliders) {
      if (this.playerBox().intersectsBox(c) && this.pos.y < c.max.y) {
        this.pos.y = c.min.y - EYE; this.vel.y = 0;
      }
    }
  }
  damage(amount) { this.health = Math.max(0, this.health - amount); }
  isDead() { return this.health <= 0; }
}