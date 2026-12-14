import { createContext, useState, useContext } from 'react';
import { translations } from '../utils/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('English');

    const t = (key) => {
        return translations[language][key] || key;
    };

    // Helper to get localized content from DB objects
    // usage: t_content(scheme, 'name') -> returns scheme.name, scheme.name_hi, or scheme.name_ta
    const t_content = (obj, field) => {
        if (!obj) return "";
        let suffix = "";
        if (language === 'Hindi') suffix = "_hi";
        if (language === 'Tamil') suffix = "_ta";

        return obj[`${field}${suffix}`] || obj[field] || "";
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, t_content }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
