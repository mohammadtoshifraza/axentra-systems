
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Cpu,
  Globe2,
  Menu,
  X,
  Zap,
  ShoppingBag,
  Workflow,
  LayoutDashboard,
  Monitor,
  LayoutTemplate,
  ShoppingCart,
  PanelsTopLeft,
  Bot,
  BrainCircuit,
  ScanEye,
  Sparkles,
  Users,
  Mail,
  Database,
  CheckCircle2,
} from "lucide-react";

import { useEffect, useState } from "react";
import ProjectPlanner from "./components/ProjectPlanner";
import ProjectModal from "./components/ProjectModal";

const serviceGroups = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Digital experiences and custom web platforms designed around your business.",
    icon: Code2,
    services: [
      {
        title: "Business Websites",
        icon: Globe2,
        description:
          "Professional, responsive websites that establish your brand online and communicate your services clearly.",
        features: ["Responsive layouts", "Custom pages", "Contact forms", "Basic SEO"],
      },
      {
        title: "Landing Pages",
        icon: LayoutTemplate,
        description:
          "Focused landing pages designed to present an offer, introduce a product and encourage enquiries.",
        features: ["Conversion-focused layouts", "Clear calls to action", "Mobile optimisation", "Lead capture"],
      },
      {
        title: "E-commerce Stores",
        icon: ShoppingCart,
        description:
          "Online storefronts that help businesses showcase products and receive customer orders.",
        features: ["Product catalogues", "Shopping cart", "Payment integration", "Order enquiry systems"],
      },
      {
        title: "Web Applications",
        icon: PanelsTopLeft,
        description:
          "Interactive browser-based applications built to solve specific business problems.",
        features: ["Custom interfaces", "Database integration", "User workflows", "Interactive features"],
      },
    ],
  },
  {
    number: "02",
    title: "AI Solutions",
    description:
      "Practical AI integrations that make digital products more intelligent.",
    icon: BrainCircuit,
    services: [
      {
        title: "AI Chatbots",
        icon: Bot,
        description:
          "Conversational assistants that help answer common questions and support customer enquiries.",
        features: ["Chat interfaces", "Knowledge-based responses", "Website integration", "Enquiry assistance"],
      },
      {
        title: "AI Integration",
        icon: BrainCircuit,
        description:
          "Integrating suitable AI services and models into existing websites and applications.",
        features: ["AI API integration", "Prompt workflows", "Application integration", "Testing and handover"],
      },
      {
        title: "Image Recognition",
        icon: ScanEye,
        description:
          "Image-based AI features for suitable classification, recognition and detection use cases.",
        features: ["Image upload interfaces", "Classification workflows", "Model integration", "Results display"],
      },
      {
        title: "AI-powered Tools",
        icon: Sparkles,
        description:
          "Purpose-built AI features that assist with specific tasks and business workflows.",
        features: ["Content assistance", "Data processing", "Smart suggestions", "Custom AI features"],
      },
    ],
  },
  {
    number: "03",
    title: "Business Automation",
    description:
      "Connected tools and workflows that reduce repetitive manual work.",
    icon: Workflow,
    services: [
      {
        title: "Workflow Automation",
        icon: Workflow,
        description:
          "Connecting repetitive business tasks into structured, automated workflows.",
        features: ["Task automation", "App integrations", "Workflow triggers", "Process testing"],
      },
      {
        title: "Lead Management",
        icon: Users,
        description:
          "Systems that capture, organise and help businesses manage incoming customer enquiries.",
        features: ["Lead capture forms", "Database storage", "Lead organisation", "Enquiry tracking"],
      },
      {
        title: "Automated Communication",
        icon: Mail,
        description:
          "Automated communication flows for suitable customer and business interactions.",
        features: ["Email workflows", "Enquiry notifications", "Automated responses", "Integration setup"],
      },
      {
        title: "Business Systems",
        icon: Database,
        description:
          "Connected internal tools and database-backed systems for everyday business operations.",
        features: ["Database setup", "Admin interfaces", "Data management", "Custom dashboards"],
      },
    ],
  },
];

