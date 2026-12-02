import { NextFunction, Request, Response } from "express";
import { Role } from "../@types/enum.types";
import { ApiError } from "../utils/apiError.util";
import { verifyJwtToken } from "../utils/jwt.utils";

export const authenticate = (roles?: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const access_token = req.cookies["access_token"];

      if (!access_token) {
        throw new ApiError("Unauthorized , Access Denied", 401);
      }
      const decoded_data = verifyJwtToken(access_token);

      if (!decoded_data) {
        throw new ApiError("Unauthorized , Access Denied", 401);
      }

      if (decoded_data.exp * 1000 <= Date.now()) {
        throw new ApiError("Unauthorized , access denied", 401);
      }

      if (roles && !roles.includes(decoded_data.role)) {
        throw new ApiError("Unauthorized , Access Denied", 401);
      }

      req.user = {
        _id: decoded_data._id,
        full_name: decoded_data.full_name,
        email: decoded_data.email,
        role: decoded_data.role,
      };

      next();
    } catch (error) {
      next(error);
      console.log(error);
    }
  };
};
