import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    posts: defineCollection({
      type: 'page',
      source: 'posts/*.md',
      schema: z.object({
        kind: z.enum(['Essay', 'Journal']).default('Essay'),
        featured: z.boolean().default(false),
        featuredOrder: z.number().int().optional(),
        showInHomeJournal: z.boolean().default(false),
        publishedDate: z.string(),
        tags: z.array(z.string()).default([]),
        cover: z.string().optional(),
        sourceLabel: z.string().optional(),
        sourceUrl: z.string().optional(),
      }),
    }),
    site: defineCollection({
      type: 'data',
      source: 'site.yml',
      schema: z.object({
        siteTitle: z.string(),
        tagline: z.string(),
        homeIntro: z.string(),
        footerNote: z.string(),
      }),
    }),
    about: defineCollection({
      type: 'page',
      source: 'about.md',
      schema: z.object({
        tagline: z.string().default(''),
        focus: z.string().default(''),
        location: z.string().default(''),
        portrait: z.string().optional(),
      }),
    }),
  },
})
