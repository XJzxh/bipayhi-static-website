/**
 * siteContent.ts — i18n content exports and re-exports.
 *
 * All content lives in language-specific files (siteContent.en.ts, siteContent.zh.ts).
 * The React context provider is in LanguageProvider.tsx to keep this file TS-only.
 */

import type { SiteContent } from "./types";

export type { SiteContent };
export type { NavLink, ServiceCard, TechFeature, Reason, SocialLink } from "./types";
export type { Lang } from "./LanguageProvider";
export { LanguageProvider, useContent, useLang } from "./LanguageProvider";
