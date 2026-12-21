export class HUD {
  constructor() {
    this.root = document.createElement('div'); this.root.id = 'hud';
    this.root.innerHTML = `<div id="crosshair"></div><div class="health"><span>VITALS</span><div class="bar"><i id="hp-bar"></i></div></div><div class="ammo"><span id="ammo-cur">30</span> <small>/ 30</small></div><div class="state" id="state-label"></div>`;
    document.body.appendChild(this.root);
    this.hpBar = this.root.querySelector('#hp-bar'); this.ammoCur = this.root.querySelector('#ammo-cur'); this.state = this.root.querySelector('#state-label');
  }
  update(player, weapon) {
    this.hpBar.style.width = `${player.health / player.maxHealth * 100}%`;
    this.ammoCur.textContent = weapon.reloading ? '--' : weapon.ammo;
    if (weapon.reloading) this.showState('RELOADING'); else if (player.health < 30) this.showState('CRITICAL'); else this.hideState();
  }
  showState(value) { this.state.textContent = value; this.state.classList.add('show'); }
  hideState() { this.state.classList.remove('show'); }
}