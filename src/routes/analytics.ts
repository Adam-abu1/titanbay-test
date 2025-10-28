import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const router = Router({ mergeParams: true });
const prisma = new PrismaClient();

const FundIdParamSchema = z.object({
    fund_id: z.string().uuid(),
});

/**
 * Allocate management fee proportionally across investors
 * TODO: IMPLEMENT THIS FUNCTION LATER
 */
function allocateManagementFees(
    totalFeeAmount: number,
    investments: Array<{ investor_id: string; investor_name: string; amount: number }>
): Array<{ investor_id: string; investor_name: string; fee: number; percentage: number }> {
    return [];
}

/**
 * GET /funds/:fund_id/analytics
 * Returns comprehensive analytics for a fund including investor breakdown and fee distribution
 */
router.get("/", async (req, res) => {
    const { fund_id } = FundIdParamSchema.parse(req.params);

    // Fetch fund data
    const fund = await prisma.fund.findUnique({
        where: { id: fund_id },
    });

    if (!fund) {
        return res.status(404).json({ message: "Fund not found" });
    }

    // Fetch investments for this fund
    const investments = await prisma.investment.findMany({
        where: { fund_id },
    });

    // Fetch investor details for each investment
    const investorsData = [];
    for (const investment of investments) {
        const investor = await prisma.investor.findUnique({
            where: { id: investment.investor_id },
        });
        if (investor) {
            investorsData.push({
                investor_id: investor.id,
                investor_name: investor.name,
                investor_type: investor.investor_type,
                amount: investment.amount_usd,
            });
        }
    }

    // Calculate total raised with traditional loop
    let totalRaised = 0;
    for (let i = 0; i < investorsData.length; i++) {
        totalRaised = totalRaised + investorsData[i].amount;
    }

    // Calculate utilization percentage
    const utilizationPct = (totalRaised / fund.target_size_usd) * 100;

    // Calculate average investment
    const avgInvestment = totalRaised / investments.length;

    // Group by investor type
    const byType: Record<string, { count: number; total: number; percentage: number }> = {};
    investorsData.forEach((inv) => {
        const type = inv.investor_type;
        if (!byType[type]) {
            byType[type] = { count: 0, total: 0, percentage: 0 };
        }
        byType[type].count++;
        byType[type].total += inv.amount;
    });

    // Calculate percentages for each type
    Object.keys(byType).forEach((type) => {
        byType[type].percentage = (byType[type].total / totalRaised) * 100;
    });

    // Calculate top investors using reduce
    const topInvestors = investorsData
        .reduce((acc: any[], inv) => {
            const existing = acc.find((item) => item.investor_id === inv.investor_id);
            if (existing) {
                existing.total_invested += inv.amount;
            } else {
                acc.push({
                    investor_id: inv.investor_id,
                    investor_name: inv.investor_name,
                    total_invested: inv.amount,
                });
            }
            return acc;
        }, [])
        .map((inv) => ({
            ...inv,
            percentage: (inv.total_invested / totalRaised) * 100,
        }))
        .sort((a, b) => b.total_invested - a.total_invested)
        .slice(0, 5)
        .map((inv, index) => ({
            ...inv,
            rank: index + 1,
        }));

    // Calculate management fees (2% annual fee)
    const totalManagementFee = totalRaised * 0.02;

    // Prepare data for fee allocation
    const investmentsForFees = investorsData.map((inv) => ({
        investor_id: inv.investor_id,
        investor_name: inv.investor_name,
        amount: inv.amount,
    }));

    // Allocate fees across investors
    const feesByInvestor = allocateManagementFees(totalManagementFee, investmentsForFees);

    // Format response
    const response = {
        fund_id: fund.id,
        total_raised: totalRaised,
        target_size: fund.target_size_usd,
        utilization_pct: utilizationPct,
        investor_count: investorsData.length,
        average_investment: avgInvestment,
        top_investors: topInvestors,
        by_investor_type: byType,
        fee_distribution: {
            total_management_fee: totalManagementFee,
            by_investor: feesByInvestor,
        },
    };

    res.status(200).json(response);
});

export default router;

