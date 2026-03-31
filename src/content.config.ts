import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders'; 

const blog = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
	
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date().optional(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
		tags: z.array(z.string()).optional(),
		kategori: z.union([z.string(), z.array(z.string())])
			.optional()
			.transform((val) => {
				if (!val) return []; // Kalau kategori kosong/tidak ditulis, jadikan array kosong
				return Array.isArray(val) ? val : [val]; // Kalau string, jadikan array
			}),
		gelar: z.string().optional(),
	}),
});

export const collections = { blog };