import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/recipes' }),
  schema: z.object({
    recipe_name: z.string(),
    description: z.string().optional(),
    prep_time: z.union([z.number(), z.string()]).optional(),
    cook_time: z.union([z.number(), z.string()]).optional(),
    tags: z.array(z.string()).optional(),
    ingredients: z.array(z.any()).default([]),
    steps: z.array(z.any()).default([]),
    notes: z.array(z.string()).optional(),
  }).passthrough(),
});

export const collections = { recipes };
