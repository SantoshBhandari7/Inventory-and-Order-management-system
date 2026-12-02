import { NextFunction, Request, Response } from "express";

export const register = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { full_name, email, phone, role } = req.body;
    if (!full_name || !email || !phone) {
    }
  } catch (error) {
    next(error);
    console.log(error);
  }
};
