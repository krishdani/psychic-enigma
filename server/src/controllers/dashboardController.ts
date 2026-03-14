import { Request, Response } from "express";
import { prisma } from "../lib/db";

export const getDashboardMetrics = async (req: Request, res: Response): Promise<void> => {
  try {
    let products = await prisma.product.findMany();

    // Seed if needed to align with dashboard expectations
    if (products.length === 0) {
      await prisma.product.createMany({
        data: [
          {
            name: "Wireless Mouse",
            sku: "WM-001",
            unit_of_measure: "unit",
            reorder_level: 10,
            price: 799,
            rating: 4.5,
            stockQuantity: 120,
          },
          {
            name: "Mechanical Keyboard",
            sku: "MK-002",
            unit_of_measure: "unit",
            reorder_level: 5,
            price: 3499,
            rating: 4.8,
            stockQuantity: 45,
          },
        ],
      });
      products = await prisma.product.findMany();
    }

    const popularProducts = products.map((p) => ({
      productId: p.id.toString(),
      name: p.name,
      price: p.price,
      rating: p.rating ?? 0,
      stockQuantity: p.stockQuantity,
    }));

    const now = new Date();
    const makeDate = (offsetDays: number) => {
      const d = new Date(now);
      d.setDate(d.getDate() - offsetDays);
      return d.toISOString();
    };

    const salesSummary = Array.from({ length: 7 }).map((_, idx) => ({
      salesSummaryId: `sale-${idx}`,
      totalValue: 50000 + idx * 15000,
      changePercentage: idx === 0 ? 0 : 5 + idx,
      date: makeDate(6 - idx),
    }));

    const purchaseSummary = Array.from({ length: 7 }).map((_, idx) => ({
      purchaseSummaryId: `purchase-${idx}`,
      totalPurchased: 30000 + idx * 8000,
      changePercentage: idx === 0 ? 0 : 3 + idx,
      date: makeDate(6 - idx),
    }));

    const expenseSummary = Array.from({ length: 7 }).map((_, idx) => ({
      expenseSummaryId: `expense-${idx}`,
      totalExpenses: 10000 + idx * 4000,
      date: makeDate(6 - idx),
    }));

    const expenseByCategorySummary = [
      {
        expenseByCategorySummaryId: "cat-1",
        category: "Office",
        amount: "25000",
        date: makeDate(3),
      },
      {
        expenseByCategorySummaryId: "cat-2",
        category: "Professional",
        amount: "18000",
        date: makeDate(5),
      },
      {
        expenseByCategorySummaryId: "cat-3",
        category: "Salaries",
        amount: "75000",
        date: makeDate(1),
      },
    ];

    res.json({
      popularProducts,
      salesSummary,
      purchaseSummary,
      expenseSummary,
      expenseByCategorySummary,
    });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving dashboard metrics" });
  }
};
