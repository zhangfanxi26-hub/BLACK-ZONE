import * as THREE from 'three';
export class Enemy {
  constructor(position, scene) {
    this.scene = scene; this.health = 100; this.dead = false; this.speed = 2.4;
    this.attackRange = 40; this.damage = 8; this.fireCooldown = 0; this.state = 'patrol';
    this.patrolPoints = [position.clone(), position.clone().add(new THREE.Vector3(6,0,0)), position.clone().add(new THREE.Vector3(6,0,6)), position.clone().add(new THREE.Vector3(0,0,6))];
    this.patrolIndex = 1;
    const mat = new THREE.MeshStandardMaterial({ color: 0x3b3f3a, roughness: .9 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(.6, 1, .35), mat); body.position.y = 1;
    const head = new THREE.Mesh(new THREE.BoxGeometry(.28, .28, .28), mat); head.position.y = 1.65;
    const legs = new THREE.Mesh(new THREE.BoxGeometry(.55, .7, .3), mat); legs.position.y = .35;
    this.mesh = new THREE.Group(); this.mesh.add(body, head, legs); this.mesh.position.copy(position);
    this.mesh.userData.enemy = this; body.userData.enemy = this; head.userData.enemy = this; legs.userData.enemy = this;
    scene.add(this.mesh); this.position = this.mesh.position;
  }
  damage(amount) {
    if (this.dead) return;
    this.health -= amount;
    if (this.health <= 0) { this.dead = true; this.scene.remove(this.mesh); }
  }
  update(dt, player, onPlayerHit) {
    if (this.dead) return;
    const toPlayer = player.position.clone().sub(this.position);
    if (toPlayer.length() < this.attackRange) {
      this.state = 'attack'; this.mesh.lookAt(player.position.x, this.position.y, player.position.z);
      this.fireCooldown -= dt;
      if (this.fireCooldown <= 0) { this.fireCooldown = .9; onPlayerHit(this.damage); }
    } else {
      this.state = 'patrol';
      const target = this.patrolPoints[this.patrolIndex];
      const dir = target.clone().sub(this.position);
      if (dir.length() < .6) this.patrolIndex = (this.patrolIndex + 1) % this.patrolPoints.length;
      else { dir.normalize(); this.position.addScaledVector(dir, this.speed * dt); this.mesh.lookAt(this.position.x + dir.x, this.position.y, this.position.z + dir.z); }
    }
  }
}