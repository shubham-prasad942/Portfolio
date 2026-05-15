import React from "react";
import HeroLeft from "../hero/HeroLeft";
import HeroRight from "../hero/HeroRight";

const Hero = () => {
  return (
    <section
      id="hero"
      className="px-[7vw] md:px-[7vw] lg:px-[12vw] font-sans py-8"
    >
      <div className="flex flex-col-reverse md:flex-row justify-center items-center md:items-start md:gap-12 ">
        {/* Left Side */}
        <HeroLeft />
        {/* Right side */}
        <HeroRight />
      </div>
    </section>
  );
};

export default Hero;
