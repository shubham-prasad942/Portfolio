import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import PageLoader from "./components/PageLoader";

gsap.registerPlugin(ScrollTrigger);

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
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.25 },
      });

      if (reducedMotion) {
        gsap.set(".reveal", { clearProps: "all", autoAlpha: 1, y: 0 });
        return;
      }

      gsap.utils.toArray(".reveal").forEach((node, index) => {
        gsap.fromTo(
          node,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            delay: index === 0 ? 0.08 : 0,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 86%", once: true },
          },
        );
      });

      gsap.fromTo(
        "#skills li",
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.045,
          ease: "power2.out",
          scrollTrigger: { trigger: "#skills ul", start: "top 82%", once: true },
        },
      );

    });

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest?.('a[href^="#"]');
      if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const id = decodeURIComponent(anchor.getAttribute("href").slice(1));
      if (!document.getElementById(id)) return;
      event.preventDefault();
      window.history.pushState(null, "", `#${id}`);
      const target = document.getElementById(id);
      if (reducedMotion) target.scrollIntoView({ behavior: "auto", block: "start" });
      else gsap.to(window, { duration: 1.05, ease: "power3.inOut", overwrite: "auto", scrollTo: { y: target, offsetY: 72, autoKill: true } });
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
      ctx.revert();
    };
  }, []);
  return (
    <div className="site-shell relative min-h-screen">
      <PageLoader />
      <div className="scroll-progress" aria-hidden="true" />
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
