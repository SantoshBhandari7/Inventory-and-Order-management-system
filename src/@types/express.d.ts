declare global {
  namespace Express {
    interface Request {
      user: Omit<IPayload, "iat" | "exp">;
    }
  }
}

export {};
