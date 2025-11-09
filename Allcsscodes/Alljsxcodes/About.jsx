import React from "react";
import music from "../assets/music.png";
import gaming from "../assets/games.png";
import travel from "../assets/travel.png";

const About = () => {
  return (
    <section
      id="about"
      className="w-full bg-black text-white px-[88px] py-[120px] box-border max-lg:px-[40px] max-md:px-[24px]"
    >
      <div className="flex justify-between items-start gap-6 flex-wrap w-full box-border max-lg:flex-col max-lg:items-center max-lg:text-center">
        {/* --- Left Side Text --- */}
        <div className="flex flex-col justify-center items-start flex-1 max-w-[540px] mt-[210px] max-lg:mt-0 max-lg:items-center">
          <h3 className="text-[0.75rem] uppercase text-white font-bold tracking-[1px] mb-[20px]">
            A BIT ABOUT ME
          </h3>

          <p className="text-[1.15rem] text-[#bfbfbf] leading-[1.8] font-normal text-left max-lg:text-center">
            <span className="text-[#bfbfbf] font-normal">
              I am a UI/UX designer who is
            </span>
            <br />
            <span className="text-[#bfbfbf] font-normal">
              passionate about creating
            </span>{" "}
            <span className="text-white font-semibold">beautiful</span>
            <br />
            <span className="text-white font-semibold">
              and joyful digital experiences.
            </span>
            <br />
            <span className="text-white font-semibold">
              Besides design, I love music, games
            </span>
            <br />
            <span className="text-white font-semibold">and travelling.</span>
          </p>
        </div>

        {/* --- Right Side Images --- */}
        <div className="flex justify-end items-start gap-6 flex-1 relative max-lg:flex-col max-lg:items-center max-lg:justify-center max-lg:gap-10">
          {/* Left column — large image (slightly lower for balance) */}
          <div className="flex flex-col gap-6 relative">
            <img
              src={music}
              alt="Music"
              className="w-[240px] h-auto rounded-[18px] object-cover shadow-[0_8px_24px_rgba(255,255,255,0.1)] transition-transform duration-300 hover:scale-[1.03] relative top-[165px] z-[2] max-lg:top-0 max-lg:max-w-[320px]"
            />
          </div>

          {/* Right column — two smaller images */}
          <div className="flex flex-col gap-6 relative">
            <img
              src={gaming}
              alt="Gaming"
              className="w-[240px] h-auto rounded-[18px] object-cover shadow-[0_8px_24px_rgba(255,255,255,0.1)] transition-transform duration-300 hover:scale-[1.03] max-lg:max-w-[320px]"
            />
            <img
              src={travel}
              alt="Travel"
              className="w-[240px] h-auto rounded-[18px] object-cover shadow-[0_8px_24px_rgba(255,255,255,0.1)] transition-transform duration-300 hover:scale-[1.03] max-lg:max-w-[320px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
