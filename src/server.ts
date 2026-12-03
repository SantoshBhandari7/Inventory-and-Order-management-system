import app from "./app";
import { ConnectDB } from "./config/db.config";
import { ENV_CONFIG } from "./config/Env.config";

const PORT = 6060;
const DB_URI = ENV_CONFIG.db_uri;
ConnectDB(DB_URI);

app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT} `);
});
