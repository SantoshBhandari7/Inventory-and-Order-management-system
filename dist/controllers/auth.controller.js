"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const apiError_util_1 = require("../utils/apiError.util");
const user_model_1 = __importDefault(require("../models/user.model"));
const bcrypt_util_1 = require("../utils/bcrypt.util");
const jwt_utils_1 = require("../utils/jwt.utils");
const Env_config_1 = require("../config/Env.config");
const register = async (req, res, next) => {
    try {
        const { full_name, email, password, phone, role } = req.body;
        if (!full_name || !email || !phone) {
            throw new apiError_util_1.ApiError("All fields are required", 400);
        }
        const oldUser = await user_model_1.default.findOne({ full_name, email });
        if (oldUser) {
            throw new apiError_util_1.ApiError("user already exists", 409);
        }
        const user = new user_model_1.default({ full_name, email, password, phone, role });
        const hashPassword = await (0, bcrypt_util_1.hash)(password);
        user.password = hashPassword;
        await user.save();
        res.status(201).json({
            message: "user register successfully",
            status: "success",
            success: true,
            data: user,
        });
    }
    catch (error) {
        next(error);
        console.log(error);
    }
};
exports.register = register;
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email) {
            throw new apiError_util_1.ApiError("Email is  required", 400);
        }
        if (!password) {
            throw new apiError_util_1.ApiError("password is required", 400);
        }
        const user = await user_model_1.default.findOne({ email }).select("+password");
        if (!user) {
            throw new apiError_util_1.ApiError("Invalid credentials", 404);
        }
        const passMatch = await (0, bcrypt_util_1.compare)(password, user.password);
        if (!passMatch) {
            throw new apiError_util_1.ApiError("Invalid credentials", 404);
        }
        const access_token = (0, jwt_utils_1.generateJwtToken)({
            _id: user._id,
            full_name: user.full_name,
            email: user.email,
            role: user.role,
        });
        res.cookie("access_token", access_token, {
            httpOnly: Env_config_1.ENV_CONFIG.node_env === "development" ? false : true,
            maxAge: Number(Env_config_1.ENV_CONFIG.cookies_expiry ?? "7") * 24 * 60 * 60 * 1000,
            sameSite: Env_config_1.ENV_CONFIG.node_env === "development" ? "lax" : "none",
            secure: Env_config_1.ENV_CONFIG.node_env === "development" ? false : true,
        });
        res.status(201).json({
            message: "login successful",
            data: {
                data: user,
                access_token,
            },
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
        console.log(error);
    }
};
exports.login = login;
