import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useResume } from "../context/ResumeContext";

const steps = [
  { id: "personal", label: "Personal Info" },
  { id: "summary", label: "Summary" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "optional", label: "Optional Sections" },
  { id: "advanced", label: "Export / Danger" },
];

const FONT_FAMILIES = ["Inter", "Roboto", "Georgia", "Merriweather"];

export default function EditorSidebar() {
  const {
    state,
    saving,
    updateData,
    toggleSection,
    updateSectionSettings,
    moveSection,
    addListItem,
    updateListItem,
    removeListItem,
    moveListItem,
    setTheme,
    resetAll,
    exportJson,
    importJson,
  } = useResume();

  const fileRef = useRef(null);
  const navigate = useNavigate();
  const [stepIndex, setStepIndex] = React.useState(0);
  const currentStep = steps[stepIndex].id;

  // Generic handlers
  const changePersonalField = (field) => (e) =>
    updateData((data) => ({ ...data, personal: { ...data.personal, [field]: e.target.value } }));

  const changeSimpleField = (key) => (e) =>
    updateData((data) => ({ ...data, [key]: e.target.value }));

  // Add factories
  const addExperience = () =>
    addListItem("experiences", () => ({
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      location: "",
      details: "",
    }));

  const addEducation = () =>
    addListItem("education", () => ({
      school: "",
      degree: "",
      field: "",
      startYear: "",
      endYear: "",
      details: "",
    }));

  const addProject = () =>
    addListItem("projects", () => ({
      name: "",
      link: "",
      details: "",
    }));

  const addCertification = () =>
    addListItem("certifications", () => ({
      name: "",
      issuer: "",
      date: "",
      details: "",
    }));

  const addAchievement = () =>
    addListItem("achievements", () => ({ title: "", year: "", details: "" }));

  const addLanguage = () =>
    addListItem("languages", () => ({ name: "", level: "" }));

  // Import
  const onImportClick = () => fileRef.current && fileRef.current.click();
  const onFileChange = (e) => {
    const f = e.target.files?.[0];
    if (f) importJson(f);
    e.target.value = "";
  };

  // Small helpers for UI values
  const sec = (id) => state.sectionSettings?.[id] || {};
  const enabled = (id) => !!state.enabledSections?.[id];

  return (
    <aside className="rb-left-panel rb-print-hide">
      <h1 className="rb-logo">
        Resume <span>Builder</span>
      </h1>

      <div className="rb-stepper-row">
        <span className="rb-stepper-label">
          Step {stepIndex + 1} of {steps.length}
        </span>
        <div className="rb-steps">
          {steps.map((s, idx) => (
            <div
              key={s.id}
              className={"rb-step-indicator " + (idx === stepIndex ? "active" : "")}
              title={s.label}
            />
          ))}
        </div>
      </div>

      <div className="rb-form-section">
        {/* ---------------- PERSONAL ---------------- */}
        {currentStep === "personal" && (
          <>
            <h2 className="rb-section-title">Personal Information</h2>
            <div className="rb-form-grid">
              <label className="rb-field">
                Full Name
                <input
                  type="text"
                  value={state.data.personal.fullName}
                  onChange={changePersonalField("fullName")}
                  placeholder="Your full name"
                />
              </label>
              <label className="rb-field">
                Professional Title
                <input
                  type="text"
                  value={state.data.personal.title}
                  onChange={changePersonalField("title")}
                  placeholder="Full Stack Developer"
                />
              </label>
              <label className="rb-field">
                Email
                <input
                  type="email"
                  value={state.data.personal.email}
                  onChange={changePersonalField("email")}
                  placeholder="you@example.com"
                />
              </label>
              <label className="rb-field">
                Phone
                <input
                  type="tel"
                  value={state.data.personal.phone}
                  onChange={changePersonalField("phone")}
                  placeholder="+91 98765 43210"
                />
              </label>
              <label className="rb-field">
                Location
                <input
                  type="text"
                  value={state.data.personal.location}
                  onChange={changePersonalField("location")}
                  placeholder="City, Country"
                />
              </label>
              <label className="rb-field">
                Website / Portfolio
                <input
                  type="url"
                  value={state.data.personal.website}
                  onChange={changePersonalField("website")}
                  placeholder="https://yourportfolio.com"
                />
              </label>
            </div>

            {/* --- Per-section styling controls (Personal) --- */}
            <div className="rb-subtitle">Name / Header Styling</div>
            <div className="rb-form-grid">
              <label className="rb-field">
                Font Family
                <select
                  value={sec("personal").fontFamily}
                  onChange={(e) => updateSectionSettings("personal", { fontFamily: e.target.value })}
                >
                  {FONT_FAMILIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>

              <label className="rb-field">
                Font Size (px)
                <input
                  type="number"
                  min={18}
                  max={48}
                  value={sec("personal").fontSize}
                  onChange={(e) => updateSectionSettings("personal", { fontSize: Number(e.target.value) })}
                />
              </label>

              <label className="rb-field">
                Color
                <input
                  type="color"
                  value={sec("personal").color}
                  onChange={(e) => updateSectionSettings("personal", { color: e.target.value })}
                />
              </label>
            </div>

            <div className="rb-toggle-row" style={{ marginTop: 8 }}>
              <label>
                <input
                  type="checkbox"
                  checked={!!sec("personal").uppercase}
                  onChange={(e) => updateSectionSettings("personal", { uppercase: e.target.checked })}
                />{" "}
                Uppercase name
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={!!sec("personal").divider}
                  onChange={(e) => updateSectionSettings("personal", { divider: e.target.checked })}
                />{" "}
                Show divider under header
              </label>
            </div>
          </>
        )}

        {/* ---------------- SUMMARY ---------------- */}
        {currentStep === "summary" && (
          <>
            <h2 className="rb-section-title">Professional Summary</h2>
            <label className="rb-field">
              Summary
              <textarea
                value={state.data.summary}
                onChange={changeSimpleField("summary")}
                placeholder="Write 3–5 lines summarizing your experience, strengths and goals."
              />
              <span className="rb-help-text">
                {state.data.summary.length} / 600 characters (recommended: under 400)
              </span>
            </label>

            {/* --- Per-section styling controls (Summary) --- */}
            <div className="rb-subtitle">Summary Header Styling</div>
            <div className="rb-form-grid">
              <label className="rb-field">
                Font Family
                <select
                  value={sec("summary").fontFamily}
                  onChange={(e) => updateSectionSettings("summary", { fontFamily: e.target.value })}
                >
                  {FONT_FAMILIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>
              <label className="rb-field">
                Font Size (px)
                <input
                  type="number"
                  min={12}
                  max={28}
                  value={sec("summary").fontSize}
                  onChange={(e) => updateSectionSettings("summary", { fontSize: Number(e.target.value) })}
                />
              </label>
              <label className="rb-field">
                Color
                <input
                  type="color"
                  value={sec("summary").color}
                  onChange={(e) => updateSectionSettings("summary", { color: e.target.value })}
                />
              </label>
            </div>

            <div className="rb-toggle-row" style={{ marginTop: 8 }}>
              <label>
                <input
                  type="checkbox"
                  checked={!!sec("summary").uppercase}
                  onChange={(e) => updateSectionSettings("summary", { uppercase: e.target.checked })}
                />{" "}
                Uppercase
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={!!sec("summary").divider}
                  onChange={(e) => updateSectionSettings("summary", { divider: e.target.checked })}
                />{" "}
                Show divider
              </label>
            </div>
          </>
        )}

        {/* ---------------- EXPERIENCE ---------------- */}
        {currentStep === "experience" && (
          <>
            <h2 className="rb-section-title">Experience</h2>

            {state.data.experiences.map((exp) => (
              <div key={exp.id} className="rb-card">
                <div className="rb-card-header">
                  <span>
                    {exp.role || "New Experience"} {exp.company ? `· ${exp.company}` : ""}
                  </span>
                  <div className="rb-card-actions">
                    <button className="rb-chip-small" onClick={() => moveListItem("experiences", exp.id, "up")}>
                      ↑
                    </button>
                    <button className="rb-chip-small" onClick={() => moveListItem("experiences", exp.id, "down")}>
                      ↓
                    </button>
                    <button className="rb-chip-small rb-chip-danger" onClick={() => removeListItem("experiences", exp.id)}>
                      ✕
                    </button>
                  </div>
                </div>

                <div className="rb-form-grid">
                  <label className="rb-field">
                    Company
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => updateListItem("experiences", exp.id, { company: e.target.value })}
                    />
                  </label>
                  <label className="rb-field">
                    Role
                    <input
                      type="text"
                      value={exp.role}
                      onChange={(e) => updateListItem("experiences", exp.id, { role: e.target.value })}
                    />
                  </label>
                  <label className="rb-field">
                    Start Date
                    <input
                      type="text"
                      value={exp.startDate}
                      onChange={(e) => updateListItem("experiences", exp.id, { startDate: e.target.value })}
                    />
                  </label>
                  <label className="rb-field">
                    End Date
                    <input
                      type="text"
                      value={exp.endDate}
                      onChange={(e) => updateListItem("experiences", exp.id, { endDate: e.target.value })}
                    />
                  </label>
                  <label className="rb-field">
                    Location
                    <input
                      type="text"
                      value={exp.location}
                      onChange={(e) => updateListItem("experiences", exp.id, { location: e.target.value })}
                    />
                  </label>
                </div>

                <label className="rb-field">
                  Details (each bullet on a new line)
                  <textarea
                    value={exp.details}
                    onChange={(e) => updateListItem("experiences", exp.id, { details: e.target.value })}
                  />
                </label>
              </div>
            ))}

            <button className="rb-nav-btn rb-nav-btn--primary rb-full-width-btn" onClick={addExperience}>
              + Add Experience
            </button>

            {/* Experience header styling inline */}
            <div className="rb-subtitle">Experience Header Styling</div>
            <div className="rb-form-grid">
              <label className="rb-field">
                Font Family
                <select
                  value={sec("experience").fontFamily}
                  onChange={(e) => updateSectionSettings("experience", { fontFamily: e.target.value })}
                >
                  {FONT_FAMILIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>

              <label className="rb-field">
                Font Size (px)
                <input
                  type="number"
                  min={12}
                  max={28}
                  value={sec("experience").fontSize}
                  onChange={(e) => updateSectionSettings("experience", { fontSize: Number(e.target.value) })}
                />
              </label>

              <label className="rb-field">
                Color
                <input
                  type="color"
                  value={sec("experience").color}
                  onChange={(e) => updateSectionSettings("experience", { color: e.target.value })}
                />
              </label>
            </div>
          </>
        )}

        {/* ---------------- EDUCATION ---------------- */}
        {currentStep === "education" && (
          <>
            <h2 className="rb-section-title">Education</h2>

            {state.data.education.map((edu) => (
              <div key={edu.id} className="rb-card">
                <div className="rb-card-header">
                  <span>
                    {edu.degree || "New Education"} {edu.school ? `· ${edu.school}` : ""}
                  </span>
                  <div className="rb-card-actions">
                    <button className="rb-chip-small" onClick={() => moveListItem("education", edu.id, "up")}>
                      ↑
                    </button>
                    <button className="rb-chip-small" onClick={() => moveListItem("education", edu.id, "down")}>
                      ↓
                    </button>
                    <button className="rb-chip-small rb-chip-danger" onClick={() => removeListItem("education", edu.id)}>
                      ✕
                    </button>
                  </div>
                </div>

                <div className="rb-form-grid">
                  <label className="rb-field">
                    School / University
                    <input
                      type="text"
                      value={edu.school}
                      onChange={(e) => updateListItem("education", edu.id, { school: e.target.value })}
                    />
                  </label>
                  <label className="rb-field">
                    Degree
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => updateListItem("education", edu.id, { degree: e.target.value })}
                    />
                  </label>
                  <label className="rb-field">
                    Field of Study
                    <input
                      type="text"
                      value={edu.field}
                      onChange={(e) => updateListItem("education", edu.id, { field: e.target.value })}
                    />
                  </label>
                  <label className="rb-field">
                    Start Year
                    <input
                      type="text"
                      value={edu.startYear}
                      onChange={(e) => updateListItem("education", edu.id, { startYear: e.target.value })}
                    />
                  </label>
                  <label className="rb-field">
                    End Year
                    <input
                      type="text"
                      value={edu.endYear}
                      onChange={(e) => updateListItem("education", edu.id, { endYear: e.target.value })}
                    />
                  </label>
                </div>

                <label className="rb-field">
                  Details
                  <textarea value={edu.details} onChange={(e) => updateListItem("education", edu.id, { details: e.target.value })} />
                </label>
              </div>
            ))}

            <button className="rb-nav-btn rb-nav-btn--primary rb-full-width-btn" onClick={addEducation}>
              + Add Education
            </button>

            {/* Education header styling */}
            <div className="rb-subtitle">Education Header Styling</div>
            <div className="rb-form-grid">
              <label className="rb-field">
                Font Family
                <select
                  value={sec("education").fontFamily}
                  onChange={(e) => updateSectionSettings("education", { fontFamily: e.target.value })}
                >
                  {FONT_FAMILIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>

              <label className="rb-field">
                Font Size (px)
                <input
                  type="number"
                  min={12}
                  max={28}
                  value={sec("education").fontSize}
                  onChange={(e) => updateSectionSettings("education", { fontSize: Number(e.target.value) })}
                />
              </label>

              <label className="rb-field">
                Color
                <input
                  type="color"
                  value={sec("education").color}
                  onChange={(e) => updateSectionSettings("education", { color: e.target.value })}
                />
              </label>
            </div>
          </>
        )}

        {/* ---------------- SKILLS ---------------- */}
        {currentStep === "skills" && (
          <>
            <h2 className="rb-section-title">Skills</h2>
            <label className="rb-field">
              Skills (separate with commas or new lines)
              <textarea value={state.data.skillsText} onChange={changeSimpleField("skillsText")} />
              <span className="rb-help-text">Tip: use commas or separate lines to add many skills quickly.</span>
            </label>

            {/* Skills header styling */}
            <div className="rb-subtitle">Skills Header Styling</div>
            <div className="rb-form-grid">
              <label className="rb-field">
                Font Family
                <select
                  value={sec("skills").fontFamily}
                  onChange={(e) => updateSectionSettings("skills", { fontFamily: e.target.value })}
                >
                  {FONT_FAMILIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>
              <label className="rb-field">
                Font Size (px)
                <input
                  type="number"
                  min={12}
                  max={28}
                  value={sec("skills").fontSize}
                  onChange={(e) => updateSectionSettings("skills", { fontSize: Number(e.target.value) })}
                />
              </label>
              <label className="rb-field">
                Color
                <input
                  type="color"
                  value={sec("skills").color}
                  onChange={(e) => updateSectionSettings("skills", { color: e.target.value })}
                />
              </label>
            </div>
          </>
        )}

        {/* ---------------- PROJECTS ---------------- */}
        {currentStep === "projects" && (
          <>
            <h2 className="rb-section-title">Projects</h2>

            {state.data.projects.map((proj) => (
              <div key={proj.id} className="rb-card">
                <div className="rb-card-header">
                  <span>{proj.name || "New Project"}</span>
                  <div className="rb-card-actions">
                    <button className="rb-chip-small" onClick={() => moveListItem("projects", proj.id, "up")}>
                      ↑
                    </button>
                    <button className="rb-chip-small" onClick={() => moveListItem("projects", proj.id, "down")}>
                      ↓
                    </button>
                    <button className="rb-chip-small rb-chip-danger" onClick={() => removeListItem("projects", proj.id)}>
                      ✕
                    </button>
                  </div>
                </div>

                <div className="rb-form-grid">
                  <label className="rb-field">
                    Project Name
                    <input
                      type="text"
                      value={proj.name}
                      onChange={(e) => updateListItem("projects", proj.id, { name: e.target.value })}
                    />
                  </label>
                  <label className="rb-field">
                    Link
                    <input
                      type="url"
                      value={proj.link}
                      onChange={(e) => updateListItem("projects", proj.id, { link: e.target.value })}
                    />
                  </label>
                </div>

                <label className="rb-field">
                  Details
                  <textarea value={proj.details} onChange={(e) => updateListItem("projects", proj.id, { details: e.target.value })} />
                </label>
              </div>
            ))}

            <button className="rb-nav-btn rb-nav-btn--primary rb-full-width-btn" onClick={addProject}>
              + Add Project
            </button>

            {/* Projects header styling */}
            <div className="rb-subtitle">Projects Header Styling</div>
            <div className="rb-form-grid">
              <label className="rb-field">
                Font Family
                <select
                  value={sec("projects").fontFamily}
                  onChange={(e) => updateSectionSettings("projects", { fontFamily: e.target.value })}
                >
                  {FONT_FAMILIES.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>
              <label className="rb-field">
                Font Size (px)
                <input
                  type="number"
                  min={12}
                  max={28}
                  value={sec("projects").fontSize}
                  onChange={(e) => updateSectionSettings("projects", { fontSize: Number(e.target.value) })}
                />
              </label>
              <label className="rb-field">
                Color
                <input
                  type="color"
                  value={sec("projects").color}
                  onChange={(e) => updateSectionSettings("projects", { color: e.target.value })}
                />
              </label>
            </div>
          </>
        )}

        {/* ---------------- OPTIONAL SECTIONS ---------------- */}
        {currentStep === "optional" && (
          <>
            <h2 className="rb-section-title">Optional Sections</h2>

            <div className="rb-optional-list">
              {["certifications", "achievements", "languages", "interests"].map((key) => (
                <label key={key} className="rb-optional-item">
                  <input type="checkbox" checked={enabled(key)} onChange={() => toggleSection(key)} />
                  <span style={{ marginLeft: 8 }}>{state.sectionSettings[key]?.label || key}</span>
                </label>
              ))}
            </div>

            {/* Certifications */}
            {enabled("certifications") && (
              <>
                <h3 className="rb-subtitle">Certifications</h3>
                {state.data.certifications.map((c) => (
                  <div key={c.id} className="rb-card">
                    <div className="rb-card-header">
                      <span>{c.name || "New Certification"}</span>
                      <div className="rb-card-actions">
                        <button className="rb-chip-small" onClick={() => moveListItem("certifications", c.id, "up")}>
                          ↑
                        </button>
                        <button className="rb-chip-small" onClick={() => moveListItem("certifications", c.id, "down")}>
                          ↓
                        </button>
                        <button className="rb-chip-small rb-chip-danger" onClick={() => removeListItem("certifications", c.id)}>
                          ✕
                        </button>
                      </div>
                    </div>

                    <div className="rb-form-grid">
                      <label className="rb-field">
                        Name
                        <input type="text" value={c.name} onChange={(e) => updateListItem("certifications", c.id, { name: e.target.value })} />
                      </label>
                      <label className="rb-field">
                        Issuer
                        <input type="text" value={c.issuer} onChange={(e) => updateListItem("certifications", c.id, { issuer: e.target.value })} />
                      </label>
                      <label className="rb-field">
                        Date / Year
                        <input type="text" value={c.date} onChange={(e) => updateListItem("certifications", c.id, { date: e.target.value })} />
                      </label>
                    </div>

                    <label className="rb-field">
                      Details
                      <textarea value={c.details} onChange={(e) => updateListItem("certifications", c.id, { details: e.target.value })} />
                    </label>
                  </div>
                ))}

                <button className="rb-nav-btn rb-nav-btn--primary rb-full-width-btn" onClick={addCertification}>
                  + Add Certification
                </button>

                {/* Certifications header styling */}
                <div className="rb-subtitle">Certifications Header Styling</div>
                <div className="rb-form-grid">
                  <label className="rb-field">
                    Font Family
                    <select
                      value={sec("certifications").fontFamily}
                      onChange={(e) => updateSectionSettings("certifications", { fontFamily: e.target.value })}
                    >
                      {FONT_FAMILIES.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="rb-field">
                    Font Size (px)
                    <input
                      type="number"
                      min={12}
                      max={28}
                      value={sec("certifications").fontSize}
                      onChange={(e) => updateSectionSettings("certifications", { fontSize: Number(e.target.value) })}
                    />
                  </label>

                  <label className="rb-field">
                    Color
                    <input
                      type="color"
                      value={sec("certifications").color}
                      onChange={(e) => updateSectionSettings("certifications", { color: e.target.value })}
                    />
                  </label>
                </div>
              </>
            )}

            {/* Achievements */}
            {enabled("achievements") && (
              <>
                <h3 className="rb-subtitle">Achievements</h3>
                {state.data.achievements.map((a) => (
                  <div key={a.id} className="rb-card">
                    <div className="rb-card-header">
                      <span>{a.title || "New Achievement"}</span>
                      <div className="rb-card-actions">
                        <button className="rb-chip-small" onClick={() => moveListItem("achievements", a.id, "up")}>
                          ↑
                        </button>
                        <button className="rb-chip-small" onClick={() => moveListItem("achievements", a.id, "down")}>
                          ↓
                        </button>
                        <button className="rb-chip-small rb-chip-danger" onClick={() => removeListItem("achievements", a.id)}>
                          ✕
                        </button>
                      </div>
                    </div>

                    <div className="rb-form-grid">
                      <label className="rb-field">
                        Title
                        <input type="text" value={a.title} onChange={(e) => updateListItem("achievements", a.id, { title: e.target.value })} />
                      </label>
                      <label className="rb-field">
                        Year
                        <input type="text" value={a.year} onChange={(e) => updateListItem("achievements", a.id, { year: e.target.value })} />
                      </label>
                    </div>

                    <label className="rb-field">
                      Details
                      <textarea value={a.details} onChange={(e) => updateListItem("achievements", a.id, { details: e.target.value })} />
                    </label>
                  </div>
                ))}

                <button className="rb-nav-btn rb-nav-btn--primary rb-full-width-btn" onClick={addAchievement}>
                  + Add Achievement
                </button>

                {/* Achievements header styling */}
                <div className="rb-subtitle">Achievements Header Styling</div>
                <div className="rb-form-grid">
                  <label className="rb-field">
                    Font Family
                    <select
                      value={sec("achievements").fontFamily}
                      onChange={(e) => updateSectionSettings("achievements", { fontFamily: e.target.value })}
                    >
                      {FONT_FAMILIES.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="rb-field">
                    Font Size (px)
                    <input
                      type="number"
                      min={12}
                      max={28}
                      value={sec("achievements").fontSize}
                      onChange={(e) => updateSectionSettings("achievements", { fontSize: Number(e.target.value) })}
                    />
                  </label>

                  <label className="rb-field">
                    Color
                    <input
                      type="color"
                      value={sec("achievements").color}
                      onChange={(e) => updateSectionSettings("achievements", { color: e.target.value })}
                    />
                  </label>
                </div>
              </>
            )}

            {/* Languages */}
            {enabled("languages") && (
              <>
                <h3 className="rb-subtitle">Languages</h3>
                {state.data.languages.map((l) => (
                  <div key={l.id} className="rb-card">
                    <div className="rb-card-header">
                      <span>{l.name || "New Language"}</span>
                      <div className="rb-card-actions">
                        <button className="rb-chip-small" onClick={() => moveListItem("languages", l.id, "up")}>
                          ↑
                        </button>
                        <button className="rb-chip-small" onClick={() => moveListItem("languages", l.id, "down")}>
                          ↓
                        </button>
                        <button className="rb-chip-small rb-chip-danger" onClick={() => removeListItem("languages", l.id)}>
                          ✕
                        </button>
                      </div>
                    </div>

                    <div className="rb-form-grid">
                      <label className="rb-field">
                        Language
                        <input type="text" value={l.name} onChange={(e) => updateListItem("languages", l.id, { name: e.target.value })} />
                      </label>
                      <label className="rb-field">
                        Level
                        <input type="text" value={l.level} onChange={(e) => updateListItem("languages", l.id, { level: e.target.value })} placeholder="Native / Fluent / Intermediate" />
                      </label>
                    </div>
                  </div>
                ))}

                <button className="rb-nav-btn rb-nav-btn--primary rb-full-width-btn" onClick={addLanguage}>
                  + Add Language
                </button>

                {/* Languages header styling */}
                <div className="rb-subtitle">Languages Header Styling</div>
                <div className="rb-form-grid">
                  <label className="rb-field">
                    Font Family
                    <select value={sec("languages").fontFamily} onChange={(e) => updateSectionSettings("languages", { fontFamily: e.target.value })}>
                      {FONT_FAMILIES.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="rb-field">
                    Font Size (px)
                    <input type="number" min={12} max={28} value={sec("languages").fontSize} onChange={(e) => updateSectionSettings("languages", { fontSize: Number(e.target.value) })} />
                  </label>

                  <label className="rb-field">
                    Color
                    <input type="color" value={sec("languages").color} onChange={(e) => updateSectionSettings("languages", { color: e.target.value })} />
                  </label>
                </div>
              </>
            )}

            {/* Interests */}
            {enabled("interests") && (
              <>
                <h3 className="rb-subtitle">Interests</h3>
                <label className="rb-field">
                  Interests / Hobbies
                  <textarea value={state.data.interests} onChange={changeSimpleField("interests")} placeholder="E.g., Open source, chess, blogging..." />
                </label>

                <div className="rb-subtitle">Interests Header Styling</div>
                <div className="rb-form-grid">
                  <label className="rb-field">
                    Font Family
                    <select value={sec("interests").fontFamily} onChange={(e) => updateSectionSettings("interests", { fontFamily: e.target.value })}>
                      {FONT_FAMILIES.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="rb-field">
                    Font Size (px)
                    <input type="number" min={12} max={28} value={sec("interests").fontSize} onChange={(e) => updateSectionSettings("interests", { fontSize: Number(e.target.value) })} />
                  </label>

                  <label className="rb-field">
                    Color
                    <input type="color" value={sec("interests").color} onChange={(e) => updateSectionSettings("interests", { color: e.target.value })} />
                  </label>
                </div>
              </>
            )}
          </>
        )}

        {/* ---------------- ADVANCED / EXPORT ---------------- */}
        {currentStep === "advanced" && (
          <>
            <h2 className="rb-section-title">Export & Import</h2>
            <p className="rb-help-text">Backup or transfer your resume data between devices.</p>

            <div className="rb-chip-row">
              <button className="rb-nav-btn rb-nav-btn--primary" onClick={exportJson}>
                Export JSON
              </button>

              <button className="rb-nav-btn" onClick={onImportClick}>
                Import JSON
              </button>
            </div>

            <input ref={fileRef} type="file" accept="application/json" style={{ display: "none" }} onChange={onFileChange} />

            <h3 className="rb-subtitle">Danger Zone</h3>
            <button className="rb-nav-btn rb-nav-btn--danger rb-full-width-btn" onClick={() => resetAll(true)}>
              Reset All Data & Settings
            </button>

            <div style={{ marginTop: 12 }}>
              <div className="rb-help-text">Auto-save status: {saving ? "Saving..." : "Saved"}</div>
            </div>
          </>
        )}
      </div>

      {/* Navigation controls */}
      <div className="rb-nav-buttons">
        <button className="rb-nav-btn" disabled={stepIndex === 0} onClick={() => setStepIndex((i) => Math.max(0, i - 1))}>
          ← Previous
        </button>

        <button className="rb-nav-btn rb-nav-btn--primary" disabled={stepIndex === steps.length - 1} onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}>
          Next →
        </button>
      </div>

      <div className="rb-bottom-row">
        <button className="rb-link-btn" onClick={() => navigate("/")}>
          ← Change Template
        </button>
        <span className="rb-save-indicator">{saving ? "Saving..." : "Saved"}</span>
      </div>
    </aside>
  );
}
