import React from "react";
import { useNavigate } from "react-router-dom";
import { useResume } from "../context/ResumeContext";

const TEMPLATES = [
  {
    id: "modern",
    name: "Modern",
    previewLabel: "Two-column layout with blue accent",
    description: "Best for tech / product roles.",
  },
  {
    id: "classic",
    name: "Classic",
    previewLabel: "Serif, centered, traditional",
    description: "Great for academic & formal roles.",
  },
  {
    id: "minimal",
    name: "Minimal",
    previewLabel: "Clean, bold typography",
    description: "Perfect for simple one-page resumes.",
  },
];

const TemplateSelectionPage = () => {
  const { state, setTemplate } = useResume();
  const navigate = useNavigate();

  return (
    <div className="rb-template-page">
      <div className="rb-template-page-inner rb-print-hide">
        <h1 className="rb-logo">
          Resume <span>Builder</span>
        </h1>
        <p className="rb-template-page-subtitle">
          Choose a professional template to start with. You can always change it
          later in the editor view.
        </p>

        <div className="rb-template-grid rb-template-grid--page">
          {TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              className={
                "rb-template-card " +
                (state.template === tpl.id ? "selected" : "")
              }
              onClick={() => setTemplate(tpl.id)}
            >
              <div
                className={
                  "rb-template-thumb rb-template-thumb--" + tpl.id
                }
                aria-label={tpl.previewLabel}
              />
              <div className="rb-template-name">{tpl.name}</div>
              <p className="rb-template-desc">{tpl.description}</p>
            </button>
          ))}
        </div>

        <div className="rb-nav-buttons rb-template-page-actions">
          <button
            type="button"
            className="rb-nav-btn rb-nav-btn--primary"
            onClick={() => navigate("/editor")}
          >
            Continue to Editor →
          </button>
        </div>
      </div>
    </div>
  );
};

export default TemplateSelectionPage;
