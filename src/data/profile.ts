type ProfileLink = { label: string; href: string };
type Project = {
  name: string;
  category: string;
  description: string;
  tech: string[];
  source?: string;
  demo?: string;
};

export const profile = {
  name: "Xerxes",
  handle: "xerxescom",
  language: "zh-CN",
  title: "Xerxes · Python 后端与 AI 工具",
  description:
    "Xerxes 的个人主页，记录 Python 后端、本地 AI 与开发者工具项目。",
  role: "Python 后端 · AI 应用",
  headline: ["你好，我是", "Xerxes."],
  intro:
    "我关注 Python 后端、本地 AI 与开发者工具。这里收录了我做过的实验和能够直接运行的项目。",
  tags: ["Python", "FastAPI", "本地 AI"],
  avatar: "/avatar.png",
  github: "https://github.com/xerxescom",
  nav: [
    { label: "关于我", href: "#about" },
    { label: "项目", href: "#projects" },
    { label: "技术栈", href: "#skills" },
    { label: "联系", href: "#contact" },
  ],
  actions: {
    projects: "查看项目",
    contact: "联系我",
    github: "GitHub",
    source: "查看源码",
    demo: "查看演示",
    skip: "跳到正文",
    theme: "切换深浅色主题",
    top: "返回顶部",
  },
  preview: {
    filename: "profile.py",
    focus: ["后端工程", "本地 AI", "开发者工具"],
    tags: ["FastAPI", "LangGraph", "PyTorch"],
  },
  about: {
    label: "ABOUT",
    title: "关于我",
    paragraphs: [
      "我喜欢通过做小工具和可运行的示例来理解技术。后端方面，我关注 API、数据校验和测试；AI 方面，我在探索本地推理、知识检索和 Agent 工具调用。",
      "近期的公开项目围绕本地 AI 助手、GPU 基准测试和 FastAPI 学习示例展开。",
    ],
  },
  projectsSection: {
    label: "PROJECTS",
    title: "精选项目",
    description: "公开源码、学习实验与可运行的工具。",
  },
  projects: [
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
      category: "后端学习实验室",
      description:
        "用可运行的示例和中文文档练习 FastAPI，涵盖类型校验、依赖注入、数据库、鉴权、测试和部署。",
      tech: ["FastAPI", "Pydantic", "Python"],
      source: "https://github.com/xerxescom/fastapi-learning-lab",
    },
    {
      name: "FundPilot",
      category: "本地投研工具",
      description: "面向基金研究的本地助手，将日常投研流程集中在一个工具中。",
      tech: ["本地应用", "基金投研"],
      source: "https://github.com/xerxescom/FundPilot",
    },
  ] satisfies Project[] as Project[],
  skillsSection: { label: "TOOLKIT", title: "技术栈" },
  skills: [
    { title: "后端", items: ["Python", "FastAPI", "Pydantic", "REST API"] },
    { title: "AI 应用", items: ["LangGraph", "RAG", "本地模型推理"] },
    { title: "工程工具", items: ["Git", "Linux", "Docker"] },
    { title: "网页", items: ["Astro", "Tailwind CSS", "TypeScript"] },
  ],
  contact: {
    label: "CONTACT",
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
