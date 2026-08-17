import { ModalData } from "../types/game";

interface BuildingInfoCardProps {
  data: ModalData | null;
  onOpenDetails: () => void;
}

export function BuildingInfoCard({ data, onOpenDetails }: BuildingInfoCardProps) {
  if (!data) return null;

  const accent = data.accentColor || "#f3c969";

  return (
    <div className="building-info-card-container" style={{ borderColor: accent }}>
      <div className="building-card-header">
        <div className="badge-and-title">
          {data.badge && (
            <span
              className="building-badge"
              style={{ color: accent, borderColor: accent }}
            >
              ✦ {data.badge}
            </span>
          )}
          <h3 className="building-title">{data.title}</h3>
        </div>
      </div>

      {data.subtitle && (
        <p className="building-subtitle">{data.subtitle}</p>
      )}

      {/* Quick Preview Information */}
      {data.type === "project" && data.project && (
        <div className="building-preview-tags">
          {data.project.tags.slice(0, 4).map((tag, i) => (
            <span key={i} className="preview-tag">
              {tag}
            </span>
          ))}
          {data.project.metrics && data.project.metrics[0] && (
            <span className="preview-metric" style={{ color: accent }}>
              ⚡ {data.project.metrics[0].label}: {data.project.metrics[0].value}
            </span>
          )}
        </div>
      )}

      {data.type === "skills" && (
        <div className="building-preview-skills">
          <span>📐 UI/UX Design</span>
          <span>💻 React & TypeScript</span>
          <span>⚡ Design Systems</span>
        </div>
      )}

      {data.type === "contact" && (
        <div className="building-preview-contact">
          <span>✉ Direct Email</span>
          <span>↗ LinkedIn</span>
          <span>⌥ GitHub</span>
        </div>
      )}

      {/* Action Trigger Button */}
      <button
        className="building-action-btn"
        onClick={onOpenDetails}
        style={{ backgroundColor: accent }}
      >
        <span className="key-kbd">[E]</span> VIEW FULL DETAILS
      </button>
    </div>
  );
}
