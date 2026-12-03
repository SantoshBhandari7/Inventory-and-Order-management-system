import express from "express";
import {
  createOrder,
  deleteOrder,
  getAllOrder,
  getMyOrder,
  getOrderById,
  updateOrder,
} from "../controllers/order.controller";
import { authenticate } from "../middleware/auth.middleware";
import { Role } from "../@types/enum.types";
import { validate } from "../middleware/validator.middleware";
import {
  createOrderSchema,
  deleteOrderSchema,
  getOrderSchema,
  orderQuery,
  updateOrderSchema,
} from "../validators/order.validator";

const router = express.Router();

router.get("/", authenticate([Role.ADMIN]), validate(orderQuery), getAllOrder);

router.get(
  "/my-orders",
  authenticate([Role.CUSTOMER]),
  validate(getOrderSchema),
  getMyOrder,
);

router.get(
  "/:id",
  authenticate([Role.ADMIN]),
  validate(getOrderSchema),
  getOrderById,
);

router.post(
  "/",
  authenticate([Role.CUSTOMER]),
  validate(createOrderSchema),
  createOrder,
);

router.put(
  "/:id",
  authenticate([Role.CUSTOMER]),
  validate(updateOrderSchema),
  updateOrder,
);

router.delete(
  "/:id",
  authenticate([Role.CUSTOMER]),
  validate(deleteOrderSchema),
  deleteOrder,
);

export default router;
