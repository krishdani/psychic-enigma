import { Request, Response } from "express";
import { prisma } from "../lib/db";

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true },
    });
    const apiUsers = users.map((u) => ({
      userId: u.id.toString(),
      name: u.name ?? "",
      email: u.email,
    }));
    res.status(200).json(apiUsers);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving users" });
  }
};

export const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;
    const user = await prisma.user.create({
      data: { name, email, password },
    });
    res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    res.status(500).json({ message: "Error creating user" });
  }
};
