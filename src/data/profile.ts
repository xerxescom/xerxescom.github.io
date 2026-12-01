type ProfileLink = { label: string; href: string };
type Project = {
  name: string;
  category: string;
  description: string;
  tech: string[];
  source?: string;
  demo?: string;
  npm?: string;
  hidden?: boolean;
};

export const profile = {
  name: "Xerxes",
  handle: "xerxescom",
  language: "zh-CN",
  title: "Xerxes · Python 后端与 AI 工具",
  description:
    "Xerxes 的个人主页，介绍 Python 后端、异步任务调度、数据处理和 AI 应用交付经历，以及个人开源项目。",
  role: "Python 后端 · AI 应用",
  intro:
    "主要从事 Python 后端开发，具备异步任务调度、文档解析和模型服务部署经验。曾独立交付本地 AI 工具与移动应用。",
  avatar: "/avatar.png",
  github: "https://github.com/xerxescom",
  nav: [
    { label: "项目", href: "#projects" },
    { label: "关于我", href: "#about" },
    { label: "经历", href: "#experience" },

    { label: "技术栈", href: "#skills" },
    { label: "联系", href: "#contact" },
  ],
  actions: {
    source: "查看源码",
    demo: "查看演示",
    skip: "跳到正文",
    theme: "切换深浅色主题",
    top: "返回顶部",
  },
  featured: {
    project: {
      name: "FundPilot",
      category: "全栈应用",
      description:
        "独立设计并实现本地投研工作台，集成净值同步、规则评分、持仓诊断和任务中心。将结构化指标与风险标签交给 Ollama 生成简报。",
      tech: ["FastAPI", "PostgreSQL", "Vue 3", "ECharts", "Ollama"],
      source: "https://github.com/xerxescom/FundPilot",
    } satisfies Project as Project,
    responsibility:
      "独立设计并实现全栈应用，覆盖数据同步、评分、任务中心和简报。",
    workflow: [
      { title: "同步数据", detail: "基金净值与持仓数据" },
      { title: "计算与诊断", detail: "结构化指标、规则评分与风险标签" },
      { title: "生成简报", detail: "Ollama 根据指标和标签生成摘要" },
    ],
  },
  about: {
    title: "关于我",
    paragraphs: [
      "2015 至 2019 年攻读计算机科学与技术专业本科。2019 至 2026 年间从事 Python 后端开发与数据处理，工作涉及接口设计、数据建模、异步任务调度及生产环境部署与维护。",
      "曾独立交付本地 AI 工具与移动应用。使用 AI 辅助开发时，依据项目规范开展人工代码审查和测试。移动应用的交付流程包括构建验证、真机测试与发布检查。",
    ],
  },
  experience: {
    title: "工程经历",
    entries: [
      {
        title: "自动化任务调度",
        context: "后端开发",
        summary:
          "负责异步 Worker 的设计与开发，覆盖任务分发、执行状态流转、结果回写和失败处理。",
        detail:
          "用 Redis List 和 Lua 把任务领取与状态更新合并为原子操作，降低并发下重复领取和状态不一致的风险，并补充执行日志。",
      },
      {
        title: "多格式文档解析",
        context: "数据工程",
        summary:
          "维护 XML 和 HTML 报告的结构化解析与指标计算，适配不同来源和版本的字段差异。",
        detail:
          "与数据分析团队核对指标口径，用历史数据回放验证规则变更，并配合 Java 下游服务完成接口联调。",
      },
      {
        title: "模型服务与部署",
        context: "AI 应用工程",
        summary:
          "参与数据清洗、探索性分析和结果报告生成，用 FastAPI 将模型推理封装为统一接口。",
        detail:
          "参与 Docker 容器化部署与现场联调，排查环境依赖、服务日志和接口问题，验证版本交付。",
      },
      {
        title: "HarmonyOS 离线阅读器",
        link: {
          label: "在华为应用市场查看",
          href: "https://appgallery.huawei.com/app/detail?id=qingdu.xerxes.app",
        },
        context: "个人独立交付",
        summary:
          "用 ArkTS 和 ArkUI 开发原生 TXT 阅读器，支持多编码导入、章节识别、全文搜索、书签和阅读进度恢复。",
        detail:
          "负责需求、架构、代码审查、真机测试和发布，完成应用市场上架。文件和阅读数据在设备本地处理。",
      },
    ],
  },
  projectsSection: {
    title: "精选项目",
  },
  projects: [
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
    {
      name: "FastAPI Learning Lab",
      hidden: true,
      category: "后端学习实验室",
      description:
        "用可运行的示例和中文文档练习 FastAPI，涵盖类型校验、依赖注入、数据库、鉴权、测试和部署。",
      tech: ["FastAPI", "Pydantic", "Python"],
      source: "https://github.com/xerxescom/fastapi-learning-lab",
    },
  ] satisfies Project[] as Project[],
  skillsSection: { title: "技术栈" },
  skills: [
    {
      title: "后端与调度",
      items: ["Python", "FastAPI", "Django", "Redis", "Lua", "REST API"],
    },
    {
      title: "数据处理",
      items: ["PostgreSQL", "MySQL", "Neo4j", "Pandas", "Plotly"],
    },
    {
      title: "AI 应用",
      items: ["Ollama", "LangGraph", "向量检索", "模型推理 API"],
    },
    {
      title: "工程交付",
      items: ["Docker", "Linux", "Git", "代码审查", "部署与排障"],
    },
  ],
  contact: {
    title: "联系我",
    description: "欢迎在 GitHub 上交流项目、工具和实现思路。",
    links: [
      { label: "GitHub · xerxescom", href: "https://github.com/xerxescom" },
    ] satisfies ProfileLink[] as ProfileLink[],
  },
  footer: "Xerxes · 个人主页",
  shareImage: "/social.png",
  shareAlt: "Xerxes，Python 后端与 AI 工具",
};
