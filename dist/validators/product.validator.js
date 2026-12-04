"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.productQuery = exports.getProductSchema = exports.deleteProductSchema = exports.updateProductSchema = exports.createProductSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const zod_1 = __importDefault(require("zod"));
exports.createProductSchema = zod_1.default.object({
    body: zod_1.default.object({
        name: zod_1.default.string({
            error: (issue) => issue.input === null ? "name is required" : "name must be string",
        }),
        description: zod_1.default
            .string({
            error: (issue) => issue.input === null
                ? "description is required"
                : "description must be string",
        })
            .min(3, "description must be 3 character long")
            .max(100, "description should not exceed than 100 character"),
        price: zod_1.default.coerce
            .number({
            error: (issue) => issue.input === null ? "price is required" : "price must be number",
        })
            .min(0)
            .positive("price must be greater than 0"),
        stock: zod_1.default.coerce
            .number({
            error: (issue) => issue.input === null ? "stock is required" : "stock must be number",
        })
            .min(0)
            .int("stock must be integer"),
        wholesaler: zod_1.default.string({
            error: (issue) => issue.input === null
                ? "wholesaler is required"
                : "wholesaler must be string",
        }),
    }),
    params: zod_1.default.object({}).default({}),
    query: zod_1.default.object({}).default({}),
});
exports.updateProductSchema = zod_1.default.object({
    body: zod_1.default.object({
        name: zod_1.default.string({
            error: "name must be string",
        }),
        description: zod_1.default
            .string({
            error: "description must be string",
        })
            .min(25, "description must be 25 characters along")
            .max(500, "description must not exceed 500 characters")
            .optional(),
        price: zod_1.default.coerce.number({
            error: "price must be number",
        }),
        stock: zod_1.default.coerce.number({
            error: "stock must be number",
        }),
        wholesaler: zod_1.default.string({
            error: "wholesaler must be number",
        }),
    }),
});
exports.deleteProductSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "Invalid id"),
    }),
});
exports.getProductSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "Invalid id"),
    }),
});
exports.productQuery = zod_1.default.object({
    query: zod_1.default.object({
        query: zod_1.default.string().optional(),
        order: zod_1.default.enum(["DESC", "ASC"]).default("DESC"),
        sortBy: zod_1.default.string().default("createdAt"),
    }),
});
