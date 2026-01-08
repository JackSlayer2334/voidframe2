'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { AuroraBackground } from '@/components/ui/aurora-background';
import { FlipWordsSimple } from '@/components/ui/flip-words-simple';
import { useLanguage } from '@/contexts/LanguageContext';




const translations = {
  en: {
    headline: ["DPR ASSESSMENT IN", "PROJECT ANALYSIS IN", "DETAILED REPORT IN"],
    subtitle: [
      "AI-powered project evaluation supporting all Northeast Indian languages and communities",
      "Smart project insights across India's Northeast states",
      "Empowering regional innovation with AI-driven assessments"
    ],
    madeSimple: ["MADE SIMPLE", "SIMPLIFIED FOR YOU", "FASTER. SMARTER. EASIER."],
    stats: [
      { number: ["120+", "150+", "200+"], label: ["Projects Evaluated", "Projects Reviewed", "Assessments Completed"] },
      { number: ["8", "9", "7"], label: ["States Covered", "Regions Reached", "Zones Supported"] },
      { number: ["5+", "10+", "15+"], label: ["Schemes Supported", "Government Schemes", "Development Initiatives"] },
    ],
    cta: ["Start Assessment", "Begin Now", "Let's Go"],
  },
  ur: {
    headline: ["ڈی پی آر جائزہ", "پروجیکٹ تجزیہ", "تفصیلی رپورٹ"],
    subtitle: [
      "اے آئی پر مبنی پروجیکٹ جائزہ جو تمام شمال مشرقی زبانوں اور کمیونٹیز کی حمایت کرتا ہے",
      "بھارت کی شمال مشرقی ریاستوں میں اسمارٹ پروجیکٹ بصیرت",
      "اے آئی سے چلنے والے جائزوں کے ساتھ علاقائی اختراع کو بااختیار بنانا"
    ],
    madeSimple: ["آسان بنایا گیا", "آپ کے لیے آسان", "تیز. اسمارٹ. آسان."],
    stats: [
      { number: ["120+", "150+", "200+"], label: ["منصوبے کا جائزہ لیا گیا", "منصوبے کا جائزہ", "مکمل جائزے"] },
      { number: ["8", "9", "7"], label: ["ریاستیں شامل", "علاقے پہنچے", "زونز سپورٹڈ"] },
      { number: ["5+", "10+", "15+"], label: ["سپورٹڈ اسکیمز", "حکومتی اسکیمز", "ترقیاتی اقدامات"] },
    ],
    cta: ["جائزہ شروع کریں", "ابھی شروع کریں", "چلیں"],
  },
  doi: {
    headline: ["डीपीआर मुल्यांकन", "परियोजना विश्लेषण", "विस्तृत रिपोर्ट"],
    subtitle: [
      "एआई आधारित परियोजना मुल्यांकन जो सभी उत्तर-पूर्वी भाषाओं और समुदायों का समर्थन करता है",
      "भारत के उत्तर-पूर्वी राज्यों में स्मार्ट परियोजना अंतर्दृष्टि",
      "एआई संचालित मुल्यांकन के साथ क्षेत्रीय नवाचार को सशक्त बनाना"
    ],
    madeSimple: ["आसान बनाया गया", "आपके लिए सरल", "तेज़. स्मार्ट. आसान."],
    stats: [
      { number: ["120+", "150+", "200+"], label: ["परियोजनाओं का मुल्यांकन", "परियोजनाओं की समीक्षा", "पूर्ण मुल्यांकन"] },
      { number: ["8", "9", "7"], label: ["राज्य कवर", "क्षेत्र पहुँचे", "क्षेत्र समर्थित"] },
      { number: ["5+", "10+", "15+"], label: ["समर्थित योजनाएं", "सरकारी योजनाएं", "विकास पहल"] },
    ],
    cta: ["मुल्यांकन शुरू करें", "अभी शुरू करें", "चलिए शुरू करें"],
  },
  ks: {
    headline: ["ڈی پی آر جائزو", "پروجیکٹ تجزیہ", "تفصیلی رپورٹ"],
    subtitle: [
      "اے آئی پر مبنی پروجیکٹ جائزو جو سبھی شمال مشرقی زبانوں اور کمیونٹیز کی حمایت کرتا ہے",
      "بھارت کی شمال مشرقی ریاستوں میں سمارٹ پروجیکٹ بصیرت",
      "اے آئی سے چلنے والے جائزوں کے ساتھ علاقائی اختراع کو بااختیار بنانا"
    ],
    madeSimple: ["آسان بنایا گیا", "آپ کے لیے آسان", "تیز. سمارٹ. آسان."],
    stats: [
      { number: ["120+", "150+", "200+"], label: ["منصوبے کا جائزو لیا گیا", "منصوبے کا جائزو", "مکمل جائزے"] },
      { number: ["8", "9", "7"], label: ["ریاستیں شامل", "علاقے پہنچے", "زونز سپورٹڈ"] },
      { number: ["5+", "10+", "15+"], label: ["سپورٹڈ اسکیمز", "حکومتی اسکیمز", "ترقیاتی اقدامات"] },
    ],
    cta: ["جائزو شروع کریں", "ابھی شروع کریں", "چلیں"],
  },
  pa: {
    headline: ["ਡੀਪੀਆਰ ਮੁਲਾਂਕਣ", "ਪਰੋਜੈਕਟ ਵਿਸ਼ਲੇਸ਼ਣ", "ਤਫਸੀਲੀ ਰਿਪੋਰਟ"],
    subtitle: [
      "ਏਆਈ-ਅਧਾਰਤ ਪਰੋਜੈਕਟ ਮੁਲਾਂਕਣ ਜੋ ਸਾਰੀਆਂ ਉੱਤਰੀ-ਪੂਰਬੀ ਭਾਸ਼ਾਵਾਂ ਅਤੇ ਭਾਈਚਾਰਿਆਂ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ",
      "ਭਾਰਤ ਦੇ ਉੱਤਰੀ-ਪੂਰਬੀ ਰਾਜਾਂ ਵਿੱਚ ਸਮਾਰਟ ਪਰੋਜੈਕਟ ਅੰਦਰੂਨੀ ਜਾਣਕਾਰੀ",
      "ਏਆਈ-ਚਲਿਤ ਮੁਲਾਂਕਣਾਂ ਨਾਲ ਖੇਤਰੀ ਨਵੀਨਤਾ ਨੂੰ ਸ਼ਕਤੀਸ਼ਾਲੀ ਬਣਾਉਣਾ"
    ],
    madeSimple: ["ਸੌਖਾ ਬਣਾਇਆ ਗਿਆ", "ਤੁਹਾਡੇ ਲਈ ਸੌਖਾ", "ਤੇਜ਼. ਸਮਾਰਟ. ਸੌਖਾ."],
    stats: [
      { number: ["120+", "150+", "200+"], label: ["ਪਰੋਜੈਕਟ ਮੁਲਾਂਕਣ", "ਪਰੋਜੈਕਟ ਸਮੀਖਿਆ", "ਪੂਰਾ ਮੁਲਾਂਕਣ"] },
      { number: ["8", "9", "7"], label: ["ਰਾਜ ਕਵਰ", "ਖੇਤਰ ਪਹੁੰਚੇ", "ਜ਼ੋਨ ਸਮਰਥਿਤ"] },
      { number: ["5+", "10+", "15+"], label: ["ਸਮਰਥਿਤ ਸਕੀਮਾਂ", "ਸਰਕਾਰੀ ਸਕੀਮਾਂ", "ਵਿਕਾਸ ਪਹਲ"] },
    ],
    cta: ["ਮੁਲਾਂਕਣ ਸ਼ੁਰੂ ਕਰੋ", "ਹੁਣੇ ਸ਼ੁਰੂ ਕਰੋ", "ਚਲੋ"],
  },
  hi: {
    headline: ["डीपीआर मूल्यांकन", "परियोजना विश्लेषण", "विस्तृत रिपोर्ट"],
    subtitle: [
      "पूर्वोत्तर भारत की सभी भाषाओं और समुदायों के लिए एआई-संचालित परियोजना मूल्यांकन",
      "पूर्वोत्तर राज्यों में स्मार्ट परियोजना अंतर्दृष्टि",
      "एआई-आधारित आकलनों के साथ क्षेत्रीय नवाचार को सशक्त बनाना"
    ],
    madeSimple: ["आसान बनाया गया", "आपके लिए सरल", "तेज़. स्मार्ट. आसान."],
    stats: [
      { number: ["१२०+", "१५०+", "२००+"], label: ["परियोजनाओं का मूल्यांकन", "परियोजनाओं की समीक्षा", "पूर्ण आकलन"] },
      { number: ["८", "९", "७"], label: ["राज्य कवर", "क्षेत्र पहुँचे", "क्षेत्र समर्थित"] },
      { number: ["५+", "१०+", "१५+"], label: ["योजनाएं समर्थित", "सरकारी योजनाएं", "विकास पहल"] },
    ],
    cta: ["मूल्यांकन शुरू करें", "अभी प्रारंभ करें", "चलिए शुरू करें"],
  },
};

