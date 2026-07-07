import React from "react";
import hero from "../constants/hero";
import { TypeAnimation } from "react-type-animation";

const HeroLeft = () => {
  return (
    <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
      <div>
        {" "}
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-0.5 leading-tight">
          {hero.textOne}
        </h1>
        {/* Name */}
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-0.5 leading-tight">
          {hero.textTwo}
        </h2>
        {/* Skills Heading with Typing Effect */}
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
          <span className="text-white">I am a </span>
          <TypeAnimation
            sequence={[
              "Frontend Developer",
              2000,
              "App Developer",
              2000,
              "UI/UX Designer",
              2000,
              "Coder",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </h3>
        {/* About Me Paragraph */}
        <p className="text-base sm:text-lg md:text-lg text-gray-400 my-4 leading-relaxed">
          {hero.para}
        </p>
      </div>
      {/* Resume Button */}
      <div>
        <a
          href="https://drive.google.com/file/d/1Rt0jGz-xLwP5SwjFgR9SXHOa8RBrVrYG/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-2 text-lg font-semibold text-white rounded-full bg-gradient-to-r from-[#8245ec] to-[#a855f7] shadow-lg hover:scale-105 transition"
        >
          {hero.button}
        </a>
      </div>
    </div>
  );
};

export default HeroLeft;
