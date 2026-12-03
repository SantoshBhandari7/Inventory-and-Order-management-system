import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  removeProduct,
  updateProduct,
} from "../controllers/product.controller";
import { authenticate } from "../middleware/auth.middleware";
import { Role } from "../@types/enum.types";

const router = express.Router();

router.get("/", getAllProducts);

router.get("/:id", getProductById);

router.post("/", authenticate([Role.WHOLESALER, Role.ADMIN]), createProduct);

router.put("/:id", authenticate([Role.WHOLESALER, Role.ADMIN]), updateProduct);

router.delete(
  "/:id",
  authenticate([Role.WHOLESALER, Role.ADMIN]),
  removeProduct,
);

export default router;
