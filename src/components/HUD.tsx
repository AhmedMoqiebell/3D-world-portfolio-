import { AppTheme, CharacterId } from "../types/game";
import { CHARACTERS } from "../data/portfolioData";
import { SoundFX } from "../game3d/audio/SoundFX";
import { useState } from "react";

interface HUDProps {
  character: CharacterId;
  currentZone: string;
  theme: AppTheme;
  trophyCount: { unlocked: number; total: number };
  starCount: number;
  onToggleTheme: () => void;
  onResetToMenu: () => void;
  onOpenGuide: () => void;
  onOpenTrophies: () => void;
}

export function HUD({
  character,
  currentZone,
  theme,
  trophyCount,
  starCount,
  onToggleTheme,
  onResetToMenu,
  onOpenGuide,
  onOpenTrophies,
}: HUDProps) {
  const charData = CHARACTERS[character];
  const [isMuted, setIsMuted] = useState(SoundFX.isMuted);

  const handleToggleSound = () => {
    const muted = SoundFX.toggleMute();
    setIsMuted(muted);
  };

  const handleDownloadCV = () => {
    SoundFX.playInteract();
    // Download sample resume markdown / trigger link
    const blob = new Blob(
      [
        `# Ahmed Hasan - UI/UX Designer & Frontend Developer\nEmail: dev.ahmed.hasan@gmail.com\nLinkedIn: https://linkedin.com/in/ahmed-hasan-designer\nGitHub: https://github.com/ahmedhasan-dev\n\nExperience:\n- Mukalla Port Management System (Lead Frontend & UI/UX)\n- SkillPort Academy (Product Designer & Frontend)\n- Debt Tracker (Fullstack Engineer)\n\nSkills: React, TypeScript, Three.js, Figma, UI/UX Design Systems, TailwindCSS.`,
      ],
      { type: "text/markdown" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Ahmed_Hasan_Resume.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`game-hud-container ${theme}-theme`}>
      {/* Top Bar */}
      <div className="hud-top">
        <div className="hud-brand-group">
          <div className="hud-brand">
            AHMED<span>.</span>
          </div>
          <div className="hud-zone-pill">
            <span className="zone-pulse" />
            <span className="zone-text">{currentZone}</span>
          </div>
        </div>

        <div className="hud-character-badge" style={{ borderColor: charData.accentColor }}>
          <span className="char-glyph" style={{ color: charData.accentColor }}>
            {charData.avatarGlyph}
          </span>
          <span className="char-name">{charData.name}</span>
        </div>

        <div className="hud-actions">
          {/* Audio Toggle */}
          <button
            className={`hud-btn sound-btn ${isMuted ? "muted" : ""}`}
            onClick={handleToggleSound}
            title="Toggle Lo-Fi Music & Sound FX"
          >
            {isMuted ? "🔇 SOUND OFF" : "🔊 SOUND ON"}
          </button>

          {/* Day / Night Theme */}
          <button
            className="hud-btn theme-toggle-btn"
            onClick={onToggleTheme}
            title="Toggle Light / Dark Atmosphere"
          >
            {theme === "dark" ? "☀️ DAY" : "🌙 NIGHT"}
          </button>

          {/* Trophies & Collectibles */}
          <button
            className="hud-btn trophies-btn"
            onClick={onOpenTrophies}
            title="View Achievements & Stars"
          >
            🏆 {trophyCount.unlocked}/{trophyCount.total} &nbsp;⭐ {starCount}/5
          </button>

          {/* CV Download */}
          <button
            className="hud-btn cv-btn"
            onClick={handleDownloadCV}
            title="Download Ahmed's Resume"
          >
            📄 RESUME
          </button>

          {/* Directory Map */}
          <button className="hud-btn" onClick={onOpenGuide} title="Open World Map & Directory">
            🗺️ MAP
          </button>

          {/* Menu Reset */}
          <button className="hud-btn reset-btn" onClick={onResetToMenu} title="Return to Menu">
            ⟲ MENU
          </button>
        </div>
      </div>

      {/* Bottom Floating Controls Hint */}
      <div className="hud-bottom">
        <div className="hud-controls-pill">
          <span>WASD / ARROWS : MOVE</span>
          <span className="sep">•</span>
          <span className="key-highlight">SPACE : JUMP</span>
          <span className="sep">•</span>
          <span>MOUSE DRAG : ROTATE CAM</span>
          <span className="sep">•</span>
          <span>SCROLL : ZOOM</span>
          <span className="sep">•</span>
          <span className="key-highlight">E : OPEN</span>
        </div>
      </div>
    </div>
  );
}
