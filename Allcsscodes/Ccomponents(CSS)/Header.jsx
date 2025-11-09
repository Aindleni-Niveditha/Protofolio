import React, { useState, useEffect } from "react";
import "./Header.css";
import logo from "../assets/Logo.png"; // ✅ your Dezign logo image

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
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      {/* --- Logo --- */}
      <a href="#home" className="logo">
        <img src={logo} alt="Dezign Logo" className="logo-img" />
      </a>

      {/* --- Mobile Menu Icon --- */}
      <div
        className={`menu-icon ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* --- Navigation Links --- */}
      <nav className={`nav ${isOpen ? "open" : ""}`}>
        <a href="#home" className="nav-link" onClick={() => setIsOpen(false)}>
          Home
        </a>
        <a href="#work" className="nav-link" onClick={() => setIsOpen(false)}>
          Work
        </a>
        <a href="#about" className="nav-link" onClick={() => setIsOpen(false)}>
          About
        </a>
      </nav>
    </header>
  );
};

export default Header;
