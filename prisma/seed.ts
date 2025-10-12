import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.investment.deleteMany();
  await prisma.investor.deleteMany();
  await prisma.fund.deleteMany();

  // --- Seed Funds ---
  const fund1 = await prisma.fund.create({
    data: {
      name: "Titanbay Growth Fund I",
      vintage_year: 2024,
      target_size_usd: 250_000_000,
      status: "Fundraising",
    },
  });

  const fund2 = await prisma.fund.create({
    data: {
      name: "Titanbay Growth Fund II",
      vintage_year: 2025,
      target_size_usd: 500_000_000,
      status: "Fundraising",
    },
  });

  const fund3 = await prisma.fund.create({
    data: {
      name: "Titanbay Real Estate Opportunities",
      vintage_year: 2023,
      target_size_usd: 300_000_000,
      status: "Investing",
    },
  });

  // --- Seed Investors ---
  const investor1 = await prisma.investor.create({
    data: {
      name: "Goldman Sachs Asset Management",
      investor_type: "Institution",
      email: "investments@gsam.com",
    },
  });

  const investor2 = await prisma.investor.create({
    data: {
      name: "CalPERS",
      investor_type: "Institution",
      email: "privateequity@calpers.ca.gov",
    },
  });

  const investor3 = await prisma.investor.create({
    data: {
      name: "John Doe Family Office",
      investor_type: "FamilyOffice",
      email: "contact@johndoefo.com",
    },
  });

  const investor4 = await prisma.investor.create({
    data: {
      name: "High Net Individual",
      investor_type: "Individual",
      email: "hnw@example.com",
    },
  });

  // --- Seed Investments ---
  await prisma.investment.createMany({
    data: [
      {
        fund_id: fund1.id,
        investor_id: investor1.id,
        amount_usd: 50_000_000,
        investment_date: new Date("2024-03-15"),
      },
      {
        fund_id: fund1.id,
        investor_id: investor2.id,
        amount_usd: 75_000_000,
        investment_date: new Date("2024-09-22"),
      },
      {
        fund_id: fund2.id,
        investor_id: investor3.id,
        amount_usd: 20_000_000,
        investment_date: new Date("2025-01-05"),
      },
      {
        fund_id: fund3.id,
        investor_id: investor4.id,
        amount_usd: 10_000_000,
        investment_date: new Date("2024-05-10"),
      },
    ],
  });

  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