export default function HeroSection() {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;

  return (
    <AuroraBackground id="home" className="relative min-h-[90vh] w-full overflow-hidden">
      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
        className="relative z-10 flex flex-col gap-8 items-center justify-center px-6 py-20 w-full"
      >
        {/* Headline */}
        <div className="space-y-2 text-center max-w-4xl">
          <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight space-y-2 drop-shadow-xl">
            <FlipWordsSimple words={t.headline} duration={1200} className="text-white drop-shadow-xl" />

            <div className="flex justify-center items-center min-h-[5rem] lg:min-h-[6rem] py-2">
              <span className="bg-gradient-to-r from-blue-400 via-blue-600 to-blue-700 bg-clip-text text-transparent font-bold text-6xl lg:text-8xl drop-shadow-xl">
                {t.cta[0] /* Show first CTA as language label for demo, or you can add a language label here */}
              </span>
            </div>

            <FlipWordsSimple words={t.madeSimple} duration={1200} className="text-white drop-shadow-xl" />
          </h1>

          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            <FlipWordsSimple words={t.subtitle} duration={1200} className="text-white/90 drop-shadow-lg" />
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-10 text-white text-center drop-shadow-lg">
          {t.stats.map((item, index) => (
            <div key={index}>
              <h2 className="text-4xl font-bold">
                <FlipWordsSimple words={item.number} duration={1200} />
              </h2>
              <p className="text-sm">
                <FlipWordsSimple words={item.label} duration={1200} />
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-8"
        >
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-blue-400"
          >
            <FlipWordsSimple words={t.cta} duration={1200} className="text-white font-semibold drop-shadow-xl" />
            <ArrowRightIcon className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
      </motion.div>
    </AuroraBackground>
  );
}
