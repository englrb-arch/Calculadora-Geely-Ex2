import { z } from 'zod';

export const expenseCategories = ['maintenance', 'insurance', 'tax', 'tires', 'other'] as const;
export type ExpenseCategory = (typeof expenseCategories)[number];

export const expenseSchema = z.object({
  id: z.string().min(1),
  vehicleId: z.string().min(1),
  date: z.iso.date(),
  category: z.enum(expenseCategories),
  amountCents: z.number().int().positive(),
  description: z.string().trim().max(120).optional(),
});

export type Expense = z.infer<typeof expenseSchema>;
