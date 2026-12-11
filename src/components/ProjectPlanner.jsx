
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";
import { supabase } from "../lib/supabase";

const projectTypes = [
  "Website / Web Application",
  "AI & Automation",
  "Business Software",
  "E-commerce Platform",
  "Custom Digital Solution"
];

const featureOptions = [
  "User authentication",
  "Admin dashboard",
  "Payment integration",
  "AI chatbot",
  "Database integration",
  "Mobile responsive design",
  "Analytics and reporting",
  "API integration"
];

const budgets = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Need consultation"
];

const timelines = [
  "Within 2 weeks",
  "2–4 weeks",
  "1–2 months",
  "Flexible"
];

const initialForm = {
  business: "",
  description: "",
  projectType: "",
  features: [],
  budget: "",
  timeline: "",
  name: "",
  email: "",
  phone: ""
};

export default function ProjectPlanner() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setSubmissionStatus("idle");
    setSubmissionMessage("");
  };

  const toggleFeature = (feature) => {
    setForm((current) => ({
      ...current,
      features: current.features.includes(feature)
        ? current.features.filter((item) => item !== feature)
        : [...current.features, feature]
    }));
  };

  const projectBrief = `
AXENTRA SYSTEMS — PROJECT BRIEF

Business: ${form.business}
Project: ${form.projectType}
Description: ${form.description}
Features: ${form.features.join(", ") || "Not specified"}
Budget: ${form.budget}
Timeline: ${form.timeline}

Contact Name: ${form.name}
Contact Email: ${form.email}
Contact Phone: ${form.phone}
`;

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(projectBrief.trim());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    form.email.trim()
  );

  const normalizedPhone = form.phone.replace(/[^\d]/g, "");
  const validPhone =
    normalizedPhone.length >= 7 &&
    normalizedPhone.length <= 15;

  const submitLead = async () => {
    if (submitting || submissionStatus === "success") return;

    if (!form.name.trim() || !validEmail || !validPhone) {
      setSubmissionStatus("error");
      setSubmissionMessage(
        "Please enter your name, a valid email and a valid phone number."
      );
      return;
    }

    setSubmitting(true);
    setSubmissionStatus("idle");
    setSubmissionMessage("");

    try {
      const { error } = await supabase
        .from("leads")
        .insert({
          customer_name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          business_name: form.business.trim(),
          project_type: form.projectType,
          project_description: form.description.trim(),
          features: form.features,
          budget: form.budget,
          timeline: form.timeline,
          status: "new"
        });

      if (error) throw error;

      setSubmissionStatus("success");
      setSubmissionMessage(
        "Your enquiry has been received. Our team will review your project and contact you using the details provided."
      );
    } catch (error) {
      console.error("Axentra lead submission failed:", error);
      setSubmissionStatus("error");
      setSubmissionMessage(
        "We couldn't submit your enquiry. Please try again in a moment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const next = () => setStep((current) => Math.min(current + 1, 4));
  const back = () => setStep((current) => Math.max(current - 1, 0));

  const canContinue = [
    Boolean(form.business.trim() && form.description.trim()),
    Boolean(form.projectType),
    Boolean(form.budget && form.timeline),
    Boolean(form.name.trim() && validEmail && validPhone)
  ];

  const startAnotherProject = () => {
    setStep(0);
    setForm(initialForm);
    setCopied(false);
    setSubmitting(false);
    setSubmissionStatus("idle");
    setSubmissionMessage("");
  };

  return (
    <section className="planner-section" id="project-planner">
      <div className="planner-container">

        <div className="planner-heading">
          <span className="eyebrow">PROJECT PLANNER</span>
          <h2>Let's build something <span>great.</span></h2>
          <p>
            Tell us about your idea. We'll help turn it into a clear project brief.
          </p>
        </div>

        <div className="planner-card">
          <div className="planner-progress">
            <div
              className="planner-progress-bar"
              style={{ width: `${((step + 1) / 5) * 100}%` }}
            />
          </div>

          <div className="planner-step-label">
            STEP {step + 1} OF 5
          </div>

          {step === 0 && (
            <div className="planner-content">
              <h3>Tell us about your business.</h3>
              <p>Start with a little context about your idea.</p>

              <label>Business or brand name</label>
              <input
                value={form.business}
                onChange={(e) => update("business", e.target.value)}
                placeholder="e.g. Your company name"
              />

              <label>What are you looking to build?</label>
              <textarea
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Describe your idea and what problem it should solve..."
                rows={4}
              />
            </div>
          )}

          {step === 1 && (
            <div className="planner-content">
              <h3>What do you need?</h3>
              <p>Choose the type of digital solution you have in mind.</p>

              <div className="planner-options">
                {projectTypes.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={`planner-option ${form.projectType === item ? "selected" : ""}`}
                    onClick={() => update("projectType", item)}
                  >
                    {item}
                    {form.projectType === item && <Check size={18} />}
                  </button>
                ))}
              </div>

              <h4>Features you may need</h4>
              <div className="planner-features">
                {featureOptions.map((feature) => (
                  <button
                    type="button"
                    key={feature}
                    className={`planner-feature ${form.features.includes(feature) ? "selected" : ""}`}
                    onClick={() => toggleFeature(feature)}
                  >
                    {form.features.includes(feature) ? "✓ " : "+ "}
                    {feature}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="planner-content">
              <h3>Budget and timeline.</h3>
              <p>This helps us understand the scope of your project.</p>

              <label>Estimated budget</label>
              <div className="planner-options">
                {budgets.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={`planner-option ${form.budget === item ? "selected" : ""}`}
                    onClick={() => update("budget", item)}
                  >
                    {item}
                    {form.budget === item && <Check size={18} />}
                  </button>
                ))}
              </div>

              <label>When would you like to start or launch?</label>
              <div className="planner-options">
                {timelines.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={`planner-option ${form.timeline === item ? "selected" : ""}`}
                    onClick={() => update("timeline", item)}
                  >
                    {item}
                    {form.timeline === item && <Check size={18} />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="planner-content">
              <h3>Where can we reach you?</h3>
              <p>
                Enter your details so Axentra can follow up about your project.
              </p>

              <label>Your name</label>
              <input
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your full name"
                required
              />

              <label>Email address</label>
              <input
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@example.com"
                required
              />

              <label>Mobile number</label>
              <input
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+91 98765 43210"
                required
              />

              <p className="planner-disclaimer">
                Please provide a reachable number. Our team will contact you
                after reviewing your enquiry.
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="planner-content planner-result">
              <div className="planner-success">
                <Check size={28} />
              </div>

              <h3>
                {submissionStatus === "success"
                  ? "Enquiry submitted."
                  : "Your project brief is ready."}
              </h3>

              <p>
                {submissionStatus === "success"
                  ? "Thank you for contacting Axentra Systems."
                  : "Review your information before submitting your enquiry."}
              </p>

              <pre>{projectBrief.trim()}</pre>

              <button
                type="button"
                className="planner-copy"
                onClick={copyBrief}
              >
                <Copy size={17} />
                {copied ? "Copied successfully" : "Copy project brief"}
              </button>

              {submissionMessage && (
                <p
                  role="status"
                  aria-live="polite"
                  style={{
                    color: submissionStatus === "success" ? "#8fd3a8" : "#e99a9a",
                    marginTop: "16px"
                  }}
                >
                  {submissionMessage}
                </p>
              )}

              {submissionStatus !== "success" && (
                <p className="planner-disclaimer">
                  Your enquiry will be securely sent to Axentra Systems when you submit it.
                </p>
              )}
            </div>
          )}

          <div className="planner-navigation">
            {step > 0 && !(step === 4 && submissionStatus === "success") && (
              <button
                type="button"
                className="planner-back"
                onClick={back}
                disabled={submitting}
              >
                <ArrowLeft size={17} /> Back
              </button>
            )}

            {step < 4 && (
              <button
                type="button"
                className="planner-next"
                disabled={!canContinue[step]}
                onClick={next}
              >
                Continue <ArrowRight size={17} />
              </button>
            )}

            {step === 4 && submissionStatus !== "success" && (
              <button
                type="button"
                className="planner-next"
                onClick={submitLead}
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit Enquiry"}
                {!submitting && <ArrowRight size={17} />}
              </button>
            )}

            {step === 4 && submissionStatus === "success" && (
              <button
                type="button"
                className="planner-next"
                onClick={startAnotherProject}
              >
                Start another project
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
