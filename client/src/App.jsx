import React from "react";

import Navbar from "./components/NavBar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <footer className="footer">
        <p>© 2026 Kalaiarasi. All Rights Reserved.</p>
        <p>Designed & Developed with ❤️</p>
      </footer>
    </>
  );
}

export default App;