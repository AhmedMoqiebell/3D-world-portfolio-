import * as THREE from "three";
import { AppTheme } from "../../types/game";

export class Weather3D {
  public group: THREE.Group;
  private clouds: THREE.Group[] = [];
  private starDome!: THREE.Points;
  private currentTheme: AppTheme = "dark";

  constructor(initialTheme: AppTheme = "dark") {
    this.group = new THREE.Group();
    this.currentTheme = initialTheme;

    this.buildClouds();
    this.buildStarDome();
    this.applyTheme(initialTheme);
  }

  // 1. DAYTIME 3D LOW-POLY CLOUDS
  private buildClouds(): void {
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
      emissive: 0xffffff,
      emissiveIntensity: 0.2,
    });

    const createSingleCloud = (x: number, y: number, z: number, scale = 1.0) => {
      const cloud = new THREE.Group();
      cloud.position.set(x, y, z);
      cloud.scale.set(scale, scale, scale);

      // Clustered spheres
      const sphereGeo = new THREE.DodecahedronGeometry(2.0, 1);
      const offsets = [
        { x: 0, y: 0, z: 0, s: 1.0 },
        { x: 1.8, y: -0.2, z: 0.2, s: 0.8 },
        { x: -1.8, y: -0.2, z: -0.2, s: 0.8 },
        { x: 0.8, y: 0.6, z: -0.3, s: 0.7 },
        { x: -0.8, y: 0.5, z: 0.3, s: 0.75 },
      ];

      offsets.forEach((off) => {
        const mesh = new THREE.Mesh(sphereGeo, cloudMat);
        mesh.position.set(off.x, off.y, off.z);
        mesh.scale.set(off.s, off.s * 0.7, off.s);
        cloud.add(mesh);
      });

      this.group.add(cloud);
      this.clouds.push(cloud);
    };

    const cloudPositions = [
      { x: -40, y: 28, z: -40, s: 1.2 },
      { x: 30, y: 32, z: -30, s: 1.5 },
      { x: -20, y: 26, z: 35, s: 1.1 },
      { x: 45, y: 30, z: 25, s: 1.4 },
      { x: 0, y: 35, z: -55, s: 1.3 },
    ];

    cloudPositions.forEach((cp) => createSingleCloud(cp.x, cp.y, cp.z, cp.s));
  }

  // 2. NIGHTTIME TWINKLING STAR DOME
  private buildStarDome(): void {
    const starCount = 350;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const idx = i * 3;
      const radius = 90 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * (Math.PI / 2.2); // Upper hemisphere

      positions[idx] = radius * Math.sin(phi) * Math.cos(theta);
      positions[idx + 1] = radius * Math.cos(phi) + 10;
      positions[idx + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.7,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });

    this.starDome = new THREE.Points(geo, starMat);
    this.group.add(this.starDome);
  }

  public applyTheme(theme: AppTheme): void {
    this.currentTheme = theme;

    this.clouds.forEach((c) => {
      c.visible = theme === "light";
    });

    if (this.starDome) {
      this.starDome.visible = theme === "dark";
    }
  }

  public update(delta: number): void {
    // Drift clouds across the sky
    if (this.currentTheme === "light") {
      this.clouds.forEach((c) => {
        c.position.x += delta * 1.2;
        if (c.position.x > 80) {
          c.position.x = -80;
        }
      });
    } else if (this.starDome) {
      // Subtle starry dome rotation
      this.starDome.rotation.y += delta * 0.01;
    }
  }
}
