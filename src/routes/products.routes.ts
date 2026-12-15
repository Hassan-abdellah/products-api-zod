import { Router } from "express";
import { getAllProducts } from "../controllers/products.controllers.js";

// initialize the route
export const productsRouter = Router();

// get products
productsRouter.get("/", getAllProducts);
