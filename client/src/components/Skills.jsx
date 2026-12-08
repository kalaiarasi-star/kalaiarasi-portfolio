
import React from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaDatabase
} from "react-icons/fa";

function Skills() {

  const skills = [
    { name: "HTML", icon: <FaHtml5 />, level: "90%" },
    { name: "CSS", icon: <FaCss3Alt />, level: "85%" },
    { name: "JavaScript", icon: <FaJs />, level: "75%" },
    { name: "React.js", icon: <FaReact />, level: "70%" },
    { name: "Node.js", icon: <FaNodeJs />, level: "60%" },
    { name: "Python", icon: <FaPython />, level: "80%" },
    { name: "Java", icon: <FaJava />, level: "75%" },
    { name: "MySQL", icon: <FaDatabase />, level: "70%" }
  ];

  return (
    <section id="skills" className="section skills">

      <p className="section-subtitle">
        WHAT I KNOW
      </p>

      <h2 className="section-title">
        My <span>Skills</span>
      </h2>

      <div className="skills-grid">

        {skills.map((skill) => (

          <div className="skill-card" key={skill.name}>

            <div className="skill-heading">

              <span className="skill-icon">
                {skill.icon}
              </span>

              <h3>{skill.name}</h3>

              <span>{skill.level}</span>

            </div>

            <div className="progress-bg">

              <div
                className="progress-fill"
                style={{ width: skill.level }}
              ></div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;
