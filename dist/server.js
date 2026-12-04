"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const db_config_1 = require("./config/db.config");
const Env_config_1 = require("./config/Env.config");
const PORT = 6060;
const DB_URI = Env_config_1.ENV_CONFIG.db_uri;
(0, db_config_1.ConnectDB)(DB_URI);
app_1.default.listen(PORT, () => {
    console.log(`Server is running at port ${PORT} `);
});
