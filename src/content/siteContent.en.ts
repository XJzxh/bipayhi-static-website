import type { SiteContent } from "./types";

const en: SiteContent = {
  BRAND: {
    name: "HIPAYHI",
    shortName: "CM",
    tagline: "CAD and USDC wallet services for Canadian residents.",
    email: "support@hipayhi.com",
    logoPath: "/hipayhi_logo.png",
    iconPath: "/hipayhi_logo.png",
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
    badge: "Canadian CAD & USDC Wallet",
    title: "Move between CAD and USDC with confidence",
    subtitle:
      "HIPAYHI is a Canadian payment app for verified residents to deposit, hold, convert, and withdraw CAD and USDC through one account.",
    ctaContact: "Contact HIPAYHI",
    ctaLearn: "Explore Wallet Services",
  },

  ABOUT: {
    eyebrow: "About Us",
    title: "One account for CAD and USDC",
    paragraphs: [
      "HIPAYHI is designed for Canadian residents aged 18 and older who need a clear way to move between Canadian dollars and USDC.",
      "Through the mobile app and web dashboard, verified users can fund a CAD wallet by bank transfer, receive USDC, convert between CAD and USDC, withdraw funds, and access additional payment features as they become available.",
    ],
    stats: [
      { label: "CAD Wallet" },
      { label: "USDC Wallet" },
      { label: "CAD ↔ USDC Conversion" },
      { label: "Coming Soon" },
    ],
  },

  SERVICES: {
    eyebrow: "Our Services",
    title: "Wallet and payment services",
    description:
      "The HIPAYHI plan connects Canadian payment rails with a USDC wallet in one verified account.",
    cards: [
      {
        title: "CAD Deposits",
        description:
          "Fund a HIPAYHI CAD Wallet by bank transfer, subject to verification, limits, and transaction screening.",
        icon: "wallet",
      },
      {
        title: "USDC Deposits & Withdrawals",
        description:
          "Receive or send USDC through supported Solana and Sui addresses, with wallet screening and withdrawal controls.",
        icon: "send",
      },
      {
        title: "CAD ↔ USDC Conversion",
        description:
          "Convert between CAD and USDC inside the HIPAYHI ledger with a quote and spread shown before confirmation.",
        icon: "refresh",
      },
      {
        title: "CAD Withdrawals",
        description:
          "Withdraw an eligible CAD balance to a Canadian bank account by bank transfer.",
        icon: "currency",
      },
      {
        title: "Coming Soon",
        description:
          "Additional everyday payment features are being prepared. Details will be announced when they are available.",
        icon: "transfer",
      },
      {
        title: "HIPAYHI Plus",
        description:
          "A planned subscription tier with higher limits, reduced conversion spreads, fee benefits, and priority support.",
        icon: "chart",
      },
    ],
  },

  TECHNOLOGY: {
    eyebrow: "Technology & Security",
    title: "Technology for a dual-currency payment app",
    description:
      "The planned platform combines mobile and web access, CAD payment processing, USDC custody, compliance screening, and daily reconciliation.",
    features: [
      {
        title: "Mobile & Web Access",
        description:
          "A React Native mobile app and responsive web dashboard provide access to balances, deposits, conversion, withdrawals, upcoming payment features, and transaction history.",
      },
      {
        title: "KYC & Transaction Screening",
        description:
          "Identity verification, sanctions checks, transaction monitoring, and risk-based review are required before and during account activity.",
      },
      {
        title: "CAD Payment Processing",
        description:
          "Bank-transfer instructions connect the user CAD Wallet with Canadian payment processing and safeguarded account flows.",
      },
      {
        title: "USDC Custody & Monitoring",
        description:
          "Cregis wallet infrastructure and blockchain monitoring support USDC deposits and withdrawals on Solana and Sui.",
      },
      {
        title: "Safeguarding & Reconciliation",
        description:
          "Daily balance reconciliation, safeguarding sweeps, transaction records, access controls, and incident procedures support accountable operations.",
      },
    ],
  },

  WHY_US: {
    eyebrow: "Why HIPAYHI",
    title: "Built for CAD and USDC in Canada",
    description:
      "HIPAYHI focuses on a defined Canadian use case: helping verified residents move between a CAD wallet and a USDC wallet.",
    visualCard: {
      title: "CAD & USDC Payment Flow",
      description:
        "A single account connects verified users, CAD payment rails, USDC wallets, internal conversion, withdrawals, and transaction records.",
      badges: ["CAD Wallet", "USDC Wallet", "Bank Transfer", "KYC / AML"],
    },
    reasons: [
      {
        title: "Registered Canadian PSP & MSB",
        description:
          "HIPAYHI is registered as a payment service provider with the Bank of Canada and as a money services business with FINTRAC. FINTRAC registration is not an endorsement or licence.",
        icon: "shield-check",
      },
      {
        title: "Transparent CAD–USDC Conversion",
        description:
          "The quoted CAD–USDC conversion rate and applicable spread are shown before the user confirms an internal ledger exchange.",
        icon: "network",
      },
      {
        title: "Safeguarding & Monitoring",
        description:
          "The operating model includes KYC, transaction screening, daily reconciliation, safeguarding arrangements, and documented incident procedures.",
        icon: "clipboard-list",
      },
      {
        title: "Consumer-Focused Experience",
        description:
          "Deposits, conversion, withdrawals, upcoming payment features, limits, and transaction records are designed to be managed through one mobile and web experience.",
        icon: "chart",
      },
    ],
  },

  CONTACT: {
    eyebrow: "Contact",
    title: "Questions about HIPAYHI?",
    description:
      "Ask about CAD or USDC deposits, conversion, withdrawals, upcoming features, account eligibility, or the planned launch.",
    fields: {
      name: { label: "Name", placeholder: "Your name", required: true },
      email: { label: "Email", placeholder: "you@example.com", required: true },
      company: { label: "Phone (optional)", placeholder: "Your phone number", required: false },
      message: {
        label: "Message",
        placeholder: "Tell us what you would like to know about HIPAYHI...",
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
      company: "Phone",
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
      "HIPAYHI is a Bank of Canada-registered PSP and FINTRAC-registered MSB. FINTRAC registration does not constitute endorsement or licensing. Services remain subject to eligibility, launch availability, compliance review, and applicable terms.",
  },

  SEO: {
    title: "HIPAYHI — CAD & USDC Wallet for Canada",
    description:
      "A Canadian CAD and USDC wallet platform for deposits, conversion, withdrawals, and planned payment features.",
  },

  HERO_VISUAL: {
    title: "CAD & USDC Wallet",
    subtitle: "A dual-currency payment account for Canadian residents",
    regions: ["Canada"],
    stablecoinPanel: { tokens: "CAD / USDC", description: "Dual-wallet account" },
    compliancePanel: { status: "KYC / AML", description: "Verification required" },
    settlementPanel: { status: "Internal conversion", description: "Quote before confirmation" },
    multiChainPanel: { label: "USDC networks", description: "Planned launch support" },
    footerNote: "Features are subject to launch availability and account eligibility",
    multiChainSectionTitle: "USDC Deposit Networks",
    multiChainRails: [
      { chain: "Solana", assets: "USDC", status: "At launch", iconPath: "/chains/solana.svg" },
      { chain: "Sui", assets: "USDC", status: "At launch", iconPath: "/chains/sui.png" },
    ],
    chips: ["USDC", "Solana", "Sui"],
  },

  SERVICES_FLOW: {
    title: "How it works",
    steps: [
      "Create Account",
      "Complete KYC",
      "Fund CAD or USDC",
      "Convert or Withdraw",
      "Review Records",
    ],
  },

  TECH_ARCH: {
    title: "Architecture Overview",
    layers: [
      "User App",
      "KYC & AML",
      "CAD & USDC Wallets",
      "Payments & Custody",
      "Reconciliation",
    ],
  },

  REGULATORY: {
    eyebrow: "Compliance",
    title: "Registered in Canada",
    description:
      "HIPAYHI holds current Canadian registrations relevant to the payment and virtual-currency services described in the business plan.",
    jurisdictions: [
      {
        country: "Canada",
        flagPath: "/flags/canada.svg",
        status: "Registered",
        description: "Bank of Canada payment service provider and FINTRAC money services business registrations",
      },
    ],
  },

  PARTNERS: {
    eyebrow: "Service Model",
    title: "Planned service providers",
    description:
      "The business plan identifies specialist providers for CAD payments, USDC custody, identity verification, transaction monitoring, and other upcoming services.",
    categories: [
      {
        title: "DCBank",
        description:
          "Planned CAD bank-transfer processing and trust-account safeguarding support.",
        icon: "bank",
      },
      {
        title: "InterCash",
        description:
          "Planned support for additional payment features; availability and details will be announced when confirmed.",
        icon: "liquidity",
      },
      {
        title: "Cregis",
        description:
          "Planned USDC wallet infrastructure, custody controls, and blockchain transfer support.",
        icon: "custody",
      },
      {
        title: "Trulioo / Persona",
        description:
          "Planned identity verification, document checks, and onboarding support for Canadian residents.",
        icon: "kyc",
      },
      {
        title: "Chainalysis",
        description:
          "Planned blockchain address screening and transaction monitoring for USDC activity.",
        icon: "api",
      },
    ],
  },

  GOVERNANCE: {
    eyebrow: "Governance",
    title: "Controls described in the business plan",
    description:
      "The operating model combines RPAA obligations, AML controls, safeguarding, reconciliation, vendor oversight, security, and incident response.",
    areas: [
      {
        title: "RPAA Risk & Incident Response",
        description:
          "An operational risk and incident response framework with escalation, containment, records, and required reporting.",
        icon: "gavel",
      },
      {
        title: "AML / KYC & FINTRAC Reporting",
        description:
          "Identity verification, sanctions screening, transaction monitoring, enhanced review, and regulatory reporting when required.",
        icon: "shield-check",
      },
      {
        title: "Access & Wallet Security",
        description:
          "Role-based access, wallet authorization controls, key-management procedures, monitoring, backups, and recovery planning.",
        icon: "lock",
      },
      {
        title: "Safeguarding & Daily Sweeps",
        description:
          "Excess CAD and USDC balances are planned to move to designated safeguarding accounts above an operating buffer.",
        icon: "arrows",
      },
      {
        title: "Daily Reconciliation & Records",
        description:
          "User ledgers are reconciled against bank and custodian balances, with transaction logs and audit trails retained.",
        icon: "chart-bar",
      },
      {
        title: "Vendor Oversight & Continuity",
        description:
          "Provider service levels, business continuity, disaster recovery, testing, and annual safeguarding confirmation are part of the planned controls.",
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
