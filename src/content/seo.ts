/**
 * Static SEO metadata for Next.js App Router (must be statically analyzable).
 * i18n SEO strings for client-side use live in siteContent.en.ts / siteContent.zh.ts / siteContent.fr.ts.
 */

export const SEO = {
  en: {
    title: "HIPAYHI — CAD & USDC Wallet for Canada",
    description:
      "A Canadian CAD and USDC wallet platform for deposits, conversion, withdrawals, and planned payment features.",
  },
  zh: {
    title: "HIPAYHI — 加拿大 CAD 与 USDC 双钱包",
    description:
      "面向加拿大居民的 CAD 与 USDC 双钱包平台，支持入金、兑换、提现及规划中的支付功能。",
  },
  fr: {
    title: "HIPAYHI — Portefeuille CAD et USDC au Canada",
    description:
      "Une plateforme canadienne de portefeuilles CAD et USDC pour les dépôts, la conversion, les retraits et les fonctions de paiement prévues.",
  },
} as const;
