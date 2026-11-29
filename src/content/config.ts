import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updateDate: z.coerce.date().optional(),
    tags: z
      .union([z.string(), z.array(z.string())])
      .transform((val) =>
        (Array.isArray(val) ? val : [val])
          .map((t) => String(t).trim())
          .filter(Boolean)
      )
      .default([]),
    excerpt: z.string().optional(),
    thumbnail: z.string().optional(),
    comment: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
