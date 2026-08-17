import * as THREE from "three";

export class GuideBot3D {
  public group: THREE.Group;
  private headMesh!: THREE.Mesh;
  private visorMesh!: THREE.Mesh;
  private thrusterLight!: THREE.PointLight;
  private promptBadge!: THREE.Sprite;
  private onOpenDialogCallback: () => void;
  public isNearPlayer = false;

  constructor(onOpenDialog: () => void) {
    this.group = new THREE.Group();
    this.onOpenDialogCallback = onOpenDialog;

    this.group.position.set(4.0, 1.6, 3.5);
    this.buildBot();
    this.buildPromptBadge();
  }

  private buildBot(): void {
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.8,
      roughness: 0.3,
    });

    const cyanGlow = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.2,
    });

    // 1. Robot Spherical Head
    const headGeo = new THREE.SphereGeometry(0.55, 16, 16);
    this.headMesh = new THREE.Mesh(headGeo, metalMat);
    this.headMesh.castShadow = true;
    this.group.add(this.headMesh);

    // 2. Cyan Digital Eye Visor
    const visorGeo = new THREE.BoxGeometry(0.48, 0.16, 0.2);
    this.visorMesh = new THREE.Mesh(visorGeo, cyanGlow);
    this.visorMesh.position.set(0, 0.05, 0.46);
    this.group.add(this.visorMesh);

    // 3. Cute Antennas (Left & Right Ears)
    const earGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.25, 8);
    const leftEar = new THREE.Mesh(earGeo, cyanGlow);
    leftEar.rotation.z = Math.PI / 3;
    leftEar.position.set(-0.55, 0.2, 0);
    const rightEar = new THREE.Mesh(earGeo, cyanGlow);
    rightEar.rotation.z = -Math.PI / 3;
    rightEar.position.set(0.55, 0.2, 0);
    this.group.add(leftEar, rightEar);

    // 4. Hover Propulsion Ring
    const ringGeo = new THREE.TorusGeometry(0.42, 0.06, 8, 16);
    ringGeo.rotateX(Math.PI / 2);
    const ringMesh = new THREE.Mesh(ringGeo, cyanGlow);
    ringMesh.position.y = -0.65;
    this.group.add(ringMesh);

    // Thruster Light
    this.thrusterLight = new THREE.PointLight(0x38bdf8, 1.2, 4);
    this.thrusterLight.position.set(0, -0.8, 0);
    this.group.add(this.thrusterLight);
  }

  private buildPromptBadge(): void {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = "rgba(10, 10, 18, 0.9)";
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 60);

    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 20px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🤖 BYTE [E]", 128, 32);

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
    this.promptBadge = new THREE.Sprite(spriteMat);
    this.promptBadge.position.set(0, 1.3, 0);
    this.promptBadge.scale.set(1.6, 0.4, 1);
    this.promptBadge.visible = false;
    this.group.add(this.promptBadge);
  }

  public update(playerPos: THREE.Vector3, time: number): void {
    // Hovering Animation
    this.group.position.y = 1.6 + Math.sin(time * 3) * 0.18;
    this.thrusterLight.intensity = 1.0 + Math.sin(time * 6) * 0.4;

    const dist = playerPos.distanceTo(this.group.position);
    this.isNearPlayer = dist < 4.0;
    this.promptBadge.visible = this.isNearPlayer;

    if (this.isNearPlayer) {
      // Look towards player
      this.group.lookAt(playerPos.x, this.group.position.y, playerPos.z);
    } else {
      this.group.rotation.y = time * 0.5;
    }
  }

  public triggerDialog(): void {
    this.onOpenDialogCallback();
  }
}
