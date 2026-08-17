import { useState } from "react";

interface MinimapProps {
  playerPos: { x: number; z: number; angle: number };
  onFastTravel: (x: number, z: number) => void;
}

export function Minimap({ playerPos, onFastTravel }: MinimapProps) {
  const [isOpen, setIsOpen] = useState(true);

  // Convert 3D world coords (-60 to +60) to 0..100% SVG coordinates
  const worldToMap = (x: number, z: number) => {
    const range = 110;
    const mapX = 50 + (x / range) * 80;
    const mapZ = 50 + (z / range) * 80;
    return { x: Math.max(5, Math.min(95, mapX)), y: Math.max(5, Math.min(95, mapZ)) };
  };

  const p = worldToMap(playerPos.x, playerPos.z);

  const landmarks = [
    { name: "HUB", x: 0, z: 0, icon: "🏛️", col: "#f3c969" },
    { name: "About", x: 0, z: -38, icon: "🏠", col: "#f3c969" },
    { name: "Skills", x: -38, z: 0, icon: "🧪", col: "#38bdf8" },
    { name: "Mukalla", x: 34, z: -15, icon: "⚓", col: "#38bdf8" },
    { name: "SkillPort", x: 54, z: -15, icon: "🎓", col: "#c084fc" },
    { name: "Debt", x: 44, z: 16, icon: "📊", col: "#4ade80" },
    { name: "Contact", x: 0, z: 38, icon: "🚉", col: "#4ade80" },
  ];

  return (
    <div className={`minimap-wrapper ${isOpen ? "open" : "collapsed"}`}>
      <div className="minimap-header">
        <span className="minimap-title">🗺️ RADAR MAP</span>
        <button
          className="minimap-toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
          title="Toggle Minimap"
        >
          {isOpen ? "−" : "+"}
        </button>
      </div>

      {isOpen && (
        <div className="minimap-content">
          <svg viewBox="0 0 100 100" className="minimap-svg">
            {/* Background Grid & Compass */}
            <circle cx="50" cy="50" r="46" fill="rgba(14, 16, 26, 0.9)" stroke="#334155" strokeWidth="1" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="#1e293b" strokeWidth="0.8" strokeDasharray="2,2" />
            <line x1="50" y1="4" x2="50" y2="96" stroke="#1e293b" strokeWidth="0.6" />
            <line x1="4" y1="50" x2="96" y2="50" stroke="#1e293b" strokeWidth="0.6" />

            {/* Roads Layout */}
            <line x1="50" y1="20" x2="50" y2="80" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="20" y1="50" x2="88" y2="50" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />

            {/* District Pins (Click to Fast Travel) */}
            {landmarks.map((lm, idx) => {
              const pos = worldToMap(lm.x, lm.z);
              return (
                <g
                  key={idx}
                  className="map-landmark-pin"
                  onClick={() => onFastTravel(lm.x, lm.z)}
                  cursor="pointer"
                >
                  <circle cx={pos.x} cy={pos.y} r="4.2" fill="rgba(15, 23, 42, 0.95)" stroke={lm.col} strokeWidth="1.2" />
                  <text
                    x={pos.x}
                    y={pos.y + 1.2}
                    fontSize="4"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {lm.icon}
                  </text>
                  <title>Click to Fast Travel to {lm.name}</title>
                </g>
              );
            })}

            {/* Player Blip with Directional Arrow */}
            <g transform={`translate(${p.x}, ${p.y}) rotate(${(-playerPos.angle * 180) / Math.PI})`}>
              <circle cx="0" cy="0" r="3.2" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
              <polygon points="0,-5 -2.2,-1 2.2,-1" fill="#ef4444" />
            </g>
          </svg>

          <p className="minimap-tip">⚡ CLICK ANY ICON TO FAST TRAVEL</p>
        </div>
      )}
    </div>
  );
}
