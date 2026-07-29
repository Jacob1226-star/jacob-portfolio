export const SITE = {
  title: "Jacob — Developer & AI Explorer",
  description: "Personal website of Jacob — full-stack developer, AI explorer, and lifelong learner.",
  author: "Jacob",
  locale: "en-US",
  github: "https://github.com/Jacob1226-star",
  twitter: "",
  email: "",
};

export const BLOG = {
  postsPerPage: 6,
};

export const NAV_ITEMS = [
  { key: "nav.home", href: "/", icon: "home" },
  { key: "nav.blog", href: "/blog", icon: "blog" },
  { key: "nav.projects", href: "/projects", icon: "projects" },
  { key: "nav.about", href: "/about", icon: "about" },
  { key: "nav.guestbook", href: "/guestbook", icon: "guestbook" },
];

export const SKILLS = [
  { name: "TypeScript", category: "language" },
  { name: "Python", category: "language" },
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Astro", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Express", category: "backend" },
  { name: "PostgreSQL", category: "database" },
  { name: "SQLite", category: "database" },
  { name: "PyTorch", category: "ml" },
  { name: "scikit-learn", category: "ml" },
  { name: "Git", category: "tool" },
  { name: "Docker", category: "tool" },
  { name: "Linux", category: "tool" },
];

export const PROJECTS = [
  {
    slug: "project-1",
    title: "Welcome Campus",
    description: "University freshman welcome portal with invite codes, admin dashboard, and interactive campus map.",
    descriptionZh: "大学新生迎新网站，邀请码登录、管理后台、交互式校园地图。",
    tech: ["Node.js", "Express", "SQLite", "EJS"],
    thumbnail: "/projects/campus-thumb.jpg",
    github: "",
    demo: "",
    featured: true,
  },
  {
    slug: "project-2",
    title: "Research Pipeline",
    description: "Autonomous ML research workflow system — idea discovery, experiment planning, and paper drafting.",
    descriptionZh: "自主机器学习研究工作流系统——想法发现、实验规划、论文起草。",
    tech: ["Python", "PyTorch", "CLI"],
    thumbnail: "/projects/research-thumb.svg",
    github: "",
    demo: "",
    featured: true,
  },
  {
    slug: "project-3",
    title: "Sokoban Challenge",
    description: "Push-the-box puzzle game with 20 handcrafted levels, all verified solvable.",
    descriptionZh: "推箱子益智游戏，20个手工关卡，全部验证有解。",
    tech: ["HTML", "CSS", "JavaScript"],
    thumbnail: "/projects/sokoban-thumb.svg",
    github: "",
    demo: "",
    featured: true,
  },
];

export const EXPERIENCES = [
  {
    year: "2025 — Present",
    title: { en: "B.E. Student @ Hefei Institute of Technology", zh: "合肥理工学院 本科在读" },
    description: {
      en: "Pursuing a bachelor's degree. Leading three projects: a university welcome portal with invite-code auth & admin dashboard, an autonomous ML research pipeline (ARIS), and a 20-level sokoban puzzle game with verified solvability.",
      zh: "本科在读。主导三个项目——迎新校园网站（邀请码认证 + 管理后台）、自主 ML 研究流水线（ARIS）、20 关推箱子益智游戏（全有解验证）。",
    },
  },
  {
    year: "2025 — Present",
    title: { en: "Self-Taught Developer", zh: "自学编程" },
    description: {
      en: "Self-studied computer science fundamentals, algorithms, and modern web technologies. Built personal projects and developed a passion for clean code and elegant UI.",
      zh: "自学计算机科学基础、算法与现代 Web 技术。持续构建个人项目，培养了对整洁代码和优雅 UI 的追求。",
    },
  },
];

export const SOCIAL_LINKS = [
  { name: "GitHub", url: "https://github.com/jacob", icon: "github" },
  { name: "Email", url: "mailto:hello@mysite.dev", icon: "email" },
];
