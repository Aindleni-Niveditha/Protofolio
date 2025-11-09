import React, { useState } from "react";
import airbnb from "../assets/airbnb.svg";
import google from "../assets/google.svg";
import microsoft from "../assets/microsoft.svg";
import fedex from "../assets/fedex.svg";

const Clients = () => {
  const [activeClient, setActiveClient] = useState(null);

  const clientDetails = {
    airbnb: {
      title: "Airbnb",
      desc: "Redesigned Airbnb’s host dashboard to improve booking visibility and user experience.",
      link: "https://www.airbnb.com",
    },
    google: {
      title: "Google",
      desc: "Created a prototype for Google Workspace’s internal design system focused on accessibility.",
      link: "https://www.google.com",
    },
    microsoft: {
      title: "Microsoft",
      desc: "Developed responsive layouts for Microsoft Inspire web event platform.",
      link: "https://www.microsoft.com",
    },
    fedex: {
      title: "FedEx",
      desc: "Enhanced FedEx’s tracking dashboard UI for faster parcel visibility.",
      link: "https://www.fedex.com",
    },
  };

  return (
    <section
      id="clients"
      className="w-full bg-black text-white py-[120px] px-[88px] box-border max-md:py-[80px] max-md:px-[40px]"
    >
      <div className="w-full max-w-[1200px] mx-auto">
        {/* --- Section Title --- */}
        <h2 className="font-poppins text-[2rem] leading-[1.4] mb-[80px] max-w-[540px] text-left max-lg:text-center max-md:text-[1.6rem] max-md:mb-[50px]">
          <span className="text-[#9a9a9a] font-normal">Some of </span>
          <span className="text-white font-semibold">the clients I have</span>
          <br />
          <span className="text-white font-semibold">designed for</span>
        </h2>

        {/* --- Logos Grid --- */}
        <div className="flex flex-wrap justify-between items-center gap-[clamp(3rem,6vw,8rem)] max-md:flex-col max-md:gap-10 max-md:justify-center max-md:items-center">
          {[
            { id: "airbnb", img: airbnb },
            { id: "google", img: google },
            { id: "microsoft", img: microsoft },
            { id: "fedex", img: fedex },
          ].map((client) => (
            <div
              key={client.id}
              onClick={() => setActiveClient(client.id)}
              className="cursor-pointer"
            >
              <img
                src={client.img}
                alt={`${client.id} logo`}
                className="h-[clamp(40px,4vw,70px)] w-auto opacity-85 hover:opacity-100 hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* --- Modal Popup --- */}
        {activeClient && (
          <div
            onClick={() => setActiveClient(null)}
            className="fixed inset-0 bg-black/65 backdrop-blur-md flex justify-center items-center z-[999] animate-[fadeIn_0.3s_ease]"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[rgba(25,25,25,0.7)] backdrop-blur-xl border border-white/10 rounded-[20px] px-[56px] py-[48px] w-[90%] max-w-[460px] text-center text-white shadow-[0_12px_40px_rgba(0,0,0,0.6)] animate-[popUp_0.35s_ease] max-md:px-[28px] max-md:py-[32px]"
            >
              {/* --- Close Button --- */}
              <button
                onClick={() => setActiveClient(null)}
                className="absolute top-[16px] right-[20px] bg-white/10 hover:bg-[#e63dd8] rounded-full w-[32px] h-[32px] text-[1.4rem] transition-all duration-300 hover:rotate-90"
              >
                ×
              </button>

              {/* --- Modal Content --- */}
              <h3 className="text-[1.6rem] font-bold mb-[14px] tracking-[0.5px] max-md:text-[1.3rem]">
                {clientDetails[activeClient].title}
              </h3>
              <p className="text-[#cfcfcf] text-[1rem] leading-[1.6] mb-[28px] font-normal max-md:text-[0.95rem]">
                {clientDetails[activeClient].desc}
              </p>
              <a
                href={clientDetails[activeClient].link}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-white border border-white/60 rounded-full px-[30px] py-[12px] text-[0.95rem] font-medium transition-all duration-300 hover:bg-[#e63dd8] hover:border-[#e63dd8] hover:shadow-[0_0_15px_rgba(230,61,216,0.4)] max-md:px-[24px] max-md:py-[10px] max-md:text-[0.9rem]"
              >
                View Website
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Clients;
