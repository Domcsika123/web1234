import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { content } from "./content";
import { services } from "./services";

export const LANGS = ["hu", "en", "de"];
const STORAGE_KEY = "auracode-lang";

const readStoredLang = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return LANGS.includes(stored) ? stored : null;
  } catch {
    return null;
  }
};

const LangContext = createContext(null);

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(() => readStoredLang() || "hu");

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* private mode: the choice just isn't remembered */
    }
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, copy: content[lang], svc: services[lang] }),
    [lang]
  );
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);
