import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/apiError.util";
import User from "../models/user.model";
import { compare, hash } from "../utils/bcrypt.util";
import { generateJwtToken } from "../utils/jwt.utils";
import { ENV_CONFIG } from "../config/Env.config";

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
    const hashPassword = await hash(password);
    user.password = hashPassword;

    await user.save();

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

    const passMatch = await compare(password, user.password);
    if (!passMatch) {
      throw new ApiError("Invalid credentials", 404);
    }

    const access_token = generateJwtToken({
      _id: user._id,
      full_name: user.full_name,
      email: user.email,
      role: user.role,
    });

    res.cookie("access_token", access_token, {
      httpOnly: ENV_CONFIG.node_env === "development" ? false : true,
      maxAge: Number(ENV_CONFIG.cookies_expiry ?? "7") * 24 * 60 * 60 * 1000,
      sameSite: ENV_CONFIG.node_env === "development" ? "lax" : "none",
      secure: ENV_CONFIG.node_env === "development" ? false : true,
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
  } catch (error) {
    next(error);
    console.log(error);
  }
};
