import express from "express";
import { productsRouter } from "./routes/products.routes.js";
const app = express();
const PORT = 8000;

// 1. Add the JSON middleware BEFORE your routes
app.use(express.json());
// Products Routes
app.use("/products", productsRouter);

app.listen(PORT, () => console.log("Server is Running on PORT " + PORT));
