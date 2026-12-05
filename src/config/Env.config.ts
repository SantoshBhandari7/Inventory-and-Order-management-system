import "dotenv/config";
export const ENV_CONFIG = {
  port: process.env.PORT!!,
  node_env: process.env.NODE_ENV!!,
  db_uri: process.env.DB_URI!!,
  allowedOrigins: process.env.ORIGINS!!,

  cookies_expiry: process.env.COOKIES_EXPIRY!!,

  jwt_secrete: process.env.JWT_SECRETE!!,
  jwt_expires: process.env.JWT_EXPIRES!!,
};
