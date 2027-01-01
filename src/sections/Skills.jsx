import React, { useState } from "react";

const groups = {
  Core: "#c62845",
  Frameworks: "#28231e",
  "Styling & motion": "#527d8b",
  "Data & backend": "#5f8a70",
};

// [symbol, name, group]
const elements = [
  ["Re", "React.js", "Frameworks"],
  ["Nx", "Next.js", "Frameworks"],
  ["Js", "JavaScript (ES6+)", "Core"],
  ["Ht", "HTML5", "Core"],
  ["Cs", "CSS3", "Core"],
  ["Tw", "Tailwind CSS", "Styling & motion"],
  ["Rx", "Redux", "Frameworks"],
  ["Rq", "React Query", "Data & backend"],
  ["Ap", "REST APIs", "Data & backend"],
  ["Gs", "GSAP", "Styling & motion"],
  ["Gh", "Git & GitHub", "Core"],
  ["Nd", "Node.js", "Data & backend"],
  ["Mg", "MongoDB", "Data & backend"],
];

const SkillsSec = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="skills" className="section-wrap section-spacing">
      <div className="reveal grid md:grid-cols-[.8fr_1.2fr] gap-12 md:gap-20 items-start">
        <div>
          <p className="eyebrow">03 / Toolkit</p>
          <h2 className="section-title">
            My tech
            <br />
            stack.
          </h2>
          <p className="section-copy mt-6">
            The elements I build with. Choose a family to highlight it.
          </p>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
            {Object.entries(groups).map(([name, color]) => (
              <button
                key={name}
                type="button"
                aria-pressed={selected === name}
                onClick={() => setSelected(selected === name ? null : name)}
                className="inline-flex items-center gap-2 border-b-2 border-transparent pb-1 text-sm text-[#28231e] aria-pressed:border-current"
              >
                <span className="h-3 w-3" style={{ backgroundColor: color }} aria-hidden="true" />
                {name}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5 md:pt-12">
          {elements.map(([symbol, name, group], index) => (
            <li
              key={name}
              className={`flex aspect-square flex-col justify-between border border-[#28231e] border-t-[6px] bg-[#fefaf0] p-2 text-[#28231e] transition duration-300 hover:-translate-y-1 hover:shadow-[4px_4px_0_#28231e] motion-reduce:transition-none ${
                selected && selected !== group ? "opacity-25" : ""
              }`}
              style={{ borderTopColor: groups[group] }}
            >
              <span className="font-mono text-[10px] text-[#756b5f]">{index + 1}</span>
              <span className="text-center font-serif text-3xl font-bold" style={{ color: groups[group] }} aria-hidden="true">
                {symbol}
              </span>
              <span className="text-center text-[10px] leading-tight">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SkillsSec;
