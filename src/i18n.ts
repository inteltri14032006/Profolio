import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translations
const resources = {
  en: {
    translation: {
      'About': 'About',
      'Skills': 'Skills',
      'Experience': 'Experience',
      'Projects': 'Projects',
      'Contact': 'Contact',
      'Hire Me': 'Hire Me',
      'Data': 'Data'
    }
  },
  vi: {
    translation: {
      'About': 'Giới thiệu',
      'Skills': 'Kỹ năng',
      'Experience': 'Kinh nghiệm',
      'Projects': 'Dự án',
      'Contact': 'Liên hệ',
      'Hire Me': 'Thuê tôi',
      'Data': 'Dữ liệu'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;