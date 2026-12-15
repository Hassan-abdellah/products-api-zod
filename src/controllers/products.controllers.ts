import { Request, Response } from "express";
import { products } from "../data/productsData.js";

export const getAllProducts = (req: Request, res: Response) => {
  const sortedProducst = [...products].sort((a, b) => b.id - a.id);
  return res.json({ products: sortedProducst });
};
