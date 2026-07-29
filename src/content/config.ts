import { defineCollection, z } from "astro:content";

const blogCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    postSlug: z.string(),
    date: z.string(),
    tags: z.array(z.string()).default([]),
    readingTime: z.number().default(5),
    locale: z.enum(["en", "zh"]),
    ogImage: z.string().optional(),
  }),
});

export const collections = {
  blog: blogCollection,
};
