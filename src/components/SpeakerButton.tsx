"use client";
import React from "react";

interface SpeakerButtonProps {
  text: string;
  lang?: string; // e.g. 'en', 'hi', 'ur', etc.
  className?: string;
}

const langMap: Record<string, string> = {
  English: "en-US",
  Hindi: "hi-IN",
  Urdu: "ur-IN",
  Punjabi: "pa-IN",
  Dogri: "doi-IN",
  Kashmiri: "ks-IN",
};


export const SpeakerButton: React.FC<SpeakerButtonProps> = ({ text, lang = "English", className }) => {
  const handleSpeak = () => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = langMap[lang] || "en-US";
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <button
      type="button"
      aria-label="Listen to text"
      onClick={handleSpeak}
      className={
        className ||
        "ml-2 p-2 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg hover:scale-110 transition-all duration-200 flex items-center justify-center group"
      }
      style={{ verticalAlign: "middle" }}
    >
      {/* Modern Speaker Icon (filled, animated) */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-black group-hover:text-yellow-300 transition-colors duration-200">
        <path d="M9 7.828V16.17a1 1 0 0 1-1.707.707L3.586 13H2a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h1.586l3.707-3.879A1 1 0 0 1 9 7.828zm7.293 1.293a1 1 0 0 1 1.414 1.415A5.978 5.978 0 0 1 18 12c0 1.306-.418 2.512-1.293 3.464a1 1 0 1 1-1.414-1.415A3.978 3.978 0 0 0 16 12c0-.884-.289-1.707-.707-2.293a1 1 0 0 1 1.414-1.415zm2.828-2.829a1 1 0 0 1 1.415 1.415A9.969 9.969 0 0 1 22 12c0 2.21-.721 4.254-2.464 5.879a1 1 0 1 1-1.415-1.415A7.969 7.969 0 0 0 20 12c0-1.768-.574-3.414-1.879-4.707a1 1 0 0 1 1.415-1.415z" />
      </svg>
    </button>
  );
};

export default SpeakerButton;
