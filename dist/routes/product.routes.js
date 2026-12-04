"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const product_controller_1 = require("../controllers/product.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const enum_types_1 = require("../@types/enum.types");
const validator_middleware_1 = require("../middleware/validator.middleware");
const product_validator_1 = require("../validators/product.validator");
const router = express_1.default.Router();
router.get("/", (0, validator_middleware_1.validate)(product_validator_1.productQuery), product_controller_1.getAllProducts);
router.get("/:id", (0, validator_middleware_1.validate)(product_validator_1.getProductSchema), product_controller_1.getProductById);
router.post("/", (0, auth_middleware_1.authenticate)([enum_types_1.Role.WHOLESALER, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(product_validator_1.createProductSchema), product_controller_1.createProduct);
router.put("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.WHOLESALER, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(product_validator_1.updateProductSchema), product_controller_1.updateProduct);
router.delete("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.WHOLESALER, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(product_validator_1.deleteProductSchema), product_controller_1.removeProduct);
exports.default = router;
