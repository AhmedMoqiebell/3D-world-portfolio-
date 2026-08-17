import { useRef, useState } from "react";
import { Game3D, Game3DRef } from "./game3d/Game3D";
import { PortfolioModal } from "./components/PortfolioModal";
import { HUD } from "./components/HUD";
import { BuildingInfoCard } from "./components/BuildingInfoCard";
import { Minimap } from "./components/Minimap";
import { AchievementsToast } from "./components/AchievementsToast";
import { AchievementsModal } from "./components/AchievementsModal";
import { GuideBotDialog } from "./components/GuideBotDialog";
import { TouchControls } from "./components/TouchControls";
import { AppTheme, CharacterId, ModalData } from "./types/game";
import { CHARACTERS, HUB_GUIDE_DATA } from "./data/portfolioData";
import { Target3D } from "./game3d/world/Interactions3D";
import {
  Achievement,
  INITIAL_ACHIEVEMENTS,
  INITIAL_STARS,
  CollectibleStar,
} from "./state/gameState";
import { SoundFX } from "./game3d/audio/SoundFX";

export default function App() {
  const [started, setStarted] = useState(false);
  const [theme, setTheme] = useState<AppTheme>("dark");
  const [character, setCharacter] = useState<CharacterId>("designer");
  const [currentZone, setCurrentZone] = useState("Central Plaza HUB");
  const [modalData, setModalData] = useState<ModalData | null>(null);
  const [proximityTarget, setProximityTarget] = useState<Target3D | null>(null);

  // Enhancements State
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [stars, setStars] = useState<CollectibleStar[]>(INITIAL_STARS);
  const [activeToast, setActiveToast] = useState<Achievement | null>(null);
  const [isTrophiesOpen, setIsTrophiesOpen] = useState(false);
  const [isBotDialogOpen, setIsBotDialogOpen] = useState(false);
  const [playerPos, setPlayerPos] = useState<{ x: number; z: number; angle: number }>({
    x: 0,
    z: 0,
    angle: 0,
  });

  const game3dRef = useRef<Game3DRef>(null);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleUnlockAchievement = (id: string) => {
    setAchievements((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target && !target.unlocked) {
        SoundFX.playAchievement();
        const updated = prev.map((a) =>
          a.id === id ? { ...a, unlocked: true, unlockedAt: new Date().toLocaleTimeString() } : a
        );
        setActiveToast({ ...target, unlocked: true });
        setTimeout(() => setActiveToast(null), 4500);
        return updated;
      }
      return prev;
    });
  };

  const handleStarCollected = (collectedStar: CollectibleStar) => {
    setStars((prev) =>
      prev.map((s) => (s.id === collectedStar.id ? { ...s, collected: true } : s))
    );
  };

  const handleFastTravel = (x: number, z: number) => {
    if (game3dRef.current) {
      game3dRef.current.teleportTo(x, z);
    }
  };

  const collectedStarCount = stars.filter((s) => s.collected).length;
  const unlockedTrophyCount = achievements.filter((a) => a.unlocked).length;

  // START & CHARACTER SELECTION SCREEN
  if (!started) {
    const selectedCharData = CHARACTERS[character];

    return (
      <main className={`screen ${theme}-theme`}>
        <div className="scanlines" />
        <section className="title-card">
          <p className="eyebrow">AHMED HASAN • 3D PORTFOLIO RPG</p>
          <h1>
            INTERACTIVE<br />
            3D WORLD
          </h1>
          <p className="subtitle">UI/UX DESIGNER & FRONTEND DEVELOPER</p>

          {/* Atmosphere Switcher */}
          <div className="start-settings-bar">
            <div className="setting-group">
              <span className="toggle-label">ATMOSPHERE:</span>
              <button className="mode-toggle-btn theme-btn" onClick={toggleTheme}>
                {theme === "dark" ? "🌙 NIGHT MODE" : "☀️ DAY MODE"}
              </button>
            </div>
          </div>

          {/* Character Selection Row */}
          <div className="character-selection-area">
            <span className="section-label">SELECT YOUR 3D AVATAR:</span>
            <div className="character-row">
              {(Object.keys(CHARACTERS) as CharacterId[]).map((id) => {
                const char = CHARACTERS[id];
                const isSelected = character === id;
                return (
                  <button
                    key={id}
                    className={`character-card ${isSelected ? "selected" : ""}`}
                    onClick={() => {
                      SoundFX.playFootstep();
                      setCharacter(id);
                    }}
                    aria-label={`Select ${char.name}`}
                    style={
                      isSelected
                        ? {
                            borderColor: char.accentColor,
                            boxShadow: `0 0 16px ${char.accentColor}33`,
                          }
                        : {}
                    }
                  >
                    <span
                      className="avatar-glyph"
                      style={isSelected ? { color: char.accentColor } : {}}
                    >
                      {char.avatarGlyph}
                    </span>
                    <span className="avatar-name">{char.name}</span>
                    <span className="avatar-role">{char.role}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Character Bio */}
            <div
              className="character-bio-box"
              style={{ borderColor: `${selectedCharData.accentColor}66` }}
            >
              <p className="bio-desc">{selectedCharData.description}</p>
              <div className="bio-stats">
                <div className="stat-pill">
                  <span className="stat-name">CREATIVITY</span>
                  <span className="stat-val" style={{ color: selectedCharData.accentColor }}>
                    {selectedCharData.stats.creativity}%
                  </span>
                </div>
                <div className="stat-pill">
                  <span className="stat-name">CODE</span>
                  <span className="stat-val" style={{ color: selectedCharData.accentColor }}>
                    {selectedCharData.stats.code}%
                  </span>
                </div>
                <div className="stat-pill">
                  <span className="stat-name">SPEED</span>
                  <span className="stat-val" style={{ color: selectedCharData.accentColor }}>
                    {selectedCharData.stats.speed}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button
            className="start-button"
            onClick={() => {
              SoundFX.playInteract();
              SoundFX.startAmbientBgm();
              setStarted(true);
            }}
            style={{ backgroundColor: selectedCharData.accentColor }}
          >
            ENTER 3D WORLD
          </button>

          <p className="controls">
            WASD / ARROWS — MOVE &nbsp; • &nbsp; SPACE — JUMP &nbsp; • &nbsp; MOUSE DRAG — ROTATE &nbsp; • &nbsp; E — OPEN
          </p>
        </section>
      </main>
    );
  }

  // ACTIVE IN-GAME SCREEN
  return (
    <main className={`game-shell ${theme}-theme`}>
      <Game3D
        ref={game3dRef}
        character={character}
        theme={theme}
        onInteract={(data) => setModalData(data)}
        onZoneChange={(zone) => setCurrentZone(zone)}
        onProximityChange={(target) => setProximityTarget(target)}
        onStarCollected={handleStarCollected}
        onOpenGuideBotDialog={() => setIsBotDialogOpen(true)}
        onUnlockAchievement={handleUnlockAchievement}
        onPlayerPositionUpdate={setPlayerPos}
        isModalOpen={!!modalData || isTrophiesOpen || isBotDialogOpen}
      />

      {/* Floating Modern HUD with Audio, Trophies, CV & Theme */}
      <HUD
        character={character}
        currentZone={currentZone}
        theme={theme}
        trophyCount={{ unlocked: unlockedTrophyCount, total: achievements.length }}
        starCount={collectedStarCount}
        onToggleTheme={toggleTheme}
        onResetToMenu={() => setStarted(false)}
        onOpenGuide={() => setModalData(HUB_GUIDE_DATA)}
        onOpenTrophies={() => setIsTrophiesOpen(true)}
      />

      {/* Interactive Minimap Radar with Fast Travel */}
      <Minimap playerPos={playerPos} onFastTravel={handleFastTravel} />

      {/* Real-time Floating Building Info Card upon proximity */}
      {!modalData && !isTrophiesOpen && !isBotDialogOpen && proximityTarget && (
        <BuildingInfoCard
          data={proximityTarget.modalData}
          onOpenDetails={() => setModalData(proximityTarget.modalData)}
        />
      )}

      {/* Achievement Unlock Toast Popup */}
      <AchievementsToast
        achievement={activeToast}
        onClose={() => setActiveToast(null)}
      />

      {/* Trophies & Collectibles Showcase Modal */}
      <AchievementsModal
        isOpen={isTrophiesOpen}
        achievements={achievements}
        stars={stars}
        onClose={() => setIsTrophiesOpen(false)}
      />

      {/* AI Guide Bot Dialogue */}
      <GuideBotDialog
        isOpen={isBotDialogOpen}
        onClose={() => setIsBotDialogOpen(false)}
        onNavigateTo={handleFastTravel}
      />

      {/* Virtual Mobile Joystick and Touch Buttons */}
      <TouchControls
        onJump={() => {
          window.dispatchEvent(new KeyboardEvent("keydown", { code: "Space" }));
        }}
        onInteract={() => {
          if (proximityTarget) {
            setModalData(proximityTarget.modalData);
          } else {
            window.dispatchEvent(new KeyboardEvent("keydown", { code: "KeyE", key: "e" }));
          }
        }}
      />

      {/* Dynamic Full Portfolio Modal */}
      <PortfolioModal data={modalData} onClose={() => setModalData(null)} />
    </main>
  );
}