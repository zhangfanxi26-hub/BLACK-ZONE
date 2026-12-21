export class AudioSystem {
  constructor() { this.ctx = null; }
  ensure() {
    if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); }
    if (this.ctx?.state === 'suspended') this.ctx.resume();
  }
  playShot() {
    this.ensure(); if (!this.ctx) return;
    const t = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = 'square'; osc.frequency.setValueAtTime(220,t); osc.frequency.exponentialRampToValueAtTime(60,t+.08);
    gain.gain.setValueAtTime(.25,t); gain.gain.exponentialRampToValueAtTime(.001,t+.12);
    osc.connect(gain).connect(this.ctx.destination); osc.start(t); osc.stop(t+.14);
  }
}