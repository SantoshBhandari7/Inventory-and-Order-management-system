"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeProduct = exports.updateProduct = exports.createProduct = exports.getProductById = exports.getAllProducts = void 0;
const product_model_1 = __importDefault(require("../models/product.model"));
const apiError_util_1 = require("../utils/apiError.util");
const user_model_1 = __importDefault(require("../models/user.model"));
const getAllProducts = async (req, res, next) => {
    try {
        const products = await product_model_1.default.find();
        res.status(200).json({
            message: "All products are fetched",
            data: products,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        next(error);
        console.log(error);
    }
};
exports.getAllProducts = getAllProducts;
const getProductById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await product_model_1.default.findById(id);
        if (!product) {
            throw new apiError_util_1.ApiError("Product is not found", 404);
        }
        res.status(200).json({
            message: "product fetch",
            data: product,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
        console.log(error);
    }
};
exports.getProductById = getProductById;
const createProduct = async (req, res, next) => {
    try {
        const { name, description, price, stock, wholesaler } = req.body;
        const wholesalerId = await user_model_1.default.findOne({ _id: wholesaler });
        if (!wholesalerId) {
            throw new apiError_util_1.ApiError("wholesaler is required", 400);
        }
        const product = new product_model_1.default({
            name,
            description,
            price,
            stock,
            wholesaler: wholesalerId._id,
        });
        await product.save();
        res.status(201).json({
            message: "Product create successfully",
            data: product,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
        console.log(error);
    }
};
exports.createProduct = createProduct;
const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, description, price, stock } = req.body;
        const product = await product_model_1.default.findById(id);
        if (!product) {
            throw new apiError_util_1.ApiError("product is not found", 404);
        }
        if (name)
            product.name = name;
        if (description)
            product.description = description;
        if (price)
            product.price = price;
        if (stock)
            product.stock = stock;
        await product.save();
        res.status(200).json({
            message: "Product updated successfully",
            data: product,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateProduct = updateProduct;
const removeProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await product_model_1.default.findByIdAndDelete(id);
        if (!product) {
            throw new apiError_util_1.ApiError("product not found", 404);
        }
        res.status(200).json({
            message: "product deleted successfully",
            data: null,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.removeProduct = removeProduct;
