import React from "react";
import { useResume } from "../context/ResumeContext";
import ModernTemplate from "./templates/ModernTemplate";
import ClassicTemplate from "./templates/ClassicTemplate";
import MinimalTemplate from "./templates/MinimalTemplate";

const ResumePreview = () => {
  const { state, setTemplate } = useResume();

  const handleDownload = () => {
    window.print();
  };

  const themeVars = (() => {
    let accent = "#2563eb";
    if (state.theme.colorScheme === "teal") accent = "#0d9488";
    if (state.theme.colorScheme === "gray") accent = "#4b5563";
    if (state.theme.colorScheme === "burgundy") accent = "#b91c1c";

    return {
      "--rb-preview-accent": accent,
      "--rb-preview-font-size": `${state.theme.bodyFontSize}px`,
      "--rb-preview-font-family": state.theme.fontFamily,
      "--rb-preview-text-color": state.theme.textColor || "#111111",
      "--rb-name-size": `${state.theme.nameFontSize || 32}px`,
      "--rb-name-color": state.theme.nameColor || "#1e293b",
      "--rb-title-size": `${state.theme.titleFontSize || 18}px`,
      "--rb-title-color": state.theme.titleColor || "#2563eb",
      "--rb-contact-color": state.theme.contactColor || "#64748b",
    };
  })();

  return (
    <main className="rb-right-panel">
      <div className="rb-preview-inner">
        <div className="rb-toolbar rb-print-hide">
          <div className="rb-toolbar-left">
            <span className="rb-toolbar-label">Template:</span>
            <button
              type="button"
              className={
                "rb-chip " + (state.template === "modern" ? "rb-chip--active" : "")
              }
              onClick={() => setTemplate("modern")}
            >
              Modern
            </button>
            <button
              type="button"
              className={
                "rb-chip " + (state.template === "classic" ? "rb-chip--active" : "")
              }
              onClick={() => setTemplate("classic")}
            >
              Classic
            </button>
            <button
              type="button"
              className={
                "rb-chip " + (state.template === "minimal" ? "rb-chip--active" : "")
              }
              onClick={() => setTemplate("minimal")}
            >
              Minimal
            </button>
          </div>

          <button
            type="button"
            className="rb-download-btn"
            onClick={handleDownload}
          >
            ⬇ Download as PDF
          </button>
        </div>

        <div
          className="rb-resume-paper-wrapper"
          style={themeVars}
        >
          {state.template === "modern" && <ModernTemplate />}
          {state.template === "classic" && <ClassicTemplate />}
          {state.template === "minimal" && <MinimalTemplate />}
        </div>
      </div>
    </main>
  );
};

export default ResumePreview;
