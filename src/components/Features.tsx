'use client';

import { motion } from 'framer-motion';
import {
  DocumentTextIcon,
  ChartBarIcon,
  BellAlertIcon,
  UserGroupIcon,
  CloudArrowUpIcon,
  LockClosedIcon,
  ClipboardDocumentCheckIcon,
  PresentationChartLineIcon
} from '@heroicons/react/24/outline';
import { useLanguage } from '../contexts/LanguageContext';

const translations = {
  English: {
    sectionTitle: 'Features',
    sectionDesc: 'Comprehensive tools designed for efficient project management and assessment.',
    coreCapabilities: 'Core Capabilities',
    coreDesc: 'Essential features that power the DPR assessment system',
    features: [
      {
        title: 'Document Analysis',
        description: 'Automated parsing and evaluation of project documents, technical specifications, and compliance requirements.'
      },
      {
        title: 'Performance Metrics',
        description: 'Real-time tracking of project KPIs, budget utilization, and milestone achievements.'
      },
      {
        title: 'Alert System',
        description: 'Proactive notifications for potential issues, deadline warnings, and compliance violations.'
      },
      {
        title: 'Stakeholder Portal',
        description: 'Centralized access for government officials, contractors, and project managers.'
      },
      {
        title: 'Cloud Integration',
        description: 'Secure cloud-based infrastructure with automatic backups and data synchronization.'
      },
      {
        title: 'Security Compliance',
        description: 'Government-grade security protocols ensuring data protection and regulatory compliance.'
      },
      {
        title: 'Quality Assurance',
        description: 'Multi-layered validation process ensuring accuracy and completeness of assessments.'
      },
      {
        title: 'Analytics Dashboard',
        description: 'Comprehensive reporting with visual insights and predictive analytics capabilities.'
      }
    ]
  },
  Hindi: {
    sectionTitle: 'विशेषताएँ',
    sectionDesc: 'परियोजना प्रबंधन और मूल्यांकन के लिए व्यापक उपकरण।',
    coreCapabilities: 'मुख्य क्षमताएँ',
    coreDesc: 'डीपीआर मूल्यांकन प्रणाली की मुख्य विशेषताएँ',
    features: [
      { title: 'दस्तावेज़ विश्लेषण', description: 'परियोजना दस्तावेज़ों, तकनीकी विनिर्देशों और अनुपालन आवश्यकताओं का स्वचालित विश्लेषण।' },
      { title: 'प्रदर्शन मीट्रिक', description: 'परियोजना के केपीआई, बजट उपयोग और मील के पत्थर की उपलब्धियों की रीयल-टाइम ट्रैकिंग।' },
      { title: 'अलर्ट सिस्टम', description: 'संभावित समस्याओं, समय सीमा चेतावनियों और अनुपालन उल्लंघनों के लिए सक्रिय सूचनाएँ।' },
      { title: 'हितधारक पोर्टल', description: 'सरकारी अधिकारियों, ठेकेदारों और परियोजना प्रबंधकों के लिए केंद्रीकृत पहुँच।' },
      { title: 'क्लाउड एकीकरण', description: 'स्वचालित बैकअप और डेटा सिंक्रोनाइज़ेशन के साथ सुरक्षित क्लाउड-आधारित अवसंरचना।' },
      { title: 'सुरक्षा अनुपालन', description: 'डेटा सुरक्षा और नियामक अनुपालन सुनिश्चित करने वाले सरकारी-ग्रेड सुरक्षा प्रोटोकॉल।' },
      { title: 'गुणवत्ता आश्वासन', description: 'मूल्यांकन की सटीकता और पूर्णता सुनिश्चित करने के लिए बहु-स्तरीय सत्यापन प्रक्रिया।' },
      { title: 'एनालिटिक्स डैशबोर्ड', description: 'दृश्य अंतर्दृष्टि और भविष्य कहनेवाला विश्लेषण क्षमताओं के साथ व्यापक रिपोर्टिंग।' }
    ]
  },
  Urdu: {
    sectionTitle: 'خصوصیات',
    sectionDesc: 'منصوبہ بندی اور جائزہ کے لیے جامع ٹولز۔',
    coreCapabilities: 'بنیادی خصوصیات',
    coreDesc: 'ڈی پی آر اسسمنٹ سسٹم کی بنیادی خصوصیات',
    features: [
      { title: 'دستاویز تجزیہ', description: 'پروجیکٹ دستاویزات، تکنیکی وضاحتوں اور تعمیل کی ضروریات کا خودکار تجزیہ۔' },
      { title: 'کارکردگی میٹرکس', description: 'پروجیکٹ KPIs، بجٹ کے استعمال اور سنگ میل کی کامیابیوں کی حقیقی وقت میں نگرانی۔' },
      { title: 'الرٹ سسٹم', description: 'ممکنہ مسائل، ڈیڈ لائن وارننگز اور تعمیل کی خلاف ورزیوں کے لیے فعال اطلاعات۔' },
      { title: 'اسٹیک ہولڈر پورٹل', description: 'سرکاری اہلکاروں، ٹھیکیداروں اور پروجیکٹ مینیجرز کے لیے مرکزی رسائی۔' },
      { title: 'کلاؤڈ انضمام', description: 'خودکار بیک اپ اور ڈیٹا ہم وقت سازی کے ساتھ محفوظ کلاؤڈ پر مبنی انفراسٹرکچر۔' },
      { title: 'سیکیورٹی کمپلائنس', description: 'ڈیٹا کے تحفظ اور ریگولیٹری تعمیل کو یقینی بنانے والے سرکاری معیار کے حفاظتی پروٹوکول۔' },
      { title: 'کوالٹی اشورینس', description: 'تشخیص کی درستگی اور مکمل ہونے کو یقینی بنانے کے لیے کثیر سطحی توثیقی عمل۔' },
      { title: 'تجزیاتی ڈیش بورڈ', description: 'بصری بصیرت اور پیش گوئی تجزیات کی صلاحیتوں کے ساتھ جامع رپورٹنگ۔' }
    ]
  },
  Punjabi: {
    sectionTitle: 'ਖਾਸੀਤਾਂ',
    sectionDesc: 'ਪਰੋਜੈਕਟ ਪ੍ਰਬੰਧਨ ਅਤੇ ਮੁਲਾਂਕਣ ਲਈ ਵਿਸ਼ਤਾਰਕ ਟੂਲ।',
    coreCapabilities: 'ਮੁੱਖ ਸਮਰੱਥਾਵਾਂ',
    coreDesc: 'ਡੀਪੀਆਰ ਮੁਲਾਂਕਣ ਸਿਸਟਮ ਦੀਆਂ ਮੁੱਖ ਖਾਸੀਤਾਂ',
    features: [
      { title: 'ਦਸਤਾਵੇਜ਼ ਵਿਸ਼ਲੇਸ਼ਣ', description: 'ਪਰੋਜੈਕਟ ਦਸਤਾਵੇਜ਼ਾਂ, ਤਕਨੀਕੀ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਅਨੁਕੂਲਤਾ ਦੀਆਂ ਲੋੜਾਂ ਦਾ ਆਟੋਮੈਟਿਕ ਵਿਸ਼ਲੇਸ਼ਣ।' },
      { title: 'ਕਾਰਗੁਜ਼ਾਰੀ ਮਾਪਦੰਡ', description: 'ਪਰੋਜੈਕਟ KPIs, ਬਜਟ ਦੀ ਵਰਤੋਂ ਅਤੇ ਮੀਲ ਪੱਥਰ ਦੀਆਂ ਪ੍ਰਾਪਤੀਆਂ ਦੀ ਅਸਲ ਸਮੇਂ ਨਿਗਰਾਨੀ।' },
      { title: 'ਅਲਰਟ ਸਿਸਟਮ', description: 'ਸੰਭਾਵਿਤ ਸਮੱਸਿਆਵਾਂ, ਅੰਤਿਮ ਮਿਤੀ ਚੇਤਾਵਨੀਆਂ ਅਤੇ ਅਨੁਕੂਲਤਾ ਦੀਆਂ ਉਲੰਘਣਾਵਾਂ ਲਈ ਸਰਗਰਮ ਸੂਚਨਾਵਾਂ।' },
      { title: 'ਹਿੱਸੇਦਾਰ ਪੋਰਟਲ', description: 'ਸਰਕਾਰੀ ਅਧਿਕਾਰੀਆਂ, ਠੇਕੇਦਾਰਾਂ ਅਤੇ ਪਰੋਜੈਕਟ ਮੈਨੇਜਰਾਂ ਲਈ ਕੇਂਦਰੀ ਪਹੁੰਚ।' },
      { title: 'ਕਲਾਉਡ ਇੰਟੀਗ੍ਰੇਸ਼ਨ', description: 'ਆਟੋਮੈਟਿਕ ਬੈਕਅੱਪ ਅਤੇ ਡਾਟਾ ਸਿੰਕ੍ਰੋਨਾਈਜ਼ੇਸ਼ਨ ਨਾਲ ਸੁਰੱਖਿਅਤ ਕਲਾਉਡ-ਅਧਾਰਤ ਢਾਂਚਾ।' },
      { title: 'ਸੁਰੱਖਿਆ ਅਨੁਕੂਲਤਾ', description: 'ਡਾਟਾ ਦੀ ਸੁਰੱਖਿਆ ਅਤੇ ਨਿਯਮਤ ਅਨੁਕੂਲਤਾ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਣ ਵਾਲੇ ਸਰਕਾਰੀ-ਮਿਆਰੀ ਸੁਰੱਖਿਆ ਪ੍ਰੋਟੋਕੋਲ।' },
      { title: 'ਗੁਣਵੱਤਾ ਅਸ਼ਵਾਸਨ', description: 'ਮੁਲਾਂਕਣ ਦੀ ਸਹੀਤਾ ਅਤੇ ਪੂਰਨਤਾ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਣ ਲਈ ਬਹੁ-ਪੱਧਰੀ ਪ੍ਰਮਾਣੀਕਰਨ ਪ੍ਰਕਿਰਿਆ।' },
      { title: 'ਐਨਾਲਿਟਿਕਸ ਡੈਸ਼ਬੋਰਡ', description: 'ਦ੍ਰਿਸ਼ਟੀ ਅੰਦਰੂਨੀ ਅਤੇ ਭਵਿੱਖਬਾਣੀ ਵਿਸ਼ਲੇਸ਼ਣ ਸਮਰੱਥਾਵਾਂ ਨਾਲ ਵਿਸ਼ਤਾਰਕ ਰਿਪੋਰਟਿੰਗ।' }
    ]
  },
  Dogri: {
    sectionTitle: 'विशेषताएं',
    sectionDesc: 'परियोजना प्रबंधन और मूल्यांकन के लिए व्यापक उपकरण।',
    coreCapabilities: 'मुख्य क्षमताएं',
    coreDesc: 'डीपीआर मूल्यांकन प्रणाली की मुख्य विशेषताएं',
    features: [
      { title: 'दस्तावेज़ विश्लेषण', description: 'परियोजना दस्तावेज़ों, तकनीकी विश्लेषण और अनुपालन आवश्यकताओं का स्वचालित विश्लेषण।' },
      { title: 'प्रदर्शन मीट्रिक', description: 'परियोजना के केपीआई, बजट उपयोग और मील के पत्थर की उपलब्धियों की वास्तविक समय ट्रैकिंग।' },
      { title: 'अलर्ट सिस्टम', description: 'संभावित समस्याओं, समय सीमा चेतावनियों और अनुपालन उल्लंघनों के लिए सक्रिय सूचनाएं।' },
      { title: 'हितधारक पोर्टल', description: 'सरकारी अधिकारियों, ठेकेदारों और परियोजना प्रबंधकों के लिए केंद्रीकृत पहुंच।' },
      { title: 'क्लाउड एकीकरण', description: 'स्वचालित बैकअप और डेटा सिंक्रोनाइज़ेशन के साथ सुरक्षित क्लाउड-आधारित अवसंरचना।' },
      { title: 'सुरक्षा अनुपालन', description: 'डेटा सुरक्षा और नियामक अनुपालन सुनिश्चित करने वाले सरकारी-ग्रेड सुरक्षा प्रोटोकॉल।' },
      { title: 'गुणवत्ता आश्वासन', description: 'मूल्यांकन की सटीकता और पूर्णता सुनिश्चित करने के लिए बहु-स्तरीय सत्यापन प्रक्रिया।' },
      { title: 'एनालिटिक्स डैशबोर्ड', description: 'दृश्य अंतर्दृष्टि और भविष्य कहनेवाला विश्लेषण क्षमताओं के साथ व्यापक रिपोर्टिंग।' }
    ]
  },
  Kashmiri: {
    sectionTitle: 'خصوصیات',
    sectionDesc: 'پروجیکٹ مینجمنٹ اور اسسمنٹ کے لیے مکمل ٹولز۔',
    coreCapabilities: 'اہم خصوصیات',
    coreDesc: 'ڈی پی آر اسسمنٹ سسٹم کی اہم خصوصیات',
    features: [
      { title: 'دستاویز تجزیہ', description: 'پروجیکٹ دستاویزات، تکنیکی وضاحتوں اور تعمیل کی ضروریات کا خودکار تجزیہ۔' },
      { title: 'کارکردگی میٹرکس', description: 'پروجیکٹ KPIs، بجٹ کے استعمال اور سنگ میل کی کامیابیوں کی حقیقی وقت میں نگرانی۔' },
      { title: 'الرٹ سسٹم', description: 'ممکنہ مسائل، ڈیڈ لائن وارننگز اور تعمیل کی خلاف ورزیوں کے لیے فعال اطلاعات۔' },
      { title: 'اسٹیک ہولڈر پورٹل', description: 'سرکاری اہلکاروں، ٹھیکیداروں اور پروجیکٹ مینیجرز کے لیے مرکزی رسائی۔' },
      { title: 'کلاؤڈ انضمام', description: 'خودکار بیک اپ اور ڈیٹا ہم وقت سازی کے ساتھ محفوظ کلاؤڈ پر مبنی انفراسٹرکچر۔' },
      { title: 'سیکیورٹی کمپلائنس', description: 'ڈیٹا کے تحفظ اور ریگولیٹری تعمیل کو یقینی بنانے والے سرکاری معیار کے حفاظتی پروٹوکول۔' },
      { title: 'کوالٹی اشورینس', description: 'تشخیص کی درستگی اور مکمل ہونے کو یقینی بنانے کے لیے کثیر سطحی توثیقی عمل۔' },
      { title: 'تجزیاتی ڈیش بورڈ', description: 'بصری بصیرت اور پیش گوئی تجزیات کی صلاحیتوں کے ساتھ جامع رپورٹنگ۔' }
    ]
  }
};

