import React from "react";

const steps = [
  { id: "personal", label: "Personal Info" },
  { id: "summary", label: "Summary" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
];

const ResumeBuilder = ({
  data,
  setData,
  selectedTemplate,
  setSelectedTemplate,
  onBackToTemplate,
  onResetAll,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = React.useState(0);
  const currentStep = steps[currentStepIndex].id;

  const handleChangeObject = (section, field) => (e) => {
    const value = e.target.value;
    setData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleChangeString = (section) => (e) => {
    const value = e.target.value;
    setData((prev) => ({
      ...prev,
      [section]: value,
    }));
  };

  const displayOrPlaceholder = (value, placeholder) =>
    value && value.trim().length > 0 ? value : placeholder;

  const handleDownloadPDF = () => {
    window.print();
  };

  // Helpers
  const experienceLines = (data.experience.details || "")
    .split("\n")
    .filter((l) => l.trim().length > 0);
  const educationLines = (data.education.eduDetails || "")
    .split("\n")
    .filter((l) => l.trim().length > 0);
  const projectLines = (data.projects.projectDetails || "")
    .split("\n")
    .filter((l) => l.trim().length > 0);

  const skillsArray = (data.skills || "")
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  // --- TEMPLATES ---

  const renderModernTemplate = () => (
    <div className="rb-resume-paper template-modern">
      <header className="modern-header">
        <h1 className="name">
          {displayOrPlaceholder(data.personal.fullName, "Your Name")}
        </h1>
        <p className="role">
          {displayOrPlaceholder(
            data.personal.title,
            "Your Professional Title"
          )}
        </p>
        <div className="contact">
          <span>
            {displayOrPlaceholder(data.personal.email, "you@example.com")}
          </span>
          <span>
            {displayOrPlaceholder(data.personal.phone, "+91 00000 00000")}
          </span>
          <span>
            {displayOrPlaceholder(data.personal.location, "City, Country")}
          </span>
          {displayOrPlaceholder(data.personal.website, "") && (
            <span>{data.personal.website}</span>
          )}
        </div>
      </header>

      <div className="modern-grid">
        <div>
          <section>
            <h2 className="section-title">Professional Summary</h2>
            <p>
              {displayOrPlaceholder(
                data.summary,
                "Write a concise overview of your skills, experience and career goals."
              )}
            </p>
          </section>

          <section>
            <h2 className="section-title">Experience</h2>
            <div className="item">
              <div className="item-header">
                <div>
                  <h3 className="item-title">
                    {displayOrPlaceholder(
                      data.experience.role,
                      "Your Role / Job Title"
                    )}
                  </h3>
                  <div className="item-subtitle">
                    {displayOrPlaceholder(
                      data.experience.company,
                      "Company Name"
                    )}
                  </div>
                </div>
                <div className="item-date">
                  {displayOrPlaceholder(
                    data.experience.startDate,
                    "Start"
                  )}{" "}
                  –{" "}
                  {displayOrPlaceholder(
                    data.experience.endDate,
                    "End / Present"
                  )}
                  <br />
                  {displayOrPlaceholder(data.experience.location, "Location")}
                </div>
              </div>
              <ul>
                {experienceLines.length > 0 ? (
                  experienceLines.map((line, idx) => (
                    <li key={idx}>{line.replace(/^•\s*/, "")}</li>
                  ))
                ) : (
                  <>
                    <li>
                      Example: Built and maintained responsive web applications
                      using React and Node.js.
                    </li>
                    <li>
                      Example: Collaborated with designers and PMs to deliver
                      features on schedule.
                    </li>
                  </>
                )}
              </ul>
            </div>
          </section>

          <section>
            <h2 className="section-title">Education</h2>
            <div className="item">
              <div className="item-header">
                <div>
                  <h3 className="item-title">
                    {displayOrPlaceholder(
                      data.education.degree,
                      "Degree Name"
                    )}
                  </h3>
                  <div className="item-subtitle">
                    {displayOrPlaceholder(
                      data.education.school,
                      "University / College"
                    )}
                  </div>
                </div>
                <div className="item-date">
                  {displayOrPlaceholder(
                    data.education.startYear,
                    "Start Year"
                  )}{" "}
                  –{" "}
                  {displayOrPlaceholder(data.education.endYear, "End Year")}
                  <br />
                  {displayOrPlaceholder(
                    data.education.field,
                    "Field of Study"
                  )}
                </div>
              </div>
              <ul>
                {educationLines.length > 0 ? (
                  educationLines.map((line, idx) => (
                    <li key={idx}>{line.replace(/^•\s*/, "")}</li>
                  ))
                ) : (
                  <>
                    <li>Example: CGPA 8.5 / 10</li>
                    <li>Example: Relevant coursework in DSA, DBMS, OS.</li>
                  </>
                )}
              </ul>
            </div>
          </section>
        </div>

        <aside>
          <section>
            <h2 className="section-title">Skills</h2>
            <ul className="tag-list">
              {skillsArray.length > 0 ? (
                skillsArray.map((skill, idx) => (
                  <li key={idx} className="tag">
                    {skill}
                  </li>
                ))
              ) : (
                <>
                  <li className="tag">JavaScript</li>
                  <li className="tag">React</li>
                  <li className="tag">Node.js</li>
                  <li className="tag">HTML &amp; CSS</li>
                </>
              )}
            </ul>
          </section>

          <section>
            <h2 className="section-title">Projects</h2>
            <div className="item">
              <div className="item-header">
                <h3 className="item-title">
                  {displayOrPlaceholder(
                    data.projects.name,
                    "Project Name"
                  )}
                </h3>
              </div>
              {displayOrPlaceholder(data.projects.link, "") && (
                <div className="item-subtitle">{data.projects.link}</div>
              )}
              <ul>
                {projectLines.length > 0 ? (
                  projectLines.map((line, idx) => (
                    <li key={idx}>{line.replace(/^•\s*/, "")}</li>
                  ))
                ) : (
                  <>
                    <li>
                      Example: Built a full-stack app with authentication and
                      REST APIs.
                    </li>
                    <li>
                      Example: Deployed on cloud platform with CI/CD pipeline.
                    </li>
                  </>
                )}
              </ul>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );

  const renderClassicTemplate = () => (
    <div className="rb-resume-paper template-classic">
      <header className="classic-header">
        <h1 className="name">
          {displayOrPlaceholder(data.personal.fullName, "Your Name")}
        </h1>
        <p className="role">
          {displayOrPlaceholder(
            data.personal.title,
            "Your Professional Title"
          )}
        </p>
        <div className="contact">
          <span>
            {displayOrPlaceholder(data.personal.email, "you@example.com")}
          </span>
          <span>
            {displayOrPlaceholder(data.personal.phone, "+91 00000 00000")}
          </span>
          <span>
            {displayOrPlaceholder(data.personal.location, "City, Country")}
          </span>
          {displayOrPlaceholder(data.personal.website, "") && (
            <span>{data.personal.website}</span>
          )}
        </div>
      </header>

      <section>
        <h2 className="section-title">Profile</h2>
        <p>
          {displayOrPlaceholder(
            data.summary,
            "Write a brief profile describing your background, strengths and objectives."
          )}
        </p>
      </section>

      <section>
        <h2 className="section-title">Professional Experience</h2>
        <div className="item">
          <div className="item-header">
            <span>
              {displayOrPlaceholder(
                data.experience.role,
                "Your Role / Job Title"
              )}
            </span>
            <span>
              {displayOrPlaceholder(
                data.experience.startDate,
                "Start"
              )}{" "}
              –{" "}
              {displayOrPlaceholder(
                data.experience.endDate,
                "End / Present"
              )}{" "}
              |{" "}
              {displayOrPlaceholder(data.experience.location, "Location")}
            </span>
          </div>
          <div className="item-subtitle">
            {displayOrPlaceholder(
              data.experience.company,
              "Company Name"
            )}
          </div>
          <ul>
            {experienceLines.length > 0 ? (
              experienceLines.map((line, idx) => (
                <li key={idx}>{line.replace(/^•\s*/, "")}</li>
              ))
            ) : (
              <>
                <li>
                  Example: Led development of multiple web features from
                  concept to deployment.
                </li>
                <li>
                  Example: Mentored junior developers and improved team
                  practices.
                </li>
              </>
            )}
          </ul>
        </div>
      </section>

      <section>
        <h2 className="section-title">Education</h2>
        <div className="item">
          <div className="item-header">
            <span>
              {displayOrPlaceholder(data.education.degree, "Degree Name")}
            </span>
            <span>
              {displayOrPlaceholder(
                data.education.startYear,
                "Start Year"
              )}{" "}
              –{" "}
              {displayOrPlaceholder(data.education.endYear, "End Year")}
            </span>
          </div>
          <div className="item-subtitle">
            {displayOrPlaceholder(
              data.education.school,
              "University / College"
            )}
          </div>
          <ul>
            {educationLines.length > 0 ? (
              educationLines.map((line, idx) => (
                <li key={idx}>{line.replace(/^•\s*/, "")}</li>
              ))
            ) : (
              <>
                <li>
                  Example: Field of Study –{" "}
                  {displayOrPlaceholder(
                    data.education.field,
                    "Computer Science"
                  )}
                </li>
              </>
            )}
          </ul>
        </div>
      </section>

      <section>
        <h2 className="section-title">Skills</h2>
        <ul>
          {skillsArray.length > 0 ? (
            skillsArray.map((skill, idx) => <li key={idx}>{skill}</li>)
          ) : (
            <>
              <li>JavaScript, React, Node.js</li>
              <li>HTML, CSS, Git, REST APIs</li>
            </>
          )}
        </ul>
      </section>

      <section>
        <h2 className="section-title">Projects</h2>
        <div className="item">
          <div className="item-header">
            <span>
              {displayOrPlaceholder(data.projects.name, "Project Name")}
            </span>
            <span>
              {displayOrPlaceholder(
                data.projects.link,
                "Project Link (optional)"
              )}
            </span>
          </div>
          <ul>
            {projectLines.length > 0 ? (
              projectLines.map((line, idx) => (
                <li key={idx}>{line.replace(/^•\s*/, "")}</li>
              ))
            ) : (
              <>
                <li>
                  Example: Implemented complete CRUD functionality and secure
                  authentication.
                </li>
              </>
            )}
          </ul>
        </div>
      </section>
    </div>
  );

  const renderMinimalTemplate = () => (
    <div className="rb-resume-paper template-minimal">
      <header className="minimal-header">
        <h1 className="name">
          {displayOrPlaceholder(data.personal.fullName, "Your Name")}
        </h1>
        <p className="role">
          {displayOrPlaceholder(
            data.personal.title,
            "Your Professional Title"
          )}
        </p>
        <div className="contact">
          {displayOrPlaceholder(data.personal.email, "you@example.com")}
          <br />
          {displayOrPlaceholder(data.personal.phone, "+91 00000 00000")}
          <br />
          {displayOrPlaceholder(data.personal.location, "City, Country")}
          {displayOrPlaceholder(data.personal.website, "") && (
            <>
              <br />
              {data.personal.website}
            </>
          )}
        </div>
      </header>

      <section className="minimal-grid">
        <div className="section-title">Profile</div>
        <div className="section-content">
          <p>
            {displayOrPlaceholder(
              data.summary,
              "Short paragraph summarizing your background and goals."
            )}
          </p>
        </div>
      </section>

      <section className="minimal-grid">
        <div className="section-title">Experience</div>
        <div className="section-content">
          <div>
            <h3 className="item-title">
              {displayOrPlaceholder(
                data.experience.role,
                "Your Role / Job Title"
              )}
            </h3>
            <div className="item-meta">
              {displayOrPlaceholder(
                data.experience.company,
                "Company Name"
              )}{" "}
              ·{" "}
              {displayOrPlaceholder(
                data.experience.location,
                "Location"
              )}{" "}
              ·{" "}
              {displayOrPlaceholder(
                data.experience.startDate,
                "Start"
              )}{" "}
              –{" "}
              {displayOrPlaceholder(
                data.experience.endDate,
                "End / Present"
              )}
            </div>
            <ul>
              {experienceLines.length > 0 ? (
                experienceLines.map((line, idx) => (
                  <li key={idx}>{line.replace(/^•\s*/, "")}</li>
                ))
              ) : (
                <>
                  <li>
                    Example: Delivered features with strong focus on code
                    quality and testing.
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="minimal-grid">
        <div className="section-title">Education</div>
        <div className="section-content">
          <div>
            <h3 className="item-title">
              {displayOrPlaceholder(
                data.education.degree,
                "Degree Name"
              )}
            </h3>
            <div className="item-meta">
              {displayOrPlaceholder(
                data.education.school,
                "University / College"
              )}
              {" · "}
              {displayOrPlaceholder(
                data.education.startYear,
                "Start Year"
              )}{" "}
              –{" "}
              {displayOrPlaceholder(data.education.endYear, "End Year")}
              {" · "}
              {displayOrPlaceholder(
                data.education.field,
                "Field of Study"
              )}
            </div>
            <ul>
              {educationLines.length > 0 ? (
                educationLines.map((line, idx) => (
                  <li key={idx}>{line.replace(/^•\s*/, "")}</li>
                ))
              ) : (
                <>
                  <li>Example: CGPA 8+ / 10, key CS subjects completed.</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="minimal-grid">
        <div className="section-title">Skills</div>
        <div className="section-content">
          <div className="skills-text">
            {skillsArray.length > 0
              ? skillsArray.join(" · ")
              : "JavaScript · React · Node.js · HTML · CSS · Git · REST APIs"}
          </div>
        </div>
      </section>

      <section className="minimal-grid">
        <div className="section-title">Projects</div>
        <div className="section-content">
          <div>
            <h3 className="item-title">
              {displayOrPlaceholder(data.projects.name, "Project Name")}
            </h3>
            <div className="item-meta">
              {displayOrPlaceholder(
                data.projects.link,
                "Project link or tech stack"
              )}
            </div>
            <ul>
              {projectLines.length > 0 ? (
                projectLines.map((line, idx) => (
                  <li key={idx}>{line.replace(/^•\s*/, "")}</li>
                ))
              ) : (
                <>
                  <li>
                    Example: Built a minimal, fast and responsive web
                    interface.
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="rb-container">
      {/* LEFT PANEL: FORM */}
      <aside className="rb-left-panel rb-print-hide">
        <h1 className="rb-logo">
          Resume <span>Builder</span>
        </h1>

        <div className="rb-stepper-row">
          <span className="rb-stepper-label">
            Step {currentStepIndex + 1} of {steps.length}
          </span>
          <div className="rb-steps">
            {steps.map((step, idx) => (
              <div
                key={step.id}
                className={
                  "rb-step-indicator " +
                  (idx === currentStepIndex ? "active" : "")
                }
              />
            ))}
          </div>
        </div>

        <div className="rb-form-section">
          {currentStep === "personal" && (
            <>
              <h2 className="rb-section-title">Personal Information</h2>
              <div className="rb-form-grid">
                <label className="rb-field">
                  Full Name
                  <input
                    type="text"
                    value={data.personal.fullName}
                    onChange={handleChangeObject("personal", "fullName")}
                    placeholder="John Doe"
                  />
                </label>
                <label className="rb-field">
                  Professional Title
                  <input
                    type="text"
                    value={data.personal.title}
                    onChange={handleChangeObject("personal", "title")}
                    placeholder="Full Stack Developer"
                  />
                </label>
                <label className="rb-field">
                  Email
                  <input
                    type="email"
                    value={data.personal.email}
                    onChange={handleChangeObject("personal", "email")}
                    placeholder="you@example.com"
                  />
                </label>
                <label className="rb-field">
                  Phone
                  <input
                    type="tel"
                    value={data.personal.phone}
                    onChange={handleChangeObject("personal", "phone")}
                    placeholder="+91 98765 43210"
                  />
                </label>
                <label className="rb-field">
                  Location
                  <input
                    type="text"
                    value={data.personal.location}
                    onChange={handleChangeObject("personal", "location")}
                    placeholder="City, Country"
                  />
                </label>
                <label className="rb-field">
                  Website / Portfolio
                  <input
                    type="url"
                    value={data.personal.website}
                    onChange={handleChangeObject("personal", "website")}
                    placeholder="https://yourportfolio.com"
                  />
                </label>
              </div>
            </>
          )}

          {currentStep === "summary" && (
            <>
              <h2 className="rb-section-title">Professional Summary</h2>
              <label className="rb-field">
                Summary
                <textarea
                  value={data.summary}
                  onChange={handleChangeString("summary")}
                  placeholder="Write 3–5 lines summarizing your skills, experience and what you are looking for."
                />
              </label>
            </>
          )}

          {currentStep === "experience" && (
            <>
              <h2 className="rb-section-title">Experience</h2>
              <div className="rb-form-grid">
                <label className="rb-field">
                  Company
                  <input
                    type="text"
                    value={data.experience.company}
                    onChange={handleChangeObject("experience", "company")}
                    placeholder="Company Name"
                  />
                </label>
                <label className="rb-field">
                  Role
                  <input
                    type="text"
                    value={data.experience.role}
                    onChange={handleChangeObject("experience", "role")}
                    placeholder="Job Title"
                  />
                </label>
                <label className="rb-field">
                  Start Date
                  <input
                    type="text"
                    value={data.experience.startDate}
                    onChange={handleChangeObject("experience", "startDate")}
                    placeholder="Jan 2023"
                  />
                </label>
                <label className="rb-field">
                  End Date
                  <input
                    type="text"
                    value={data.experience.endDate}
                    onChange={handleChangeObject("experience", "endDate")}
                    placeholder="Present"
                  />
                </label>
                <label className="rb-field">
                  Location
                  <input
                    type="text"
                    value={data.experience.location}
                    onChange={handleChangeObject("experience", "location")}
                    placeholder="City, Country"
                  />
                </label>
              </div>
              <label className="rb-field">
                Details (each bullet on new line)
                <textarea
                  value={data.experience.details}
                  onChange={handleChangeObject("experience", "details")}
                  placeholder={`• Implemented features using React and Node.js
• Improved performance by 30%
• Collaborated with designers and product managers`}
                />
              </label>
            </>
          )}

          {currentStep === "education" && (
            <>
              <h2 className="rb-section-title">Education</h2>
              <div className="rb-form-grid">
                <label className="rb-field">
                  School / University
                  <input
                    type="text"
                    value={data.education.school}
                    onChange={handleChangeObject("education", "school")}
                    placeholder="University Name"
                  />
                </label>
                <label className="rb-field">
                  Degree
                  <input
                    type="text"
                    value={data.education.degree}
                    onChange={handleChangeObject("education", "degree")}
                    placeholder="B.Tech, B.Sc, etc."
                  />
                </label>
                <label className="rb-field">
                  Field of Study
                  <input
                    type="text"
                    value={data.education.field}
                    onChange={handleChangeObject("education", "field")}
                    placeholder="Computer Science"
                  />
                </label>
                <label className="rb-field">
                  Start Year
                  <input
                    type="text"
                    value={data.education.startYear}
                    onChange={handleChangeObject("education", "startYear")}
                    placeholder="2019"
                  />
                </label>
                <label className="rb-field">
                  End Year
                  <input
                    type="text"
                    value={data.education.endYear}
                    onChange={handleChangeObject("education", "endYear")}
                    placeholder="2023"
                  />
                </label>
              </div>
              <label className="rb-field">
                Details (honours, GPA, activities)
                <textarea
                  value={data.education.eduDetails}
                  onChange={handleChangeObject("education", "eduDetails")}
                  placeholder={`• CGPA: 8.5 / 10
• Relevant Courses: DSA, DBMS, Operating Systems
• Activities: Coding Club Member`}
                />
              </label>
            </>
          )}

          {currentStep === "skills" && (
            <>
              <h2 className="rb-section-title">Skills</h2>
              <label className="rb-field">
                Skills (separate with commas or line breaks)
                <textarea
                  value={data.skills}
                  onChange={handleChangeString("skills")}
                  placeholder={`JavaScript, React, Node.js, HTML, CSS
Git, REST APIs, SQL, MongoDB`}
                />
              </label>
            </>
          )}

          {currentStep === "projects" && (
            <>
              <h2 className="rb-section-title">Projects</h2>
              <div className="rb-form-grid">
                <label className="rb-field">
                  Project Name
                  <input
                    type="text"
                    value={data.projects.name}
                    onChange={handleChangeObject("projects", "name")}
                    placeholder="Awesome Project"
                  />
                </label>
                <label className="rb-field">
                  Project Link
                  <input
                    type="url"
                    value={data.projects.link}
                    onChange={handleChangeObject("projects", "link")}
                    placeholder="https://github.com/username/repo"
                  />
                </label>
              </div>
              <label className="rb-field">
                Project Details
                <textarea
                  value={data.projects.projectDetails}
                  onChange={handleChangeObject("projects", "projectDetails")}
                  placeholder={`• Built with React, Node.js, and MongoDB
• Implemented authentication and role-based access
• Deployed on cloud platform`}
                />
              </label>
            </>
          )}
        </div>

        <div className="rb-nav-buttons">
          <button
            type="button"
            className="rb-nav-btn"
            disabled={currentStepIndex === 0}
            onClick={() =>
              setCurrentStepIndex((prev) => Math.max(prev - 1, 0))
            }
          >
            ← Previous
          </button>
          <button
            type="button"
            className="rb-nav-btn rb-nav-btn--primary"
            disabled={currentStepIndex === steps.length - 1}
            onClick={() =>
              setCurrentStepIndex((prev) =>
                Math.min(prev + 1, steps.length - 1)
              )
            }
          >
            Next →
          </button>
        </div>

        <div className="rb-bottom-row">
          <button
            type="button"
            className="rb-link-btn"
            onClick={onBackToTemplate}
          >
            ← Change Template
          </button>
          <button
            type="button"
            className="rb-link-btn rb-link-btn-danger"
            onClick={onResetAll}
          >
            Reset all data
          </button>
        </div>
      </aside>

      {/* RIGHT PANEL: PREVIEW */}
      <main className="rb-right-panel">
        <div className="rb-preview-inner">
          <div className="rb-toolbar rb-print-hide">
            <div className="rb-toolbar-left">
              <span className="rb-toolbar-label">Template:</span>
              <button
                type="button"
                className={
                  "rb-chip " +
                  (selectedTemplate === "modern" ? "rb-chip--active" : "")
                }
                onClick={() => setSelectedTemplate("modern")}
              >
                Modern
              </button>
              <button
                type="button"
                className={
                  "rb-chip " +
                  (selectedTemplate === "classic" ? "rb-chip--active" : "")
                }
                onClick={() => setSelectedTemplate("classic")}
              >
                Classic
              </button>
              <button
                type="button"
                className={
                  "rb-chip " +
                  (selectedTemplate === "minimal" ? "rb-chip--active" : "")
                }
                onClick={() => setSelectedTemplate("minimal")}
              >
                Minimal
              </button>
            </div>

            <button
              type="button"
              className="rb-download-btn"
              onClick={handleDownloadPDF}
            >
              ⬇ Download as PDF
            </button>
          </div>

          {selectedTemplate === "modern" && renderModernTemplate()}
          {selectedTemplate === "classic" && renderClassicTemplate()}
          {selectedTemplate === "minimal" && renderMinimalTemplate()}
        </div>
      </main>
    </div>
  );
};

export default ResumeBuilder;
import React, { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "resumeBuilder:v1";

const defaultState = {
  template: "modern", // "modern" | "classic" | "minimal"
  theme: {
    colorScheme: "blue", // "blue" | "teal" | "gray" | "burgundy"
    bodyFontSize: 14, // px
    fontFamily: "Inter", // "Inter" | "Roboto" | "Georgia"
  },
  enabledSections: {
    summary: true,
    experience: true,
    education: true,
    skills: true,
    projects: true,
    certifications: false,
    achievements: false,
    languages: false,
    interests: false,
  },
  sectionOrder: [
    "summary",
    "experience",
    "education",
    "skills",
    "projects",
    "certifications",
    "achievements",
    "languages",
    "interests",
  ],
  sectionSettings: {
    summary: {
      label: "Summary",
      fontSize: 16,
      uppercase: true,
      divider: true,
    },
    experience: {
      label: "Experience",
      fontSize: 16,
      uppercase: true,
      divider: true,
    },
    education: {
      label: "Education",
      fontSize: 16,
      uppercase: true,
      divider: true,
    },
    skills: {
      label: "Skills",
      fontSize: 16,
      uppercase: true,
      divider: true,
    },
    projects: {
      label: "Projects",
      fontSize: 16,
      uppercase: true,
      divider: true,
    },
    certifications: {
      label: "Certifications",
      fontSize: 16,
      uppercase: true,
      divider: true,
    },
    achievements: {
      label: "Achievements",
      fontSize: 16,
      uppercase: true,
      divider: true,
    },
    languages: {
      label: "Languages",
      fontSize: 16,
      uppercase: true,
      divider: true,
    },
    interests: {
      label: "Interests",
      fontSize: 16,
      uppercase: true,
      divider: true,
    },
  },
  data: {
    personal: {
      fullName: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      website: "",
    },
    summary: "",
    experiences: [],
    education: [],
    skillsText: "",
    projects: [],
    certifications: [],
    achievements: [],
    languages: [],
    interests: "",
  },
};

const ResumeContext = createContext(null);

export const ResumeProvider = ({ children }) => {
  const [state, setState] = useState(defaultState);
  const [saving, setSaving] = useState(false);

  // Load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState((prev) => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      console.error("Failed to load resume data", e);
    }
  }, []);

  // Save
  useEffect(() => {
    if (!state) return;
    setSaving(true);
    const timeout = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.error("Failed to save resume data", e);
      } finally {
        setSaving(false);
      }
    }, 300);
    return () => clearTimeout(timeout);
  }, [state]);

  // Helpers
  const updateData = (updater) =>
    setState((prev) => ({ ...prev, data: updater(prev.data) }));

  const setTemplate = (template) =>
    setState((prev) => ({ ...prev, template }));

  const setTheme = (partial) =>
    setState((prev) => ({ ...prev, theme: { ...prev.theme, ...partial } }));

  const toggleSection = (sectionId) =>
    setState((prev) => ({
      ...prev,
      enabledSections: {
        ...prev.enabledSections,
        [sectionId]: !prev.enabledSections[sectionId],
      },
    }));

  const updateSectionSettings = (sectionId, partial) =>
    setState((prev) => ({
      ...prev,
      sectionSettings: {
        ...prev.sectionSettings,
        [sectionId]: {
          ...prev.sectionSettings[sectionId],
          ...partial,
        },
      },
    }));

  const moveSection = (sectionId, direction) =>
    setState((prev) => {
      const arr = [...prev.sectionOrder];
      const index = arr.indexOf(sectionId);
      if (index === -1) return prev;
      const targetIndex = direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= arr.length) return prev;
      const [removed] = arr.splice(index, 1);
      arr.splice(targetIndex, 0, removed);
      return { ...prev, sectionOrder: arr };
    });

  const addListItem = (key, emptyFactory) =>
    updateData((data) => ({
      ...data,
      [key]: [...data[key], { id: Date.now().toString() + Math.random(), ...emptyFactory() }],
    }));

  const updateListItem = (key, id, partial) =>
    updateData((data) => ({
      ...data,
      [key]: data[key].map((item) =>
        item.id === id ? { ...item, ...partial } : item
      ),
    }));

  const removeListItem = (key, id) =>
    updateData((data) => ({
      ...data,
      [key]: data[key].filter((item) => item.id !== id),
    }));

  const moveListItem = (key, id, direction) =>
    updateData((data) => {
      const list = [...data[key]];
      const index = list.findIndex((i) => i.id === id);
      if (index === -1) return data;
      const targetIndex = direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= list.length) return data;
      const [removed] = list.splice(index, 1);
      list.splice(targetIndex, 0, removed);
      return { ...data, [key]: list };
    });

  const resetAll = () => {
    if (!window.confirm("Clear all resume data and settings?")) return;
    setState(defaultState);
    localStorage.removeItem(STORAGE_KEY);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "resume-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        setState((prev) => ({ ...prev, ...parsed }));
      } catch (err) {
        alert("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };

  const value = {
    state,
    setState,
    saving,
    updateData,
    setTemplate,
    setTheme,
    toggleSection,
    updateSectionSettings,
    moveSection,
    addListItem,
    updateListItem,
    removeListItem,
    moveListItem,
    resetAll,
    exportJson,
    importJson,
  };

  return (
    <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
  );
};

export const useResume = () => useContext(ResumeContext);
