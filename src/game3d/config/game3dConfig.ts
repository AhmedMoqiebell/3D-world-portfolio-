import * as THREE from "three";

export const GAME_3D_CONFIG = {
  // World bounds in 3D units
  WORLD_SIZE: 160,
  BOUNDS: {
    minX: -75,
    maxX: 75,
    minZ: -75,
    maxZ: 75,
  },

  // District 3D coordinates
  SPAWN_POINT: new THREE.Vector3(0, 0, 0),

  DISTRICTS: {
    HUB: {
      position: new THREE.Vector3(0, 0, 0),
      name: "Central Plaza HUB",
      color: 0xf3c969,
    },
    ABOUT: {
      position: new THREE.Vector3(0, 0, -38),
      name: "Profile Studio",
      color: 0xf3c969,
    },
    SKILLS: {
      position: new THREE.Vector3(-38, 0, 0),
      name: "Design & Tech Lab",
      color: 0x38bdf8,
    },
    PROJECTS: {
      position: new THREE.Vector3(42, 0, 0),
      name: "Project District",
      color: 0xc084fc,
    },
    CONTACT: {
      position: new THREE.Vector3(0, 0, 38),
      name: "Outpost Transit",
      color: 0x4ade80,
    },
  },

  // Interactive Landmark Coordinates in 3D space
  LANDMARKS: {
    ABOUT_STUDIO: {
      position: new THREE.Vector3(0, 0, -38),
      interactionPoint: new THREE.Vector3(0, 0, -32),
      id: "about",
      radius: 8.5,
    },
    SKILLS_WORKSHOP: {
      position: new THREE.Vector3(-38, 0, 0),
      interactionPoint: new THREE.Vector3(-32, 0, 0),
      id: "skills",
      radius: 8.5,
    },
    PROJECT_MUKALLA: {
      position: new THREE.Vector3(34, 0, -15),
      interactionPoint: new THREE.Vector3(34, 0, -10),
      id: "mukalla-port",
      radius: 7.5,
    },
    PROJECT_SKILLPORT: {
      position: new THREE.Vector3(54, 0, -15),
      interactionPoint: new THREE.Vector3(54, 0, -10),
      id: "skill-port",
      radius: 7.5,
    },
    PROJECT_DEBT: {
      position: new THREE.Vector3(44, 0, 16),
      interactionPoint: new THREE.Vector3(44, 0, 11),
      id: "debt-tracker",
      radius: 7.5,
    },
    CONTACT_TERMINAL: {
      position: new THREE.Vector3(0, 0, 38),
      interactionPoint: new THREE.Vector3(0, 0, 32),
      id: "contact",
      radius: 8.5,
    },
    HUB_GUIDE: {
      position: new THREE.Vector3(0, 0, 8),
      interactionPoint: new THREE.Vector3(0, 0, 8),
      id: "hub_guide",
      radius: 5.5,
    },
  },

  // Movement & Jump Physics
  PLAYER_SPEED: 14.0,
  ROTATION_SPEED: 12.0,
  JUMP_FORCE: 9.0,
  GRAVITY: 24.0,

  // Camera Orbit Controls
  CAMERA: {
    MIN_DISTANCE: 8.0,
    MAX_DISTANCE: 34.0,
    DEFAULT_DISTANCE: 20.0,
    DEFAULT_YAW: 0,
    DEFAULT_PITCH: 0.58, // ~33 degrees
    MIN_PITCH: 0.15,
    MAX_PITCH: 1.35,
    LERP_FOLLOW: 0.08,
  },

  // Theme Palettes
  THEMES: {
    dark: {
      background: 0x09090d,
      fog: 0x0c0d14,
      fogDensity: 0.012,
      ambient: 0x222638,
      ambientIntensity: 1.2,
      sun: 0xb4c6e7,
      sunIntensity: 1.8,
      grass: 0x141d18,
      stonePath: 0x2b2d3a,
      water: 0x0c2540,
      wood: 0x4a2e1d,
    },
    light: {
      background: 0xbae6fd,
      fog: 0xdbeafe,
      fogDensity: 0.008,
      ambient: 0xbfdbfe,
      ambientIntensity: 1.6,
      sun: 0xfffbeb,
      sunIntensity: 2.2,
      grass: 0x2d6a4f,
      stonePath: 0x94a3b8,
      water: 0x38bdf8,
      wood: 0x78350f,
    },
  },
};
