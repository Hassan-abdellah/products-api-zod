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
    .trim()
    .toLowerCase()
    .regex(/^[A-Za-z\s]+$/, { error: "Must Be Letters only" })
    .optional(),
  title: z
    .string("Must be String")
    .trim()
    .toLowerCase()
    .regex(/^[A-Za-z\s]+$/, { error: "Must Be Letters only" })
    .optional(),
  minPrice: z.coerce.number().int({ error: "Must Be an Integer" }).optional(),
  maxPrice: z.coerce.number().int({ error: "Must Be an Integer" }).optional(),
  rating: z.coerce.number().int({ error: "Must Be an Integer" }).optional(),

  tag: z
    .string("Must be String")
    .trim()
    .toLowerCase()
    .regex(/^[A-Za-z\s]+$/, { error: "Must Be Letters only" })
    .optional(),

  sort_by: z
    .enum(["id", "price", "rating"], {
      error: "Must be id or price or rating",
    })
    .optional()
    .default("id"),

  sort_type: z
    .enum(["desc", "Desc", "asc", "Asc"], { error: "Must be desc or asc" })
    .optional()
    .default("desc"),
});

type ProductsParamsType = z.infer<typeof ProductsParamsSchema>;

// all products
export const getAllProducts = (
  req: Request<any, any, any, ProductsParamsType, Record<string, any>>,
  res: Response,
) => {
  const queries: ProductsParamsType = req.query;

  //validate the queries
  const results = ProductsParamsSchema.safeParse(queries);

  //if parse failed
  if (!results.success) {
    // @ts-expect-error
    const issues: ZodIssueType[] = results.error?.issues;

    const errors = issues
      .map((issue) => `${issue.path[0]}: ${issue.message}`)
      .join(" , ");

    return res.status(400).json({ message: errors });
  }

  //return if not valid
  const queryData = results.data;

  // extract needed query params
  const queryCategory = queryData.category;
  const queryTitle = queryData.title;
  const queryMinPrice = queryData.minPrice;
  const queryMaxPrice = queryData.maxPrice;
  const queryRating = queryData.rating;
  const queryTag = queryData.tag;
  const querySortBy = queryData.sort_by;
  const querySortType = queryData.sort_type;

  let filteredProducts = [...products];

  // Filter by category
  if (queryCategory) {
    filteredProducts = filteredProducts.filter((product) =>
      product.category.toLowerCase().includes(queryCategory),
    );
  }
  // filter by title
  if (queryTitle) {
    filteredProducts = filteredProducts.filter((product) =>
      product.title.toLowerCase().includes(queryTitle),
    );
  }
  // filter by min price
  if (queryMinPrice) {
    filteredProducts = filteredProducts.filter(
      (product) => product.price >= queryMinPrice,
    );
  }
  // filter by max price
  if (queryMaxPrice) {
    filteredProducts = filteredProducts.filter(
      (product) => product.price <= queryMaxPrice,
    );
  }
  // filter by rating
  if (queryRating) {
    filteredProducts = filteredProducts.filter(
      (product) => product.rating >= queryRating,
    );
  }
  // filter by tag
  if (queryTag) {
    filteredProducts = filteredProducts.filter((product) =>
      product.tags.includes(queryTag),
    );
  }

  const sortedProducst = filteredProducts.sort((a, b) =>
    querySortType === "Desc".toLowerCase()
      ? b[querySortBy] - a[querySortBy]
      : a[querySortBy] - b[querySortBy],
  );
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
