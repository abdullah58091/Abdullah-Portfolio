import { Phone } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">

      <a href="#home" className="logo">
        ABDULLAH<span>.</span>
        <small>JAVA SOFTWARE ENGINEER</small>
      </a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>

      <a
        href="tel:+919528858671"
        className="contact-btn"
      >
        <Phone size={15} />
        Call Now
      </a>

    </nav>
  );
}