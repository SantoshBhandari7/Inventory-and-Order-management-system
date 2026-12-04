"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express_1 = __importDefault(require("express"));
const errorhandler_middleware_1 = require("./middleware/errorhandler.middleware");
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const product_routes_1 = __importDefault(require("./routes/product.routes"));
const order_routes_1 = __importDefault(require("./routes/order.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const app = (0, express_1.default)();
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.json());
app.get("/", (req, res, next) => {
    res.status(200).json({
        message: "Server is running",
        success: true,
        status: "success",
        data: null,
    });
});
app.use("/api/v1/auth", auth_routes_1.default);
app.use("/api/v1/products", product_routes_1.default);
app.use("/api/v1/orders", order_routes_1.default);
app.use("/api/v1/users", user_routes_1.default);
app.use((req, res, next) => {
    const error = new Error(`cannot get ${req.method} on ${req.path}`);
    error.statusCode = 404;
    ((error.status = "false"), next(error));
});
app.use(errorhandler_middleware_1.errorHandler);
exports.default = app;
