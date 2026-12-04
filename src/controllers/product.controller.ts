import { NextFunction, Request, Response } from "express";
import Product from "../models/product.model";
import { ApiError } from "../utils/apiError.util";
import User from "../models/user.model";

export const getAllProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      message: "All products are fetched",
      data: products,
      status: "success",
      success: true,
    });
  } catch (error) {
    next(error);
    console.log(error);
  }
};

export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      throw new ApiError("Product is not found", 404);
    }

    res.status(200).json({
      message: "product fetch",
      data: product,
      success: true,
      status: "success",
    });
  } catch (error) {
    next(error);
    console.log(error);
  }
};

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, description, price, stock, wholesaler } = req.body;
   

    const wholesalerId = await User.findOne({ _id: wholesaler });
    if (!wholesalerId) {
      throw new ApiError("wholesaler is required", 400);
    }

    const product = new Product({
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
  } catch (error) {
    next(error);
    console.log(error);
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { name, description, price, stock } = req.body;

    const product = await Product.findById(id);
    if (!product) {
      throw new ApiError("product is not found", 404);
    }

    if (name) product.name = name;
    if (description) product.description = description;
    if (price) product.price = price;
    if (stock) product.stock = stock;

    await product.save();

    res.status(200).json({
      message: "Product updated successfully",
      data: product,
      status: "success",
      success: true,
    });
  } catch (error) {
    next(error);
  }
};

export const removeProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      throw new ApiError("product not found", 404);
    }
    res.status(200).json({
      message: "product deleted successfully",
      data: null,
      status: "success",
      success: true,
    });
  } catch (error) {
    next(error);
  }
};
