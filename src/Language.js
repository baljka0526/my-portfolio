import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext();
const storageKey = "portfolio-language";

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return window.localStorage.getItem(storageKey) === "mn" ? "mn" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "mn" ? "Baljka | Портфолио" : "Baljka's";

    try {
      window.localStorage.setItem(storageKey, language);
    } catch {
      // Language switching works even when browser storage is disabled.
    }
  }, [language]);

  const t = (english, mongolian) => language === "mn" ? mongolian : english;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
