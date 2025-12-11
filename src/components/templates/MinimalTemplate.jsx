import React from "react";
import { useResume } from "../../context/ResumeContext";

const MinimalTemplate = () => {
  const { state } = useResume();
  const { data, enabledSections, sectionOrder, sectionSettings, theme } = state;

  const skillsArray = (data.skillsText || "")
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const SAMPLE = {
    summary:
      "Skilled developer experienced in building modern web applications and APIs. Focused on delivering stable, testable, and maintainable code.",
    experience: {
      company: "Example Inc",
      role: "Software Engineer",
      startDate: "2020",
      endDate: "Present",
      location: "City, Country",
      details: "• Built several web services and components.\n• Improved monitoring and reduced errors.",
    },
    education: {
      school: "Institute of Example",
      degree: "B.Tech",
      field: "Computer Science",
      startYear: "2015",
      endYear: "2019",
      details: "Relevant coursework: Systems, Networking.",
    },
    project: {
      name: "Minimal App",
      link: "https://github.com/you/minimal",
      details: "• Implemented REST endpoints. • Setup CI pipeline.",
    },
    skills: ["JavaScript", "React", "APIs"],
  };

  const coreAlwaysShow = ["summary", "experience", "education", "skills", "projects"];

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

  const renderHeaderTitle = (id) => {
    const cfg = sectionSettings?.[id] || {};
    const text = cfg.uppercase ? (cfg.label || id).toUpperCase() : cfg.label || id;
    const style = {
      fontSize: cfg.fontSize ? `${cfg.fontSize}px` : undefined,
      fontFamily: cfg.fontFamily || undefined,
      color: cfg.color || undefined,
      textTransform: cfg.uppercase ? "uppercase" : "none",
      borderBottom: cfg.divider ? "1px solid #eaeaea" : "none",
      paddingBottom: cfg.divider ? 6 : 0,
      marginBottom: 12,
      marginTop: 0,
    };
    return (
      <h2 className="section-title" style={style}>
        {text}
      </h2>
    );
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
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <div>
                      <div className="item-title" style={{ fontWeight: 700 }}>{exp.role || SAMPLE.experience.role}</div>
                      <div className="item-subtitle">{exp.company || SAMPLE.experience.company}</div>
                    </div>
                    <div className="item-date">{(exp.startDate || SAMPLE.experience.startDate) + " – " + (exp.endDate || SAMPLE.experience.endDate)}</div>
                  </div>
                  {lines.length > 0 && (
                    <ul>
                      {lines.map((l, i) => <li key={i}>{l.replace(/^•\s*/, "")}</li>)}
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
              const lines = (edu.details || "").split("\n").map((l) => l.trim()).filter(Boolean);
              return (
                <div key={edu.id} className="item">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <div>
                      <div className="item-title" style={{ fontWeight: 700 }}>{edu.degree || SAMPLE.education.degree}</div>
                      <div className="item-subtitle">{edu.school || SAMPLE.education.school}</div>
                    </div>
                    <div className="item-date">{(edu.startYear || SAMPLE.education.startYear) + " – " + (edu.endYear || SAMPLE.education.endYear)}</div>
                  </div>
                  {lines.length > 0 && <ul>{lines.map((l, i) => <li key={i}>{l.replace(/^•\s*/, "")}</li>)}</ul>}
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
            <div className="section-content">
              <div className="skills-text">{list.join(" • ")}</div>
            </div>
          </section>
        );
      }

      case "projects": {
        const list = (data.projects || []).length ? data.projects : [{ id: "__sample_proj__", ...SAMPLE.project }];
        return (
          <section key={id}>
            {renderHeaderTitle(id)}
            {list.map((p) => {
              const lines = (p.details || "").split("\n").map((l) => l.trim()).filter(Boolean);
              return (
                <div key={p.id} className="item">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <div>
                      <div className="item-title" style={{ fontWeight: 700 }}>{p.name || SAMPLE.project.name}</div>
                      {p.link && <div className="item-subtitle">{p.link}</div>}
                    </div>
                  </div>
                  {lines.length > 0 && <ul>{lines.map((l, i) => <li key={i}>{l.replace(/^•\s*/, "")}</li>)}</ul>}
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
            {data.certifications.map((c) => <div key={c.id} className="item"><div className="item-title" style={{ fontWeight: 700 }}>{c.name}</div></div>)}
          </section>
        ) : null;

      case "achievements":
        return (data.achievements || []).length ? (
          <section key={id}>
            {renderHeaderTitle(id)}
            {data.achievements.map((a) => <div key={a.id} className="item"><div className="item-title" style={{ fontWeight: 700 }}>{a.title}</div></div>)}
          </section>
        ) : null;

      case "languages":
        return (data.languages || []).length ? (
          <section key={id}>
            {renderHeaderTitle(id)}
            <ul>{data.languages.map((l) => <li key={l.id}>{l.name}{l.level ? ` – ${l.level}` : ""}</li>)}</ul>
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

  // Personal styling
  const personalCfg = sectionSettings?.personal || {};
  const nameStyle = {
    fontSize: personalCfg.fontSize ? `${personalCfg.fontSize}px` : undefined,
    fontFamily: personalCfg.fontFamily || undefined,
    color: personalCfg.color || undefined,
    textTransform: personalCfg.uppercase ? "uppercase" : "none",
    margin: 0,
  };

  return (
    <div className="rb-resume-paper template-minimal" style={{ fontFamily: theme?.fontFamily || undefined }}>
      <header className="minimal-header">
        <h1 className="name" style={nameStyle}>{data.personal.fullName || "Your Name"}</h1>
        <div className="role">{data.personal.title || "Your Professional Title"}</div>
        <div className="contact">{data.personal.email || "you@example.com"} · {data.personal.phone || "+91 00000 00000"} · {data.personal.location || "City, Country"}</div>
      </header>

      <main>
        {sectionOrder
          .filter((id) => ["summary", "experience", "education", "projects", "skills", "certifications", "achievements", "languages", "interests"].includes(id))
          .map(renderSection)}
      </main>
    </div>
  );
};

export default MinimalTemplate;
