import mongoose from "mongoose";
import z from "zod";

export const createProductSchema = z.object({
  body: z.object({
    name: z.string({
      error: (issue) =>
        issue.input === null ? "name is required" : "name must be string",
    }),
    description: z
      .string({
        error: (issue) =>
          issue.input === null
            ? "description is required"
            : "description must be string",
      })
      .min(3, "description must be 3 character long")
      .max(100, "description should not exceed than 100 character"),
    price: z.coerce
      .number({
        error: (issue) =>
          issue.input === null ? "price is required" : "price must be number",
      })
      .min(0)
      .positive("price must be greater than 0"),

    stock: z.coerce
      .number({
        error: (issue) =>
          issue.input === null ? "stock is required" : "stock must be number",
      })
      .min(0)
      .int("stock must be integer"),

    wholesaler: z.string({
      error: (issue) =>
        issue.input === null
          ? "wholesaler is required"
          : "wholesaler must be string",
    }),
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({}),
});

export const updateProductSchema = z.object({
  body: z.object({
    name: z.string({
      error: "name must be string",
    }),
    description: z
      .string({
        error: "description must be string",
      })
      .min(25, "description must be 25 characters along")
      .max(500, "description must not exceed 500 characters")
      .optional(),

    price: z.coerce.number({
      error: "price must be number",
    }),
    stock: z.coerce.number({
      error: "stock must be number",
    }),
    wholesaler: z.string({
      error: "wholesaler must be number",
    }),
  }),
});

export const deleteProductSchema = z.object({
  params: z.object({
    id: z
      .string()
      .refine((id) => mongoose.Types.ObjectId.isValid(id), "Invalid id"),
  }),
});

export const getProductSchema = z.object({
  params: z.object({
    id: z
      .string()
      .refine((id) => mongoose.Types.ObjectId.isValid(id), "Invalid id"),
  }),
});

export const productQuery = z.object({
  query: z.object({
    query: z.string().optional(),
    order: z.enum(["DESC", "ASC"]).default("DESC"),
    sortBy: z.string().default("createdAt"),
  }),
});
