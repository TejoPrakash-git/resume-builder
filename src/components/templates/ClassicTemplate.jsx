import React from "react";
import { useResume } from "../../context/ResumeContext";

const ClassicTemplate = () => {
  const { state } = useResume();
  const { data, enabledSections, sectionOrder, sectionSettings, theme } = state;

  const skillsArray = (data.skillsText || "")
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const SAMPLE = {
    summary:
      "Experienced professional with solid background in building reliable systems and delivering quality software. Strong collaborator with a focus on maintainable architecture and pragmatic solutions.",
    experience: {
      company: "Example Corp",
      role: "Senior Software Engineer",
      startDate: "Jan 2021",
      endDate: "Present",
      location: "City, Country",
      details:
        "• Led cross-functional teams to deliver product features.\n• Improved system performance and reduced costs.\n• Mentored junior engineers.",
    },
    education: {
      school: "University of Example",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startYear: "2016",
      endYear: "2020",
      details: "Graduated with merit. Coursework: Algorithms, Databases, Web Systems.",
    },
    project: {
      name: "Classic App",
      link: "https://github.com/you/classic",
      details: "• Designed backend APIs and integrations. • Automated CI/CD pipeline.",
    },
    skills: ["JavaScript", "React", "Node.js", "SQL"],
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
      borderBottom: cfg.divider ? "1px solid #ccc" : "none",
      paddingBottom: cfg.divider ? 8 : 0,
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
                  <div className="item-header">
                    <div>
                      <div className="item-title" style={{ fontWeight: 700 }}>{exp.role || SAMPLE.experience.role}</div>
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
                      <div className="item-title" style={{ fontWeight: 700 }}>{edu.degree || SAMPLE.education.degree}</div>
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
            <ul>
              {list.map((s, i) => (
                <li key={i}>{s}</li>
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
            {list.map((p) => {
              const lines = (p.details || "")
                .split("\n")
                .map((l) => l.trim())
                .filter(Boolean);
              return (
                <div key={p.id} className="item">
                  <div className="item-header">
                    <div>
                      <div className="item-title" style={{ fontWeight: 700 }}>{p.name || SAMPLE.project.name}</div>
                      {p.link && <div className="item-subtitle">{p.link}</div>}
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
                    <div className="item-title" style={{ fontWeight: 700 }}>{c.name || "Certification"}</div>
                    <div className="item-subtitle">{c.issuer || "Issuer"}</div>
                  </div>
                  <div className="item-date">{c.date || "Year"}</div>
                </div>
                {c.details && (
                  <ul>
                    {c.details.split("\n").map((line, i) => <li key={i}>{line.replace(/^•\s*/, "")}</li>)}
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
                    <div className="item-title" style={{ fontWeight: 700 }}>{a.title || "Achievement"}</div>
                  </div>
                  <div className="item-date">{a.year || "Year"}</div>
                </div>
                {a.details && <ul>{a.details.split("\n").map((line, i) => <li key={i}>{line.replace(/^•\s*/, "")}</li>)}</ul>}
              </div>
            ))}
          </section>
        ) : null;

      case "languages":
        return (data.languages || []).length ? (
          <section key={id}>
            {renderHeaderTitle(id)}
            <ul>
              {data.languages.map((l) => <li key={l.id}>{l.name}{l.level ? ` – ${l.level}` : ""}</li>)}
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

  // Personal header style
  const personalCfg = sectionSettings?.personal || {};
  const nameStyle = {
    fontSize: personalCfg.fontSize ? `${personalCfg.fontSize}px` : undefined,
    fontFamily: personalCfg.fontFamily || undefined,
    color: personalCfg.color || undefined,
    textTransform: personalCfg.uppercase ? "uppercase" : "none",
    margin: 0,
  };

  return (
    <div className="rb-resume-paper template-classic" style={{ fontFamily: theme?.fontFamily || undefined }}>
      <header className="classic-header">
        <h1 className="name" style={nameStyle}>
          {data.personal.fullName || "Your Name"}
        </h1>
        <p className="role">{data.personal.title || "Your Professional Title"}</p>
        <div className="contact">
          <span>{data.personal.email || "you@example.com"}</span>
          <span>{data.personal.phone || "+91 00000 00000"}</span>
          <span>{data.personal.location || "City, Country"}</span>
        </div>
      </header>

      <main>
        {sectionOrder
          .filter((id) => ["summary", "experience", "education", "projects", "skills", "certifications", "achievements", "languages", "interests"].includes(id))
          .map(renderSection)}
      </main>
    </div>
  );
};

export default ClassicTemplate;
