"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderQuery = exports.getOrderSchema = exports.deleteOrderSchema = exports.updateOrderSchema = exports.createOrderSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const zod_1 = __importDefault(require("zod"));
const enum_types_1 = require("../@types/enum.types");
exports.createOrderSchema = zod_1.default.object({
    body: zod_1.default.object({
        product: zod_1.default.string({
            error: "Product ID is required",
        }),
        quantity: zod_1.default.coerce
            .number({
            error: "Quantity must be greater than zero",
        })
            .int()
            .positive(),
    }),
});
exports.updateOrderSchema = zod_1.default.object({
    body: zod_1.default.object({
        customer: zod_1.default.string({
            error: "customer must be string",
        }),
        wholesaler: zod_1.default.string({
            error: "wholesaler must be string",
        }),
        products: zod_1.default.array(zod_1.default.object({
            product: zod_1.default.string({
                error: "product must be string",
            }),
            quantity: zod_1.default.coerce.number({
                error: "quantity must be number",
            }),
            price: zod_1.default.coerce.number({
                error: "price must be number",
            }),
        })),
        totalAmount: zod_1.default.coerce.number({
            error: "total amount must be number",
        }),
        status: zod_1.default.enum(enum_types_1.Status, {
            error: "Invalid Status",
        }),
    }),
});
exports.deleteOrderSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "Invalid id"),
    }),
});
exports.getOrderSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "Invalid id"),
    }),
});
exports.orderQuery = zod_1.default.object({
    query: zod_1.default.object({
        query: zod_1.default.string().optional(),
        order: zod_1.default.enum(["DESC", "ASC"]).default("DESC"),
        sortBy: zod_1.default.string().default("createdAt"),
    }),
});
