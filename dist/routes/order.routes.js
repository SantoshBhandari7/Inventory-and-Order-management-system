"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const order_controller_1 = require("../controllers/order.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const enum_types_1 = require("../@types/enum.types");
const validator_middleware_1 = require("../middleware/validator.middleware");
const order_validator_1 = require("../validators/order.validator");
const router = express_1.default.Router();
router.get("/", (0, auth_middleware_1.authenticate)([enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(order_validator_1.orderQuery), order_controller_1.getAllOrder);
router.get("/my-orders", (0, auth_middleware_1.authenticate)([enum_types_1.Role.CUSTOMER]), (0, validator_middleware_1.validate)(order_validator_1.getOrderSchema), order_controller_1.getMyOrder);
router.get("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(order_validator_1.getOrderSchema), order_controller_1.getOrderById);
router.post("/", (0, auth_middleware_1.authenticate)([enum_types_1.Role.CUSTOMER]), (0, validator_middleware_1.validate)(order_validator_1.createOrderSchema), order_controller_1.createOrder);
router.put("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.CUSTOMER]), (0, validator_middleware_1.validate)(order_validator_1.updateOrderSchema), order_controller_1.updateOrder);
router.delete("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.CUSTOMER]), (0, validator_middleware_1.validate)(order_validator_1.deleteOrderSchema), order_controller_1.deleteOrder);
exports.default = router;
