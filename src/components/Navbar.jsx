import { ArrowUpRight } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="navbar">

      <a href="#home" className="logo">
        ABDULLAH<span>.</span>
        <small>SOFTWARE ENGINEER</small>
      </a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="contact-btn">
        Let's Talk <ArrowUpRight size={14} />
      </a>

    </nav>
  )
}