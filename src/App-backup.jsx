
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Globe2,
  Menu,
  X,
  Zap
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: Code2,
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive websites designed to establish your digital presence."
  },
  {
    icon: Cpu,
    number: "02",
    title: "AI & Automation",
    description:
      "Intelligent workflows and automation that simplify business operations."
  },
  {
    icon: Globe2,
    number: "03",
    title: "Digital Solutions",
    description:
      "Practical digital systems built around your business requirements."
  }
];

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Axentra Systems home">
      <span className="brand-logo-frame">
        <img
          src="/images/axentra-logo.png"
          alt="Axentra Systems"
          className="brand-logo"
        />
      </span>
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <nav className="navbar">
        <Brand />

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a
            href="#contact"
            className="nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            DIGITAL SOLUTIONS STUDIO
          </div>

          <h1>
            Build beyond
            <br />
            <span className="gradient-text">the ordinary.</span>
          </h1>

          <p className="hero-description">
            We create modern digital experiences, intelligent
            systems and technology-driven solutions that help
            businesses move forward.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="primary-btn">
              Start a project <ArrowUpRight size={18} />
            </a>
            <a href="#services" className="secondary-btn">
              Explore services
            </a>
          </div>

          <div className="hero-note">
            <Zap size={15} className="cyan" />
            Technology that moves businesses forward.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />

          <div className="hero-logo-display">
            <img
              src="/images/axentra-logo.png"
              alt="Axentra Systems logo"
            />
          </div>

          <div className="visual-caption">
            ENGINEERED FOR WHAT'S NEXT
          </div>
        </div>

        <div className="hero-bottom">
          <span>INNOVATION / ENGINEERING / EXECUTION</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE DO</span>
          <h2>
            Technology with <span className="cyan">purpose.</span>
          </h2>
          <p>
            Digital capabilities designed to solve real business problems.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <Icon size={26} />
                  <span>{service.number}</span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <a href="#contact" className="card-link">
                  Discuss a project <ArrowUpRight size={17} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="about section" id="about">
        <span className="eyebrow">ABOUT AXENTRA</span>
        <h2>
          Ideas deserve
          <br />
          better technology.
        </h2>

        <p>
          Axentra Systems is a digital solutions studio focused
          on building useful technology for modern businesses.
          We believe great digital products begin with understanding
          real problems.
        </p>

        <div className="about-mark">
          <Globe2 size={22} />
          <span>BUILT WITH INTENTION.</span>
        </div>
      </section>

      <section className="contact section" id="contact">
        <span className="eyebrow">HAVE A PROJECT IN MIND?</span>

        <h2>
          Let's build something
          <br />
          <span className="gradient-text">meaningful.</span>
        </h2>

        <p>
          Tell us what you're working on. Let's explore what's possible.
        </p>

        <a
          className="primary-btn"
          href="mailto:axentrasystems01@gmail.com"
        >
          Contact Axentra <ArrowUpRight size={18} />
        </a>
      </section>

      <footer>
        <Brand />

        <span>
          © {new Date().getFullYear()} Axentra Systems. All rights reserved.
        </span>

        <span>BUILDING WHAT'S NEXT.</span>
      </footer>
    </main>
  );
}

export default App;
