import React from "react";
import EditorSidebar from "../components/EditorSidebar";
import ResumePreview from "../components/ResumePreview";

const EditorPage = () => {
  return (
    <div className="rb-container">
      <EditorSidebar />
      <ResumePreview />
    </div>
  );
};

export default EditorPage;
