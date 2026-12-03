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

const router = express.Router();

router.get("/", authenticate([Role.ADMIN]), getAllOrder);

router.get("/my-orders", authenticate([Role.CUSTOMER]), getMyOrder);

router.get("/:id", authenticate([Role.ADMIN]), getOrderById);

router.post("/", authenticate([Role.CUSTOMER]), createOrder);

router.put("/:id", authenticate([Role.CUSTOMER]), updateOrder);

router.delete("/:id", authenticate([Role.CUSTOMER]), deleteOrder);

export default router;
