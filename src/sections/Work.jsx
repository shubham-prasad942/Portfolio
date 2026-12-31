import React from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import project from "../constants/project";

const Work = () => (
  <section id="work" className="section-wrap section-spacing">
    <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <p className="eyebrow">04 / Selected work</p>
        <h2 className="section-title">Selected Works</h2>
      </div>
      <p className="section-copy">
        A selection of projects showcasing my approach to frontend development
        and interactive interfaces.
      </p>
    </div>
    <div className="work-grid mt-14 grid md:grid-cols-2 gap-5">
      {project.projectContent.map((item, index) => (
        <article
          key={item.name}
          className="outline-card project-card reveal group overflow-hidden"
          style={{ transitionDelay: `${index * 100}ms` }}
        >
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card-media relative flex h-[170.5px] items-center justify-center overflow-hidden bg-[#1b1d17]"
          >
            <img
              src={item.img}
              alt={item.name}
              className="max-h-full max-w-full w-full h-full object-contain transition duration-500"
            />
          </a>
          <div className="project-card-body p-6 md:p-7">
            <p className="eyebrow">SELECTED PROJECT / 0{index + 1}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">
              {item.name}
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#a4a69d]">{item.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.techStacks.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/10 px-2.5 py-1 text-[10px] text-[#b9bbb1]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href={item.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs text-[#7d9aff]"
            >
              <FaGithub /> Github Repository <FiArrowUpRight />
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
);
export default Work;
