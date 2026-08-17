import { Achievement, CollectibleStar } from "../state/gameState";

interface AchievementsModalProps {
  isOpen: boolean;
  achievements: Achievement[];
  stars: CollectibleStar[];
  onClose: () => void;
}

export function AchievementsModal({
  isOpen,
  achievements,
  stars,
  onClose,
}: AchievementsModalProps) {
  if (!isOpen) return null;

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const collectedStars = stars.filter((s) => s.collected).length;
  const totalPercent = Math.round(
    ((unlockedCount + collectedStars) / (achievements.length + stars.length)) * 100
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card achievements-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="header-meta">
            <span className="modal-badge" style={{ color: "#f59e0b", borderColor: "#f59e0b" }}>
              ✦ TROPHIES & COLLECTIBLES
            </span>
            <h2 className="modal-title">EXPLORATION AWARDS</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          {/* Progress Summary Bar */}
          <div className="trophy-progress-box">
            <div className="progress-stats">
              <span className="stat-label">TOTAL WORLD EXPLORATION:</span>
              <span className="stat-percent">{totalPercent}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${totalPercent}%` }} />
            </div>
            <div className="collectible-pills">
              <span className="pill">🏆 {unlockedCount}/{achievements.length} Trophies</span>
              <span className="pill">⭐ {collectedStars}/{stars.length} Data Stars</span>
            </div>
          </div>

          {/* Achievements Grid */}
          <h3 className="section-title">TROPHIES & MILESTONES</h3>
          <div className="achievements-grid">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className={`achievement-card ${ach.unlocked ? "unlocked" : "locked"}`}
              >
                <div className="ach-icon">{ach.unlocked ? ach.icon : "🔒"}</div>
                <div className="ach-details">
                  <h4 className="ach-title">{ach.title}</h4>
                  <p className="ach-desc">{ach.description}</p>
                </div>
                {ach.unlocked && <span className="ach-check">✓</span>}
              </div>
            ))}
          </div>

          {/* Star Collectibles Checklist */}
          <h3 className="section-title">HIDDEN DATA STARS</h3>
          <div className="stars-checklist">
            {stars.map((star) => (
              <div
                key={star.id}
                className={`star-card ${star.collected ? "collected" : "uncollected"}`}
              >
                <span className="star-icon">{star.collected ? "⭐" : "⚪"}</span>
                <div className="star-info">
                  <span className="star-name">{star.name}</span>
                  <span className="star-location">{star.location}</span>
                </div>
                <span className="star-status">
                  {star.collected ? "COLLECTED" : "HIDDEN"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <span className="footer-hint">
            Collect all stars & visit every landmark to achieve 100% completion!
          </span>
          <button className="footer-close-btn" onClick={onClose} style={{ backgroundColor: "#f59e0b" }}>
            CLOSE [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
