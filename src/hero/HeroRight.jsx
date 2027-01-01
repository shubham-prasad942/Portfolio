import React from "react";

const INK = "#28231e";
const RED = "#c62845";
const PAPER = "#fefaf0";
const SAGE = "#bfd0c2";

const styles = `
  .bp-layer { transition: transform .5s ease; }
  .bp:hover .bp-top { transform: translateY(-16px); }
  .bp:hover .bp-base { transform: translateY(16px); }
  @media (prefers-reduced-motion: reduce) { .bp-layer { transition: none; } }
`;

// One isometric sheet, with its label on the right
const Layer = ({ y, label, className = "", fill = PAPER, children }) => (
  <g className={`bp-layer ${className}`}>
    <g transform={`translate(200 ${y}) matrix(.866 .5 -.866 .5 0 0)`}>
      <rect x="-100" y="-100" width="200" height="200" fill={fill} stroke={INK} strokeWidth="1.5" />
      {children}
    </g>
    <path d={`M373 ${y}h22`} stroke={RED} />
    <circle cx="373" cy={y} r="3" fill={RED} />
    <text x="401" y={y + 4} fontFamily="monospace" fontSize="11" letterSpacing="1.5" fill={INK}>
      {label}
    </text>
  </g>
);

const HeroRight = () => (
  <div className="reveal w-full">
    <svg
      className="bp block h-auto w-full"
      viewBox="0 0 490 450"
      role="img"
      aria-label="Blueprint of a web application in three layers: data, components and interface"
    >
      <style>{styles}</style>

      {/* Alignment guides */}
      <path d="M27 120v210m346-210v210M200 220v210" stroke={INK} strokeDasharray="2 6" opacity=".35" />

      <Layer y={330} label="DATA" className="bp-base" fill={INK}>
        <path d="M-70 -55h80m12 0h40M-50 -25h110M-50 5h60m12 0h30M-70 35h100" stroke={SAGE} strokeWidth="6" />
      </Layer>

      <Layer y={225} label="LOGIC" fill={SAGE}>
        <path d="M-50 -50L50 0L-40 55Z" fill="none" stroke={INK} />
        {[[-50, -50], [50, 0], [-40, 55]].map(([cx, cy]) => (
          <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="17" fill={PAPER} stroke={INK} strokeWidth="1.5" />
        ))}
      </Layer>

      <Layer y={120} label="INTERFACE" className="bp-top">
        <path d="M-100 -70h200" stroke={INK} />
        <rect x="-82" y="-50" width="164" height="54" fill={RED} />
        <path d="M-82 24h100m-100 16h70" stroke={INK} strokeWidth="4" />
        <rect x="-82" y="60" width="50" height="22" fill="none" stroke={INK} />
        <rect x="32" y="22" width="50" height="60" fill={SAGE} stroke={INK} />
      </Layer>
    </svg>
  </div>
);

export default HeroRight;
