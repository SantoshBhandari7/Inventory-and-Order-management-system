import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/apiError.util";
import User from "../models/user.model";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { full_name, email, password, phone, role } = req.body;
    if (!full_name || !email || !phone) {
      throw new ApiError("All fields are required", 400);
    }

    const oldUser = await User.findOne({ full_name, email });
    if (oldUser) {
      throw new ApiError("user already exists", 409);
    }

    const user = new User({ full_name, email, password, phone, role });

    res.status(201).json({
      message: "user register successfully",
      status: "success",
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
    console.log(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;
    if (!email) {
      throw new ApiError("Email is  required", 400);
    }
    if (!password) {
      throw new ApiError("password is required", 400);
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      throw new ApiError("Invalid credentials", 404);
    }

    res.status(201).json({
      message: "login successful",
      data: user,
      success: true,
      status: "success",
    });
  } catch (error) {
    next(error);
    console.log(error);
  }
};
