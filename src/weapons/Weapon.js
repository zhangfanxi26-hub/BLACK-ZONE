import * as THREE from 'three';
export class Weapon {
  constructor(camera, scene) {
    this.camera = camera; this.scene = scene;
    this.magSize = 30; this.ammo = 30; this.reloading = false; this.reloadTime = 2.1; this.reloadTimer = 0;
    this.fireRate = 10; this.fireCooldown = 0; this.damage = 28; this.range = 120;
    this.recoilPitch = .028; this.recoilYaw = .012; this.shooting = false;
    this.raycaster = new THREE.Raycaster(); this.raycaster.far = this.range;
    this.buildViewmodel();
  }
  buildViewmodel() {
    const gun = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2a2d2a, roughness: .65, metalness: .7 });
    const gripMat = new THREE.MeshStandardMaterial({ color: 0x111211, roughness: .85 });
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(.07, .09, .55), bodyMat);
    receiver.position.set(0, 0, -.25); gun.add(receiver);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .5, 10), bodyMat);
    barrel.rotation.x = Math.PI / 2; barrel.position.set(0, .01, -.62); gun.add(barrel);
    const mag = new THREE.Mesh(new THREE.BoxGeometry(.045, .16, .08), gripMat);
    mag.position.set(0, -.12, -.15); gun.add(mag);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(.045, .14, .06), gripMat);
    grip.position.set(0, -.1, -.02); grip.rotation.x = .35; gun.add(grip);
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0x1c1e1c, roughness: 1 });
    const rightHand = new THREE.Mesh(new THREE.BoxGeometry(.075, .075, .11), gloveMat);
    rightHand.position.set(.02, -.11, 0); gun.add(rightHand);
    const leftHand = new THREE.Mesh(new THREE.BoxGeometry(.075, .075, .11), gloveMat);
    leftHand.position.set(-.02, -.08, -.4); gun.add(leftHand);
    this.gun = gun; this.camera.add(gun);
    gun.position.set(.14, -.13, -.35); this.basePos = gun.position.clone();
  }
  update(dt, input, recoil) {
    if (this.reloading && (this.reloadTimer -= dt) <= 0) { this.ammo = this.magSize; this.reloading = false; }
    this.fireCooldown -= dt;
    const wantsFire = input.mouse.left && !this.reloading && this.ammo > 0 && this.fireCooldown <= 0;
    this.shooting = false;
    if (wantsFire) {
      this.fire(); this.fireCooldown = 1 / this.fireRate; this.ammo--;
      recoil.kick(this.recoilPitch, (Math.random() - .5) * this.recoilYaw);
      this.shooting = true;
    }
    if (input.isDown('KeyR') && !this.reloading && this.ammo < this.magSize) {
      this.reloading = true; this.reloadTimer = this.reloadTime;
    }
    const t = performance.now() / 1000;
    const bob = Math.sin(t * 6) * .004, sway = Math.sin(t * 3) * .003;
    this.gun.position.set(this.basePos.x + sway, this.basePos.y + bob, this.basePos.z + (this.shooting ? .03 : 0));
    if (input.mouse.right) this.gun.position.lerp(new THREE.Vector3(0, -.085, -.28), .25);
  }
  fire() {
    const origin = new THREE.Vector3(), dir = new THREE.Vector3();
    this.camera.getWorldPosition(origin); this.camera.getWorldDirection(dir);
    dir.x += (Math.random() - .5) * .01; dir.y += (Math.random() - .5) * .01; dir.normalize();
    this.raycaster.set(origin, dir);
    const hits = this.raycaster.intersectObjects(this.scene.children, true);
    for (const hit of hits) {
      let obj = hit.object;
      while (obj) {
        if (obj.userData?.enemy) { obj.userData.enemy.damage(this.damage); return; }
        obj = obj.parent;
      }
    }
  }
}