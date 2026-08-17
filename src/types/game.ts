export type CharacterId = "designer" | "developer" | "hybrid";
export type AppTheme = "dark" | "light";

export interface CharacterConfig {
  id: CharacterId;
  name: string;
  role: string;
  description: string;
  accentColor: string;
  themeColor: number;
  avatarGlyph: string;
  stats: {
    creativity: number;
    code: number;
    speed: number;
  };
}

export type InteractableType = 
  | "about"
  | "skills"
  | "project"
  | "contact"
  | "hub_guide"
  | "signpost";

export interface ProjectDetail {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  period: string;
  description: string;
  tags: string[];
  features: string[];
  metrics?: { label: string; value: string }[];
  accentColor: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}

export interface ModalData {
  type: InteractableType;
  title: string;
  subtitle?: string;
  badge?: string;
  accentColor?: string;
  project?: ProjectDetail;
  skills?: SkillCategory[];
  aboutContent?: {
    summary: string[];
    experience: { role: string; company: string; period: string; details: string }[];
    philosophy: string;
  };
  contactContent?: {
    email: string;
    linkedin: string;
    github: string;
    location: string;
    status: string;
  };
}
