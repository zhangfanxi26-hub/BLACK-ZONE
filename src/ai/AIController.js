import * as THREE from 'three';
import { Enemy } from './Enemy.js';
export class AIController {
  constructor(scene) { this.scene = scene; this.enemies = []; }
  spawn(count) {
    const points = [[12,0,-8],[-14,0,-18],[18,0,14],[-8,0,20],[22,0,-22]];
    for (let i = 0; i < Math.min(count, points.length); i++) {
      this.enemies.push(new Enemy(new THREE.Vector3(...points[i]), this.scene));
    }
  }
  update(dt, player, onPlayerHit) { for (const enemy of this.enemies) enemy.update(dt, player, onPlayerHit); }
}