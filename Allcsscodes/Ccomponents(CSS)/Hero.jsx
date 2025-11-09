import React from "react";
import "./Hero.css";
import arrowDown from "../assets/arrow-down.svg";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>
          I’m a designer specialising in <span>UI/UX</span> and
        </h1>
        <h2 className="highlight">Interaction Design</h2>
      </div>
      <a href="#clients">
  <img src={arrowDown} alt="Scroll Down" className="scroll-icon" />
</a>

    </section>
  );
};

export default Hero;
