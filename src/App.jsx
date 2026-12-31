import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";

function Experience() {
  return (
    <section id="experience" className="section-wrap section-spacing">
      <div className="reveal grid md:grid-cols-[.8fr_1.2fr] gap-12 md:gap-20">
        <div>
          <p className="eyebrow">02 / Experience</p>
          <h2 className="section-title">
            Where I've
            <br />
            worked.
          </h2>

          <p className="section-copy mt-6">
            My professional journey, the teams I've worked with, and the
            products I've helped build.
          </p>
        </div>
        <article className="outline-card relative p-7">
          <div className="experience-line" />

          <div className="pl-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow">Professional experience</p>
              <span className="text-xs text-[#999b91]">SEP 2026 — PRESENT</span>
            </div>

            <h3 className="mt-5 text-3xl md:text-4xl font-semibold tracking-[-.05em]">
              Neoperk Technologies
            </h3>

            <p className="mt-2 text-sm text-[#C62845]">Frontend Developer</p>

            <p className="mt-3.5 max-w-xl text-sm leading-7 text-[#a4a69d]">
              Developing and maintaining Employee and Admin HRMS applications
              using React.js and Next.js. Building responsive interfaces,
              integrating REST APIs, and implementing features across
              attendance, timesheets, leave management, reimbursements, and
              performance management.
            </p>

            <div className="mt-3.5 flex flex-wrap gap-2">
              <span className="skill-chip cursor-pointer">React.js</span>
              <span className="skill-chip cursor-pointer">Next.js</span>
              <span className="skill-chip cursor-pointer">JavaScript</span>
              <span className="skill-chip cursor-pointer">Tailwind CSS</span>
              <span className="skill-chip cursor-pointer">REST APIs</span>
              <span className="skill-chip cursor-pointer">React Query</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

const App = () => {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="site-shell relative min-h-screen">
      <div className="relative">
        <Navbar />
        <main>
          <Hero />
          <Experience />
          <Skills />
          <Work />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
