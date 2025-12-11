import React from "react";
import { useResume } from "../../context/ResumeContext";

const ModernTemplate = () => {
  const { state } = useResume();
  const { data, enabledSections, sectionOrder, sectionSettings, theme } = state;

  // helper: parse skills string to array
  const skillsArray = (data.skillsText || "")
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const safe = (val, fallback) => (typeof val === "undefined" || val === null ? fallback : val);

  // Sample placeholders used when content is empty
  const SAMPLE = {
    summary:
      "Experienced software engineer with a strong background in building scalable web applications. Skilled in JavaScript, React, Node.js, and building developer-friendly UIs. Passionate about delivering clean, maintainable code and improving user experience.",
    experience: {
      company: "Example Corp",
      role: "Senior Software Engineer",
      startDate: "Jan 2021",
      endDate: "Present",
      location: "City, Country",
      details:
        "• Led a team to build a customer-facing web app that improved retention by 18%.\n• Implemented a reusable component library and improved developer productivity.\n• Improved performance and decreased initial load time by 30%.",
    },
    education: {
      school: "University of Example",
      degree: "Bachelor of Technology",
      field: "Computer Science",
      startYear: "2016",
      endYear: "2020",
      details: "Graduated with honors. Relevant coursework: Data Structures, Web Development.",
    },
    project: {
      name: "Awesome Project",
      link: "https://github.com/you/awesome",
      details: "• Built REST APIs and front-end; deployed on cloud platform. • Implements OAuth2 authentication.",
    },
    skills: ["JavaScript", "React", "Node.js", "CSS", "Testing"],
  };

  // Render header/title for any section using sectionSettings
  const renderHeaderTitle = (id) => {
    const cfg = sectionSettings?.[id] || {};
    const text = safe(cfg.label, id).toUpperCase && cfg.uppercase ? safe(cfg.label, id).toUpperCase() : safe(cfg.label, id);
    const style = {
      fontSize: cfg.fontSize ? `${cfg.fontSize}px` : undefined,
      fontFamily: cfg.fontFamily || undefined,
      color: cfg.color || undefined,
      textTransform: cfg.uppercase ? "uppercase" : "none",
      borderBottom: cfg.divider ? "2px solid #e2e8f0" : "none",
      paddingBottom: cfg.divider ? 8 : 0,
      marginBottom: 16,
      marginTop: 0,
    };
    return (
      <h2 className="section-title" style={style}>
        {text}
      </h2>
    );
  };

  // Core sections to always show in preview:
  const coreAlwaysShow = ["summary", "experience", "education", "skills", "projects"];

  // Determine whether to render a section (core: always render; optional: only if enabled and has content)
  const nonEmptySection = (id) => {
    if (coreAlwaysShow.includes(id)) return true;
    if (!enabledSections?.[id]) return false;
    switch (id) {
      case "certifications":
        return (data.certifications || []).length > 0;
      case "achievements":
        return (data.achievements || []).length > 0;
      case "languages":
        return (data.languages || []).length > 0;
      case "interests":
        return !!String(data.interests || "").trim();
      default:
        return false;
    }
  };

  const renderSection = (id) => {
    if (!enabledSections?.[id]) return null;
    if (!nonEmptySection(id)) return null;

    switch (id) {
      case "summary": {
        const text = String(data.summary || "").trim() || SAMPLE.summary;
        return (
          <section key={id}>
            {renderHeaderTitle(id)}
            <p>{text}</p>
          </section>
        );
      }

      case "experience": {
        const list = (data.experiences || []).length ? data.experiences : [{ id: "__sample_exp__", ...SAMPLE.experience }];
        return (
          <section key={id}>
            {renderHeaderTitle(id)}
            {list.map((exp) => {
              const lines = (exp.details || "")
                .split("\n")
                .map((l) => l.trim())
                .filter(Boolean);
              return (
                <div key={exp.id} className="item">
                  <div className="item-header">
                    <div>
                      <h3 className="item-title">{exp.role || SAMPLE.experience.role}</h3>
                      <div className="item-subtitle">{exp.company || SAMPLE.experience.company}</div>
                    </div>
                    <div className="item-date">
                      {(exp.startDate || SAMPLE.experience.startDate) + " – " + (exp.endDate || SAMPLE.experience.endDate)}
                      <br />
                      {exp.location || SAMPLE.experience.location}
                    </div>
                  </div>
                  {lines.length > 0 && (
                    <ul>
                      {lines.map((line, i) => (
                        <li key={i}>{line.replace(/^•\s*/, "")}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </section>
        );
      }

      case "education": {
        const list = (data.education || []).length ? data.education : [{ id: "__sample_edu__", ...SAMPLE.education }];
        return (
          <section key={id}>
            {renderHeaderTitle(id)}
            {list.map((edu) => {
              const lines = (edu.details || "")
                .split("\n")
                .map((l) => l.trim())
                .filter(Boolean);
              return (
                <div key={edu.id} className="item">
                  <div className="item-header">
                    <div>
                      <h3 className="item-title">{edu.degree || SAMPLE.education.degree}</h3>
                      <div className="item-subtitle">{edu.school || SAMPLE.education.school}</div>
                    </div>
                    <div className="item-date">
                      {(edu.startYear || SAMPLE.education.startYear) + " – " + (edu.endYear || SAMPLE.education.endYear)}
                      <br />
                      {edu.field || SAMPLE.education.field}
                    </div>
                  </div>
                  {lines.length > 0 && (
                    <ul>
                      {lines.map((line, i) => (
                        <li key={i}>{line.replace(/^•\s*/, "")}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </section>
        );
      }

      case "skills": {
        const list = skillsArray.length ? skillsArray : SAMPLE.skills;
        return (
          <section key={id}>
            {renderHeaderTitle(id)}
            <ul className="tag-list">
              {list.map((skill, i) => (
                <li key={i} className="tag">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        );
      }

      case "projects": {
        const list = (data.projects || []).length ? data.projects : [{ id: "__sample_proj__", ...SAMPLE.project }];
        return (
          <section key={id}>
            {renderHeaderTitle(id)}
            {list.map((proj) => {
              const lines = (proj.details || "")
                .split("\n")
                .map((l) => l.trim())
                .filter(Boolean);
              return (
                <div key={proj.id} className="item">
                  <div className="item-header">
                    <div>
                      <h3 className="item-title">{proj.name || SAMPLE.project.name}</h3>
                      {proj.link || SAMPLE.project.link ? <div className="item-subtitle">{proj.link || SAMPLE.project.link}</div> : null}
                    </div>
                  </div>
                  {lines.length > 0 && (
                    <ul>
                      {lines.map((line, i) => (
                        <li key={i}>{line.replace(/^•\s*/, "")}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </section>
        );
      }

      case "certifications":
        return (data.certifications || []).length ? (
          <section key={id}>
            {renderHeaderTitle(id)}
            {data.certifications.map((c) => (
              <div key={c.id} className="item">
                <div className="item-header">
                  <div>
                    <h3 className="item-title">{c.name || "Certification Name"}</h3>
                    <div className="item-subtitle">{c.issuer || "Issuer"}</div>
                  </div>
                  <div className="item-date">{c.date || "Year"}</div>
                </div>
                {c.details && (
                  <ul>
                    {c.details.split("\n").map((line, i) => (
                      <li key={i}>{line.replace(/^•\s*/, "")}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ) : null;

      case "achievements":
        return (data.achievements || []).length ? (
          <section key={id}>
            {renderHeaderTitle(id)}
            {data.achievements.map((a) => (
              <div key={a.id} className="item">
                <div className="item-header">
                  <div>
                    <h3 className="item-title">{a.title || "Achievement Title"}</h3>
                  </div>
                  <div className="item-date">{a.year || "Year"}</div>
                </div>
                {a.details && (
                  <ul>
                    {a.details.split("\n").map((line, i) => (
                      <li key={i}>{line.replace(/^•\s*/, "")}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ) : null;

      case "languages":
        return (data.languages || []).length ? (
          <section key={id}>
            {renderHeaderTitle(id)}
            <ul>
              {data.languages.map((l) => (
                <li key={l.id}>
                  {l.name || "Language"}
                  {l.level ? ` – ${l.level}` : ""}
                </li>
              ))}
            </ul>
          </section>
        ) : null;

      case "interests":
        return !!String(data.interests || "").trim() ? (
          <section key={id}>
            {renderHeaderTitle(id)}
            <p>{data.interests}</p>
          </section>
        ) : null;

      default:
        return null;
    }
  };

  // PERSONAL header styling: use sectionSettings.personal to style name/title/contact
  const personalCfg = sectionSettings?.personal || {};
  const nameStyle = {
    fontSize: personalCfg.fontSize ? `${personalCfg.fontSize}px` : undefined,
    fontFamily: personalCfg.fontFamily || undefined,
    color: personalCfg.color || undefined,
    textTransform: personalCfg.uppercase ? "uppercase" : "none",
    margin: 0,
    lineHeight: 1,
  };
  const roleStyle = {
    fontSize: Math.max(12, (personalCfg.fontSize || 28) / 2.2) + "px",
    color: theme?.bodyColor || "#2563eb",
    fontWeight: 600,
    marginTop: 8,
    textTransform: "none",
    fontFamily: theme?.fontFamily || undefined,
  };

  // Accent color from theme or default
  const accent =
    theme?.colorScheme === "teal"
      ? "#0d9488"
      : theme?.colorScheme === "gray"
      ? "#4b5563"
      : theme?.colorScheme === "burgundy"
      ? "#b91c1c"
      : "#2563eb";

  return (
    <div className="rb-resume-paper template-modern" style={{ fontFamily: theme?.fontFamily || undefined }}>
      <header className="modern-header" style={{ borderBottomColor: accent }}>
        <h1 className="name" style={nameStyle}>
          {data.personal.fullName || "Your Name"}
        </h1>
        <p className="role" style={roleStyle}>
          {data.personal.title || "Your Professional Title"}
        </p>
        <div className="contact" style={{ color: sectionSettings?.personal?.color || undefined }}>
          <span>{data.personal.email || "you@example.com"}</span>
          <span>{data.personal.phone || "+91 00000 00000"}</span>
          <span>{data.personal.location || "City, Country"}</span>
          {data.personal.website && <span>{data.personal.website}</span>}
        </div>
        {personalCfg.divider && <div style={{ height: 6 }} />}
      </header>

      <div className="modern-grid">
        <div>
          {sectionOrder
            .filter((id) => ["summary", "experience", "education", "projects"].includes(id))
            .map(renderSection)}
        </div>

        <aside>
          {sectionOrder
            .filter((id) => ["skills", "certifications", "achievements", "languages", "interests"].includes(id))
            .map(renderSection)}
        </aside>
      </div>
    </div>
  );
};

export default ModernTemplate;
