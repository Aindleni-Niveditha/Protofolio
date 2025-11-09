import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Clients from "./components/Clients";
import Works from "./components/Works";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App"  >
      <Header />
      <Hero />
      <Clients />
      <Works />
      <About />
      <Footer />
    </div>
  );
}

export default App;
