const translations: Record<string, Record<string, string>> = {
  "nav.home": { en: "Home", zh: "首页" },
  "nav.blog": { en: "Blog", zh: "博客" },
  "nav.projects": { en: "Projects", zh: "项目" },
  "nav.about": { en: "About", zh: "关于" },
  "nav.guestbook": { en: "Guestbook", zh: "留言板" },

  "hero.greeting": { en: "Hello, I'm", zh: "你好，我是" },
  "hero.name": { en: "Jacob", zh: "Jacob" },
  "hero.title": { en: "Full-Stack Developer & AI Explorer", zh: "全栈开发者 & AI 探索者" },
  "hero.subtitle": {
    en: "I build elegant software, explore machine learning, and write about things I learn.",
    zh: "我构建优雅的软件，探索机器学习，写下所学所得。",
  },
  "hero.cta.projects": { en: "View Projects", zh: "查看项目" },
  "hero.cta.blog": { en: "Read Blog", zh: "阅读博客" },

  "projects.title": { en: "Featured Projects", zh: "精选项目" },
  "projects.subtitle": {
    en: "Things I've built — from web apps to ML experiments.",
    zh: "我构建的作品——从 Web 应用到机器学习实验。",
  },
  "projects.viewAll": { en: "View All Projects →", zh: "查看全部项目 →" },
  "projects.source": { en: "Source", zh: "源码" },
  "projects.demo": { en: "Live Demo", zh: "在线演示" },

  "skills.title": { en: "Tech Stack", zh: "技术栈" },
  "skills.subtitle": {
    en: "Technologies I work with on a daily basis.",
    zh: "我日常使用的技术。",
  },

  "timeline.title": { en: "Experience", zh: "经历" },
  "timeline.subtitle": {
    en: "My journey so far.",
    zh: "我的旅程。",
  },

  "about.title": { en: "About Me", zh: "关于我" },
  "about.bio": {
    en: "I'm a first-year student at HFIT, passionate about building great user experiences and exploring the frontiers of AI. When I'm not coding, you'll find me reading papers, writing blog posts, or experimenting with new ideas.",
    zh: "我是一名 HFIT 的大一新生，热衷于打造出色的用户体验并探索 AI 前沿。不写代码时，我会读论文、写博客或实验新想法。",
  },
  "about.location": { en: "📍 Based in China", zh: "📍 坐标中国" },
  "about.interests": { en: "Interests", zh: "兴趣领域" },
  "about.interests.list": {
    en: "Web Development · Machine Learning · Open Source · Developer Tools · UI/UX Design",
    zh: "Web 开发 · 机器学习 · 开源 · 开发者工具 · UI/UX 设计",
  },

  "blog.title": { en: "Blog", zh: "博客" },
  "blog.subtitle": {
    en: "Thoughts on code, ML, and everything in between.",
    zh: "关于代码、机器学习以及之间一切的想法。",
  },
  "blog.readMore": { en: "Read More →", zh: "阅读全文 →" },
  "blog.publishedOn": { en: "Published on", zh: "发布于" },
  "blog.tags": { en: "Tags", zh: "标签" },
  "blog.backToList": { en: "← Back to Blog", zh: "← 返回博客列表" },
  "blog.noPosts": { en: "No posts yet. Check back soon!", zh: "暂无文章，敬请期待！" },
  "blog.minRead": { en: "min read", zh: "分钟阅读" },

  "guestbook.title": { en: "Guestbook", zh: "留言板" },
  "guestbook.subtitle": {
    en: "Leave a message! Say hello, share your thoughts, or just drop by.",
    zh: "留个言吧！打招呼、分享想法，或者只是路过。",
  },
  "guestbook.poweredBy": { en: "Comments powered by Giscus", zh: "评论由 Giscus 驱动" },

  "footer.builtWith": { en: "Built with Astro & love", zh: "用 Astro 和爱构建" },
  "footer.source": { en: "Source Code", zh: "源代码" },
  "footer.rss": { en: "RSS Feed", zh: "RSS 订阅" },

  "theme.toggle": { en: "Toggle theme", zh: "切换主题" },
  "theme.light": { en: "Light", zh: "亮色" },
  "theme.dark": { en: "Dark", zh: "暗色" },
  "theme.system": { en: "System", zh: "跟随系统" },

  "lang.switch": { en: "中文", zh: "English" },
  "lang.label": { en: "Language", zh: "语言" },
  "notFound.title": { en: "404 — Page Not Found", zh: "404 — 页面未找到" },
  "notFound.back": { en: "Go back home →", zh: "返回首页 →" },
};

export function t(key: string, locale: string): string {
  return translations[key]?.[locale] ?? translations[key]?.en ?? key;
}

export function getLocaleFromUrl(url: URL): string {
  const param = url.searchParams.get("lang");
  if (param === "zh" || param === "en") return param;
  return "en";
}
