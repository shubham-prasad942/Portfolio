import React from "react";
import { education } from "../constants/education";
import eduCont from "../constants/eduCont";

const Education = () => (
  <section id="education" className="section-wrap section-spacing">
    <div className="reveal grid md:grid-cols-[.8fr_1.2fr] gap-12 md:gap-20">
      <div>
        <p className="eyebrow">05 / Learning</p>

        <h2 className="section-title">
          Where It Began
        </h2>

        <p className="section-copy mt-6">
          My academic background and the foundation behind my journey into
          software development.
        </p>
      </div>
      <div className="space-y-4">
        {education.map((edu, i) => (
          <article
            key={edu.id}
            className="outline-card p-6 reveal"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <p className="eyebrow">{edu.date}</p>
            <h3 className="mt-3 text-xl font-semibold">{edu.degree}</h3>
            <p className="mt-1 text-sm text-[#7d9aff]">{edu.school}</p>
            <p className="mt-4 text-sm leading-6 text-[#a4a69d]">{edu.desc}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
export default Education;
