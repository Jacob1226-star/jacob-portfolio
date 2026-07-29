# Personal Website — Jacob

Built with **Astro 5**, **React 19**, **Three.js**, **GSAP**, and **Tailwind CSS v4**.

## Features

- 🎨 **Dark-first design** — techno-futurist aesthetic with neon accents and glassmorphism
- 🌐 **Bilingual** — English & Chinese (Astro i18n routing)
- 🧊 **3D Hero** — interactive Three.js scene via React Three Fiber
- 📝 **Blog** — MDX-powered with code syntax highlighting
- 💬 **Guestbook** — Giscus comments (GitHub Discussions)
- 📊 **View counter** — Supabase-powered page views
- 🎭 **Animations** — GSAP scroll reveals, Motion tilt cards, custom cursor trail
- 📱 **Responsive** — bento grid adapts to all screen sizes
- ⚡ **100 Lighthouse** — 0KB JS by default, partial hydration islands
- 🎯 **SEO** — sitemap, RSS, Open Graph, structured data

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Astro 5 |
| UI | React 19 (islands only) |
| Styling | Tailwind CSS v4 |
| 3D | Three.js + React Three Fiber + Drei |
| Animations | GSAP ScrollTrigger + Motion |
| Content | MDX (Content Collections) |
| i18n | Astro i18n routing |
| Comments | Giscus |
| Database | Supabase (page views) |
| Deployment | Cloudflare Pages |

## Getting Started

### Prerequisites
- Node.js 18.17+
- npm

### Install

```bash
npm install --registry https://registry.npmjs.org/
```

### Configure

```bash
cp .env.example .env
# Edit .env — add your Supabase URL and anon key (optional, view counts still work without)
```

### Develop

```bash
npm run dev
# → http://localhost:4321/en
# → http://localhost:4321/zh
```

### Build

```bash
npm run build
npm run preview
```

### Supabase Setup (for view counters)

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run:

```sql
CREATE TABLE page_views (
  slug TEXT PRIMARY KEY,
  count INTEGER DEFAULT 1
);
```

3. Copy the URL and anon key to `.env`

### Giscus Setup (for comments)

1. Install [Giscus](https://github.com/apps/giscus) on your repo
2. Enable Discussions in repo settings
3. Update `data-repo` and IDs in `src/components/shared/GiscusComments.astro`

## Customization

- **Personal info** → `src/config.ts`
- **Content** → `src/content/blog/*.mdx`
- **Translations** → `src/lib/i18n.ts`
- **Styles** → `src/styles/global.css`
- **Avatar** → Replace the SVG placeholder in `src/pages/about.astro`

## Project Structure

```
src/
├── components/
│   ├── blog/          # Blog card components
│   ├── home/          # Hero, BentoGrid, Skills, Timeline
│   ├── layout/        # Layout, Header (glass), Footer
│   ├── react/         # React islands (3D, cards, effects)
│   └── shared/        # ViewCounter, GiscusComments
├── content/
│   ├── blog/          # MDX blog posts (en + zh)
│   └── config.ts      # Content collection schema
├── lib/               # i18n, supabase, cursor
├── pages/             # Routes (index, blog, projects, about, guestbook)
├── styles/            # Global CSS + Tailwind
└── config.ts          # Site-wide configuration
```

## License

MIT
