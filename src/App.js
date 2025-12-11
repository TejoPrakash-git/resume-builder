import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import TemplateSelectionPage from "./pages/TemplateSelection";
import EditorPage from "./pages/EditorPage";

const App = () => {
  return (
    <div className="rb-app">
      <Routes>
        <Route path="/" element={<TemplateSelectionPage />} />
        <Route path="/editor" element={<EditorPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default App;
