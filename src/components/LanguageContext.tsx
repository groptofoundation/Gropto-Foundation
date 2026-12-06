"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "EN" | "HI";

interface LanguageContextType {
  lang: Lang;
  setLanguage: (newLang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "EN",
  setLanguage: () => {},
  toggleLang: () => {},
});

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
          },
          elementId: string
        ) => void;
      };
    };
  }
}

function setGoogleTranslateCookie(targetLang: Lang) {
  const hostname = window.location.hostname;
  if (targetLang === "HI") {
    document.cookie = "googtrans=/en/hi; path=/";
    if (hostname && hostname !== "localhost" && !hostname.match(/^\d+\.\d+\.\d+\.\d+$/)) {
      document.cookie = `googtrans=/en/hi; path=/; domain=.${hostname}`;
    }
  } else {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    document.cookie = "googtrans=/en/en; path=/";
    if (hostname && hostname !== "localhost" && !hostname.match(/^\d+\.\d+\.\d+\.\d+$/)) {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${hostname}`;
      document.cookie = `googtrans=/en/en; path=/; domain=.${hostname}`;
    }
  }
}

function triggerGoogleTranslateCombo(targetLang: Lang): boolean {
  const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (!select) return false;
  select.value = targetLang === "HI" ? "hi" : "en";
  select.dispatchEvent(new Event("change"));
  return true;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("EN");

  useEffect(() => {
    const saved = localStorage.getItem("gropto_lang");
    const hasHiCookie = document.cookie.includes("googtrans=/en/hi");
    const initialLang: Lang = saved === "HI" || hasHiCookie ? "HI" : "EN";
    setLang(initialLang);

    if (initialLang === "HI") {
      setGoogleTranslateCookie("HI");
    }

    // Initialize hidden Google Translate element for full-page translation
    if (!document.getElementById("google-translate-script")) {
      window.googleTranslateElementInit = () => {
        if (window.google?.translate?.TranslateElement) {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: "en",
              includedLanguages: "en,hi",
              autoDisplay: false,
            },
            "google_translate_element"
          );

          if (localStorage.getItem("gropto_lang") === "HI") {
            setTimeout(() => triggerGoogleTranslateCombo("HI"), 300);
          }
        }
      };

      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const setLanguage = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem("gropto_lang", newLang);
    document.documentElement.lang = newLang === "HI" ? "hi" : "en";
    setGoogleTranslateCookie(newLang);

    const switched = triggerGoogleTranslateCombo(newLang);
    if (!switched) {
      // Fallback: reload so Google Translate picks up the googtrans cookie on init
      window.location.reload();
    } else if (newLang === "EN") {
      // Ensure clean restore of any React-managed nodes when switching back to English
      setTimeout(() => {
        if (document.querySelector(".goog-te-combo")) {
          triggerGoogleTranslateCombo("EN");
        }
      }, 150);
    }
  };

  const toggleLang = () => {
    setLanguage(lang === "EN" ? "HI" : "EN");
  };

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, toggleLang }}>
      <div id="google_translate_element" className="hidden" aria-hidden="true" />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
