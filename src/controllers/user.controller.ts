import { NextFunction, Request, Response } from "express";
import User from "../models/user.model";
import { ApiError } from "../utils/apiError.util";

export const getAllUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const users = await User.find();

    res.status(200).json({
      message: "users fetched successfully",
      data: users,
      success: true,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select("-password");
    if (!user) {
      throw new ApiError("User not found", 404);
    }

    res.status(200).json({
      message: "user fetched by id",
      data: user,
      success: true,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const { full_name, email, phone, role } = req.body;
    const user = await User.findById(id);

    if (!user) {
      throw new ApiError("User not found", 404);
    }

    if (full_name) user.full_name = full_name;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (role) user.role = role;

    await user.save();

    res.status(200).json({
      message: "user updated successfully",
      data: user,
      success: true,
      status: "success",
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      throw new ApiError("user not found", 404);
    }

    res.status(200).json({
      message: "user deleted successfully",
      data: null,
      status: "success",
      success: true,
    });
  } catch (error) {
    next(error);
  }
};
