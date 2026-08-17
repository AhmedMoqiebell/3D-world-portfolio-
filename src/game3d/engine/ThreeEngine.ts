import * as THREE from "three";
import { AppTheme, CharacterId, ModalData } from "../../types/game";
import { CollectibleStar } from "../../state/gameState";
import { GAME_3D_CONFIG } from "../config/game3dConfig";
import { Player3D } from "../player/Player3D";
import { PlayerController } from "../player/PlayerController";
import { Environment3D } from "../world/Environment3D";
import { World3D } from "../world/World3D";
import { DistrictLandmarks3D } from "../objects/DistrictLandmarks3D";
import { ProjectPavilions3D } from "../objects/ProjectPavilions3D";
import { Interactions3D, Target3D } from "../world/Interactions3D";
import { Collectibles3D } from "../world/Collectibles3D";
import { GuideBot3D } from "../objects/GuideBot3D";
import { Weather3D } from "../world/Weather3D";
import { SoundFX } from "../audio/SoundFX";

export interface ThreeEngineOptions {
  container: HTMLDivElement;
  character: CharacterId;
  theme: AppTheme;
  onInteract: (data: ModalData) => void;
  onZoneChange: (zone: string) => void;
  onProximityChange: (target: Target3D | null) => void;
  onStarCollected: (star: CollectibleStar, totalCollected: number) => void;
  onOpenGuideBotDialog: () => void;
  onUnlockAchievement: (id: string) => void;
  onPlayerPositionUpdate?: (pos: { x: number; z: number; angle: number }) => void;
}

export class ThreeEngine {
  private container: HTMLDivElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private clock: THREE.Clock;
  private isRunning = true;
  private animFrameId: number | null = null;

  public player: Player3D;
  public controller: PlayerController;
  private environment: Environment3D;
  private world: World3D;
  private landmarks: DistrictLandmarks3D;
  private pavilions: ProjectPavilions3D;
  public interactions: Interactions3D;
  public collectibles: Collectibles3D;
  public guideBot: GuideBot3D;
  public weather: Weather3D;

  private onZoneChange: (zone: string) => void;
  private onUnlockAchievement: (id: string) => void;
  private onPlayerPosUpdate?: (pos: { x: number; z: number; angle: number }) => void;
  private currentZone = "Central Plaza HUB";
  private visitedZones = new Set<string>(["Central Plaza HUB"]);
  private inspectedProjects = new Set<string>();
  private resizeObserver: ResizeObserver;

  // Orbit Camera State
  private cameraDistance = GAME_3D_CONFIG.CAMERA.DEFAULT_DISTANCE;
  private cameraYaw = GAME_3D_CONFIG.CAMERA.DEFAULT_YAW;
  private cameraPitch = GAME_3D_CONFIG.CAMERA.DEFAULT_PITCH;
  private isDragging = false;
  private previousMousePosition = { x: 0, y: 0 };
  private footstepTimer = 0;
  private warpRing: THREE.Mesh | null = null;

  constructor(options: ThreeEngineOptions) {
    this.container = options.container;
    this.onZoneChange = options.onZoneChange;
    this.onUnlockAchievement = options.onUnlockAchievement;
    this.onPlayerPosUpdate = options.onPlayerPositionUpdate;
    this.clock = new THREE.Clock();

    // 1. Setup Scene & Renderer
    this.scene = new THREE.Scene();
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.appendChild(this.renderer.domElement);

    // 2. Setup Camera
    const aspect = this.container.clientWidth / this.container.clientHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 300);

    // 3. Setup Player & Controller
    this.player = new Player3D(options.character);
    this.player.setPosition(0, 0, 0);
    this.scene.add(this.player.group);

    this.controller = new PlayerController(this.player);

    // 4. Setup World Components, Lighting & Weather
    this.environment = new Environment3D(this.scene, options.theme);
    this.world = new World3D(this.controller);
    this.world.applyTheme(options.theme);
    this.scene.add(this.world.group);

    this.landmarks = new DistrictLandmarks3D(this.controller);
    this.scene.add(this.landmarks.group);

    this.pavilions = new ProjectPavilions3D(this.controller);
    this.scene.add(this.pavilions.group);

