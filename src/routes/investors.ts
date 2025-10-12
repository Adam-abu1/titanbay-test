import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { InvestorSchema } from "../schemas/investorSchema";

const router = Router();
const prisma = new PrismaClient();

// GET /investors - list all investors
router.get("/", async (_req, res) => {
  try {
    const investors = await prisma.investor.findMany();
    res.status(200).json(investors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// POST /investors - create new investor
router.post("/", async (req, res) => {
  try {
    const data = InvestorSchema.parse(req.body);

    const newInvestor = await prisma.investor.create({
      data,
    });

    res.status(201).json(newInvestor);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid input", errors: err.issues });
    }

    // Handle Prisma unique constraint (email) errors gracefully
    if ((err as any).code === "P2002") {
      return res.status(409).json({ message: "Email already exists" });
    }

    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
