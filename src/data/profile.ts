type ProfileLink = { label: string; href: string };
export type Project = {
  name: string;
  category: string;
  description: string;
  tech: string[];
  source?: string;
  demo?: string;
  npm?: string;
  store?: string;
  preview?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
    avif?: { sizes: string; candidates: { src: string; width: number }[] };
  };
};

type Profile = {
  name: string;
  language: string;
  title: string;
  description: string;
  role: string;
  intro: string;
  github: string;
  npmProfile: string;
  navigationLabel: string;
  nav: ProfileLink[];
  actions: {
    projects: string;
    source: string;
    demo: string;
    npm: string;
    store: string;
    skip: string;
    themeLight: string;
    themeDark: string;
    top: string;
    external: string;
  };
  featured: {
    slug: string;
    project: Project;
    workflowLabel: string;
    responsibility: string;
    tradeoff: string;
    detailLabels: { responsibility: string; tradeoff: string; tech: string };
    workflow: {
      stages: { title: string; detail: string }[];
      outputs: { condition: string; title: string }[];
    };
  };
  about: { title: string; description: string };
  experience: {
    title: string;
    startYear: number;
    entries: {
      title: string;
      context: string;
      summary: string;
      detail: string;
    }[];
  };
  projectsSection: { title: string };
  projects: Project[];
  skillsSection: { title: string };
  skills: { title: string; items: string[] }[];
  contact: {
    title: string;
    description: string;
    links: ProfileLink[];
    copyLabel: string;
    copiedLabel: string;
    copyFailedLabel: string;
    copySuccess: string;
    copyFailure: string;
  };
  notFound: { title: string; description: string; home: string };
  footer: string;
  shareImage: string;
  shareAlt: string;
};

