import React from "react";
import skills from "../constants/skills";

const techStack = [
  "React.js",
  "Next.js",
  "JavaScript (ES6+)",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Redux",
  "React Query",
  "REST APIs",
  "GSAP",
  "Git & GitHub",
  "Node.js",
  "MongoDB",
];

const SkillsSec = () => (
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
          Technologies and tools I use to build modern, responsive, and
          interactive web applications.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 md:pt-12">
        {techStack.map((name) => (
          <span key={name} className="skill-chip cursor-pointer">
            {name}
          </span>
        ))}
      </div>
    </div>
  </section>
);
export default SkillsSec;
