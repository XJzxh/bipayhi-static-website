import type { SiteContent } from "./types";

const fr: SiteContent = {
  BRAND: {
    name: "HIPAYHI",
    shortName: "CM",
    tagline: "Services de portefeuille CAD et USDC pour les résidents canadiens.",
    email: "support@hipayhi.com",
    logoPath: "/hipayhi_logo.png",
    iconPath: "/hipayhi_logo.png",
  },

  NAV: {
    links: [
      { label: "À propos", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Technologie", href: "#technology" },
      { label: "Contact", href: "#contact" },
    ],
    ctaLabel: "Nous contacter",
  },

  HERO: {
    badge: "Portefeuille canadien CAD et USDC",
    title: "Gérez vos CAD et vos USDC en toute confiance",
    subtitle:
      "HIPAYHI est une application de paiement canadienne permettant aux résidents vérifiés de déposer, détenir, convertir et retirer des CAD et des USDC depuis un seul compte.",
    ctaContact: "Contacter HIPAYHI",
    ctaLearn: "Découvrir les services",
  },

  ABOUT: {
    eyebrow: "À propos",
    title: "Un seul compte pour les CAD et les USDC",
    paragraphs: [
      "HIPAYHI est conçu pour les résidents canadiens âgés de 18 ans et plus qui souhaitent passer simplement du dollar canadien à l'USDC.",
      "Depuis l'application mobile et le tableau de bord web, les utilisateurs vérifiés peuvent alimenter un portefeuille CAD par virement bancaire, recevoir des USDC, convertir des CAD et des USDC, retirer des fonds et accéder à d'autres fonctions de paiement lorsqu'elles seront disponibles.",
    ],
    stats: [
      { label: "Portefeuille CAD" },
      { label: "Portefeuille USDC" },
      { label: "Conversion CAD ↔ USDC" },
      { label: "Bientôt disponible" },
    ],
  },

  SERVICES: {
    eyebrow: "Nos services",
    title: "Services de portefeuille et de paiement",
    description:
      "Le plan HIPAYHI relie les rails de paiement canadiens à un portefeuille USDC dans un seul compte vérifié.",
    cards: [
      {
        title: "Dépôts en CAD",
        description:
          "Alimentez un portefeuille CAD HIPAYHI par virement bancaire, sous réserve de vérification, de limites et de contrôles de transaction.",
        icon: "wallet",
      },
      {
        title: "Dépôts et retraits en USDC",
        description:
          "Recevez ou envoyez des USDC via des adresses Solana et Sui prises en charge, avec contrôle des portefeuilles et des retraits.",
        icon: "send",
      },
      {
        title: "Conversion CAD ↔ USDC",
        description:
          "Convertissez des CAD et des USDC dans le registre HIPAYHI après affichage du taux et de l'écart applicables.",
        icon: "refresh",
      },
      {
        title: "Retraits en CAD",
        description:
          "Retirez un solde CAD admissible vers un compte bancaire canadien par virement bancaire.",
        icon: "currency",
      },
      {
        title: "Bientôt disponible",
        description:
          "D'autres fonctions de paiement au quotidien sont en préparation. Les détails seront annoncés dès qu'ils seront disponibles.",
        icon: "transfer",
      },
      {
        title: "HIPAYHI Plus",
        description:
          "Un abonnement prévu offrant des limites supérieures, des écarts réduits, des avantages tarifaires et une assistance prioritaire.",
        icon: "chart",
      },
    ],
  },

  TECHNOLOGY: {
    eyebrow: "Technologie et sécurité",
    title: "La technologie d'une application à deux devises",
    description:
      "La plateforme prévue réunit l'accès mobile et web, le traitement des paiements CAD, la conservation des USDC, les contrôles de conformité et le rapprochement quotidien.",
    features: [
      {
        title: "Accès mobile et web",
        description:
          "Une application React Native et un tableau de bord web donnent accès aux soldes, dépôts, conversions, retraits, fonctions de paiement à venir et historiques.",
      },
      {
        title: "KYC et contrôle des transactions",
        description:
          "La vérification d'identité, le filtrage des sanctions, la surveillance et l'examen fondé sur le risque s'appliquent avant et pendant l'utilisation du compte.",
      },
      {
        title: "Traitement des paiements CAD",
        description:
          "Les instructions de virement bancaire relient le portefeuille CAD au traitement canadien des paiements et aux flux de protection des fonds.",
      },
      {
        title: "Conservation et suivi des USDC",
        description:
          "L'infrastructure Cregis et le suivi blockchain doivent prendre en charge les dépôts et retraits en USDC sur Solana et Sui.",
      },
      {
        title: "Protection des fonds et rapprochement",
        description:
          "Rapprochement quotidien, transferts de protection, registres, contrôles d'accès et procédures d'incident soutiennent la responsabilité opérationnelle.",
      },
    ],
  },

  WHY_US: {
    eyebrow: "Pourquoi HIPAYHI",
    title: "Conçu pour les CAD et les USDC au Canada",
    description:
      "HIPAYHI répond à un besoin canadien précis : aider les résidents vérifiés à gérer un portefeuille CAD et un portefeuille USDC.",
    visualCard: {
      title: "Flux de paiement CAD et USDC",
      description:
        "Un seul compte relie les utilisateurs vérifiés, les paiements CAD, les portefeuilles USDC, la conversion interne, les retraits et les registres.",
      badges: ["Portefeuille CAD", "Portefeuille USDC", "Virement bancaire", "KYC / AML"],
    },
    reasons: [
      {
        title: "PSP et MSB enregistrée au Canada",
        description:
          "HIPAYHI est enregistré comme fournisseur de services de paiement auprès de la Banque du Canada et comme entreprise de services monétaires auprès de CANAFE. L'enregistrement à CANAFE n'est ni une approbation ni une licence.",
        icon: "shield-check",
      },
      {
        title: "Conversion CAD–USDC transparente",
        description:
          "Le taux CAD–USDC et l'écart applicable sont affichés avant la confirmation de l'échange interne.",
        icon: "network",
      },
      {
        title: "Protection et surveillance",
        description:
          "Le modèle comprend KYC, contrôle des transactions, rapprochement quotidien, mesures de protection des fonds et procédures d'incident.",
        icon: "clipboard-list",
      },
      {
        title: "Expérience destinée aux particuliers",
        description:
          "Dépôts, conversion, retraits, fonctions de paiement à venir, limites et historique sont conçus pour être gérés dans une seule expérience mobile et web.",
        icon: "chart",
      },
    ],
  },

  CONTACT: {
    eyebrow: "Contact",
    title: "Une question sur HIPAYHI ?",
    description:
      "Posez vos questions sur les dépôts CAD ou USDC, la conversion, les retraits, les fonctions à venir, l'admissibilité ou le lancement prévu.",
    fields: {
      name: { label: "Nom", placeholder: "Votre nom", required: true },
      email: { label: "E-mail", placeholder: "vous@exemple.com", required: true },
      company: { label: "Téléphone (facultatif)", placeholder: "Votre numéro", required: false },
      message: {
        label: "Message",
        placeholder: "Indiquez ce que vous souhaitez savoir sur HIPAYHI...",
        required: true,
      },
    },
    successMessage: "Merci pour votre message ! Notre équipe vous recontactera.",
    submitLabel: "Envoyer la demande",
    disclaimer:
      "L'envoi de ce formulaire ouvrira votre client de messagerie afin que vous puissiez transmettre votre demande à notre équipe.",
    validationMessage: "Veuillez renseigner les champs obligatoires suivants :",
    mailtoBodyFields: {
      name: "Nom",
      email: "E-mail",
      company: "Téléphone",
      message: "Message",
    },
  },

  FOOTER: {
    links: [
      { label: "À propos", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Technologie", href: "#technology" },
      { label: "Contact", href: "#contact" },
    ],
    copyright: "Tous droits réservés.",
    disclaimer:
      "HIPAYHI est enregistré comme PSP auprès de la Banque du Canada et comme ESM auprès de CANAFE. L'enregistrement à CANAFE ne constitue ni une approbation ni une licence. Les services dépendent de l'admissibilité, du lancement, des contrôles de conformité et des conditions applicables.",
  },

  SEO: {
    title: "HIPAYHI — Portefeuille CAD et USDC au Canada",
    description:
      "Une plateforme canadienne de portefeuilles CAD et USDC pour les dépôts, la conversion, les retraits et les fonctions de paiement prévues.",
  },

  HERO_VISUAL: {
    title: "Portefeuille CAD et USDC",
    subtitle: "Un compte de paiement à deux devises pour les résidents canadiens",
    regions: ["Canada"],
    stablecoinPanel: { tokens: "CAD / USDC", description: "Compte à deux portefeuilles" },
    compliancePanel: { status: "KYC / AML", description: "Vérification requise" },
    settlementPanel: { status: "Conversion interne", description: "Taux affiché avant confirmation" },
    multiChainPanel: { label: "Réseaux USDC", description: "Prise en charge prévue au lancement" },
    footerNote: "Fonctions soumises au lancement et à l'admissibilité du compte",
    multiChainSectionTitle: "Réseaux de dépôt USDC",
    multiChainRails: [
      { chain: "Solana", assets: "USDC", status: "Au lancement", iconPath: "/chains/solana.svg" },
      { chain: "Sui", assets: "USDC", status: "Au lancement", iconPath: "/chains/sui.png" },
    ],
    chips: ["USDC", "Solana", "Sui"],
  },

  SERVICES_FLOW: {
    title: "Fonctionnement",
    steps: [
      "Créer un compte",
      "Effectuer le KYC",
      "Déposer des CAD ou USDC",
      "Convertir ou retirer",
      "Consulter les registres",
    ],
  },

  TECH_ARCH: {
    title: "Vue d'ensemble de l'architecture",
    layers: [
      "Application utilisateur",
      "KYC et AML",
      "Portefeuilles CAD et USDC",
      "Paiements et conservation",
      "Rapprochement",
    ],
  },

  REGULATORY: {
    eyebrow: "Conformité",
    title: "Enregistrée au Canada",
    description:
      "HIPAYHI détient les enregistrements canadiens liés aux services de paiement et de monnaie virtuelle décrits dans le plan d'affaires.",
    jurisdictions: [
      {
        country: "Canada",
        flagPath: "/flags/canada.svg",
        status: "Enregistré",
        description: "Fournisseur de services de paiement enregistré auprès de la Banque du Canada et entreprise de services monétaires enregistrée auprès de CANAFE",
      },
    ],
  },

  PARTNERS: {
    eyebrow: "Modèle de service",
    title: "Prestataires prévus",
    description:
      "Le plan d'affaires identifie des prestataires spécialisés pour les paiements CAD, la conservation des USDC, l'identité, le suivi des transactions et d'autres services à venir.",
    categories: [
      {
        title: "DCBank",
        description:
          "Traitement prévu des virements bancaires CAD et soutien à la protection des fonds en compte en fiducie.",
        icon: "bank",
      },
      {
        title: "InterCash",
        description:
          "Soutien prévu pour d'autres fonctions de paiement; la disponibilité et les détails seront annoncés après confirmation.",
        icon: "liquidity",
      },
      {
        title: "Cregis",
        description:
          "Infrastructure de portefeuille USDC, contrôles de conservation et transferts blockchain prévus.",
        icon: "custody",
      },
      {
        title: "Trulioo / Persona",
        description:
          "Vérification d'identité, contrôle des documents et intégration prévus pour les résidents canadiens.",
        icon: "kyc",
      },
      {
        title: "Chainalysis",
        description:
          "Contrôle des adresses blockchain et suivi prévus pour l'activité USDC.",
        icon: "api",
      },
    ],
  },

  GOVERNANCE: {
    eyebrow: "Gouvernance",
    title: "Contrôles décrits dans le plan d'affaires",
    description:
      "Le modèle combine les obligations RPAA, l'AML, la protection des fonds, le rapprochement, la surveillance des fournisseurs, la sécurité et la réponse aux incidents.",
    areas: [
      {
        title: "Risques RPAA et incidents",
        description:
          "Un cadre de risque opérationnel et de réponse aux incidents couvre l'escalade, la maîtrise, les registres et les déclarations requises.",
        icon: "gavel",
      },
      {
        title: "AML / KYC et déclarations CANAFE",
        description:
          "Vérification d'identité, sanctions, surveillance, examen renforcé et déclarations réglementaires lorsque nécessaire.",
        icon: "shield-check",
      },
      {
        title: "Accès et sécurité des portefeuilles",
        description:
          "Accès par rôle, autorisation des portefeuilles, gestion des clés, suivi, sauvegardes et plan de reprise.",
        icon: "lock",
      },
      {
        title: "Protection et transferts quotidiens",
        description:
          "Les soldes CAD et USDC dépassant le coussin opérationnel doivent être transférés vers des comptes de protection désignés.",
        icon: "arrows",
      },
      {
        title: "Rapprochement et registres quotidiens",
        description:
          "Les registres utilisateurs sont rapprochés des soldes bancaires et du conservateur, avec conservation des journaux et pistes d'audit.",
        icon: "chart-bar",
      },
      {
        title: "Fournisseurs et continuité",
        description:
          "Les contrôles prévus couvrent les niveaux de service, la continuité, la reprise, les tests et la confirmation annuelle de la protection des fonds.",
        icon: "clipboard-check",
      },
    ],
  },

  LANG: {
    label: "FR",
  },

  SOCIAL: [
    { label: "Facebook", href: "#", icon: "facebook" },
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "Telegram", href: "#", icon: "telegram" },
    { label: "LinkedIn", href: "#", icon: "linkedin" },
  ],
};

export default fr;