export default function Features() {
  const { language } = useLanguage();
  const icons = [
    DocumentTextIcon,
    ChartBarIcon,
    BellAlertIcon,
    UserGroupIcon,
    CloudArrowUpIcon,
    LockClosedIcon,
    ClipboardDocumentCheckIcon,
    PresentationChartLineIcon
  ];
  const t = translations[language] || translations.English;

  return (
    <section id="features" className="relative bg-white py-20">
      {/* Content Container */}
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

        {/* Simplified Layout: Key Features + Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Key Features - Only 4 Most Important */}
          <div className="space-y-8">
            <div className="text-left">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t.coreCapabilities}</h3>
              <p className="text-gray-600 text-sm">{t.coreDesc}</p>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {t.features.slice(0, 4).map((feature, index) => {
                const Icon = icons[index];
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-gray-50 backdrop-blur-sm border border-gray-200 rounded-lg p-5 hover:border-blue-300 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                        <Icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-gray-900 mb-1">{feature.title}</h4>
                        <p className="text-gray-600 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          {/* All Features List (Optional: can be expanded for more details) */}
          <div className="space-y-8">
            <div className="text-left">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t.sectionTitle}</h3>
              <p className="text-gray-600 text-sm">{t.sectionDesc}</p>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {t.features.map((feature, index) => {
                const Icon = icons[index];
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-gray-50 backdrop-blur-sm border border-gray-200 rounded-lg p-5 hover:border-blue-300 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                        <Icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-gray-900 mb-1">{feature.title}</h4>
                        <p className="text-gray-600 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

