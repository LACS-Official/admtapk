export const SITE_CONFIG = {
  // 基础信息
  name: "ADMTAPK - 玩机管家安卓端",
  englishName: "Android Device Management Tool For Android",
  description: "专为极客、开发者与 Android 发烧友打造的首款端侧 AI 智能玩机与自动化管家",
  tagline: "首款接入端侧 AI 的安卓智能自动操控管家",
  subtitle: "AI 自动操控 • 24H 设备指标监控 • 免 Root 广告跳过 • 自适应工具箱",
  url: "https://admtapk.lacs.cc",
  softwareId: 19, // 后端 API 对应的软件 ID

  // SEO 信息
  keywords: [
    "领创工作室",
    "LACS",
    "Android",
    "玩机管家",
    "admtapk",
    "AI自动操作",
    "AutoAgent",
    "设备监控",
    "电池温度监控",
    "广告跳过",
    "无障碍跳过",
    "安卓工具箱",
    "开发者工具",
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
      ctaDownload: "免费下载 v1.0.1",
      ctaLearnMore: "探索四大亮点",
      bgImage: "/img/admt-bg.webp",
    },
    showcase: {
      title: "看见每一处细节，掌控全盘自动化",
      description:
        "端侧 AI 决策与深度系统洞察的完美结合。ADMTAPK 让复杂的 Android 系统管理与物理手势操作变得如丝般顺滑。",
      image:
        "https://img-g.lacs.cc/file/admtapk/1783682852173_Screenshot_2026-07-10-16-08-32-695_admtapk.lacs...png",
      features: [
        "AI 双引擎操控：UI 树解析与视觉模型联合决策",
        "24H 后台设备监控：电池温度、电压与电量实时波形图",
        "免 Root 广告跳过：应用独立配置与动态关键词胶囊",
        "自适应工具箱：大文件夹 2x2 与 3x3 九宫格动态切换",
      ],
    },
    featuresPreview: {
      title: "核心功能亮点",
      subtitle: "四大深度模块，打造安卓玩机全流程生态闭环",
      viewAllText: "查看完整功能库",
      items: [
        {
          title: "AI 智能自动操控引擎",
          description: "只需用自然语言输入指令，AI 即可自动规划步骤并在后台悬浮窗控制完成物理点击与交互。",
          image:
            "https://img-g.lacs.cc/file/admtapk/1783682852173_Screenshot_2026-07-10-16-08-32-695_admtapk.lacs...png",
        },
        {
          title: "24H 设备指标监控",
          description: "全天候后台实时记录电池温度、电压及电量变化，提供直观图表与自定义安全警报。",
          image:
            "https://img-g.lacs.cc/file/1770038394235_SnowShot_2026-02-02_18-38-19.webp",
        },
        {
          title: "开屏广告无感跳过",
          description: "免 Root 极速跳过开屏广告，支持单独勾选生效应用、自定义增删规则胶囊及离散检测时长。",
          image:
            "https://img-g.lacs.cc/file/1770038393651_SnowShot_2026-02-02_18-51-05.webp",
        },
        {
          title: "自适应极客工具箱",
          description: "大文件夹根据工具数量智能切换四宫格与九宫格，涵盖手电筒、网速测试、水印、硬件规格等实用工具。",
          image:
            "https://img-g.lacs.cc/file/1770038392565_SnowShot_2026-02-02_18-56-54.webp",
        }
      ],
    },
    cta: {
      title: "准备好开启智能玩机体验了吗？",
      description: "ADMTAPK 玩机管家安卓端 v1.0.1 现已就绪，体验 AI 与自动化带来的极致便捷。",
      downloadText: "立即下载 v1.0.1",
      docsText: "查看更新日志",
    },
    gallery: {
      title: "界面预览与现代美学",
      images: [
        "https://img-g.lacs.cc/file/admtapk/1783682852173_Screenshot_2026-07-10-16-08-32-695_admtapk.lacs...png",
      ],
    },
  },

  // 功能页配置
  featuresPage: {
    hero: {
      title: "四大核心功能，尽在掌握",
      subtitle: "从端侧 AI 自动化到全天候设备监控，专为 Android 极客打造",
    },
    featureDetails: [
      {
        title: "1. AI 智能自动操控引擎 (AutoAgent)",
        description:
          "首款集成端侧大模型的自动操控系统。支持 UI 树控件分析与视觉多模态画面裁决双模式。用户只需用自然语言下发任务，AI 将自动拆解计划步骤并在后台控制悬浮窗中安全高效地执行跨应用操作。",
        image:
          "https://img-g.lacs.cc/file/admtapk/1783682852173_Screenshot_2026-07-10-16-08-32-695_admtapk.lacs...png",
        badges: ["自然语言拆解", "UI树/视觉双模式", "后台控制悬浮窗", "前置特权安全拦截"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "2. 24H 设备指标监控系统 (DeviceMonitor)",
        description:
          "全天候后台轻量化指标记录服务。实时追踪电池温度波形图、实时电压、电量消耗以及硬件规格参数，提供自定义预警阈值，保障设备在长时间高负载下的稳定与安全。",
        image:
          "https://img-g.lacs.cc/file/1770038394235_SnowShot_2026-02-02_18-38-19.webp",
        badges: ["电池温度实时波形", "电压电量记录", "阈值安全预警", "硬件全景规格"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "3. 免 Root 开屏广告无感跳过 (AdSkip Monitor)",
        description:
          "基于无障碍服务的免 Root 开屏广告极速拦截引擎。全新升级二合一渐进授权开关，支持全局应用勾选列表、动态规则胶囊（带微图标增删）以及 1s/3s/5s 离散检测时长调节。",
        image:
          "https://img-g.lacs.cc/file/1770038393651_SnowShot_2026-02-02_18-51-05.webp",
        badges: ["免 Root 无感跳过", "渐进式无障碍联动", "关键词动态胶囊", "应用单独管理"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "4. 自适应工具箱与 MIUI X 美学设计",
        description:
          "大文件夹卡片根据内置工具数量自动智能切换排版：工具 <= 4 个时采用 2x2 四宫格，工具 5~9 个及以上采用 3x3 九宫格。集成手电筒、网速测试、图片水印、二维码生成等数十款实用工具，全站 100% 随深浅主题自适应切换。",
        image:
          "https://img-g.lacs.cc/file/1770038392565_SnowShot_2026-02-02_18-56-54.webp",
        badges: ["2x2 与 3x3 自适应", "MIUI X 视觉质感", "触感震动反馈", "全站主题随动"],
        color: "bg-white dark:bg-black",
      }
    ],
    subFeatures: [
      {
        title: "设备指标监控",
        description: "实时记录电池温度、电压及硬件负载。",
        image:
          "https://img-g.lacs.cc/file/1770038394235_SnowShot_2026-02-02_18-38-19.webp",
        span: "md:col-span-2",
      },
      {
        title: "智能控制悬浮窗",
        description: "后台自动化步骤实时显示与随手打断。",
        image:
          "https://img-g.lacs.cc/file/1770038392565_SnowShot_2026-02-02_18-56-54.webp",
        span: "md:col-span-1",
      },
      {
        title: "系统日志控制台",
        description: "Logcat 实时检索与智能忽略大小写过滤。",
        image:
          "https://img-g.lacs.cc/file/1770038393651_SnowShot_2026-02-02_18-51-05.webp",
        span: "md:col-span-1",
      },
      {
        title: "触控反馈与自适应主题",
        description: "深色纯黑与浅色灰质感自由切替。",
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
      title: "获取 玩机管家安卓端",
      subtitle: "首款接入端侧 AI 的安卓智能自动操控管家，立即下载体验。",
      versionReadyPrefix: "最新版本 ",
      versionReadySuffix: " 已就绪",
    },
    footerMessage: "如遇系统安装提示或未知应用拦截，请在设置中允许安装或关闭纯净模式。",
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
        requirement: "Android 7.0+",
        items: ["官方安装包 (.apk)", "ARM64-v8a 架构优化", "无障碍自动操控支持"],
        icon: "M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9996.4482.9996.9993 0 .5511-.4486.9997-.9996.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9997.4482.9997.9993 0 .5511-.4486.9997-.9997.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.411 13.8564 8 12 8s-3.5902.411-5.1368 1.0504L4.841 5.5474a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396",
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
