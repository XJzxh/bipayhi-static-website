/**
 * Shared types for site content (i18n).
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceCard {
  title: string;
  description: string;
  icon: "refresh" | "send" | "layers" | "user-check" | "shield-check" | "chart" | "transfer" | "wallet" | "currency";
}

export interface TechFeature {
  title: string;
  description: string;
}

export interface Reason {
  title: string;
  description: string;
  icon: "globe" | "shield-check" | "network" | "chart" | "clipboard-list";
}

export interface SiteContent {
  BRAND: {
    name: string;
    shortName: string;
    tagline: string;
    email: string;
    logoPath: string;
    iconPath: string;
  };
  NAV: {
    links: NavLink[];
    ctaLabel: string;
  };
  HERO: {
    badge: string;
    title: string;
    subtitle: string;
    ctaContact: string;
    ctaLearn: string;
  };
  ABOUT: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    stats: { label: string }[];
  };
  SERVICES: {
    eyebrow: string;
    title: string;
    description: string;
    cards: ServiceCard[];
  };
  TECHNOLOGY: {
    eyebrow: string;
    title: string;
    description: string;
    features: TechFeature[];
  };
  WHY_US: {
    eyebrow: string;
    title: string;
    description: string;
    reasons: Reason[];
    visualCard: {
      title: string;
      description: string;
      badges: string[];
    };
  };
  CONTACT: {
    eyebrow: string;
    title: string;
    description: string;
    fields: {
      name: { label: string; placeholder: string; required: boolean };
      email: { label: string; placeholder: string; required: boolean };
      company: { label: string; placeholder: string; required: boolean };
      message: { label: string; placeholder: string; required: boolean };
    };
    successMessage: string;
    submitLabel: string;
    disclaimer: string;
    validationMessage: string;
    mailtoBodyFields: {
      name: string;
      email: string;
      company: string;
      message: string;
    };
  };
  FOOTER: {
    links: NavLink[];
    copyright: string;
    disclaimer?: string;
  };
  SEO: {
    title: string;
    description: string;
  };
  /** Language label shown in the toggle button */
  LANG: {
    label: string;
  };

  /** Social media links (Footer + optionally Contact) */
  SOCIAL: SocialLink[];

  /** Hero visual card content */
  HERO_VISUAL: {
    title: string;
    subtitle: string;
    /** Abstract network regions for the globe visual */
    regions: string[];
    /** Stablecoin liquidity mini-panel */
    stablecoinPanel: { tokens: string; description: string };
    /** Compliance mini-panel */
    compliancePanel: { status: string; description: string };
    /** Settlement mini-panel */
    settlementPanel: { status: string; description: string };
    /** Multi-chain mini-panel */
    multiChainPanel: { label: string; description: string };
    /** Footer note */
    footerNote: string;
    /** Multi-chain rails section title */
    multiChainSectionTitle: string;
    /** Multi-chain stablecoin rails */
    multiChainRails: {
      chain: string;
      assets: string;
      status: string;
      iconPath: string;
    }[];
    chips: string[];
  };

  /** Services flow diagram */
  SERVICES_FLOW: {
    title: string;
    steps: string[];
  };

  /** Technology architecture layers */
  TECH_ARCH: {
    title: string;
    layers: string[];
  };

  /** Regulatory footprint section */
  REGULATORY: {
    eyebrow: string;
    title: string;
    description: string;
    jurisdictions: {
      country: string;
      flagPath: string;
      status: string;
      description: string;
    }[];
  };

  /** Partner ecosystem section */
  PARTNERS: {
    eyebrow: string;
    title: string;
    description: string;
    categories: {
      title: string;
      description: string;
      icon: "bank" | "liquidity" | "custody" | "kyc" | "api";
    }[];
  };

  /** Operational governance section */
  GOVERNANCE: {
    eyebrow: string;
    title: string;
    description: string;
    areas: {
      title: string;
      description: string;
      icon: "gavel" | "shield-check" | "lock" | "arrows" | "chart-bar" | "clipboard-check";
    }[];
  };
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "facebook" | "instagram" | "telegram" | "linkedin";
}
