import mongoose from "mongoose";
import z from "zod";
import { Status } from "../@types/enum.types";

export const createOrderSchema = z.object({
  body: z.object({
    customer: z.string({
      error: (issue) =>
        issue.input === null ? "user is required" : "user must be string",
    }),
    wholesaler: z.string({
      error: (issue) =>
        issue.input === null
          ? "wholesaler is required"
          : "wholesaler must be number",
    }),
    products: z.array(
      z.object({
        product: z.string({
          error: (issue) =>
            issue.input === null
              ? "product is required"
              : "product must be required",
        }),
        price: z.coerce.number({
          error: (issue) =>
            issue.input === null ? "price is required" : "price must be number",
        }),
        quantity: z.coerce.number({
          error: (issue) =>
            issue.input === null
              ? "quantity is required"
              : "quantity must be number",
        }),
      }),
    ),
    totalAmount: z.coerce.number({
      error: (issue) =>
        issue.input === null
          ? "total amount is required"
          : "total amount must be number",
    }),
  }),
  params: z.object({}).default({}),
  query: z.object({}).default({}),
});

export const updateOrderSchema = z.object({
  body: z.object({
    customer: z.string({
      error: "customer must be string",
    }),
    wholesaler: z.string({
      error: "wholesaler must be string",
    }),
    product: z.array(
      z.object({
        product: z.string({
          error: "product must be string",
        }),
        quantity: z.coerce.number({
          error: "quantity must be number",
        }),
        price: z.coerce.number({
          error: "price must be number",
        }),
      }),
    ),
    totalAmount: z.coerce.number({
      error: "total amount must be number",
    }),
    status: z.enum(Status, {
      error: "Invalid Status",
    }),
  }),
});

export const deleteOrderSchema = z.object({
  params: z.object({
    id: z
      .string()
      .refine((id) => mongoose.Types.ObjectId.isValid(id), "Invalid id"),
  }),
});

export const getOrderSchema = z.object({
  params: z.object({
    id: z
      .string()
      .refine((id) => mongoose.Types.ObjectId.isValid(id), "Invalid id"),
  }),
});

export const orderQuery = z.object({
  query: z.object({
    query: z.string().optional(),
    order: z.enum(["DESC", "ASC"]).default("DESC"),
    sortBy: z.string().default("createdAt"),
  }),
});
