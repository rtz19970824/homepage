import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    period: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    order: z.number(),
    links: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      )
      .default([]),
    featuredPapers: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };
