import { NextFunction, Request, Response } from "express";
import Order from "../models/order.model";
import { ApiError } from "../utils/apiError.util";
import Product from "../models/product.model";
import { Status } from "../@types/enum.types";
import User from "../models/user.model";

export const getAllOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const orders = await Order.find();

    res.status(200).json({
      message: "All orders fetched",
      data: orders,
      success: true,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);

    if (!order) {
      throw new ApiError("Order not found", 404);
    }
    res.status(200).json({
      message: "order fetched",
      data: order,
      success: true,
      status: "Success",
    });
  } catch (error) {
    next(error);
  }
};

export const getMyOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const order = await Order.find({ customer: req.user?.id }).populate(
      "product",
      "name price",
    );

    res.status(200).json({
      message: "get all orders",
      data: order,
      success: true,
      status: "Success",
    });
  } catch (error) {
    next(error);
  }
};

export const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { product, quantity } = req.body;
    const customer = req.user?._id;

    const productData = await Product.findById(product);

    // const customerId = await User.findOne({ _id: customer });
    // if (!customerId) {
    //   throw new ApiError("customer id is not found", 404);
    // }

    // const wholesalerId = await User.findOne({ _id: wholesaler });
    // if (!wholesalerId) {
    //   throw new ApiError("wholesaler id is not found", 404);
    // }

    if (!productData) {
      throw new ApiError("product not found", 404);
    }

    if (quantity <= 0) {
      throw new ApiError("no quantity available", 404);
    }

    if (productData.stock < quantity) {
      throw new ApiError("Insufficient stock ", 400);
    }

    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

    const existingOrder = await Order.findOne({
      customer: req.user?._id,
      product,
      quantity,
      createdAt: { $gte: fiveMinutesAgo },
    });

    if (!existingOrder) {
      throw new ApiError(
        "your order is already placed. please try again after 5 minutes",
        404,
      );
    }

    const totalAmount = productData.price * quantity;
    productData.stock -= quantity;
    await productData.save();

    const order = new Order({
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
  } catch (error) {
    next(error);
  }
};

export const updateOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    const order = await Order.findOne({
      _id: id,
      customer: req.user?.id,
    });

    if (!order) {
      throw new ApiError("Order not found", 404);
    }

    if (order.status! == Status.PENDING) {
      throw new ApiError("only pending orders can be change", 400);
    }

    if (quantity <= 0) {
      throw new ApiError("Invalid quantity", 400);
    }

    const orderProduct = order.products[0];

    const product = await Product.findById(orderProduct.product);

    if (!product) {
      throw new ApiError("product not found", 404);
    }

    const oldQuantity = orderProduct.quantity;
    const quantityDifference = quantity - oldQuantity;

    if (quantityDifference > product.stock) {
      throw new ApiError("Insufficient stock", 400);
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
  } catch (error) {
    next(error);
  }
};

export const deleteOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const order = await Order.findOne({
      _id: id,
      customer: req.user?.id,
    });
    if (!order) {
      throw new ApiError("order not found", 404);
    }
    if (order.status !== Status.PENDING) {
      throw new ApiError("Only pending orders can be deleted", 404);
    }

    for (const item of order.products) {
      const product = await Product.findById(item.product);

      if (product) {
        product.stock += item.quantity;
        await product.save();
      }
    }
    await Order.findByIdAndDelete(id);

    res.status(200).json({
      message: "order deleted successfully",
      data: null,
      status: "success",
      success: true,
    });
  } catch (error) {
    next(error);
  }
};
