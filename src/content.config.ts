import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const wiki = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		category: z.enum(['language', 'food', 'history', 'culture']),
		order: z.number().default(99),
		readingTime: z.string().default('5 分钟'),
		featured: z.boolean().default(false),
		tags: z.array(z.string()).default([]),
	}),
});

export const collections = { wiki };
