import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Draft entries may omit this until the project date is author-verified.
    date: z.coerce.date().optional(),
    status: z.enum(['draft', 'in-progress', 'shipped', 'archived']),
    tags: z.array(z.string()).min(1),
    role: z.string(),
    repository: z.string().url().optional(),
    demo: z.string().url().optional(),
    cover: z.string(),
    coverAlt: z.string().optional(),
    coverPosition: z.string().default('center'),
    metrics: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    featured: z.boolean().default(false),
    listed: z.boolean().default(true),
  }),
});

export const collections = { projects };
