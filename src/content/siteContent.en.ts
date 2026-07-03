import type { SiteContent } from "./types";

const en: SiteContent = {
  BRAND: {
    name: "BIPAYHI",
    shortName: "CM",
    tagline:
      "Regulated digital asset liquidity and settlement infrastructure for stablecoin conversion and cross-border settlement.",
    email: "support@bipayhi.com",
    logoPath: "/Bipayhi_icon.png",
    iconPath: "/Bipayhi_icon.png",
  },

  NAV: {
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Technology", href: "#technology" },
      { label: "Contact", href: "#contact" },
    ],
    ctaLabel: "Contact Us",
  },

  HERO: {
    badge: "Regulated Digital Asset Infrastructure",
    title: "Regulated Stablecoin Liquidity and Settlement Infrastructure",
    subtitle:
      "BIPAYHI helps businesses and investors convert, move, and settle stablecoin liquidity across borders through structured digital asset infrastructure.",
    ctaContact: "Discuss a Settlement Requirement",
    ctaLearn: "Explore Infrastructure",
  },

  ABOUT: {
    eyebrow: "About Us",
    title: "Licensed digital asset settlement infrastructure",
    paragraphs: [
      "BIPAYHI is a regulated digital asset liquidity and settlement infrastructure provider serving businesses, investors, and cross-border transaction flows. The company focuses on stablecoin conversion, liquidity access, and documented settlement processes designed for real-world commercial activity.",
      "Rather than speculative trading, BIPAYHI's infrastructure connects digital assets to real economic activity — stablecoin conversion, structured settlement records, compliance workflows, and documented transaction processes.",
    ],
    stats: [
      { label: "Stablecoin Conversion" },
      { label: "Cross-Border Settlement" },
      { label: "Compliance Workflow" },
      { label: "Documented Processes" },
    ],
  },

  SERVICES: {
    eyebrow: "Our Services",
    title: "What we offer",
    description:
      "Stablecoin liquidity and settlement services designed for regulated financial operations.",
    cards: [
      {
        title: "Stablecoin Conversion",
        description:
          "Structured conversion between supported stablecoins and fiat-linked settlement needs, with pricing and execution processes designed for business use.",
        icon: "refresh",
      },
      {
        title: "Cross-Border Settlement",
        description:
          "Settlement support for international transaction flows where traditional banking rails may introduce delays, friction, or regional limitations.",
        icon: "send",
      },
      {
        title: "Liquidity Access",
        description:
          "Access to stablecoin liquidity through treasury management, exchange-based sourcing, and partner liquidity channels.",
        icon: "layers",
      },
      {
        title: "Compliance-Supported Onboarding",
        description:
          "KYC / KYB, transaction purpose review, documentation checks, and risk-based approval workflows before execution.",
        icon: "user-check",
      },
    ],
  },

  TECHNOLOGY: {
    eyebrow: "Technology & Security",
    title: "Infrastructure built for institutional use",
    description:
      "Designed to support controlled digital asset settlement operations with structured onboarding, liquidity coordination, transaction records, and reporting workflows.",
    features: [
      {
        title: "Client Access",
        description:
          "API-based access for quote requests, trade initiation, settlement instructions, and reporting. Role-based permissions and access controls for different user types.",
      },
      {
        title: "Compliance Layer",
        description:
          "KYC / KYB verification, sanctions screening, transaction purpose review, and risk-based approval routing before execution.",
      },
      {
        title: "Liquidity Engine",
        description:
          "Coordination of stablecoin liquidity across exchange, OTC, and treasury sources with automated routing and execution logic.",
      },
      {
        title: "Treasury & Settlement",
        description:
          "Multi-chain settlement execution for USDT and USDC, wallet management, transaction authorization, and balance reconciliation.",
      },
      {
        title: "Reconciliation & Reporting",
        description:
          "Transaction records, settlement confirmations, balance tracking, and periodic reporting for operational and audit purposes.",
      },
    ],
  },

  WHY_US: {
    eyebrow: "Why BIPAYHI",
    title: "A regulated approach to stablecoin operations",
    description:
      "BIPAYHI is designed for businesses that need stablecoin liquidity and settlement within a regulated, controlled operating framework.",
    visualCard: {
      title: "Settlement Infrastructure Network",
      description:
        "A structured digital asset infrastructure layer connecting compliance review, liquidity coordination, settlement execution, and reporting workflows.",
      badges: ["KYC / KYB", "USDT / USDC", "Reporting", "Multi-chain"],
    },
    reasons: [
      {
        title: "Multi-Jurisdiction Regulatory Footprint",
        description:
          "Licensed or registered in Georgia and Canada, with European Union expansion under regulatory review. Each jurisdiction is approached based on its specific framework and requirements.",
        icon: "globe",
      },
      {
        title: "Compliance-First Operating Model",
        description:
          "KYC / KYB verification, transaction purpose review, sanctions screening, and transaction monitoring built into the workflow before execution.",
        icon: "shield-check",
      },
      {
        title: "Settlement-Focused Infrastructure",
        description:
          "Infrastructure designed for stablecoin conversion, cross-border settlement, and documented processes — not speculative trading or retail services.",
        icon: "network",
      },
      {
        title: "Operational Control & Reporting",
        description:
          "Reconciliation, internal controls, audit trails, and reporting capabilities designed for institutional counterparty oversight.",
        icon: "clipboard-list",
      },
    ],
  },

  CONTACT: {
    eyebrow: "Contact",
    title: "Speak with our team",
    description:
      "Tell us about your liquidity, settlement, or digital asset conversion requirements. Our team will review your inquiry and follow up with the appropriate next steps.",
    fields: {
      name: { label: "Name", placeholder: "Your name", required: true },
      email: { label: "Email", placeholder: "you@company.com", required: true },
      company: { label: "Company", placeholder: "Company name", required: false },
      message: {
        label: "Message",
        placeholder: "Describe your settlement scenario, expected transaction flow, or business requirements...",
        required: true,
      },
    },
    successMessage: "Thanks for reaching out! Our team will follow up.",
    submitLabel: "Submit Inquiry",
    disclaimer:
      "Submitting this form will open your email client so you can send the inquiry to our team.",
    validationMessage: "Please fill in the following required fields:",
    mailtoBodyFields: {
      name: "Name",
      email: "Email",
      company: "Company",
      message: "Message",
    },
  },

  FOOTER: {
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Technology", href: "#technology" },
      { label: "Contact", href: "#contact" },
    ],
    copyright: "All rights reserved.",
    disclaimer:
      "BIPAYHI provides digital asset liquidity and settlement services subject to applicable regulatory, compliance, and onboarding requirements.",
  },

  SEO: {
    title:
      "BIPAYHI — Regulated Stablecoin Liquidity and Settlement Infrastructure",
    description:
      "BIPAYHI provides regulated digital asset liquidity, stablecoin conversion, and cross-border settlement infrastructure for businesses and investors.",
  },

  HERO_VISUAL: {
    title: "Global Settlement Network",
    subtitle: "Structured stablecoin liquidity infrastructure across connected settlement regions",
    regions: ["North America", "Europe", "Asia", "Caucasus"],
    stablecoinPanel: { tokens: "USDT / USDC", description: "Liquidity available" },
    compliancePanel: { status: "KYC / KYB", description: "Verified" },
    settlementPanel: { status: "Settlement route", description: "Active" },
    multiChainPanel: { label: "Multi-chain", description: "Supported networks" },
    footerNote: "Infrastructure monitoring — all systems nominal",
    multiChainSectionTitle: "Multi-chain Stablecoin Rails",
    multiChainRails: [
      { chain: "TRON", assets: "USDT", status: "Active", iconPath: "/chains/tron.svg" },
      { chain: "Ethereum", assets: "USDT / USDC", status: "Active", iconPath: "/chains/ethereum.svg" },
      { chain: "BNB Chain", assets: "USDT", status: "Active", iconPath: "/chains/bnb.svg" },
      { chain: "Polygon", assets: "USDC", status: "Ready", iconPath: "/chains/polygon.svg" },
      { chain: "Solana", assets: "USDC", status: "Ready", iconPath: "/chains/solana.svg" },
    ],
    chips: ["USDT", "USDC", "Multi-chain"],
  },

  SERVICES_FLOW: {
    title: "Settlement Flow",
    steps: [
      "Client Request",
      "KYC / KYB Review",
      "Quote & Approval",
      "Liquidity Execution",
      "Reconciliation & Records",
    ],
  },

  TECH_ARCH: {
    title: "Architecture Overview",
    layers: [
      "Client Access",
      "Compliance Layer",
      "Liquidity Engine",
      "Treasury & Settlement",
      "Reconciliation & Reporting",
    ],
  },

  REGULATORY: {
    eyebrow: "Compliance",
    title: "Regulatory Footprint",
    description:
      "BIPAYHI is building regulated digital asset infrastructure across key jurisdictions, combining licensed operations with a structured expansion roadmap.",
    jurisdictions: [
      {
        country: "Georgia",
        flagPath: "/flags/georgia.svg",
        status: "Licensed",
        description: "Digital asset service provider framework",
      },
      {
        country: "Canada",
        flagPath: "/flags/canada.svg",
        status: "Licensed",
        description: "Digital asset and financial services compliance framework",
      },
      {
        country: "European Union",
        flagPath: "/flags/eu.svg",
        status: "Planned Expansion",
        description: "Regulatory pathway under review",
      },
    ],
  },

  PARTNERS: {
    eyebrow: "Ecosystem",
    title: "Partner Ecosystem",
    description:
      "BIPAYHI works with financial, liquidity, compliance, custody, and technology service providers to support secure and scalable digital asset settlement operations.",
    categories: [
      {
        title: "Banking & Payment Partners",
        description:
          "Support for fiat access, settlement accounts, and payment connectivity.",
        icon: "bank",
      },
      {
        title: "Liquidity Providers",
        description:
          "Access to stablecoin liquidity, OTC execution, and exchange-based liquidity sourcing.",
        icon: "liquidity",
      },
      {
        title: "Custody & Wallet Infrastructure",
        description:
          "Secure wallet operations, asset controls, and transaction authorization workflows.",
        icon: "custody",
      },
      {
        title: "KYC / AML Providers",
        description:
          "Identity verification, sanctions screening, transaction monitoring, and risk review.",
        icon: "kyc",
      },
      {
        title: "Technology & API Integrations",
        description:
          "API connectivity, operational automation, reporting, and platform integrations.",
        icon: "api",
      },
    ],
  },

  GOVERNANCE: {
    eyebrow: "Governance",
    title: "Operational Governance",
    description:
      "BIPAYHI is designed with internal controls across legal, compliance, technology, liquidity, finance, operations, and audit functions to support regulated digital asset operations.",
    areas: [
      {
        title: "Legal & Regulatory",
        description:
          "Licensing in applicable jurisdictions with regulatory reporting, legal review, and external advisory support for expansion planning.",
        icon: "gavel",
      },
      {
        title: "AML / Compliance",
        description:
          "KYC / KYB procedures, sanctions screening, transaction monitoring, and periodic compliance reviews.",
        icon: "shield-check",
      },
      {
        title: "Technology & Security",
        description:
          "Access controls, multi-signature wallet configurations, key management, and incident response procedures.",
        icon: "lock",
      },
      {
        title: "Liquidity Operations",
        description:
          "Exposure tracking, counterparty risk assessment, and settlement finality verification across liquidity channels.",
        icon: "arrows",
      },
      {
        title: "Finance & Reporting",
        description:
          "Settlement records, balance reconciliation, internal approval workflows, and operational reporting.",
        icon: "chart-bar",
      },
      {
        title: "Independent Audit",
        description:
          "Periodic internal reviews, transaction sampling, process testing, and audit trail documentation for operational accountability.",
        icon: "clipboard-check",
      },
    ],
  },

  LANG: {
    label: "EN",
  },

  SOCIAL: [
    { label: "Facebook", href: "#", icon: "facebook" },
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "Telegram", href: "#", icon: "telegram" },
    { label: "LinkedIn", href: "#", icon: "linkedin" },
  ],
};

export default en;
