import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => (
  <footer className="section-wrap border-t border-white/10 py-4 flex flex-wrap items-center justify-between gap-5 text-xs text-[#85877f]">
    <a href="#home" className="font-semibold tracking-tight text-[#f5f1e9]"></a>
    <p>© 2027 Shubham Prasad. Made with intent.</p>
    <div className="flex items-center gap-4">
      <a
        aria-label="GitHub"
        href="https://github.com/shubham-prasad942"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#7d9aff]"
      >
        <FaGithub size={17} />
      </a>
      <a
        aria-label="LinkedIn"
        href="https://www.linkedin.com/in/shubham-prasad-38b046326/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-[#7d9aff]"
      >
        <FaLinkedin size={17} />
      </a>
    </div>
  </footer>
);
export default Footer;
