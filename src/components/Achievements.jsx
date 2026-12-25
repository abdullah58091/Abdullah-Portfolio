export default function Achievements() {

  const achievements = [

    {
      number: '500+',
      title: 'DSA Problems',
      description: 'Solved 500+ Data Structures and Algorithms problems on LeetCode using Java.'
    },

    {
      number: '02',
      title: 'Backend Projects',
      description: 'Developed multiple Java-based projects demonstrating software engineering skills.'
    }

  ]

  return (

    <section className="section container">

      <div className="section-label">
        05 / ACHIEVEMENTS
      </div>

      <h2 className="section-title">
        Milestones & Achievements.
      </h2>

      <div className="achievement-list">

        {achievements.map(item => (

          <div className="achievement-card" key={item.title}>

            <strong>{item.number}</strong>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

          </div>

        ))}

      </div>

    </section>

  )

}