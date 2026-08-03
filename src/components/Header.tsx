"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useContent, useLang } from "@/content/siteContent";
import { useTheme } from "@/content/ThemeProvider";
import type { Lang } from "@/content/LanguageProvider";

/* ─── Language options ─── */
const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "zh", label: "中文" },
  { code: "fr", label: "Français" },
];

/* Short labels shown on the trigger button */
const LANG_SHORT: Record<Lang, string> = {
  en: "EN",
  zh: "中文",
  fr: "FR",
};

/* ─── Component ─── */
export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopLangOpen, setDesktopLangOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);
  const { BRAND, NAV } = useContent();
  const { lang, setLang } = useLang();
  const { theme, toggleTheme } = useTheme();

  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);

  /* Close desktop dropdown on outside click */
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (desktopDropdownRef.current && !desktopDropdownRef.current.contains(e.target as Node)) {
        setDesktopLangOpen(false);
      }
    }
    if (desktopLangOpen) {
      document.addEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [desktopLangOpen]);

  /* Close mobile language dropdown on outside click */
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(e.target as Node)) {
        setMobileLangOpen(false);
      }
    }
    if (mobileLangOpen) {
      document.addEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [mobileLangOpen]);

  const selectDesktopLang = (code: Lang) => {
    setLang(code);
    setDesktopLangOpen(false);
  };

  const selectMobileLang = (code: Lang) => {
    setLang(code);
    setMobileLangOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 dark:bg-navy-900/90 backdrop-blur-md border-b border-navy-100 dark:border-navy-700 animate-fade-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="#" className="flex items-center gap-3">
            <div className="relative h-9 w-20 sm:h-10 sm:w-24 overflow-hidden" aria-hidden="true">
              <Image
                src={BRAND.iconPath}
                alt=""
                fill
                sizes="96px"
                priority
                className="object-cover scale-[1.7] brightness-0 dark:invert"
              />
            </div>
            <span className="text-lg sm:text-xl font-bold text-navy-800 dark:text-white tracking-wider">
              {BRAND.name}
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV.links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-medium text-navy-600 dark:text-navy-300 hover:text-navy-800 dark:hover:text-white transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right section: lang dropdown / theme toggle / CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language dropdown (desktop) */}
            <div className="relative" ref={desktopDropdownRef}>
              <button
                onClick={() => setDesktopLangOpen((v) => !v)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-navy-200 dark:border-navy-600 text-xs font-semibold text-navy-600 dark:text-navy-300 hover:bg-navy-50 dark:hover:bg-navy-700 transition-colors"
              >
                {LANG_SHORT[lang]}
                <svg
                  className={`w-3 h-3 transition-transform ${desktopLangOpen ? "rotate-180" : ""}`}
                  fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {desktopLangOpen && (
                <div className="absolute right-0 mt-1.5 w-36 rounded-lg border border-navy-200 dark:border-navy-600 bg-white dark:bg-navy-800 shadow-lg py-1 z-50">
                  {LANG_OPTIONS.map(({ code, label }) => (
                    <button
                      key={code}
                      onClick={() => selectDesktopLang(code)}
                      className={`w-full text-left px-3 py-1.5 text-sm transition-colors ${
                        lang === code
                          ? "bg-navy-100 dark:bg-navy-700 text-navy-800 dark:text-white font-semibold"
                          : "text-navy-600 dark:text-navy-300 hover:bg-navy-50 dark:hover:bg-navy-700"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-navy-500 dark:text-navy-300 hover:bg-navy-100 dark:hover:bg-navy-700 transition-colors"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              )}
            </button>

            <Link
              href="#contact"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-navy-800 dark:bg-navy-100 text-white dark:text-navy-900 text-sm font-semibold hover:bg-navy-700 dark:hover:bg-navy-200 transition-colors"
            >
              {NAV.ctaLabel}
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 text-navy-600 dark:text-navy-300 hover:text-navy-800 dark:hover:text-white"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-navy-900 border-t border-navy-100 dark:border-navy-700 px-4 pb-6 pt-2">
          <nav className="flex flex-col gap-3">
            {/* Language dropdown + theme toggle row */}
            <div className="flex items-center gap-3">
              {/* Mobile language dropdown */}
              <div className="relative flex-1" ref={mobileDropdownRef}>
                <button
                  onClick={() => setMobileLangOpen((v) => !v)}
                  className="w-full flex items-center justify-between gap-1.5 px-3 py-1.5 rounded-md border border-navy-200 dark:border-navy-600 text-xs font-semibold text-navy-600 dark:text-navy-300 hover:bg-navy-50 dark:hover:bg-navy-700 transition-colors"
                >
                  {LANG_SHORT[lang]}
                  <svg
                    className={`w-3 h-3 transition-transform ${mobileLangOpen ? "rotate-180" : ""}`}
                    fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>

                {mobileLangOpen && (
                  <div className="absolute left-0 mt-1 w-40 rounded-lg border border-navy-200 dark:border-navy-600 bg-white dark:bg-navy-800 shadow-lg py-1 z-50">
                    {LANG_OPTIONS.map(({ code, label }) => (
                      <button
                        key={code}
                        onClick={() => { selectMobileLang(code); }}
                        className={`w-full text-left px-3 py-1.5 text-sm transition-colors ${
                          lang === code
                            ? "bg-navy-100 dark:bg-navy-700 text-navy-800 dark:text-white font-semibold"
                            : "text-navy-600 dark:text-navy-300 hover:bg-navy-50 dark:hover:bg-navy-700"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Theme toggle mobile */}
              <button
                onClick={() => { toggleTheme(); closeMobile(); }}
                className="p-2 rounded-md text-navy-500 dark:text-navy-300 hover:bg-navy-100 dark:hover:bg-navy-700 transition-colors flex-shrink-0"
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                  </svg>
                )}
              </button>
            </div>

            {/* Nav links */}
            {NAV.links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={closeMobile}
                className="text-sm font-medium text-navy-600 dark:text-navy-300 hover:text-navy-800 dark:hover:text-white transition-colors"
              >
                {label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={closeMobile}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-navy-800 dark:bg-navy-100 text-white dark:text-navy-900 text-sm font-semibold hover:bg-navy-700 dark:hover:bg-navy-200 transition-colors mt-2"
            >
              {NAV.ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
