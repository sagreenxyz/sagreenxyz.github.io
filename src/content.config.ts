import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Slug of a learning path in src/data/learning-path.ts. Adds the read-aloud
			// player, a "learned" box and the study path to the post.
			foundation: z.string().optional(),
			// Marks a fictional case study. `conditions` are names from the checklist,
			// whose pages then link to the case.
			caseStudy: z
				.object({
					order: z.number(),
					kind: z.enum(['Unfolding case', 'Single-note case']),
					conditions: z.array(z.string()).min(1),
				})
				.optional(),
		}),
});

// Written notes for checklist conditions. The file name must match the condition's
// page address, for example `left-sided-heart-failure.mdx`.
const conditions = defineCollection({
	loader: glob({ base: './src/content/conditions', pattern: '*.{md,mdx}' }),
	schema: z.object({
		description: z.string(),
		updated: z.coerce.date(),
	}),
});

export const collections = { blog, conditions };
