import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z.string({
        error: (issue) => issue.input === undefined ? 'Name is required' : 'Name must be a valid string' 
    })
        .trim()
        .min(2, { error: 'Name must be at least 2 characters long' })
        .max(30, { error: 'Name cannot exceed 30 characters' }),
    
    count: z.number()
        .int({ error: 'Count must be a whole integer' })
        .min(0, { error: 'Count must be at least 0' })
        .default(0),

    description: z.string()
        .trim()
        .max(500, { error: 'Description cannot exceed 500 characters' })
        .default(""),

    price: z.number()
        .min(0, { error: 'Price cannot be negative' })
        .default(0.0)
  }),
});

export const updateProductSchema = z.object({
  body: z.object({
    name: z.string({ error: 'Name must be a valid string' })
        .trim()
        .min(2, { error: 'Name must be at least 2 characters long' })
        .max(30, { error: 'Name cannot exceed 30 characters' })
        .optional(),
    
    count: z.number()
        .int({ error: 'Count must be a whole integer' })
        .min(0, { error: 'Count must be at least 0' })
        .optional(),

    description: z.string()
        .trim()
        .max(500, { error: 'Description cannot exceed 500 characters' })
        .optional(),

    price: z.number()
        .min(0, { error: 'Price cannot be negative' })
        .optional()
  }),
});