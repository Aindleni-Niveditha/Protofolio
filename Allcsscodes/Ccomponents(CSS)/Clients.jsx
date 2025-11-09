import React, { useState } from "react";
import "./Clients.css";

/* ✅ Import logo images */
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
    <section className="clients section" id="clients">
      <div className="clients-container">
        <h2 className="clients-title">
          <span className="light-text">Some of </span>
          <span className="bold-text">the clients I have</span>
          <br />
          <span className="bold-text">designed for</span>
        </h2>

        {/* ✅ Logos Grid */}
        <div className="clients-logos">
          <div className="client-logo" onClick={() => setActiveClient("airbnb")}>
            <img src={airbnb} alt="Airbnb Logo" />
          </div>
          <div className="client-logo" onClick={() => setActiveClient("google")}>
            <img src={google} alt="Google Logo" />
          </div>
          <div className="client-logo" onClick={() => setActiveClient("microsoft")}>
            <img src={microsoft} alt="Microsoft Logo" />
          </div>
          <div className="client-logo" onClick={() => setActiveClient("fedex")}>
            <img src={fedex} alt="FedEx Logo" />
          </div>
        </div>

        {/* 💬 Popup Modal */}
        {activeClient && (
          <div className="client-modal" onClick={() => setActiveClient(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setActiveClient(null)}>
                ×
              </button>
              <h3>{clientDetails[activeClient].title}</h3>
              <p>{clientDetails[activeClient].desc}</p>
              <a
                href={clientDetails[activeClient].link}
                target="_blank"
                rel="noreferrer"
                className="view-link"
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
