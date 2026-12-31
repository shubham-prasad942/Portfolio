import React from "react";
import hero from "../constants/hero";
import { TypeAnimation } from "react-type-animation";

const HeroLeft = () => (
  <div>
    <h1 className="hero-title text-white">
      {hero.textOne}
      <span>{hero.textTwo}</span>
    </h1>
    <p className="mt-7 text-lg text-[#a4a69d]">
      I’m a{" "}
      <span className="text-[#7d9aff]">
        <TypeAnimation
          sequence={[
            "Frontend Developer",
            2000,
            "React.js Developer",
            2000,
            "Next.js Developer",
            2000,
            "Creative Developer",
            2000,
            "Freelance Developer",
            2000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
        />
      </span>
    </p>
    <p className="section-copy mt-5">{hero.para}</p>
  </div>
);

export default HeroLeft;
