import React from "react";
import Tilt from "react-parallax-tilt";

const HeroRight = () => {
  return (
    <Tilt
      className="md:w-1/2 flex justify-center md:mt-12"
      tiltMaxAngleX={20}
      tiltMaxAngleY={20}
      perspective={1000}
      scale={1.05}
      transitionSpeed={1000}
      gyroscope={true}
    >
      <div className="bg-[#0d0b1f] py-10 px-3 md:px-6 rounded-2xl shadow-2xl border border-purple-500/20 w-full max-w-[420px]">
        <p className="text-purple-400 text-xs md:text-sm mb-2">App.jsx</p>

        <pre className="text-gray-300 text-sm md:text-md leading-relaxed whitespace-pre-wrap break-words">
          {`const dev = {
  name: "Shubham",
  email: "shubhamprasad942@gmail.com",
  role: "Frontend Dev",
  skills: ["HTML", "CSS", "JS", "React"]
}`}
        </pre>
      </div>
    </Tilt>
  );
};

export default HeroRight;
