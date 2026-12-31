import React from "react";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import HeroLeft from "../hero/HeroLeft";
import HeroRight from "../hero/HeroRight";

const Hero = () => (
  <section id="home" className="section-wrap">
    <div className="hero-grid">
      <div className="reveal">
        <p className="eyebrow mb-7">Portfolio / 2027</p>
        <HeroLeft />
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href="#experience" className="lime-button">
            Explore my work <FiArrowDownRight size={17} />
          </a>
          <a
            href="/Resume_29_December_2026.pdf"
            download
            className="resume-button"
          >
            Download resume <FiDownload size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <HeroRight />
    </div>
  </section>
);

export default Hero;
