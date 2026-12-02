import { NextFunction, Request, Response } from "express";
import { Role } from "../@types/enum.types";

export const authenticate = (roles?: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
    } catch (error) {
      next(error);
      console.log(error);
    }
  };
};
