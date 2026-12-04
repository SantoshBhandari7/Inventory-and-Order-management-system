"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteOrder = exports.updateOrder = exports.createOrder = exports.getMyOrder = exports.getOrderById = exports.getAllOrder = void 0;
const order_model_1 = __importDefault(require("../models/order.model"));
const apiError_util_1 = require("../utils/apiError.util");
const product_model_1 = __importDefault(require("../models/product.model"));
const enum_types_1 = require("../@types/enum.types");
const getAllOrder = async (req, res, next) => {
    try {
        const orders = await order_model_1.default.find();
        res.status(200).json({
            message: "All orders fetched",
            data: orders,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllOrder = getAllOrder;
const getOrderById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const order = await order_model_1.default.findById(id);
        if (!order) {
            throw new apiError_util_1.ApiError("Order not found", 404);
        }
        res.status(200).json({
            message: "order fetched",
            data: order,
            success: true,
            status: "Success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getOrderById = getOrderById;
const getMyOrder = async (req, res, next) => {
    try {
        const order = await order_model_1.default.find({ customer: req.user?.id }).populate("product", "name price");
        res.status(200).json({
            message: "get all orders",
            data: order,
            success: true,
            status: "Success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getMyOrder = getMyOrder;
const createOrder = async (req, res, next) => {
    try {
        const { product, quantity } = req.body;
        const customer = req.user?._id;
        const productData = await product_model_1.default.findById(product);
        // const customerId = await User.findOne({ _id: customer });
        // if (!customerId) {
        //   throw new ApiError("customer id is not found", 404);
        // }
        // const wholesalerId = await User.findOne({ _id: wholesaler });
        // if (!wholesalerId) {
        //   throw new ApiError("wholesaler id is not found", 404);
        // }
        if (!productData) {
            throw new apiError_util_1.ApiError("product not found", 404);
        }
        if (quantity <= 0) {
            throw new apiError_util_1.ApiError("no quantity available", 404);
        }
        if (productData.stock < quantity) {
            throw new apiError_util_1.ApiError("Insufficient stock ", 400);
        }
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
        const existingOrder = await order_model_1.default.findOne({
            customer: req.user?._id,
            product,
            quantity,
            createdAt: { $gte: fiveMinutesAgo },
        });
        if (!existingOrder) {
            throw new apiError_util_1.ApiError("your order is already placed. please try again after 5 minutes", 404);
        }
        const totalAmount = productData.price * quantity;
        productData.stock -= quantity;
        await productData.save();
        const order = new order_model_1.default({
            customer,
            wholesaler: productData.wholesaler,
            products: [
                {
                    product: productData,
                    quantity,
                    price: productData.price,
                },
            ],
            totalAmount,
        });
        await order.save();
        res.status(201).json({
            message: "create order successfully",
            data: order,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createOrder = createOrder;
const updateOrder = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;
        const order = await order_model_1.default.findOne({
            _id: id,
            customer: req.user?.id,
        });
        if (!order) {
            throw new apiError_util_1.ApiError("Order not found", 404);
        }
        if (order.status == enum_types_1.Status.PENDING) {
            throw new apiError_util_1.ApiError("only pending orders can be change", 400);
        }
        if (quantity <= 0) {
            throw new apiError_util_1.ApiError("Invalid quantity", 400);
        }
        const orderProduct = order.products[0];
        const product = await product_model_1.default.findById(orderProduct.product);
        if (!product) {
            throw new apiError_util_1.ApiError("product not found", 404);
        }
        const oldQuantity = orderProduct.quantity;
        const quantityDifference = quantity - oldQuantity;
        if (quantityDifference > product.stock) {
            throw new apiError_util_1.ApiError("Insufficient stock", 400);
        }
        product.stock -= quantityDifference;
        await product.save();
        orderProduct.quantity = quantity;
        order.totalAmount = product.price * quantity;
        await order.save();
        res.status(200).json({
            message: "order updated success",
            data: order,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateOrder = updateOrder;
const deleteOrder = async (req, res, next) => {
    try {
        const { id } = req.params;
        const order = await order_model_1.default.findOne({
            _id: id,
            customer: req.user?.id,
        });
        if (!order) {
            throw new apiError_util_1.ApiError("order not found", 404);
        }
        if (order.status !== enum_types_1.Status.PENDING) {
            throw new apiError_util_1.ApiError("Only pending orders can be deleted", 404);
        }
        for (const item of order.products) {
            const product = await product_model_1.default.findById(item.product);
            if (product) {
                product.stock += item.quantity;
                await product.save();
            }
        }
        await order_model_1.default.findByIdAndDelete(id);
        res.status(200).json({
            message: "order deleted successfully",
            data: null,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteOrder = deleteOrder;
