import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import English translation files
import enCommon from './locales/en/common.json';
import enNavbar from './locales/en/navbar.json';
import enHero from './locales/en/hero.json';
import enCapabilities from './locales/en/capabilities.json';
import enProjects from './locales/en/projects.json';
import enTechStack from './locales/en/techStack.json';
import enContact from './locales/en/contact.json';
import enAiCopilot from './locales/en/aiCopilot.json';
import enProjectData from './locales/en/projectData.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: enCommon,
        navbar: enNavbar,
        hero: enHero,
        capabilities: enCapabilities,
        projects: enProjects,
        techStack: enTechStack,
        contact: enContact,
        aiCopilot: enAiCopilot,
        projectData: enProjectData,
      },
    },
    lng: 'en',
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
