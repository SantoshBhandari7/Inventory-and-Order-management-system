"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ENV_CONFIG = void 0;
require("dotenv/config");
exports.ENV_CONFIG = {
    port: process.env.PORT,
    node_env: process.env.NODE_ENV,
    db_uri: process.env.DB_URI,
    cookies_expiry: process.env.COOKIES_EXPIRY,
    jwt_secrete: process.env.JWT_SECRETE,
    jwt_expires: process.env.JWT_EXPIRES,
};
