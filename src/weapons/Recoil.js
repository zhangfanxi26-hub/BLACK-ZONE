export class Recoil {
  constructor() { this.pitchKick = 0; this.yawKick = 0; this.recover = 8; }
  kick(pitch, yaw) { this.pitchKick += pitch; this.yawKick += yaw; }
  update(camera, dt) {
    if (Math.abs(this.pitchKick) > .0001 || Math.abs(this.yawKick) > .0001) {
      camera.rotation.x += this.pitchKick; camera.rotation.y += this.yawKick;
      const decay = Math.exp(-this.recover * dt);
      this.pitchKick *= decay; this.yawKick *= decay;
    }
  }
}