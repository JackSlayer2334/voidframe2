'use client';

import { motion } from 'framer-motion';
import { 
  CpuChipIcon,          // AI Processing / Automation
  ShieldCheckIcon,      // Security / Accuracy
  ClockIcon,            // Speed / Efficiency
  DocumentMagnifyingGlassIcon, // Automated Extraction
  SparklesIcon,         // NLP Quality Checks
  SignalSlashIcon       // Offline Compatibility
} from '@heroicons/react/24/outline';

import { GlowCard } from './ui/spotlight-card';
import { useLanguage } from '../contexts/LanguageContext';

const translations = {
  English: {
    sectionTitle: 'About System',
    sectionDesc: 'AI-powered DPR assessment system for Northeast India development projects.',
    features: [
      { title: 'AI Analysis', description: 'Smart project evaluation with 98% accuracy' },
      { title: 'Risk Detection', description: 'Early identification of project risks' },
      { title: 'Fast Processing', description: 'Assessment in hours, not weeks' },
      { title: 'Offline Compatibility', description: 'Smart project evaluation being offline' },
      { title: 'NLP Quality Checks', description: 'Uses NLP modules for Reading Docs' },
      { title: 'Automated Extraction', description: 'No Human Intervention' }
    ]
  },
  Hindi: {
    sectionTitle: 'सिस्टम के बारे में',
    sectionDesc: 'पूर्वोत्तर भारत की विकास परियोजनाओं के लिए एआई-संचालित डीपीआर मूल्यांकन प्रणाली।',
    features: [
      { title: 'एआई विश्लेषण', description: '98% सटीकता के साथ स्मार्ट परियोजना मूल्यांकन' },
      { title: 'जोखिम पहचान', description: 'परियोजना जोखिमों की प्रारंभिक पहचान' },
      { title: 'तेज़ प्रोसेसिंग', description: 'घंटों में मूल्यांकन, हफ्तों में नहीं' },
      { title: 'ऑफ़लाइन संगतता', description: 'ऑफ़लाइन रहते हुए स्मार्ट परियोजना मूल्यांकन' },
      { title: 'एनएलपी गुणवत्ता जांच', description: 'दस्तावेज़ पढ़ने के लिए एनएलपी मॉड्यूल का उपयोग' },
      { title: 'स्वचालित निष्कर्षण', description: 'कोई मानवीय हस्तक्षेप नहीं' }
    ]
  },
  Urdu: {
    sectionTitle: 'سسٹم کے بارے میں',
    sectionDesc: 'شمال مشرقی بھارت کی ترقیاتی منصوبوں کے لیے اے آئی پر مبنی ڈی پی آر اسسمنٹ سسٹم۔',
    features: [
      { title: 'اے آئی تجزیہ', description: '98% درستگی کے ساتھ اسمارٹ پروجیکٹ جائزہ' },
      { title: 'خطرے کی نشاندہی', description: 'پروجیکٹ کے خطرات کی ابتدائی شناخت' },
      { title: 'تیز پروسیسنگ', description: 'گھنٹوں میں جائزہ، ہفتوں میں نہیں' },
      { title: 'آف لائن مطابقت', description: 'آف لائن رہتے ہوئے اسمارٹ پروجیکٹ جائزہ' },
      { title: 'این ایل پی کوالٹی چیک', description: 'دستاویزات پڑھنے کے لیے این ایل پی ماڈیولز کا استعمال' },
      { title: 'خودکار اخذ', description: 'کوئی انسانی مداخلت نہیں' }
    ]
  },
  Punjabi: {
    sectionTitle: 'ਸਿਸਟਮ ਬਾਰੇ',
    sectionDesc: 'ਉੱਤਰੀ-ਪੂਰਬੀ ਭਾਰਤ ਦੀਆਂ ਵਿਕਾਸ ਯੋਜਨਾਵਾਂ ਲਈ ਏਆਈ-ਚਲਿਤ ਡੀਪੀਆਰ ਮੁਲਾਂਕਣ ਸਿਸਟਮ।',
    features: [
      { title: 'ਏਆਈ ਵਿਸ਼ਲੇਸ਼ਣ', description: '98% ਸਹੀਤਾ ਨਾਲ ਸਮਾਰਟ ਪ੍ਰੋਜੈਕਟ ਮੁਲਾਂਕਣ' },
      { title: 'ਖਤਰੇ ਦੀ ਪਛਾਣ', description: 'ਪਰੋਜੈਕਟ ਖਤਰਿਆਂ ਦੀ ਸ਼ੁਰੂਆਤੀ ਪਛਾਣ' },
      { title: 'ਤੇਜ਼ ਪ੍ਰੋਸੈਸਿੰਗ', description: 'ਘੰਟਿਆਂ ਵਿੱਚ ਮੁਲਾਂਕਣ, ਹਫ਼ਤਿਆਂ ਵਿੱਚ ਨਹੀਂ' },
      { title: 'ਆਫਲਾਈਨ ਅਨੁਕੂਲਤਾ', description: 'ਆਫਲਾਈਨ ਹੋ ਕੇ ਸਮਾਰਟ ਪ੍ਰੋਜੈਕਟ ਮੁਲਾਂਕਣ' },
      { title: 'ਐਨਐਲਪੀ ਗੁਣਵੱਤਾ ਜਾਂਚ', description: 'ਦਸਤਾਵੇਜ਼ ਪੜ੍ਹਨ ਲਈ ਐਨਐਲਪੀ ਮੋਡੀਊਲਾਂ ਦੀ ਵਰਤੋਂ' },
      { title: 'ਆਟੋਮੈਟਿਕ ਨਿਕਾਸ', description: 'ਕੋਈ ਮਨੁੱਖੀ ਹਸਤਕਸ਼ੇਪ ਨਹੀਂ' }
    ]
  },
  Dogri: {
    sectionTitle: 'सिस्टम के बारे में',
    sectionDesc: 'उत्तर-पूर्व भारत की विकास परियोजनाओं के लिए एआई-संचालित डीपीआर मूल्यांकन प्रणाली।',
    features: [
      { title: 'एआई विश्लेषण', description: '98% सटीकता के साथ स्मार्ट परियोजना मूल्यांकन' },
      { title: 'जोखिम पहचान', description: 'परियोजना जोखिमों की प्रारंभिक पहचान' },
      { title: 'तेज़ प्रोसेसिंग', description: 'घंटों में मूल्यांकन, हफ्तों में नहीं' },
      { title: 'ऑफ़लाइन संगतता', description: 'ऑफ़लाइन रहते हुए स्मार्ट परियोजना मूल्यांकन' },
      { title: 'एनएलपी गुणवत्ता जांच', description: 'दस्तावेज़ पढ़ने के लिए एनएलपी मॉड्यूल का उपयोग' },
      { title: 'स्वचालित निष्कर्षण', description: 'कोई मानवीय हस्तक्षेप नहीं' }
    ]
  },
  Kashmiri: {
    sectionTitle: 'سسٹم کے بارے میں',
    sectionDesc: 'شمال مشرقی بھارت کی ترقیاتی منصوبوں کے لیے اے آئی پر مبنی ڈی پی آر اسسمنٹ سسٹم۔',
    features: [
      { title: 'اے آئی تجزیہ', description: '98% درستگی کے ساتھ اسمارٹ پروجیکٹ جائزہ' },
      { title: 'خطرے کی نشاندہی', description: 'پروجیکٹ کے خطرات کی ابتدائی شناخت' },
      { title: 'تیز پروسیسنگ', description: 'گھنٹوں میں جائزہ، ہفتوں میں نہیں' },
      { title: 'آف لائن مطابقت', description: 'آف لائن رہتے ہوئے اسمارٹ پروجیکٹ جائزہ' },
      { title: 'این ایل پی کوالٹی چیک', description: 'دستاویزات پڑھنے کے لیے این ایل پی ماڈیولز کا استعمال' },
      { title: 'خودکار اخذ', description: 'کوئی انسانی مداخلت نہیں' }
    ]
  }
};

export default function AboutSystem() {
  const { language } = useLanguage();
  const icons = [
    CpuChipIcon,
    ShieldCheckIcon,
    ClockIcon,
    SignalSlashIcon,
    SparklesIcon,
    DocumentMagnifyingGlassIcon
  ];
  const t = translations[language] || translations.English;

  return (
    <section id="about" className="relative">
      {/* Light Background */}
      <div className="absolute inset-0 bg-gray-50"></div>
      {/* Content Container */}
      <div className="relative py-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            {t.sectionTitle}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t.sectionDesc}
          </p>
        </motion.div>
        {/* Features Grid with GlowCards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {t.features.map((feature, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlowCard
                  glowColor={index === 0 ? 'blue' : index === 1 ? 'purple' : 'green'}
                  customSize={true}
                  className="w-full h-48 p-6"
                >
                  <div className="flex flex-col items-center text-center space-y-3 h-full justify-center">
                    <Icon className="w-10 h-10 text-blue-600" />
                    <h3 className="text-base font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-12"
        >
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">95%</div>
              <div className="text-sm text-gray-400">Fast Results</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">98%</div>
              <div className="text-sm text-gray-400">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">8</div>
              <div className="text-sm text-gray-400">States</div>
            </div>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
}