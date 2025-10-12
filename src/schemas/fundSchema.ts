import { z } from "zod";

export const FundSchema = z.object({
  name: z.string(),
  vintage_year: z.number().int().min(1900),
  target_size_usd: z.number().positive(),
  status: z.enum(["Fundraising", "Investing", "Closed"]),
});

export const FundIdSchema = z.object({
  id: z.string().uuid().trim(),
});

// Used for updates — includes ID
export const FundUpdateSchema = FundSchema.extend({
  id: z.string().uuid(),
});
