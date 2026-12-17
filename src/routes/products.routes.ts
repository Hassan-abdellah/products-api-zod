import { Router } from "express";
import {
  addProduct,
  getAllProducts,
  getProduct,
} from "../controllers/products.controllers.js";

// initialize the route
export const productsRouter = Router();

// get products
productsRouter.get("/", getAllProducts);
// get Product by ID
productsRouter.get("/:id", getProduct);
// add product
productsRouter.post("/", addProduct);
