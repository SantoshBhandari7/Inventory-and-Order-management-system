import cookieParser from "cookie-parser";
import express, { NextFunction, Request, Response } from "express";
import { errorHandler } from "./middleware/errorhandler.middleware";
import authRoutes from "./routes/auth.routes";
import productRoutes from "./routes/product.routes";
import orderRoutes from "./routes/order.routes";
import userRoutes from "./routes/user.routes";
import cors from "cors";
import { ENV_CONFIG } from "./config/Env.config";
const app = express();

const allowedOrigins = ENV_CONFIG.allowedOrigins.split(",") ?? [];
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());

app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({
    message: "Server is running",
    success: true,
    status: "success",
    data: null,
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/users", userRoutes);

app.use((req, res, next) => {
  const error: any = new Error(`cannot get ${req.method} on ${req.path}`);
  error.statusCode = 404;
  ((error.status = "false"), next(error));
});

app.use(errorHandler);

export default app;
