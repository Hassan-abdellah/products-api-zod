import { Request, Response } from "express";
import { products } from "../data/productsData.js";
import z from "zod";

interface ZodIssueType {
  path: string[];
  message: string;
}
const SingleProductSchema = z.object({
  id: z.coerce.number(),
});

type SingleProductParamType = z.infer<typeof SingleProductSchema>;

const ProductsParamsSchema = z.object({
  category: z
    .string("Must be String")
    .regex(/^[A-Za-z]+$/, { error: "Must Be Letters only" })
    .optional(),
});

type ProductsParamsType = z.infer<typeof ProductsParamsSchema>;

// all products
export const getAllProducts = (
  req: Request<any, any, any, ProductsParamsType, Record<string, any>>,
  res: Response,
) => {
  const queries: ProductsParamsType = req.query;
  console.log("queries", queries);

  //validate the queries
  const results = ProductsParamsSchema.safeParse(queries);

  //if parse failed
  if (!results.success) {
    // @ts-expect-error
    const issues: ZodIssueType[] = results.error?.issues;

    const errors = issues
      .map((issue) => `${issue.path[0]}: ${issue.message}`)
      .join(",");

    return res.status(400).json({ message: errors });
  }

  //return if not valid
  const queryData = results.data;

  // extract needed query params
  const queryCategory = queryData.category;

  if (queryCategory) {
    const categoryProducts = products.filter((product) =>
      product.category.includes(queryCategory),
    );

    return res.status(200).json({ products: categoryProducts });
  }

  const sortedProducst = [...products].sort((a, b) => b.id - a.id);
  return res.json({ products: sortedProducst });
};

// single product
export const getProduct = (
  req: Request<SingleProductParamType, any, any, unknown, Record<string, any>>,
  res: Response,
) => {
  const params: SingleProductParamType = req.params;
  //   validate
  const results = SingleProductSchema.safeParse(params);
  //   return if not valid
  if (!results.success) {
    return res.status(400).json({ message: "Id Must be a Number" });
  }
  const paramsData = results.data;
  const productId = paramsData.id;

  const foundProduct = products.find((product) => product.id === productId);

  if (!foundProduct) {
    return res
      .status(404)
      .json({ message: `No Product Found with Id ${productId}` });
  }

  return res.json({ proudct: foundProduct });
};
