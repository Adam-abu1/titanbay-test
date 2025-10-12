import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { InvestmentSchema, FundIdParamSchema } from "../schemas/investmentSchema";

const router = Router({ mergeParams: true });
const prisma = new PrismaClient();

/**
 * GET /funds/:fund_id/investments
 * List all investments for a specific fund
 */
router.get("/", async (req, res) => {
  try {
    const { fund_id } = FundIdParamSchema.parse(req.params);

    // Check if the fund exists
    const fund = await prisma.fund.findUnique({ where: { id: fund_id } });
    if (!fund) return res.status(404).json({ message: "Fund not found" });

    const investments = await prisma.investment.findMany({
      where: { fund_id },
    });

    res.status(200).json(investments);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid fund ID", errors: err.issues });
    }
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

/**
 * POST /funds/:fund_id/investments
 * Create a new investment for a specific fund
 */
router.post("/", async (req, res) => {
  try {
    const { fund_id } = FundIdParamSchema.parse(req.params);
    const data = InvestmentSchema.parse(req.body);

    // Check fund exists
    const fund = await prisma.fund.findUnique({ where: { id: fund_id } });
    if (!fund) return res.status(404).json({ message: "Fund not found" });

    // Check investor exists
    const investor = await prisma.investor.findUnique({ where: { id: data.investor_id } });
    if (!investor) return res.status(404).json({ message: "Investor not found" });

    const newInvestment = await prisma.investment.create({
      data: {
        fund_id,
        investor_id: data.investor_id,
        amount_usd: data.amount_usd,
        investment_date: new Date(data.investment_date),
      },
    });

    res.status(201).json(newInvestment);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid input", errors: err.issues });
    }
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
