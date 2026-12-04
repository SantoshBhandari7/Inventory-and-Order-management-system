"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const enum_types_1 = require("../@types/enum.types");
exports.userSchema = new mongoose_1.default.Schema({
    full_name: {
        type: String,
        required: [true, "fullname is required"],
    },
    email: {
        type: String,
        required: [true, "email is required"],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "password us required"],
    },
    phone: {
        type: Number,
        required: true,
    },
    role: {
        type: String,
        enum: Object.values(enum_types_1.Role),
        default: enum_types_1.Role.CUSTOMER,
    },
}, { timestamps: true });
const User = mongoose_1.default.model("user", exports.userSchema);
exports.default = User;
