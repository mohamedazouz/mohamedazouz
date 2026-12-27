import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z
    .object({
      title: z.string().max(60),
      description: z.string().min(50).max(160),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      // Share image (1200×630 PNG in public/). Without one, the page uses SITE.ogImage.
      image: z.string().startsWith('/').optional(),
      imageAlt: z.string().optional(),
    })
    .refine((d) => !d.image === !d.imageAlt, { message: 'Set image and imageAlt together' }),
});

export const collections = { articles };
