import jwt from "jsonwebtoken";
import { IJwtDecodedData, IPayload } from "../@types/global.types";
import { ENV_CONFIG } from "../config/Env.config";

export const generateJwtToken = (payload: IPayload) => {
  try {
    return jwt.sign(payload, ENV_CONFIG.jwt_secrete, {
      expiresIn: (ENV_CONFIG.jwt_expires as any) ?? "7d",
    });
  } catch (error) {
    throw error;
  }
};

export const verifyJwtToken = (token: string): IJwtDecodedData => {
  return jwt.verify(token, ENV_CONFIG.jwt_secrete) as IJwtDecodedData;
};
