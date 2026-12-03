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
import { validate } from "../middleware/validator.middleware";
import {
  createProductSchema,
  deleteProductSchema,
  getProductSchema,
  productQuery,
  updateProductSchema,
} from "../validators/product.validator";

const router = express.Router();

router.get("/", validate(productQuery), getAllProducts);

router.get("/:id", validate(getProductSchema), getProductById);

router.post(
  "/",
  authenticate([Role.WHOLESALER, Role.ADMIN]),
  validate(createProductSchema),
  createProduct,
);

router.put(
  "/:id",
  authenticate([Role.WHOLESALER, Role.ADMIN]),
  validate(updateProductSchema),
  updateProduct,
);

router.delete(
  "/:id",
  authenticate([Role.WHOLESALER, Role.ADMIN]),
  validate(deleteProductSchema),
  removeProduct,
);

export default router;
