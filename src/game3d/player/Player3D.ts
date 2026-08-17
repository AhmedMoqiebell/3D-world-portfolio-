import * as THREE from "three";
import { CharacterId } from "../../types/game";
import { CHARACTERS } from "../../data/portfolioData";

export class Player3D {
  public group: THREE.Group;
  public characterId: CharacterId;
  
  // Body parts for procedural animation
  private leftLeg!: THREE.Mesh;
  private rightLeg!: THREE.Mesh;
  private leftArm!: THREE.Mesh;
  private rightArm!: THREE.Mesh;
  private torso!: THREE.Mesh;
  private head!: THREE.Group;
  private nameTag!: THREE.Sprite;

  private walkTime = 0;
  public isMoving = false;
  public isJumping = false;

  constructor(characterId: CharacterId) {
    this.characterId = characterId;
    this.group = new THREE.Group();

    this.buildAvatar();
    this.buildNameplate();
  }

  private buildAvatar(): void {
    const charData = CHARACTERS[this.characterId];
    
    // Palette definitions
    let skinColor = 0xffcca3;
    let hairColor = 0x272733;
    let jacketColor = 0x1e1e2d;
    let accentColor = charData.themeColor;
    let pantsColor = 0x181822;
    let bootsColor = 0x0d0d14;

    if (this.characterId === "designer") {
      jacketColor = 0x222238;
      hairColor = 0x3d2b24;
    } else if (this.characterId === "developer") {
      jacketColor = 0x142433;
      hairColor = 0x1a1a24;
    } else if (this.characterId === "hybrid") {
      jacketColor = 0x2a1838;
      hairColor = 0x2f2238;
    }

    const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.6 });
    const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.5 });
    const jacketMat = new THREE.MeshStandardMaterial({ color: jacketColor, roughness: 0.7 });
    const accentMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      roughness: 0.3,
      emissive: accentColor,
      emissiveIntensity: 0.35,
    });
    const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.8 });
    const bootsMat = new THREE.MeshStandardMaterial({ color: bootsColor, roughness: 0.8 });

    // 1. Torso & Jacket
    const torsoGeo = new THREE.BoxGeometry(0.7, 0.9, 0.45);
    this.torso = new THREE.Mesh(torsoGeo, jacketMat);
    this.torso.position.y = 1.35;
    this.torso.castShadow = true;
    this.torso.receiveShadow = true;
    this.group.add(this.torso);

    // Jacket Trim / Scarf
    const trimGeo = new THREE.BoxGeometry(0.2, 0.92, 0.47);
    const trimMesh = new THREE.Mesh(trimGeo, accentMat);
    this.torso.add(trimMesh);

    // 2. Head & Hair Group
    this.head = new THREE.Group();
    this.head.position.y = 2.15;

    const headGeo = new THREE.BoxGeometry(0.55, 0.55, 0.5);
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    headMesh.castShadow = true;
    this.head.add(headMesh);

    // Hair
    const hairGeo = new THREE.BoxGeometry(0.62, 0.28, 0.58);
    const hairMesh = new THREE.Mesh(hairGeo, hairMat);
    hairMesh.position.y = 0.22;
    hairMesh.position.z = -0.02;
    hairMesh.castShadow = true;
    this.head.add(hairMesh);

    // Face / Eyes / Visor
    if (this.characterId === "developer") {
      // Glowing tech visor
      const visorGeo = new THREE.BoxGeometry(0.48, 0.12, 0.1);
      const visorMesh = new THREE.Mesh(visorGeo, accentMat);
      visorMesh.position.set(0, 0.05, 0.26);
      this.head.add(visorMesh);
    } else {
      // Eyes
      const eyeGeo = new THREE.BoxGeometry(0.08, 0.08, 0.04);
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111118 });
      const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
      leftEye.position.set(-0.14, 0.04, 0.26);
      const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
      rightEye.position.set(0.14, 0.04, 0.26);
      this.head.add(leftEye, rightEye);
    }

    this.group.add(this.head);

    // 3. Arms
    const armGeo = new THREE.BoxGeometry(0.22, 0.75, 0.24);
    armGeo.translate(0, -0.3, 0); // Pivot at shoulder

    this.leftArm = new THREE.Mesh(armGeo, jacketMat);
    this.leftArm.position.set(-0.46, 1.7, 0);
    this.leftArm.castShadow = true;

    this.rightArm = new THREE.Mesh(armGeo, jacketMat);
    this.rightArm.position.set(0.46, 1.7, 0);
    this.rightArm.castShadow = true;

    this.group.add(this.leftArm, this.rightArm);

    // 4. Character Specific Accessories
    if (this.characterId === "designer") {
      // Digital Tablet
      const tabletGeo = new THREE.BoxGeometry(0.08, 0.45, 0.35);
      const tabletMesh = new THREE.Mesh(tabletGeo, accentMat);
      tabletMesh.position.set(0.16, -0.28, 0.1);
      this.rightArm.add(tabletMesh);
    } else if (this.characterId === "developer") {
      // Tech Backpack
      const packGeo = new THREE.BoxGeometry(0.55, 0.65, 0.28);
      const packMesh = new THREE.Mesh(packGeo, new THREE.MeshStandardMaterial({ color: 0x0e1822 }));
      packMesh.position.set(0, 0, -0.32);
      packMesh.castShadow = true;
      this.torso.add(packMesh);

      const lightStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.35, 0.08, 0.04),
        accentMat
      );
      lightStrip.position.set(0, 0.1, -0.47);
      this.torso.add(lightStrip);
    } else if (this.characterId === "hybrid") {
      // Dual-tone shoulder emblem
      const badgeGeo = new THREE.BoxGeometry(0.15, 0.15, 0.26);
      const badgeMesh = new THREE.Mesh(badgeGeo, accentMat);
      badgeMesh.position.set(0, 0, 0);
      this.leftArm.add(badgeMesh);
    }

    // 5. Legs & Boots
    const legGeo = new THREE.BoxGeometry(0.24, 0.85, 0.26);
    legGeo.translate(0, -0.4, 0); // Pivot at hip

    this.leftLeg = new THREE.Mesh(legGeo, pantsMat);
    this.leftLeg.position.set(-0.2, 0.85, 0);
    this.leftLeg.castShadow = true;

    this.rightLeg = new THREE.Mesh(legGeo, pantsMat);
    this.rightLeg.position.set(0.2, 0.85, 0);
    this.rightLeg.castShadow = true;

    // Boots
    const bootGeo = new THREE.BoxGeometry(0.26, 0.28, 0.34);
    const leftBoot = new THREE.Mesh(bootGeo, bootsMat);
    leftBoot.position.set(0, -0.72, 0.04);
    this.leftLeg.add(leftBoot);

    const rightBoot = new THREE.Mesh(bootGeo, bootsMat);
    rightBoot.position.set(0, -0.72, 0.04);
    this.rightLeg.add(rightBoot);

    this.group.add(this.leftLeg, this.rightLeg);
  }

  private buildNameplate(): void {
    const charData = CHARACTERS[this.characterId];
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = "rgba(10, 10, 16, 0.85)";
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = charData.accentColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 60);

    ctx.fillStyle = charData.accentColor;
    ctx.font = "bold 26px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${charData.avatarGlyph} ${charData.name}`, 128, 32);

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
    this.nameTag = new THREE.Sprite(spriteMat);
    this.nameTag.position.set(0, 3.1, 0);
    this.nameTag.scale.set(1.8, 0.45, 1);
    this.group.add(this.nameTag);
  }

  public update(delta: number): void {
    if (this.isJumping) {
      // Dynamic jump pose: tuck legs up and spread arms slightly
      this.leftLeg.rotation.x = THREE.MathUtils.lerp(this.leftLeg.rotation.x, -0.6, 0.2);
      this.rightLeg.rotation.x = THREE.MathUtils.lerp(this.rightLeg.rotation.x, 0.4, 0.2);
      this.leftArm.rotation.x = THREE.MathUtils.lerp(this.leftArm.rotation.x, -0.8, 0.2);
      this.rightArm.rotation.x = THREE.MathUtils.lerp(this.rightArm.rotation.x, -0.8, 0.2);
      this.torso.rotation.z = 0;
    } else if (this.isMoving) {
      this.walkTime += delta * 12;
      const swing = Math.sin(this.walkTime) * 0.65;

      this.leftLeg.rotation.x = swing;
      this.rightLeg.rotation.x = -swing;
      this.leftArm.rotation.x = -swing * 0.7;
      this.rightArm.rotation.x = swing * 0.7;

      // Slight body bounce & sway
      this.torso.position.y = 1.35 + Math.abs(Math.sin(this.walkTime * 2)) * 0.08;
      this.head.position.y = 2.15 + Math.abs(Math.sin(this.walkTime * 2)) * 0.08;
      this.torso.rotation.z = Math.sin(this.walkTime) * 0.04;
    } else {
      // Idle breathing
      this.walkTime += delta * 2;
      this.leftLeg.rotation.x = THREE.MathUtils.lerp(this.leftLeg.rotation.x, 0, 0.15);
      this.rightLeg.rotation.x = THREE.MathUtils.lerp(this.rightLeg.rotation.x, 0, 0.15);
      this.leftArm.rotation.x = THREE.MathUtils.lerp(this.leftArm.rotation.x, 0, 0.15);
      this.rightArm.rotation.x = THREE.MathUtils.lerp(this.rightArm.rotation.x, 0, 0.15);

      this.torso.position.y = 1.35 + Math.sin(this.walkTime) * 0.02;
      this.head.position.y = 2.15 + Math.sin(this.walkTime) * 0.02;
      this.torso.rotation.z = 0;
    }
  }

  public setPosition(x: number, y: number, z: number): void {
    this.group.position.set(x, y, z);
  }
}
