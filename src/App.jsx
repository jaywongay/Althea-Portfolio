import React from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import AboutMe from "./components/AboutMe.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

const App = () => {
  return (
    <div className="relative min-h-screen bg-[#0a192f] text-slate-100">
      <Navbar />

      <main className="pt-20 lg:pt-24">
        <section id="home" className="section-padding">
          <Home />
        </section>

        <section id="about" className="section-padding">
          <AboutMe />
        </section>

        <section id="projects" className="section-padding">
          <Projects />
        </section>

        <section id="contact" className="section-padding">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;

