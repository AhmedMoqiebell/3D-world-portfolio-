import * as THREE from "three";
import { PlayerController } from "../player/PlayerController";
import { GAME_3D_CONFIG } from "../config/game3dConfig";
import { AppTheme } from "../../types/game";

export class World3D {
  public group: THREE.Group;
  private controller: PlayerController;

  private groundMesh!: THREE.Mesh;
  private roadMeshes: THREE.Mesh[] = [];
  private pondMesh!: THREE.Mesh;
  private bridgeWoodMesh!: THREE.Mesh;
  private pulsingRings: THREE.Mesh[] = [];

  constructor(controller: PlayerController) {
    this.group = new THREE.Group();
    this.controller = controller;

    this.buildGround();
    this.buildPathways();
    this.buildPondAndBridge();
    this.buildTreesAndFoliage();
    this.buildStreetlamps();
    this.buildBenches();
    this.buildInteractionZoneAuras();
  }

  // ==========================================
  // 1. MAIN GROUND TERRAIN
  // ==========================================
  private buildGround(): void {
    const size = GAME_3D_CONFIG.WORLD_SIZE;
    const groundGeo = new THREE.PlaneGeometry(size, size);
    groundGeo.rotateX(-Math.PI / 2);

    const groundMat = new THREE.MeshStandardMaterial({
      color: GAME_3D_CONFIG.THEMES.dark.grass,
      roughness: 0.9,
    });

    this.groundMesh = new THREE.Mesh(groundGeo, groundMat);
    this.groundMesh.receiveShadow = true;
    this.group.add(this.groundMesh);
  }

  // ==========================================
  // 2. STONE COBBLESTONE PATHWAYS
  // ==========================================
  private buildPathways(): void {
    const pathMat = new THREE.MeshStandardMaterial({
      color: GAME_3D_CONFIG.THEMES.dark.stonePath,
      roughness: 0.8,
    });

    const addRoad = (x: number, z: number, w: number, d: number) => {
      const roadGeo = new THREE.PlaneGeometry(w, d);
      roadGeo.rotateX(-Math.PI / 2);
      const road = new THREE.Mesh(roadGeo, pathMat);
      road.position.set(x, 0.02, z);
      road.receiveShadow = true;
      this.roadMeshes.push(road);
      this.group.add(road);
    };

    // Central Circular Plaza
    const plazaGeo = new THREE.CircleGeometry(10, 32);
    plazaGeo.rotateX(-Math.PI / 2);
    const plaza = new THREE.Mesh(plazaGeo, pathMat);
    plaza.position.set(0, 0.03, 0);
    plaza.receiveShadow = true;
    this.roadMeshes.push(plaza);
    this.group.add(plaza);

    // North Avenue to About Studio
    addRoad(0, -19, 4.5, 38);

    // South Avenue to Contact Terminal
    addRoad(0, 19, 4.5, 38);

    // West Road to Skills Lab
    addRoad(-19, 0, 38, 4.5);

    // East Boulevard to Project District
    addRoad(27, 0, 54, 4.5);

    // Project Branch Roads
    addRoad(34, -7.5, 3.5, 15);
    addRoad(54, -7.5, 3.5, 15);
    addRoad(44, 8, 3.5, 16);
  }

