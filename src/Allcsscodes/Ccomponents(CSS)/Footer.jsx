import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="footer-title">
          <span className="light-text">Get </span>
          <span className="highlight">in Touch.</span>
        </h2>

        <p className="footer-subtext">So that we can talk more about...</p>

        <div className="footer-icons">
          <a href="mailto:youremail@gmail.com" className="footer-icon">
            <i className="fa-solid fa-envelope"></i>
          </a>
          <a
            href="https://www.behance.net/"
            target="_blank"
            rel="noreferrer"
            className="footer-icon"
          >
            <i className="fa-brands fa-behance"></i>
          </a>
          <a
            href="https://dribbble.com/"
            target="_blank"
            rel="noreferrer"
            className="footer-icon"
          >
            <i className="fa-brands fa-dribbble"></i>
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="footer-icon"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>
        </div>

        <p className="footer-credit">
          Made with <span className="heart">❤️</span> by{" "}
          <span className="highlight">Niveditha</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
