import { z } from 'zod';

export const confirmPaymentSchema = z.object({
  orderId: z.number().int().positive(),
});

export const createPaymentIntentSchema = z.object({
  items: z
    .array(
      z.object({
        product_id: z.number().int().positive(),
        quantity: z.number().int().min(1).max(99),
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
