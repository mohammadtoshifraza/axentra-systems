
import { useEffect } from "react";
import {
  ArrowUpRight,
  X,
  Globe2,
  ShoppingBag,
  Workflow,
  Check
} from "lucide-react";

const projectDetails = {
  corporate: {
    number: "01",
    category: "WEB DEVELOPMENT",
    title: "The Modern Business",
    subtitle: "A digital presence built around your business.",
    description:
      "A concept for a modern business website focused on clear communication, strong visual identity and a refined customer experience.",
    icon: Globe2,
    features: [
      "Responsive website design",
      "Business and service pages",
      "Contact and enquiry forms",
      "Search engine friendly structure",
      "Performance-focused development"
    ],
    preview: "corporate"
  },
  commerce: {
    number: "02",
    category: "E-COMMERCE",
    title: "The Essential Store",
    subtitle: "A considered way to shop online.",
    description:
      "An e-commerce concept designed around product discovery, organised collections and a clean shopping experience.",
    icon: ShoppingBag,
    features: [
      "Product catalogue",
      "Product detail pages",
      "Shopping cart experience",
      "Checkout integration",
      "Mobile-friendly storefront"
    ],
    preview: "commerce"
  },
  automation: {
    number: "03",
    category: "AI & AUTOMATION",
    title: "The Intelligent Workspace",
    subtitle: "Business workflows, brought together.",
    description:
      "A dashboard concept demonstrating how business activity, operational workflows and useful insights could be brought into one workspace.",
    icon: Workflow,
    features: [
      "Centralised dashboard",
      "Workflow monitoring",
      "Operational activity overview",
      "Automation opportunities",
      "Data visualisation"
    ],
    preview: "automation"
  }
};

function Preview({ type }) {
  if (type === "corporate") {
    return (
      <div className="modal-preview corporate-preview">
        <div className="preview-topbar">
          <span className="preview-brand">STUDIO / CO.</span>
          <span className="preview-menu">
            ABOUT&nbsp;&nbsp; SERVICES&nbsp;&nbsp; CONTACT
          </span>
        </div>

        <div className="corporate-content">
          <span className="preview-kicker">A BETTER WAY FORWARD</span>
          <div className="corporate-title">
            Built around
            <br />
            your business.
          </div>
          <div className="preview-line" />
          <span className="preview-small">
            Thoughtful digital experiences.
          </span>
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
      <div className="modal-preview commerce-preview">
        <div className="preview-topbar">
          <span className="preview-brand">OBJECTS.</span>
          <span className="preview-menu">
            SHOP&nbsp;&nbsp; STORY&nbsp;&nbsp; BAG (0)
          </span>
        </div>

        <div className="commerce-content">
          <span className="preview-kicker">
            THE EVERYDAY COLLECTION
          </span>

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
    <div className="modal-preview automation-preview">
      <div className="dashboard-sidebar">
        <div className="dashboard-symbol">A.</div>
        <span><Globe2 size={15} /></span>
        <span className="dashboard-active">
          <Workflow size={15} />
        </span>
        <span><ShoppingBag size={15} /></span>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-heading">
          <div>
            <span className="preview-kicker">
              WORKSPACE OVERVIEW
            </span>
            <div className="dashboard-title">Good morning.</div>
          </div>
          <span className="dashboard-avatar">A</span>
        </div>

        <div className="dashboard-stats">
          <div>
            <span>ACTIVE TASKS</span>
            <strong>24</strong>
          </div>
          <div>
            <span>COMPLETED</span>
            <strong>86</strong>
          </div>
        </div>

        <div className="dashboard-chart">
          <div className="chart-heading">Workflow activity</div>
          <div className="chart-bars">
            {[35, 55, 42, 76, 48, 88, 63, 95, 68, 82, 57, 100].map(
              (height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectModal({ projectId, onClose }) {
  const project = projectId ? projectDetails[projectId] : null;

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const Icon = project.icon;

  return (
    <div
      className="project-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          type="button"
          className="project-modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={21} />
        </button>

        <div className="project-modal-content">
          <div className="project-modal-visual">
            <Preview type={project.preview} />
            <span className="project-modal-concept">
              CONCEPT PROJECT
            </span>
          </div>

          <div className="project-modal-details">
            <div className="portfolio-meta">
              <span>{project.category}</span>
              <span>{project.number} / 03</span>
            </div>

            <h2 id="project-modal-title">{project.title}</h2>
            <h3>{project.subtitle}</h3>
            <p>{project.description}</p>

            <div className="project-modal-features">
              <span className="eyebrow">PROJECT CAPABILITIES</span>

              {project.features.map((feature) => (
                <div key={feature}>
                  <Check size={16} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="#project-planner"
              className="primary-btn"
              onClick={onClose}
            >
              Build something similar <ArrowUpRight size={18} />
            </a>

            <div className="project-modal-note">
              <Icon size={16} />
              <span>
                Illustrative concept · Not a completed client project
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
