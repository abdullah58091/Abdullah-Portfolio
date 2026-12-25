import { ArrowUpRight } from 'lucide-react'

import {
  FaGithub,
  FaLinkedinIn,
  FaGoogle,
} from 'react-icons/fa6'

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

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=Abdullahjd6@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-btn"
          >
            <FaGoogle size={17} />
            SEND EMAIL
            <ArrowUpRight size={15} />
          </a>

          <a
            href="https://github.com/abdullah58091"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
          >
            <FaGithub size={18} />
            GITHUB
            <ArrowUpRight size={15} />
          </a>

          <a
            href="https://linkedin.com/in/muhammad-abdullah-cse"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
          >
            <FaLinkedinIn size={18} />
            LINKEDIN
            <ArrowUpRight size={15} />
          </a>

        </div>

      </div>

    </section>
  )
}