import * as THREE from 'three';
export class GameMap {
  constructor(scene) { this.scene = scene; this.colliders = []; this.build(); }
  build() {
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x2c2f2b, roughness: 1 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), groundMat);
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; this.scene.add(ground);
    this.scene.fog = new THREE.FogExp2(0x1a1d18, .012); this.scene.background = new THREE.Color(0x0d0f0c);
    this.scene.add(new THREE.HemisphereLight(0x8a9a7a, 0x1a1a1a, .55));
    const sun = new THREE.DirectionalLight(0xfff2d8, 1.1);
    sun.position.set(30,50,20); sun.castShadow = true; sun.shadow.mapSize.set(2048,2048);
    sun.shadow.camera.left = -60; sun.shadow.camera.right = 60; sun.shadow.camera.top = 60; sun.shadow.camera.bottom = -60;
    this.scene.add(sun);
    this.addBox(0,2,-30,40,4,6,0x3a3d36);
    this.addBox(-30,2,-5,6,4,30,0x35382f); this.addBox(30,2,-5,6,4,30,0x35382f);
    this.addBox(8,1.2,-10,6,2.4,2.5,0x4a4d3a); this.addBox(-10,1.2,6,6,2.4,2.5,0x5a3d2a);
    this.addBox(14,1.2,8,6,2.4,2.5,0x3d4a5a); this.addBox(-16,1.2,-8,6,2.4,2.5,0x4a4d3a);
    this.addBox(0,.8,12,10,1.6,.5,0x2f3229); this.addBox(-6,.8,-2,.5,1.6,8,0x2f3229);
    this.addBox(22,5,-18,6,10,6,0x3a3d36);
  }
  addBox(x,y,z,w,h,d,color) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), new THREE.MeshStandardMaterial({ color, roughness: .85, metalness: .1 }));
    mesh.position.set(x,y,z); mesh.castShadow = true; mesh.receiveShadow = true; this.scene.add(mesh);
    this.colliders.push(new THREE.Box3().setFromObject(mesh));
  }
}