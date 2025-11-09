import React, { useState, useEffect } from "react";
import logo from "../assets/Logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[1000] flex items-center justify-between transition-all duration-300 box-border ${
        scrolled
          ? "bg-black/85 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
          : "bg-black"
      } px-[88px] py-[28px] max-md:px-5 max-md:py-[18px]`}
    >
      {/* --- Logo --- */}
      <a href="#home" className="flex items-center">
        <img
          src={logo}
          alt="Dezign Logo"
          className="h-[42px] w-auto object-contain transition-transform duration-300 hover:scale-105"
        />
      </a>

      {/* --- Mobile Menu Icon --- */}
      <div
        className="flex md:hidden flex-col justify-between w-[26px] h-[20px] cursor-pointer relative z-[1001]"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span
          className={`h-[3px] w-full bg-white rounded transition-all duration-300 ${
            isOpen ? "rotate-45 translate-y-[7px]" : ""
          }`}
        ></span>
        <span
          className={`h-[3px] w-full bg-white rounded transition-all duration-300 ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        ></span>
        <span
          className={`h-[3px] w-full bg-white rounded transition-all duration-300 ${
            isOpen ? "-rotate-45 -translate-y-[7px]" : ""
          }`}
        ></span>
      </div>

      {/* --- Navigation Links --- */}
      <nav
        className={`flex gap-[34px] items-center text-[#e9e9e9] font-medium transition-all duration-300 max-md:flex-col max-md:w-full max-md:mt-3 max-md:rounded-xl max-md:bg-[rgba(17,17,17,0.95)] max-md:border-t max-md:border-white/10 max-md:py-3 ${
          isOpen ? "max-md:flex animate-[slideDown_0.3s_ease]" : "max-md:hidden"
        }`}
      >
        <a
  href="#home"
  onClick={() => setIsOpen(false)}
  className="hover:text-[#e63dd8] focus:text-[#e63dd8] outline-none py-2 max-md:w-full max-md:text-center"
>
  Home
</a>

        <a
          href="#work"
          onClick={() => setIsOpen(false)}
          className="hover:text-[#e63dd8] focus:text-[#e63dd8] outline-none py-2 max-md:w-full max-md:text-center"
        >
          Work
        </a>
        <a
          href="#about"
          onClick={() => setIsOpen(false)}
          className="hover:text-[#e63dd8] focus:text-[#e63dd8] outline-none py-2 max-md:w-full max-md:text-center"
        >
          About
        </a>
      </nav>
    </header>
  );
};

export default Header;
