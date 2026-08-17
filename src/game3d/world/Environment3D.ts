import * as THREE from "three";
import { AppTheme } from "../../types/game";
import { GAME_3D_CONFIG } from "../config/game3dConfig";

export class Environment3D {
  private scene: THREE.Scene;
  private ambientLight!: THREE.AmbientLight;
  private dirLight!: THREE.DirectionalLight;
  private fireflyParticles!: THREE.Points;
  private particleCount = 120;
  private currentTheme: AppTheme = "dark";

  constructor(scene: THREE.Scene, initialTheme: AppTheme = "dark") {
    this.scene = scene;
    this.currentTheme = initialTheme;
    this.setupLighting();
    this.setupFog();
    this.setupFireflies();
    this.applyTheme(initialTheme);
  }

  private setupLighting(): void {
    const t = GAME_3D_CONFIG.THEMES[this.currentTheme];

    // 1. Ambient Sky Light
    this.ambientLight = new THREE.AmbientLight(t.ambient, t.ambientIntensity);
    this.scene.add(this.ambientLight);

    // 2. Directional Sunlight / Moonlight with Shadows
    this.dirLight = new THREE.DirectionalLight(t.sun, t.sunIntensity);
    this.dirLight.position.set(30, 48, 28);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.width = 2048;
    this.dirLight.shadow.mapSize.height = 2048;
    this.dirLight.shadow.camera.near = 0.5;
    this.dirLight.shadow.camera.far = 130;

    const d = 65;
    this.dirLight.shadow.camera.left = -d;
    this.dirLight.shadow.camera.right = d;
    this.dirLight.shadow.camera.top = d;
    this.dirLight.shadow.camera.bottom = -d;
    this.dirLight.shadow.bias = -0.0005;

    this.scene.add(this.dirLight);

    // 3. Central HUB Warm Point Light
    const hubLight = new THREE.PointLight(0xf3c969, 1.8, 25);
    hubLight.position.set(0, 4, 0);
    this.scene.add(hubLight);
  }

  private setupFog(): void {
    const t = GAME_3D_CONFIG.THEMES[this.currentTheme];
    this.scene.background = new THREE.Color(t.background);
    this.scene.fog = new THREE.FogExp2(t.fog, t.fogDensity);
  }

  public applyTheme(theme: AppTheme): void {
    this.currentTheme = theme;
    const t = GAME_3D_CONFIG.THEMES[theme];

    if (this.scene) {
      this.scene.background = new THREE.Color(t.background);
      if (this.scene.fog) {
        (this.scene.fog as THREE.FogExp2).color.setHex(t.fog);
        (this.scene.fog as THREE.FogExp2).density = t.fogDensity;
      }
    }

    if (this.ambientLight) {
      this.ambientLight.color.setHex(t.ambient);
      this.ambientLight.intensity = t.ambientIntensity;
    }

    if (this.dirLight) {
      this.dirLight.color.setHex(t.sun);
      this.dirLight.intensity = t.sunIntensity;
    }

    if (this.fireflyParticles) {
      this.fireflyParticles.visible = theme === "dark";
    }
  }

  private setupFireflies(): void {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(this.particleCount * 3);
    const colors = new Float32Array(this.particleCount * 3);

    const goldColor = new THREE.Color(0xfef08a);
    const cyanColor = new THREE.Color(0x38bdf8);

    for (let i = 0; i < this.particleCount; i++) {
      const idx = i * 3;
      positions[idx] = (Math.random() - 0.5) * 120;
      positions[idx + 1] = 1 + Math.random() * 8;
      positions[idx + 2] = (Math.random() - 0.5) * 120;

      const col = Math.random() > 0.5 ? goldColor : cyanColor;
      colors[idx] = col.r;
      colors[idx + 1] = col.g;
      colors[idx + 2] = col.b;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d")!;
    const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.5, "rgba(255, 240, 140, 0.8)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 16, 16);

    const texture = new THREE.CanvasTexture(canvas);
    const mat = new THREE.PointsMaterial({
      size: 0.55,
      map: texture,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.fireflyParticles = new THREE.Points(geo, mat);
    this.scene.add(this.fireflyParticles);
  }

  public update(delta: number): void {
    if (this.fireflyParticles && this.fireflyParticles.visible) {
      const positions = this.fireflyParticles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < this.particleCount; i++) {
        const idx = i * 3;
        positions[idx + 1] += Math.sin(Date.now() * 0.002 + i) * delta * 0.8;
        positions[idx] += Math.cos(Date.now() * 0.001 + i) * delta * 0.3;
      }
      this.fireflyParticles.geometry.attributes.position.needsUpdate = true;
    }
  }
}
