import React, { createContext, useContext, useEffect, useState } from "react";
import { dict } from "@/i18n";

const LangContext = createContext({
  lang: "en",
  setLang: () => {},
  t: dict.en,
});

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "en";
    const saved = localStorage.getItem("luna_lang");
    if (saved === "en" || saved === "de") return saved;
    const nav = (navigator.language || "en").toLowerCase();
    return nav.startsWith("de") ? "de" : "en";
  });

  useEffect(() => {
    localStorage.setItem("luna_lang", lang);
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const t = dict[lang] || dict.en;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => useContext(LangContext);
