import { z } from 'zod';

export const discountSchema = z.object({
  id: z.string(),
  code: z.string(),
  amount: z.number(),
  active: z.boolean(),
});

export function validateDiscount(obj) {
  const result = discountSchema.safeParse(obj);
  if (result.success) return { valid: true, errors: [] };
  const errors = result.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`);
  return { valid: false, errors };
}
