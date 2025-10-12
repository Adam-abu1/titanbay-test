import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { FundSchema, FundUpdateSchema, FundIdSchema } from "../schemas/fundSchema";
import { z } from "zod";

const router = Router();
const prisma = new PrismaClient();

// GET /funds - List all funds
router.get("/", async (_req, res) => {
  const funds = await prisma.fund.findMany();
  res.json(funds);
});

// GET /funds/:id - Retrieve a specific fund by ID
router.get("/:id", async (req, res) => {
  try {
    // Validate the ID param
    const { id } = FundIdSchema.parse(req.params);

    // Look up the fund in the database
    const fund = await prisma.fund.findUnique({
      where: { id },
    });

    if (!fund) {
      return res.status(404).json({ message: "Fund not found" });
    }

    res.status(200).json(fund);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res
        .status(400)
        .json({ message: "Invalid ID format", errors: err.issues });
    }
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});


// POST /funds - Create a new fund
router.post("/", async (req, res) => {
  try {
    const data = FundSchema.parse(req.body); // ✅ Zod runtime validation
    const newFund = await prisma.fund.create({ data });
    res.status(201).json(newFund);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid input", errors: err.issues });
    }
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// PUT /funds - Update an existing fund
router.put("/", async (req, res) => {
  try {
    const data = FundUpdateSchema.parse(req.body);

    // Ensure fund exists before updating
    const existingFund = await prisma.fund.findUnique({
      where: { id: data.id },
    });

    if (!existingFund) {
      return res.status(404).json({ message: "Fund not found" });
    }

    const updatedFund = await prisma.fund.update({
      where: { id: data.id },
      data: {
        name: data.name,
        vintage_year: data.vintage_year,
        target_size_usd: data.target_size_usd,
        status: data.status,
      },
    });

    res.status(200).json(updatedFund);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res
        .status(400)
        .json({ message: "Invalid input", errors: err.issues });
    }
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});


export default router;