    this.weather = new Weather3D(options.theme);
    this.scene.add(this.weather.group);

    this.collectibles = new Collectibles3D((star, total) => {
      options.onStarCollected(star, total);
      if (total >= 5) {
        this.onUnlockAchievement("star_collector");
      }
    });
    this.scene.add(this.collectibles.group);

    this.guideBot = new GuideBot3D(() => {
      this.onUnlockAchievement("robot_friend");
      options.onOpenGuideBotDialog();
    });
    this.scene.add(this.guideBot.group);

    this.interactions = new Interactions3D(
      (data) => {
        SoundFX.playInteract();
        if (data.type === "project" && data.project) {
          this.inspectedProjects.add(data.project.id);
          if (this.inspectedProjects.size >= 3) {
            this.onUnlockAchievement("project_connoisseur");
          }
        }
        options.onInteract(data);
      },
      options.onProximityChange
    );
    this.scene.add(this.interactions.group);

    // 5. Setup Camera Orbit Listeners & Key Interceptor for GuideBot
    this.setupCameraOrbitControls();
    this.setupGuideBotKeyListener();

    // 6. Handle Resize
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);

    // 7. Start Ambient Audio (User will trigger upon first interaction/toggle)
    // 8. Start Loop
    this.animate();
  }

  private setupGuideBotKeyListener(): void {
    window.addEventListener("keydown", (e) => {
      if (this.interactions.isModalOpen) return;
      if (e.code === "KeyE" || e.key === "e" || e.key === "E") {
        if (this.guideBot.isNearPlayer) {
          this.guideBot.triggerDialog();
        }
      }
    });
  }

  private setupCameraOrbitControls(): void {
    const dom = this.renderer.domElement;

    dom.addEventListener("mousedown", (e) => {
      this.isDragging = true;
      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener("mousemove", (e) => {
      if (!this.isDragging) return;
      const deltaX = e.clientX - this.previousMousePosition.x;
      const deltaY = e.clientY - this.previousMousePosition.y;

      const rotSpeed = 0.0055;
      this.cameraYaw -= deltaX * rotSpeed;
      this.cameraPitch = THREE.MathUtils.clamp(
        this.cameraPitch + deltaY * rotSpeed,
        GAME_3D_CONFIG.CAMERA.MIN_PITCH,
        GAME_3D_CONFIG.CAMERA.MAX_PITCH
      );
      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener("mouseup", () => {
      this.isDragging = false;
    });

    dom.addEventListener("wheel", (e) => {
      e.preventDefault();
      const zoomSpeed = 0.015;
      this.cameraDistance = THREE.MathUtils.clamp(
        this.cameraDistance + e.deltaY * zoomSpeed,
        GAME_3D_CONFIG.CAMERA.MIN_DISTANCE,
        GAME_3D_CONFIG.CAMERA.MAX_DISTANCE
      );
    }, { passive: false });

    // Touch controls for mobile
    dom.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    });

    window.addEventListener("touchmove", (e) => {
      if (!this.isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - this.previousMousePosition.x;
      const deltaY = e.touches[0].clientY - this.previousMousePosition.y;

      const rotSpeed = 0.006;
      this.cameraYaw -= deltaX * rotSpeed;
      this.cameraPitch = THREE.MathUtils.clamp(
        this.cameraPitch + deltaY * rotSpeed,
        GAME_3D_CONFIG.CAMERA.MIN_PITCH,
        GAME_3D_CONFIG.CAMERA.MAX_PITCH
      );
      this.previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    });

    window.addEventListener("touchend", () => {
      this.isDragging = false;
    });
  }

  public setTheme(theme: AppTheme): void {
    if (this.environment) this.environment.applyTheme(theme);
    if (this.world) this.world.applyTheme(theme);
    if (this.weather) this.weather.applyTheme(theme);
    this.onUnlockAchievement("day_night");
  }

  public teleportTo(x: number, z: number): void {
    SoundFX.playTeleport();

    this.player.group.position.set(x, 0, z);

    // Create 3D Warp Ring Effect
    if (this.warpRing) {
      this.scene.remove(this.warpRing);
      this.warpRing.geometry.dispose();
      this.warpRing = null;
    }

    const ringGeo = new THREE.RingGeometry(0.2, 2.5, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    this.warpRing = new THREE.Mesh(ringGeo, ringMat);
    this.warpRing.position.set(x, 0.1, z);
    this.scene.add(this.warpRing);

    let scale = 0.2;
    const expandInterval = window.setInterval(() => {
      if (!this.warpRing) {
        clearInterval(expandInterval);
        return;
      }
      scale += 0.35;
      this.warpRing.scale.set(scale, scale, 1);
      ringMat.opacity -= 0.1;
      if (ringMat.opacity <= 0) {
        clearInterval(expandInterval);
        if (this.warpRing) {
          this.scene.remove(this.warpRing);
          this.warpRing = null;
        }
      }
    }, 30);
  }

  private handleResize(): void {
    if (!this.container) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  private animate = (): void => {
    if (!this.isRunning) return;

    this.animFrameId = requestAnimationFrame(this.animate);
    const delta = Math.min(this.clock.getDelta(), 0.1);
    const time = this.clock.getElapsedTime();

    // 1. Update Player Physics & Audio Triggers
    this.controller.update(delta);

    if (this.player.isMoving && !this.player.isJumping) {
      this.onUnlockAchievement("first_steps");
      this.footstepTimer += delta;
      if (this.footstepTimer > 0.32) {
        SoundFX.playFootstep();
        this.footstepTimer = 0;
      }
    }

    if (this.player.isJumping) {
      this.onUnlockAchievement("high_flyer");
    }

    // 2. Camera Orbit Follow
    const playerPos = this.player.group.position;
    const sinPitch = Math.sin(this.cameraPitch);
    const cosPitch = Math.cos(this.cameraPitch);
    const sinYaw = Math.sin(this.cameraYaw);
    const cosYaw = Math.cos(this.cameraYaw);

    const targetCamPos = new THREE.Vector3(
      playerPos.x + this.cameraDistance * sinPitch * sinYaw,
      playerPos.y + this.cameraDistance * cosPitch,
      playerPos.z + this.cameraDistance * sinPitch * cosYaw
    );

    this.camera.position.lerp(targetCamPos, GAME_3D_CONFIG.CAMERA.LERP_FOLLOW);
    const lookTarget = new THREE.Vector3(playerPos.x, playerPos.y + 1.6, playerPos.z);
    this.camera.lookAt(lookTarget);

    // 3. Update Scene Animations & Interactions
    this.environment.update(delta);
    this.world.update(time);
    this.landmarks.update(time);
    this.pavilions.update(time);
    this.weather.update(delta);
    this.collectibles.update(playerPos, time);
    this.guideBot.update(playerPos, time);
    this.interactions.update(playerPos, time);

    // 4. Update Player Position Callback for Minimap Radar
    if (this.onPlayerPosUpdate) {
      this.onPlayerPosUpdate({
        x: playerPos.x,
        z: playerPos.z,
        angle: this.player.group.rotation.y,
      });
    }

    // 5. Check Zone
    this.checkCurrentZone(playerPos.x, playerPos.z);

    // 6. Render
    this.renderer.render(this.scene, this.camera);
  };

  private checkCurrentZone(px: number, pz: number): void {
    let newZone = "Central Plaza HUB";

    if (pz < -20) {
      newZone = "Profile Studio (About)";
    } else if (pz > 20) {
      newZone = "Outpost Transit (Contact)";
    } else if (px < -20) {
      newZone = "Design & Tech Lab (Skills)";
    } else if (px > 20) {
      newZone = "Project District";
    }

    if (!this.visitedZones.has(newZone)) {
      this.visitedZones.add(newZone);
      if (this.visitedZones.size >= 5) {
        this.onUnlockAchievement("world_explorer");
      }
    }

    if (newZone !== this.currentZone) {
      this.currentZone = newZone;
      this.onZoneChange(newZone);
    }
  }

  public setModalState(isOpen: boolean): void {
    this.controller.isLocked = isOpen;
    this.interactions.isModalOpen = isOpen;
  }

  public dispose(): void {
    this.isRunning = false;
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
    }
    this.resizeObserver.disconnect();
    this.renderer.dispose();
    if (this.renderer.domElement && this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}
