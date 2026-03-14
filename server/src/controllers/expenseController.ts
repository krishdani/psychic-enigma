import { Request, Response } from "express";
import { prisma } from "../lib/db";

export const getAdjustments = async (req: Request, res: Response): Promise<void> => {
  try {
    const now = new Date();
    const makeDate = (offsetDays: number) => {
      const d = new Date(now);
      d.setDate(d.getDate() - offsetDays);
      return d.toISOString();
    };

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

    res.json(expenseByCategorySummary);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving adjustments" });
  }
};
