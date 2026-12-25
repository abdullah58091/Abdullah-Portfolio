import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Log Sentinel',
    subtitle: 'AI-Powered Log Analysis & Incident Management Platform',

    description: `
      Developed a backend platform for application log processing,
      anomaly detection, and incident management using Java and
      Spring Boot.

      Implemented REST APIs for log ingestion, duplicate detection,
      severity classification and incident lifecycle management.

      Secured endpoints using Spring Security and JWT.
      Integrated AI-powered analysis, MySQL, Redis and Elasticsearch.
    `,

    technologies: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'MySQL',
      'Redis',
      'Elasticsearch',
      'Docker',
      'React',
      'Gemini AI'
    ],

    github: 'https://log-sentinel-frontend-tpsj.onrender.com/login'
  },

  {
    number: '02',
    title: 'Journal App',
    subtitle: 'Journal Management & Sentiment Analysis Application',

    description: `
      Developed a journal management backend using Spring Boot
      with CRUD operations for journal entries.

      Integrated MongoDB Atlas for persistent storage,
      weather-service integration and Apache Kafka consumer
      processing for weekly sentiment-related workflows.

      Integrated Redis and explored caching capabilities.
    `,

    technologies: [
      'Java',
      'Spring Boot',
      'MongoDB Atlas',
      'Redis',
      'Apache Kafka',
      'REST APIs'
    ],

    github: 'https://github.com/abdullah58091/SpringBoot-Journey'
  }
]

export default function Projects() {
  return (
    <section className="section container" id="projects">

      <div className="section-label">
        02 / FEATURED PROJECTS
      </div>

      <h2 className="section-title">
        Things I've built.
      </h2>

      <div className="card-grid">

        {projects.map(project => (
          <article className="project-card" key={project.number}>

            <div className="project-number">
              PROJECT / {project.number}
            </div>

            <h3>{project.title}</h3>

            <div className="section-label">
              {project.subtitle}
            </div>

            <p>{project.description}</p>

            <div className="tags">
              {project.technologies.map(tech => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              className="project-link"
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              VIEW SOURCE CODE
              <ArrowUpRight size={15} />
            </a>

          </article>
        ))}

      </div>

    </section>
  )
}