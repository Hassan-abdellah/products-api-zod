import { Router } from "express";
import {
  getAllProducts,
  getProduct,
} from "../controllers/products.controllers.js";

// initialize the route
export const productsRouter = Router();

// get products
productsRouter.get("/", getAllProducts);
// get Product by ID
productsRouter.get("/:id", getProduct);
