import { CharacterConfig, CharacterId, ModalData, ProjectDetail, SkillCategory } from "../types/game";

export const CHARACTERS: Record<CharacterId, CharacterConfig> = {
  designer: {
    id: "designer",
    name: "DESIGNER",
    role: "UI/UX & Design Systems",
    description: "Equipped with high aesthetic intuition, precision typography, and Figma mastery.",
    accentColor: "#f3c969",
    themeColor: 0xf3c969,
    avatarGlyph: "◆",
    stats: {
      creativity: 96,
      code: 82,
      speed: 88,
    },
  },
  developer: {
    id: "developer",
    name: "DEVELOPER",
    role: "Frontend & Web Architect",
    description: "Powered by TypeScript, modern React, and clean architectural design patterns.",
    accentColor: "#38bdf8",
    themeColor: 0x38bdf8,
    avatarGlyph: "●",
    stats: {
      creativity: 84,
      code: 98,
      speed: 92,
    },
  },
  hybrid: {
    id: "hybrid",
    name: "HYBRID",
    role: "Design Technologist",
    description: "The ideal balance between visual craft and software engineering execution.",
    accentColor: "#c084fc",
    themeColor: 0xc084fc,
    avatarGlyph: "▲",
    stats: {
      creativity: 92,
      code: 94,
      speed: 90,
    },
  },
};

export const PROJECTS: Record<string, ProjectDetail> = {
  "mukalla-port": {
    id: "mukalla-port",
    title: "Mukalla Port Management System",
    category: "Enterprise System & Logistics",
    subtitle: "Real-time vessel scheduling, cargo workflow automation, and maritime analytics.",
    period: "2024",
    description:
      "A comprehensive digital management platform for Mukalla Seaport. Engineered to streamline vessel berth assignments, manage customs documentation, calculate port tariff fees dynamically, and deliver live operational telemetry for port administrators and shipping agencies.",
    tags: ["React", "TypeScript", "TailwindCSS", "Node.js", "Chart.js", "Design System"],
    features: [
      "Real-time berth allocation grid with drag-and-drop vessel queueing",
      "Automated cargo billing calculations reducing processing delays by 65%",
      "Customs & manifests verification workflow with multi-level role access",
      "Interactive data visualizations for daily tonnage, revenue, and harbor traffic",
      "High-contrast dark & light interface optimized for 24/7 control room displays"
    ],
    metrics: [
      { label: "Processing Speed", value: "+65%" },
      { label: "Daily Vessels Handled", value: "40+" },
      { label: "User Error Reduction", value: "80%" },
    ],
    accentColor: "#38bdf8",
    demoUrl: "#",
    githubUrl: "#",
  },
  "skill-port": {
    id: "skill-port",
    title: "SkillPort Academy & Hub",
    category: "EdTech & Learning Ecosystem",
    subtitle: "Interactive skill roadmap visualizer, gamified tracks, and peer mentorship.",
    period: "2024",
    description:
      "A modern career accelerator and skill mastery portal designed to bridge the gap between education and high-demand tech roles. Features personalized learning pathways, milestone verification, and community critique boards.",
    tags: ["Next.js", "TypeScript", "Framer Motion", "TailwindCSS", "PostgreSQL", "Figma"],
    features: [
      "Visual competency tree with dynamic node unlocking and progress trackers",
      "Interactive coding and design challenge sandboxes with instant feedback",
      "Mentor-student matching system with integrated portfolio review workflows",
      "Gamified badge and credential issuing engine with verifiable certificates"
    ],
    metrics: [
      { label: "Active Learners", value: "1,200+" },
      { label: "Course Completion Rate", value: "88%" },
      { label: "Roadmaps Available", value: "24" },
    ],
    accentColor: "#f3c969",
    demoUrl: "#",
    githubUrl: "#",
  },
  "debt-tracker": {
    id: "debt-tracker",
    title: "Debt Tracker & Ledger Pro",
    category: "Fintech & Personal Finance",
    subtitle: "Smart liability amortization, payoff strategy planner, and repayment reminders.",
    period: "2023 - 2024",
    description:
      "A clean, privacy-first personal financial management application that helps individuals and small enterprises track receivables, optimize debt payoff strategies (Snowball vs. Avalanche), and forecast cash flow health.",
    tags: ["React", "TypeScript", "PWA", "IndexedDB", "TailwindCSS", "Recharts"],
    features: [
      "Offline-first PWA architecture with end-to-end client-side encryption",
      "Intelligent payoff simulator comparing interest savings across custom strategies",
      "Multi-currency support with automated exchange rate caching",
      "Automated PDF and CSV export for financial auditing and tax records",
      "Clean retro-modern financial dashboard with zero distraction"
    ],
    metrics: [
      { label: "Avg User Savings", value: "$1,450" },
      { label: "Offline Reliability", value: "100%" },
      { label: "App Store Rating", value: "4.9 / 5" },
    ],
    accentColor: "#4ade80",
    demoUrl: "#",
    githubUrl: "#",
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Design & User Experience",
    icon: "📐",
    skills: [
      { name: "UI/UX Product Design", level: 95, highlight: true },
      { name: "Design Systems & Token Architecture", level: 92, highlight: true },
      { name: "Figma Mastery & Prototyping", level: 96, highlight: true },
      { name: "User Research & Usability Testing", level: 86 },
      { name: "Wireframing & Information Architecture", level: 90 },
      { name: "Micro-interactions & Motion Design", level: 88 },
    ],
  },
  {
    title: "Frontend Engineering",
    icon: "💻",
    skills: [
      { name: "React & Next.js", level: 94, highlight: true },
      { name: "TypeScript", level: 92, highlight: true },
      { name: "Phaser 3 Game Engine", level: 85, highlight: true },
      { name: "TailwindCSS & CSS Architecture", level: 95 },
      { name: "State Management (Zustand / Redux)", level: 89 },
      { name: "HTML5 Canvas & WebGL Basics", level: 80 },
    ],
  },
  {
    title: "Tools, Platforms & Workflow",
    icon: "⚡",
    skills: [
      { name: "Git & GitHub CI/CD", level: 90 },
      { name: "Vite & Modern Bundlers", level: 92 },
      { name: "Responsive Web Design", level: 98, highlight: true },
      { name: "Accessibility (WCAG AA)", level: 88 },
      { name: "Performance Optimization", level: 87 },
      { name: "API Integration & REST / GraphQL", level: 86 },
    ],
  },
];

