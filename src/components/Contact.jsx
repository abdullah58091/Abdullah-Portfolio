import { Mail, ArrowUpRight } from 'lucide-react'

export default function Contact() {
  return (
    <section className="section container" id="contact">

      <div className="section-label">
        06 / GET IN TOUCH
      </div>

      <h2 className="section-title">
        Let's build something
        <br />
        great together.
      </h2>

      <p className="section-description">
        Open to internship opportunities, collaboration
        and interesting software engineering projects.
      </p>

      <div className="contact-box">

        <h3>Have an opportunity?</h3>

        <p className="section-description">
          Feel free to connect with me.
        </p>

        <div className="hero-buttons">

          {/* Direct Gmail Compose */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=Abdullahjd6@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-btn"
          >
            <Mail size={16} />
            SEND EMAIL
            <ArrowUpRight size={15} />
          </a>

          <a
            href="https://github.com/abdullah58091"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            GITHUB ↗
          </a>

          <a
            href="https://linkedin.com/in/muhammad-abdullah-cse"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            LINKEDIN ↗
          </a>

        </div>

      </div>

    </section>
  )
}