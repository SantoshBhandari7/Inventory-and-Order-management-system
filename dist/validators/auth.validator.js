"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.registerSchema = zod_1.default.object({
    body: zod_1.default.object({
        full_name: zod_1.default
            .string({
            error: (issue) => issue.input === null
                ? "full name is required"
                : "full name must be string",
        })
            .min(4, "full name must be 3 long character long")
            .max(100, "full name should not exceed than 100 character"),
        email: zod_1.default.email({
            error: (issue) => issue.input === undefined
                ? "email is required"
                : "Invalid email format",
        }),
        password: zod_1.default
            .string({
            error: (issue) => issue.input === null
                ? "password is required"
                : "password must be string",
        })
            .min(8, "password should contain at least 8 character")
            .max(100, "password should not exceed than 100 character long"),
        phone: zod_1.default.coerce.number({
            error: (issue) => issue.input === null ? "phone is required" : "phone must be number",
        }),
    }),
    params: zod_1.default.object({}).default({}),
    query: zod_1.default.object({}).default({}),
});
exports.loginSchema = zod_1.default.object({
    body: zod_1.default.object({
        email: zod_1.default.email({
            error: (issue) => issue.input === undefined ? "email is required" : "Invalid Credentials",
        }),
        password: zod_1.default.string({
            error: (issue) => issue.input === null ? "password is required" : "Invalid Credentials ",
        }),
    }),
});
