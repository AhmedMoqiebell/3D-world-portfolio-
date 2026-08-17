import { Achievement } from "../state/gameState";

interface AchievementsToastProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export function AchievementsToast({ achievement, onClose }: AchievementsToastProps) {
  if (!achievement) return null;

  return (
    <div className="achievement-toast-container" onClick={onClose}>
      <div className="toast-icon">{achievement.icon}</div>
      <div className="toast-content">
        <span className="toast-eyebrow">🏆 ACHIEVEMENT UNLOCKED!</span>
        <h4 className="toast-title">{achievement.title}</h4>
        <p className="toast-desc">{achievement.description}</p>
      </div>
    </div>
  );
}
