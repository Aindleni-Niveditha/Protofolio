import React, { useState } from "react";
import "./Works.css";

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

  return (
    <section className="works" id="work">
      <div className="works-container">
        <h2 className="works-title">
          <span className="light-text">Selected </span>
          <span className="white-text">Works</span>
        </h2>

        {/* --- Work 1 --- */}
        <div className="work-row normal">
          <div className="work-image">
            <img src={work1} alt="Real Estate Template" />
          </div>
          <div className="work-info">
            <h4 className="work-subtitle">REAL ESTATE TEMPLATE</h4>
            <p className="work-desc">
              <span className="light-text">Lorem ipsum dolor sit amet,</span>
              <br />
              <span className="light-text">consectetur </span>
              <span className="bold-white">adipiscing elit. Ultrices lorem</span>
              <br />
              <span className="bold-white">non feugiat egestas amet.</span>
            </p>
            <p className="work-type">Website Design</p>
            <button
              className="work-btn"
              onClick={() => setActiveProject("work1")}
            >
              VIEW WORK →
            </button>
          </div>
        </div>

        {/* --- Work 2 --- */}
        <div className="work-row reverse">
          <div className="work-image">
            <img src={work2} alt="Plant Identification App" />
          </div>
          <div className="work-info">
            <h4 className="work-subtitle">PLANT IDENTIFICATION APP</h4>
            <p className="work-desc">
              <span className="light-text">Lorem ipsum dolor sit amet,</span>
              <br />
              <span className="light-text">consectetur </span>
              <span className="bold-white">adipiscing elit. Ultrices lorem</span>
              <br />
              <span className="bold-white">non feugiat egestas amet.</span>
            </p>
            <p className="work-type">Mobile App</p>
            <button
              className="work-btn"
              onClick={() => setActiveProject("work2")}
            >
              VIEW WORK →
            </button>
          </div>
        </div>

        {/* --- Work 3 --- */}
        <div className="work-row normal">
          <div className="work-image">
            <img src={work3} alt="Smart Home App" />
          </div>
          <div className="work-info">
            <h4 className="work-subtitle">SMART HOME APP</h4>
            <p className="work-desc">
              <span className="light-text">Lorem ipsum dolor sit amet,</span>
              <br />
              <span className="light-text">consectetur </span>
              <span className="bold-white">adipiscing elit. Ultrices lorem</span>
              <br />
              <span className="bold-white">non feugiat egestas amet.</span>
            </p>
            <p className="work-type">Mobile App</p>
            <button
              className="work-btn"
              onClick={() => setActiveProject("work3")}
            >
              VIEW WORK →
            </button>
          </div>
        </div>

        {/* --- Work 4 --- */}
        <div className="work-row reverse">
          <div className="work-image">
            <img src={work4} alt="Logo Animation" />
          </div>
          <div className="work-info">
            <h4 className="work-subtitle">LOGO ANIMATION</h4>
            <p className="work-desc">
              <span className="light-text">Lorem ipsum dolor sit amet,</span>
              <br />
              <span className="light-text">consectetur </span>
              <span className="bold-white">adipiscing elit. Ultrices lorem</span>
              <br />
              <span className="bold-white">non feugiat egestas amet.</span>
            </p>
            <p className="work-type">Animation</p>
            <button
              className="work-btn"
              onClick={() => setActiveProject("work4")}
            >
              VIEW WORK →
            </button>
          </div>
        </div>

        {/* ✅ Popup Modal */}
        {activeProject && (
          <div className="work-modal" onClick={() => setActiveProject(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="close-btn"
                onClick={() => setActiveProject(null)}
              >
                ×
              </button>
              <h3>{projectDetails[activeProject].title}</h3>
              <p>{projectDetails[activeProject].description}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Works;
