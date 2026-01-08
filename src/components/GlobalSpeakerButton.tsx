"use client";
import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import SpeakerButton from "./SpeakerButton";

// Utility to get all visible text from the main content area
function getMainContentText() {
  // You may want to adjust this selector to match your layout
  const main = document.querySelector("main");
  if (!main) return "";
  // Remove script/style tags and hidden elements
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, null);
  let text = "";
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement && node.parentElement.offsetParent !== null) {
      text += node.textContent + " ";
    }
  }
  return text.trim();
}

const GlobalSpeakerButton: React.FC = () => {
  const { language } = useLanguage();
  const [text, setText] = React.useState("");

  const handlePrepareText = () => {
    setText(getMainContentText());
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 32,
        right: 32,
        zIndex: 1000,
        boxShadow: "0 4px 24px 0 rgba(0,0,0,0.15)",
      }}
    >
      <SpeakerButton
        text={text}
        lang={language}
        className="p-4 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 shadow-2xl hover:scale-110 transition-all duration-200 flex items-center justify-center group"
        // Prepare text just before speaking
        onMouseEnter={handlePrepareText}
        onClick={handlePrepareText}
      />
    </div>
  );
};

export default GlobalSpeakerButton;
