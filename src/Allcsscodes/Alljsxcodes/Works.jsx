import React, { useState } from "react";
import work1 from "../assets/work1.png";
import work2 from "../assets/work2.png";
import work3 from "../assets/work3.png";
import work4 from "../assets/work4.png";

const Works = () => {
  const [activeProject, setActiveProject] = useState(null);

  const projectDetails = {
    work1: {
      title: "Real Estate Template",
      description:
        "A modern real estate website UI template focused on property listings and elegant booking pages.",
    },
    work2: {
      title: "Plant Identification App",
      description:
        "An intuitive app design to identify plants using AI. Simple, clean, and nature-inspired aesthetics.",
    },
    work3: {
      title: "Smart Home App",
      description:
        "A sleek, dark-themed dashboard app to manage IoT-based smart home devices easily.",
    },
    work4: {
      title: "Logo Animation",
      description:
        "A creative logo animation design with smooth motion effects for digital branding.",
    },
  };

  const works = [
    { id: "work1", image: work1, subtitle: "REAL ESTATE TEMPLATE", type: "Website Design" },
    { id: "work2", image: work2, subtitle: "PLANT IDENTIFICATION APP", type: "Mobile App" },
    { id: "work3", image: work3, subtitle: "SMART HOME APP", type: "Mobile App" },
    { id: "work4", image: work4, subtitle: "LOGO ANIMATION", type: "Animation" },
  ];

  return (
    <section id="work" className="w-full bg-black text-white py-[120px] box-border">
      <div className="w-full px-[88px] max-xl:px-[60px] max-lg:px-[40px] max-md:px-[24px]">
        {/* --- Section Title --- */}
        <h2 className="font-poppins text-[2.6rem] font-semibold mb-[120px] text-left text-white max-lg:text-center max-md:text-[2rem]">
          <span className="text-[#9a9a9a] font-normal">Selected </span>
          <span className="text-white font-semibold">Works</span>
        </h2>

        {/* --- Work Rows --- */}
        {works.map((work, index) => (
          <div
            key={work.id}
            className={`flex items-center justify-between gap-[40px] mb-[140px] max-lg:flex-col max-lg:text-center ${
              index % 2 !== 0 ? "flex-row-reverse" : ""
            }`}
          >
            {/* --- Image --- */}
            <div
              className={`flex flex-1 ${
                index % 2 !== 0 ? "justify-end" : "justify-start"
              } max-lg:justify-center`}
            >
              <img
                src={work.image}
                alt={work.subtitle}
                className="w-[520px] max-w-full rounded-[18px] shadow-[0_8px_24px_rgba(255,255,255,0.1)] transition-transform duration-300 hover:scale-[1.03] max-xl:w-[460px] max-lg:w-full max-lg:max-w-[500px]"
              />
            </div>

            {/* --- Info --- */}
            <div className="flex flex-col justify-center flex-1 max-w-[520px] text-left max-lg:text-center max-lg:items-center">
              <h4 className="text-[0.7rem] font-bold uppercase tracking-[1.3px] mb-[10px] opacity-90">
                {work.subtitle}
              </h4>
              <p className="text-[1.5rem] leading-[1.7] mb-[20px]">
                <span className="text-[#bfbfbf] font-normal">
                  Lorem ipsum dolor sit amet,
                </span>
                <br />
                <span className="text-[#bfbfbf] font-normal">consectetur </span>
                <span className="text-white font-semibold">
                  adipiscing elit. Ultrices lorem
                </span>
                <br />
                <span className="text-white font-semibold">
                  non feugiat egestas amet.
                </span>
              </p>
              <p className="text-[0.9rem] text-[#9a9a9a] mb-[20px]">
                {work.type}
              </p>

              {/* --- Compact “View Work” Button --- */}
              <button
                onClick={() => setActiveProject(work.id)}
                className="w-fit bg-transparent border border-white text-white px-4 py-[6px] rounded-full text-[0.8rem] font-medium tracking-[0.3px] transition-all duration-300 hover:bg-[#e63dd8] hover:border-[#e63dd8] hover:text-white"
              >
                VIEW WORK →
              </button>
            </div>
          </div>
        ))}

        {/* --- Modal Popup --- */}
        {activeProject && (
          <div
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 bg-black/65 backdrop-blur-md flex justify-center items-center z-[999] animate-[fadeIn_0.3s_ease]"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[rgba(25,25,25,0.8)] backdrop-blur-xl border border-white/10 rounded-[20px] px-[56px] py-[48px] w-[90%] max-w-[480px] text-center text-white shadow-[0_12px_40px_rgba(0,0,0,0.6)] animate-[popUp_0.35s_ease] max-md:px-[28px] max-md:py-[32px]"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-[16px] right-[20px] bg-white/10 hover:bg-[#e63dd8] rounded-full w-[32px] h-[32px] text-[1.4rem] transition-all duration-300 hover:rotate-90"
              >
                ×
              </button>

              <h3 className="text-[1.6rem] font-bold mb-[14px] max-md:text-[1.3rem]">
                {projectDetails[activeProject].title}
              </h3>
              <p className="text-[#cfcfcf] text-[1rem] leading-[1.6] mb-0 max-md:text-[0.95rem]">
                {projectDetails[activeProject].description}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Works;
