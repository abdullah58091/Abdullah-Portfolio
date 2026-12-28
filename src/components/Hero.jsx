import { motion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowDown,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";

import { SiLeetcode } from "react-icons/si";

export default function Hero() {
  return (
    <section className="hero container" id="home">

      <div className="hero-meta">
        <span>
          MOHAMMAD ABDULLAH [SOFTWARE ENGINEERING]
        </span>
      </div>

      <div className="hero-grid">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="role">
            &lt; JAVA BACKEND DEVELOPER /&gt;
          </div>

          <h1 className="hero-title">
            Building
            <span>Software.</span>
            Engineering
            <span>Solutions.</span>
          </h1>

          <div className="hero-subtitle">
            Hi, I'm Mohammad Abdullah.
          </div>

          <p className="hero-description">
            B.Tech Computer Science Engineering student with strong
            knowledge of Java, Object-Oriented Programming, Data Structures,
            DBMS and problem-solving. Passionate about software
            development and building real-world applications.
          </p>

          <div className="hero-buttons">

            <a
              href="#projects"
              className="primary-btn"
            >
              VIEW PROJECTS
              <ArrowUpRight size={15} />
            </a>

            <a
              href="/Mohammad_Abdullah_Resume.pdf"
              download="Mohammad-Abdullah-Resume.pdf"
              className="secondary-btn"
            >
              DOWNLOAD RESUME
              <ArrowDown size={15} />
            </a>

          </div>

          {/* Social Links */}

          <div className="social-links">

            <a
              href="https://github.com/abdullah58091"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={17} />
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/muhammad-abdullah-cse"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn size={17} />
              LinkedIn ↗
            </a>

            <a
              href="https://leetcode.com/u/Abdullah5554/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiLeetcode size={17} />
              LeetCode ↗
            </a>

          </div>

        </motion.div>

        <TerminalPanel />

      </div>

      <div className="stats">

        <div className="stat">
          <strong>500+</strong>
          <span>DSA PROBLEMS SOLVED</span>
        </div>

        <div className="stat">
          <strong>02</strong>
          <span>FEATURED PROJECTS</span>
        </div>

        <div className="stat">
          <strong>2028</strong>
          <span>GRADUATION YEAR</span>
        </div>

      </div>

    </section>
  );
}


function TerminalPanel() {

  const skills = [
    { name: "Java", level: 90 },
    { name: "DSA", level: 89 },
    { name: "Spring Boot", level: 88 },
    { name: "MySQL", level: 85 },
    { name: "React", level: 75 },
    { name: "Redis", level: 75 },
    { name: "Docker", level: 70 },
  ];

  return (

    <motion.div
      className="terminal"
      id="skills-terminal"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >

      <div className="terminal-header">

        <div className="terminal-dots">
          <div className="dot red" />
          <div className="dot yellow" />
          <div className="dot green" />
        </div>

        <span>~/abdullah/skills.json</span>

        <span>LIVE</span>

      </div>

      <div className="terminal-body">

        <div className="terminal-command">
          $ cat technical-skills.json
        </div>

        <div className="terminal-comment">
          # backend development toolkit
        </div>

        {skills.map((skill) => (

          <div className="skill-row" key={skill.name}>

            <span>{skill.name}</span>

            <div className="skill-track">

              <motion.div
                className="skill-fill"
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ duration: 1 }}
              />

            </div>

            <span className="skill-percent">
              {skill.level}%
            </span>

          </div>

        ))}

        <div className="terminal-footer">

          <div>
            <span className="status-dot">●</span>
            Backend Engineering
          </div>

          <div>
            Location: Prayagraj, India
          </div>

        </div>

      </div>

    </motion.div>
  );
}