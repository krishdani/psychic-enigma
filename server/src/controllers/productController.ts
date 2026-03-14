import { Request, Response } from "express";
import { prisma } from "../lib/db";

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const search = req.query.search?.toString();
    const whereClause = search
      ? {
          name: {
            contains: search,
            mode: "insensitive" as const,
          },
        }
      : {};
    let products = await prisma.product.findMany({
      where: whereClause,
    });

    // Seed with some dummy products if empty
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
          {
            name: "27\" Monitor",
            sku: "MN-003",
            unit_of_measure: "unit",
            reorder_level: 3,
            price: 15999,
            rating: 4.3,
            stockQuantity: 18,
          },
        ],
      });
      products = await prisma.product.findMany({ where: whereClause });
    }

    const apiProducts = products.map((p) => ({
      productId: p.id.toString(),
      name: p.name,
      price: p.price,
      rating: p.rating ?? 0,
      stockQuantity: p.stockQuantity,
    }));

    res.status(200).json(apiProducts);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving products" });
  }
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, price, rating, stockQuantity } = req.body;
    if (!name || price == null) {
      res.status(400).json({ message: "Name and price are required" });
      return;
    }
    const sku = `SKU-${Date.now()}`;
    const product = await prisma.product.create({
      data: {
        name: String(name),
        sku,
        unit_of_measure: "unit",
        reorder_level: 0,
        price: Number(price) || 0,
        rating: rating != null ? Number(rating) : null,
        stockQuantity: Number(stockQuantity) || 0,
      },
    });
    console.log(`[Product] Created: id=${product.id}, name=${product.name}`);
    const apiProduct = {
      productId: product.id.toString(),
      name: product.name,
      price: product.price,
      rating: product.rating ?? 0,
      stockQuantity: product.stockQuantity,
    };
    res.status(201).json(apiProduct);
  } catch (error) {
    console.error("[Product] Create error:", error);
    res.status(500).json({
      message: "Error creating product",
      detail: error instanceof Error ? error.message : String(error),
    });
  }
};
