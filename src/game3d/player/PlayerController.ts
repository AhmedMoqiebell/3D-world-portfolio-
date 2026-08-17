import * as THREE from "three";
import { Player3D } from "./Player3D";
import { GAME_3D_CONFIG } from "../config/game3dConfig";

export interface BoxObstacle {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export class PlayerController {
  private player: Player3D;
  private keys: Record<string, boolean> = {};
  private obstacles: BoxObstacle[] = [];
  public isLocked = false;
  private currentAngle = 0;
  
  // Jump physics variables
  private velocityY = 0;
  private isGrounded = true;

  constructor(player: Player3D) {
    this.player = player;
    this.setupKeyboardListeners();
  }

  private setupKeyboardListeners(): void {
    window.addEventListener("keydown", (e) => {
      this.keys[e.code] = true;
      if (e.key) {
        this.keys[e.key] = true;
        this.keys[e.key.toLowerCase()] = true;
      }
      // Jump on Space
      if (e.code === "Space" && this.isGrounded && !this.isLocked) {
        this.velocityY = GAME_3D_CONFIG.JUMP_FORCE;
        this.isGrounded = false;
        this.player.isJumping = true;
      }
    });

    window.addEventListener("keyup", (e) => {
      this.keys[e.code] = false;
      if (e.key) {
        this.keys[e.key] = false;
        this.keys[e.key.toLowerCase()] = false;
      }
    });

    window.addEventListener("blur", () => {
      this.keys = {};
    });
  }

  public addObstacle(center: THREE.Vector3, size: THREE.Vector3): void {
    const halfX = size.x / 2;
    const halfZ = size.z / 2;
    this.obstacles.push({
      minX: center.x - halfX,
      maxX: center.x + halfX,
      minZ: center.z - halfZ,
      maxZ: center.z + halfZ,
    });
  }

  public update(delta: number): void {
    // Apply Vertical Jump Gravity Physics
    if (!this.isGrounded) {
      this.velocityY -= GAME_3D_CONFIG.GRAVITY * delta;
      let newY = this.player.group.position.y + this.velocityY * delta;
      if (newY <= 0) {
        newY = 0;
        this.velocityY = 0;
        this.isGrounded = true;
        this.player.isJumping = false;
      }
      this.player.group.position.y = newY;
    }

    if (this.isLocked) {
      this.player.isMoving = false;
      this.player.update(delta);
      return;
    }

    let moveX = 0;
    let moveZ = 0;

    // Support WASD, Arrow keys, uppercase/lowercase, and Arabic keyboard layout
    const left =
      this.keys["KeyA"] ||
      this.keys["ArrowLeft"] ||
      this.keys["a"] ||
      this.keys["A"] ||
      this.keys["ش"];
    const right =
      this.keys["KeyD"] ||
      this.keys["ArrowRight"] ||
      this.keys["d"] ||
      this.keys["D"] ||
      this.keys["ي"];
    const up =
      this.keys["KeyW"] ||
      this.keys["ArrowUp"] ||
      this.keys["w"] ||
      this.keys["W"] ||
      this.keys["ص"];
    const down =
      this.keys["KeyS"] ||
      this.keys["ArrowDown"] ||
      this.keys["s"] ||
      this.keys["S"] ||
      this.keys["س"];

    if (left) moveX -= 1;
    if (right) moveX += 1;
    if (up) moveZ -= 1;
    if (down) moveZ += 1;

    const isMoving = moveX !== 0 || moveZ !== 0;
    this.player.isMoving = isMoving;

    if (isMoving) {
      // Normalize movement vector
      const length = Math.sqrt(moveX * moveX + moveZ * moveZ);
      const dirX = moveX / length;
      const dirZ = moveZ / length;

      const speed = GAME_3D_CONFIG.PLAYER_SPEED * delta;
      const currX = this.player.group.position.x;
      const currZ = this.player.group.position.z;
      const b = GAME_3D_CONFIG.BOUNDS;

      let nextX = THREE.MathUtils.clamp(currX + dirX * speed, b.minX, b.maxX);
      let nextZ = THREE.MathUtils.clamp(currZ + dirZ * speed, b.minZ, b.maxZ);

      // Smooth Sliding Collision
      const playerRadius = 0.5;

      const collidesX = this.obstacles.some(
        (obs) =>
          nextX + playerRadius > obs.minX &&
          nextX - playerRadius < obs.maxX &&
          currZ + playerRadius > obs.minZ &&
          currZ - playerRadius < obs.maxZ
      );

      const collidesZ = this.obstacles.some(
        (obs) =>
          currX + playerRadius > obs.minX &&
          currX - playerRadius < obs.maxX &&
          nextZ + playerRadius > obs.minZ &&
          nextZ - playerRadius < obs.maxZ
      );

      if (!collidesX) {
        this.player.group.position.x = nextX;
      }
      if (!collidesZ) {
        this.player.group.position.z = nextZ;
      }

      // Smooth Character Rotation towards moving direction
      const targetAngle = Math.atan2(dirX, dirZ);
      const diff = targetAngle - this.currentAngle;
      const normalizedDiff = Math.atan2(Math.sin(diff), Math.cos(diff));
      this.currentAngle += normalizedDiff * Math.min(delta * GAME_3D_CONFIG.ROTATION_SPEED, 1);
      this.player.group.rotation.y = this.currentAngle;
    }

    this.player.update(delta);
  }
}