const projects = [
  {
    number: "01",
    category: "WEB DEVELOPMENT",
    title: "The Modern Business",
    description:
      "A refined digital presence designed to help a growing business communicate its value and build trust.",
    type: "Corporate Website",
    icon: Globe2,
    preview: "corporate",
  },
  {
    number: "02",
    category: "E-COMMERCE",
    title: "The Essential Store",
    description:
      "A considered online shopping experience with product discovery, organised collections and a streamlined storefront.",
    type: "E-commerce Concept",
    icon: ShoppingBag,
    preview: "commerce",
  },
  {
    number: "03",
    category: "AI & AUTOMATION",
    title: "The Intelligent Workspace",
    description:
      "A dashboard concept bringing business workflows, activity and useful operational insights into one place.",
    type: "Automation Dashboard",
    icon: Workflow,
    preview: "automation",
  },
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

function ProjectPreview({ type }) {
  if (type === "corporate") {
    return (
      <div className="preview-window corporate-preview">
        <div className="preview-topbar">
          <span className="preview-brand">STUDIO / CO.</span>
          <span className="preview-menu">ABOUT&nbsp;&nbsp; SERVICES&nbsp;&nbsp; CONTACT</span>
        </div>
        <div className="corporate-content">
          <span className="preview-kicker">A BETTER WAY FORWARD</span>
          <div className="corporate-title">
            Built around<br />your business.
          </div>
          <div className="preview-line" />
          <span className="preview-small">Thoughtful digital experiences.</span>
          <div className="preview-button">
            EXPLORE <ArrowUpRight size={11} />
          </div>
        </div>
        <div className="corporate-side-mark">01</div>
      </div>
    );
  }

  if (type === "commerce") {
    return (
      <div className="preview-window commerce-preview">
        <div className="preview-topbar">
          <span className="preview-brand">OBJECTS.</span>
          <span className="preview-menu">SHOP&nbsp;&nbsp; STORY&nbsp;&nbsp; BAG (0)</span>
        </div>
        <div className="commerce-content">
          <span className="preview-kicker">THE EVERYDAY COLLECTION</span>
          <div className="commerce-product-grid">
            <div className="commerce-product product-one">
              <div className="product-shape shape-one" />
              <span>FORM / 01</span>
            </div>
            <div className="commerce-product product-two">
              <div className="product-shape shape-two" />
              <span>FORM / 02</span>
            </div>
          </div>
          <div className="commerce-footer">
            <span>Designed for everyday living.</span>
            <span>DISCOVER →</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-window automation-preview">
      <div className="dashboard-sidebar">
        <div className="dashboard-symbol">A.</div>
        <span className="dashboard-active"><LayoutDashboard size={15} /></span>
        <span><Workflow size={15} /></span>
        <span><Globe2 size={15} /></span>
      </div>
      <div className="dashboard-main">
        <div className="dashboard-heading">
          <div>
            <span className="preview-kicker">WORKSPACE OVERVIEW</span>
            <div className="dashboard-title">Good morning.</div>
          </div>
          <span className="dashboard-avatar">A</span>
        </div>
        <div className="dashboard-stats">
          <div><span>ACTIVE TASKS</span><strong>24</strong></div>
          <div><span>COMPLETED</span><strong>86</strong></div>
        </div>
        <div className="dashboard-chart">
          <div className="chart-heading">Workflow activity</div>
          <div className="chart-bars">
            {[35, 55, 42, 76, 48, 88, 63, 95, 68, 82, 57, 100].map(
              (height, i) => (
                <span key={i} style={{ height: `${height}%` }} />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceModal({ service, onClose }) {
  useEffect(() => {
    if (!service) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [service, onClose]);

  if (!service) return null;

  const Icon = service.icon;

  return (
    <div
      className="service-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="service-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
      >
        <button
          className="service-modal-close"
          onClick={onClose}
          aria-label="Close service details"
        >
          <X size={20} />
        </button>

        <div className="service-modal-icon">
          <Icon size={30} />
        </div>

        <span className="eyebrow">AXENTRA CAPABILITY</span>
        <h2 id="service-modal-title">{service.title}</h2>
        <p>{service.description}</p>

        <div className="service-modal-features">
          <span className="eyebrow">WHAT THIS CAN INCLUDE</span>
          {service.features.map((feature) => (
            <div key={feature}>
              <CheckCircle2 size={16} />
              {feature}
            </div>
          ))}
        </div>

        <a
          href="#project-planner"
          className="primary-btn"
          onClick={onClose}
        >
          Request a Quote <ArrowUpRight size={17} />
        </a>

        <div className="service-modal-note">
          Every project is scoped and quoted individually.
        </div>
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [activeService, setActiveService] = useState(null);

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
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#project-planner" onClick={() => setMenuOpen(false)}>
            Project Planner
          </a>
          <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>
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
            Build beyond<br />
            <span className="gradient-text">the ordinary.</span>
          </h1>
          <p className="hero-description">
            We create modern digital experiences, intelligent systems and
            technology-driven solutions that help businesses move forward.
          </p>
          <div className="hero-actions">
            <a href="#project-planner" className="primary-btn">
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
            <img src="/images/axentra-logo.png" alt="Axentra Systems logo" />
          </div>
          <div className="visual-caption">ENGINEERED FOR WHAT'S NEXT</div>
        </div>

        <div className="hero-bottom">
          <span>INNOVATION / ENGINEERING / EXECUTION</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services section" id="services">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE DO</span>
          <h2>
            Technology with <span className="cyan">purpose.</span>
          </h2>
          <p>
            Focused digital capabilities to help businesses build, connect
            and grow.
          </p>
        </div>

        <div className="service-categories">
          {serviceGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <div className="service-category" key={group.number}>
                <div className="service-category-heading">
                  <div className="service-category-title">
                    <span className="service-category-number">{group.number}</span>
                    <GroupIcon size={23} />
                    <h3>{group.title}</h3>
                  </div>
                  <p>{group.description}</p>
                </div>

                <div className="service-detail-grid">
                  {group.services.map((service, index) => {
                    const Icon = service.icon;

                    return (
                      <button
                        type="button"
                        className="service-detail-card"
                        key={service.title}
                        onClick={() => setActiveService(service)}
                      >
                        <div className="service-detail-top">
                          <Icon size={21} />
                          <span>{String(index + 1).padStart(2, "0")}</span>
                        </div>
                        <h4>{service.title}</h4>
                        <p>{service.description}</p>
                        <span className="service-detail-link">
                          Explore service <ArrowUpRight size={15} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="services-bottom">
          <p>Have a requirement that doesn't fit into these categories?</p>
          <a href="#project-planner" className="secondary-btn">
            Tell us about it <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
      />

      {/* PORTFOLIO */}
      <section className="portfolio section" id="portfolio">
        <div className="section-heading">
          <span className="eyebrow">SELECTED CONCEPTS</span>
          <h2>Ideas made <span className="cyan">visible.</span></h2>
          <p>Explore the digital experiences and systems we can create.</p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <button
                type="button"
                className="portfolio-card"
                key={project.number}
                onClick={() => setActiveProject(project.preview)}
                aria-label={`Explore ${project.title}`}
              >
                <div className="portfolio-visual">
                  <ProjectPreview type={project.preview} />
                  <span className="portfolio-concept-label">CONCEPT PROJECT</span>
                </div>
                <div className="portfolio-info">
                  <div className="portfolio-meta">
                    <span>{project.category}</span>
                    <span>{project.number}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="portfolio-bottom">
                    <span><Icon size={15} /> {project.type}</span>
                    <span className="portfolio-open-icon">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="portfolio-cta">
          <p>Have an idea of your own?</p>
          <a href="#project-planner" className="secondary-btn">
            Let's discuss it <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <ProjectModal
        projectId={activeProject}
        onClose={() => setActiveProject(null)}
      />

      <section className="about section" id="about">
        <span className="eyebrow">ABOUT AXENTRA</span>
        <h2>Ideas deserve<br />better technology.</h2>
        <p>
          Axentra Systems is a digital solutions studio focused on building
          useful technology for modern businesses. We believe great digital
          products begin with understanding real problems.
        </p>
        <div className="about-mark">
          <Globe2 size={22} />
          <span>BUILT WITH INTENTION.</span>
        </div>
      </section>

      <ProjectPlanner />

      <section className="contact section" id="contact">
        <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
        <h2>
          Let's build something<br />
          <span className="gradient-text">meaningful.</span>
        </h2>
        <p>Tell us what you're working on. Let's explore what's possible.</p>
        <a className="primary-btn" href="mailto:axentrasystems01@gmail.com">
          Contact Axentra <ArrowUpRight size={18} />
        </a>
      </section>

      <footer>
        <Brand />
        <span>© {new Date().getFullYear()} Axentra Systems. All rights reserved.</span>
        <span>BUILDING WHAT'S NEXT.</span>
      </footer>
    </main>
  );
}

export default App;
