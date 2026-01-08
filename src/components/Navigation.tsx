"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { auth } from "@/lib/auth";
import { motion, AnimatePresence } from "framer-motion";
import SpeakerButton from "./SpeakerButton";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  const { language, setLanguage } = useLanguage();
  const translations = {
    English: {
      nav: [
        { name: "DPR Maker", href: "/dpr-maker" },
        { name: "Add & Manage DPR", href: "#manage-dpr" },
        { name: "AI Chatbot", href: "/chatbot" },
        { name: "Demo Video", href: "#offline-feature" },
        { name: "How to Analyze DPR", href: "#offline-feature" },
        { name: "Offline", href: "#offline-feature" },
      ],
      login: "Login to Access",
      logout: "Logout"
    },
    Hindi: {
      nav: [
        { name: "डीपीआर मेकर", href: "/dpr-maker" },
        { name: "डीपीआर जोड़ें और प्रबंधित करें", href: "#manage-dpr" },
        { name: "एआई चैटबोट", href: "/chatbot" },
        { name: "डेमो वीडियो", href: "#offline-feature" },
        { name: "डीपीआर कैसे विश्लेषण करें", href: "#offline-feature" },
        { name: "ऑफ़लाइन", href: "#offline-feature" },
      ],
      login: "प्रवेश करें",
      logout: "लॉगआउट"
    },
    Urdu: {
      nav: [
        { name: "ڈی پی آر میکر", href: "/dpr-maker" },
        { name: "ڈی پی آر شامل کریں اور منظم کریں", href: "#manage-dpr" },
        { name: "اے آئی چیٹ بوٹ", href: "/chatbot" },
        { name: "ڈیمو ویڈیو", href: "#offline-feature" },
        { name: "ڈی پی آر کا تجزیہ کیسے کریں", href: "#offline-feature" },
        { name: "آف لائن", href: "#offline-feature" },
      ],
      login: "لاگ ان کریں",
      logout: "لاگ آؤٹ"
    },
    Punjabi: {
      nav: [
        { name: "ਡੀਪੀਆਰ ਮੇਕਰ", href: "/dpr-maker" },
        { name: "ਡੀਪੀਆਰ ਸ਼ਾਮਲ ਕਰੋ ਅਤੇ ਪ੍ਰਬੰਧਿਤ ਕਰੋ", href: "#manage-dpr" },
        { name: "ਏਆਈ ਚੈਟਬੋਟ", href: "/chatbot" },
        { name: "ਡੈਮੋ ਵੀਡੀਓ", href: "#offline-feature" },
        { name: "ਡੀਪੀਆਰ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਿਵੇਂ ਕਰੀਏ", href: "#offline-feature" },
        { name: "ਆਫਲਾਈਨ", href: "#offline-feature" },
      ],
      login: "ਲਾਗਇਨ ਕਰੋ",
      logout: "ਲਾਗਆਉਟ"
    },
    Dogri: {
      nav: [
        { name: "डीपीआर मेकर", href: "/dpr-maker" },
        { name: "डीपीआर जोड़ो और प्रबंधित करो", href: "#manage-dpr" },
        { name: "एआई चैटबोट", href: "/chatbot" },
        { name: "डेमो वीडियो", href: "#offline-feature" },
        { name: "डीपीआर का विश्लेषण कैसे करें", href: "#offline-feature" },
        { name: "ऑफ़लाइन", href: "#offline-feature" },
      ],
      login: "लॉगिन करें",
      logout: "लॉगआउट"
    },
    Kashmiri: {
      nav: [
        { name: "ڈی پی آر میکر", href: "/dpr-maker" },
        { name: "ڈی پی آر شامل کرنہ تہ منظم کرنہ", href: "#manage-dpr" },
        { name: "اے آئی چیٹ بوٹ", href: "/chatbot" },
        { name: "ڈیمو ویڈیو", href: "#offline-feature" },
        { name: "ڈی پی آر چھ تجزیہ کئنہ", href: "#offline-feature" },
        { name: "آف لائن", href: "#offline-feature" },
      ],
      login: "لاگ ان",
      logout: "لاگ آوٹ"
    }
  };
  const t = translations[language] || translations.English;

  const handleScrollTo = (href: string) => {
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(targetId);
    }
  };

  const handleNavigation = (href: string) => {
    if (href.startsWith("/")) router.push(href);
    else handleScrollTo(href);
  };

  const languages = [
    { code: "English", nativeName: "English" },
    { code: "Urdu", nativeName: "اردو" },
    { code: "Dogri", nativeName: "डोगरी" },
    { code: "Kashmiri", nativeName: "کٲشُر" },
    { code: "Punjabi", nativeName: "ਪੰਜਾਬੀ" },
    { code: "Hindi", nativeName: "हिंदी" },
  ];

  useEffect(() => {
    setIsAuthenticated(auth.isAuthenticated());

    const storageListener = () => setIsAuthenticated(auth.isAuthenticated());
    window.addEventListener("storage", storageListener);
    return () => window.removeEventListener("storage", storageListener);
  }, [pathname]);

  const handleLogout = () => {
    auth.logout();
    router.push("/");
  };

  // Gather all nav text for TTS
  const navText = t.nav.map(item => item.name).join('. ') + '. ' + (isAuthenticated ? t.logout : t.login);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="backdrop-blur-md bg-white/95 border-b border-gray-200 shadow-lg rounded-b-2xl">
        <div className="flex items-center justify-between px-6 md:px-12 h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-4">
            <Image
              src="/mdoner-logo-dark.png"
              alt="DPR Portal Logo"
              width={260}
              height={80}
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <nav className="flex gap-4 items-center">
              {t.nav.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.href)}
                  className="relative text-sm font-medium text-gray-700 hover:text-blue-600"
                >
                  {item.name}
                </button>
              ))}
              {/* Speaker Button for all nav text */}
              <SpeakerButton text={navText} lang={language} className="ml-2" />
            </nav>

            {/* Language Drop-down */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}
                className="flex items-center gap-2 bg-gray-100 text-gray-800 px-4 py-2 rounded-xl hover:bg-gray-200 transition-colors"
              >
                {languages.find(l => l.code === language)?.nativeName || "English"}
              </button>

              <AnimatePresence>
                {isLanguageMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 shadow-lg p-2 rounded-2xl"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLanguageMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100 rounded-md transition-colors"
                      >
                        {lang.nativeName}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Auth */}
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="bg-red-600 px-4 py-2 rounded-md text-white"
              >
                {t.logout}
              </button>
            ) : (
              <Link
                href="/login"
                className="bg-blue-600 px-4 py-2 rounded-md text-white"
              >
                {t.login}
              </Link>
            )}

          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-700"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div className="md:hidden px-4 py-4 bg-white border-t border-gray-200">
              {t.nav.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    handleNavigation(item.href);
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-gray-700 text-left py-2 hover:text-blue-600 transition-colors"
                >
                  {item.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navigation;
