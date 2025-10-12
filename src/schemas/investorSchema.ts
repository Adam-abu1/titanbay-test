import { z } from 'zod';

export const InvestorSchema = z.object({
  name: z.string(),
  investor_type: z.enum(["Individual", "Institution", "FamilyOffice"]),
  email: z.string().email(),
});