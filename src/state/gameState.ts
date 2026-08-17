export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_steps",
    title: "First Steps",
    description: "Take your first steps exploring the 3D portfolio world.",
    icon: "👟",
    unlocked: false,
  },
  {
    id: "high_flyer",
    title: "High Flyer",
    description: "Perform a jump in the 3D world with Spacebar.",
    icon: "🦘",
    unlocked: false,
  },
  {
    id: "world_explorer",
    title: "World Explorer",
    description: "Visit and discover all 5 districts of the world.",
    icon: "🧭",
    unlocked: false,
  },
  {
    id: "project_connoisseur",
    title: "Project Connoisseur",
    description: "Inspect all 3 flagship project pavilions.",
    icon: "🏢",
    unlocked: false,
  },
  {
    id: "star_collector",
    title: "Star Collector",
    description: "Find and collect all 5 hidden gold data stars.",
    icon: "⭐",
    unlocked: false,
  },
  {
    id: "day_night",
    title: "Day & Night",
    description: "Experience both the Day Mode and Night Mode atmospheres.",
    icon: "🌓",
    unlocked: false,
  },
  {
    id: "robot_friend",
    title: "Hello Byte!",
    description: "Talk to Byte, the AI Guide Bot in Central Plaza.",
    icon: "🤖",
    unlocked: false,
  },
];

export interface CollectibleStar {
  id: number;
  name: string;
  location: string;
  x: number;
  y: number;
  z: number;
  collected: boolean;
}

export const INITIAL_STARS: CollectibleStar[] = [
  { id: 1, name: "Pond Star", location: "Wooden Bridge across NW Pond", x: -18, y: 1.2, z: -18, collected: false },
  { id: 2, name: "Studio Star", location: "Behind About Studio Porch", x: 4.5, y: 1.2, z: -38, collected: false },
  { id: 3, name: "Dock Star", location: "Mukalla Port Cargo Containers", x: 37, y: 1.2, z: -12, collected: false },
  { id: 4, name: "Academy Star", location: "SkillPort Glowing Balcony", x: 54, y: 1.2, z: -19, collected: false },
  { id: 5, name: "Transit Star", location: "Outpost Transit Clock Tower Gate", x: -4.5, y: 1.2, z: 38, collected: false },
];
