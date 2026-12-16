import z from "zod";

export interface ZodIssueType {
  path: string[];
  message: string;
}
export const SingleProductSchema = z.object({
  id: z.coerce.number(),
});

export type SingleProductParamType = z.infer<typeof SingleProductSchema>;

export const ProductsParamsSchema = z.object({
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

export type ProductsParamsType = z.infer<typeof ProductsParamsSchema>;
