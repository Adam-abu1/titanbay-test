import { z } from 'zod';

export const InvestmentSchema = z.object({
  investor_id: z.string().uuid(),
  amount_usd: z.number().positive(),
  investment_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format (YYYY-MM-DD)"),
});

export const FundIdParamSchema = z.object({
  fund_id: z.string().uuid(),
});