import React from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import project from "../constants/project";

const Work = () => {
  return (
    <section
      id="work"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Heading */}
      <div className="flex flex-col items-center">
        <h1 className="text-2xl sm:text-3xl font-semibold text-white relative pb-2">
          {project.title}
          <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-12 h-[2px] bg-gradient-to-r from-[#8245ec] to-[#a855f7] rounded-full"></span>
        </h1>

        <p className="text-base sm:text-lg text-gray-400 mt-4 text-center max-w-2xl">
          {project.cont}
        </p>
      </div>

      {/* Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">
        {project.projectContent.map((item, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_30px_rgba(130,69,236,0.25)]"
          >
            {/* Clickable Image */}
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-[195px] object-center hover:scale-105 transition-transform duration-500"
              />
            </a>

            {/* Content */}
            <div className="p-6">
              {/* Project Name */}
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">
                  {item.name}
                </h2>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8245ec] text-lg hover:scale-110 transition"
                >
                  <FiExternalLink />
                </a>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-6 mt-4">
                {item.desc}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-5">
                {item.techStacks.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-full bg-[#8245ec]/15 border border-[#8245ec]/30 text-[#c8b6ff]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Github Button */}
              <div className="mt-6">
                <a
                  href={item.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/10 hover:bg-[#8245ec] text-white transition-all duration-300"
                >
                  <FaGithub className="text-lg" />
                  View Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Work;
