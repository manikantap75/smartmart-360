import { z } from 'zod';

export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(100).optional(),
});

export const PositiveDecimalSchema = z
  .union([z.number(), z.string()])
  .transform((val) => Number(val))
  .refine((num) => Number.isFinite(num) && num > 0, {
    message: 'Value must be a positive number',
  });

export const NonNegativeIntSchema = z.coerce
  .number()
  .int('Quantity must be an integer for packaged items')
  .min(0, 'Quantity cannot be negative');

export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;
