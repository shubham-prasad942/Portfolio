import React, { useState } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import menuItems from "../constants/menuItems";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };
  return (
    <nav className="site-nav">
      <div className="section-wrap flex min-h-12 items-center justify-between gap-5">
        <button
          onClick={() => go("home")}
          className="text-sm font-semibold tracking-tight text-[#f5f1e9]"
        >
          {/* <span className="text-[#7d9aff] text-base">Shubham Prasad</span>  */}
        </button>
        <div className="hidden md:flex items-center gap-7">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className="nav-link text-[15px] cursor-pointer"
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <a
          className="hidden md:inline-flex items-center gap-2 text-[15px] text-[#7d9aff]"
          href="https://wa.me/919759754655"
        >
          Let’s talk <FiArrowUpRight />
        </a>
        <button
          className="md:hidden text-[#7d9aff]"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
      {isOpen && (
        <div className="section-wrap flex flex-col gap-4 pb-4 md:hidden">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className="nav-link text-left"
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
export default Navbar;
