export class PlayerCamera {
  constructor(camera, input) { this.camera = camera; this.input = input; this.yaw = 0; this.pitch = 0; }
  update() {
    const { dx, dy } = this.input.consumeMouseDelta();
    this.yaw -= dx * this.input.sensitivity;
    this.pitch -= dy * this.input.sensitivity;
    this.pitch = Math.max(-Math.PI / 2 + .01, Math.min(Math.PI / 2 - .01, this.pitch));
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
  }
}