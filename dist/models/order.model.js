"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const enum_types_1 = require("../@types/enum.types");
const orderSchema = new mongoose_1.default.Schema({
    customer: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "user",
        required: true,
    },
    wholesaler: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "user",
        required: true,
    },
    products: [
        {
            product: {
                type: mongoose_1.default.Types.ObjectId,
                ref: "product",
                required: true,
            },
            quantity: {
                type: Number,
                required: true,
                min: 1,
            },
            price: {
                type: Number,
                required: true,
            },
        },
    ],
    totalAmount: {
        type: Number,
        required: true,
        default: 0,
    },
    status: {
        type: String,
        //   enum: [
        //     "PENDING",
        //     "CONFIRMED",
        //     "PROCESSING",
        //     "SHIPPED",
        //     "DELIVERED",
        //     "CANCELLED",
        //   ],
        //   default:"PENDING"
        enum: Object.values(enum_types_1.Status),
        default: enum_types_1.Status.PENDING,
    },
}, { timestamps: true });
const Order = mongoose_1.default.model("order", orderSchema);
exports.default = Order;
