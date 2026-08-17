import * as THREE from "three";
import { INITIAL_STARS, CollectibleStar } from "../../state/gameState";
import { SoundFX } from "../audio/SoundFX";

export class Collectibles3D {
  public group: THREE.Group;
  private stars: (CollectibleStar & { meshGroup: THREE.Group; isBursting?: boolean })[] = [];
  private onCollectCallback: (star: CollectibleStar, totalCollected: number) => void;
  private burstParticles: { points: THREE.Points; life: number }[] = [];

  constructor(onCollect: (star: CollectibleStar, totalCollected: number) => void) {
    this.group = new THREE.Group();
    this.onCollectCallback = onCollect;

    this.spawnStars();
  }

  private spawnStars(): void {
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.8,
    });

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
    });

    INITIAL_STARS.forEach((starData) => {
      const starGroup = new THREE.Group();
      starGroup.position.set(starData.x, starData.y, starData.z);

      // 3D Diamond / Octahedron Star Core
      const coreGeo = new THREE.OctahedronGeometry(0.55, 0);
      const coreMesh = new THREE.Mesh(coreGeo, goldMat);
      starGroup.add(coreMesh);

      // Rotating Aura Ring
      const ringGeo = new THREE.TorusGeometry(0.8, 0.04, 8, 24);
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 3;
      starGroup.add(ringMesh);

      // Point Light
      const starLight = new THREE.PointLight(0xf59e0b, 1.2, 5);
      starGroup.add(starLight);

      this.group.add(starGroup);
      this.stars.push({
        ...starData,
        meshGroup: starGroup,
      });
    });
  }

  public update(playerPos: THREE.Vector3, time: number): void {
    // 1. Animate Floating Stars & Check Collection Proximity
    this.stars.forEach((star) => {
      if (star.collected) return;

      // Bobbing & Rotation
      star.meshGroup.position.y = star.y + Math.sin(time * 3 + star.id) * 0.25;
      star.meshGroup.rotation.y = time * 2.0;

      // Distance Check
      const dist = playerPos.distanceTo(star.meshGroup.position);
      if (dist < 1.8) {
        this.collectStar(star);
      }
    });

    // 2. Animate Burst Particles
    for (let i = this.burstParticles.length - 1; i >= 0; i--) {
      const burst = this.burstParticles[i];
      burst.life -= 0.025;
      burst.points.scale.multiplyScalar(1.04);
      (burst.points.material as THREE.PointsMaterial).opacity = burst.life;

      if (burst.life <= 0) {
        this.group.remove(burst.points);
        burst.points.geometry.dispose();
        (burst.points.material as THREE.Material).dispose();
        this.burstParticles.splice(i, 1);
      }
    }
  }

  private collectStar(star: CollectibleStar & { meshGroup: THREE.Group }): void {
    star.collected = true;
    star.meshGroup.visible = false;

    // Trigger Audio
    SoundFX.playCollect();

    // Create 3D Sparkle Burst
    this.createSparkleBurst(star.meshGroup.position);

    // Count collected
    const totalCollected = this.stars.filter((s) => s.collected).length;
    this.onCollectCallback(star, totalCollected);
  }

  private createSparkleBurst(pos: THREE.Vector3): void {
    const count = 30;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      positions[idx] = pos.x + (Math.random() - 0.5) * 1.5;
      positions[idx + 1] = pos.y + (Math.random() - 0.5) * 1.5;
      positions[idx + 2] = pos.z + (Math.random() - 0.5) * 1.5;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0xfef08a,
      size: 0.45,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
    });

    const burstPoints = new THREE.Points(geo, mat);
    this.group.add(burstPoints);
    this.burstParticles.push({ points: burstPoints, life: 1.0 });
  }

  public getCollectedCount(): number {
    return this.stars.filter((s) => s.collected).length;
  }
}
