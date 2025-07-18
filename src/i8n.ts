import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import translationEN from "../public/locales/en/en.json";
import translationUR from "../public/locales/ur/ur.json";

const resources = {
  en: { translation: translationEN },
  ur: { translation: translationUR },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    debug: true,
    interpolation: {
      escapeValue: false, // React already escapes
    },
  });

export default i18n;