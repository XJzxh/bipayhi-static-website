import type { SiteContent } from "./types";

const zh: SiteContent = {
  BRAND: {
    name: "BIPAYHI",
    shortName: "CM",
    tagline:
      "受监管的数字资产流动性与结算基础设施，专注稳定币兑换与跨境结算。",
    email: "support@bipayhi.com",
    logoPath: "/Bipayhi_icon.png",
    iconPath: "/Bipayhi_icon.png",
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
    badge: "受监管的数字资产基础设施",
    title: "受监管的稳定币流动性与结算基础设施",
    subtitle:
      "BIPAYHI 为企业和投资者提供稳定币流动性转换、跨境转移与结算支持，通过结构化的数字资产基础设施连接真实商业场景。",
    ctaContact: "咨询结算需求",
    ctaLearn: "了解基础设施",
  },

  ABOUT: {
    eyebrow: "关于我们",
    title: "持牌数字资产结算基础设施",
    paragraphs: [
      "BIPAYHI 是一家持牌数字资产流动性与结算基础设施提供商，服务于企业客户、投资者和跨境交易场景。公司专注于稳定币转换、流动性获取和可记录的结算流程，为真实商业活动提供数字资产基础设施支持。",
      "BIPAYHI 的基础设施连接数字资产与实体经济——稳定币转换、结构化结算记录、合规工作流和可追溯的交易流程，而非投机性交易服务。",
    ],
    stats: [
      { label: "稳定币转换" },
      { label: "跨境结算" },
      { label: "合规工作流" },
      { label: "可记录流程" },
    ],
  },

  SERVICES: {
    eyebrow: "我们的服务",
    title: "业务范围",
    description:
      "面向受监管金融业务的稳定币流动性与结算服务。",
    cards: [
      {
        title: "稳定币转换",
        description:
          "围绕稳定币与法币相关结算需求，提供结构化转换服务，并通过清晰的报价与执行流程支持商业使用场景。",
        icon: "refresh",
      },
      {
        title: "跨境结算",
        description:
          "为跨境交易流提供结算支持，适用于传统银行通道可能存在延迟、摩擦或地域限制的场景。",
        icon: "send",
      },
      {
        title: "流动性接入",
        description:
          "通过资金库存管理、交易所流动性获取和合作流动性渠道，支持稳定币流动性需求。",
        icon: "layers",
      },
      {
        title: "合规准入支持",
        description:
          "在交易执行前进行 KYC / KYB、交易目的审核、文件检查和基于风险的审批流程。",
        icon: "user-check",
      },
    ],
  },

  TECHNOLOGY: {
    eyebrow: "技术与安全",
    title: "面向机构使用的基础设施",
    description:
      "通过结构化准入、流动性协调、交易记录和报告流程，支持可控的数字资产结算运营。",
    features: [
      {
        title: "客户接入",
        description:
          "基于 API 的准入通道，支持报价请求、交易发起、结算指令和报告查询。不同用户类型配备基于角色的权限和访问控制。",
      },
      {
        title: "合规层",
        description:
          "执行前的 KYC / KYB 验证、制裁筛查、交易目的审核以及基于风险的审批路由。",
      },
      {
        title: "流动性引擎",
        description:
          "整合交易所、OTC 和资金库流动性来源，实现稳定币流动性的自动化路由和执行协调。",
      },
      {
        title: "资金与结算",
        description:
          "支持 USDT 和 USDC 的多链结算执行、钱包管理、交易授权和余额对账。",
      },
      {
        title: "对账与报告",
        description:
          "交易记录、结算确认、余额追踪以及面向运营和审计的定期报告。",
      },
    ],
  },

  WHY_US: {
    eyebrow: "为什么选择 BIPAYHI",
    title: "合规的稳定币运营方式",
    description:
      "BIPAYHI 面向需要稳定币流动性与结算服务的企业，在受监管、可控的运营框架下提供服务。",
    visualCard: {
      title: "结算基础设施网络",
      description:
        "连接合规审核、流动性协调、结算执行与记录报告流程的结构化数字资产基础设施层。",
      badges: ["KYC / KYB", "USDT / USDC", "报告", "多链"],
    },
    reasons: [
      {
        title: "多辖区监管布局",
        description:
          "在格鲁吉亚和加拿大已获牌照或注册，欧盟扩展处于监管评估阶段。每个辖区的运营均基于其特定的监管框架和要求。",
        icon: "globe",
      },
      {
        title: "合规优先运营模式",
        description:
          "在执行前将 KYC / KYB 验证、交易目的审核、制裁筛查和交易监控整合到工作流程中。",
        icon: "shield-check",
      },
      {
        title: "结算导向的基础设施",
        description:
          "基础设施围绕稳定币转换、跨境结算和可记录流程设计，而非投机交易或零售服务。",
        icon: "network",
      },
      {
        title: "运营控制与报告",
        description:
          "对账、内部控制、审计追踪和报告能力，满足机构级交易对手监督要求。",
        icon: "clipboard-list",
      },
    ],
  },

  CONTACT: {
    eyebrow: "联系",
    title: "与我们的团队沟通",
    description:
      "请告诉我们您的流动性、结算或数字资产转换需求。我们的团队会审核您的咨询，并与您沟通后续步骤。",
    fields: {
      name: { label: "姓名", placeholder: "您的姓名", required: true },
      email: { label: "邮箱", placeholder: "you@company.com", required: true },
      company: { label: "公司", placeholder: "公司名称", required: false },
      message: {
        label: "留言",
        placeholder: "请简要说明您的结算场景、预期交易流程或业务需求……",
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
      company: "公司",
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
      "BIPAYHI 提供数字资产流动性与结算服务，相关服务需符合适用的监管、合规和客户准入要求。",
  },

  SEO: {
    title:
      "BIPAYHI — 受监管的稳定币流动性与结算基础设施",
    description:
      "BIPAYHI 为企业和投资者提供受监管的数字资产流动性、稳定币转换与跨境结算基础设施。",
  },

  HERO_VISUAL: {
    title: "全球结算网络",
    subtitle: "跨连接结算区域的结构化稳定币流动性基础设施",
    regions: ["北美", "欧洲", "亚洲", "高加索"],
    stablecoinPanel: { tokens: "USDT / USDC", description: "流动性可用" },
    compliancePanel: { status: "KYC / KYB", description: "已验证" },
    settlementPanel: { status: "结算路由", description: "活跃中" },
    multiChainPanel: { label: "多链支持", description: "支持的网络" },
    footerNote: "基础设施监控 — 所有系统正常",
    multiChainSectionTitle: "多链稳定币结算通道",
    multiChainRails: [
      { chain: "TRON", assets: "USDT", status: "可用", iconPath: "/chains/tron.svg" },
      { chain: "Ethereum", assets: "USDT / USDC", status: "可用", iconPath: "/chains/ethereum.svg" },
      { chain: "BNB Chain", assets: "USDT", status: "可用", iconPath: "/chains/bnb.svg" },
      { chain: "Polygon", assets: "USDC", status: "就绪", iconPath: "/chains/polygon.svg" },
      { chain: "Solana", assets: "USDC", status: "就绪", iconPath: "/chains/solana.svg" },
    ],
    chips: ["USDT", "USDC", "多链"],
  },

  SERVICES_FLOW: {
    title: "结算流程",
    steps: [
      "客户请求",
      "KYC / KYB 审核",
      "报价与审批",
      "流动性执行",
      "对账与记录",
    ],
  },

  TECH_ARCH: {
    title: "架构概览",
    layers: [
      "客户接入",
      "合规层",
      "流动性引擎",
      "资金与结算",
      "对账与报告",
    ],
  },

  REGULATORY: {
    eyebrow: "合规",
    title: "监管布局",
    description:
      "BIPAYHI 正在围绕关键司法辖区构建受监管的数字资产基础设施，通过已获牌照的运营基础和清晰的区域扩展规划，支持跨境稳定币流动性与结算服务。",
    jurisdictions: [
      {
        country: "格鲁吉亚",
        flagPath: "/flags/georgia.svg",
        status: "已获牌照",
        description: "数字资产服务提供商监管框架",
      },
      {
        country: "加拿大",
        flagPath: "/flags/canada.svg",
        status: "已获牌照",
        description: "数字资产与金融服务合规框架",
      },
      {
        country: "欧盟",
        flagPath: "/flags/eu.svg",
        status: "规划扩展",
        description: "监管路径评估中",
      },
    ],
  },

  PARTNERS: {
    eyebrow: "生态",
    title: "合作伙伴生态",
    description:
      "BIPAYHI 通过金融、流动性、合规、托管和技术服务生态，为安全、可扩展的数字资产结算运营提供支持。",
    categories: [
      {
        title: "银行与支付合作",
        description: "支持法币通道、结算账户和支付连接能力。",
        icon: "bank",
      },
      {
        title: "流动性提供方",
        description: "支持稳定币流动性、OTC 执行和交易所流动性获取。",
        icon: "liquidity",
      },
      {
        title: "托管与钱包基础设施",
        description: "支持安全钱包运营、资产控制和交易授权流程。",
        icon: "custody",
      },
      {
        title: "KYC / AML 服务商",
        description: "支持身份验证、制裁筛查、交易监控和风险审核。",
        icon: "kyc",
      },
      {
        title: "技术与 API 集成",
        description: "支持 API 连接、运营自动化、报告生成和平台集成。",
        icon: "api",
      },
    ],
  },

  GOVERNANCE: {
    eyebrow: "治理",
    title: "运营治理",
    description:
      "BIPAYHI 围绕法律、合规、技术、流动性、财务、运营和审计职能建立内部控制体系，以支持受监管的数字资产运营。",
    areas: [
      {
        title: "法律与监管",
        description:
          "在适用司法辖区持有牌照，履行监管报告义务，开展法律审查与外部顾问支持。",
        icon: "gavel",
      },
      {
        title: "反洗钱 / 合规",
        description:
          "KYC / KYB 流程、制裁筛查、交易监控及定期合规审查。",
        icon: "shield-check",
      },
      {
        title: "技术与安全",
        description:
          "访问控制、多重签名钱包配置、密钥管理与事件响应流程。",
        icon: "lock",
      },
      {
        title: "流动性运营",
        description:
          "敞口追踪、交易对手风险评估与流动性渠道结算最终性验证。",
        icon: "arrows",
      },
      {
        title: "财务与报告",
        description:
          "结算记录、余额对账、内部审批流程与运营报告。",
        icon: "chart-bar",
      },
      {
        title: "独立审计",
        description:
          "定期内部审查、交易抽样、流程测试与审计追踪文档管理。",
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
