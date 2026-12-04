"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const Env_config_1 = require("../config/Env.config");
const errorHandler = (error, req, res, next) => {
    const statusCode = error?.statusCode ?? 500;
    const message = error?.message ?? "Internal server error";
    const success = error?.success ?? false;
    const status = error?.status ?? "error";
    res.status(statusCode).json({
        message,
        status,
        success,
        data: null,
        stack: Env_config_1.ENV_CONFIG.node_env === "development" ? error?.stack : null,
    });
};
exports.errorHandler = errorHandler;
