import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const locations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/locations' }),
  schema: z.object({
    title: z.string(),
    keyword: z.string(),
    metaDescription: z.string(),
    summary: z.string(),
    order: z.number().default(0),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/caseStudies' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    sector: z.string(),
    location: z.string(),
    sqFt: z.number(),
    durationWeeks: z.number(),
    outcome: z.string(),
    placeholder: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    metaDescription: z.string(),
    publishDate: z.date(),
    summary: z.string(),
    readTime: z.string().optional(),
    order: z.number().default(0),
    // Article template (pages/insights/[slug].astro). `category` is the
    // orange eyebrow above the H1 and on "Continue Reading" cards.
    category: z.string(),
    // "The Bottom Line" card beside the H1. Heading uses AP title case.
    bottomLine: z.object({ heading: z.string(), body: z.string() }).optional(),
    // "Key Takeaways" box after the intro paragraphs (2–4 short points).
    keyTakeaways: z.array(z.string()).optional(),
    // "Continue Reading" cards: /insights/<slug> or a /services/... path
    // from SERVICE_LINKS. No trailing slashes. The build fails on an
    // unknown path.
    related: z.array(z.string()).optional(),
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
  }),
});

export const collections = { locations, caseStudies, insights };
