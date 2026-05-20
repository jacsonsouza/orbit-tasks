import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import translationBR from "./Locales/pt_BR.json";
import translationEN from "./Locales/en.json";

const resources = {
    en: {
        translation: translationEN,
    },
    pt_BR: {
        translation: translationBR,
    },
};

i18n.use(initReactI18next).init({
    resources,

    lng: "pt_BR",
    fallbackLng: "en",

    interpolation: {
        escapeValue: false,
    },
});

export default i18n;
