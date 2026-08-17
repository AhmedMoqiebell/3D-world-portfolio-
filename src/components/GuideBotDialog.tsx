import { useState } from "react";

interface GuideBotDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTo: (x: number, z: number) => void;
}

interface DialogOption {
  q: string;
  a: string;
  actionText?: string;
  teleportCoords?: { x: number; z: number };
}

const BOT_DIALOGS: DialogOption[] = [
  {
    q: "👋 Who is Ahmed Hasan?",
    a: "Ahmed Hasan is a versatile UI/UX Designer & Frontend Developer who bridges the gap between high-fidelity aesthetic design and robust web applications. He crafts seamless digital products with React, TypeScript, and modern design systems!",
    actionText: "Visit About Studio",
    teleportCoords: { x: 0, z: -32 },
  },
  {
    q: "⚓ What is the Mukalla Port System?",
    a: "Mukalla Port Management System is Ahmed's flagship maritime logistics platform. It automates vessel scheduling, cargo workflow dispatch, berth management, and real-time operational analytics with an intuitive dark-mode dashboard!",
    actionText: "Warp to Mukalla Port",
    teleportCoords: { x: 34, z: -10 },
  },
  {
    q: "💻 What is Ahmed's core tech stack?",
    a: "Ahmed specializes in React, TypeScript, Vite, Three.js, Next.js, and TailwindCSS on the engineering side, combined with Figma, Design Systems, and UX Prototyping on the design side!",
    actionText: "Visit Design & Tech Lab",
    teleportCoords: { x: -32, z: 0 },
  },
  {
    q: "✉️ How can I get in touch or collaborate?",
    a: "You can reach Ahmed directly via email at dev.ahmed.hasan@gmail.com, or connect on LinkedIn and GitHub at Outpost Transit!",
    actionText: "Go to Contact Outpost",
    teleportCoords: { x: 0, z: 32 },
  },
];

export function GuideBotDialog({ isOpen, onClose, onNavigateTo }: GuideBotDialogProps) {
  const [selectedDialog, setSelectedDialog] = useState<DialogOption | null>(null);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card guidebot-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="header-meta">
            <span className="modal-badge" style={{ color: "#38bdf8", borderColor: "#38bdf8" }}>
              ✦ AI COMPANION NPC
            </span>
            <h2 className="modal-title">BYTE • CENTRAL PLAZA GUIDE</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body bot-dialog-body">
          {/* Robot Avatar & Speech Bubble */}
          <div className="bot-speech-row">
            <div className="bot-avatar-badge">🤖</div>
            <div className="bot-speech-bubble">
              {selectedDialog ? (
                <div>
                  <p className="bot-answer-text">{selectedDialog.a}</p>
                  {selectedDialog.actionText && selectedDialog.teleportCoords && (
                    <button
                      className="bot-warp-btn"
                      onClick={() => {
                        onNavigateTo(
                          selectedDialog.teleportCoords!.x,
                          selectedDialog.teleportCoords!.z
                        );
                        onClose();
                      }}
                    >
                      ⚡ {selectedDialog.actionText} (Fast Travel)
                    </button>
                  )}
                </div>
              ) : (
                <p className="bot-intro-text">
                  "Beep boop! 🚀 Welcome to Ahmed Hasan's interactive 3D World! I am Byte, your plaza guide bot. Pick any question below to learn more!"
                </p>
              )}
            </div>
          </div>

          {/* Interactive Questions List */}
          <div className="bot-questions-list">
            <span className="questions-label">ASK BYTE A QUESTION:</span>
            {BOT_DIALOGS.map((dialog, i) => (
              <button
                key={i}
                className={`bot-question-btn ${selectedDialog === dialog ? "active" : ""}`}
                onClick={() => setSelectedDialog(dialog)}
              >
                {dialog.q}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <span className="footer-hint">Press [ESC] or click outside to close</span>
          <button
            className="footer-close-btn"
            onClick={onClose}
            style={{ backgroundColor: "#38bdf8" }}
          >
            DONE [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
