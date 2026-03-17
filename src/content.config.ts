import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    headline: z.string(),
    icon: z.string(),
    order: z.number(),
    keywords: z.array(z.string()),
  }),
});

const areas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/areas' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    headline: z.string(),
    order: z.number(),
    keywords: z.array(z.string()),
    neighborhoods: z.array(z.string()).optional(),
  }),
});

const faqs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faqs' }),
  schema: z.object({
    question: z.string(),
    category: z.string(),
    order: z.number(),
    relatedService: z.string().optional(),
    relatedArea: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    location: z.string(),
    type: z.string(),
    services: z.array(z.string()),
    order: z.number(),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    name: z.string(),
    location: z.string(),
    rating: z.number(),
    service: z.string(),
    order: z.number(),
  }),
});

export const collections = { services, areas, faqs, projects, testimonials };
