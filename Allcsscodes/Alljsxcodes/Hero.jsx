import React from "react";
import arrowDown from "../assets/arrow-down.svg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-center items-center text-center h-screen w-full bg-black text-white overflow-hidden"
    >
      {/* --- Hero Content --- */}
      <div className="max-w-[880px]">
        <h1 className="font-poppins font-normal text-[40px] leading-[1.4] text-[#b3b3b3] mb-[14px] max-lg:text-[32px] max-md:text-[24px]">
          I’m a designer specialising in{" "}
          <span className="text-white font-bold">UI/UX</span> and
        </h1>
        <h2 className="font-poppins font-bold text-[56px] text-white m-0 max-lg:text-[44px] max-md:text-[32px]">
          Interaction Design
        </h2>
      </div>

      {/* --- Scroll Down Arrow (hover animation only) --- */}
      <a
        href="#clients"
        className="absolute left-1/2 bottom-[40px] -translate-x-1/2 group"
      >
        <img
          src={arrowDown}
          alt="Scroll Down"
          className="w-[28px] h-[28px] opacity-90 transition-transform duration-300 group-hover:translate-y-[4px]"
        />
      </a>
    </section>
  );
};

export default Hero;
