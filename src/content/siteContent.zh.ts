import type { SiteContent } from "./types";

const zh: SiteContent = {
  BRAND: {
    name: "HIPAYHI",
    shortName: "CM",
    tagline: "面向加拿大居民的 CAD 与 USDC 双钱包服务。",
    email: "support@hipayhi.com",
    logoPath: "/hipayhi_logo.png",
    iconPath: "/hipayhi_logo.png",
  },

  NAV: {
    links: [
      { label: "关于我们", href: "#about" },
      { label: "服务", href: "#services" },
      { label: "技术", href: "#technology" },
      { label: "联系", href: "#contact" },
    ],
    ctaLabel: "联系我们",
  },

  HERO: {
    badge: "加拿大 CAD 与 USDC 双钱包",
    title: "安心管理 CAD 与 USDC",
    subtitle:
      "HIPAYHI 是面向加拿大已验证居民的支付应用，可在同一账户中存入、持有、兑换和提取 CAD 与 USDC。",
    ctaContact: "联系 HIPAYHI",
    ctaLearn: "了解钱包服务",
  },

  ABOUT: {
    eyebrow: "关于我们",
    title: "一个账户管理 CAD 与 USDC",
    paragraphs: [
      "HIPAYHI 面向年满 18 周岁的加拿大居民，为用户提供清晰的加元与 USDC 管理方式。",
      "通过移动应用和网页端，完成验证的用户可通过银行转账为 CAD 钱包入金、接收 USDC、进行 CAD 与 USDC 兑换、提取资金，并在更多支付功能上线后使用。",
    ],
    stats: [
      { label: "CAD 钱包" },
      { label: "USDC 钱包" },
      { label: "CAD ↔ USDC 兑换" },
      { label: "敬请期待" },
    ],
  },

  SERVICES: {
    eyebrow: "我们的服务",
    title: "钱包与支付服务",
    description:
      "HIPAYHI 计划在一个已验证账户中连接加拿大支付通道与 USDC 钱包。",
    cards: [
      {
        title: "CAD 入金",
        description:
          "通过银行转账为 HIPAYHI CAD 钱包入金，相关交易须满足身份验证、限额和筛查要求。",
        icon: "wallet",
      },
      {
        title: "USDC 存入与提取",
        description:
          "通过受支持的 Solana 与 Sui 地址接收或发送 USDC，并进行钱包筛查和提现控制。",
        icon: "send",
      },
      {
        title: "CAD ↔ USDC 兑换",
        description:
          "在 HIPAYHI 内部账本中兑换 CAD 与 USDC，并在确认前显示报价及适用点差。",
        icon: "refresh",
      },
      {
        title: "CAD 提现",
        description:
          "通过银行转账将符合条件的 CAD 余额提取至加拿大银行账户。",
        icon: "currency",
      },
      {
        title: "敬请期待",
        description:
          "更多日常支付功能正在准备中，具体信息将在确认后公布。",
        icon: "transfer",
      },
      {
        title: "HIPAYHI Plus",
        description:
          "计划推出的订阅等级，包括更高限额、更低兑换点差、费用优惠和优先客服。",
        icon: "chart",
      },
    ],
  },

  TECHNOLOGY: {
    eyebrow: "技术与安全",
    title: "服务双币钱包的技术平台",
    description:
      "计划中的平台将移动端与网页端、CAD 支付处理、USDC 托管、合规筛查和每日对账整合在一起。",
    features: [
      {
        title: "移动端与网页端",
        description:
          "React Native 移动应用和响应式网页端用于查看余额、入金、兑换、提现、即将上线的支付功能和交易记录。",
      },
      {
        title: "KYC 与交易筛查",
        description:
          "账户使用前及使用过程中执行身份验证、制裁筛查、交易监控和基于风险的人工审核。",
      },
      {
        title: "CAD 支付处理",
        description:
          "银行转账指令将用户 CAD 钱包连接到加拿大支付处理与资金保护流程。",
      },
      {
        title: "USDC 托管与监控",
        description:
          "Cregis 钱包基础设施和区块链监控计划支持 Solana 与 Sui 网络上的 USDC 存入和提取。",
      },
      {
        title: "资金保护与对账",
        description:
          "每日余额对账、资金归集、交易记录、访问控制和事件响应流程用于支持可问责运营。",
      },
    ],
  },

  WHY_US: {
    eyebrow: "为什么选择 HIPAYHI",
    title: "专注加拿大 CAD 与 USDC 使用场景",
    description:
      "HIPAYHI 聚焦明确的加拿大使用场景：帮助完成验证的居民在 CAD 钱包与 USDC 钱包之间管理资金。",
    visualCard: {
      title: "CAD 与 USDC 资金流程",
      description:
        "一个账户连接已验证用户、CAD 支付通道、USDC 钱包、内部兑换、提现和交易记录。",
      badges: ["CAD 钱包", "USDC 钱包", "银行转账", "KYC / AML"],
    },
    reasons: [
      {
        title: "加拿大 PSP 与 MSB 注册",
        description:
          "HIPAYHI 已在加拿大银行注册为支付服务提供商，并在 FINTRAC 注册为货币服务企业。FINTRAC 注册不代表认可或牌照许可。",
        icon: "shield-check",
      },
      {
        title: "透明的 CAD–USDC 兑换",
        description:
          "用户确认内部账本兑换前，会看到 CAD–USDC 报价及适用点差。",
        icon: "network",
      },
      {
        title: "资金保护与监控",
        description:
          "运营模式包含 KYC、交易筛查、每日对账、资金保护安排和书面事件响应流程。",
        icon: "clipboard-list",
      },
      {
        title: "面向个人用户的体验",
        description:
          "入金、兑换、提现、即将上线的支付功能、限额和交易记录计划在同一移动端与网页端体验中管理。",
        icon: "chart",
      },
    ],
  },

  CONTACT: {
    eyebrow: "联系",
    title: "对 HIPAYHI 有疑问？",
    description:
      "您可以咨询 CAD 或 USDC 入金、兑换、提现、即将上线的功能、账户资格或计划上线时间。",
    fields: {
      name: { label: "姓名", placeholder: "您的姓名", required: true },
      email: { label: "邮箱", placeholder: "you@example.com", required: true },
      company: { label: "电话（选填）", placeholder: "您的电话号码", required: false },
      message: {
        label: "留言",
        placeholder: "请告诉我们您想了解的 HIPAYHI 相关问题……",
        required: true,
      },
    },
    successMessage: "感谢您的留言！我们的团队将尽快与您联系。",
    submitLabel: "提交咨询",
    disclaimer:
      "提交表单后将打开您的邮件客户端，您可以将咨询内容发送给我们的团队。",
    validationMessage: "请填写以下必填字段：",
    mailtoBodyFields: {
      name: "姓名",
      email: "邮箱",
      company: "电话",
      message: "留言",
    },
  },

  FOOTER: {
    links: [
      { label: "关于我们", href: "#about" },
      { label: "服务", href: "#services" },
      { label: "技术", href: "#technology" },
      { label: "联系", href: "#contact" },
    ],
    copyright: "保留所有权利。",
    disclaimer:
      "HIPAYHI 已在加拿大银行注册为 PSP，并在 FINTRAC 注册为 MSB。FINTRAC 注册不代表认可或牌照许可。服务须视账户资格、上线安排、合规审核和适用条款而定。",
  },

  SEO: {
    title: "HIPAYHI — 加拿大 CAD 与 USDC 双钱包",
    description:
      "面向加拿大居民的 CAD 与 USDC 双钱包平台，支持入金、兑换、提现及规划中的支付功能。",
  },

  HERO_VISUAL: {
    title: "CAD 与 USDC 双钱包",
    subtitle: "面向加拿大居民的双币支付账户",
    regions: ["加拿大"],
    stablecoinPanel: { tokens: "CAD / USDC", description: "双钱包账户" },
    compliancePanel: { status: "KYC / AML", description: "需要完成验证" },
    settlementPanel: { status: "内部兑换", description: "确认前显示报价" },
    multiChainPanel: { label: "USDC 网络", description: "计划上线支持" },
    footerNote: "功能须视上线安排和账户资格而定",
    multiChainSectionTitle: "USDC 存入网络",
    multiChainRails: [
      { chain: "Solana", assets: "USDC", status: "上线支持", iconPath: "/chains/solana.svg" },
      { chain: "Sui", assets: "USDC", status: "上线支持", iconPath: "/chains/sui.png" },
    ],
    chips: ["USDC", "Solana", "Sui"],
  },

  SERVICES_FLOW: {
    title: "使用流程",
    steps: [
      "创建账户",
      "完成 KYC",
      "存入 CAD 或 USDC",
      "兑换或提取",
      "查看交易记录",
    ],
  },

  TECH_ARCH: {
    title: "架构概览",
    layers: [
      "用户应用",
      "KYC 与 AML",
      "CAD 与 USDC 钱包",
      "支付与托管",
      "对账",
    ],
  },

  REGULATORY: {
    eyebrow: "合规",
    title: "已在加拿大完成注册",
    description:
      "HIPAYHI 持有与 business plan 所述支付及虚拟货币服务相关的加拿大注册。",
    jurisdictions: [
      {
        country: "加拿大",
        flagPath: "/flags/canada.svg",
        status: "已注册",
        description: "加拿大银行支付服务提供商注册及 FINTRAC 货币服务企业注册",
      },
    ],
  },

  PARTNERS: {
    eyebrow: "服务模式",
    title: "计划采用的服务提供商",
    description:
      "业务计划列明了 CAD 支付、USDC 托管、身份验证、交易监控及其他待上线功能所需的专业服务角色。",
    categories: [
      {
        title: "DCBank",
        description: "计划提供 CAD 银行转账处理和信托账户资金保护支持。",
        icon: "bank",
      },
      {
        title: "InterCash",
        description: "计划支持更多支付功能；具体可用性和细节将在确认后公布。",
        icon: "liquidity",
      },
      {
        title: "Cregis",
        description: "计划提供 USDC 钱包基础设施、托管控制和区块链转账支持。",
        icon: "custody",
      },
      {
        title: "Trulioo / Persona",
        description: "计划为加拿大居民提供身份验证、文件检查和账户准入支持。",
        icon: "kyc",
      },
      {
        title: "Chainalysis",
        description: "计划为 USDC 活动提供区块链地址筛查和交易监控。",
        icon: "api",
      },
    ],
  },

  GOVERNANCE: {
    eyebrow: "治理",
    title: "业务计划中的运营控制",
    description:
      "运营模式结合 RPAA 义务、AML 控制、资金保护、对账、供应商管理、安全和事件响应。",
    areas: [
      {
        title: "RPAA 风险与事件响应",
        description:
          "建立运营风险和事件响应框架，覆盖升级、控制、记录及适用的监管报告。",
        icon: "gavel",
      },
      {
        title: "AML / KYC 与 FINTRAC 报告",
        description:
          "执行身份验证、制裁筛查、交易监控、强化审核，并在需要时履行监管报告。",
        icon: "shield-check",
      },
      {
        title: "访问与钱包安全",
        description:
          "采用基于角色的访问控制、钱包授权、密钥管理、监控、备份和恢复计划。",
        icon: "lock",
      },
      {
        title: "资金保护与每日归集",
        description:
          "超过运营缓冲的 CAD 与 USDC 余额计划归集至指定的资金保护账户。",
        icon: "arrows",
      },
      {
        title: "每日对账与记录",
        description:
          "将用户账本与银行、托管方余额进行对账，并保留交易日志和审计追踪。",
        icon: "chart-bar",
      },
      {
        title: "供应商管理与业务连续性",
        description:
          "计划涵盖服务水平、业务连续性、灾难恢复、测试和年度资金保护确认。",
        icon: "clipboard-check",
      },
    ],
  },

  LANG: {
    label: "中文",
  },

  SOCIAL: [
    { label: "Facebook", href: "#", icon: "facebook" },
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "Telegram", href: "#", icon: "telegram" },
    { label: "LinkedIn", href: "#", icon: "linkedin" },
  ],
};

export default zh;
