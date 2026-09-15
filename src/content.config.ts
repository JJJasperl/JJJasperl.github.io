import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Draft entries may omit this until the project date is author-verified.
    date: z.coerce.date().optional(),
    period: z.string().optional(),
    status: z.enum(['draft', 'in-progress', 'shipped', 'archived']),
    tags: z.array(z.string()).min(1),
    role: z.string(),
    repository: z.string().url().optional(),
    demo: z.string().url().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    coverPosition: z.string().default('center'),
    coverFit: z.enum(['cover', 'contain']).default('cover'),
    coverBackground: z.string().optional(),
    detailHero: z.string().optional(),
    detailHeroAlt: z.string().optional(),
    detailHeroStill: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    highlights: z.array(z.object({
      label: z.string(),
      text: z.string(),
    })).default([]),
    media: z.array(z.object({
      src: z.string(),
      reducedMotionSrc: z.string().optional(),
      alt: z.string(),
      caption: z.string(),
      fit: z.enum(['cover', 'contain']).default('cover'),
      aspect: z.enum(['wide', 'standard', 'portrait', 'natural']).default('standard'),
      span: z.enum(['wide', 'half']).default('half'),
    })).default([]),
    metrics: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    featured: z.boolean().default(false),
    listed: z.boolean().default(true),
  }),
});

export const collections = { projects };
