import React, { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import project from "../constants/project";

const covers = ["#c62845", "#28231e", "#527d8b", "#5f8a70"];
const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

const Work = () => {
  const items = project.projectContent;
  const [active, setActive] = useState(0);

  return (
    <section id="work" className="section-wrap section-spacing">
      <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="eyebrow">04 / Selected work</p>
          <h2 className="section-title">Selected Works</h2>
        </div>
        <p className="section-copy">Pick a volume from the shelf to read about the project.</p>
      </div>

      {/* Books stand side by side on desktop and lie flat on mobile */}
      <div className="mt-14 flex flex-col gap-2 border-b-[10px] border-[#28231e] pb-2 md:h-[32rem] md:flex-row md:items-end md:pb-0">
        {items.map((item, index) => {
          const open = index === active;
          const color = covers[index % covers.length];

          return open ? (
            <article
              key={item.name}
              id={`volume-${index}`}
              className="flex min-w-0 flex-1 flex-col overflow-y-auto border border-[#28231e] border-t-[12px] bg-[#fefaf0] p-6 text-[#28231e] md:h-full md:p-10"
              style={{ borderTopColor: color }}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color }}>
                Volume {numerals[index] || index + 1}
              </p>
              <h3 className="mt-3 font-serif text-3xl font-bold leading-tight md:text-5xl">{item.name}</h3>
              <p className="mt-5 max-w-xl border-t border-[#28231e]/30 pt-5 font-serif text-base leading-7">
                {item.desc}
              </p>
              <p className="mt-5 text-xs italic leading-6 text-[#756b5f]">
                Set in {item.techStacks.join(", ")}.
              </p>
              <div className="mt-auto flex flex-wrap gap-6 pt-6 text-sm font-semibold">
                {item.link && (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline underline-offset-8">
                    Visit project <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
                {item.githubLink && (
                  <a href={item.githubLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                    <FaGithub aria-hidden="true" /> Source code
                  </a>
                )}
              </div>
            </article>
          ) : (
            <button
              key={item.name}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Open ${item.name}`}
              className="flex shrink-0 items-center justify-between gap-4 border border-[#28231e] px-4 py-3 text-[#fefaf0] transition-transform hover:-translate-y-2 focus-visible:-translate-y-2 motion-reduce:transition-none md:h-[var(--h)] md:w-16 md:flex-col md:px-0 md:py-5"
              style={{ backgroundColor: color, "--h": `${92 - (index % 3) * 5}%` }}
            >
              <span className="font-serif italic">{numerals[index] || index + 1}</span>
              <span className="truncate font-serif text-sm tracking-wide md:min-h-0 md:[writing-mode:vertical-rl]">
                {item.name}
              </span>
              <span className="h-px w-6 bg-current" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Work;
