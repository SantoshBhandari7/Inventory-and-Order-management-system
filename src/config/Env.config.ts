export const ENV_CONFIG = {
  port: process.env.PORT!!,
  node_env: process.env.NODE_ENV!!,

  cookies_expiry: process.env.COOKIES_EXPIRY!!,

  jwt_secrete: process.env.JWT_SECRETE!!,
  jwt_expires: process.env.JWT_EXPIRES!!,
};
