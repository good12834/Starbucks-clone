import { z } from 'zod';

export const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters'),
  email: z.string().email('Please provide a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(255, 'Password cannot exceed 255 characters'),
});

export const loginSchema = z.object({
  email: z.string().email('Please provide a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const productQuerySchema = z.object({
  category: z.string().optional(),
  search: z.string().optional(),
});

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        product_id: z.coerce.number().int().positive(),
        quantity: z.coerce.number().int().min(1).max(99),
      })
    )
    .min(1, 'Order must contain at least one item'),
  notes: z.string().max(500).optional().default(''),
  delivery: z.object({
    fullName: z.string().min(1).max(100),
    email: z.string().email(),
    address: z.string().min(1).max(300),
    city: z.string().min(1).max(100),
    zipCode: z.string().min(3).max(10),
  }),
});
