/**
 * LanguageProvider.tsx — React context and hooks for i18n.
 */

"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import en from "./siteContent.en";
import zh from "./siteContent.zh";
import ka from "./siteContent.ka";
import type { SiteContent } from "./types";

export type Lang = "en" | "zh" | "ka";

const KEY = "bipayhi-lang";

const CONTENT: Record<Lang, SiteContent> = { en, zh, ka };

/* ─────── Context ─────── */
interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const LangContext = createContext<LangCtx>({ lang: "en", setLang: () => {} });

/* ─────── Hook for components ─────── */
export function useContent(): SiteContent {
  const { lang } = useLang();
  return CONTENT[lang];
}

export function useLang(): LangCtx {
  return useContext(LangContext);
}

/* ─────── Provider ─────── */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "zh" || saved === "ka") {
      setLangState(saved);
    }
    setMounted(true);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem(KEY, l);
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  // Avoid hydration mismatch: render children only after mount
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <LangContext.Provider value={value}>{children}</LangContext.Provider>
  );
}
