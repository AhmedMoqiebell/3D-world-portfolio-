import { useEffect, useState } from "react";
import { ModalData } from "../types/game";

interface PortfolioModalProps {
  data: ModalData | null;
  onClose: () => void;
}

export function PortfolioModal({ data, onClose }: PortfolioModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Close on Escape or E keypress
  useEffect(() => {
    if (!data) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "e" || e.key === "E") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [data, onClose]);

  if (!data) return null;

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const accent = data.accentColor || "#f3c969";

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{ borderColor: accent }}
      >
        {/* Modal Header */}
        <header className="modal-header">
          <div className="modal-title-group">
            {data.badge && (
              <span
                className="modal-badge"
                style={{ color: accent, borderColor: accent }}
              >
                {data.badge}
              </span>
            )}
            <h2 className="modal-title">{data.title}</h2>
            {data.subtitle && <p className="modal-subtitle">{data.subtitle}</p>}
          </div>

          <button
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
            style={{ color: accent }}
          >
            ✕
          </button>
        </header>

        {/* Modal Body */}
        <div className="modal-body">
          {/* 1. PROJECT VIEW */}
          {data.type === "project" && data.project && (
            <div className="project-modal-content">
              <p className="project-description">{data.project.description}</p>

              {/* Metrics Grid */}
              {data.project.metrics && data.project.metrics.length > 0 && (
                <div className="metrics-row">
                  {data.project.metrics.map((metric, i) => (
                    <div key={i} className="metric-box">
                      <span className="metric-value" style={{ color: accent }}>
                        {metric.value}
                      </span>
                      <span className="metric-label">{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Key Features */}
              <div className="features-section">
                <h3 className="section-heading">Key Architecture & Highlights</h3>
                <ul className="features-list">
                  {data.project.features.map((feat, i) => (
                    <li key={i}>
                      <span className="bullet" style={{ color: accent }}>
                        ✦
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Tags */}
              <div className="tags-section">
                <h3 className="section-heading">Technologies Used</h3>
                <div className="tags-list">
                  {data.project.tags.map((tag, i) => (
                    <span key={i} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. ABOUT VIEW */}
          {data.type === "about" && data.aboutContent && (
            <div className="about-modal-content">
              <div className="summary-paragraphs">
                {data.aboutContent.summary.map((para, i) => (
                  <p key={i} className="about-para">
                    {para}
                  </p>
                ))}
              </div>

              <div className="experience-section">
                <h3 className="section-heading">Experience & Track Record</h3>
                <div className="experience-timeline">
                  {data.aboutContent.experience.map((exp, i) => (
                    <div key={i} className="exp-card">
                      <div className="exp-header">
                        <span className="exp-role" style={{ color: accent }}>
                          {exp.role}
                        </span>
                        <span className="exp-period">{exp.period}</span>
                      </div>
                      <span className="exp-company">{exp.company}</span>
                      <p className="exp-details">{exp.details}</p>
                    </div>
                  ))}
                </div>
              </div>

              {data.aboutContent.philosophy && (
                <div className="philosophy-box" style={{ borderColor: accent }}>
                  <span className="quote-mark">“</span>
                  <p>{data.aboutContent.philosophy}</p>
                </div>
              )}
            </div>
          )}

          {/* 3. SKILLS VIEW */}
          {data.type === "skills" && data.skills && (
            <div className="skills-modal-content">
              <div className="skills-grid">
                {data.skills.map((category, catIdx) => (
                  <div key={catIdx} className="skill-category-card">
                    <h3 className="skill-cat-title">
                      <span>{category.icon}</span> {category.title}
                    </h3>
                    <div className="skill-items-list">
                      {category.skills.map((sk, skIdx) => (
                        <div key={skIdx} className="skill-item">
                          <div className="skill-meta">
                            <span
                              className={`skill-name ${
                                sk.highlight ? "highlighted" : ""
                              }`}
                            >
                              {sk.highlight && "✦ "}
                              {sk.name}
                            </span>
                            <span className="skill-pct">{sk.level}%</span>
                          </div>
                          <div className="skill-bar-track">
                            <div
                              className="skill-bar-fill"
                              style={{
                                width: `${sk.level}%`,
                                backgroundColor: sk.highlight
                                  ? accent
                                  : "#4b5563",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. CONTACT VIEW */}
          {data.type === "contact" && data.contactContent && (
            <div className="contact-modal-content">
              <div className="status-banner" style={{ borderColor: accent }}>
                <span className="status-dot" style={{ backgroundColor: accent }} />
                <span>{data.contactContent.status}</span>
              </div>

              <div className="contact-links-grid">
                <div className="contact-link-card">
                  <span className="link-icon">✉</span>
                  <span className="link-title">Direct Email</span>
                  <span className="link-val">{data.contactContent.email}</span>
                  <button
                    className="copy-btn"
                    onClick={() => handleCopyEmail(data.contactContent!.email)}
                    style={{ borderColor: accent, color: accent }}
                  >
                    {copiedEmail ? "COPIED TO CLIPBOARD!" : "COPY EMAIL"}
                  </button>
                </div>

                <a
                  href={data.contactContent.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-card external"
                >
                  <span className="link-icon">↗</span>
                  <span className="link-title">LinkedIn Profile</span>
                  <span className="link-val">Connect & Message</span>
                </a>

                <a
                  href={data.contactContent.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-card external"
                >
                  <span className="link-icon">⌥</span>
                  <span className="link-title">GitHub Repository</span>
                  <span className="link-val">View Source & Projects</span>
                </a>
              </div>

              <p className="location-footer">
                📍 Location: {data.contactContent.location}
              </p>
            </div>
          )}

          {/* 5. HUB GUIDE VIEW */}
          {data.type === "hub_guide" && data.aboutContent && (
            <div className="guide-modal-content">
              <div className="guide-list">
                {data.aboutContent.summary.map((line, i) => (
                  <div key={i} className="guide-row">
                    <p>{line}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <footer className="modal-footer">
          <span className="footer-hint">
            PRESS <kbd style={{ color: accent }}>[ESC]</kbd> OR{" "}
            <kbd style={{ color: accent }}>[E]</kbd> TO CLOSE
          </span>
          <button
            className="footer-close-btn"
            onClick={onClose}
            style={{ backgroundColor: accent }}
          >
            RETURN TO WORLD
          </button>
        </footer>
      </div>
    </div>
  );
}
