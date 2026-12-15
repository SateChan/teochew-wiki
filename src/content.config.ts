import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const wiki = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		category: z.enum(['humanities', 'language', 'travel']),
		order: z.number().default(99),
		readingTime: z.string().default('5 分鐘'),
		featured: z.boolean().default(false),
		tags: z.array(z.string()).default([]),
		appleMapGuide: z
			.object({
				title: z.string(),
				url: z.string().url(),
			})
			.optional(),
		places: z
			.array(
				z.object({
					name: z.string(),
					area: z.string().optional(),
					note: z.string().optional(),
					url: z.string().url(),
				})
			)
			.default([]),
	}),
});

export const collections = { wiki };
