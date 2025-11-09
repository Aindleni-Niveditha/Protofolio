import React from "react";
import "./About.css";
import music from "../assets/music.png";
import gaming from "../assets/games.png";
import travel from "../assets/travel.png";

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="about-container">
        {/* --- Left Side Text --- */}
        <div className="about-text">
          <h3 className="about-subtitle">A BIT ABOUT ME</h3>

          <p className="about-desc">
            <span className="light-gray">
              I am a UI/UX designer who is
            </span>
            <br />
            <span className="light-gray">
              passionate about creating
            </span>{" "}
            <span className="bold-white">
              beautiful
            </span>
            <br />
            <span className="bold-white">
              and joyful digital experiences.
            </span>
            <br />
            <span className="bold-white">
              Besides design, I love music, games
            </span>
            <br />
            <span className="bold-white">
              and travelling.
            </span>
          </p>
        </div>

        {/* --- Right Side Images --- */}
        <div className="about-images">
          <div className="image-column">
            <img src={music} alt="Music" className="about-img large" />
          </div>
          <div className="image-column">
            <img src={gaming} alt="Gaming" className="about-img small" />
            <img src={travel} alt="Travel" className="about-img small" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
