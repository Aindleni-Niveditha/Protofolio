import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white h-[80vh] flex items-center justify-center box-border max-md:h-auto max-md:py-[60px]">
      <div className="flex flex-col items-center text-center gap-[14px] px-[24px]">
        {/* --- Title --- */}
        <h2 className="font-poppins text-[2.8rem] tracking-[0.3px] inline-block whitespace-nowrap mb-[4px] max-md:text-[2.2rem]">
          <span className="text-[#bfbfbf] font-normal mr-[-5px]">Get </span>
          <span className="text-white font-bold">in Touch.</span>
        </h2>

        {/* --- Subtext --- */}
        <p className="text-[0.9rem] text-[#bfbfbf] font-light mt-0 mb-[8px] w-[260px] text-center max-md:w-[200px]">
          So that we can talk more about...
        </p>

        {/* --- Icons --- */}
        <div className="flex justify-between items-center mt-[6px] w-[260px] max-md:w-[200px]">
          <a
            href="mailto:youremail@gmail.com"
            className="text-[#cfcfcf] text-[1.1rem] transition-all duration-300 hover:text-[#e63dd8] hover:scale-110"
          >
            <i className="fa-solid fa-envelope"></i>
          </a>
          <a
            href="https://www.behance.net/"
            target="_blank"
            rel="noreferrer"
            className="text-[#cfcfcf] text-[1.1rem] transition-all duration-300 hover:text-[#e63dd8] hover:scale-110"
          >
            <i className="fa-brands fa-behance"></i>
          </a>
          <a
            href="https://dribbble.com/"
            target="_blank"
            rel="noreferrer"
            className="text-[#cfcfcf] text-[1.1rem] transition-all duration-300 hover:text-[#e63dd8] hover:scale-110"
          >
            <i className="fa-brands fa-dribbble"></i>
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="text-[#cfcfcf] text-[1.1rem] transition-all duration-300 hover:text-[#e63dd8] hover:scale-110"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>
        </div>

        {/* --- Credit --- */}
        <p className="mt-[18px] text-[0.8rem] text-[#bfbfbf] font-normal w-[260px] text-center max-md:w-[200px] max-md:text-[0.75rem]">
          Made with <span className="text-[#e63dd8] mx-[4px]">❤️</span> by{" "}
          <span className="text-white font-semibold">Niveditha</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
