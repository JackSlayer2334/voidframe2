"use client";

import { useState, useEffect, useRef } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function ChatbotPage() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I am the MDONER AI assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const chatRef = useRef(null);

  const suggestions = [
    "How do I upload a DPR? , give answer in mizo ",
    "Explain the completeness check.",
    "How do I track project status?",
    "What are risk indicators?",
    "Admin steps to approve DPR.",
  ];

  // Auto-scroll on message change
  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isStreaming]);

  // Send message
  const sendMessage = async (text) => {
    const finalText = text || input;
    if (!finalText.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: finalText }]);
    setInput("");

    // Empty bot bubble for response
    setMessages((prev) => [...prev, { sender: "bot", text: "" }]);
    setIsStreaming(true);

    const res = await fetch("http://127.0.0.1:8000/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: finalText }),
    });

    const data = await res.json();
    const formatted = data.answer || "No response from server.";

    setMessages((prev) => {
      const updated = [...prev];
      updated[updated.length - 1].text = formatted;
      return updated;
    });

    setIsStreaming(false);
  };

  // Text-to-Speech using Azure Speech (client requests a short-lived token from server)
  const speak = async (text) => {
    if (!text || isSpeaking) return;
    try {
      setIsSpeaking(true);
      const tokenRes = await fetch("/api/azure/speech-token");
      const tokenData = await tokenRes.json();
      if (!tokenRes.ok)
        throw new Error(tokenData.error || "Failed to get token");

      const sdk = await import("microsoft-cognitiveservices-speech-sdk");
      const speechConfig = sdk.SpeechConfig.fromAuthorizationToken(
        tokenData.token,
        tokenData.region
      );
      speechConfig.speechSynthesisVoiceName = "en-US-JennyNeural";
      const audioConfig = sdk.AudioConfig.fromDefaultSpeakerOutput();
      const synthesizer = new sdk.SpeechSynthesizer(speechConfig, audioConfig);

      await new Promise((resolve, reject) => {
        synthesizer.speakTextAsync(
          text,
          (result) => {
            synthesizer.close();
            resolve(result);
          },
          (err) => {
            synthesizer.close();
            reject(err);
          }
        );
      });
    } catch (err) {
      console.error("TTS error:", err);
    } finally {
      setIsSpeaking(false);
    }
  };

  return (
    <div className="page-wrapper">
      <Navigation />

      <main className="page-content">
        <div className="section-wrapper">
          <div className="section-content">
            <h1 className="heading-xl mb-8 bg-gradient-to-r from-blue-300 to-blue-600 text-transparent bg-clip-text">
              MDONER AI Chatbot
            </h1>

            {/* Chat Window */}
            <div
              ref={chatRef}
              className="surface-glass-md rounded-2xl p-6 h-[520px] overflow-y-auto mb-24"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`my-4 flex ${
                    m.sender === "user" ? "justify-end" : ""
                  }`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm shadow-md ${
                      m.sender === "user"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "surface-glass rounded-bl-none"
                    }`}
                  >
                    <pre className="whitespace-pre-wrap leading-relaxed">
                      {m.text}
                    </pre>

                    {m.sender === "bot" && m.text && (
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => speak(m.text)}
                          className="text-xs btn-ghost px-2 py-1"
                          disabled={isSpeaking}
                          title="Speak"
                        >
                          🔊 Speak
                        </button>
                        {isSpeaking && (
                          <span className="text-xs text-gray-500">
                            Speaking…
                          </span>
                        )}
                      </div>
                    )}

                    {isStreaming && i === messages.length - 1 && (
                      <span className="ml-1 animate-pulse">▍</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {/* Chat Window */}
            <div className="chat-window mb-24" ref={chatRef}>
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`my-4 flex ${
                    m.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`chat-bubble ${
                      m.sender === "user" ? "user" : "bot"
                    }`}
                  >
                    <pre className="whitespace-pre-wrap leading-relaxed m-0">
                      {m.text}
                    </pre>

                    {isStreaming && i === messages.length - 1 && (
                      <span className="ml-1 animate-pulse">▍</span>
                    )}

                    {m.sender === "bot" && m.text && (
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => speak(m.text)}
                          className="speak-button"
                          disabled={isSpeaking}
                          title="Speak"
                        >
                          🔊 Speak
                        </button>
                        {isSpeaking && (
                          <span className="text-xs text-gray-500">
                            Speaking…
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Floating Input Bar */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-[95%] md:w-[70%] lg:w-[50%] z-40">
        <div className="flex gap-3 surface-glass-md rounded-2xl px-4 py-3">
          <input
            type="text"
            className="flex-1 input-base bg-transparent border-none focus:outline-none focus:box-shadow-none placeholder:text-gray-500"
            placeholder="Ask something..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />

          <button
            onClick={() => sendMessage()}
            className="btn-primary"
            disabled={isStreaming}
          >
            Send
          </button>
        </div>
      </div>

      {/* Floating Suggestions */}
      <div className="fixed bottom-32 right-6 flex flex-col gap-3 z-40">
        {suggestions.map((text, idx) => (
          <button
            key={idx}
            onClick={() => sendMessage(text)}
            className="btn-ghost text-xs px-3 py-2"
          >
            {text}
          </button>
        ))}
      </div>

      <Footer />
    </div>
  );
}
