import rss from "@astrojs/rss";
import { SITE } from "../config.ts";

const postImports = import.meta.glob("../content/blog/*.mdx", { eager: true });
const posts = Object.values(postImports);

export const GET = () =>
  rss({
    title: SITE.title,
    description: SITE.description,
    site: SITE.github,
    items: posts
      .filter((post) => post.frontmatter.locale === "en")
      .sort((a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime())
      .map((post) => ({
        title: post.frontmatter.title,
        description: post.frontmatter.description,
        pubDate: new Date(post.frontmatter.date),
        link: `/en/blog/${post.frontmatter.postSlug}`,
      })),
    customData: `<language>en-us</language>`,
  });
