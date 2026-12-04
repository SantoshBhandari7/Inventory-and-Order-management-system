"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getAllUsers = void 0;
const user_model_1 = __importDefault(require("../models/user.model"));
const apiError_util_1 = require("../utils/apiError.util");
const getAllUsers = async (req, res, next) => {
    try {
        const users = await user_model_1.default.find();
        res.status(200).json({
            message: "users fetched successfully",
            data: users,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllUsers = getAllUsers;
const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await user_model_1.default.findById(id).select("-password");
        if (!user) {
            throw new apiError_util_1.ApiError("User not found", 404);
        }
        res.status(200).json({
            message: "user fetched by id",
            data: user,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getUserById = getUserById;
const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { full_name, email, phone, role } = req.body;
        const user = await user_model_1.default.findById(id);
        if (!user) {
            throw new apiError_util_1.ApiError("User not found", 404);
        }
        if (full_name)
            user.full_name = full_name;
        if (email)
            user.email = email;
        if (phone)
            user.phone = phone;
        if (role)
            user.role = role;
        await user.save();
        res.status(200).json({
            message: "user updated successfully",
            data: user,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await user_model_1.default.findByIdAndDelete(id);
        if (!user) {
            throw new apiError_util_1.ApiError("user not found", 404);
        }
        res.status(200).json({
            message: "user deleted successfully",
            data: null,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteUser = deleteUser;
