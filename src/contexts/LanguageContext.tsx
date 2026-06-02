import React, { createContext, useContext, useState, useEffect } from "react";

type LanguageContextType = {
  lang: string;
  setLang: (lang: string) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Simple dictionary for demonstration
const translations: Record<string, Record<string, string>> = {
  UZ: {
    "login.title": "KIRISH",
    "login.email": "ELEKTRON POCHTA",
    "login.password": "MAXFIY PAROL",
    "nav.feed": "Yangiliklar",
    "nav.map": "Xarita",
    "nav.clan": "Jamoa",
    "nav.market": "Bozor",
    "nav.profile": "Profil"
  },
  EN: {
    "login.title": "LOGIN",
    "login.email": "EMAIL ADDRESS",
    "login.password": "PASSWORD",
    "nav.feed": "Feed",
    "nav.map": "Map",
    "nav.clan": "Clan",
    "nav.market": "Market",
    "nav.profile": "Profile"
  },
  RU: {
    "login.title": "ВХОД",
    "login.email": "ЭЛЕКТРОННАЯ ПОЧТА",
    "login.password": "ПАРОЛЬ",
    "nav.feed": "Новости",
    "nav.map": "Карта",
    "nav.clan": "Клан",
    "nav.market": "Рынок",
    "nav.profile": "Профиль"
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState(localStorage.getItem('appLang') || 'UZ');

  const setLang = (newLang: string) => {
    setLangState(newLang);
    localStorage.setItem('appLang', newLang);
    // Explicitly dispatch an event so other tabs/components listening to storage can update
    window.dispatchEvent(new Event('languageChange'));
  };

  useEffect(() => {
    const handleStorageChange = () => {
      setLangState(localStorage.getItem('appLang') || 'UZ');
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('languageChange', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('languageChange', handleStorageChange);
    };
  }, []);

  const t = (key: string) => {
    return translations[lang]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
