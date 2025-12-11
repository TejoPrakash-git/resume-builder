import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const ResumeContext = createContext(null);

// Helpers
const uid = () => Math.random().toString(36).slice(2, 10);
const STORAGE_KEY = "resumeBuilder:v1";

// Default state (single source of truth)
const defaultState = {
  template: "modern",
  theme: {
    colorScheme: "blue",
    bodyFontSize: 14,
    fontFamily: "Inter",
    textColor: "#111827",
  },
  enabledSections: {
    personal: true,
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
    "personal",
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
    personal: {
      label: "Personal",
      fontSize: 28,
      fontFamily: "Inter",
      color: "#0f172a",
      uppercase: false,
      divider: false,
    },
    summary: {
      label: "Summary",
      fontSize: 16,
      fontFamily: "Inter",
      color: "#1e293b",
      uppercase: true,
      divider: true,
    },
    experience: {
      label: "Experience",
      fontSize: 16,
      fontFamily: "Inter",
      color: "#1e293b",
      uppercase: true,
      divider: true,
    },
    education: {
      label: "Education",
      fontSize: 16,
      fontFamily: "Inter",
      color: "#1e293b",
      uppercase: true,
      divider: true,
    },
    skills: {
      label: "Skills",
      fontSize: 16,
      fontFamily: "Inter",
      color: "#1e293b",
      uppercase: true,
      divider: true,
    },
    projects: {
      label: "Projects",
      fontSize: 16,
      fontFamily: "Inter",
      color: "#1e293b",
      uppercase: true,
      divider: true,
    },
    certifications: {
      label: "Certifications",
      fontSize: 16,
      fontFamily: "Inter",
      color: "#1e293b",
      uppercase: true,
      divider: true,
    },
    achievements: {
      label: "Achievements",
      fontSize: 16,
      fontFamily: "Inter",
      color: "#1e293b",
      uppercase: true,
      divider: true,
    },
    languages: {
      label: "Languages",
      fontSize: 16,
      fontFamily: "Inter",
      color: "#1e293b",
      uppercase: true,
      divider: true,
    },
    interests: {
      label: "Interests",
      fontSize: 16,
      fontFamily: "Inter",
      color: "#1e293b",
      uppercase: true,
      divider: true,
    },
  },
  // Content data
  data: {
    personal: {
      fullName: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      github: "",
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
  // Custom sections (created by user)
  customSections: [],
};

export function ResumeProvider({ children }) {
  // initialize from localStorage where possible
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // shallow merge to keep defaults for missing keys
        return {
          ...defaultState,
          ...parsed,
          theme: { ...defaultState.theme, ...(parsed.theme || {}) },
          enabledSections: { ...defaultState.enabledSections, ...(parsed.enabledSections || {}) },
          sectionOrder: parsed.sectionOrder || defaultState.sectionOrder,
          sectionSettings: { ...defaultState.sectionSettings, ...(parsed.sectionSettings || {}) },
          data: { ...defaultState.data, ...(parsed.data || {}) },
          customSections: parsed.customSections || [],
        };
      }
    } catch (e) {
      // ignore parse errors and use defaults
    }
    return defaultState;
  });

  const [saving, setSaving] = useState(false);

  // persist to localStorage (debounced)
  useEffect(() => {
    setSaving(true);
    const t = setTimeout(() => {
      try {
        const payload = JSON.stringify(state);
        localStorage.setItem(STORAGE_KEY, payload);
      } catch (e) {
        // ignore storage errors
        // console.error("ResumeContext save error", e);
      } finally {
        setSaving(false);
      }
    }, 250);
    return () => clearTimeout(t);
  }, [state]);

  // -------- Mutators / helpers exposed to components --------

  const setTemplate = (tpl) => setState((s) => ({ ...s, template: tpl }));

  const setTheme = (partial) =>
    setState((s) => ({ ...s, theme: { ...s.theme, ...partial } }));

  const toggleSection = (key) =>
    setState((s) => ({
      ...s,
      enabledSections: { ...s.enabledSections, [key]: !s.enabledSections[key] },
    }));

  const updateSectionSettings = (key, partial) =>
    setState((s) => ({
      ...s,
      sectionSettings: {
        ...s.sectionSettings,
        [key]: { ...s.sectionSettings[key], ...partial },
      },
    }));

  const moveSection = (key, direction) =>
    setState((s) => {
      const idx = s.sectionOrder.indexOf(key);
      if (idx === -1) return s;
      const next = [...s.sectionOrder];
      const swapWith = direction === "up" ? idx - 1 : idx + 1;
      if (swapWith < 0 || swapWith >= next.length) return s;
      [next[idx], next[swapWith]] = [next[swapWith], next[idx]];
      return { ...s, sectionOrder: next };
    });

  // updateData accepts either function(prevData)=>newData or an object replacement
  const updateData = (updater) =>
    setState((s) => {
      const nextData = typeof updater === "function" ? updater(s.data) : updater;
      return { ...s, data: nextData };
    });

  const addListItem = (section, factory) =>
    setState((s) => ({
      ...s,
      data: {
        ...s.data,
        [section]: [...(s.data[section] || []), { id: uid(), ...(factory ? factory() : {}) }],
      },
    }));

  const updateListItem = (section, id, partial) =>
    setState((s) => ({
      ...s,
      data: {
        ...s.data,
        [section]: (s.data[section] || []).map((it) => (it.id === id ? { ...it, ...partial } : it)),
      },
    }));

  const removeListItem = (section, id) =>
    setState((s) => ({
      ...s,
      data: { ...s.data, [section]: (s.data[section] || []).filter((it) => it.id !== id) },
    }));

  const moveListItem = (section, id, direction) =>
    setState((s) => {
      const arr = [...(s.data[section] || [])];
      const idx = arr.findIndex((it) => it.id === id);
      if (idx === -1) return s;
      const swapWith = direction === "up" ? idx - 1 : idx + 1;
      if (swapWith < 0 || swapWith >= arr.length) return s;
      [arr[idx], arr[swapWith]] = [arr[swapWith], arr[idx]];
      return { ...s, data: { ...s.data, [section]: arr } };
    });

  const resetAll = (ask = true) => {
    if (ask) {
      // Confirm only when explicitly asked (prevents accidental resets if called programmatically)
      // Use window.confirm only in browser env
      try {
        if (!window.confirm("Clear all resume data and settings?")) return;
      } catch (_) {}
    }
    setState(defaultState);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  };

  // -------- Custom sections CRUD --------
  // Each custom section: { id, enabled, label, settings: {...}, items: [...] }
  const addCustomSection = () =>
    setState((s) => ({
      ...s,
      customSections: [
        ...(s.customSections || []),
        {
          id: uid(),
          enabled: true,
          label: "Custom Section",
          settings: {
            label: "Custom Section",
            fontSize: 18,
            fontFamily: "Inter",
            color: "#111827",
            uppercase: false,
            divider: true,
            bodyFontSize: 14,
            bodyColor: "#111827",
          },
          items: [],
        },
      ],
    }));

  const updateCustomSection = (id, partial) =>
    setState((s) => ({
      ...s,
      customSections: (s.customSections || []).map((sec) => (sec.id === id ? { ...sec, ...partial } : sec)),
    }));

  const removeCustomSection = (id) =>
    setState((s) => ({ ...s, customSections: (s.customSections || []).filter((sec) => sec.id !== id) }));

  const addCustomItem = (sectionId) =>
    setState((s) => ({
      ...s,
      customSections: (s.customSections || []).map((sec) =>
        sec.id === sectionId
          ? { ...sec, items: [...(sec.items || []), { id: uid(), title: "", subtitle: "", link: "", date: "", details: "" }] }
          : sec
      ),
    }));

  const updateCustomItem = (sectionId, itemId, partial) =>
    setState((s) => ({
      ...s,
      customSections: (s.customSections || []).map((sec) =>
        sec.id === sectionId
          ? { ...sec, items: (sec.items || []).map((it) => (it.id === itemId ? { ...it, ...partial } : it)) }
          : sec
      ),
    }));

  const removeCustomItem = (sectionId, itemId) =>
    setState((s) => ({
      ...s,
      customSections: (s.customSections || []).map((sec) =>
        sec.id === sectionId ? { ...sec, items: (sec.items || []).filter((it) => it.id !== itemId) } : sec
      ),
    }));

  // -------- Import / Export --------
  const exportJson = () => {
    try {
      const payload = JSON.stringify(state, null, 2);
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "resume-data.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch (_) {
      // noop
    }
  };

  const importJson = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        // Merge carefully to avoid losing default structure
        setState((s) => ({
          ...defaultState,
          ...parsed,
          theme: { ...defaultState.theme, ...(parsed.theme || s.theme || {}) },
          enabledSections: { ...defaultState.enabledSections, ...(parsed.enabledSections || s.enabledSections || {}) },
          sectionOrder: parsed.sectionOrder || s.sectionOrder || defaultState.sectionOrder,
          sectionSettings: { ...defaultState.sectionSettings, ...(parsed.sectionSettings || s.sectionSettings || {}) },
          data: { ...defaultState.data, ...(parsed.data || s.data || {}) },
          customSections: parsed.customSections || s.customSections || [],
        }));
      } catch (err) {
        // invalid JSON - ignore or alert
        try {
          window.alert("Invalid JSON file for import.");
        } catch (_) {}
      }
    };
    reader.readAsText(file);
  };

  const value = useMemo(
    () => ({
      state,
      saving,
      setTemplate,
      setTheme,
      toggleSection,
      updateSectionSettings,
      moveSection,
      updateData,
      addListItem,
      updateListItem,
      removeListItem,
      moveListItem,
      resetAll,
      exportJson,
      importJson,
      addCustomSection,
      updateCustomSection,
      removeCustomSection,
      addCustomItem,
      updateCustomItem,
      removeCustomItem,
    }),
    [state, saving]
  );

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error("useResume must be used within a ResumeProvider");
  return ctx;
}
