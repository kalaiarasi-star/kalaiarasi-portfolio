
import React from "react";

import {
  FaGithub,
  FaExternalLinkAlt
} from "react-icons/fa";

function Projects() {

  const projects = [
    {
      title: "ANTARCTIC-X",
      category: "AI & Web Development",
      description:
        "A digital platform for monitoring and managing Indian Antarctic research stations with station information, safety features and digital twin concepts.",
      tech: "HTML • CSS • JavaScript • Node.js • MySQL",
      github: "https://github.com/kalaiarasi-star"
    },

    {
      title: "Student Report Card",
      category: "Frontend Development",
      description:
        "A student performance dashboard to display academic records, marks, attendance and performance analysis.",
      tech: "React.js • CSS • JavaScript",
      github: "https://github.com/kalaiarasi-star"
    },

    {
      title: "Personal Portfolio",
      category: "Full Stack Development",
      description:
        "A personal website to showcase my education, technical skills, projects, achievements and professional journey.",
      tech: "React.js • Node.js • MySQL",
      github: "https://github.com/kalaiarasi-star"
    }
  ];

  return (
    <section id="projects" className="section projects">

      <p className="section-subtitle">
        MY RECENT WORK
      </p>

      <h2 className="section-title">
        Featured <span>Projects</span>
      </h2>

      <div className="projects-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={project.title}>

            <div className="project-number">
              0{index + 1}
            </div>

            <p className="project-category">
              {project.category}
            </p>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <p className="project-tech">
              {project.tech}
            </p>

            <div className="project-links">

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub /> GitHub
              </a>

              <a href="#contact">
                <FaExternalLinkAlt /> Enquire
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