export const profile: Profile = {
  name: "Xerxes",
  language: "zh-CN",
  title: "Xerxes · Python 后端与 AI 应用",
  description:
    "Xerxes 的个人主页，介绍 Python 后端、异步任务调度、数据处理和 AI 应用交付经历，以及个人开源项目。",
  role: "Python 后端与 AI 应用",
  intro:
    "主要从事 Python 后端开发，具备异步任务调度、文档解析和模型服务部署经验。曾独立交付本地 AI 工具与移动应用。",
  github: "https://github.com/xerxescom",
  npmProfile: "https://www.npmjs.com/~xerxeszzw",
  navigationLabel: "主导航",
  nav: [
    { label: "项目", href: "#projects" },
    { label: "关于我", href: "#about" },
    { label: "经历", href: "#experience" },
    { label: "技术栈", href: "#skills" },
    { label: "联系", href: "#contact" },
  ],
  actions: {
    projects: "查看精选项目",
    source: "查看源码",
    demo: "查看演示",
    npm: "在 npm 查看（已发布）",
    store: "在 AppGallery 查看（已上架）",
    skip: "跳到正文",
    themeLight: "切换到浅色主题",
    themeDark: "切换到深色主题",
    top: "返回顶部",
    external: "（新标签页）",
  },
  featured: {
    slug: "fundpilot",
    project: {
      name: "FundPilot",
      category: "全栈应用",
      description:
        "净值、持仓与风险提醒分散时，回看组合变化需要反复切换工具。FundPilot 把这些信息和任务历史汇集在一个本地投研工作台。",
      tech: ["FastAPI", "PostgreSQL", "Vue 3", "ECharts", "Ollama"],
      source: "https://github.com/xerxescom/FundPilot",
      preview: {
        src: "/projects/fundpilot-dashboard.jpg",
        width: 1440,
        height: 750,
        alt: "FundPilot 的今日驾驶舱，展示评分信号、数据更新入口和待办事项",
        caption: "今日驾驶舱 · 演示数据",
        avif: {
          sizes:
            "auto, (max-width: 36rem) calc(100vw - 5rem), min(91vw - 4rem, 66rem)",
          candidates: [
            { src: "/projects/fundpilot-dashboard-720.avif", width: 720 },
            { src: "/projects/fundpilot-dashboard-1440.avif", width: 1440 },
          ],
        },
      },
    },
    workflowLabel: "系统流程",
    responsibility: "独立完成系统设计、前后端实现、任务状态记录与本地部署。",
    tradeoff:
      "用可复核的规则计算指标和风险标签，由模型根据结构化结果生成简报。模型不可用时，仍可查看规则生成的摘要。",
    detailLabels: {
      responsibility: "负责范围",
      tradeoff: "工程取舍",
      tech: "技术栈",
    },
    workflow: {
      stages: [
        { title: "数据同步", detail: "基金净值与持仓" },
        { title: "规则计算与诊断", detail: "结构化指标、评分与风险标签" },
      ],
      outputs: [
        { condition: "Ollama 可用", title: "生成 AI 简报" },
        { condition: "Ollama 不可用", title: "展示规则摘要" },
      ],
    },
  },
  about: {
    title: "关于我",
    description:
      "计算机科学与技术本科毕业。我用项目规范审查 AI 辅助开发产生的改动，用测试验证关键路径。做移动端交付时，我会逐项完成构建验证、真机测试和发布检查。",
  },
  experience: {
    title: "工程经历",
    startYear: 2019,
    entries: [
      {
        title: "自动化任务调度",
        context: "后端开发",
        summary:
          "设计并开发异步 Worker，将任务分发、状态流转、结果回写和失败处理串成一条可追踪的流程。",
        detail:
          "用 Redis List 和 Lua 将领取与状态变更合并为原子操作，避免多个 Worker 同时领取同一条队列记录。通过执行日志追踪任务状态与失败原因。",
      },
      {
        title: "多格式文档解析",
        context: "数据工程",
        summary:
          "将 XML 和 HTML 两类报告转换为下游可读取的结构化指标，适配不同来源和版本的字段差异。",
        detail:
          "用历史样本回放检查规则变更后的指标输出，与数据分析团队核对口径，再与 Java 下游服务验证字段和接口响应。",
      },
      {
        title: "模型服务与部署",
        context: "AI 应用工程",
        summary:
          "用 FastAPI 将模型推理封装为统一接口，供现场联调验证推理响应。参与数据清洗、探索性分析和结果报告生成。",
        detail:
          "参与 Docker 容器化部署，根据容器环境和服务日志定位依赖及接口问题。",
      },
    ],
  },
  projectsSection: {
    title: "精选项目",
  },
  projects: [
    {
      name: "栖页 · HarmonyOS 离线阅读器",
      category: "鸿蒙原生应用",
      description:
        "独立开发的原生 TXT 阅读器，支持多编码导入、章节识别、全文搜索与进度恢复。文件和阅读数据在设备本地处理。",
      tech: ["HarmonyOS", "ArkTS", "ArkUI"],
      store: "https://appgallery.huawei.com/app/detail?id=qingdu.xerxes.app",
      preview: {
        src: "/projects/qingdu-reader.webp",
        width: 1080,
        height: 1920,
        alt: "栖页正在阅读《西游记》，右侧目录显示当前章节和后续章节",
        caption: "华为应用市场截图",
      },
    },
    {
      name: "朱砂",
      category: "开源桌面主题",
      description:
        "为 DeepSeek Harness 开发深浅双色主题，优化长对话、代码块和表格。在构建时校验配色对比度，并用冒烟检查覆盖主题切换和偏好迁移。",
      tech: ["JavaScript", "CSS", "Electron"],
      source: "https://github.com/xerxescom/dsh-theme-cinnabar",
      npm: "https://www.npmjs.com/package/dsh-theme-cinnabar",
    },
    {
      name: "LocalPilot",
      category: "本地 AI 助手",
      description:
        "把文件管理、知识检索和代码分析放进一个本地助手，通过任务规划和工具调用串联工作步骤。",
      tech: ["Python", "LangGraph", "RAG", "FastAPI"],
      source: "https://github.com/xerxescom/LocalPilot",
    },
    {
      name: "TensorForge",
      category: "GPU 基准测试",
      description:
        "自动运行语言模型、图像、视觉和语音基准，记录速度、功耗、温度和显存，并输出可比较的报告。",
      tech: ["Python", "GPU Benchmark", "JSON", "CSV"],
      source: "https://github.com/xerxescom/TensorForge",
    },
  ],
  skillsSection: { title: "技术栈" },
  skills: [
    {
      title: "核心技术",
      items: [
        "Python",
        "FastAPI",
        "Redis",
        "Lua",
        "REST API",
        "PostgreSQL",
        "Pandas",
        "XML / HTML",
        "Docker",
        "Linux",
        "Git",
      ],
    },
    {
      title: "AI 应用实践",
      items: ["Ollama", "LangGraph", "向量检索", "模型推理 API"],
    },
    {
      title: "前端与客户端项目",
      items: [
        "Vue 3",
        "ECharts",
        "HarmonyOS",
        "ArkTS",
        "ArkUI",
        "Electron",
        "CSS",
      ],
    },
  ],
  contact: {
    title: "联系我",
    description: "欢迎发邮件联系，也可以在 GitHub 上交流项目。",
    copyLabel: "复制邮箱",
    copiedLabel: "已复制",
    copyFailedLabel: "复制失败",
    copySuccess: "邮箱已复制",
    copyFailure: "未能自动复制，请手动复制邮箱地址。",
    links: [
      { label: "a1182755839@gmail.com", href: "mailto:a1182755839@gmail.com" },
      { label: "GitHub · xerxescom", href: "https://github.com/xerxescom" },
    ],
  },
  notFound: {
    title: "页面未找到",
    description: "这个地址可能已更改。可以返回主页查看项目和工程经历。",
    home: "返回主页",
  },
  footer: "Xerxes · 个人主页",
  shareImage: "/social.png",
  shareAlt: "Xerxes，Python 后端与 AI 应用",
};