  // ==========================================
  // 3. WATER POND & WOODEN BRIDGE
  // ==========================================
  private buildPondAndBridge(): void {
    const pondGeo = new THREE.CircleGeometry(8.5, 24);
    pondGeo.rotateX(-Math.PI / 2);
    const pondMat = new THREE.MeshStandardMaterial({
      color: GAME_3D_CONFIG.THEMES.dark.water,
      roughness: 0.1,
      metalness: 0.2,
      emissive: 0x071b2d,
      emissiveIntensity: 0.4,
    });

    this.pondMesh = new THREE.Mesh(pondGeo, pondMat);
    this.pondMesh.position.set(-18, 0.01, -18);
    this.group.add(this.pondMesh);

    // Arched Wooden Bridge
    const bridgeGroup = new THREE.Group();
    bridgeGroup.position.set(-18, 0, -18);

    const woodMat = new THREE.MeshStandardMaterial({
      color: GAME_3D_CONFIG.THEMES.dark.wood,
      roughness: 0.7,
    });
    this.bridgeWoodMesh = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 10), woodMat);
    this.bridgeWoodMesh.position.y = 0.4;
    this.bridgeWoodMesh.castShadow = true;
    this.bridgeWoodMesh.receiveShadow = true;
    bridgeGroup.add(this.bridgeWoodMesh);

    const railMat = new THREE.MeshStandardMaterial({ color: 0x2e190e, roughness: 0.8 });
    const leftRail = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.7, 10), railMat);
    leftRail.position.set(-1.5, 0.8, 0);
    const rightRail = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.7, 10), railMat);
    rightRail.position.set(1.5, 0.8, 0);
    bridgeGroup.add(leftRail, rightRail);

    this.group.add(bridgeGroup);

    this.controller.addObstacle(new THREE.Vector3(-23, 0, -18), new THREE.Vector3(6, 2, 12));
    this.controller.addObstacle(new THREE.Vector3(-13, 0, -18), new THREE.Vector3(6, 2, 12));
  }

  // ==========================================
  // 4. INTERACTION ZONE AURAS (Glowing Ground Rings)
  // ==========================================
  private buildInteractionZoneAuras(): void {
    const l = GAME_3D_CONFIG.LANDMARKS;
    const zones = [
      { pos: l.ABOUT_STUDIO.interactionPoint, col: 0xf3c969, radius: 4.0 },
      { pos: l.SKILLS_WORKSHOP.interactionPoint, col: 0x38bdf8, radius: 4.0 },
      { pos: l.PROJECT_MUKALLA.interactionPoint, col: 0x38bdf8, radius: 3.5 },
      { pos: l.PROJECT_SKILLPORT.interactionPoint, col: 0xc084fc, radius: 3.5 },
      { pos: l.PROJECT_DEBT.interactionPoint, col: 0x4ade80, radius: 3.5 },
      { pos: l.CONTACT_TERMINAL.interactionPoint, col: 0x4ade80, radius: 4.0 },
      { pos: l.HUB_GUIDE.interactionPoint, col: 0xf3c969, radius: 2.8 },
    ];

    zones.forEach(({ pos, col, radius }) => {
      const ringGeo = new THREE.RingGeometry(radius - 0.25, radius, 32);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: col,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(pos.x, 0.05, pos.z);
      this.pulsingRings.push(ring);
      this.group.add(ring);
    });
  }

  // ==========================================
  // 5. LOW-POLY TREES & FOLIAGE
  // ==========================================
  private buildTreesAndFoliage(): void {
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3d271d, roughness: 0.9 });
    const pineMat1 = new THREE.MeshStandardMaterial({ color: 0x0f281b, roughness: 0.7 });
    const pineMat2 = new THREE.MeshStandardMaterial({ color: 0x1b402e, roughness: 0.7 });
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x1d4d33, roughness: 0.6 });

    const addPineTree = (x: number, z: number, scale = 1.0) => {
      const tree = new THREE.Group();
      tree.position.set(x, 0, z);
      tree.scale.set(scale, scale, scale);

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 2.0, 8), trunkMat);
      trunk.position.y = 1.0;
      trunk.castShadow = true;
      tree.add(trunk);

      const cone1 = new THREE.Mesh(new THREE.ConeGeometry(2.2, 2.2, 7), pineMat1);
      cone1.position.y = 2.4;
      cone1.castShadow = true;
      const cone2 = new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.9, 7), pineMat2);
      cone2.position.y = 3.6;
      cone2.castShadow = true;
      const cone3 = new THREE.Mesh(new THREE.ConeGeometry(1.2, 1.6, 7), pineMat1);
      cone3.position.y = 4.7;
      cone3.castShadow = true;

      tree.add(cone1, cone2, cone3);
      this.group.add(tree);
      this.controller.addObstacle(new THREE.Vector3(x, 0, z), new THREE.Vector3(1.2 * scale, 3, 1.2 * scale));
    };

    const addOakTree = (x: number, z: number, scale = 1.0) => {
      const tree = new THREE.Group();
      tree.position.set(x, 0, z);
      tree.scale.set(scale, scale, scale);

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.45, 2.2, 8), trunkMat);
      trunk.position.y = 1.1;
      trunk.castShadow = true;
      tree.add(trunk);

      const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8, 1), oakMat);
      canopy.position.y = 3.2;
      canopy.castShadow = true;
      tree.add(canopy);

      this.group.add(tree);
      this.controller.addObstacle(new THREE.Vector3(x, 0, z), new THREE.Vector3(1.4 * scale, 3, 1.4 * scale));
    };

    for (let x = -65; x <= 65; x += 12) {
      addPineTree(x, -60, 1.1);
      addPineTree(x, 60, 1.1);
    }
    for (let z = -50; z <= 50; z += 12) {
      addOakTree(-60, z, 1.1);
      addOakTree(60, z, 1.1);
    }

    const treePositions = [
      { x: -16, z: -8, type: "pine" },
      { x: -22, z: -10, type: "oak" },
      { x: 14, z: -18, type: "pine" },
      { x: 20, z: -24, type: "oak" },
      { x: 25, z: -18, type: "pine" },
      { x: -16, z: 18, type: "oak" },
      { x: -22, z: 24, type: "pine" },
      { x: 18, z: 22, type: "pine" },
      { x: 24, z: 18, type: "oak" },
      { x: 30, z: 24, type: "pine" },
    ];

    treePositions.forEach((pt) => {
      if (pt.type === "pine") addPineTree(pt.x, pt.z, 0.95);
      else addOakTree(pt.x, pt.z, 0.95);
    });
  }

  // ==========================================
  // 6. CAST-IRON STREETLAMPS
  // ==========================================
  private buildStreetlamps(): void {
    const lampMat = new THREE.MeshStandardMaterial({ color: 0x1f2028, roughness: 0.6 });
    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfef08a,
      emissiveIntensity: 1.0,
    });

    const addLamp = (x: number, z: number) => {
      const lamp = new THREE.Group();
      lamp.position.set(x, 0, z);

      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 3.8, 8), lampMat);
      pole.position.y = 1.9;
      pole.castShadow = true;
      lamp.add(pole);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.5), bulbMat);
      head.position.y = 3.9;
      lamp.add(head);

      const light = new THREE.PointLight(0xfef08a, 1.4, 10);
      light.position.set(0, 3.8, 0);
      lamp.add(light);

      this.group.add(lamp);
      this.controller.addObstacle(new THREE.Vector3(x, 0, z), new THREE.Vector3(0.8, 3, 0.8));
    };

    const lampCoords = [
      { x: -5.5, z: -5.5 },
      { x: 5.5, z: -5.5 },
      { x: -5.5, z: 5.5 },
      { x: 5.5, z: 5.5 },
      { x: -3.0, z: -18 },
      { x: 3.0, z: -28 },
      { x: -3.0, z: 18 },
      { x: 3.0, z: 28 },
      { x: -18, z: -3.0 },
      { x: -28, z: 3.0 },
      { x: 18, z: -3.0 },
      { x: 28, z: 3.0 },
      { x: 42, z: -3.0 },
    ];

    lampCoords.forEach((pt) => addLamp(pt.x, pt.z));
  }

  // ==========================================
  // 7. PARK BENCHES
  // ==========================================
  private buildBenches(): void {
    const benchMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.7 });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x1f2028, roughness: 0.5 });

    const addBench = (x: number, z: number, rotY = 0) => {
      const bench = new THREE.Group();
      bench.position.set(x, 0, z);
      bench.rotation.y = rotY;

      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.1, 0.6), benchMat);
      seat.position.y = 0.45;
      seat.castShadow = true;
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.45, 0.08), benchMat);
      back.position.set(0, 0.8, -0.28);
      back.castShadow = true;

      const leg1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.6), ironMat);
      leg1.position.set(-0.85, 0.22, 0);
      const leg2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.45, 0.6), ironMat);
      leg2.position.set(0.85, 0.22, 0);

      bench.add(seat, back, leg1, leg2);
      this.group.add(bench);
      this.controller.addObstacle(new THREE.Vector3(x, 0, z), new THREE.Vector3(2.2, 1, 1));
    };

    addBench(-7.5, 0, Math.PI / 2);
    addBench(7.5, 0, -Math.PI / 2);
    addBench(0, -12.5, 0);
    addBench(26, 3.5, 0);
  }

  public applyTheme(theme: AppTheme): void {
    const t = GAME_3D_CONFIG.THEMES[theme];

    if (this.groundMesh) {
      (this.groundMesh.material as THREE.MeshStandardMaterial).color.setHex(t.grass);
    }

    this.roadMeshes.forEach((road) => {
      (road.material as THREE.MeshStandardMaterial).color.setHex(t.stonePath);
    });

    if (this.pondMesh) {
      (this.pondMesh.material as THREE.MeshStandardMaterial).color.setHex(t.water);
    }

    if (this.bridgeWoodMesh) {
      (this.bridgeWoodMesh.material as THREE.MeshStandardMaterial).color.setHex(t.wood);
    }
  }

  public update(time: number): void {
    this.pulsingRings.forEach((ring) => {
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.5 + Math.sin(time * 3) * 0.35;
      const s = 1.0 + Math.sin(time * 3) * 0.04;
      ring.scale.set(s, s, 1);
    });
  }
}
