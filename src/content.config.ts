import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    projectKey: z.string(),
    locale: z.enum(['en', 'de']),
    order: z.number(),
    title: z.string(),
    subtitle: z.string(),
    category: z.string(),
    status: z.enum(['shipped', 'in_progress', 'blueprint']),
    statusLabel: z.string(),
    timeframe: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()).max(4),
    stack: z.array(z.string()),
    diagram: z.enum(['agriops', 'legacybridge', 'opscopilot']),
    repoUrl: z.url().optional(),
    demoUrl: z.url().optional(),
  }),
});

export const collections = {
  projects,
};
