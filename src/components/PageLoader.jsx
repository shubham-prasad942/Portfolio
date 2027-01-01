import React, { useEffect, useState } from "react";

const css = `
.pl { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; }
.pl-door { position: absolute; left: 0; right: 0; height: 50.5%; background: #151613;
  transition: transform .7s cubic-bezier(.76,0,.24,1); }
.pl-top { top: 0; border-bottom: 1px solid #C62845; }
.pl-bottom { bottom: 0; }
.pl-open .pl-top { transform: translateY(-101%); }
.pl-open .pl-bottom { transform: translateY(101%); }

.pl-dial { position: relative; width: 140px; height: 140px; border-radius: 50%;
  display: grid; place-content: center; text-align: center; background: #f1efe8; color: #171814;
  transition: opacity .25s, transform .25s; animation: pl-pop .5s cubic-bezier(.3,1.5,.5,1); }
.pl-open .pl-dial { opacity: 0; transform: scale(1.2); }
.pl-dial svg { position: absolute; inset: 6px; width: 128px; height: 128px; transform: rotate(-90deg); }
.pl-ring { fill: none; stroke: #C62845; stroke-width: 5; stroke-linecap: round;
  stroke-dasharray: 100; animation: pl-fill 1.1s ease-in-out both; }
.pl-title { font-size: 20px; font-weight: 700; letter-spacing: -.05em; }
.pl-sub { margin-top: 4px; font-size: 10px; }

@keyframes pl-pop { from { opacity: 0; transform: scale(.6); } }
@keyframes pl-fill { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) {
  .pl-dial, .pl-ring { animation: none; }
  .pl-door, .pl-dial { transition: none; }
}
`;

const PageLoader = () => {
  const [stage, setStage] = useState("loading");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const steps = reduced
      ? [["open", 120], ["done", 140]]
      : [["ready", 1100], ["open", 1500], ["done", 2200]];
    const timers = steps.map(([next, ms]) => window.setTimeout(() => setStage(next), ms));
    return () => timers.forEach(window.clearTimeout);
  }, []);

  if (stage === "done") return null;

  const loading = stage === "loading";

  return (
    <div
      className={`pl${stage === "open" ? " pl-open" : ""}`}
      role="status"
      aria-label="Loading Shubham Prasad’s portfolio"
    >
      <style>{css}</style>
      <div className="pl-door pl-top" />
      <div className="pl-door pl-bottom" />

      <div className="pl-dial" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <circle className="pl-ring" cx="50" cy="50" r="47" pathLength="100" />
        </svg>
        <span className="pl-title">{loading ? "Hello!" : "Come in."}</span>
        <span className="pl-sub">{loading ? "Brewing the pixels" : "My work is ready"}</span>
      </div>
    </div>
  );
};

export default PageLoader;
