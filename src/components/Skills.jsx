import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaCode,
  FaServer,
  FaNetworkWired,
  FaShield as FaShieldAlt,
  FaTerminal,
  FaCloud,
  FaToolbox as FaTools,
  FaDiagramProject as FaProjectDiagram,
  FaLayerGroup
} from "react-icons/fa6";

import { SiJavascript } from "react-icons/si";

import {
  Sparkles,
  Workflow,
  Boxes,
} from "lucide-react";


const skillGroups = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Java", icon: FaJava, color: "#ED8B00" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "SQL", icon: FaDatabase, color: "#4479A1" },
    ],
  },

  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React.js", icon: FaReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: FaLayerGroup, color: "#06B6D4" },
      { name: "Responsive Design", icon: Boxes, color: "#A78BFA" },
    ],
  },

  {
    title: "Backend Development",
    skills: [
      { name: "Java", icon: FaJava, color: "#ED8B00" },
      { name: "Spring Boot", icon: FaServer, color: "#6DB33F" },
      { name: "Spring MVC", icon: FaLayerGroup, color: "#6DB33F" },
      { name: "Spring Data JPA", icon: FaDatabase, color: "#6DB33F" },
      { name: "Hibernate", icon: FaDatabase, color: "#59666C" },
      { name: "Spring Security", icon: FaShieldAlt, color: "#6DB33F" },
      { name: "REST APIs", icon: FaNetworkWired, color: "#009688" },
      { name: "JWT Authentication", icon: FaShieldAlt, color: "#D63AFF" },
      { name: "Node.js", icon: FaNodeJs, color: "#339933" },
      { name: "Express.js", icon: FaServer, color: "#FFFFFF" },
    ],
  },

  {
    title: "Database Management",
    skills: [
      { name: "MySQL", icon: FaDatabase, color: "#4479A1" },
      { name: "PostgreSQL", icon: FaDatabase, color: "#4169E1" },
      { name: "MongoDB", icon: FaDatabase, color: "#47A248" },
      { name: "Database Design", icon: FaProjectDiagram, color: "#A78BFA" },
      { name: "SQL Queries", icon: FaTerminal, color: "#4479A1" },
    ],
  },

  {
    title: "Core Computer Science",
    skills: [
      { name: "Data Structures & Algorithms", icon: FaCode, color: "#F59E0B" },
      { name: "Object-Oriented Programming", icon: Boxes, color: "#A78BFA" },
      { name: "DBMS", icon: FaDatabase, color: "#4479A1" },
      { name: "Operating Systems", icon: FaServer, color: "#60A5FA" },
      { name: "Computer Networks", icon: FaNetworkWired, color: "#22C55E" },
    ],
  },

  {
    title: "API & Integration",
    skills: [
      { name: "REST API Design", icon: FaNetworkWired, color: "#009688" },
      { name: "JSON", icon: FaCode, color: "#F0DB4F" },
      { name: "API Integration", icon: Workflow, color: "#A78BFA" },
      { name: "Gemini AI API", icon: Sparkles, color: "#8E75FF" },
    ],
  },

  {
    title: "Caching & Messaging",
    skills: [
      { name: "Redis", icon: FaDatabase, color: "#DC382D" },
      { name: "Apache Kafka", icon: FaProjectDiagram, color: "#FFFFFF" },
    ],
  },

  {
    title: "DevOps & Infrastructure",
    skills: [
      { name: "Docker", icon: FaDocker, color: "#2496ED" },
      { name: "Docker Compose", icon: FaDocker, color: "#2496ED" },
      { name: "CI/CD", icon: Workflow, color: "#A78BFA" },
      { name: "Render", icon: FaCloud, color: "#46E3B7" },
      { name: "Elasticsearch", icon: FaDatabase, color: "#FEC514" },
    ],
  },

  {
    title: "Developer Tools",
    skills: [
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#FFFFFF" },
      { name: "IntelliJ IDEA", icon: FaTools, color: "#FE315D" },
      { name: "VS Code", icon: FaCode, color: "#007ACC" },
      { name: "Maven", icon: FaProjectDiagram, color: "#C71A36" },
      { name: "Postman", icon: FaNetworkWired, color: "#FF6C37" },
      { name: "Spring Boot Actuator", icon: FaServer, color: "#6DB33F" },
    ],
  },
];


export default function Skills() {
  return (
    <section id="skills" className="section container">

      <div className="section-label">
        03 / TECHNICAL EXPERTISE
      </div>

      <h2 className="section-title">
        Technologies I work with.
      </h2>

      <div className="card-grid">

        {skillGroups.map((group) => (

          <div className="project-card" key={group.title}>

            <h3>{group.title}</h3>

            <div className="tags">

              {group.skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <span className="tech-tag" key={skill.name}>

                    <Icon
                      className="tech-icon"
                      style={{ color: skill.color }}
                    />

                    {skill.name}

                  </span>
                );
              })}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}