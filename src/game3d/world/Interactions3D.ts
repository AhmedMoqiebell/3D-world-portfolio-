import * as THREE from "three";
import { ModalData } from "../../types/game";
import {
  ABOUT_DATA,
  CONTACT_DATA,
  HUB_GUIDE_DATA,
  PROJECTS,
  SKILLS_DATA,
} from "../../data/portfolioData";
import { GAME_3D_CONFIG } from "../config/game3dConfig";

export interface Target3D {
  id: string;
  position: THREE.Vector3;
  radius: number;
  title: string;
  modalData: ModalData;
}

export class Interactions3D {
  public group: THREE.Group;
  private targets: Target3D[] = [];
  private activeTarget: Target3D | null = null;
  private badgeSprite: THREE.Sprite;
  private onInteractCallback: (data: ModalData) => void;
  private onProximityCallback: (target: Target3D | null) => void;
  public isModalOpen = false;

  constructor(
    onInteract: (data: ModalData) => void,
    onProximityChange: (target: Target3D | null) => void
  ) {
    this.group = new THREE.Group();
    this.onInteractCallback = onInteract;
    this.onProximityCallback = onProximityChange;

    // Create 3D Floating [E] Prompt Badge Billboard
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 110;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = "rgba(9, 9, 14, 0.92)";
    ctx.fillRect(0, 0, 256, 110);
    ctx.strokeStyle = "#f3c969";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 106);

    // [E] Pill
    ctx.fillStyle = "#f3c969";
    ctx.fillRect(16, 20, 60, 70);
    ctx.fillStyle = "#111118";
    ctx.font = "bold 44px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("E", 46, 55);

    // OPEN Label
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 30px monospace";
    ctx.textAlign = "left";
    ctx.fillText("DETAILS", 88, 55);

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
    this.badgeSprite = new THREE.Sprite(spriteMat);
    this.badgeSprite.scale.set(2.4, 1.0, 1);
    this.badgeSprite.visible = false;
    this.group.add(this.badgeSprite);

    this.registerDefaultTargets();
    this.setupKeyListener();
  }

  private registerDefaultTargets(): void {
    const l = GAME_3D_CONFIG.LANDMARKS;

    this.targets = [
      {
        id: "about",
        position: l.ABOUT_STUDIO.interactionPoint,
        radius: l.ABOUT_STUDIO.radius,
        title: "Profile Studio",
        modalData: ABOUT_DATA,
      },
      {
        id: "skills",
        position: l.SKILLS_WORKSHOP.interactionPoint,
        radius: l.SKILLS_WORKSHOP.radius,
        title: "Design & Tech Lab",
        modalData: SKILLS_DATA,
      },
      {
        id: "mukalla-port",
        position: l.PROJECT_MUKALLA.interactionPoint,
        radius: l.PROJECT_MUKALLA.radius,
        title: PROJECTS["mukalla-port"].title,
        modalData: {
          type: "project",
          title: PROJECTS["mukalla-port"].title,
          subtitle: PROJECTS["mukalla-port"].subtitle,
          badge: PROJECTS["mukalla-port"].category.toUpperCase(),
          accentColor: PROJECTS["mukalla-port"].accentColor,
          project: PROJECTS["mukalla-port"],
        },
      },
      {
        id: "skill-port",
        position: l.PROJECT_SKILLPORT.interactionPoint,
        radius: l.PROJECT_SKILLPORT.radius,
        title: PROJECTS["skill-port"].title,
        modalData: {
          type: "project",
          title: PROJECTS["skill-port"].title,
          subtitle: PROJECTS["skill-port"].subtitle,
          badge: PROJECTS["skill-port"].category.toUpperCase(),
          accentColor: PROJECTS["skill-port"].accentColor,
          project: PROJECTS["skill-port"],
        },
      },
      {
        id: "debt-tracker",
        position: l.PROJECT_DEBT.interactionPoint,
        radius: l.PROJECT_DEBT.radius,
        title: PROJECTS["debt-tracker"].title,
        modalData: {
          type: "project",
          title: PROJECTS["debt-tracker"].title,
          subtitle: PROJECTS["debt-tracker"].subtitle,
          badge: PROJECTS["debt-tracker"].category.toUpperCase(),
          accentColor: PROJECTS["debt-tracker"].accentColor,
          project: PROJECTS["debt-tracker"],
        },
      },
      {
        id: "contact",
        position: l.CONTACT_TERMINAL.interactionPoint,
        radius: l.CONTACT_TERMINAL.radius,
        title: "Outpost Transit",
        modalData: CONTACT_DATA,
      },
      {
        id: "hub_guide",
        position: l.HUB_GUIDE.interactionPoint,
        radius: l.HUB_GUIDE.radius,
        title: "Navigation Directory",
        modalData: HUB_GUIDE_DATA,
      },
    ];
  }

  private setupKeyListener(): void {
    window.addEventListener("keydown", (e) => {
      if (this.isModalOpen) return;
      if (e.code === "KeyE" || e.key === "e" || e.key === "E" || e.key === "Enter") {
        if (this.activeTarget) {
          this.triggerInteraction(this.activeTarget);
        }
      }
    });
  }

  public update(playerPos: THREE.Vector3, time: number): void {
    if (this.isModalOpen) {
      this.badgeSprite.visible = false;
      return;
    }

    let closest: Target3D | null = null;
    let closestDist = Infinity;

    for (const target of this.targets) {
      const dist = playerPos.distanceTo(target.position);
      if (dist <= target.radius && dist < closestDist) {
        closest = target;
        closestDist = dist;
      }
    }

    if (closest !== this.activeTarget) {
      this.activeTarget = closest;
      this.onProximityCallback(closest);
    }

    if (closest) {
      this.badgeSprite.position.set(
        closest.position.x,
        3.4 + Math.sin(time * 4) * 0.25,
        closest.position.z
      );
      this.badgeSprite.visible = true;
    } else {
      this.badgeSprite.visible = false;
    }
  }

  public triggerInteraction(target: Target3D): void {
    this.onInteractCallback(target.modalData);
  }

  public getActiveTarget(): Target3D | null {
    return this.activeTarget;
  }
}
