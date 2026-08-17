import * as THREE from "three";
import { PlayerController } from "../player/PlayerController";

export class DistrictLandmarks3D {
  public group: THREE.Group;
  private controller: PlayerController;
  private animatedMeshes: { mesh: THREE.Object3D; update: (time: number) => void }[] = [];

  constructor(controller: PlayerController) {
    this.group = new THREE.Group();
    this.controller = controller;

    this.buildCentralPlaza();
    this.buildAboutStudio();
    this.buildSkillsLab();
    this.buildContactTerminal();
  }

  // ==========================================
  // 1. CENTRAL PLAZA FOUNTAIN & SIGNPOST
  // ==========================================
  private buildCentralPlaza(): void {
    // 3-Tier Stone Fountain at (0, 0, -8)
    const fountainGroup = new THREE.Group();
    fountainGroup.position.set(0, 0, -8);

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x222634, roughness: 0.8 });
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.1,
      emissive: 0x0369a1,
      emissiveIntensity: 0.4,
    });

    // Base basin
    const baseGeo = new THREE.CylinderGeometry(2.4, 2.8, 0.6, 16);
    const baseMesh = new THREE.Mesh(baseGeo, stoneMat);
    baseMesh.position.y = 0.3;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    fountainGroup.add(baseMesh);

    // Water pool
    const poolGeo = new THREE.CylinderGeometry(2.1, 2.1, 0.4, 16);
    const poolMesh = new THREE.Mesh(poolGeo, waterMat);
    poolMesh.position.y = 0.45;
    fountainGroup.add(poolMesh);

    // Mid Pillar & Bowl
    const pillarGeo = new THREE.CylinderGeometry(0.4, 0.5, 1.4, 12);
    const pillarMesh = new THREE.Mesh(pillarGeo, stoneMat);
    pillarMesh.position.y = 1.2;
    fountainGroup.add(pillarMesh);

    const midBowl = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.7, 0.35, 12), stoneMat);
    midBowl.position.y = 1.9;
    fountainGroup.add(midBowl);

    const topSpout = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xf3c969, emissive: 0xf3c969, emissiveIntensity: 0.5 })
    );
    topSpout.position.y = 2.3;
    fountainGroup.add(topSpout);

    this.group.add(fountainGroup);
    this.controller.addObstacle(new THREE.Vector3(0, 0, -8), new THREE.Vector3(4.8, 3, 4.8));

    // Signpost at (0, 0, 8)
    const signGroup = new THREE.Group();
    signGroup.position.set(0, 0, 8);

    const postMat = new THREE.MeshStandardMaterial({ color: 0x3d271d, roughness: 0.9 });
    const woodBoardMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.7 });

    const postMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 2.2, 8), postMat);
    postMesh.position.y = 1.1;
    postMesh.castShadow = true;
    signGroup.add(postMesh);

    // 4 Directional Arrows
    const boardGeo = new THREE.BoxGeometry(0.9, 0.22, 0.08);
    
    // North Arrow (About)
    const northBoard = new THREE.Mesh(boardGeo, woodBoardMat);
    northBoard.position.set(0, 1.8, 0.2);
    signGroup.add(northBoard);

    // East Arrow (Projects)
    const eastBoard = new THREE.Mesh(boardGeo, woodBoardMat);
    eastBoard.position.set(0.2, 1.5, 0);
    eastBoard.rotation.y = Math.PI / 2;
    signGroup.add(eastBoard);

    this.group.add(signGroup);
    this.controller.addObstacle(new THREE.Vector3(0, 0, 4.5), new THREE.Vector3(1.2, 2, 1.2));
  }

  // ==========================================
  // 2. NORTH: ABOUT STUDIO (0, 0, -38)
  // ==========================================
  private buildAboutStudio(): void {
    const studio = new THREE.Group();
    studio.position.set(0, 0, -38);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0x1f2438, roughness: 0.8 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x131724, roughness: 0.6 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.7 });
    const warmLightMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
    });

    // Main Studio Body
    const mainBody = new THREE.Mesh(new THREE.BoxGeometry(10, 5.5, 8), wallMat);
    mainBody.position.y = 2.75;
    mainBody.castShadow = true;
    mainBody.receiveShadow = true;
    studio.add(mainBody);

    // Slanted Slate Roof
    const roofGeo = new THREE.ConeGeometry(8.2, 3.8, 4);
    roofGeo.rotateY(Math.PI / 4);
    const roofMesh = new THREE.Mesh(roofGeo, roofMat);
    roofMesh.position.y = 7.2;
    roofMesh.scale.set(1.1, 1, 0.95);
    roofMesh.castShadow = true;
    studio.add(roofMesh);

    // Front Porch & Wooden Door
    const doorMesh = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.8, 0.2), woodMat);
    doorMesh.position.set(0, 1.4, 4.05);
    studio.add(doorMesh);

    // Warm Arched Windows
    const winGeo = new THREE.BoxGeometry(1.5, 1.8, 0.15);
    const leftWin = new THREE.Mesh(winGeo, warmLightMat);
    leftWin.position.set(-2.8, 2.5, 4.05);
    const rightWin = new THREE.Mesh(winGeo, warmLightMat);
    rightWin.position.set(2.8, 2.5, 4.05);
    studio.add(leftWin, rightWin);

    // Studio Sign Banner
    const bannerCanvas = document.createElement("canvas");
    bannerCanvas.width = 256;
    bannerCanvas.height = 64;
    const bCtx = bannerCanvas.getContext("2d")!;
    bCtx.fillStyle = "#0c0d14";
    bCtx.fillRect(0, 0, 256, 64);
    bCtx.strokeStyle = "#f3c969";
    bCtx.lineWidth = 4;
    bCtx.strokeRect(2, 2, 252, 60);
    bCtx.fillStyle = "#f3c969";
    bCtx.font = "bold 24px monospace";
    bCtx.textAlign = "center";
    bCtx.fillText("AHMED STUDIO", 128, 38);

    const bannerTex = new THREE.CanvasTexture(bannerCanvas);
    const bannerMesh = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 1.1, 0.15),
      new THREE.MeshStandardMaterial({ map: bannerTex })
    );
    bannerMesh.position.set(0, 4.6, 4.1);
    studio.add(bannerMesh);

    // Warm point light emitting from entrance
    const porchLight = new THREE.PointLight(0xf59e0b, 2.2, 12);
    porchLight.position.set(0, 3.2, 5.0);
    studio.add(porchLight);

    this.group.add(studio);
    this.controller.addObstacle(new THREE.Vector3(0, 0, -38), new THREE.Vector3(11, 8, 9));
  }

  // ==========================================
  // 3. WEST: SKILLS LAB & WORKSHOP (-38, 0, 0)
  // ==========================================
  private buildSkillsLab(): void {
    const lab = new THREE.Group();
    lab.position.set(-38, 0, 0);

    const metalMat = new THREE.MeshStandardMaterial({ color: 0x182030, roughness: 0.4, metalness: 0.5 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });
    const cyanNeonMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.9,
    });

    // Main Lab Complex
    const labBody = new THREE.Mesh(new THREE.BoxGeometry(9, 5.2, 9), metalMat);
    labBody.position.y = 2.6;
    labBody.castShadow = true;
    labBody.receiveShadow = true;
    lab.add(labBody);

    // Cyan Neon Edge Trims
    const trimGeo = new THREE.BoxGeometry(9.2, 0.15, 9.2);
    const topTrim = new THREE.Mesh(trimGeo, cyanNeonMat);
    topTrim.position.y = 5.25;
    lab.add(topTrim);

    // Cyber Antenna with blinking beacon
    const antennaMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 3.5, 8), darkMetal);
    antennaMesh.position.set(-2.5, 6.8, -2.5);
    lab.add(antennaMesh);

    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.25, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.0 })
    );
    beacon.position.set(-2.5, 8.5, -2.5);
    lab.add(beacon);

    this.animatedMeshes.push({
      mesh: beacon,
      update: (time) => {
        const mat = (beacon.material as THREE.MeshStandardMaterial);
        mat.emissiveIntensity = Math.sin(time * 6) > 0 ? 1.2 : 0.1;
      },
    });

    // Glass Entrance & Server Viewports
    const entranceDoor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.8, 2.2), cyanNeonMat);
    entranceDoor.position.set(4.55, 1.4, 0);
    lab.add(entranceDoor);

    // Lab Sign
    const signCanvas = document.createElement("canvas");
    signCanvas.width = 256;
    signCanvas.height = 64;
    const sCtx = signCanvas.getContext("2d")!;
    sCtx.fillStyle = "#030712";
    sCtx.fillRect(0, 0, 256, 64);
    sCtx.strokeStyle = "#38bdf8";
    sCtx.lineWidth = 4;
    sCtx.strokeRect(2, 2, 252, 60);
    sCtx.fillStyle = "#38bdf8";
    sCtx.font = "bold 22px monospace";
    sCtx.textAlign = "center";
    sCtx.fillText("⚡ DESIGN LAB", 128, 38);

    const signTex = new THREE.CanvasTexture(signCanvas);
    const signMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 1.1, 4.0),
      new THREE.MeshStandardMaterial({ map: signTex })
    );
    signMesh.position.set(4.6, 4.2, 0);
    lab.add(signMesh);

    // Blue Lab Point Light
    const labLight = new THREE.PointLight(0x38bdf8, 2.0, 14);
    labLight.position.set(5.5, 3.0, 0);
    lab.add(labLight);

    this.group.add(lab);
    this.controller.addObstacle(new THREE.Vector3(-38, 0, 0), new THREE.Vector3(10, 8, 10));
  }

  // ==========================================
  // 4. SOUTH: CONTACT TERMINAL (0, 0, +38)
  // ==========================================
  private buildContactTerminal(): void {
    const terminal = new THREE.Group();
    terminal.position.set(0, 0, 38);

    const stationMat = new THREE.MeshStandardMaterial({ color: 0x1e1c2b, roughness: 0.7 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0x12111c, roughness: 0.5 });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x4ade80,
      emissive: 0x4ade80,
      emissiveIntensity: 0.7,
    });

    // Main Station Building
    const stationMesh = new THREE.Mesh(new THREE.BoxGeometry(11, 5.2, 7), stationMat);
    stationMesh.position.y = 2.6;
    stationMesh.castShadow = true;
    stationMesh.receiveShadow = true;
    terminal.add(stationMesh);

    // Arched Station Canopy
    const canopyMesh = new THREE.Mesh(new THREE.BoxGeometry(13, 0.4, 9), canopyMat);
    canopyMesh.position.y = 5.3;
    terminal.add(canopyMesh);

    // Clock Tower Spire
    const spireMesh = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.5, 2.2), stationMat);
    spireMesh.position.set(0, 6.8, 0);
    terminal.add(spireMesh);

    // Clock Face
    const clockFace = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 0.1, 16),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.8 })
    );
    clockFace.rotation.x = Math.PI / 2;
    clockFace.position.set(0, 7.2, 1.15);
    terminal.add(clockFace);

    // Entrance Gate
    const gateMesh = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.8, 0.2), accentMat);
    gateMesh.position.set(0, 1.4, -3.55);
    terminal.add(gateMesh);

    // Green Neon Terminal Light
    const greenLight = new THREE.PointLight(0x4ade80, 2.2, 14);
    greenLight.position.set(0, 3.0, -4.5);
    terminal.add(greenLight);

    this.group.add(terminal);
    this.controller.addObstacle(new THREE.Vector3(0, 0, 38), new THREE.Vector3(12, 8, 8));
  }

  public update(time: number): void {
    this.animatedMeshes.forEach((item) => item.update(time));
  }
}
