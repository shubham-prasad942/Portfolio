import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const INK = "#28231e";
const PAPER = "#f7f0df";
const RUST = "#dc653c";
const TEAL = "#527d8b";
const SKIN = "#efbf91";
const LEAF = "#78a68a";

const line = {
  stroke: INK,
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const styles = `
  .desk-illustration { display: block; width: 100%; height: auto; }
  .calm-hand { animation: type .9s ease-in-out infinite; }
  .calm-steam { animation: steam 3s ease-in-out infinite; }
  @keyframes type { 50% { transform: translateY(3px); } }
  @keyframes steam { 50% { transform: translateY(-4px); opacity: .4; } }
  @media (prefers-reduced-motion: reduce) {
    .calm-hand, .calm-steam { animation: none; }
  }
`;

const DeskScene = () => (
  <svg
    className="desk-illustration"
    viewBox="0 0 380 300"
    role="img"
    aria-label="A developer coding peacefully with a cup of coffee on the desk"
  >
    <style>{styles}</style>
    <path d="M20 246Q188 230 360 246" fill="none" {...line} />
    <path d="M50 254l-8 35m290-35 8 35" {...line} strokeWidth="5" />
    <rect x="40" y="42" width="138" height="102" rx="6" fill={INK} {...line} />
    <text x="52" y="59" fill={PAPER} fontSize="9" fontFamily="monospace">
      npm run build ✓
    </text>
    <path
      d="M52 74h38m8 0h28M64 88h58M64 102h22m8 0h42M64 116h76M52 130h50"
      stroke={LEAF}
      strokeWidth="4"
      strokeLinecap="round"
    />

    <path d="M224 181q4-49 58-49 54 0 57 49v65H224z" fill={LEAF} {...line} />
    <path
      d="M259 133q-9-9-6-28 3-27 28-27 29 0 30 29 1 24-13 31-23 10-39-5z"
      fill={SKIN}
      {...line}
    />
    <path
      d="M253 104q-2-31 27-34 27 1 32 26-15-2-24-14-10 14-35 16"
      fill={INK}
    />
    <path
      d="M250 112q-4-50 32-48 37 0 32 48"
      fill="none"
      {...line}
      strokeWidth="5"
    />
    <path d="M245 104h10v22h-10zM309 104h10v22h-10z" fill={RUST} {...line} />
    <path
      d="M268 114q5-6 10 0m13 0q5-6 10 0M275 126q10 9 20 0"
      fill="none"
      {...line}
      strokeWidth="2.5"
    />

    <path
      className="calm-hand"
      d="M232 176q-42 10-38 40l24 9 6-20 20-9"
      fill={SKIN}
      {...line}
    />
    <path d="M214 170h100l-6 62h-88z" fill={PAPER} {...line} />
    <circle cx="264" cy="201" r="7" fill={LEAF} />
    <path d="M204 232h120v9H204z" fill={PAPER} {...line} />

    <path d="M137 217h22v23h-22zM159 222q12 0 0 12" fill={TEAL} {...line} />
    <path
      className="calm-steam"
      d="M143 209q-6-7 0-13m10 13q-6-7 0-13"
      fill="none"
      {...line}
      strokeWidth="2"
    />
  </svg>
);

const HeroRight = () => (
  <div className="hero-visual reveal">
    <div className="hero-visual-stage">
      {/* In normal flow, above the drawing, so it never covers the developer */}
      <div
        className="hero-float-card hero-float-card-top"
        style={{
          position: "static",
          width: "fit-content",
          margin: "18px 18px 0 auto",
          transform: "none",
          animation: "none",
        }}
      >
        <span aria-hidden="true">✳</span>
        <span>Web Developer</span>
      </div>

      <DeskScene />

      <div
        className="hero-float-card hero-float-card-bottom"
        style={{ translate: "-12px 0" }}
      >
        <span className="hero-status-dot" aria-hidden="true" />
        <span>Currently Creating</span>
      </div>
    </div>
  </div>
);

export default HeroRight;
