
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight
} from "react-icons/fa";

function Home() {
  return (
    <section id="home" className="home section">

      <div className="home-content">

        <p className="welcome">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Kalaiarasi</span>
        </h1>

        <h2>
          AI & Data Science Student
        </h2>

        <p className="home-description">
          Passionate about Artificial Intelligence,
          programming and building creative digital solutions.
          Aspiring Agentic AI Engineer.
        </p>

        <div className="home-buttons">

          <a href="#projects" className="primary-btn">
            Explore My Work <FaArrowRight />
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>

        </div>

        <div className="social-links">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

      <div className="home-image">

        <div className="profile-circle">
          <span>K</span>
        </div>

        <div className="floating-card">
          💻 Developer
        </div>

        <div className="floating-card second">
          🤖 AI Enthusiast
        </div>

      </div>

    </section>
  );
}

export default Home;
