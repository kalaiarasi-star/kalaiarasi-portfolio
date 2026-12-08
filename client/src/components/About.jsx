
import React from "react";
import {
  FaGraduationCap,
  FaCode,
  FaLightbulb,
  FaLaptopCode
} from "react-icons/fa";

function About() {
  return (
    <section id="about" className="section about">

      <p className="section-subtitle">
        GET TO KNOW ME
      </p>

      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      <div className="about-content">

        <div className="about-text">

          <h3>I'm a passionate technology learner.</h3>

          <p>
            I am an Artificial Intelligence and Data Science
            student interested in software development,
            artificial intelligence and emerging technologies.
          </p>

          <p>
            I enjoy learning new technologies, solving
            problems, developing creative projects and
            sharing my programming knowledge through teaching.
          </p>

          <p>
            My career goal is to become an Agentic AI Engineer
            and develop intelligent solutions that create
            a positive impact on society.
          </p>

        </div>

        <div className="about-cards">

          <div className="info-card">
            <FaGraduationCap />
            <h3>Education</h3>
            <p>AI & Data Science</p>
          </div>

          <div className="info-card">
            <FaCode />
            <h3>Development</h3>
            <p>Frontend & Backend</p>
          </div>

          <div className="info-card">
            <FaLightbulb />
            <h3>Interests</h3>
            <p>AI & Innovation</p>
          </div>

          <div className="info-card">
            <FaLaptopCode />
            <h3>Experience</h3>
            <p>Programming Faculty</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
