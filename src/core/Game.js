import * as THREE from 'three';
import { Renderer } from './Renderer.js';
import { Input } from './Input.js';
import { Player } from '../player/Player.js';
import { PlayerCamera } from '../player/Camera.js';
import { Weapon } from '../weapons/Weapon.js';
import { Recoil } from '../weapons/Recoil.js';
import { AIController } from '../ai/AIController.js';
import { GameMap } from '../world/Map.js';
import { HUD } from '../ui/HUD.js';
import { AudioSystem } from '../systems/Audio.js';

export class Game {
  constructor(container) {
    this.scene = new THREE.Scene(); this.renderer = new Renderer(container);
    this.input = new Input(this.renderer.renderer.domElement); this.audio = new AudioSystem();
    this.camera = this.renderer.camera; this.scene.add(this.camera);
    this.map = new GameMap(this.scene);
    this.player = new Player(this.camera, this.input, { colliders: this.map.colliders });
    this.cameraController = new PlayerCamera(this.camera, this.input);
    this.weapon = new Weapon(this.camera, this.scene); this.recoil = new Recoil();
    this.ai = new AIController(this.scene); this.hud = new HUD();
    this.clock = new THREE.Clock(); this.started = false; this.paused = true; this.frame = null;
    this.buildOverlay();
    document.addEventListener('pointerlockchange', () => {
      if (this.started && !this.input.locked) this.paused = true;
    });
  }
  buildOverlay() {
    const ov = document.createElement('div'); ov.id = 'overlay';
    ov.innerHTML = `<div class="panel"><h1>BLACK ZONE</h1><p>OPERATION EXTRACTION · V0.1 PROTOTYPE</p><div class="cta">CLICK TO DEPLOY / RESUME</div></div>`;
    document.body.appendChild(ov); this.overlay = ov;
    ov.addEventListener('click', () => {
      this.input.requestLock(); this.audio.ensure(); this.paused = false; ov.classList.add('hidden');
      if (!this.started) { this.started = true; this.ai.spawn(5); this.loop(); }
    });
    document.addEventListener('pointerlockchange', () => {
      if (this.started && !this.input.locked) { this.paused = true; ov.classList.remove('hidden'); }
    });
  }
  loop() {
    this.frame = requestAnimationFrame(() => this.loop());
    const dt = Math.min(this.clock.getDelta(), .05);
    if (this.paused) { this.renderer.render(this.scene); return; }
    this.cameraController.update(); this.player.update(dt);
    this.weapon.update(dt, this.input, this.recoil);
    if (this.weapon.shooting) this.audio.playShot();
    this.recoil.update(this.camera, dt);
    this.ai.update(dt, this.player, damage => {
      this.player.damage(damage);
      if (this.player.isDead()) this.onDeath();
    });
    this.hud.update(this.player, this.weapon); this.renderer.render(this.scene);
  }
  onDeath() {
    this.paused = true; document.exitPointerLock();
    this.overlay.classList.remove('hidden');
    this.overlay.querySelector('p').textContent = 'KIA — MISSION FAILED · CLICK TO RESTART NOT YET AVAILABLE';
    this.overlay.querySelector('.cta').textContent = 'MISSION FAILED';
  }
  start() { this.renderer.render(this.scene); }
}