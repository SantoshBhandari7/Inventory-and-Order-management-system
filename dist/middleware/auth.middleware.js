"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const apiError_util_1 = require("../utils/apiError.util");
const jwt_utils_1 = require("../utils/jwt.utils");
const authenticate = (roles) => {
    return async (req, res, next) => {
        try {
            const access_token = req.cookies["access_token"];
            if (!access_token) {
                throw new apiError_util_1.ApiError("Unauthorized , Access Denied", 401);
            }
            const decoded_data = (0, jwt_utils_1.verifyJwtToken)(access_token);
            if (!decoded_data) {
                throw new apiError_util_1.ApiError("Unauthorized , Access Denied", 401);
            }
            if (decoded_data.exp * 1000 <= Date.now()) {
                throw new apiError_util_1.ApiError("Unauthorized , access denied", 401);
            }
            if (roles && !roles.includes(decoded_data.role)) {
                throw new apiError_util_1.ApiError("Unauthorized , Access Denied", 401);
            }
            req.user = {
                _id: decoded_data._id,
                full_name: decoded_data.full_name,
                email: decoded_data.email,
                role: decoded_data.role,
            };
            next();
        }
        catch (error) {
            next(error);
            console.log(error);
        }
    };
};
exports.authenticate = authenticate;
