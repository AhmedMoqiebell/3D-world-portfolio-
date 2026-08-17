import * as THREE from "three";
import { PlayerController } from "../player/PlayerController";

export class ProjectPavilions3D {
  public group: THREE.Group;
  private controller: PlayerController;
  private animatedMeshes: { mesh: THREE.Object3D; update: (time: number) => void }[] = [];

  constructor(controller: PlayerController) {
    this.group = new THREE.Group();
    this.controller = controller;

    this.buildMukallaPort();
    this.buildSkillPort();
    this.buildDebtTracker();
  }

  // ==========================================
  // 1. MUKALLA PORT PAVILION (+34, 0, -15)
  // ==========================================
  private buildMukallaPort(): void {
    const pavilion = new THREE.Group();
    pavilion.position.set(34, 0, -15);

    const navyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.6 });
    const cyanMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.7,
    });

    // Control Tower Base
    const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(7, 4.5, 6), navyMat);
    baseMesh.position.y = 2.25;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    pavilion.add(baseMesh);

    // Tower Glass Observation
    const towerMesh = new THREE.Mesh(new THREE.BoxGeometry(4, 2.5, 3.5), cyanMat);
    towerMesh.position.set(0, 5.5, 0);
    pavilion.add(towerMesh);

    // Radar Dish / Spindle
    const radarPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.4, 8), steelMat);
    radarPillar.position.set(0, 7.2, 0);
    pavilion.add(radarPillar);

    const radarDish = new THREE.Mesh(
      new THREE.CylinderGeometry(0.8, 0.2, 0.2, 12),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 })
    );
    radarDish.position.set(0, 7.8, 0);
    pavilion.add(radarDish);

    this.animatedMeshes.push({
      mesh: radarDish,
      update: (time) => {
        radarDish.rotation.y = time * 2;
      },
    });

    // Shipping Container Crates
    const crate1 = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 1.2, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5 })
    );
    crate1.position.set(-2.6, 0.6, 3.4);
    crate1.castShadow = true;
    pavilion.add(crate1);

    const crate2 = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 1.2, 1.2),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 })
    );
    crate2.position.set(2.6, 0.6, 3.4);
    crate2.castShadow = true;
    pavilion.add(crate2);

    // Banner
    const bannerCanvas = document.createElement("canvas");
    bannerCanvas.width = 256;
    bannerCanvas.height = 64;
    const bCtx = bannerCanvas.getContext("2d")!;
    bCtx.fillStyle = "#082f49";
    bCtx.fillRect(0, 0, 256, 64);
    bCtx.strokeStyle = "#38bdf8";
    bCtx.lineWidth = 4;
    bCtx.strokeRect(2, 2, 252, 60);
    bCtx.fillStyle = "#e0f2fe";
    bCtx.font = "bold 20px monospace";
    bCtx.textAlign = "center";
    bCtx.fillText("MUKALLA PORT", 128, 38);

    const bannerTex = new THREE.CanvasTexture(bannerCanvas);
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 0.9, 0.1),
      new THREE.MeshStandardMaterial({ map: bannerTex })
    );
    sign.position.set(0, 3.6, 3.05);
    pavilion.add(sign);

    const pointLight = new THREE.PointLight(0x38bdf8, 1.8, 10);
    pointLight.position.set(0, 2.5, 4.0);
    pavilion.add(pointLight);

    this.group.add(pavilion);
    this.controller.addObstacle(new THREE.Vector3(34, 0, -15), new THREE.Vector3(8, 7, 7));
  }

  // ==========================================
  // 2. SKILLPORT PAVILION (+54, 0, -15)
  // ==========================================
  private buildSkillPort(): void {
    const pavilion = new THREE.Group();
    pavilion.position.set(54, 0, -15);

    const purpleMat = new THREE.MeshStandardMaterial({ color: 0x2e1065, roughness: 0.5 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf3c969,
      emissive: 0xf3c969,
      emissiveIntensity: 0.8,
    });
    const neonPurple = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0xc084fc,
      emissiveIntensity: 0.8,
    });

    // Main Curved Academy Hub
    const baseMesh = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.2, 4.5, 16), purpleMat);
    baseMesh.position.y = 2.25;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    pavilion.add(baseMesh);

    // Glowing Holographic Diamond / Star Emblem
    const emblemGeo = new THREE.OctahedronGeometry(1.0, 0);
    const emblemMesh = new THREE.Mesh(emblemGeo, goldMat);
    emblemMesh.position.y = 5.8;
    pavilion.add(emblemMesh);

    this.animatedMeshes.push({
      mesh: emblemMesh,
      update: (time) => {
        emblemMesh.rotation.y = time * 1.5;
        emblemMesh.position.y = 5.8 + Math.sin(time * 3) * 0.2;
      },
    });

    // Glass Pillars
    const pillar1 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.2, 8), neonPurple);
    pillar1.position.set(-2.5, 1.6, 3.0);
    const pillar2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.2, 8), neonPurple);
    pillar2.position.set(2.5, 1.6, 3.0);
    pavilion.add(pillar1, pillar2);

    // Banner
    const bannerCanvas = document.createElement("canvas");
    bannerCanvas.width = 256;
    bannerCanvas.height = 64;
    const bCtx = bannerCanvas.getContext("2d")!;
    bCtx.fillStyle = "#1e102e";
    bCtx.fillRect(0, 0, 256, 64);
    bCtx.strokeStyle = "#c084fc";
    bCtx.lineWidth = 4;
    bCtx.strokeRect(2, 2, 252, 60);
    bCtx.fillStyle = "#f3e8ff";
    bCtx.font = "bold 20px monospace";
    bCtx.textAlign = "center";
    bCtx.fillText("SKILLPORT HUB", 128, 38);

    const bannerTex = new THREE.CanvasTexture(bannerCanvas);
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 0.9, 0.1),
      new THREE.MeshStandardMaterial({ map: bannerTex })
    );
    sign.position.set(0, 3.6, 3.5);
    pavilion.add(sign);

    const pointLight = new THREE.PointLight(0xc084fc, 1.8, 10);
    pointLight.position.set(0, 2.5, 4.0);
    pavilion.add(pointLight);

    this.group.add(pavilion);
    this.controller.addObstacle(new THREE.Vector3(54, 0, -15), new THREE.Vector3(8.5, 7, 8.5));
  }

  // ==========================================
  // 3. DEBT TRACKER PAVILION (+44, 0, +16)
  // ==========================================
  private buildDebtTracker(): void {
    const pavilion = new THREE.Group();
    pavilion.position.set(44, 0, 16);

    const darkGreenMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.6 });
    const greenNeonMat = new THREE.MeshStandardMaterial({
      color: 0x4ade80,
      emissive: 0x4ade80,
      emissiveIntensity: 0.8,
    });

    // Vault Base
    const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(7.5, 4.2, 6.5), darkGreenMat);
    baseMesh.position.y = 2.1;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    pavilion.add(baseMesh);

    // Vault Door Symbol (Ring)
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.12, 8, 16), greenNeonMat);
    ringMesh.position.set(0, 2.2, -3.3);
    pavilion.add(ringMesh);

    // Chart Screen Display
    const screenGeo = new THREE.BoxGeometry(2.5, 1.2, 0.1);
    const screenMesh = new THREE.Mesh(screenGeo, greenNeonMat);
    screenMesh.position.set(0, 4.8, 0);
    pavilion.add(screenMesh);

    // Banner
    const bannerCanvas = document.createElement("canvas");
    bannerCanvas.width = 256;
    bannerCanvas.height = 64;
    const bCtx = bannerCanvas.getContext("2d")!;
    bCtx.fillStyle = "#052e16";
    bCtx.fillRect(0, 0, 256, 64);
    bCtx.strokeStyle = "#4ade80";
    bCtx.lineWidth = 4;
    bCtx.strokeRect(2, 2, 252, 60);
    bCtx.fillStyle = "#dcfce7";
    bCtx.font = "bold 18px monospace";
    bCtx.textAlign = "center";
    bCtx.fillText("DEBT TRACKER", 128, 38);

    const bannerTex = new THREE.CanvasTexture(bannerCanvas);
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 0.9, 0.1),
      new THREE.MeshStandardMaterial({ map: bannerTex })
    );
    sign.position.set(0, 3.4, -3.35);
    pavilion.add(sign);

    const pointLight = new THREE.PointLight(0x4ade80, 1.8, 10);
    pointLight.position.set(0, 2.5, -4.0);
    pavilion.add(pointLight);

    this.group.add(pavilion);
    this.controller.addObstacle(new THREE.Vector3(44, 0, 16), new THREE.Vector3(8.5, 6, 7.5));
  }

  public update(time: number): void {
    this.animatedMeshes.forEach((item) => item.update(time));
  }
}
