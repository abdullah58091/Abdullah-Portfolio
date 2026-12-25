const skillGroups = [

  {
    title: 'Programming Languages',
    skills: [
      'Java',
      'JavaScript',
      'SQL'
    ]
  },

{
  title: 'Frontend Development',
  skills: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React.js',
    'Tailwind CSS',
    'Responsive Design'
  ]
},

{
  title: 'Backend Development',
  skills: [
    'Java',
    'Spring Boot',
    'Spring MVC',
    'Spring Data JPA',
    'Hibernate',
    'Spring Security',
    'REST APIs',
    'JWT Authentication',
    'Node.js',
    'Express.js'
  ]
},

  {
    title: 'Database Management',
    skills: [
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Database Design',
      'SQL Queries'
    ]
  },

  {
    title: 'Core Computer Science',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks'
    ]
  },

  {
    title: 'API & Integration',
    skills: [
      'REST API Design',
      'JSON',
      'API Integration',
      'Gemini AI API'
    ]
  },

  {
    title: 'Caching & Messaging',
    skills: [
      'Redis',
      'Apache Kafka'
    ]
  },

  {
    title: 'DevOps & Infrastructure',
    skills: [
      'Docker',
      'Docker Compose',
      'CI/CD',
      'Render',
      'Elasticsearch'
    ]
  },

  {
    title: 'Developer Tools',
    skills: [
      'Git',
      'GitHub',
      'IntelliJ IDEA',
      'VS Code',
      'Maven',
      'Postman',
      'Spring Boot Actuator'
    ]
  }

]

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

        {skillGroups.map(group => (

          <div className="project-card" key={group.title}>

            <h3>{group.title}</h3>

            <div className="tags">

              {group.skills.map(skill => (

                <span key={skill}>
                  {skill}
                </span>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>

  )

}