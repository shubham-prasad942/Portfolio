import React from "react";
import skills from "../constants/skills";
import OrbitImages from "../components/OrbitImages";

const SkillsSec = () => {
  return (
    <section
      id="skills"
      className="relative py-16 px-[7vw] md:px-[10vw] lg:px-[12vw] font-sans flex flex-col items-center overflow-hidden"
    >
      {/* 🔥 Heading */}
      <h1 className="text-2xl sm:text-3xl font-semibold text-white relative inline-block pb-2">
        {skills.title}
        <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-12 h-[2px] bg-gradient-to-r from-[#8245ec] to-[#a855f7] rounded-full"></span>
      </h1>

      <p className="text-base sm:text-lg text-gray-400 mt-4 mb-10 text-center max-w-2xl">
        {skills.cont}
      </p>

      <div className="w-full h-[400px] relative overflow-hidden flex items-center">
        {/* LEFT TEXT */}
        <div className="z-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            FRONTEND <br /> SKILLS
          </h1>
        </div>
        <div className="absolute right-[-230px] sm:right-[-200px] md:right-[-290px]">
          <div className="w-[400px] sm:w-[500px] md:w-[600px] aspect-square flex items-center justify-center">
            <OrbitImages
              images={skills.images}
              shape="ellipse"
              radiusX={450}
              radiusY={400}
              duration={20}
              itemSize={150}
              responsive
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSec;