export const ABOUT_DATA: ModalData = {
  type: "about",
  title: "Profile Studio",
  subtitle: "About Ahmed Hasan — Designer & Frontend Developer",
  badge: "CREATIVE PROFILE",
  accentColor: "#f3c969",
  aboutContent: {
    summary: [
      "Hello! I am Ahmed Hasan, a passionate UI/UX Designer and Frontend Developer who loves crafting immersive, purposeful digital experiences.",
      "My work unites high-level product design thinking with robust frontend code. I believe the best digital products feel effortless, responsive, and aesthetically memorable.",
      "Whether architecting full-scale enterprise systems, designing playful interactive retro worlds, or polishing design token libraries, I obsess over details, performance, and user joy."
    ],
    experience: [
      {
        role: "Lead UI/UX Designer & Frontend Dev",
        company: "Digital Innovations Lab",
        period: "2023 - Present",
        details: "Directed design systems and frontend architecture for enterprise clients and web platforms."
      },
      {
        role: "UI/UX Designer",
        company: "Creative Studio",
        period: "2021 - 2023",
        details: "Designed mobile and web applications, conducted user research, and built high-fidelity interactive prototypes."
      },
      {
        role: "Frontend Engineer",
        company: "Tech Solutions",
        period: "2020 - 2021",
        details: "Developed modern React applications, implemented responsive UI components, and integrated backend APIs."
      }
    ],
    philosophy: "Design is not just how it looks, but how it works and feels. Code gives design its heartbeat."
  }
};

export const SKILLS_DATA: ModalData = {
  type: "skills",
  title: "Design Lab & Workshop",
  subtitle: "Core Capabilities, Tech Stack & Craft Mastery",
  badge: "TECH & DESIGN LAB",
  accentColor: "#38bdf8",
  skills: SKILL_CATEGORIES
};

export const CONTACT_DATA: ModalData = {
  type: "contact",
  title: "Outpost Transit & Comms",
  subtitle: "Let's build something extraordinary together",
  badge: "COMMUNICATIONS TERMINAL",
  accentColor: "#c084fc",
  contactContent: {
    email: "ahmed.hasan.design@example.com",
    linkedin: "https://linkedin.com/in/ahmed-hasan",
    github: "https://github.com/ahmed-hasan",
    location: "Available Worldwide (Remote / Relocation)",
    status: "Open for New Opportunities & Collaborations"
  }
};

export const HUB_GUIDE_DATA: ModalData = {
  type: "hub_guide",
  title: "Central Plaza Navigation",
  subtitle: "World Map & Exploration Guide",
  badge: "WORLD DIRECTORY",
  accentColor: "#f3c969",
  aboutContent: {
    summary: [
      "Welcome to the interactive Portfolio World of Ahmed Hasan!",
      "🧭 North: About Studio (Profile, Philosophy & Background)",
      "🧪 West: Skills Workshop (Design Lab & Tech Arsenal)",
      "🏢 East: Project District (Mukalla Port, SkillPort, Debt Tracker)",
      "🚉 South: Outpost Terminal (Contact, Socials & Collaboration)",
      "Walk up to any landmark and press [E] to inspect details!"
    ],
    experience: [],
    philosophy: "Explore freely. Use WASD or Arrow Keys to navigate."
  }
};
