export const SITE_CONFIG = {
  // 基础信息
  name: "玩机管家安卓端",
  englishName: "Android Device Management Tool For Android",
  description: "专为开发者和 IT 专业人士打造的强大 Android 设备管理工具",
  tagline: "首款接入 AI 的刷机玩机工具",
  subtitle: "打造安卓刷机玩机全流程生态闭环",
  url: "https://admtapk.lacs.cc",
  softwareId: 19, // 后端 API 对应的软件 ID

  // SEO 信息
  keywords: [
    "领创工作室",
    "LACS",
    "Android",
    "设备管理",
    "开发者工具",
    "移动开发",
    "IT管理",
    "玩机管家安卓端",
    "玩机管家",
    "admtapk",
    "刷机",
    "安卓刷机",
  ],
  author: "领创工作室",
  copyright: `© 2020-${new Date().getFullYear()} 领创工作室. 保留所有权利。`,

  // 备案信息
  beian: {
    icp: "辽ICP备2025056705号",
    police: "辽公网安备21122402000208号",
  },

  // 社交媒体
  social: {
    email: "admtapk@lacs.top",
    studio: "https://www.lacs.cc",
  },


  // 导航菜单
  navigation: [
    { name: "首页", href: "/" },
    { name: "功能特性", href: "/features" },
    { name: "下载", href: "/download" },
    { name: "反馈", href: "/feedback" },
    { name: "关于与联系", href: "/contact" },
  ],

  // 首页内容配置
  home: {
    hero: {
      ctaDownload: "立即下载",
      ctaLearnMore: "了解详情",
      bgImage: "/img/admt-bg.webp",
    },
    showcase: {
      title: "看见每一处细节",
      description:
        "深度的系统洞察，直观的数据展示。玩机管家安卓端 让复杂的 Android 系统管理变得如丝般顺滑。",
      image:
        "https://img-g.lacs.cc/file/admtapk/1783682852173_Screenshot_2026-07-10-16-08-32-695_admtapk.lacs...png",
      features: [
        "全方位的设备信息展示",
        "实时的系统日志捕获",
        "全能的手机信息管理",
      ],
    },
    featuresPreview: {
      title: "强大功能",
      subtitle: "一切都为了让设备管理变得简单而高效",
      viewAllText: "探索所有功能",
      items: [
        {
          title: "欢迎使用",
          description: "玩机管家安卓端，让设备管理变得简单而高效。",
          image:
            "https://img-g.lacs.cc/file/admtapk/1783682852173_Screenshot_2026-07-10-16-08-32-695_admtapk.lacs...png",
        }
      ],
    },
    cta: {
      title: "准备好开始使用了吗？",
      description: "玩机管家安卓端，强大、简洁、极致的安卓设备跨平台全能玩机管家",
      downloadText: "免费下载",
      docsText: "查看文档",
    },
    gallery: {
      title: "界面预览",
      images: [
        "https://img-g.lacs.cc/file/admtapk/1783682852173_Screenshot_2026-07-10-16-08-32-695_admtapk.lacs...png",
      ],
    },
  },

  // 功能页配置
  featuresPage: {
    hero: {
      title: "强大功能，尽在掌握",
      subtitle: "一切都为了让设备管理变得简单而高效",
    },
    featureDetails: [
      {
        title: "极致连接体验",
        description:
          "自研智能连接技术，支持 USB 与 无线 双模式。秒识别，瞬时同步，让连接不再是阻碍。",
        image:
          "https://img-g.lacs.cc/file/admtapk/1783682852173_Screenshot_2026-07-10-16-08-32-695_admtapk.lacs...png",
        badges: ["全自动发现", "断线重连", "多设备并发"],
        color: "bg-white dark:bg-black",
      }
    ],
    subFeatures: [
      {
        title: "设备概览可视化",
        description: "实时监控电池健康、内存占用及 CPU 负载。",
        image:
          "https://img-g.lacs.cc/file/1770038394235_SnowShot_2026-02-02_18-38-19.webp",
        span: "md:col-span-2",
      },
      {
        title: "adb/fastboot命令交互",
        description: "深度集成终端。",
        image:
          "https://img-g.lacs.cc/file/1770038392565_SnowShot_2026-02-02_18-56-54.webp",
        span: "md:col-span-1",
      },
      {
        title: "调试面板",
        description: "Logcat 实时过滤与系统参数查看。",
        image:
          "https://img-g.lacs.cc/file/1770038393651_SnowShot_2026-02-02_18-51-05.webp",
        span: "md:col-span-1",
      },
      {
        title: "全局通知和提示音",
        description: "界面优雅，声音悦耳",
        span: "md:col-span-1",
      },
    ],
    moreFeatures: [
      "https://img-g.lacs.cc/file/1770038393216_SnowShot_2026-02-02_16-36-04.webp",
    ],
  },

  // 下载页配置
  downloadPage: {
    hero: {
      title: "获取 {SITE_CONFIG.name}",
      subtitle: "跨平台支持，随时随地开启高效设备管理。",
      versionReadyPrefix: "最新版本 ",
      versionReadySuffix: " 已就绪",
    },
    providerIcons: {
      quark: "/img/icons/夸克网盘.svg",
      baidu: "/img/icons/百度网盘.svg",
      thunderPan: "/img/icons/迅雷.svg",
      pan123: "/img/icons/123云盘.svg",
    },
    platforms: {
      android: {
        id: "android",
        name: "Android",
        status: "stable",
        supportText: "稳定版本",
        requirement: "Android 5.0+",
        items: ["官方安装包 (.apk)"],
        icon: "M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.351",
      },

    },
  },

  // 页头配置
  header: {
    groupButtonText: "交流群",
    downloadButtonText: "下载",
  },

  // 群组信息
  group: {
    name: "玩机管家安卓端 官方交流群",
    number: "1040866704",
    link: "https://qm.qq.com/q/kqY217EUkU",
    qrCode:
      "https://img-g.lacs.cc/file/admtweb/1773804245866_qrcode_1773803395190.webp",
    description: "扫描二维码加入官方交流群，与开发者实时沟通。",
    joinButtonText: "直接加入群聊",
    closeButtonText: "稍后再说",
  },

  // 页脚配置
  footer: {
    sections: [
      {
        title: "产品",
        links: [
          { name: "功能特性", href: "/features" },
          { name: "下载", href: "/download" },
        ],
      },
      {
        title: "支持",
        links: [
          { name: "联系我们", href: "/contact" },
        ],
      },
      {
        title: "协议政策",
        links: [
          { name: "用户协议", href: "/agreement#user" },
          { name: "隐私政策", href: "/agreement#privacy" },
          { name: "信息收集说明", href: "/agreement#collection" },
        ],
      },
    ],
  },

  // 统计计数配置
  // 统计计数配置
  stats: {
    apiUrl: "https://api-g.lacs.cc/api/admtapk/stats",
    items: [
      { label: "累计使用", key: "totalUsage", value: 0, suffix: " 次" },
      { label: "活跃设备", key: "uniqueDevices", value: 0, suffix: " 台" },
      {
        label: "累计连接",
        key: "totalConnections",
        value: 0,
        suffix: " 次",
      },
      {
        label: "在线设备",
        key: "uniqueConnectionDevices",
        value: 0,
        suffix: " 台",
      },
    ],
  },
};
